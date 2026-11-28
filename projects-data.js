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
   ===================================================================== */

window.MZG_PROJECTS = [

  {
    /* ---------- BASIC INFO ---------- */
    id: "lms-al-madaris",                 // URL ke liye unique naam (small letters, dashes). Page: project.html?id=lms-al-madaris
    name: "LMS Al-Madaris",
    category: "Islamic Learning Management System",
    status: "",                           // "Completed" | "In Progress" | "Planned" | "" (khaali = badge nahi dikhega)
    featured: true,                       // true = homepage par bara "Featured" card

    /* ---------- TEXT ---------- */
    shortDescription:
      "An Islamic Learning Management System developed by the MZG Connect team.",
    description: [
      // Har paragraph alag line mein, quotes ke andar. Project ki asal tafseelat yahan likhein.
      "LMS Al-Madaris is an Islamic Learning Management System developed by the MZG Connect team as part of the Digital Muzaffargarh Initiative."
    ],
    problem: "",                          // Kis masle ko hal kiya? (khaali = section hidden)
    solution: "",                         // Team ne kya hal banaya?
    features: [
      // "Feature 1", "Feature 2", ...  — sirf asal features likhein
    ],

    /* ---------- IMAGES ---------- */
    // Images ko assets/projects/<id>/ folder mein rakhein.
    cover: "",                            // e.g. "assets/projects/lms-al-madaris/cover.webp"  (khaali = branded placeholder)
    screenshots: [
      // { src: "assets/projects/lms-al-madaris/dashboard.webp", caption: "Admin dashboard" },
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
