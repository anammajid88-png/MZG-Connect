/* =====================================================================
   MZG CONNECT — Upgrade layer (search, directory, slider, store,
   WhatsApp popup, GSAP motion). Data: businesses-data.js
   ===================================================================== */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var has = function (v) { return Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim()); };
  var WA = window.MZG_WHATSAPP || { display: "0316 8687805", international: "923168687805" };
  var BIZ = (window.MZG_BUSINESSES || []).filter(function (b) { return b && b.name; });

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/></svg>',
    wa: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C9.4 3 4 8.38 4 15.02c0 2.12.55 4.18 1.6 6L4 28l7.17-1.88a12.02 12.02 0 0 0 4.87 1.02h.01C22.68 27.14 28 21.76 28 15.12 28 8.38 22.68 3 16.04 3Zm5.5 14.51c-.3-.15-1.78-.88-2.05-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5a9.1 9.1 0 0 1-1.68-2.1c-.18-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.08 4.5.7.3 1.26.48 1.69.62.7.22 1.35.2 1.86.12.57-.08 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z"/></svg>'
  };

  /* ---------- helpers ---------- */
  function waLink(b) {
    if (b && has(b.whatsapp)) {
      return "https://wa.me/" + String(b.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent("Assalam o Alaikum, I found " + b.name + " on MZG Connect.");
    }
    var t = b ? "Hello MZG Connect, I would like to contact " + b.name + "." : "Hello MZG Connect!";
    return "https://wa.me/" + WA.international + "?text=" + encodeURIComponent(t);
  }
  function initial(b) { return esc(String(b.name || "?").trim().charAt(0).toUpperCase()); }
  function imgTag(b, w) {
    return has(b.image)
      ? '<img src="' + esc(b.image) + '" alt="' + esc(b.name) + ', ' + esc(b.category) + ' in Muzaffargarh" loading="lazy" decoding="async" width="' + w + '" height="' + w + '">'
      : '<span class="ph-i" role="img" aria-label="' + esc(b.name) + ' — photo coming soon">' + initial(b) + '</span>';
  }
  /* WhatsApp number -> WhatsApp button; sirf phone -> Call button; kuch nahi -> MZG ko WhatsApp */
  function contactBtn(b, cls) {
    if (has(b.whatsapp)) return '<a class="btn btn-wa ' + (cls || '') + '" href="' + waLink(b) + '" target="_blank" rel="noopener">' + ICON.wa + 'WhatsApp</a>';
    if (has(b.phones)) return '<a class="btn btn-call ' + (cls || '') + '" href="' + telHref(b.phones[0]) + '">' + ICON.phone + 'Call</a>';
    return '<a class="btn btn-wa ' + (cls || '') + '" href="' + waLink(b) + '" target="_blank" rel="noopener">' + ICON.wa + 'Ask on WhatsApp</a>';
  }
  function telHref(p) { return "tel:" + String(p).replace(/[^\d+]/g, ""); }
  function haystack(b) {
    return [b.name, b.category, b.description, b.location].concat(b.keywords || []).join(" ").toLowerCase();
  }
  function matches(b, q) {
    q = q.trim().toLowerCase(); if (!q) return true;
    var h = haystack(b);
    return q.split(/\s+/).every(function (w) { return h.indexOf(w) !== -1; });
  }

  /* ---------- Directory grid ---------- */
  var grid = $("#bizGrid"), dirInput = $("#dirSearch"), dirCount = $("#dirCount"), bizEmpty = $("#bizEmpty");

  function cardHTML(b) {
    return '<article class="bz" data-id="' + esc(b.id) + '">' +
      '<button type="button" class="bz-photo" data-open="' + esc(b.id) + '" aria-label="View details of ' + esc(b.name) + '">' + imgTag(b, 150) + '</button>' +
      '<span class="bz-cat">' + esc(b.category) + '</span>' +
      '<h3>' + esc(b.name) + '</h3>' +
      '<p class="bz-desc">' + esc(b.description) + '</p>' +
      '<p class="bz-loc">' + ICON.pin + '<span>' + esc(b.location) + '</span></p>' +
      (has(b.phones) ? '<p class="bz-ph">' + ICON.phone + b.phones.map(function (p) { return '<a href="' + telHref(p) + '">' + esc(p) + '</a>'; }).join(" · ") + '</p>' : '') +
      '<div class="bz-act">' +
        contactBtn(b, 'btn-sm') +
        '<button type="button" class="btn btn-outline btn-sm" data-open="' + esc(b.id) + '">View Details</button>' +
      '</div></article>';
  }
  function ctaCardHTML() {
    return '<article class="bz bz--cta"><div class="bz-photo bz-photo--empty" aria-hidden="true"><span>+</span></div>' +
      '<span class="bz-cat">Your business here</span><h3>Get featured for free</h3>' +
      '<p class="bz-desc">Want your shop or institute listed on MZG Connect? Send us your details.</p>' +
      '<div class="bz-act"><a class="btn btn-primary btn-sm" href="#contact" data-topic="Get Featured for Free">Submit your business</a></div></article>';
  }

  var animated = false;
  function renderGrid(q) {
    if (!grid) return;
    var list = BIZ.filter(function (b) { return matches(b, q || ""); });
    grid.innerHTML = list.map(cardHTML).join("") + (!q ? ctaCardHTML() : "");
    if (dirCount) dirCount.textContent = q ? list.length + " of " + BIZ.length + " businesses" : BIZ.length + " businesses";
    if (bizEmpty) bizEmpty.hidden = list.length > 0;
    $$("[data-topic]", grid).forEach(function (a) { a.addEventListener("click", function () { var s = $("#f-topic"); if (s) s.value = a.dataset.topic; }); });
    if (animated && window.gsap && !reduce) { gsap.from(grid.children, { opacity: 0, y: 18, duration: .4, stagger: .04, clearProps: "all" }); }
  }
  if (grid) {
    renderGrid("");
    grid.addEventListener("click", function (e) {
      var o = e.target.closest("[data-open]"); if (o) openModal(o.getAttribute("data-open"), o);
    });
    animated = true;
  }
  if (dirInput) dirInput.addEventListener("input", function () { renderGrid(dirInput.value); if (heroInput && heroInput.value !== dirInput.value) { heroInput.value = dirInput.value; toggleClear(); } });

  /* ---------- Hero search (live dropdown, real data) ---------- */
  var heroInput = $("#bizSearch"), results = $("#searchResults"), clearBtn = $("#searchClear");
  function toggleClear() { if (clearBtn) clearBtn.hidden = !(heroInput && heroInput.value); }
  function closeResults() { if (results) { results.hidden = true; } if (heroInput) heroInput.setAttribute("aria-expanded", "false"); }
  function showResults() {
    if (!heroInput || !results) return;
    var q = heroInput.value.trim();
    toggleClear();
    if (!q) { closeResults(); if (dirInput) { dirInput.value = ""; renderGrid(""); } return; }
    var list = BIZ.filter(function (b) { return matches(b, q); });
    results.innerHTML = list.length
      ? list.slice(0, 6).map(function (b) {
          return '<li role="option"><button type="button" data-open="' + esc(b.id) + '">' + (has(b.image) ? '<img src="' + esc(b.image) + '" alt="" width="40" height="40">' : '<i class="ph-i ph-sm" aria-hidden="true">' + initial(b) + '</i>') + '<span><b>' + esc(b.name) + '</b><small>' + esc(b.category) + '</small></span></button></li>';
        }).join("") + (list.length > 6 ? '<li class="sr-more"><a href="#directory">See all ' + list.length + ' results</a></li>' : '')
      : '<li class="sr-none">No business found for “' + esc(q) + '”.</li>';
    results.hidden = false; heroInput.setAttribute("aria-expanded", "true");
    if (dirInput) { dirInput.value = q; renderGrid(q); }
  }
  if (heroInput) {
    heroInput.addEventListener("input", showResults);
    heroInput.addEventListener("focus", function () { if (heroInput.value.trim()) showResults(); });
    heroInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { var d = $("#directory"); if (d) { closeResults(); d.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); } }
      if (e.key === "Escape") closeResults();
    });
    clearBtn && clearBtn.addEventListener("click", function () { heroInput.value = ""; showResults(); heroInput.focus(); });
    results.addEventListener("click", function (e) {
      var o = e.target.closest("[data-open]"); if (o) { closeResults(); openModal(o.getAttribute("data-open"), o); }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest("#heroSearch")) closeResults(); });
  }

  /* ---------- Business details modal ---------- */
  var modal = $("#bizModal"), lastFocus = null;
  function openModal(id, trigger) {
    var b = BIZ.filter(function (x) { return String(x.id) === String(id); })[0]; if (!b || !modal) return;
    lastFocus = trigger || document.activeElement;
    $(".bm-photo").innerHTML = imgTag(b, 150).replace('loading="lazy" ', '');
    $("#bmCat").textContent = b.category; $("#bmName").textContent = b.name; $("#bmDesc").textContent = b.description;
    var rows = [];
    rows.push('<li>' + ICON.pin + '<span>' + esc(b.location) + '</span></li>');
    (b.phones || []).forEach(function (p) { rows.push('<li>' + ICON.phone + '<a href="' + telHref(p) + '">' + esc(p) + '</a></li>'); });
    $("#bmList").innerHTML = rows.join("");
    $("#bmActions").innerHTML =
      contactBtn(b, '') +
      (has(b.whatsapp) && has(b.phones) ? '<a class="btn btn-call" href="' + telHref(b.phones[0]) + '">' + ICON.phone + 'Call</a>' : '') +
      (has(b.website) ? '<a class="btn btn-outline" href="' + esc(b.website) + '" target="_blank" rel="noopener">Website</a>' : '');
    modal.hidden = false; document.body.classList.add("bm-open");
    requestAnimationFrame(function () { modal.classList.add("on"); $(".bm-x", modal).focus(); });
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.classList.remove("on"); document.body.classList.remove("bm-open");
    setTimeout(function () { modal.hidden = true; }, reduce ? 0 : 220);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (modal) {
    $(".bm-x", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }

  /* ---------- Featured store ---------- */
  (function () {
    var f = window.MZG_FEATURED_STORE || {}, url = (window.WORDPRESS_STORE_URL || "").trim();
    var nm = $("#storeName"), intro = $("#storeIntro"), btn = $("#storeBtn"), media = $("#storeMedia");
    if (!btn) return;
    if (has(f.name)) nm.textContent = f.name;
    intro.textContent = f.intro || "";
    media.innerHTML = has(f.image)
      ? '<img src="' + esc(f.image) + '" alt="' + esc(f.name || "Featured Local Store") + '" loading="lazy">'
      : '<div class="store-ph" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/></svg><span>Coming soon</span></div>';
    if (/^https?:\/\//i.test(url)) { btn.href = url; }
    else { btn.removeAttribute("href"); btn.removeAttribute("target"); btn.setAttribute("aria-disabled", "true"); btn.classList.add("is-disabled"); btn.textContent = "Store link coming soon"; }
  })();

  /* ---------- Cinematic slider ---------- */
  (function () {
    var root = $("#slider"); if (!root) return;
    var slides = $$(".cs", root), dots = $(".cs-dots", root), cur = 0, timer = null, paused = false;
    dots.innerHTML = slides.map(function (_, i) { return '<button type="button" role="tab" aria-label="Slide ' + (i + 1) + '" aria-selected="' + (i === 0) + '"></button>'; }).join("");
    var dotEls = $$("button", dots);
    function go(n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("is-active", i === cur); s.setAttribute("aria-hidden", i === cur ? "false" : "true"); });
      dotEls.forEach(function (d, i) { d.setAttribute("aria-selected", i === cur); d.classList.toggle("on", i === cur); });
      if (window.gsap && !reduce) {
        var body = $(".cs-body", slides[cur]); gsap.fromTo(body.children, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .1, ease: "power3.out", delay: .25 });
      }
    }
    function start() { if (reduce || timer) return; timer = setInterval(function () { if (!paused && !document.hidden) go(cur + 1); }, 6500); }
    $(".cs-prev", root).addEventListener("click", function () { go(cur - 1); });
    $(".cs-next", root).addEventListener("click", function () { go(cur + 1); });
    dotEls.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    root.addEventListener("mouseenter", function () { paused = true; });
    root.addEventListener("mouseleave", function () { paused = false; });
    root.addEventListener("focusin", function () { paused = true; });
    root.addEventListener("focusout", function () { paused = false; });
    var sx = 0;
    root.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1)); }, { passive: true });
    go(0); start();
  })();

  /* ---------- WhatsApp popup (once per session) ---------- */
  (function () {
    var pop = $("#waPop"); if (!pop) return;
    var KEY = "mzgWaShown", seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch (e) {}
    function mark() { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} }
    function show() { pop.hidden = false; requestAnimationFrame(function () { pop.classList.add("on"); }); mark(); }
    function hide() { pop.classList.remove("on"); setTimeout(function () { pop.hidden = true; }, reduce ? 0 : 250); mark(); }
    $(".wa-x", pop).addEventListener("click", hide);
    $("#waChat").href = "https://wa.me/" + WA.international;
    $("#waFab").href = "https://wa.me/" + WA.international;
    if (!seen) setTimeout(show, 9000);
  })();

  /* ---------- GSAP cinematic motion (progressive enhancement) ---------- */
  function motion() {
    if (!window.gsap || reduce) return;
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".hero--photo .urdu-hero", { y: 30, opacity: 0, duration: .9, delay: .1 })
      .from(".hero-search", { y: 24, opacity: 0, duration: .7 }, "-=.4");

    /* hero background parallax on scroll */
    if (window.ScrollTrigger) {
      gsap.to(".hero--photo .hero-bg", { yPercent: 14, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
      /* business cards: staggered entrance */
      if (grid) ScrollTrigger.batch("#bizGrid .bz", { start: "top 90%", once: true,
        onEnter: function (els) { gsap.from(els, { opacity: 0, y: 46, rotateX: -8, transformPerspective: 800, duration: .8, stagger: .09, ease: "power3.out", clearProps: "opacity,transform" }); } });
      /* slider image parallax */
      gsap.utils.toArray(".cs-bg").forEach(function (img) {
        gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: "#slider", start: "top bottom", end: "bottom top", scrub: true } });
      });
    }

    /* subtle 3D tilt on hero visual (desktop pointer only) */
    var vis = $(".hero-visual");
    if (vis && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
      vis.style.perspective = "900px";
      var core = $(".hero-core", vis) || vis;
      var rx = gsap.quickTo(core, "rotationX", { duration: .6, ease: "power2.out" }), ry = gsap.quickTo(core, "rotationY", { duration: .6, ease: "power2.out" });
      $("#home").addEventListener("pointermove", function (e) {
        var r = this.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        ry(x * 14); rx(-y * 10);
      });
    }
  }
  if (document.readyState === "complete") motion(); else window.addEventListener("load", motion);
})();
