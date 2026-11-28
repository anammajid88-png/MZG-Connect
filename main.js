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

  /* ---------- Contact details + socials from site-config.js ---------- */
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
