# MZG Connect — Upgraded version (original files safe)

## Chalane ke liye
1. Is folder mein apni original **`style.css`** aur **`logo.webp`** copy kar dein (yeh zip mein nahi thi).
2. Local test: folder mein terminal kholein → `python -m http.server 8000` → browser mein `http://localhost:8000`.
3. Deploy: pura folder GitHub repo ke root par upload karein (Vercel khud update ho jayega).

## Kahan kya edit karna hai
| Kya | Kahan |
|---|---|
| Business ka naam, category, description, phone, WhatsApp, photo | `businesses-data.js` → `MZG_BUSINESSES` |
| 10th business | usi list mein naya `{ ... }` block (jab tak nahi, "Your business here" card dikhta hai) |
| MZG Connect ka WhatsApp number (popup + floating icon) | `businesses-data.js` → `MZG_WHATSAPP` |
| WordPress store ka link | `businesses-data.js` → `WORDPRESS_STORE_URL = "https://..."` (khaali = "Coming soon") |
| Featured store ka naam / intro / image | `businesses-data.js` → `MZG_FEATURED_STORE` |
| Team members | `index.html` → `<!-- TEAM -->` section (har member ek `<article class="tm">`) |
| Iman Fatima ki photo | `iman-fatima.webp` is folder mein rakhein, phir `index.html` mein `<div class="tm-avatar">I</div>` ko `<img src="iman-fatima.webp" alt="Iman Fatima" loading="lazy">` se badal dein |
| Hero heading / Urdu text | `index.html` → hero section (`.urdu-hero`, `.urdu-tag`) |
| Slider text | `index.html` → `<!-- CINEMATIC SLIDER -->` |
| Hero background photo | `hero-muzaffargarh.webp` |
| Developer credit | `index.html` footer → `Developed by Anam Majid` |

## Verify zaroor karein (`businesses-data.js` mein `verifyNote` dekhein)
- Farhan Pharmacy, Rashid Iron Store, Adeel Honda Service: signboard ke numbers dhundhle thay, isliye khaali chhore gaye.
- Gulshan-e-Nirala, BakeSome, Gourmet Foods: signboard par phone number nahi tha.
- Jin businesses ka `whatsapp` khaali hai, unka WhatsApp button "Ask on WhatsApp" hota hai jo MZG Connect ke number par message kholta hai.

## Nayi files
`upgrade.css`, `upgrade.js`, `businesses-data.js`, `biz-*.webp`, `slide-*.webp`, `hero-muzaffargarh.webp`.
GSAP cdnjs se load hota hai (internet chahiye); na load ho to site phir bhi chalti hai, sirf animations nahi hotin.
