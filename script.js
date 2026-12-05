(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  const safeUrl = (value = "") => {
    const url = String(value).trim();
    if (/^(https?:|mailto:|tel:|#)/i.test(url)) return url;
    if (/^(assets\/|\.\/|\.\.\/|\/)/i.test(url)) return url;
    return "#";
  };
  const setText = (id, value) => { if ($(id)) $(id).textContent = value || ""; };

  function applyTheme() {
    const t = cfg.theme || {};
    const root = document.documentElement;
    const vars = {
      "--accent": t.accent,
      "--accent-2": t.accent2,
      "--accent-3": t.accent3,
      "--page-bg": t.background,
      "--surface": t.surface,
      "--text": t.text,
      "--muted": t.muted,
      "--border": t.border,
      "--heading-font": t.headingFont,
      "--body-font": t.bodyFont,
      "--content-width": t.contentWidth,
      "--profile-size": t.profileSize,
      "--card-radius": t.cardRadius,
      "--background-overlay": cfg.backgroundOverlay
    };
    Object.entries(vars).forEach(([key, value]) => {
      if (value !== undefined && value !== "") root.style.setProperty(key, value);
    });
    if (cfg.backgroundImage) {
      const cleanPath = String(cfg.backgroundImage).replace(/["\\]/g, "");
      root.style.setProperty("--background-image", `url("${cleanPath}")`);
    }
    document.body.classList.toggle("hero-centered", cfg.layout?.heroAlignment === "center");
  }

  function renderNav() {
    const nav = cfg.navigation || [];
    const navElement = $("main-nav");
    navElement.innerHTML = nav.map(item =>
      `<a href="#${esc(item.target)}">${esc(item.label)}</a>`
    ).join("");
  }

  function renderHero() {
    setText("brand-name", cfg.shortName || cfg.name || "Your Name");
    setText("hero-name", cfg.name || "Your Name");
    setText("hero-role", cfg.role || "");
    setText("hero-eyebrow", cfg.eyebrow || "");
    setText("hero-intro", cfg.intro || "");

    const initials = (cfg.name || "YN").split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join("").toUpperCase();
    setText("portrait-initials", initials || "YN");

    const image = $("profile-image");
    const fallback = $("portrait-fallback");
    if (cfg.profileImage) {
      image.src = safeUrl(cfg.profileImage);
      image.hidden = false;
      image.onerror = () => { image.hidden = true; fallback.hidden = false; };
      image.onload = () => { fallback.hidden = true; };
    } else {
      image.hidden = true;
      fallback.hidden = false;
    }

    // A plain typographic signature under the portrait; it is not placed in a circle or badge.
    const signature = cfg.profileSignature || {};
    const signatureWrap = $("profile-signature-wrap");
    const signatureText = $("profile-signature");
    const underline = $("signature-underline");
    signatureWrap.hidden = signature.show === false;
    signatureText.textContent = signature.text || initials || "AS";
    const signatureStyles = {
      fontSize: signature.fontSize,
      fontFamily: signature.fontFamily,
      fontWeight: signature.fontWeight,
      letterSpacing: signature.letterSpacing,
      color: signature.color,
      textTransform: signature.textTransform
    };
    Object.entries(signatureStyles).forEach(([key, value]) => {
      if (value !== undefined && value !== "") signatureText.style[key] = value;
    });
    underline.hidden = signature.underline === false;

    $("hero-actions").innerHTML = (cfg.heroButtons || []).map(button => {
      const target = button.target || "contact";
      const style = button.style === "primary" ? "button-primary" : "button-outline";
      return `<a class="button ${style}" href="#${esc(target)}">${esc(button.label)} <span>↗</span></a>`;
    }).join("");

    $("social-links").innerHTML = (cfg.socialLinks || []).filter(link => link.url).map(link => {
      const url = safeUrl(link.url);
      const external = /^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${esc(url)}"${external}><span class="social-icon">${esc(link.icon || "↗")}</span>${esc(link.label)}</a>`;
    }).join("");
  }

  function renderAbout() {
    setText("about-text", cfg.about || "");
    $("about-facts").innerHTML = (cfg.aboutFacts || []).map(f =>
      `<div class="fact"><span>${esc(f.label)}</span><strong>${esc(f.value)}</strong></div>`
    ).join("");
  }

  function renderCards() {
    $("research-grid").innerHTML = (cfg.research || []).map(item => `
      <article class="info-card">
        <span class="card-number">${esc(item.number || "✦")}</span>
        <p class="card-tag">${esc(item.tag || "RESEARCH")}</p>
        <h3>${esc(item.title || "")}</h3>
        <p>${esc(item.description || "")}</p>
      </article>`).join("");

    $("project-grid").innerHTML = (cfg.projects || []).map(item => `
      <article class="info-card project-card">
        <p class="card-tag">${esc(item.label || "PROJECT")}</p>
        <h3>${esc(item.title || "")}</h3>
        <p>${esc(item.description || "")}</p>
      </article>`).join("");
  }

  function renderPublications() {
    const papers = cfg.publications || [];
    $("publication-list").innerHTML = papers.map(paper => {
      const doiUrl = paper.doi ? safeUrl(paper.doi) : "";
      const pdfUrl = paper.pdf ? safeUrl(paper.pdf) : "";
      return `
        <article class="publication">
          <div class="pub-year">${esc(paper.year || "")}</div>
          <div class="pub-main">
            <h3>${esc(paper.title || "")}</h3>
            <p class="pub-authors">${esc(paper.authors || "")}</p>
            <p class="pub-journal">${esc(paper.journal || "")}</p>
            <p>${esc(paper.description || "")}</p>
            <div class="pub-links">
              ${doiUrl ? `<a href="${esc(doiUrl)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>` : ""}
              ${pdfUrl ? `<a href="${esc(pdfUrl)}" target="_blank" rel="noopener noreferrer">PDF ↗</a>` : ""}
            </div>
          </div>
        </article>`;
    }).join("");
    $("publication-empty").hidden = papers.length > 0;
  }

  let visibleGalleryItems = [];
  let lightboxIndex = 0;

  function renderGallery(filter = "All") {
    const items = cfg.gallery || [];
    const categories = ["All", ...new Set(items.map(item => item.category).filter(Boolean))];
    $("gallery-filters").innerHTML = items.length > 0 ? categories.map(category =>
      `<button class="gallery-filter${category === filter ? " active" : ""}" type="button" data-gallery-filter="${esc(category)}">${esc(category)}</button>`
    ).join("") : "";

    visibleGalleryItems = items.filter(item => filter === "All" || !item.category || item.category === filter);
    $("gallery-grid").innerHTML = visibleGalleryItems.map((item, index) => {
      const imageUrl = safeUrl(item.image || "");
      const dateAndCategory = [item.date, item.category].filter(Boolean).join(" · ");
      return `
        <button class="gallery-card" type="button" data-gallery-index="${index}" aria-label="Open photograph: ${esc(item.title || "Gallery photograph")}">
          <img src="${esc(imageUrl)}" alt="${esc(item.alt || item.title || "Gallery photograph")}" loading="lazy">
          <span class="gallery-card-copy">
            <strong>${esc(item.title || "Photograph")}</strong>
            <span>${esc(dateAndCategory)}</span>
            ${item.caption ? `<p>${esc(item.caption)}</p>` : ""}
          </span>
        </button>`;
    }).join("");
    $("gallery-empty").hidden = items.length > 0;
  }

  function openLightbox(index) {
    if (!visibleGalleryItems.length) return;
    lightboxIndex = (index + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[lightboxIndex];
    $("lightbox-image").src = safeUrl(item.image || "");
    $("lightbox-image").alt = item.alt || item.title || "Gallery photograph";
    setText("lightbox-title", item.title || "");
    setText("lightbox-caption", [item.caption, item.date, item.category].filter(Boolean).join(" · "));
    $("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    $("lightbox-close").focus();
  }

  function closeLightbox() {
    $("lightbox").hidden = true;
    $("lightbox-image").src = "";
    document.body.style.overflow = "";
  }

  function renderFooter() {
    setText("cv-text", cfg.cvText || "");
    const cv = $("cv-link");
    if (cfg.cvFile) {
      cv.href = safeUrl(cfg.cvFile);
      cv.textContent = "Download CV ↗";
      cv.target = "_blank";
      cv.rel = "noopener noreferrer";
    } else {
      cv.href = "#contact";
      cv.textContent = "CV coming soon ↗";
    }
    setText("contact-text", cfg.contactText || "");
    const email = $("contact-email");
    if (cfg.email) {
      email.textContent = cfg.email;
      email.href = `mailto:${cfg.email}`;
      email.hidden = false;
    } else {
      email.hidden = true;
    }
    setText("footer-text", cfg.footer || `© ${cfg.name || "Your Name"}`);
  }

  function applyVisibility() {
    const layout = cfg.layout || {};
    const map = {
      about: "about",
      research: "research",
      publications: "publications",
      projects: "projects",
      gallery: "gallery",
      cv: "cv",
      contact: "contact"
    };
    Object.entries(map).forEach(([key, id]) => {
      if (layout[`show${key[0].toUpperCase()}${key.slice(1)}`] === false) {
        const section = $(id);
        if (section) section.hidden = true;
        const navLink = document.querySelector(`.main-nav a[href="#${id}"]`);
        if (navLink) navLink.hidden = true;
      }
    });
    if (layout.showThemeToggle === false) $("theme-toggle").hidden = true;
  }

  function addInteractions() {
    const toggle = $("menu-toggle");
    const nav = $("main-nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    $("theme-toggle").addEventListener("click", () => document.body.classList.toggle("light-mode"));

    const links = [...document.querySelectorAll(".main-nav a")];
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) links.forEach(link => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
      }), { rootMargin: "-35% 0px -55% 0px" });
      document.querySelectorAll(".section-anchor").forEach(section => observer.observe(section));
    }

    $("gallery-filters").addEventListener("click", event => {
      const button = event.target.closest("[data-gallery-filter]");
      if (button) renderGallery(button.dataset.galleryFilter);
    });
    $("gallery-grid").addEventListener("click", event => {
      const card = event.target.closest("[data-gallery-index]");
      if (card) openLightbox(Number(card.dataset.galleryIndex));
    });
    $("lightbox-close").addEventListener("click", closeLightbox);
    $("lightbox-prev").addEventListener("click", () => openLightbox(lightboxIndex - 1));
    $("lightbox-next").addEventListener("click", () => openLightbox(lightboxIndex + 1));
    $("lightbox").addEventListener("click", event => { if (event.target === $("lightbox")) closeLightbox(); });
    document.addEventListener("keydown", event => {
      if ($("lightbox").hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
      if (event.key === "ArrowRight") openLightbox(lightboxIndex + 1);
    });
  }

  applyTheme();
  renderNav();
  renderHero();
  renderAbout();
  renderCards();
  renderPublications();
  renderGallery();
  renderFooter();
  applyVisibility();
  addInteractions();
  document.title = `${cfg.name || "Academic Website"} | ${cfg.role || "Research"}`;
})();
