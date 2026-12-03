# Believers Zayyan — বাস্তবায়ন ও ডিজাইন পরিকল্পনা

## উদ্দেশ্য ও অভিজ্ঞতা
বাংলাদেশের পুরুষ ক্রেতাদের জন্য calligraphy shawl-এর মোবাইল-প্রথম বাংলা storefront এবং OAuth-সুরক্ষিত প্রশাসনিক ব্যাক অফিস। মূল পণ্য ১০টি ডিজাইন (CS-01 থেকে CS-10), প্রতিটির প্রদর্শিত অফার ১,১৫০৳, রেফারেন্স তালিকা অনুযায়ী পুরনো মূল্য ১,৭৯০৳। রেফারেন্সে আকার ৩৫×৯০ ইঞ্চি, তাঁতে বোনা আড়ং-মিক্স কটন, ক্যাশ অন ডেলিভারি এবং ঢাকা শহরে ৮০৳/ঢাকার বাইরে ১৩০৳ ডেলিভারি; এগুলো দোকানের settings থেকে পরিবর্তনযোগ্য হবে। পণ্যের নাম ও ছবি Sign of Modesty-এর mens-shawl পেইজ থেকে নেয়া।

## প্রযুক্তিগত কাঠামো
বিদ্যমান React + TypeScript + Wouter frontend, Express/tRPC backend, Drizzle ও ম্যানেজড MySQL ব্যবহার করা হবে। `products`, `orders`, `store_settings` টেবিল বাস্তব ডেটাবেসে থাকবে। Public route-এ পণ্য/স্টক পড়া, cart ও checkout থাকবে; order mutation server-side দাম ও stock পুনঃযাচাই করে order সংরক্ষণ ও stock কমাবে। `/admin`-এ Manus OAuth-এর বিদ্যমান session এবং database role-ভিত্তিক protected procedure থাকবে; নতুন password বা client-side admin password থাকবে না।

## অ্যাডমিন প্যানেল
Dashboard-এ order/revenue snapshot, নতুন ও কম-স্টকের সতর্কতা; পণ্য দেখা/খোঁজা/সম্পাদনা/নতুন যোগ, মূল্য, তুলনামূলক মূল্য, বিবরণ, SKU, category, সক্রিয়তা ও stock নিয়ন্ত্রণ; অর্ডার দেখা, status বদল, customer search, তারিখ/status filter, details ও receipt print; shipping rates এবং storefront phone/name/settings সম্পাদনা থাকবে। Archive/delete হবে soft archive, যাতে order history অক্ষত থাকে।

## Design: Heritage textile storefront
- **Design Movement:** বাংলার তাঁত-টেক্সটাইল ও আধুনিক luxury editorial commerce-এর সংযমী মিশ্রণ।
- **Core Principles:** পণ্যের ছবি সামনে; প্রমাণিত বৈশিষ্ট্য স্পষ্ট; ক্রয়পথ ছোট; অ্যাডমিন তথ্যনির্ভর ও দ্রুত।
- **Color Philosophy:** গাঢ় নেভি আস্থা ও calligraphy-এর গভীরতা, উষ্ণ ivory বস্ত্রের কোমলতা, সীমিত antique gold premium accent।
- **Layout Paradigm:** editorial hero ও category-led scrollytelling; product cards-এর পরে বিশ্বাস/ডেলিভারি/FAQ; checkout-এ পরিষ্কার order summary।
- **Signature Elements:** সূক্ষ্ম arabesque-divider, বাংলা টাইপে chapter headings, নেভি-গোল্ড woven-label badge।
- **Interaction Philosophy:** দ্রুত cart drawer; দাম ও shipping-এ স্বচ্ছতা; স্পর্শবান্ধব controls ও inline validation।
- **Animation:** ছোট fade/slide-in, reduced-motion সমর্থন; কেনাকাটার flow-তে দেরি বা বাধ্যতামূলক motion নয়।
- **Typography:** Noto Sans Bengali এবং একটি serif display face; শিরোনামে সংযত editorial serif, body-তে পাঠযোগ্য বাংলা sans।
- **Brand Essence:** শীতের পোশাক ও উপহারে স্বতন্ত্র ক্যালিগ্রাফির শাল—আলাদা, আরামদায়ক, পরিশীলিত।
- **Brand Voice:** আন্তরিক, নির্দিষ্ট, চাপহীন। উদাহরণ: “নকশায় আলাদা, আরামে নিশ্চিন্ত।” “পছন্দের ডিজাইনটি কার্টে যোগ করুন—পণ্য হাতে পেয়ে মূল্য দিন।”
- **Wordmark:** সরল custom typographic wordmark-এর সঙ্গে woven-border diamond mark।
- **Signature Brand Color:** Midnight navy `#172C46`.

## মূল ফোল্ডার
`client/src/pages`-এ storefront/admin; `client/src/components`-এ UI ও shared widgets; `server`-এ DB queries, validation ও tRPC; `drizzle`-এ schema/migrations; `public`-এ route manifest, sitemap, product media ও brand assets।

## উৎস ও সীমা
পণ্য-তথ্য ও বিক্রয় দাবি: https://signofmodesty.com/step/mens-shawl/ । রেফারেন্সে কুরআনের আয়াত বা হাদিস ব্যবহার করা হয়নি বলে জানায়; আরবি/উর্দু হরফের নকশা ব্যবহারের তথ্যও উল্লেখ করে। দাম/উপকরণ/ডেলিভারি রেফারেন্স অনুযায়ী, স্টকে প্রাথমিকভাবে শূন্য (অজানা স্টককে মিথ্যাভাবে available দেখানো হবে না); Admin থেকে stock দিতে হবে। Google Sheet/Drive এবং GitHub সংযোগে প্ল্যাটফর্ম OAuth/confirmation দরকার হলে owner-approved flow মেনে নেয়া হবে।