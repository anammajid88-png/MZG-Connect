/* =====================================================================
   MZG CONNECT — BUSINESSES DATA  (yehi ek file edit karein)
   ---------------------------------------------------------------------
   • Naya business = ek naya { ... } block add karein (comma na bhoolein).
   • Jo field khaali ("" ya []) ho woh website par nahi dikhta.
   • phones   : call ke liye numbers, jaise "0301 6967273"
   • whatsapp : sirf digits, international format, jaise "923016967273".
                Khaali ho to card ka WhatsApp button MZG Connect ke number par
                "is business ke bare mein puchna hai" message kholta hai.
   • image    : circular photo ka file name (isi folder mein)
   • verifyNote : sirf aap ke liye — website par NAHI dikhta.
   ===================================================================== */

/* MZG Connect ka apna WhatsApp (popup + floating icon + general contact) */
window.MZG_WHATSAPP = {
  display: "0316 8687805",
  international: "923168687805"
};

/* ---- Featured Local Store (WordPress) ----
   Jab store ka link mil jaye to sirf WORDPRESS_STORE_URL mein paste kar dein.
   Khaali raha to button "Coming soon" dikhayega (koi fake link nahi). */
window.WORDPRESS_STORE_URL = "";
window.MZG_FEATURED_STORE = {
  name: "",            // e.g. "Store Name"  (khaali = "Featured Local Store")
  intro: "Our first featured local online store is on its way. Soon you will be able to browse products from a Muzaffargarh business and order online.",
  image: ""            // e.g. "biz-bakesome.webp"  (khaali = branded placeholder)
};

