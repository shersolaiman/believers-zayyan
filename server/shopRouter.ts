import { TRPCError } from "@trpc/server";
import { and, asc, desc, eq, gte, like, or, sql } from "drizzle-orm";
import { z } from "zod";
import { catalogSeed } from "./catalog";
import { getDb } from "./db";
import { orders, products, storeSettings } from "../drizzle/schema";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";

const defaultSettings = { id: 1, brandName: "Believers Zayyan", phone: "", dhakaShipping: 80, outsideShipping: 130, lowStockThreshold: 5 };
let seedPromise: Promise<void> | null = null;
async function seedIfEmpty() {
  if (!seedPromise) seedPromise = (async () => {
    const db = await getDb(); if (!db) return;
    const rows = await db.select({ id: products.id }).from(products).limit(1);
    if (rows.length === 0) await db.insert(products).values(catalogSeed);
    const settings = await db.select({ id: storeSettings.id }).from(storeSettings).where(eq(storeSettings.id, 1)).limit(1);
    if (!settings.length) await db.insert(storeSettings).values(defaultSettings);
  })().catch((error) => { seedPromise = null; throw error; });
  return seedPromise;
}
async function dbOrThrow() {
  const db = await getDb(); if (!db) throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "ডেটাবেস সংযোগ এখন প্রস্তুত নয়।" });
  await seedIfEmpty(); return db;
}

const productInput = z.object({
  sku: z.string().trim().min(2).max(32), name: z.string().trim().min(2).max(255), nameEn: z.string().trim().min(1).max(255),
  price: z.number().int().min(1).max(10000000), compareAt: z.number().int().min(1).max(10000000),
  stock: z.number().int().min(0).max(100000), imageUrl: z.string().url().max(2000), description: z.string().trim().min(10).max(10000),
  category: z.string().trim().min(1).max(120), isActive: z.boolean(),
});
const statusEnum = z.enum(["new", "confirmed", "processing", "shipped", "delivered", "cancelled"]);

