export type CatalogSeed = {
  sku: string;
  name: string;
  nameEn: string;
  price: number;
  compareAt: number;
  stock: number;
  imageUrl: string;
  description: string;
  category: string;
  isActive: number;
};

const common = "তাঁতে বোনা আড়ং-মিক্স কটনের ৩৫ × ৯০ ইঞ্চি শাল। ক্যালিগ্রাফি ও উর্দু শায়েরীর নকশা—দৈনন্দিন পোশাক, শীতের আড্ডা বা উপহারের জন্য আলাদা একটি পছন্দ। রেফারেন্স পেইজ অনুযায়ী এতে কুরআনের আয়াত বা হাদিসের লেখা ব্যবহার করা হয়নি। কোমল ও আরামদায়ক বুনন।";

const sourceImages: Record<string, string> = {
  "CS-01": "https://signofmodesty.com/wp-content/uploads/2026/11/%E2%80%8E%E2%80%8B%E0%A6%A6%E0%A7%8D%E0%A6%AF-%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%B8-%E0%A6%85%E0%A6%AC-%E0%A6%B8%E0%A6%AC%E0%A6%B0-CS-01-2-819x1024.jpeg",
  "CS-02": "https://signofmodesty.com/wp-content/uploads/2026/11/%E2%80%8E%E2%80%8B%E0%A6%A6%E0%A7%8D%E0%A6%AF-%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%B8-%E0%A6%85%E0%A6%AC-%E0%A6%B8%E0%A6%AC%E0%A6%B0-CS-02-1-819x1024.jpeg",
  "CS-03": "https://signofmodesty.com/wp-content/uploads/2026/11/%E2%80%8E%E2%80%8B%E0%A6%A6%E0%A7%8D%E0%A6%AF-%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%B8-%E0%A6%85%E0%A6%AC-%E0%A6%B8%E0%A6%AC%E0%A6%B0-CS-03-1-819x1024.jpeg",
  "CS-04": "https://signofmodesty.com/wp-content/uploads/2026/11/%E0%A6%B0%E0%A7%8B%E0%A6%9C%E0%A6%BE%E0%A6%A8-%E0%A6%8F-%E0%A6%A4%E0%A6%BE%E0%A6%9C-CS-04-3-819x1024.jpeg",
  "CS-05": "https://signofmodesty.com/wp-content/uploads/2026/11/%E2%80%8E%E2%80%8B%E0%A6%A6%E0%A6%BF%E0%A6%93%E0%A6%AF%E0%A6%BC%E0%A6%BE%E0%A6%A8%E0%A7%87-%E0%A6%B6%E0%A6%BE%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%B0%E0%A7%80-CS-05-2-819x1024.jpeg",
  "CS-06": "https://signofmodesty.com/wp-content/uploads/2026/11/%E2%80%8E%E2%80%8B%E0%A6%B8%E0%A7%8D%E0%A6%AA%E0%A6%BF%E0%A6%B0%E0%A6%BF%E0%A6%9F-%E0%A6%85%E0%A6%AC-%E0%A6%86%E0%A6%B2-%E0%A6%95%E0%A7%81%E0%A6%A1%E0%A6%B8-Spirit-of-Al-Quds-cs-06-1-819x1024.jpeg",
  "CS-07": "https://signofmodesty.com/wp-content/uploads/2026/11/%E0%A6%A6%E0%A7%8D%E0%A6%AF-%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B0%E0%A6%BE%E0%A6%AC%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%95-%E0%A6%AB%E0%A7%8D%E0%A6%B2%E0%A7%8B-The-Arabesque-Flow-cs-07-1-819x1024.jpeg",
  "CS-08": "https://signofmodesty.com/wp-content/uploads/2026/11/%E0%A6%A6%E0%A7%8D%E0%A6%AF-%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B0%E0%A6%BE%E0%A6%AC%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%95-%E0%A6%AB%E0%A7%8D%E0%A6%B2%E0%A7%8B-The-Arabesque-Flow-cs-08-1-819x1024.jpeg",
  "CS-09": "https://signofmodesty.com/wp-content/uploads/2026/11/%E2%80%8E%E2%80%8B%E0%A6%B0%E0%A6%BE%E0%A6%B9%E0%A7%87-%E0%A6%AE%E0%A7%81%E0%A6%B8%E0%A6%BE%E0%A6%AB%E0%A6%BF%E0%A6%B0-Rahe-Musafir-cs-09-1-819x1024.jpeg",
  "CS-10": "https://signofmodesty.com/wp-content/uploads/2026/11/%E0%A6%B0%E0%A7%8B%E0%A6%9C%E0%A6%BE%E0%A6%A8-%E0%A6%8F-%E0%A6%A4%E0%A6%BE%E0%A6%9C-CS-10-1-819x1024.jpeg",
};
const names: Record<string, [string, string]> = {
  "CS-01": ["দ্য গ্রেস অব সবর — CS-01", "The Grace of Sabr"], "CS-02": ["দ্য গ্রেস অব সবর — CS-02", "The Grace of Sabr"], "CS-03": ["দ্য গ্রেস অব সবর — CS-03", "The Grace of Sabr"],
  "CS-04": ["রোজান-এ-তাজ — CS-04", "Rozan e Taj"], "CS-05": ["দিওয়ানে শায়েরী — CS-05", "Diwan e Shayari"], "CS-06": ["স্পিরিট অব আল-কুডস — CS-06", "Spirit of Al-Quds"],
  "CS-07": ["দ্য অ্যারাবেস্ক ফ্লো — CS-07", "The Arabesque Flow"], "CS-08": ["দ্য অ্যারাবেস্ক ফ্লো — CS-08", "The Arabesque Flow"], "CS-09": ["রাহে মুসাফির — CS-09", "Rahe Musafir"], "CS-10": ["রোজান-এ-তাজ — CS-10", "Rozan e Taj"],
};
export const catalogSeed: CatalogSeed[] = Object.entries(names).map(([sku, [name, nameEn]]) => ({ sku, name, nameEn, price: 1150, compareAt: 1790, stock: 0, imageUrl: sourceImages[sku], description: `${common} ${nameEn} ডিজাইনের এই সংস্করণে রয়েছে ${sku} নকশা।`, category: "Calligraphy Shawl", isActive: 1 }));
