# MZG Connect — Alizay Baking project update

The featured **LMS Al-Madaris** entry has been replaced with **Alizay Baking**.
The interactive presentation and its assets are included in `alizay-baking/`.
The project detail page links to it using the **Interactive Presentation** button.

**Important project status:** the supplied presentation describes the WordPress site as developed and tested locally in LocalWP. It also identifies public hosting, payment gateway setup, and working form/newsletter delivery as future work. The MZG Connect project page therefore does not claim that Alizay Baking is publicly live.

To preview locally, open `index.html` in a browser. For Vercel, upload/deploy the contents of this folder as the project root, preserving all subfolders and file paths.

---

# MZG Connect Website — Projects Guide

**Connecting Ideas. Creating Digital Impact.** · Digital Muzaffargarh Initiative

Yeh guide batati hai ke website mein **naya project kaise add karna hai**, images kaise lagani hain, details kaise edit karni hain aur links kaise dene hain — website ko dobara design ya rebuild kiye baghair.

> **Short version:** Projects sirf ek file mein rehte hain → `js/projects-data.js`.
> Naya project = us file mein ek naya block. Bas. Homepage card, filter button aur details page khud ban jaate hain.

---

## 1. Folder structure

```
mzg-connect/
├── index.html              ← Homepage (saare sections)
├── project.html            ← Project details TEMPLATE (har project ke liye ek hi page)
├── README.md               ← Yeh guide
├── css/
│   └── style.css           ← Design / colors (brand colors top par)
├── js/
│   ├── projects-data.js    ← ⭐ PROJECTS YAHAN ADD / EDIT KAREIN
│   ├── site-config.js      ← Email, WhatsApp, phone, social links
│   ├── components.js       ← Project card component (edit ki zaroorat nahi)
│   ├── project-page.js     ← Details page builder (edit ki zaroorat nahi)
│   └── main.js             ← Menu, animations, filters (edit ki zaroorat nahi)
└── assets/
    ├── logo.webp
    ├── team/               ← Team photos
    └── projects/
        └── lms-al-madaris/ ← Har project ka apna folder
```

Aapko normally sirf **3 cheezein** chhoni hain:
1. `js/projects-data.js` — projects
2. `assets/projects/<project-id>/` — project images
3. `js/site-config.js` — contact details

---

## 2. Website kaise chalayein (preview)

- **Sab se aasaan:** `index.html` par double-click karein — browser mein khul jayegi. Koi install nahi chahiye.
- **Online karna ho:** poora `mzg-connect` folder upload kar dein — GitHub Pages, Netlify (drag & drop), Vercel ya kisi bhi hosting par. Koi server/database nahi chahiye.

---

## 3. Naya project add karna (step by step)

### Step 1 — Project ka `id` sochein
`id` project ka chhota, unique naam hai jo URL mein aata hai.
- Sirf **small letters, numbers aur dash (-)**. Space nahi.
- ✅ `school-website`, `clinic-booking-app`, `mzg-business-directory`
- ❌ `School Website`, `clinic_app!`

Details page ka address khud ban jayega: `project.html?id=school-website`

### Step 2 — Images ka folder banayein
`assets/projects/` ke andar **id ke naam se** folder banayein:
```
assets/projects/school-website/
    cover.webp
    home.webp
    dashboard.webp
```

### Step 3 — `js/projects-data.js` kholein aur block add karein
File mein aakhri project ka band `}` dhoondein, uske baad **comma `,`** lagayein, phir neeche wala template paste karein.

### Blank template (copy karein)

```js
  {
    id: "school-website",
    name: "School Website",
    category: "Website",
    status: "Completed",              // "Completed" | "In Progress" | "Planned" | ""
    featured: false,                  // true = homepage par bara featured card

    shortDescription: "Ek line ka summary jo card par dikhega.",
    description: [
      "Pehla paragraph — project kya hai.",
      "Doosra paragraph (optional)."
    ],
    problem: "Kis masle ko hal kiya.",
    solution: "Team ne kya hal banaya.",
    features: [
      "Feature 1",
      "Feature 2"
    ],

    cover: "assets/projects/school-website/cover.webp",
    screenshots: [
      { src: "assets/projects/school-website/home.webp",      caption: "Home page" },
      { src: "assets/projects/school-website/dashboard.webp", caption: "Dashboard" }
    ],

    technologies: ["HTML", "CSS", "JavaScript"],
    team: [
      { name: "Anam Majid",  role: "Design",      photo: "assets/team/anam-majid.webp" },
      { name: "Maryam Gull", role: "Development", photo: "assets/team/maryam-gull.webp" }
    ],

    links: {
      demo: "https://example.com",
      github: "https://github.com/username/repo",
      portfolio: ""
    }
  }
```

### Step 4 — Save karein aur `index.html` refresh karein
Naya project **Our Projects** section mein nazar aa jayega. Agar uski category nayi hai to ek **filter button** bhi khud ban jayega.

---

## 4. Har field ka matlab

