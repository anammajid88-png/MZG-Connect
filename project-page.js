/* =====================================================================
   MZG CONNECT — Project details page renderer
   Reads ?id=... from the URL and builds the page from projects-data.js.
   Khaali fields wale sections apne aap chhup jaate hain.
   ===================================================================== */
(function () {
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
    has(links.portfolio) ? `<a class="btn btn-outline" href="${esc(links.portfolio)}" target="_blank" rel="noopener">${ICONS.folder} Interactive Presentation</a>` : ""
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
