// =========================================================================
// 1. DATA KATALOG 49 MINUMAN KEMASAN POPULER INDONESIA (7 PER KATEGORI)
//    Mencakup tabel gizi lengkap: kalori, gula, lemak, karbo, protein, natrium
//    dan daftar barcode EAN-13 + sampel label bahasa asing untuk Scanner.
// =========================================================================
const DAILY_LIMIT_GRAM = 50; // Batas anjuran Kemenkes RI / WHO (50g/hari)
const GRAM_PER_TSP = 4;      // 1 sendok teh ≈ 4 gram gula
const MAX_COMPARE_ITEMS = 6; // Maksimal perbandingan 6 produk sekaligus
const STORAGE_KEY = 'sugar_check_storage_v9';

const PRODUCTS = [
  {
    "id": "ultra-milk-full-cream",
    "name": "Ultra Milk Full Cream",
    "brand": "Ultra Milk",
    "category": "Milk",
    "size": "250 ml",
    "sugarPerPack": 11,
    "servingsPerPack": 1,
    "sugarPerServing": 11,
    "naturalSugar": 11,
    "addedSugar": 0,
    "calories": 150,
    "fat": 8,
    "satFat": 5,
    "carbs": 12,
    "protein": 8,
    "sodium": 110,
    "barcodes": [
      "8998009010187",
      "8998009010200"
    ],
    "colorBg": "#EFF6FF",
    "colorAccent": "#1D4ED8",
    "bottleType": "carton",
    "summary": "Susu UHT full cream murni dengan rasa gurih alami tanpa tambahan gula pasir.",
    "servingNote": "1 kotak (250 ml) dihitung sebagai 1 takaran saji, sehingga angka pada label langsung mewakili total gula per kemasan.",
    "sugarTypeNote": "Seluruh 11g gula berasal dari laktosa alami susu, tanpa sukrosa tambahan.",
    "alternativeIds": [
      "vsoy-unsweetened",
      "almond-unsweetened-137"
    ]
  },
  {
    "id": "frisian-flag-full-cream",
    "name": "Susu UHT Full Cream",
    "brand": "Frisian Flag",
    "category": "Milk",
    "size": "225 ml",
    "sugarPerPack": 10,
    "servingsPerPack": 1,
    "sugarPerServing": 10,
    "naturalSugar": 10,
    "addedSugar": 0,
    "calories": 140,
    "fat": 7,
    "satFat": 4.5,
    "carbs": 11,
    "protein": 7,
    "sodium": 105,
    "barcodes": [
      "8992753721207"
    ],
    "colorBg": "#EFF6FF",
    "colorAccent": "#0369A1",
    "bottleType": "carton",
    "summary": "Susu UHT full cream praktis berukuran 225 ml dengan sumber kalsium dan protein harian.",
    "servingNote": "1 kotak (225 ml) = 1 sajian dengan total 10g gula (≈ 2,5 sendok teh).",
    "sugarTypeNote": "Mengandung 10g laktosa alami susu tanpa tambahan gula refinasi.",
    "alternativeIds": [
      "vsoy-unsweetened",
      "bear-brand-original"
    ]
  },
  {
    "id": "bear-brand-original",
    "name": "Bear Brand Original",
    "brand": "Bear Brand",
    "category": "Milk",
    "size": "189 ml",
    "sugarPerPack": 9,
    "servingsPerPack": 1,
    "sugarPerServing": 9,
    "naturalSugar": 9,
    "addedSugar": 0,
    "calories": 120,
    "fat": 7,
    "satFat": 4.5,
    "carbs": 9,
    "protein": 6,
    "sodium": 95,
    "barcodes": [
      "8992696404441"
    ],
    "colorBg": "#F1F5F9",
    "colorAccent": "#334155",
    "bottleType": "can",
    "summary": "Susu steril murni dalam kemasan kaleng 189 ml tanpa bahan pengawet dan tanpa gula tambahan.",
    "servingNote": "1 kaleng (189 ml) = 1 takaran saji dengan 9g laktosa alami.",
    "sugarTypeNote": "100% gula alami laktosa dari susu sapi murni (0g gula tambahan).",
    "alternativeIds": [
      "vsoy-unsweetened",
      "almond-unsweetened-137"
    ]
  },
  {
    "id": "cimory-uht-milk",
    "name": "Cimory UHT Milk Full Cream",
    "brand": "Cimory",
    "category": "Milk",
    "size": "250 ml",
    "sugarPerPack": 12,
    "servingsPerPack": 1,
    "sugarPerServing": 12,
    "naturalSugar": 12,
    "addedSugar": 0,
    "calories": 160,
    "fat": 8.5,
    "satFat": 5,
    "carbs": 13,
    "protein": 8,
    "sodium": 115,
    "barcodes": [
      "8997028191012"
    ],
    "colorBg": "#ECFEFF",
    "colorAccent": "#0E7490",
    "bottleType": "carton",
    "summary": "Susu UHT creamy dari susu segar pilihan, cocok untuk kebutuhan energi sebelum kuliah.",
    "servingNote": "1 kotak (250 ml) = 1 takaran saji dengan 12g gula alami (3 sendok teh).",
    "sugarTypeNote": "Seluruh 12g merupakan laktosa alami susu, tanpa gula tambahan.",
    "alternativeIds": [
      "vsoy-unsweetened",
      "almond-unsweetened-137"
    ]
  },
  {
    "id": "greenfields-fresh-milk",
    "name": "Fresh Milk Full Cream",
    "brand": "Greenfields",
    "category": "Milk",
    "size": "250 ml",
    "sugarPerPack": 11,
    "servingsPerPack": 1,
    "sugarPerServing": 11,
    "naturalSugar": 11,
    "addedSugar": 0,
    "calories": 150,
    "fat": 8,
    "satFat": 5,
    "carbs": 12,
    "protein": 8,
    "sodium": 100,
    "barcodes": [
      "8993351120258"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#047857",
    "bottleType": "carton",
    "summary": "Susu segar pasteurisasi full cream dengan cita rasa bersih dan nutrisi seimbang.",
    "servingNote": "1 kemasan (250 ml) = 1 takaran saji dengan total 11g gula (≈ 2,8 sdt).",
    "sugarTypeNote": "Mengandung 11g gula alami susu (laktosa) dan 0g gula tambahan.",
    "alternativeIds": [
      "vsoy-unsweetened",
      "almond-unsweetened-137"
    ]
  },
  {
    "id": "vsoy-unsweetened",
    "name": "Soy Milk Low Sugar / Unsweetened",
    "brand": "V-Soy",
    "category": "Milk",
    "size": "200 ml",
    "sugarPerPack": 2,
    "servingsPerPack": 1,
    "sugarPerServing": 2,
    "naturalSugar": 2,
    "addedSugar": 0,
    "calories": 80,
    "fat": 3.5,
    "satFat": 0.5,
    "carbs": 5,
    "protein": 7,
    "sodium": 55,
    "barcodes": [
      "8851028003152"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "carton",
    "summary": "Susu kedelai murni tanpa tambahan gula pasir, tinggi protein nabati dan masuk kategori Hijau.",
    "servingNote": "1 kotak (200 ml) hanya mengandung 2g gula (0,5 sendok teh) dan 80 kkal.",
    "sugarTypeNote": "100% gula alami sangat rendah dari biji kedelai utuh tanpa sukrosa tambahan.",
    "alternativeIds": [
      "almond-unsweetened-137",
      "bear-brand-original"
    ]
  },
  {
    "id": "almond-unsweetened-137",
    "name": "Almond Milk Unsweetened",
    "brand": "137 Degrees",
    "category": "Milk",
    "size": "180 ml",
    "sugarPerPack": 1,
    "servingsPerPack": 1,
    "sugarPerServing": 1,
    "naturalSugar": 1,
    "addedSugar": 0,
    "calories": 60,
    "fat": 4,
    "satFat": 0.5,
    "carbs": 3,
    "protein": 2,
    "sodium": 45,
    "barcodes": [
      "8854761951011"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#15803D",
    "bottleType": "carton",
    "summary": "Susu almond murni tanpa pemanis sama sekali. Sangat ramah diet rendah gula dan rendah kalori.",
    "servingNote": "1 kotak (180 ml) hanya 1g gula (0,3 sdt) atau 2% batas gula harian.",
    "sugarTypeNote": "Hanya 1g gula alami dari kacang almond utuh, 0g gula tambahan.",
    "alternativeIds": [
      "vsoy-unsweetened",
      "bear-brand-original"
    ]
  },
  {
    "id": "buavita-jambu",
    "name": "Jus Jambu",
    "brand": "Buavita",
    "category": "Juice",
    "size": "250 ml",
    "sugarPerPack": 23,
    "servingsPerPack": 1,
    "sugarPerServing": 23,
    "naturalSugar": 10,
    "addedSugar": 13,
    "calories": 120,
    "fat": 0,
    "satFat": 0,
    "carbs": 29,
    "protein": 1,
    "sodium": 25,
    "barcodes": [
      "8999999034955"
    ],
    "colorBg": "#FFF1F2",
    "colorAccent": "#BE123C",
    "bottleType": "carton",
    "summary": "Minuman sari buah jambu biji kaya vitamin C, namun total gulanya sudah masuk kategori tinggi.",
    "servingNote": "1 kotak (250 ml) mengandung 23g gula (≈ 5,8 sdt) atau 46% dari batas harian.",
    "sugarTypeNote": "Kombinasi 10g fruktosa alami jambu dan 13g gula tambahan.",
    "alternativeIds": [
      "rejuve-green-celery",
      "cold-pressed-tomato"
    ]
  },
  {
    "id": "floridina-orange",
    "name": "Orange Drink",
    "brand": "Floridina",
    "category": "Juice",
    "size": "350 ml",
    "sugarPerPack": 28,
    "servingsPerPack": 2,
    "sugarPerServing": 14,
    "naturalSugar": 4,
    "addedSugar": 24,
    "calories": 140,
    "fat": 0,
    "satFat": 0,
    "carbs": 34,
    "protein": 0,
    "sodium": 40,
    "barcodes": [
      "8998866200578",
      "8995227500056"
    ],
    "colorBg": "#FFF7ED",
    "colorAccent": "#EA580C",
    "bottleType": "bottle",
    "summary": "Minuman rasa jeruk dengan bulir utuh. Sering mengecoh karena memiliki 2 takaran saji per botol.",
    "servingNote": "Perhatikan label: 14g per sajian x 2 sajian per botol = 28g total gula (7 sendok teh).",
    "sugarTypeNote": "Mayoritas (24g) merupakan gula tambahan cair dengan sedikit fruktosa alami (4g).",
    "alternativeIds": [
      "rejuve-green-celery",
      "cold-pressed-tomato"
    ]
  },
  {
    "id": "minute-maid-pulpy",
    "name": "Pulpy Orange",
    "brand": "Minute Maid",
    "category": "Juice",
    "size": "300 ml",
    "sugarPerPack": 26,
    "servingsPerPack": 1,
    "sugarPerServing": 26,
    "naturalSugar": 8,
    "addedSugar": 18,
    "calories": 130,
    "fat": 0,
    "satFat": 0,
    "carbs": 31,
    "protein": 0,
    "sodium": 35,
    "barcodes": [
      "8992761139018"
    ],
    "colorBg": "#FFFBEB",
    "colorAccent": "#D97706",
    "bottleType": "bottle",
    "summary": "Minuman sari buah jeruk dengan bulir segar, memiliki kadar gula setara lebih dari 6 sendok teh.",
    "servingNote": "1 botol (300 ml) langsung menyumbang 26g gula (52% batas harian 50g).",
    "sugarTypeNote": "Terdiri dari 8g gula alami sari jeruk dan 18g gula tambahan.",
    "alternativeIds": [
      "rejuve-green-celery",
      "cold-pressed-tomato"
    ]
  },
  {
    "id": "country-choice-jus",
    "name": "Jus Buah",
    "brand": "Country Choice",
    "category": "Juice",
    "size": "250 ml",
    "sugarPerPack": 22,
    "servingsPerPack": 1,
    "sugarPerServing": 22,
    "naturalSugar": 9,
    "addedSugar": 13,
    "calories": 110,
    "fat": 0,
    "satFat": 0,
    "carbs": 27,
    "protein": 0,
    "sodium": 20,
    "barcodes": [
      "8992745120018"
    ],
    "colorBg": "#FEF3C7",
    "colorAccent": "#B45309",
    "bottleType": "carton",
    "summary": "Minuman sari buah kemasan siap minum dengan profil rasa manis yang kuat.",
    "servingNote": "1 kotak (250 ml) = 22g gula (≈ 5,5 sendok teh), masuk kategori Tinggi Gula.",
    "sugarTypeNote": "9g gula alami konsentrat buah ditambah 13g sukrosa tambahan.",
    "alternativeIds": [
      "cold-pressed-tomato",
      "rejuve-green-celery"
    ]
  },
  {
    "id": "buavita-apel",
    "name": "Jus Apel",
    "brand": "Buavita",
    "category": "Juice",
    "size": "250 ml",
    "sugarPerPack": 24,
    "servingsPerPack": 1,
    "sugarPerServing": 24,
    "naturalSugar": 11,
    "addedSugar": 13,
    "calories": 120,
    "fat": 0,
    "satFat": 0,
    "carbs": 29,
    "protein": 0,
    "sodium": 20,
    "barcodes": [
      "8999999034979"
    ],
    "colorBg": "#FEF2F2",
    "colorAccent": "#DC2626",
    "bottleType": "carton",
    "summary": "Sari buah apel kemasan yang menyegarkan namun hampir menyamai setengah jatah gula harian.",
    "servingNote": "1 kotak (250 ml) = 24g gula (6 sendok teh) atau 48% dari batas harian.",
    "sugarTypeNote": "11g fruktosa alami apel dan 13g gula tambahan.",
    "alternativeIds": [
      "cold-pressed-tomato",
      "rejuve-green-celery"
    ]
  },
  {
    "id": "cold-pressed-tomato",
    "name": "Jus Tomat Murni Tanpa Gula",
    "brand": "Naked Press",
    "category": "Juice",
    "size": "250 ml",
    "sugarPerPack": 4,
    "servingsPerPack": 1,
    "sugarPerServing": 4,
    "naturalSugar": 4,
    "addedSugar": 0,
    "calories": 45,
    "fat": 0,
    "satFat": 0,
    "carbs": 9,
    "protein": 2,
    "sodium": 65,
    "barcodes": [
      "8997221040112"
    ],
    "colorBg": "#FEF2F2",
    "colorAccent": "#059669",
    "bottleType": "bottle",
    "summary": "Jus tomat segar 100% tanpa tambahan gula pasir, kaya likopen dan rendah kalori (Hijau).",
    "servingNote": "1 botol (250 ml) hanya 4g gula alami (1 sendok teh) dan 45 kkal.",
    "sugarTypeNote": "Seluruh 4g berasal dari fruktosa alami buah tomat tanpa pemanis tambahan.",
    "alternativeIds": [
      "rejuve-green-celery",
      "hydro-coco-mini-zero"
    ]
  },
  {
    "id": "rejuve-green-celery",
    "name": "Cold-Pressed Celery & Timun",
    "brand": "Re.juve",
    "category": "Juice",
    "size": "250 ml",
    "sugarPerPack": 3,
    "servingsPerPack": 1,
    "sugarPerServing": 3,
    "naturalSugar": 3,
    "addedSugar": 0,
    "calories": 35,
    "fat": 0,
    "satFat": 0,
    "carbs": 7,
    "protein": 1,
    "sodium": 85,
    "barcodes": [
      "8997218990024"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#047857",
    "bottleType": "bottle",
    "summary": "Jus sayur segar cold-pressed seledri dan mentimun tanpa tambahan air maupun gula.",
    "servingNote": "1 botol (250 ml) hanya mengandung 3g gula alami (≈ 0,8 sdt) — pilihan jus paling aman.",
    "sugarTypeNote": "100% gula alami sayur organik, 0g gula tambahan.",
    "alternativeIds": [
      "cold-pressed-tomato",
      "ito-en-oiocha"
    ]
  },
  {
    "id": "cimory-drink-blueberry",
    "name": "Yoghurt Drink Blueberry",
    "brand": "Cimory",
    "category": "Yogurt",
    "size": "240 ml",
    "sugarPerPack": 22,
    "servingsPerPack": 1,
    "sugarPerServing": 22,
    "naturalSugar": 6,
    "addedSugar": 16,
    "calories": 150,
    "fat": 2.5,
    "satFat": 1.5,
    "carbs": 28,
    "protein": 4,
    "sodium": 95,
    "barcodes": [
      "8997028190107"
    ],
    "colorBg": "#EEF2FF",
    "colorAccent": "#4338CA",
    "bottleType": "bottle",
    "summary": "Minuman yogurt probiotik rasa blueberry yang populer, tetapi mengandung gula tambahan cukup tinggi.",
    "servingNote": "1 botol (240 ml) = 22g gula (5,5 sdt). Pilih yogurt plain tanpa gula jika ingin probiotik aman.",
    "sugarTypeNote": "6g gula alami susu fermentasi + 16g gula tambahan dan perisa buah.",
    "alternativeIds": [
      "biokul-plain-drink",
      "heavenly-blush-plain"
    ]
  },
  {
    "id": "cimory-drink-strawberry",
    "name": "Yoghurt Drink Strawberry",
    "brand": "Cimory",
    "category": "Yogurt",
    "size": "240 ml",
    "sugarPerPack": 21,
    "servingsPerPack": 1,
    "sugarPerServing": 21,
    "naturalSugar": 6,
    "addedSugar": 15,
    "calories": 145,
    "fat": 2.5,
    "satFat": 1.5,
    "carbs": 27,
    "protein": 4,
    "sodium": 90,
    "barcodes": [
      "8997028190114"
    ],
    "colorBg": "#FDF2F8",
    "colorAccent": "#BE185D",
    "bottleType": "bottle",
    "summary": "Minuman yogurt rasa stroberi segar dengan bakteri baik, masuk kategori Tinggi Gula.",
    "servingNote": "1 botol (240 ml) = 21g gula (≈ 5,3 sdt) atau 42% batas harian.",
    "sugarTypeNote": "6g laktosa alami susu dan 15g gula tambahan untuk menyeimbangkan rasa asam.",
    "alternativeIds": [
      "biokul-plain-drink",
      "heavenly-blush-plain"
    ]
  },
  {
    "id": "cimory-squeeze-original",
    "name": "Yoghurt Squeeze Original",
    "brand": "Cimory",
    "category": "Yogurt",
    "size": "120 g",
    "sugarPerPack": 13,
    "servingsPerPack": 1,
    "sugarPerServing": 13,
    "naturalSugar": 5,
    "addedSugar": 8,
    "calories": 110,
    "fat": 3,
    "satFat": 2,
    "carbs": 17,
    "protein": 4,
    "sodium": 65,
    "barcodes": [
      "8997028192019"
    ],
    "colorBg": "#F0FDFA",
    "colorAccent": "#0F766E",
    "bottleType": "pouch",
    "summary": "Yogurt creamy dalam kemasan pouch praktis 120 g dengan kadar gula tergolong sedang.",
    "servingNote": "1 pouch (120 g) = 13g gula (≈ 3,3 sdt), pilihan moderat di kategori Yogurt.",
    "sugarTypeNote": "5g gula alami susu fermentasi + 8g gula tambahan.",
    "alternativeIds": [
      "biokul-plain-drink",
      "heavenly-blush-plain"
    ]
  },
  {
    "id": "cimory-squeeze-strawberry",
    "name": "Yoghurt Squeeze Strawberry",
    "brand": "Cimory",
    "category": "Yogurt",
    "size": "120 g",
    "sugarPerPack": 15,
    "servingsPerPack": 1,
    "sugarPerServing": 15,
    "naturalSugar": 5,
    "addedSugar": 10,
    "calories": 115,
    "fat": 2.5,
    "satFat": 1.5,
    "carbs": 19,
    "protein": 4,
    "sodium": 60,
    "barcodes": [
      "8997028192026"
    ],
    "colorBg": "#FDF2F8",
    "colorAccent": "#DB2777",
    "bottleType": "pouch",
    "summary": "Yogurt pouch rasa stroberi yang berada tepat di batas atas kategori Gula Sedang (15g).",
    "servingNote": "1 pouch (120 g) = 15g gula (≈ 3,8 sdt) atau 30% batas harian.",
    "sugarTypeNote": "5g gula alami susu + 10g gula tambahan dari sirup stroberi.",
    "alternativeIds": [
      "biokul-plain-drink",
      "heavenly-blush-plain"
    ]
  },
  {
    "id": "kin-bulgarian-blueberry",
    "name": "Bulgarian Yogurt Blueberry",
    "brand": "KIN",
    "category": "Yogurt",
    "size": "200 ml",
    "sugarPerPack": 18,
    "servingsPerPack": 1,
    "sugarPerServing": 18,
    "naturalSugar": 5,
    "addedSugar": 13,
    "calories": 140,
    "fat": 3,
    "satFat": 2,
    "carbs": 23,
    "protein": 4,
    "sodium": 80,
    "barcodes": [
      "8997224560105"
    ],
    "colorBg": "#F5F3FF",
    "colorAccent": "#6D28D9",
    "bottleType": "bottle",
    "summary": "Minuman yogurt fermentasi bakteri Bulgaria rasa blueberry dengan tingkat kemanisan tinggi.",
    "servingNote": "1 botol (200 ml) = 18g gula (4,5 sendok teh), sudah melewati ambang 15g.",
    "sugarTypeNote": "5g gula alami susu dan 13g gula tambahan.",
    "alternativeIds": [
      "biokul-plain-drink",
      "heavenly-blush-plain"
    ]
  },
  {
    "id": "heavenly-blush-plain",
    "name": "Greek Yogurt Drink Plain No Sugar",
    "brand": "Heavenly Blush",
    "category": "Yogurt",
    "size": "200 ml",
    "sugarPerPack": 5,
    "servingsPerPack": 1,
    "sugarPerServing": 5,
    "naturalSugar": 5,
    "addedSugar": 0,
    "calories": 95,
    "fat": 2,
    "satFat": 1,
    "carbs": 8,
    "protein": 7,
    "sodium": 75,
    "barcodes": [
      "8997014250884"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "carton",
    "summary": "Minuman Greek yogurt plain tinggi protein tanpa tambahan gula pasir (Hijau — Rendah Gula).",
    "servingNote": "1 kotak (200 ml) hanya mengandung 5g laktosa alami (≈ 1,3 sdt) dan 7g protein.",
    "sugarTypeNote": "100% gula alami dari fermentasi susu tanpa sukrosa tambahan.",
    "alternativeIds": [
      "biokul-plain-drink",
      "vsoy-unsweetened"
    ]
  },
  {
    "id": "biokul-plain-drink",
    "name": "Plain Yogurt Drink Unsweetened",
    "brand": "Biokul",
    "category": "Yogurt",
    "size": "150 ml",
    "sugarPerPack": 4,
    "servingsPerPack": 1,
    "sugarPerServing": 4,
    "naturalSugar": 4,
    "addedSugar": 0,
    "calories": 75,
    "fat": 2,
    "satFat": 1.2,
    "carbs": 6,
    "protein": 5,
    "sodium": 60,
    "barcodes": [
      "8992759114027"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#047857",
    "bottleType": "bottle",
    "summary": "Yogurt probiotik plain tanpa pemanis tambahan dengan rasa asam segar alami.",
    "servingNote": "1 botol (150 ml) = 4g gula alami (1 sendok teh) — pilihan yogurt teraman.",
    "sugarTypeNote": "Hanya mengandung 4g laktosa alami susu, 0g gula tambahan.",
    "alternativeIds": [
      "heavenly-blush-plain",
      "vsoy-unsweetened"
    ]
  },
  {
    "id": "good-day-coffee",
    "name": "Good Day Coffee Drink Original",
    "brand": "Good Day",
    "category": "Kopi",
    "size": "250 ml",
    "sugarPerPack": 24,
    "servingsPerPack": 1,
    "sugarPerServing": 24,
    "naturalSugar": 3,
    "addedSugar": 21,
    "calories": 160,
    "fat": 4,
    "satFat": 3,
    "carbs": 29,
    "protein": 2,
    "sodium": 120,
    "barcodes": [
      "8991002105614"
    ],
    "colorBg": "#FEF3C7",
    "colorAccent": "#92400E",
    "bottleType": "bottle",
    "summary": "Kopi siap minum favorit mahasiswa untuk begadang, namun mengandung 6 sendok teh gula.",
    "servingNote": "1 botol (250 ml) = 24g gula (6 sdt), hampir setengah jatah gula seharian.",
    "sugarTypeNote": "Mayoritas (21g) adalah gula tambahan dan krimer manis, hanya 3g gula alami susu.",
    "alternativeIds": [
      "nescafe-ice-black-zero",
      "ucc-black-unsweetened"
    ]
  },
  {
    "id": "abc-coffee-milk",
    "name": "Coffee Milk",
    "brand": "ABC",
    "category": "Kopi",
    "size": "200 ml",
    "sugarPerPack": 19,
    "servingsPerPack": 1,
    "sugarPerServing": 19,
    "naturalSugar": 3,
    "addedSugar": 16,
    "calories": 135,
    "fat": 3.5,
    "satFat": 2.5,
    "carbs": 23,
    "protein": 2,
    "sodium": 95,
    "barcodes": [
      "8991002104129"
    ],
    "colorBg": "#FFFBEB",
    "colorAccent": "#78350F",
    "bottleType": "bottle",
    "summary": "Kopi susu kemasan siap minum ukuran 200 ml yang praktis dengan kadar gula tinggi.",
    "servingNote": "1 botol (200 ml) = 19g gula (≈ 4,8 sendok teh) atau 38% batas harian.",
    "sugarTypeNote": "3g laktosa susu + 16g gula tambahan.",
    "alternativeIds": [
      "nescafe-ice-black-zero",
      "americano-less-sugar"
    ]
  },
  {
    "id": "tora-cafe-cappuccino",
    "name": "Iced Cappuccino",
    "brand": "Tora Cafe",
    "category": "Kopi",
    "size": "180 ml",
    "sugarPerPack": 18,
    "servingsPerPack": 1,
    "sugarPerServing": 18,
    "naturalSugar": 2,
    "addedSugar": 16,
    "calories": 125,
    "fat": 3,
    "satFat": 2,
    "carbs": 22,
    "protein": 2,
    "sodium": 85,
    "barcodes": [
      "8996001600887"
    ],
    "colorBg": "#FEF3C7",
    "colorAccent": "#A16207",
    "bottleType": "bottle",
    "summary": "Minuman kopi cappuccino dingin dalam botol 180 ml dengan rasa manis pekat.",
    "servingNote": "Meski ukurannya 180 ml, total gulanya mencapai 18g (4,5 sdt).",
    "sugarTypeNote": "2g gula alami susu dan 16g gula tambahan.",
    "alternativeIds": [
      "ucc-black-unsweetened",
      "nescafe-ice-black-zero"
    ]
  },
  {
    "id": "kopi-kenangan-aren",
    "name": "Kopi Kenangan Black Aren",
    "brand": "Kopi Kenangan",
    "category": "Kopi",
    "size": "220 ml",
    "sugarPerPack": 16,
    "servingsPerPack": 1,
    "sugarPerServing": 16,
    "naturalSugar": 4,
    "addedSugar": 12,
    "calories": 140,
    "fat": 4,
    "satFat": 2.5,
    "carbs": 22,
    "protein": 3,
    "sodium": 105,
    "barcodes": [
      "8997231090015"
    ],
    "colorBg": "#FEF3C7",
    "colorAccent": "#7C2D12",
    "bottleType": "bottle",
    "summary": "Kopi susu gula aren siap minum kekinian yang berada sedikit di atas ambang Tinggi Gula (16g).",
    "servingNote": "1 botol (220 ml) = 16g gula (4 sendok teh) dan 140 kkal.",
    "sugarTypeNote": "4g laktosa susu + 12g gula aren tambahan.",
    "alternativeIds": [
      "americano-less-sugar",
      "nescafe-ice-black-zero"
    ]
  },
  {
    "id": "nescafe-ice-black-zero",
    "name": "Nescafe Ice Black Tanpa Gula",
    "brand": "Nescafe",
    "category": "Kopi",
    "size": "220 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 5,
    "fat": 0,
    "satFat": 0,
    "carbs": 1,
    "protein": 0,
    "sodium": 25,
    "barcodes": [
      "8992696408111"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "can",
    "summary": "Kopi hitam dingin siap minum tanpa gula dan nyaris 0 kalori — cocok untuk fokus kuliah tanpa lonjakan gula.",
    "servingNote": "1 kaleng (220 ml) = 0g gula dan hanya 5 kkal (Hijau — Rendah Gula).",
    "sugarTypeNote": "Bebas gula alami maupun gula tambahan (0g).",
    "alternativeIds": [
      "ucc-black-unsweetened",
      "americano-less-sugar"
    ]
  },
  {
    "id": "ucc-black-unsweetened",
    "name": "UCC Black Unsweetened Coffee",
    "brand": "UCC",
    "category": "Kopi",
    "size": "185 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 0,
    "fat": 0,
    "satFat": 0,
    "carbs": 0,
    "protein": 0,
    "sodium": 20,
    "barcodes": [
      "4901201103766"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#047857",
    "bottleType": "can",
    "summary": "Kopi hitam murni ala Jepang tanpa gula dan tanpa susu. Pilihan terbersih untuk pencinta kafein.",
    "servingNote": "1 kaleng (185 ml) = 0g gula, 0g lemak, dan 0 kalori.",
    "sugarTypeNote": "100% seduhan biji kopi murni tanpa pemanis apa pun.",
    "alternativeIds": [
      "nescafe-ice-black-zero",
      "ito-en-oiocha"
    ]
  },
  {
    "id": "americano-less-sugar",
    "name": "Cold Brew Americano Light",
    "brand": "Kopiko Lucky Day",
    "category": "Kopi",
    "size": "200 ml",
    "sugarPerPack": 4,
    "servingsPerPack": 1,
    "sugarPerServing": 4,
    "naturalSugar": 0,
    "addedSugar": 4,
    "calories": 25,
    "fat": 0,
    "satFat": 0,
    "carbs": 5,
    "protein": 0,
    "sodium": 30,
    "barcodes": [
      "8996001601150"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#0F766E",
    "bottleType": "bottle",
    "summary": "Kopi Americano dingin dengan sentuhan manis sangat ringan (hanya 1 sendok teh gula).",
    "servingNote": "1 botol (200 ml) = 4g gula (1 sdt) dan 25 kkal — tetap masuk level Hijau.",
    "sugarTypeNote": "Mengandung 4g gula tambahan ringan tanpa krimer lemak.",
    "alternativeIds": [
      "nescafe-ice-black-zero",
      "ucc-black-unsweetened"
    ]
  },
  {
    "id": "teh-pucuk-melati",
    "name": "Teh Melati",
    "brand": "Teh Pucuk Harum",
    "category": "Teh",
    "size": "350 ml",
    "sugarPerPack": 28,
    "servingsPerPack": 2,
    "sugarPerServing": 14,
    "naturalSugar": 0,
    "addedSugar": 28,
    "calories": 120,
    "fat": 0,
    "satFat": 0,
    "carbs": 30,
    "protein": 0,
    "sodium": 30,
    "barcodes": [
      "8996001600269"
    ],
    "colorBg": "#FFFBEB",
    "colorAccent": "#B45309",
    "bottleType": "bottle",
    "summary": "Teh melati kemasan paling populer di kantin dan minimarket. Waspadai 2 takaran saji pada label.",
    "servingNote": "Jebakan label: tertulis 14g per sajian, padahal 1 botol = 2 sajian sehingga totalnya 28g gula (7 sdt).",
    "sugarTypeNote": "100% gula tambahan (28g sukrosa) tanpa kandungan serat atau protein.",
    "alternativeIds": [
      "ito-en-oiocha",
      "teh-botol-tawar",
      "ichitan-unsweetened"
    ]
  },
  {
    "id": "frestea-apel",
    "name": "Teh Apel",
    "brand": "Frestea",
    "category": "Teh",
    "size": "350 ml",
    "sugarPerPack": 30,
    "servingsPerPack": 2,
    "sugarPerServing": 15,
    "naturalSugar": 0,
    "addedSugar": 30,
    "calories": 130,
    "fat": 0,
    "satFat": 0,
    "carbs": 32,
    "protein": 0,
    "sodium": 35,
    "barcodes": [
      "8992761142018"
    ],
    "colorBg": "#FEF2F2",
    "colorAccent": "#B91C1C",
    "bottleType": "bottle",
    "summary": "Teh rasa apel menyegarkan yang menyumbang 60% batas gula harian dalam satu botol.",
    "servingNote": "1 botol (350 ml) berisi 2 takaran saji x 15g = 30g gula (7,5 sendok teh).",
    "sugarTypeNote": "Seluruh 30g adalah gula tambahan cair.",
    "alternativeIds": [
      "ito-en-oiocha",
      "teh-botol-tawar"
    ]
  },
  {
    "id": "teh-botol-original",
    "name": "Teh Botol Original",
    "brand": "Sosro",
    "category": "Teh",
    "size": "350 ml",
    "sugarPerPack": 24,
    "servingsPerPack": 1,
    "sugarPerServing": 24,
    "naturalSugar": 0,
    "addedSugar": 24,
    "calories": 100,
    "fat": 0,
    "satFat": 0,
    "carbs": 25,
    "protein": 0,
    "sodium": 15,
    "barcodes": [
      "8996006851017"
    ],
    "colorBg": "#FEF3C7",
    "colorAccent": "#92400E",
    "bottleType": "bottle",
    "summary": "Teh melati manis klasik Indonesia dengan kadar gula setara 6 sendok teh per botol.",
    "servingNote": "1 botol (350 ml) = 24g gula (6 sendok teh) atau 48% batas harian.",
    "sugarTypeNote": "100% gula pasir tambahan (24g sukrosa).",
    "alternativeIds": [
      "teh-botol-tawar",
      "ito-en-oiocha"
    ]
  },
  {
    "id": "teh-pucuk-less-sugar",
    "name": "Teh Melati Less Sugar",
    "brand": "Teh Pucuk Harum",
    "category": "Teh",
    "size": "350 ml",
    "sugarPerPack": 14,
    "servingsPerPack": 2,
    "sugarPerServing": 7,
    "naturalSugar": 0,
    "addedSugar": 14,
    "calories": 60,
    "fat": 0,
    "satFat": 0,
    "carbs": 15,
    "protein": 0,
    "sodium": 25,
    "barcodes": [
      "8996001600450"
    ],
    "colorBg": "#FFFBEB",
    "colorAccent": "#D97706",
    "bottleType": "bottle",
    "summary": "Versi pengurangan gula 50% dibanding varian reguler, masuk kategori Gula Sedang.",
    "servingNote": "1 botol (350 ml) berisi 2 sajian x 7g = 14g gula (3,5 sdt).",
    "sugarTypeNote": "Tetap 100% gula tambahan, namun setengah lebih rendah dari varian reguler.",
    "alternativeIds": [
      "ito-en-oiocha",
      "teh-botol-tawar"
    ]
  },
  {
    "id": "ito-en-oiocha",
    "name": "Oi Ocha Unsweetened Green Tea",
    "brand": "Ito En",
    "category": "Teh",
    "size": "350 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 0,
    "fat": 0,
    "satFat": 0,
    "carbs": 0,
    "protein": 0,
    "sodium": 15,
    "barcodes": [
      "8997035600019"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "bottle",
    "summary": "Teh hijau tawar asli tanpa gula dan 0 kalori, kaya antioksidan katekin (Hijau — Rendah Gula).",
    "servingNote": "1 botol (350 ml) = 0g gula, 0 kalori, dan aman diminum setiap hari.",
    "sugarTypeNote": "Bebas gula sepenuhnya (0g gula alami maupun tambahan).",
    "alternativeIds": [
      "teh-botol-tawar",
      "ichitan-unsweetened"
    ]
  },
  {
    "id": "teh-botol-tawar",
    "name": "Teh Botol Tawar",
    "brand": "Sosro",
    "category": "Teh",
    "size": "350 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 0,
    "fat": 0,
    "satFat": 0,
    "carbs": 0,
    "protein": 0,
    "sodium": 10,
    "barcodes": [
      "8996006851444"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#15803D",
    "bottleType": "bottle",
    "summary": "Teh melati tawar tanpa gula sama sekali. Pengganti terbaik saat haus di minimarket.",
    "servingNote": "1 botol (350 ml) = 0g gula dan 0 kalori.",
    "sugarTypeNote": "100% seduhan daun teh melati tanpa tambahan pemanis.",
    "alternativeIds": [
      "ito-en-oiocha",
      "ichitan-unsweetened"
    ]
  },
  {
    "id": "ichitan-unsweetened",
    "name": "Teh Hijau Tawar Tanpa Gula",
    "brand": "Ichitan",
    "category": "Teh",
    "size": "310 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 0,
    "fat": 0,
    "satFat": 0,
    "carbs": 0,
    "protein": 0,
    "sodium": 15,
    "barcodes": [
      "8997214560214"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#047857",
    "bottleType": "bottle",
    "summary": "Teh hijau organik siap minum 0g gula dengan aroma ringan dan menyegarkan.",
    "servingNote": "1 botol (310 ml) = 0g gula dan 0 kkal, 0% kontribusi batas gula harian.",
    "sugarTypeNote": "Tanpa gula tambahan maupun pemanis buatan.",
    "alternativeIds": [
      "ito-en-oiocha",
      "teh-botol-tawar"
    ]
  },
  {
    "id": "hydro-coco-250",
    "name": "Natural Health Drink 250 ml",
    "brand": "Hydro Coco",
    "category": "Ice Coconut",
    "size": "250 ml",
    "sugarPerPack": 10,
    "servingsPerPack": 1,
    "sugarPerServing": 10,
    "naturalSugar": 10,
    "addedSugar": 0,
    "calories": 60,
    "fat": 0,
    "satFat": 0,
    "carbs": 14,
    "protein": 0,
    "sodium": 75,
    "barcodes": [
      "8992802620017"
    ],
    "colorBg": "#ECFEFF",
    "colorAccent": "#0E7490",
    "bottleType": "carton",
    "summary": "Air kelapa asli dalam kemasan 250 ml yang membantu hidrasi dengan kadar gula sedang.",
    "servingNote": "1 kotak (250 ml) = 1 takaran saji dengan 10g gula (2,5 sendok teh).",
    "sugarTypeNote": "Gula alami dari air kelapa asli tanpa tambahan pemanis buatan.",
    "alternativeIds": [
      "air-kelapa-murni-200",
      "hydro-coco-mini-zero"
    ]
  },
  {
    "id": "hydro-coco-500",
    "name": "Air Kelapa Hydro Coco 500 ml",
    "brand": "Hydro Coco",
    "category": "Ice Coconut",
    "size": "500 ml",
    "sugarPerPack": 20,
    "servingsPerPack": 2,
    "sugarPerServing": 10,
    "naturalSugar": 20,
    "addedSugar": 0,
    "calories": 120,
    "fat": 0,
    "satFat": 0,
    "carbs": 28,
    "protein": 0,
    "sodium": 150,
    "barcodes": [
      "8992802620055"
    ],
    "colorBg": "#F0FDFA",
    "colorAccent": "#0F766E",
    "bottleType": "carton",
    "summary": "Kemasan besar 500 ml air kelapa asli. Karena porsinya dua kali lipat, total gulanya menjadi 20g.",
    "servingNote": "1 kotak (500 ml) berisi 2 takaran saji x 10g = 20g gula (5 sdt). Cocok diminum bertahap.",
    "sugarTypeNote": "20g gula alami air kelapa tanpa gula pasir tambahan.",
    "alternativeIds": [
      "hydro-coco-mini-zero",
      "air-kelapa-murni-200"
    ]
  },
  {
    "id": "wong-coco-air-kelapa",
    "name": "Air Kelapa",
    "brand": "Wong Coco",
    "category": "Ice Coconut",
    "size": "250 ml",
    "sugarPerPack": 9,
    "servingsPerPack": 1,
    "sugarPerServing": 9,
    "naturalSugar": 9,
    "addedSugar": 0,
    "calories": 50,
    "fat": 0,
    "satFat": 0,
    "carbs": 12,
    "protein": 0,
    "sodium": 65,
    "barcodes": [
      "8992942310112"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "carton",
    "summary": "Minuman air kelapa murni yang ringan dengan elektrolit alami dan 0g gula tambahan.",
    "servingNote": "1 kemasan (250 ml) = 9g gula (≈ 2,3 sdt) atau hanya 18% batas harian.",
    "sugarTypeNote": "100% gula alami kelapa muda (0g gula tambahan).",
    "alternativeIds": [
      "air-kelapa-murni-200",
      "hydro-coco-mini-zero"
    ]
  },
  {
    "id": "kara-coconut-water",
    "name": "Coconut Water",
    "brand": "Kara",
    "category": "Ice Coconut",
    "size": "330 ml",
    "sugarPerPack": 11,
    "servingsPerPack": 1,
    "sugarPerServing": 11,
    "naturalSugar": 11,
    "addedSugar": 0,
    "calories": 65,
    "fat": 0,
    "satFat": 0,
    "carbs": 15,
    "protein": 0,
    "sodium": 80,
    "barcodes": [
      "8992745610335"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#15803D",
    "bottleType": "carton",
    "summary": "Air kelapa murni kemasan 330 ml yang segar dan ramah untuk menggantikan teh manis atau soda.",
    "servingNote": "1 kotak (330 ml) = 11g gula (≈ 2,8 sendok teh), masuk kategori Gula Sedang.",
    "sugarTypeNote": "Seluruh 11g merupakan gula alami dari buah kelapa segar.",
    "alternativeIds": [
      "air-kelapa-murni-200",
      "hydro-coco-mini-zero"
    ]
  },
  {
    "id": "cocobit-air-kelapa",
    "name": "Air Kelapa Nata de Coco",
    "brand": "CocoBit",
    "category": "Ice Coconut",
    "size": "350 ml",
    "sugarPerPack": 14,
    "servingsPerPack": 1,
    "sugarPerServing": 14,
    "naturalSugar": 8,
    "addedSugar": 6,
    "calories": 90,
    "fat": 0,
    "satFat": 0,
    "carbs": 21,
    "protein": 0,
    "sodium": 70,
    "barcodes": [
      "8996001602010"
    ],
    "colorBg": "#ECFEFF",
    "colorAccent": "#0284C7",
    "bottleType": "bottle",
    "summary": "Minuman air kelapa dengan potongan nata de coco kenyal, berkategori Gula Sedang.",
    "servingNote": "1 botol (350 ml) = 14g gula (3,5 sendok teh) atau 28% batas harian.",
    "sugarTypeNote": "8g gula alami air kelapa ditambah 6g gula tambahan dari nata de coco.",
    "alternativeIds": [
      "air-kelapa-murni-200",
      "hydro-coco-mini-zero"
    ]
  },
  {
    "id": "hydro-coco-mini-zero",
    "name": "Air Kelapa Mini No Added Sugar",
    "brand": "Hydro Coco",
    "category": "Ice Coconut",
    "size": "150 ml",
    "sugarPerPack": 5,
    "servingsPerPack": 1,
    "sugarPerServing": 5,
    "naturalSugar": 5,
    "addedSugar": 0,
    "calories": 35,
    "fat": 0,
    "satFat": 0,
    "carbs": 8,
    "protein": 0,
    "sodium": 45,
    "barcodes": [
      "8992802620154"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "carton",
    "summary": "Porsi praktis 150 ml air kelapa asli tanpa gula tambahan yang pas di ambang Hijau (5g).",
    "servingNote": "1 kemasan (150 ml) = 5g gula alami (≈ 1,3 sdt) dan hanya 35 kkal.",
    "sugarTypeNote": "100% gula alami air kelapa, 0g gula tambahan.",
    "alternativeIds": [
      "air-kelapa-murni-200",
      "ito-en-oiocha"
    ]
  },
  {
    "id": "air-kelapa-murni-200",
    "name": "Pure Young Coconut Water Light",
    "brand": "Cocomax",
    "category": "Ice Coconut",
    "size": "200 ml",
    "sugarPerPack": 4,
    "servingsPerPack": 1,
    "sugarPerServing": 4,
    "naturalSugar": 4,
    "addedSugar": 0,
    "calories": 30,
    "fat": 0,
    "satFat": 0,
    "carbs": 7,
    "protein": 0,
    "sodium": 50,
    "barcodes": [
      "8858891302006"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#047857",
    "bottleType": "bottle",
    "summary": "Air kelapa muda murni ringan dengan hanya 1 sendok teh gula alami untuk hidrasi sehat.",
    "servingNote": "1 botol (200 ml) = 4g gula (1 sdt) atau 8% batas harian — Hijau (Rendah Gula).",
    "sugarTypeNote": "100% gula alami buah kelapa muda tanpa pemanis buatan.",
    "alternativeIds": [
      "hydro-coco-mini-zero",
      "teh-botol-tawar"
    ]
  },
  {
    "id": "coca-cola-original",
    "name": "Coca-Cola Original",
    "brand": "Coca-Cola",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 35,
    "servingsPerPack": 1,
    "sugarPerServing": 35,
    "naturalSugar": 0,
    "addedSugar": 35,
    "calories": 140,
    "fat": 0,
    "satFat": 0,
    "carbs": 35,
    "protein": 0,
    "sodium": 45,
    "barcodes": [
      "8992761136017"
    ],
    "colorBg": "#FEF2F2",
    "colorAccent": "#DC2626",
    "bottleType": "can",
    "summary": "Minuman berkarbonasi klasik dengan kadar gula sangat tinggi — menghabiskan 70% jatah harian.",
    "servingNote": "1 kaleng (330 ml) mengandung 35g gula, setara hampir 9 sendok teh gula pasir.",
    "sugarTypeNote": "100% gula tambahan cair yang sangat cepat menaikkan kadar gula darah.",
    "alternativeIds": [
      "coca-cola-zero",
      "sprite-zero"
    ]
  },
  {
    "id": "sprite-original",
    "name": "Sprite Original",
    "brand": "Sprite",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 33,
    "servingsPerPack": 1,
    "sugarPerServing": 33,
    "naturalSugar": 0,
    "addedSugar": 33,
    "calories": 135,
    "fat": 0,
    "satFat": 0,
    "carbs": 33,
    "protein": 0,
    "sodium": 55,
    "barcodes": [
      "8992761136024"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#16A34A",
    "bottleType": "can",
    "summary": "Soda bening rasa lemon-jeruk nipis. Meski warnanya bening, gulanya tetap sangat tinggi.",
    "servingNote": "1 kaleng (330 ml) = 33g gula (≈ 8,3 sendok teh) atau 66% batas harian.",
    "sugarTypeNote": "Seluruh 33g merupakan gula tambahan tanpa nutrisi mikro.",
    "alternativeIds": [
      "sprite-zero",
      "coca-cola-zero"
    ]
  },
  {
    "id": "fanta-orange",
    "name": "Fanta Orange",
    "brand": "Fanta",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 36,
    "servingsPerPack": 1,
    "sugarPerServing": 36,
    "naturalSugar": 0,
    "addedSugar": 36,
    "calories": 150,
    "fat": 0,
    "satFat": 0,
    "carbs": 36,
    "protein": 0,
    "sodium": 50,
    "barcodes": [
      "8992761136031"
    ],
    "colorBg": "#FFF7ED",
    "colorAccent": "#EA580C",
    "bottleType": "can",
    "summary": "Soda rasa jeruk dengan kadar gula tertinggi di katalog bersama Pepsi (36g per kaleng).",
    "servingNote": "1 kaleng (330 ml) = 36g gula (9 sendok teh), menyita 72% batas harian 50g.",
    "sugarTypeNote": "100% gula tambahan cair dengan perisa jeruk.",
    "alternativeIds": [
      "sprite-zero",
      "coca-cola-zero"
    ]
  },
  {
    "id": "pepsi-original",
    "name": "Pepsi Original",
    "brand": "Pepsi",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 36,
    "servingsPerPack": 1,
    "sugarPerServing": 36,
    "naturalSugar": 0,
    "addedSugar": 36,
    "calories": 150,
    "fat": 0,
    "satFat": 0,
    "carbs": 36,
    "protein": 0,
    "sodium": 40,
    "barcodes": [
      "8995022010331"
    ],
    "colorBg": "#EFF6FF",
    "colorAccent": "#1D4ED8",
    "bottleType": "can",
    "summary": "Minuman kola berkarbonasi dengan kadar gula sangat tinggi setara 9 sendok teh per kaleng.",
    "servingNote": "1 kaleng (330 ml) = 36g gula (9 sendok teh) atau 72% dari batas aman harian.",
    "sugarTypeNote": "Seluruh 36g adalah gula tambahan cair (sirup fruktosa/sukrosa).",
    "alternativeIds": [
      "coca-cola-zero",
      "sprite-zero"
    ]
  },
  {
    "id": "big-cola-original",
    "name": "Big Cola Original",
    "brand": "Big Cola",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 34,
    "servingsPerPack": 1,
    "sugarPerServing": 34,
    "naturalSugar": 0,
    "addedSugar": 34,
    "calories": 140,
    "fat": 0,
    "satFat": 0,
    "carbs": 34,
    "protein": 0,
    "sodium": 35,
    "barcodes": [
      "8997021090339"
    ],
    "colorBg": "#FEF2F2",
    "colorAccent": "#991B1B",
    "bottleType": "bottle",
    "summary": "Minuman kola kemasan botol yang populer karena ekonomis, namun sangat tinggi gula.",
    "servingNote": "Per porsi 330 ml mengandung 34g gula (8,5 sendok teh) atau 68% batas harian.",
    "sugarTypeNote": "100% gula tambahan cair.",
    "alternativeIds": [
      "coca-cola-zero",
      "sprite-zero"
    ]
  },
  {
    "id": "coca-cola-zero",
    "name": "Coca-Cola Zero Sugar",
    "brand": "Coca-Cola",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 0,
    "fat": 0,
    "satFat": 0,
    "carbs": 0,
    "protein": 0,
    "sodium": 40,
    "barcodes": [
      "8992761136994"
    ],
    "colorBg": "#ECFDF5",
    "colorAccent": "#059669",
    "bottleType": "can",
    "summary": "Soda kola bebas gula (0g) dan 0 kalori sebagai alternatif jauh lebih aman dibanding soda reguler.",
    "servingNote": "1 kaleng (330 ml) = 0g gula dan 0 kalori (Hijau — Rendah Gula).",
    "sugarTypeNote": "Menggunakan pemanis non-kalori tanpa sukrosa, tetap utamakan air putih untuk hidrasi utama.",
    "alternativeIds": [
      "sprite-zero",
      "air-kelapa-murni-200"
    ]
  },
  {
    "id": "sprite-zero",
    "name": "Sprite Zero Sugar",
    "brand": "Sprite",
    "category": "Soda",
    "size": "330 ml",
    "sugarPerPack": 0,
    "servingsPerPack": 1,
    "sugarPerServing": 0,
    "naturalSugar": 0,
    "addedSugar": 0,
    "calories": 0,
    "fat": 0,
    "satFat": 0,
    "carbs": 0,
    "protein": 0,
    "sodium": 45,
    "barcodes": [
      "8992761136987"
    ],
    "colorBg": "#F0FDF4",
    "colorAccent": "#047857",
    "bottleType": "can",
    "summary": "Soda rasa lemon-jeruk nipis segar dengan 0g gula dan 0 kalori.",
    "servingNote": "1 kaleng (330 ml) = 0g gula, menghemat 33g gula dibanding Sprite Original.",
    "sugarTypeNote": "Bebas gula pasir (0g) — cocok sebagai transisi mengurangi minuman bersoda manis.",
    "alternativeIds": [
      "coca-cola-zero",
      "ito-en-oiocha"
    ]
  }
];

const CATEGORIES = ['Semua', 'Milk', 'Juice', 'Yogurt', 'Kopi', 'Teh', 'Ice Coconut', 'Soda'];

const SUGAR_LEVELS = [
  { id: 'Semua', label: 'Semua Level', dotColor: '' },
  { id: 'Rendah', label: 'Hijau — Rendah Gula (≤ 5g)', dotColor: 'bg-[#059669]' },
  { id: 'Sedang', label: 'Kuning — Gula Sedang (6–15g)', dotColor: 'bg-[#EAB308]' },
  { id: 'Tinggi', label: 'Merah — Tinggi Gula (> 15g)', dotColor: 'bg-[#DC2626]' }
];

// Sampel label bahasa asing & produk luar katalog untuk demo Foto Manual / Translasi
const FOREIGN_LABEL_SAMPLES = [
  {
    id: 'sample-jp-matcha',
    labelName: 'Label Jepang — Kyoto Matcha Latte (280 ml)',
    language: 'Bahasa Jepang (日本語)',
    productName: 'Kyoto Matcha Latte (Produk Impor Jepang)',
    predictedCategory: 'Teh',
    rawLabelText: '栄養成分表示 (1本 280mlあたり)\nエネルギー: 165 kcal\nたんぱく質: 3.2 g\n脂質: 4.5 g (飽和脂肪酸 2.8 g)\n炭水化物: 28.0 g\n糖類: 24.0 g\n食塩相当量: 0.25 g (ナトリウム 100 mg)',
    size: '280 ml'
  },
  {
    id: 'sample-kr-banana',
    labelName: 'Label Korea — Binggrae Banana Milk (200 ml)',
    language: 'Bahasa Korea (한국어)',
    productName: 'Banana Flavored Milk (Produk Impor Korea)',
    predictedCategory: 'Milk',
    rawLabelText: '영양정보 총 내용량 200ml\n열량 (칼로리): 170 kcal\n나트륨: 110 mg\n탄수화물: 26 g\n당류: 22 g\n지방: 5.0 g (포화지방 3.2 g)\n단백질: 6.0 g',
    size: '200 ml'
  },
  {
    id: 'sample-en-energy',
    labelName: 'Label Inggris — Spark Energy Drink (250 ml)',
    language: 'Bahasa Inggris (English)',
    productName: 'Spark Citrus Energy Drink (Luar Katalog)',
    predictedCategory: 'Soda',
    rawLabelText: 'Nutrition Facts — Serving Size: 1 Can (250 ml)\nCalories: 115 kcal\nTotal Fat: 0 g (Saturated Fat: 0 g)\nTotal Carbohydrate: 28 g\nTotal Sugars: 27 g (Includes 27 g Added Sugars)\nProtein: 0 g\nSodium: 180 mg',
    size: '250 ml'
  }
];
