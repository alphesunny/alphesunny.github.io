(() => {
  const cfg = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const safeUrl = (value = "") => /^(https?:|mailto:|tel:|#)/i.test(value) ? value : "#";
  const setText = (id, value) => { if ($(id)) $(id).textContent = value || ""; };

  function applyTheme() {
    const t = cfg.theme || {};
    const root = document.documentElement;
    const vars = {
      "--accent": t.accent, "--accent-2": t.accent2, "--accent-3": t.accent3,
      "--page-bg": t.background, "--surface": t.surface, "--text": t.text,
      "--muted": t.muted, "--border": t.border, "--heading-font": t.headingFont,
      "--body-font": t.bodyFont, "--content-width": t.contentWidth,
      "--profile-size": t.profileSize, "--card-radius": t.cardRadius,
      "--background-overlay": cfg.backgroundOverlay
    };
    Object.entries(vars).forEach(([key, value]) => { if (value !== undefined && value !== "") root.style.setProperty(key, value); });
    if (cfg.backgroundImage) root.style.setProperty("--background-image", `url("${String(cfg.backgroundImage).replace(/["\\]/g, "")}")`);
    document.body.classList.toggle("hero-centered", cfg.layout?.heroAlignment === "center");
  }

  function renderNav() {
    const nav = cfg.navigation || [];
    $("main-nav").innerHTML = nav.map(item => `<a href="#${esc(item.target)}">${esc(item.label)}</a>`).join("");
  }
  function renderHero() {
    setText("brand-name", cfg.shortName || cfg.name || "Your Name");
    setText("hero-name", cfg.name || "Your Name");
    setText("hero-role", cfg.role || "");
    setText("hero-eyebrow", cfg.eyebrow || "");
    setText("hero-intro", cfg.intro || "");
    setText("portrait-initials", (cfg.name || "YN").split(/\s+/).slice(0,2).map(x => x[0]).join("").toUpperCase());

    if (cfg.profileImage) {
      const img = $("profile-image");
      img.src = cfg.profileImage;
      img.hidden = false;
      img.onerror = () => { img.hidden = true; $("portrait-fallback").hidden = false; };
      img.onload = () => { $("portrait-fallback").hidden = true; };
    } else {
      $("portrait-fallback").hidden = false;
    }

    $("hero-actions").innerHTML = (cfg.heroButtons || []).map(btn => {
      const target = btn.target || "contact";
      return `<a class="button ${btn.style === "primary" ? "button-primary" : "button-outline"}" href="#${esc(target)}">${esc(btn.label)} <span>↗</span></a>`;
    }).join("");

    $("social-links").innerHTML = (cfg.socialLinks || []).filter(link => link.url).map(link =>
      `<a href="${esc(safeUrl(link.url))}" ${/^https?:/i.test(link.url) ? 'target="_blank" rel="noopener noreferrer"' : ""}><span class="social-icon">${esc(link.icon || "↗")}</span>${esc(link.label)}</a>`
    ).join("");
  }
  function renderAbout() {
    setText("about-text", cfg.about || "");
    $("about-facts").innerHTML = (cfg.aboutFacts || []).map(f => `<div class="fact"><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`).join("");
  }
  function renderCards() {
    $("research-grid").innerHTML = (cfg.research || []).map(item => `
      <article class="info-card"><span class="card-number">${esc(item.number || "✦")}</span><p class="card-tag">${esc(item.tag || "RESEARCH")}</p><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></article>`).join("");
    $("project-grid").innerHTML = (cfg.projects || []).map(item => `
      <article class="info-card project-card"><p class="card-tag">${esc(item.label || "PROJECT")}</p><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></article>`).join("");
  }
  function renderPublications() {
    $("publication-list").innerHTML = (cfg.publications || []).map(p => `
      <article class="publication"><div class="pub-year">${esc(p.year || "")}</div><div class="pub-main"><h3>${esc(p.title)}</h3><p class="pub-authors">${esc(p.authors || "")}</p><p class="pub-journal">${esc(p.journal || "")}</p><p>${esc(p.description || "")}</p><div class="pub-links">${p.doi ? `<a href="${esc(safeUrl(p.doi))}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : ""}${p.pdf ? `<a href="${esc(safeUrl(p.pdf))}" target="_blank" rel="noopener noreferrer">PDF ↗</a>` : ""}</div></div></article>`).join("");
  }
  function renderFooter() {
    setText("cv-text", cfg.cvText || "");
    const cv = $("cv-link");
    if (cfg.cvFile) { cv.href = cfg.cvFile; cv.textContent = "Download CV ↗"; cv.target = "_blank"; }
    else { cv.href = "#contact"; cv.textContent = "CV coming soon ↗"; }
    setText("contact-text", cfg.contactText || "");
    const email = $("contact-email");
    email.textContent = cfg.email || "";
    email.href = cfg.email ? `mailto:${cfg.email}` : "#";
    setText("footer-text", cfg.footer || `© ${cfg.name || "Your Name"}`);
  }
  function applyVisibility() {
    const layout = cfg.layout || {};
    const map = {about:"about", research:"research", publications:"publications", projects:"projects", cv:"cv", contact:"contact"};
    Object.entries(map).forEach(([key, id]) => { if (layout[`show${key[0].toUpperCase()}${key.slice(1)}`] === false) { const section = $(id); if(section) section.hidden = true; const nav = document.querySelector(`.main-nav a[href="#${id}"]`); if(nav) nav.hidden = true; } });
    if (layout.showThemeToggle === false) $("theme-toggle").hidden = true;
  }
  function addInteractions() {
    const toggle = $("menu-toggle"), nav = $("main-nav");
    toggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", String(open)); });
    nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); } });
    $("theme-toggle").addEventListener("click", () => document.body.classList.toggle("light-mode"));
    const links = [...document.querySelectorAll(".main-nav a")];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { links.forEach(a => a.classList.toggle("active", a.hash === `#${entry.target.id}`)); } }), {rootMargin:"-35% 0px -55% 0px"});
    document.querySelectorAll(".section-anchor").forEach(section => observer.observe(section));
  }

  applyTheme(); renderNav(); renderHero(); renderAbout(); renderCards(); renderPublications(); renderFooter(); applyVisibility(); addInteractions();
  document.title = `${cfg.name || "Academic Website"} | ${cfg.role || "Research"}`;
})();
