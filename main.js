/* ---------- Project details page (project.html) ---------- */
/* =====================================================================
   MZG CONNECT — Project details page renderer
   Reads ?id=... from the URL and builds the page from projects-data.js.
   Khaali fields wale sections apne aap chhup jaate hain.
   ===================================================================== */
(function () {
  if (!document.getElementById("projectRoot")) return;
  const { ICONS, esc, has, statusClass, initials, coverHTML, projectCard } = window.MZG;
  const root = document.getElementById("projectRoot");
  const all = (window.MZG_PROJECTS || []).filter((p) => p && p.id && p.name);
  const id = new URLSearchParams(location.search).get("id");
  const p = all.find((x) => x.id === id) || (!id && all[0]);

  if (!p) {
    root.innerHTML = `<section class="not-found"><div>
      <span class="eyebrow">Project not found</span>
      <h1>We couldn’t find that project</h1>
      <p>The link may be outdated, or the project id doesn’t match any entry in <code>projects-data.js</code>.</p>
      <a class="btn btn-primary" href="index.html#projects">See all projects ${ICONS.arrow}</a></div></section>`;
    return;
  }

  document.title = `${p.name} — MZG Connect`;
  const links = p.links || {};
  const paras = (v) => (Array.isArray(v) ? v : [v]).filter(has).map((t) => `<p>${esc(t)}</p>`).join("");

  /* ----- Action buttons ----- */
  const actions = [
    has(links.demo) ? `<a class="btn btn-primary" href="${esc(links.demo)}" target="_blank" rel="noopener">Live Demo ${ICONS.external}</a>` : "",
    has(links.github) ? `<a class="btn btn-outline" href="${esc(links.github)}" target="_blank" rel="noopener">${ICONS.github} GitHub</a>` : "",
    has(links.portfolio) ? `<a class="btn btn-outline" href="${esc(links.portfolio)}" target="_blank" rel="noopener">${ICONS.folder} Portfolio</a>` : ""
  ].join("");

  /* ----- Main sections (only if data exists) ----- */
  const sections = [];

  if (has(p.description)) sections.push(`<div class="pd-section reveal"><h2>Project Overview</h2>${paras(p.description)}</div>`);

  if (has(p.problem) || has(p.solution)) {
    sections.push(`<div class="pd-section reveal"><h2>Problem &amp; Solution</h2><div class="ps-grid">
      ${has(p.problem) ? `<div class="ps-card problem"><h3>The Problem</h3>${paras(p.problem)}</div>` : ""}
      ${has(p.solution) ? `<div class="ps-card solution"><h3>Our Solution</h3>${paras(p.solution)}</div>` : ""}
    </div></div>`);
  }

  if (has(p.features)) {
    sections.push(`<div class="pd-section reveal"><h2>Main Features</h2><ul class="feat-list">
      ${p.features.map((f) => `<li><span class="chk">${ICONS.check}</span>${esc(f)}</li>`).join("")}
    </ul></div>`);
  }

  const shots = (p.screenshots || []).map((s) => (typeof s === "string" ? { src: s, caption: "" } : s)).filter((s) => has(s.src));
  sections.push(`<div class="pd-section reveal"><h2>Project Gallery</h2>${
    shots.length
      ? `<div class="gallery">${shots.map((s, i) => `<button data-i="${i}" aria-label="Open screenshot ${i + 1}"><figure>
            <img src="${esc(s.src)}" alt="${esc(s.caption || p.name + " screenshot " + (i + 1))}" loading="lazy">
            ${has(s.caption) ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure></button>`).join("")}</div>`
      : `<div class="soon">${ICONS.image}<b>Screenshots coming soon</b><br><small>Project screenshots will be added here.</small></div>`
  }</div>`);

  /* ----- Sidebar ----- */
  const side = [];
  side.push(`<div class="side-block"><h3>Category</h3><div class="val">${esc(p.category)}</div></div>`);
  if (has(p.status)) side.push(`<div class="side-block"><h3>Status</h3><span class="status inline ${statusClass(p.status)}">${esc(p.status)}</span></div>`);
  if (has(p.technologies)) side.push(`<div class="side-block"><h3>Technologies Used</h3><div class="tags">${p.technologies.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div></div>`);
  if (has(p.team)) side.push(`<div class="side-block"><h3>Team Members</h3><ul class="people">${p.team.map((m) => {
    const name = typeof m === "string" ? m : m.name;
    const role = typeof m === "string" ? "" : m.role;
    const photo = typeof m === "string" ? "" : m.photo;
    return `<li><span class="av">${has(photo) ? `<img src="${esc(photo)}" alt="">` : esc(initials(name))}</span><div><b>${esc(name)}</b>${has(role) ? `<span>${esc(role)}</span>` : ""}</div></li>`;
  }).join("")}</ul></div>`);
  if (actions) side.push(`<div class="side-block"><h3>Links</h3><div class="side-links">${actions}</div></div>`);

  /* ----- Other projects ----- */
  const others = all.filter((x) => x.id !== p.id).slice(0, 3);

  root.innerHTML = `
    <section class="pd-hero">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a>${ICONS.chev}<a href="index.html#projects">Our Projects</a>${ICONS.chev}<span>${esc(p.name)}</span></nav>
        <div class="pd-top">
          <div class="reveal">
            <span class="eyebrow">${esc(p.category)}</span>
            <h1>${esc(p.name)}</h1>
            ${has(p.shortDescription) ? `<p class="lead">${esc(p.shortDescription)}</p>` : ""}
            <div class="pd-meta">
              ${p.featured ? `<span class="feat-flag" style="margin:0">${ICONS.star} Featured</span>` : ""}
              ${has(p.status) ? `<span class="status inline ${statusClass(p.status)}">${esc(p.status)}</span>` : ""}
            </div>
          </div>
          ${actions ? `<div class="pd-actions reveal d1">${actions}</div>` : ""}
        </div>
        <div class="pd-cover reveal d1">${coverHTML(p, { status: false })}</div>
      </div>
    </section>
    <section class="pd-body" style="padding-top:60px">
      <div class="container pd-layout">
        <div>${sections.join("")}
          <a class="btn btn-outline" href="index.html#projects">${ICONS.back} Back to all projects</a>
        </div>
        <aside class="side-card reveal d1">${side.join("")}</aside>
      </div>
    </section>
    ${others.length ? `<section class="more-projects"><div class="container">
        <div class="section-head"><span class="eyebrow">More Projects</span><h2 class="section-title">Explore more of our work</h2></div>
        <div class="proj-grid">${others.map((o) => projectCard(o)).join("")}</div>
      </div></section>` : ""}`;

  /* ----- Lightbox ----- */
  const lb = document.getElementById("lightbox");
  if (shots.length && lb) {
    const img = lb.querySelector("img"), cap = lb.querySelector(".cap");
    lb.querySelector(".lb-close").innerHTML = ICONS.close;
    lb.querySelector(".lb-prev").innerHTML = ICONS.chevL;
    lb.querySelector(".lb-next").innerHTML = ICONS.chev;
    let cur = 0;
    const show = (i) => { cur = (i + shots.length) % shots.length; img.src = shots[cur].src; img.alt = shots[cur].caption || ""; cap.textContent = shots[cur].caption || `${cur + 1} / ${shots.length}`; };
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    root.querySelectorAll(".gallery button").forEach((b) => b.addEventListener("click", () => { show(+b.dataset.i); lb.classList.add("open"); document.body.style.overflow = "hidden"; }));
    lb.querySelector(".lb-close").onclick = close;
    lb.querySelector(".lb-prev").onclick = () => show(cur - 1);
    lb.querySelector(".lb-next").onclick = () => show(cur + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    const single = shots.length < 2;
    lb.querySelector(".lb-prev").hidden = single; lb.querySelector(".lb-next").hidden = single;
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(cur - 1); if (e.key === "ArrowRight") show(cur + 1);
    });
  }
})();


