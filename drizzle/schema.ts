import { int, json, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  sku: varchar("sku", { length: 32 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  nameEn: varchar("nameEn", { length: 255 }).notNull(),
  price: int("price").notNull(),
  compareAt: int("compareAt").notNull(),
  stock: int("stock").default(0).notNull(),
  imageUrl: text("imageUrl").notNull(),
  description: text("description").notNull(),
  category: varchar("category", { length: 120 }).default("Calligraphy Shawl").notNull(),
  isActive: int("isActive").default(1).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(),
  orderNo: varchar("orderNo", { length: 32 }).notNull().unique(),
  customerName: varchar("customerName", { length: 200 }).notNull(),
  phone: varchar("phone", { length: 30 }).notNull(),
  address: text("address").notNull(),
  district: varchar("district", { length: 120 }).notNull(),
  shippingZone: mysqlEnum("shippingZone", ["dhaka", "outside"]).notNull(),
  note: text("note"),
  subtotal: int("subtotal").notNull(),
  deliveryCharge: int("deliveryCharge").notNull(),
  total: int("total").notNull(),
  status: mysqlEnum("status", ["new", "confirmed", "processing", "shipped", "delivered", "cancelled"]).default("new").notNull(),
  items: json("items").$type<Array<{ sku: string; name: string; unitPrice: number; quantity: number }>>().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export const storeSettings = mysqlTable("store_settings", {
  id: int("id").primaryKey(),
  brandName: varchar("brandName", { length: 160 }).default("Believers Zayyan").notNull(),
  phone: varchar("phone", { length: 30 }).default("").notNull(),
  dhakaShipping: int("dhakaShipping").default(80).notNull(),
  outsideShipping: int("outsideShipping").default(130).notNull(),
  lowStockThreshold: int("lowStockThreshold").default(5).notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
