/* =====================================================================
   MZG CONNECT — Contact & social links
   Yahan apni asal contact details likhein. Jo khaali ("") rahe,
   woh website par nahi dikhega.
   ===================================================================== */
window.MZG_SITE = {
  email: "",          // e.g. "hello@mzgconnect.com"  → contact form isi par email bhejega
  whatsapp: "",       // e.g. "+923001234567"         → email na ho to form WhatsApp kholega
  phone: "",          // e.g. "+92 300 1234567"
  location: "Muzaffargarh, Punjab, Pakistan",
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
    youtube: "",
    tiktok: ""
  }
};

/* =====================================================================
   MZG CONNECT — PROJECTS DATA
   ---------------------------------------------------------------------
   Yahi ek file hai jise edit kar ke aap projects add / update karte hain.
   This is the ONLY file you edit to add or update projects.

   • Naya project = neeche wali list mein ek naya { ... } block.
   • Har block ke baad comma (,) zaroor lagayein.
   • Jo field khaali chhor dein ("" ya []), website us section ko
     khud hi chhupa degi — kuch toot-ta nahi.

   Full guide: README.md
   (Contact details upar MZG_SITE mein, projects neeche MZG_PROJECTS mein.)
   ===================================================================== */

window.MZG_PROJECTS = [

  {
    /* ---------- BASIC INFO ---------- */
    id: "lms-al-madaris",                 // URL ke liye unique naam (small letters, dashes). Page: project.html?id=lms-al-madaris
    name: "LMS Al-Madaris",
    category: "Islamic Learning Management System",
    status: "Coming Soon",                // "Completed" | "In Progress" | "Coming Soon" | "" (khaali = badge nahi dikhega)
    featured: true,                       // true = homepage par bara "Featured" card

    /* ---------- TEXT ---------- */
    shortDescription:
      "An Islamic Learning Management System currently under development by the MZG Connect team. Coming soon.",
    description: [
      // Har paragraph alag line mein, quotes ke andar. Project ki asal tafseelat yahan likhein.
      "LMS Al-Madaris is an Islamic Learning Management System being developed by the MZG Connect team as part of the Digital Muzaffargarh Initiative.",
      "The project is currently under development. Full details, features and screenshots will be shared here once it launches."
    ],
    problem: "",                          // Kis masle ko hal kiya? (khaali = section hidden)
    solution: "",                         // Team ne kya hal banaya?
    features: [
      // "Feature 1", "Feature 2", ...  — sirf asal features likhein
    ],

    /* ---------- IMAGES ---------- */
    // Images ko baqi files ke saath repository ke main folder mein upload karein (koi folder nahi).
    cover: "",                            // e.g. "lms-al-madaris-cover.webp"  (khaali = branded placeholder)
    screenshots: [
      // { src: "lms-al-madaris-dashboard.webp", caption: "Admin dashboard" },
    ],

    /* ---------- TEAM & TECH ---------- */
    technologies: [
      // "HTML", "CSS", "JavaScript", ...
    ],
    team: [
      // { name: "Anam Majid", role: "Design & Documentation" },
    ],

    /* ---------- LINKS ---------- */
    links: {
      demo: "",                           // Live demo URL (khaali = button hidden)
      github: "",                         // GitHub repo URL
      portfolio: ""                       // Behance / portfolio / case study URL
    }
  }

  /* ---- NAYA PROJECT YAHAN ADD KAREIN ----
     Upar wale block ke band "}" ke baad comma lagayein, phir
     README.md se "Blank template" copy kar ke yahan paste karein.
  */

];