export const shopRouter = router({
  catalog: publicProcedure.query(async () => {
    const db = await dbOrThrow();
    return db.select().from(products).where(and(eq(products.isActive, 1), gte(products.stock, 0))).orderBy(asc(products.sku));
  }),
  settings: publicProcedure.query(async () => {
    const db = await dbOrThrow();
    const [row] = await db.select().from(storeSettings).where(eq(storeSettings.id, 1)).limit(1);
    return row ?? defaultSettings;
  }),
  createOrder: publicProcedure.input(z.object({
    customerName: z.string().trim().min(2).max(200), phone: z.string().trim().regex(/^[+0-9\-()\s]{8,22}$/),
    address: z.string().trim().min(8).max(2000), district: z.string().trim().min(2).max(120),
    shippingZone: z.enum(["dhaka", "outside"]), note: z.string().trim().max(1000).optional().default(""),
    items: z.array(z.object({ sku: z.string().min(2).max(32), quantity: z.number().int().min(1).max(10) })).min(1).max(20),
  })).mutation(async ({ input }) => {
    const db = await dbOrThrow();
    const orderNo = `BZ-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    try {
      return await db.transaction(async (tx) => {
        const [settingsRow] = await tx.select().from(storeSettings).where(eq(storeSettings.id, 1)).limit(1);
        const s = settingsRow ?? defaultSettings;
        const lines: Array<{ sku: string; name: string; unitPrice: number; quantity: number }> = [];
        let subtotal = 0;
        for (const requested of input.items) {
          const [p] = await tx.select().from(products).where(and(eq(products.sku, requested.sku), eq(products.isActive, 1))).limit(1);
          if (!p) throw new TRPCError({ code: "NOT_FOUND", message: `পণ্যটি এখন পাওয়া যাচ্ছে না (${requested.sku})।` });
          const changed = await tx.update(products).set({ stock: sql`${products.stock} - ${requested.quantity}` }).where(and(eq(products.id, p.id), gte(products.stock, requested.quantity), eq(products.isActive, 1)));
          if (!changed[0].affectedRows) throw new TRPCError({ code: "CONFLICT", message: `${p.name} পর্যাপ্ত স্টকে নেই।` });
          lines.push({ sku: p.sku, name: p.name, unitPrice: p.price, quantity: requested.quantity }); subtotal += p.price * requested.quantity;
        }
        const deliveryCharge = input.shippingZone === "dhaka" ? s.dhakaShipping : s.outsideShipping;
        const total = subtotal + deliveryCharge;
        await tx.insert(orders).values({ orderNo, customerName: input.customerName, phone: input.phone, address: input.address, district: input.district, shippingZone: input.shippingZone, note: input.note, subtotal, deliveryCharge, total, status: "new", items: lines });
        return { orderNo, subtotal, deliveryCharge, total, items: lines };
      });
    } catch (error) { if (error instanceof TRPCError) throw error; console.error("Order transaction failed", error); throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "অর্ডার সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।" }); }
  }),
  admin: router({
    summary: adminProcedure.query(async () => {
      const db = await dbOrThrow();
      const [all] = await db.select({ count: sql<number>`count(*)`, revenue: sql<number>`coalesce(sum(case when ${orders.status} <> 'cancelled' then ${orders.total} else 0 end),0)` }).from(orders);
      const [today] = await db.select({ count: sql<number>`count(*)` }).from(orders).where(sql`date(${orders.createdAt}) = current_date()`);
      const [newOrders] = await db.select({ count: sql<number>`count(*)` }).from(orders).where(eq(orders.status, "new"));
      const [low] = await db.select({ count: sql<number>`count(*)` }).from(products).where(and(eq(products.isActive, 1), sql`${products.stock} <= (select ${storeSettings.lowStockThreshold} from ${storeSettings} where ${storeSettings.id}=1)`));
      return { totalOrders: Number(all?.count ?? 0), grossSales: Number(all?.revenue ?? 0), todayOrders: Number(today?.count ?? 0), newOrders: Number(newOrders?.count ?? 0), lowStock: Number(low?.count ?? 0) };
    }),
    products: adminProcedure.query(async () => { const db = await dbOrThrow(); return db.select().from(products).orderBy(asc(products.sku)); }),
    saveProduct: adminProcedure.input(productInput.extend({ id: z.number().int().positive().optional() })).mutation(async ({ input }) => {
      const db = await dbOrThrow(); const { id, ...rest } = input;
      const values = { ...rest, isActive: rest.isActive ? 1 : 0 };
      try {
        if (id) { await db.update(products).set(values).where(eq(products.id, id)); return { id, ...values }; }
        await db.insert(products).values(values); return { ok: true };
      } catch (e) { console.error("saveProduct failed", e); throw new TRPCError({ code: "CONFLICT", message: "SKU ডুপ্লিকেট হতে পারে; তথ্য যাচাই করুন।" }); }
    }),
    archiveProduct: adminProcedure.input(z.object({ id: z.number().int().positive() })).mutation(async ({ input }) => { const db = await dbOrThrow(); await db.update(products).set({ isActive: 0 }).where(eq(products.id, input.id)); return { ok: true }; }),
    orders: adminProcedure.input(z.object({ status: statusEnum.optional(), search: z.string().trim().max(120).optional() }).optional()).query(async ({ input }) => {
      const db = await dbOrThrow(); const search = input?.search?.trim();
      const filters = [];
      if (input?.status) filters.push(eq(orders.status, input.status));
      if (search) filters.push(or(like(orders.orderNo, `%${search}%`), like(orders.customerName, `%${search}%`), like(orders.phone, `%${search}%`))!);
      const where = filters.length ? and(...filters) : undefined;
      return db.select().from(orders).where(where).orderBy(desc(orders.createdAt)).limit(300);
    }),
    updateOrder: adminProcedure.input(z.object({ id: z.number().int().positive(), status: statusEnum, note: z.string().max(1000).optional() })).mutation(async ({ input }) => {
      const db = await dbOrThrow();
      await db.transaction(async (tx) => {
        const [current] = await tx.select().from(orders).where(eq(orders.id, input.id)).limit(1);
        if (!current) throw new TRPCError({ code: "NOT_FOUND", message: "অর্ডার পাওয়া যায়নি।" });
        if (current.status !== "cancelled" && input.status === "cancelled") {
          for (const line of current.items) await tx.update(products).set({ stock: sql`${products.stock} + ${line.quantity}` }).where(eq(products.sku, line.sku));
        }
        await tx.update(orders).set({ status: input.status, note: input.note ?? current.note }).where(eq(orders.id, input.id));
      }); return { ok: true };
    }),
    settings: adminProcedure.query(async () => { const db = await dbOrThrow(); const [row] = await db.select().from(storeSettings).where(eq(storeSettings.id, 1)).limit(1); return row ?? defaultSettings; }),
    saveSettings: adminProcedure.input(z.object({ brandName: z.string().trim().min(2).max(160), phone: z.string().trim().max(30), dhakaShipping: z.number().int().min(0).max(10000), outsideShipping: z.number().int().min(0).max(10000), lowStockThreshold: z.number().int().min(0).max(1000) })).mutation(async ({ input }) => { const db = await dbOrThrow(); await db.insert(storeSettings).values({ id: 1, ...input }).onDuplicateKeyUpdate({ set: input }); return { ok: true }; }),
  }),
});