| Field | Zaroori? | Kya likhein | Khaali chhorne par |
|---|---|---|---|
| `id` | ✅ Haan | Unique, small letters + dashes | Project nahi dikhega |
| `name` | ✅ Haan | Project ka naam | Project nahi dikhega |
| `category` | Haan | e.g. "Website", "Mobile App", "Islamic Learning Management System" | Filter mein nahi aayega |
| `status` | Nahi | `"Completed"`, `"In Progress"`, `"Planned"` (koi aur text bhi chalega) | Badge nahi dikhega |
| `featured` | Nahi | `true` / `false` | Normal card |
| `shortDescription` | Haan | 1–2 lines, card par | Card par text nahi |
| `description` | Nahi | Paragraphs ki list | "Project Overview" hidden |
| `problem` / `solution` | Nahi | Text | "Problem & Solution" hidden |
| `features` | Nahi | List of text | "Main Features" hidden |
| `cover` | Nahi | Image ka path | Branded navy/orange placeholder (project ke initials ke saath) |
| `screenshots` | Nahi | `{ src, caption }` ki list | "Screenshots coming soon" box |
| `technologies` | Nahi | List of text | Section hidden |
| `team` | Nahi | `{ name, role, photo }` — `role` aur `photo` optional | Section hidden |
| `links.demo` | Nahi | Full URL (`https://...`) | "Live Demo" button hidden |
| `links.github` | Nahi | Full URL | GitHub button hidden |
| `links.portfolio` | Nahi | Behance / Drive / case study URL | Button hidden |

**Rule:** Jo maloom nahi, use khaali chhor dein (`""` ya `[]`). Website us hisse ko khud chhupa degi — ghalat ya banawati maloomat likhne ki zaroorat nahi.

---

## 5. Images update karna

**Cover image**
- Size: **1600 × 1000 px** (16:10) behtareen hai.
- Purani image badalni ho: same naam se file replace kar dein (`cover.webp`) — code chhoone ki zaroorat nahi.
- Naya naam rakha ho to `cover:` path update karein.

**Screenshots**
- Size: koi bhi, lekin wide (landscape) screenshots best lagte hain. Gallery mein click par full size khulte hain (lightbox, ← → keys bhi kaam karti hain).
- Add karna: file folder mein dalein + `screenshots` list mein ek line.
- Hatana: list se woh line delete karein.
- Order badalna: lines upar neeche kar dein.

**Format & size tips**
- `.webp` ya `.jpg` use karein (PNG bhari hoti hai). Har image **300 KB se kam** ho to site tez chalegi.
- Free converter: squoosh.app
- File names mein space na rakhein: ✅ `admin-dashboard.webp` ❌ `Admin Dashboard (1).png`
- Path mein spelling aur capital/small letters bilkul same hon — online hosting par `Cover.webp` aur `cover.webp` alag files hain.

---

## 6. Details edit karna

- **Text badalna:** `projects-data.js` mein us project ka text quotes `" "` ke andar badal dein.
- **Quote ke andar quote:** `"` ki jagah `'` use karein, ya `\"` likhein.
- **Featured project badalna:** purane project par `featured: false`, naye par `featured: true`. Featured project hamesha sab se upar bara card banta hai.
- **Project ki tarteeb:** Featured pehle aate hain, baqi usi order mein jaise file mein likhe hain.
- **Project hatana:** poora `{ ... }` block (aur uske saath wala comma) delete karein.
- **Status update:** `"In Progress"` → `"Completed"` — badge ka rang khud badal jayega (green / orange / purple).

---

## 7. Links add karna

```js
links: {
  demo: "https://lms-al-madaris.example.com",
  github: "https://github.com/your-team/lms-al-madaris",
  portfolio: "https://www.behance.net/your-case-study"
}
```
- Link hamesha **`https://`** se shuru ho.
- Links naye tab mein khulte hain.
- Card par chhote icons aur details page par bare buttons — dono khud ban jaate hain.

**Contact details** (`js/site-config.js`):
```js
email: "hello@yourdomain.com",   // contact form isi par email kholega
whatsapp: "+923001234567",       // email na ho to form WhatsApp kholega
phone: "+92 300 1234567",
social: { facebook: "https://facebook.com/...", instagram: "https://instagram.com/..." }
```

---

## 8. LMS Al-Madaris — kya fill karna baqi hai

Brief ke mutabiq koi bhi feature, stat ya maloomat khud se nahi likhi gayi. In fields ko asal maloomat se bharein:

- [ ] `description` — poori project overview
- [ ] `problem` aur `solution`
- [ ] `features` — asal features
- [ ] `cover` + `screenshots` — `assets/projects/lms-al-madaris/` mein images dalein
- [ ] `technologies`
- [ ] `team` — kis ne kya contribute kiya
- [ ] `status`
- [ ] `links.demo` (agar live hai), `links.github`

Team section mein Maryam Gull ke skills aur dono team members ki responsibilities bhi "To be updated" hain — unhe `index.html` ke **TEAM** section mein edit karein.

---

## 9. Agar kuch na chale (troubleshooting)

| Masla | Hal |
|---|---|
| Projects section bilkul khaali / page toota hua | `projects-data.js` mein comma ya bracket ki ghalti. Har `}` ke baad (aakhri ke ilawa) `,` check karein. Browser mein **F12 → Console** laal error line number batayega. |
| Image nahi dikh rahi | Path ki spelling, folder ka naam aur extension (`.webp` / `.jpg`) check karein. |
| "Project not found" | URL ka `id` aur data file ka `id` bilkul same hon. |
| Naya project nazar nahi aaya | `id` aur `name` dono likhe hon; page hard refresh karein (Ctrl + Shift + R). |
| Button nahi dikh raha | Link `https://` se shuru ho aur khaali na ho. |

**Quick syntax check:** jsonlint ya kisi bhi online "JavaScript validator" mein file ka content paste kar ke ghalti dhoond sakte hain.

---

## 10. Branding (sirf agar zaroorat ho)

Colors `css/style.css` ke bilkul top par hain:
```css
--orange:#F97316;
--yellow:#FFC107;
--navy:#14213D;
```
Inhe badlenge to poori website ka rang ek saath badal jayega.