window.MZG_BUSINESSES = [
  {
    id: 1,
    name: "Gulshan-e-Nirala Sweets & Bakers",
    category: "Sweets & Bakery",
    description: "A sweets and bakery shop in Old Sabazi Mandi, Muzaffargarh, with a display of mithai and cakes.",
    location: "Old Sabazi Mandi Rd, Muzaffargarh",
    phones: ["0321 7480341"], whatsapp: "",
    image: "biz-gulshan-nirala.webp",
    keywords: ["sweets", "bakery", "mithai", "cakes", "bakers", "گلشن نرالا", "مٹھائی", "بیکرز"],
    website: "", featured: false,
    verifyNote: "Number owner ne confirm kiya. WhatsApp hai ya nahi — confirm karna baaki."
  },
  {
    id: 2,
    name: "Shades of Beauty",
    category: "Ladies Salon & Training Center",
    description: "A ladies salon and training center on Jhang Road, Muzaffargarh.",
    location: "Madina Plaza, Jhang Road, opposite Bank of Punjab, Muzaffargarh",
    phones: ["0303 9070338"], whatsapp: "",
    image: "biz-shades-of-beauty.webp",
    keywords: ["salon", "beauty", "ladies", "training", "parlour", "parlor", "makeup", "بیوٹی"],
    website: "", featured: false,
    verifyNote: "Number signboard aur owner dono se match. WhatsApp confirm karna baaki."
  },
  {
    id: 3,
    name: "BakeSome",
    category: "Cake, Dessert & Coffee",
    description: "A cafe and bakery offering cakes, desserts and coffee, including customized cakes and matcha.",
    location: "Muzaffargarh, Pakistan",
    phones: ["0310 6133255"], whatsapp: "",
    image: "biz-bakesome.webp",
    keywords: ["cake", "dessert", "coffee", "cafe", "matcha", "customized cakes", "bakery"],
    website: "", featured: false,
    verifyNote: "Number owner ne confirm kiya. WhatsApp confirm karna baaki."
  },
  {
    id: 4,
    name: "Gourmet Foods",
    category: "Cakes, Biscuits & Mithai",
    description: "A food and bakery store offering cakes, biscuits and mithai, with a food and drink counter.",
    location: "Muzaffargarh, Pakistan",
    phones: ["0302 0752021"], whatsapp: "",
    image: "biz-gourmet-foods.webp",
    keywords: ["gourmet", "foods", "cakes", "biscuits", "mithai", "food", "drink", "bakery", "sweets"],
    website: "", featured: false,
    verifyNote: "Number owner ne confirm kiya. WhatsApp confirm karna baaki."
  },
  {
    id: 5,
    name: "Al-Kareem Chargha House",
    category: "Chargha House (Restaurant)",
    description: "A chargha house in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: ["0301 6967273", "0303 6448010"], whatsapp: "",
    image: "biz-al-kareem-chargha.webp",
    keywords: ["chargha", "restaurant", "food", "al kareem", "الکریم", "چرغہ", "ہاؤس"],
    website: "", featured: false,
    verifyNote: "Numbers signboard se. WhatsApp confirm karna baaki."
  },
  {
    id: 6,
    name: "Pak Green Pharmacy",
    category: "Pharmacy",
    description: "A pharmacy in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: ["0301 7883500", "0306 7334448"], whatsapp: "",
    image: "biz-pak-green-pharmacy.webp",
    keywords: ["pharmacy", "medicine", "medical", "chemist", "drugs", "پاک گرین", "فارمیسی", "دوائی"],
    website: "", featured: false,
    verifyNote: "Numbers signboard se. WhatsApp confirm karna baaki."
  },
  {
    id: 7,
    name: "Farhan Pharmacy",
    category: "Pharmacy",
    description: "A pharmacy in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: [], whatsapp: "",
    image: "biz-farhan-pharmacy.webp",
    keywords: ["pharmacy", "medicine", "medical", "chemist", "farhan", "فرحان", "فارمیسی"],
    website: "", featured: false,
    verifyNote: "VERIFY: photo dhundhli hai. Signboard shayad '0300-6808751' dikhata hai — tasdeeq ke baad phones mein likhein."
  },
  {
    id: 8,
    name: "Rashid Iron Store",
    category: "Iron Store",
    description: "An iron store in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: [], whatsapp: "",
    image: "biz-rashid-iron-store.webp",
    keywords: ["iron", "store", "hardware", "steel", "راشد", "آئرن", "سٹور"],
    website: "", featured: false,
    verifyNote: "VERIFY: signboard par 3 numbers hain (shayad 0300-6860700, 0309-7299250, 0300-6860082) lekin photo chhoti/dhundhli hai — tasdeeq ke baad likhein."
  },
  {
    id: 9,
    name: "Adeel Honda Service",
    category: "Honda Service",
    description: "A Honda service shop in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: [], whatsapp: "",
    image: "biz-adeel-honda-service.webp",
    keywords: ["honda", "service", "motorcycle", "bike", "repair", "عدیل", "ہنڈا", "سروس"],
    website: "", featured: false,
    verifyNote: "VERIFY: signboard par shayad 0300-5555324 / 0333-6026208 hai lekin photo dhundhli hai — tasdeeq ke baad likhein."
  },
  {
    id: 10,
    name: "Alizay Baking",
    category: "Bakery",
    description: "A bakery in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: ["0306 1919029"], whatsapp: "",
    image: "biz-alizay-baking.webp",
    keywords: ["baking", "bakery", "cake", "cakes", "alizay"],
    website: "", featured: false,
    verifyNote: "WhatsApp confirm karna baaki."
  },
  {
    id: 11,
    name: "Al-Nisa Boutique",
    category: "Boutique",
    description: "A boutique in Muzaffargarh.",
    location: "Muzaffargarh, Pakistan",
    phones: ["0333 6020920"], whatsapp: "",
    image: "biz-al-nisa-boutique.webp",
    keywords: ["boutique", "clothes", "dress", "fashion", "al nisa", "alnisa", "ladies"],
    website: "", featured: false,
    verifyNote: "WhatsApp confirm karna baaki."
  }
  /* ---- Naya business yahan add karein(copy upar wala block). Website par "Your business here" card hamesha end mein rehta hai. ---- */
];
