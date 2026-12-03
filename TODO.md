# বাস্তবায়ন অগ্রগতি

## বাংলা storefront ও ১০টি রেফারেন্স শাল
- [ ] প্রদত্ত HTML-এর পুরনো পণ্য বাদ দিয়ে Sign of Modesty mens-shawl পেইজের প্রতিটি ১০টি ডিজাইন CS-01–CS-10 যোগ; নাম, বর্ণনা ও ছবি রেফারেন্সের সাথে মেলে, বাংলা কপি গুছানো, ১,১৫০৳ অফার/১,৭৯০৳ তুলনামূলক মূল্য, ৩৫×৯০ ইঞ্চি, তাঁতে বোনা আড়ং-মিক்ஸ் কটন, COD, ঢাকা ८०৳/বাইরে ১৩०৳ ঠিকভাবে প্রতিফলিত।
- [ ] প্রতিক্রিয়াশীল storefront, product detail, search/filter, কার্ট quantity control, checkout validation, COD order confirmation এবং print-ready invoice তৈরি।
- [ ] অজানা stock-কে মিথ্যা availability না দেখানো; কেবল সক্রিয় ও মজুত থাকা পণ্য অর্ডারযোগ্য।

## ডেটাবেস ও নিরাপদ প্রশাসন
- [ ] পণ্য, অর্ডার ও দোকানের সেটিংস MySQL-এ স্থায়ীভাবে সংরক্ষণ; versioned schema/migration ও প্রাথমিক catalog seed।
- [ ] Manus OAuth session-এর role দিয়ে admin অনুমতি যাচাই; public API-তে private order/customer data প্রকাশ নয়, কোনো hard-coded password বা development bypass নয়।
- [ ] Dashboard-এ বিক্রয়/অর্ডার snapshot; পণ্য create/edit/stock/price/description/image/category/active নিয়ন্ত্রণ ও archive; search/sort/low-stock সতর্কতা।
- [ ] Order list/details-এ filter/search, order status নতুন→confirmed→processing/shipped/delivered/cancelled, status সময়, customer/address, receipt print ও order notes।
- [ ] Admin থেকে দোকান-নাম/ফোন/delivery rates সেটিংস পরিবর্তন; নতুন order server-এ মূল্যে/shipping পুনর্গণনা, stock concurrency যাচাই ও atomic commit।

## সংযোগ ও প্রকাশ
- [ ] Google Drive/Docs/Sheets সংযোগ পাওয়া গেলে project/product guide DOCX/Google Doc ও inventory sheet তৈরি/সংযুক্ত; OAuth অনুপস্থিত থাকলে downloadable CSV/guide রেখে স্পষ্ট blocker জানানো।
- [ ] GitHub-এ Believers Zayyan নামে নতুন private repository platform-confirmed flow-এ canonical storage হিসেবে যুক্ত; credentials/remote নিজে তৈরি বা ঢোকানো নয়।
- [ ] SEO metadata, share preview, route manifest, sitemap, health endpoint; accessibility, mobile layout ও empty/loading/error states।
- [ ] typecheck/build এবং HTTP health/route verification; intended code-সহ checkpoint এবং ব্যবহারকারীর অনুরোধ অনুযায়ী live publication সম্পন্ন।

## Optional improvements
- [ ] CSV export, printable invoice, stock threshold settings, order status audit trail, product archive safety।
- [ ] Google Sheets backup/sync API secrets/consent বা integration credential genuinely available হলে; local browser storage-কে live sync বলে উপস্থাপন না করা।