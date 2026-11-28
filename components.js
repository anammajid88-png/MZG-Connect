/* =====================================================================
   MZG CONNECT — Reusable components
   (Is file ko edit karne ki zaroorat nahi — projects ke liye
    sirf projects-data.js edit karein.)
   ===================================================================== */
(function () {
  const ICONS = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 19l-7-7 7-7"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.42c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12"><path d="m12 2 3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7Z"/></svg>'
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const has = (v) => Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim());

  function statusClass(s) {
    const k = String(s || "").toLowerCase();
    if (k.includes("complet") || k.includes("live") || k.includes("launch")) return "completed";
    if (k.includes("progress") || k.includes("develop") || k.includes("beta")) return "in-progress";
    if (k.includes("soon")) return "in-progress";
    if (k.includes("plan")) return "planned";
    return "other";
  }

  function initials(name) {
    return String(name || "?").split(/[\s-]+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  }

  /* Cover image — agar image na ho to branded placeholder */
  function coverHTML(p, opts = {}) {
    const status = opts.status !== false && has(p.status)
      ? `<span class="status ${statusClass(p.status)}">${esc(p.status)}</span>` : "";
    if (has(p.cover)) {
      return `<img src="${esc(p.cover)}" alt="${esc(p.name)} cover" loading="lazy">${status}`;
    }
    return `<div class="ph-cover" role="img" aria-label="${esc(p.name)}">
        <span class="ph-name">${esc(p.category || "Project")}</span>
        <span class="mono">${esc(initials(p.name))}</span>
        <span class="squares"><i></i><i></i><i></i><i></i><i></i><i></i></span>
      </div>${status}`;
  }

  /* ---------- REUSABLE PROJECT CARD ---------- */
  function projectCard(p, opts = {}) {
    const featured = opts.featured && p.featured;
    const url = `project.html?id=${encodeURIComponent(p.id)}`;
    const tech = (p.technologies || []).slice(0, featured ? 8 : 4)
      .map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    const links = p.links || {};
    const icons = [
      has(links.demo) ? `<a class="icon-btn" href="${esc(links.demo)}" target="_blank" rel="noopener" title="Live demo" aria-label="Live demo">${ICONS.external}</a>` : "",
      has(links.github) ? `<a class="icon-btn" href="${esc(links.github)}" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">${ICONS.github}</a>` : "",
      has(links.portfolio) ? `<a class="icon-btn" href="${esc(links.portfolio)}" target="_blank" rel="noopener" title="Portfolio" aria-label="Portfolio">${ICONS.folder}</a>` : ""
    ].join("");

    return `<article class="p-card${featured ? " featured" : ""}" data-category="${esc(p.category)}">
      <a class="cover" href="${url}" aria-label="${esc(p.name)} details">${coverHTML(p)}</a>
      <div class="body">
        ${featured ? `<span class="feat-flag">${ICONS.star} Featured Project</span>` : ""}
        <span class="cat">${esc(p.category)}</span>
        <h3><a href="${url}">${esc(p.name)}</a></h3>
        <p>${esc(p.shortDescription)}</p>
        ${tech ? `<div class="tech tags">${tech}</div>` : ""}
        <div class="foot">
          <a class="more" href="${url}">View project ${ICONS.arrow}</a>
          ${icons ? `<div class="icons">${icons}</div>` : ""}
        </div>
      </div>
    </article>`;
  }

  window.MZG = { ICONS, esc, has, statusClass, initials, coverHTML, projectCard };
})();