/* =====================================================================
   MZG CONNECT — Site behaviour (nav, animations, projects grid, form)
   ===================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Header + mobile menu ---------- */
  const header = $(".header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = $(".menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", open);
    });
    $$(".nav-links a").forEach((a) => a.addEventListener("click", () => {
      document.body.classList.remove("menu-open");
      menuBtn.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------- Active nav link on scroll ---------- */
  const navLinks = $$('.nav-links a[href^="#"]');
  if (navLinks.length && "IntersectionObserver" in window) {
    const map = new Map(navLinks.map((a) => [a.getAttribute("href").slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && map.has(e.target.id)) {
          navLinks.forEach((a) => a.classList.remove("active"));
          map.get(e.target.id).classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- Reveal on scroll ---------- */
  window.MZG_reveal = function () {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  };

  /* ---------- Hero: animated digital connection lines ---------- */
  const canvas = $("#net");
  if (canvas && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w, h, pts, dpr;
    const COLORS = ["249,115,22", "255,193,7", "20,33,61"];
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(70, (w * h) / 18000));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        c: COLORS[Math.random() < .55 ? 0 : Math.random() < .6 ? 1 : 2],
        r: Math.random() * 1.8 + 1.2
      }));
    }
    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < 150) {
            ctx.strokeStyle = `rgba(249,115,22,${(1 - d / 150) * .22})`;
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = `rgba(${p.c},.75)`;
        ctx.shadowColor = `rgba(${p.c},.9)`; ctx.shadowBlur = p.c === COLORS[2] ? 0 : 10;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.shadowBlur = 0;
      requestAnimationFrame(tick);
    }
    size(); tick();
    let t; window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(size, 150); });
  }

  /* ---------- Projects grid (data-driven) ---------- */
  const grid = $("#projectGrid");
  if (grid) {
    const projects = (window.MZG_PROJECTS || []).filter((p) => p && p.id && p.name);
    const filterBar = $("#projectFilters");
    const cats = [...new Set(projects.map((p) => p.category).filter(Boolean))];

    if (filterBar) {
      if (cats.length > 1) {
        filterBar.innerHTML = ["All", ...cats].map((c, i) =>
          `<button class="filter${i === 0 ? " active" : ""}" data-filter="${MZG.esc(c)}">${MZG.esc(c)}</button>`).join("");
        filterBar.addEventListener("click", (e) => {
          const b = e.target.closest(".filter"); if (!b) return;
          $$(".filter", filterBar).forEach((x) => x.classList.remove("active"));
          b.classList.add("active");
          render(b.dataset.filter);
        });
      } else filterBar.remove();
    }

    function render(filter = "All") {
      const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
      // Featured projects pehle
      const sorted = [...list].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
      grid.innerHTML = sorted.length
        ? sorted.map((p) => MZG.projectCard(p, { featured: filter === "All" })).join("")
        : `<div class="empty">No projects in this category yet.</div>`;
      $$(".p-card", grid).forEach((c, i) => { c.classList.add("reveal"); c.style.transitionDelay = `${Math.min(i, 5) * 80}ms`; });
      window.MZG_reveal();
    }
    render();
  }

  /* ---------- Contact form (opens email / WhatsApp if configured) ---------- */
  const form = $("#contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = $(".form-note", form);
      const d = Object.fromEntries(new FormData(form));
      const cfg = window.MZG_SITE || {};
      const body = `Name: ${d.name}\nEmail/Phone: ${d.contact}\nInterest: ${d.topic}\n\n${d.message}`;
      if (cfg.email) {
        location.href = `mailto:${cfg.email}?subject=${encodeURIComponent("MZG Connect — " + d.topic)}&body=${encodeURIComponent(body)}`;
        note.textContent = "Opening your email app…"; note.className = "form-note ok";
      } else if (cfg.whatsapp) {
        window.open(`https://wa.me/${cfg.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`, "_blank");
        note.textContent = "Opening WhatsApp…"; note.className = "form-note ok";
      } else {
        note.textContent = "Thank you! Contact details will be connected soon — please reach us on our social media pages meanwhile.";
        note.className = "form-note ok";
      }
    });
  }

  /* ---------- Contact details + socials from MZG_SITE (projects-data.js) ---------- */
  const cfg = window.MZG_SITE || {};
  const cList = $("#contactList");
  if (cList) {
    const I = {
      pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
      mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
      phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
      share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>'
    };
    const rows = [];
    if (cfg.location) rows.push([I.pin, MZG.esc(cfg.location)]);
    if (cfg.email) rows.push([I.mail, `<a href="mailto:${MZG.esc(cfg.email)}">${MZG.esc(cfg.email)}</a>`]);
    if (cfg.phone) rows.push([I.phone, `<a href="tel:${MZG.esc(cfg.phone.replace(/\s/g, ""))}">${MZG.esc(cfg.phone)}</a>`]);
    const socials = Object.entries(cfg.social || {}).filter(([, u]) => u);
    if (socials.length) rows.push([I.share, socials.map(([k, u]) => `<a href="${MZG.esc(u)}" target="_blank" rel="noopener" style="text-transform:capitalize;margin-right:10px">${k}</a>`).join("")]);
    cList.innerHTML = rows.map(([ic, t]) => `<li><span class="ic">${ic}</span><span>${t}</span></li>`).join("");
  }
  const fSocial = $("#footerSocial");
  if (fSocial) {
    const socials = Object.entries(cfg.social || {}).filter(([, u]) => u);
    fSocial.innerHTML = socials.length
      ? socials.map(([k, u]) => `<li><a href="${MZG.esc(u)}" target="_blank" rel="noopener" style="text-transform:capitalize">${k}</a></li>`).join("")
      : `<li>${MZG.esc(cfg.location || "")}</li>`;
  }

  /* Footer year */
  $$(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

  window.MZG_reveal();
})();
