/* =====================================================================
   Eric Mulwa: portfolio script
   Builds the shared header/footer and the data-driven parts of each page
   from the files in /data, and adds the interactive touches.
   You don't need to edit this file to add content: see HOW-TO-UPDATE.md
   ===================================================================== */
(function () {
  "use strict";
  document.documentElement.classList.add("js");

  const PROFILE = window.PROFILE || {};
  const PROJECTS = window.PROJECTS || [];
  const MILESTONES = window.MILESTONES || [];
  const SKILLS = window.SKILLS || [];
  const page = document.body.dataset.page || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // **bold** and [text](url); everything else is escaped
  const md = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`);
  const ext = (u) => (/^https?:/.test(u) ? ' target="_blank" rel="noopener"' : "");
  const fill = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; return el; };
  const projectUrl = (p) => `project.html?id=${encodeURIComponent(p.id)}`;

  /* ---------- header & footer ---------- */
  const NAV = [["index.html", "Home", "home"], ["projects.html", "Projects", "projects"], ["skills.html", "Skills", "skills"],
    ["leadership.html", "Leadership", "leadership"], ["resume.html", "Resume", "resume"], ["contact.html", "Contact", "contact"]];

  function renderHeader() {
    const h = $("#site-header");
    if (!h) return;
    const current = page === "project" ? "projects" : page;
    h.innerHTML = `
      <nav class="nav-container" aria-label="Main">
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
        <div class="nav-links" id="nav-links">
          ${NAV.map(([href, label, key]) => `<a href="${href}"${key === current ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}
        </div>
        <div class="social-icons">
          <a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn"><img src="assets/img/icons/linkedin.png" alt="" width="22" height="22"></a>
          <a href="${esc(PROFILE.whatsapp)}" target="_blank" rel="noopener" aria-label="WhatsApp"><img src="assets/img/icons/whatsapp.png" alt="" width="22" height="22"></a>
          <a href="mailto:${esc(PROFILE.email)}" aria-label="Email"><img src="assets/img/icons/gmail.png" alt="" width="22" height="22"></a>
          <a href="${esc(PROFILE.github)}" target="_blank" rel="noopener" aria-label="GitHub"><img src="assets/img/icons/github.png" alt="" width="22" height="22"></a>
        </div>
      </nav>`;
    const btn = $(".menu-toggle", h), links = $(".nav-links", h);
    const setOpen = (open) => {
      btn.classList.toggle("active", open); links.classList.toggle("show", open);
      btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    btn.addEventListener("click", () => setOpen(!links.classList.contains("show")));
    $$("a", links).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("show")) { setOpen(false); btn.focus(); } });
    const onScroll = () => h.classList.toggle("scrolled", window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function renderFooter() {
    const f = $("#site-footer");
    if (f) f.innerHTML = `<p>&copy; ${new Date().getFullYear()} ${esc(PROFILE.name)}. ${esc(document.body.dataset.footer || "")}</p>`;
  }

  /* ---------- scroll reveal ---------- */
  function reveal(els) {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
      io.observe(el);
    });
  }

  /* ---------- lightbox (project visuals + award photos) ---------- */
  function lightbox(items) {
    const box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Image viewer");
    box.innerHTML = `<img alt=""><div class="lb-caption"><span></span><small></small></div>
      <button class="lb-btn lb-close" type="button" aria-label="Close">&times;</button>
      ${items.length > 1 ? `<button class="lb-btn lb-prev" type="button" aria-label="Previous image">&#8249;</button>
      <button class="lb-btn lb-next" type="button" aria-label="Next image">&#8250;</button>` : ""}`;
    document.body.appendChild(box);
    const img = $("img", box), cap = $(".lb-caption span", box), num = $(".lb-caption small", box);
    let i = 0, opener = null;
    const show = (n) => {
      i = (n + items.length) % items.length;
      img.src = items[i][0]; img.alt = items[i][1]; cap.textContent = items[i][1];
      num.textContent = items.length > 1 ? `${i + 1} / ${items.length}` : "";
    };
    const close = () => { box.classList.remove("open"); document.body.style.overflow = ""; opener && opener.focus(); };
    const open = (n, from) => { opener = from; show(n); box.classList.add("open"); document.body.style.overflow = "hidden"; $(".lb-close", box).focus(); };
    $(".lb-close", box).onclick = close;
    if (items.length > 1) { $(".lb-prev", box).onclick = () => show(i - 1); $(".lb-next", box).onclick = () => show(i + 1); }
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    document.addEventListener("keydown", (e) => {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft" && items.length > 1) show(i - 1);
      else if (e.key === "ArrowRight" && items.length > 1) show(i + 1);
      else if (e.key === "Tab") {
        const f = $$("button", box), first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    let x0 = null;
    box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => {
      if (x0 === null || items.length < 2) return;
      const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null;
    });
    return open;
  }

  /* ---------- count-up numbers (Leadership stats) ---------- */
  function countUp(els) {
    const run = (el) => {
      const m = el.textContent.trim().match(/^(\d+)(.*)$/); if (!m) return;
      const end = +m[1], suffix = m[2], t0 = performance.now(), dur = 1300;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (k < 1) requestAnimationFrame(tick);
      };
      el.textContent = "0" + suffix; requestAnimationFrame(tick);
    };
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((en) => en.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- typing effect for the home tagline ---------- */
  function typeText(el, text) {
    if (!el) return;
    if (reduceMotion) { el.textContent = text; return; }
    el.setAttribute("aria-label", text);
    el.innerHTML = '<span aria-hidden="true"></span><i class="type-caret" aria-hidden="true"></i>';
    const out = el.firstChild; let n = 0;
    const step = () => { out.textContent = text.slice(0, ++n); if (n < text.length) setTimeout(step, 28 + Math.random() * 30); };
    setTimeout(step, 350);
  }

  /* =====================================================================
     Pages
     ===================================================================== */
  const pages = {
    home() {
      typeText($("#hero-tag"), PROFILE.tagline || "");
      fill("hero-bio", md(PROFILE.bio));
      const ph = $("#hero-photo"); if (ph && PROFILE.photo) ph.src = PROFILE.photo;

      // Slider: newest project first. Cards are duplicated so the loop is seamless,
      // and the speed adapts to the number of projects automatically.
      const list = PROJECTS.filter((p) => p.showOnHome !== false).slice().reverse();
      const card = (p, clone) => `
        <a class="project-card" href="${projectUrl(p)}"${clone ? ' aria-hidden="true" tabindex="-1"' : ""}>
          <div class="project-image"><img src="${esc(p.cover)}" alt="${clone ? "" : esc(p.shortName || p.name)}" loading="lazy" decoding="async" width="350" height="180"></div>
          <div class="project-info">
            <h3>${esc(p.shortName || p.name)}</h3>
            <p>${md(p.teaser || p.summary)}</p>
            <span class="read-more">Read more &rarr;</span>
          </div>
        </a>`;
      const track = fill("slider", list.map((p) => card(p)).join("") + list.map((p) => card(p, true)).join(""));
      if (track) {
        track.style.setProperty("--slider-duration", `${Math.max(20, list.length * 5)}s`);
        // Pause when the slider is off-screen or the tab is hidden (saves battery)
        if ("IntersectionObserver" in window) {
          new IntersectionObserver(([e]) => track.classList.toggle("paused", !e.isIntersecting)).observe(track);
        }
        // Touch: hold to pause on phones
        track.addEventListener("touchstart", () => track.classList.add("paused"), { passive: true });
        track.addEventListener("touchend", () => setTimeout(() => track.classList.remove("paused"), 1500), { passive: true });
      }
    },

    projects() {
      fill("project-count", `${PROJECTS.length} PROJECTS • PROTOTYPE • MVP • DFM • DEPLOYMENT`);
      fill("project-list", PROJECTS.map((p, i) => `
        <a class="project-card-vertical" href="${projectUrl(p)}">
          <div class="project-visual"><img src="${esc(p.cover)}" alt="${esc(p.name)}" ${i > 1 ? 'loading="lazy"' : ""} decoding="async" width="450" height="320"></div>
          <div class="project-details">
            <span class="num">PROJECT ${String(i + 1).padStart(2, "0")}</span>
            <h3>${esc(p.name)}</h3>
            <p>${md(p.summary)}</p>
            <span class="btn-full-project">Read more &rarr;</span>
          </div>
        </a>`).join(""));
      reveal($$(".project-card-vertical"));
    },

    project() {
      const id = new URLSearchParams(location.search).get("id");
      const idx = PROJECTS.findIndex((p) => p.id === id);
      const p = PROJECTS[idx];
      if (!p) {
        fill("project-hero", `<a class="back-top" href="projects.html">&larr; All projects</a>
          <h1>Project not found</h1><p class="hero-summary">This link doesn't match any project. It may have been renamed. Choose a project from the full list instead.</p>
          <a class="btn-download" href="projects.html">Browse all projects</a>`);
        $("#gallery-section") && ($("#gallery-section").hidden = true);
        return;
      }
      document.title = `${p.name} | ${PROFILE.name}`;
      const meta = $('meta[name="description"]'); if (meta) meta.content = p.summary;

      fill("project-hero", `
        <a class="back-top" href="projects.html">&larr; All projects</a>
        <h1>${esc(p.title || p.name)}</h1>
        ${(p.story || []).map((t) => `<p class="hero-summary">${md(t)}</p>`).join("")}
        ${(p.specs || []).length ? `<div class="snapshot-grid">${p.specs.map(([k, v]) => `<div class="snap-item"><span>${esc(k)}</span><p>${esc(v)}</p></div>`).join("")}</div>` : ""}
        ${(p.links || []).length ? `<div class="project-links">${p.links.map(([t, u]) => `<a class="btn-download" href="${esc(u)}"${ext(u)}>${esc(t)}</a>`).join("")}</div>` : ""}`);

      const g = p.gallery || [];
      const prev = PROJECTS[idx - 1], next = PROJECTS[idx + 1];
      fill("gallery-count", g.length ? `${g.length} images. Click any image to enlarge it.` : "");
      fill("image-grid", g.map(([src, cap], i) => `
        <figure class="gallery-card">
          <button type="button" data-i="${i}" aria-label="Enlarge: ${esc(cap)}">
            <img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" decoding="async"><span class="zoom-hint" aria-hidden="true">&#x2922;</span>
          </button>
          <figcaption class="gallery-caption">${md(cap)}</figcaption>
        </figure>`).join(""));
      if (!g.length) $("#gallery-section").hidden = true;
      fill("back-nav", `
        ${prev ? `<a class="btn-next prev" href="${projectUrl(prev)}"><small>&larr; PREVIOUS</small>${esc(prev.shortName || prev.name)}</a>` : "<span></span>"}
        <a href="projects.html" class="btn-back">&larr; Back to All Engineering Projects</a>
        ${next ? `<a class="btn-next" href="${projectUrl(next)}"><small>NEXT &rarr;</small>${esc(next.shortName || next.name)}</a>` : "<span></span>"}`);
      if (g.length) {
        const open = lightbox(g);
        $("#image-grid").addEventListener("click", (e) => { const b = e.target.closest("button[data-i]"); if (b) open(+b.dataset.i, b); });
        reveal($$(".gallery-card"));
      }
    },

    skills() {
      fill("skills-grid", SKILLS.map((s) => `
        <div class="skill-card">
          <h3>${esc(s.title)}</h3>
          <p class="skill-description">${md(s.description)}</p>
          ${(s.groups || []).map(([label, tags]) => `
            <div class="skill-group">
              <span class="group-label">${esc(label)}</span>
              <div class="tag-container">${tags.map((t) => `<span class="skill-tag">${esc(t)}</span>`).join("")}</div>
            </div>`).join("")}
        </div>`).join(""));
      reveal($$(".skill-card"));
    },

    leadership() {
      countUp($$(".stat-card h2"));
      reveal($$(".stat-card, .feature-list li, .awards-section, .vision-box"));
      const boxes = $$(".award-img-box");
      if (boxes.length) {
        const items = boxes.map((b) => [$("img", b).src, b.dataset.caption || $("img", b).alt]);
        const open = lightbox(items);
        boxes.forEach((b, i) => b.addEventListener("click", () => open(i, b)));
      }
    },

    resume() {
      const r = $("#resume-link"); if (r) r.href = PROFILE.resumeUrl;
      const l = $("#letter-link"); if (l) l.href = PROFILE.recommendationUrl;
      const LABEL = { role: "Role", award: "Award", education: "Education", milestone: "Milestone" };
      fill("timeline", MILESTONES.map((m) => {
        const projects = (m.projects || []).map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
        return `
        <li class="tl-item" data-type="${esc(m.type)}">
          <div class="tl-meta"><span>${esc(m.date)}</span><span class="kind">${LABEL[m.type] || "Milestone"}</span></div>
          <h3>${esc(m.title)}</h3>
          <div class="tl-org">${esc(m.org)}${m.place ? ` <span>· ${esc(m.place)}</span>` : ""}</div>
          ${m.summary ? `<p>${md(m.summary)}</p>` : ""}
          ${(m.points || []).length ? `<ul>${m.points.map((x) => `<li>${md(x)}</li>`).join("")}</ul>` : ""}
          ${projects.length ? `<div class="tl-projects">${projects.map((p) => `<a href="${projectUrl(p)}">${esc(p.shortName || p.name)}</a>`).join("")}</div>` : ""}
          ${m.link ? `<a class="tl-link" href="${esc(m.link[1])}"${ext(m.link[1])}>${esc(m.link[0])} &rarr;</a>` : ""}
        </li>`;
      }).join(""));
      reveal($$(".tl-item"));
    },

    contact() {
      fill("contact-grid", `
        <a href="mailto:${esc(PROFILE.email)}" class="contact-card"><img src="assets/img/icons/gmail.png" alt="" width="40" height="40"><h3>Email</h3><p>${esc(PROFILE.email)}</p></a>
        <a href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener" class="contact-card"><img src="assets/img/icons/linkedin.png" alt="" width="40" height="40"><h3>LinkedIn</h3><p>Professional Profile</p></a>
        <a href="${esc(PROFILE.whatsapp)}" target="_blank" rel="noopener" class="contact-card"><img src="assets/img/icons/whatsapp.png" alt="" width="40" height="40"><h3>WhatsApp</h3><p>Direct Messaging</p></a>
        <a href="tel:${esc((PROFILE.phone || "").replace(/\s/g, ""))}" class="contact-card" id="call-card"><img src="assets/img/icons/phone.png" alt="" width="40" height="40"><h3>Direct Call</h3><p>${esc(PROFILE.phone)}</p></a>`);
      // On a computer, clicking "Direct Call" copies the number instead of trying to dial
      const call = $("#call-card");
      if (call && !/Mobi|Android|iPhone/i.test(navigator.userAgent) && navigator.clipboard) {
        call.addEventListener("click", (e) => {
          e.preventDefault();
          navigator.clipboard.writeText(PROFILE.phone).then(() => {
            const p = $("p", call), old = p.textContent; p.textContent = "Number copied"; p.classList.add("copied");
            setTimeout(() => { p.textContent = old; p.classList.remove("copied"); }, 1800);
          });
        });
      }
      reveal($$(".contact-card"));

      const form = $("#contact-form"), status = $("#form-status");
      if (!form) return;
      form.action = PROFILE.formEndpoint || form.action;
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = $(".btn-submit", form);
        btn.disabled = true; btn.textContent = "Sending…"; status.className = "form-status";
        try {
          const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          status.className = "form-status ok";
          status.textContent = "Thank you, your message has been sent. I'll get back to you as soon as possible.";
        } catch {
          status.className = "form-status err";
          status.innerHTML = `Your message didn't send. Check your connection and try again, or email me directly at <a href="mailto:${esc(PROFILE.email)}">${esc(PROFILE.email)}</a>.`;
        } finally { btn.disabled = false; btn.textContent = "Submit"; }
      });
    },
  };

  renderHeader();
  renderFooter();
  if (pages[page]) pages[page]();
})();
