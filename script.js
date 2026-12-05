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
      "--profile-logo-width": cfg.profileLogoWidth || t.profileLogoWidth,
      "--card-radius": t.cardRadius,
      "--nav-font": t.navFontFamily,
      "--nav-font-size": t.navFontSize,
      "--nav-font-weight": t.navFontWeight,
      "--nav-font-style": t.navFontStyle,
      "--nav-letter-spacing": t.navLetterSpacing,
      "--nav-text-transform": t.navTextTransform,
      "--nav-gap": t.navGap,
      "--brand-font": t.brandFontFamily,
      "--brand-font-size": t.brandFontSize,
      "--brand-font-weight": t.brandFontWeight,
      "--brand-font-style": t.brandFontStyle,
      "--brand-letter-spacing": t.brandLetterSpacing,
      "--brand-text-transform": t.brandTextTransform,
      "--hero-eyebrow-size": t.heroEyebrowSize,
      "--hero-eyebrow-weight": t.heroEyebrowWeight,
      "--hero-eyebrow-style": t.heroEyebrowStyle,
      "--hero-eyebrow-spacing": t.heroEyebrowSpacing,
      "--hero-name-size": t.heroNameSize,
      "--hero-name-weight": t.heroNameWeight,
      "--hero-name-style": t.heroNameStyle,
      "--hero-name-letter-spacing": t.heroNameLetterSpacing,
      "--hero-role-size": t.heroRoleSize,
      "--hero-role-weight": t.heroRoleWeight,
      "--hero-role-style": t.heroRoleStyle,
      "--hero-role-letter-spacing": t.heroRoleLetterSpacing,
      "--hero-intro-size": t.heroIntroSize,
      "--hero-intro-weight": t.heroIntroWeight,
      "--hero-intro-style": t.heroIntroStyle,
      "--hero-intro-line-height": t.heroIntroLineHeight,
      "--button-font-size": t.buttonFontSize,
      "--button-font-weight": t.buttonFontWeight,
      "--button-font-style": t.buttonFontStyle,
      "--button-letter-spacing": t.buttonLetterSpacing,
      "--social-font-size": t.socialFontSize,
      "--social-font-weight": t.socialFontWeight,
      "--social-font-style": t.socialFontStyle,
      "--section-eyebrow-size": t.sectionEyebrowSize,
      "--section-eyebrow-weight": t.sectionEyebrowWeight,
      "--section-eyebrow-style": t.sectionEyebrowStyle,
      "--section-eyebrow-spacing": t.sectionEyebrowSpacing,
      "--section-heading-size": t.sectionHeadingSize,
      "--section-heading-weight": t.sectionHeadingWeight,
      "--section-heading-style": t.sectionHeadingStyle,
      "--section-heading-letter-spacing": t.sectionHeadingLetterSpacing,
      "--section-body-size": t.sectionBodySize,
      "--section-body-weight": t.sectionBodyWeight,
      "--section-body-style": t.sectionBodyStyle,
      "--section-body-line-height": t.sectionBodyLineHeight,
      "--card-title-size": t.cardTitleSize,
      "--card-title-weight": t.cardTitleWeight,
      "--card-title-style": t.cardTitleStyle,
      "--card-body-size": t.cardBodySize,
      "--card-body-weight": t.cardBodyWeight,
      "--card-body-style": t.cardBodyStyle,
      "--card-tag-size": t.cardTagSize,
      "--card-tag-weight": t.cardTagWeight,
      "--card-tag-style": t.cardTagStyle,
      "--small-text-size": t.smallTextSize,
      "--small-text-weight": t.smallTextWeight,
      "--small-text-style": t.smallTextStyle,
      "--section-note-size": t.sectionNoteSize,
      "--empty-note-size": t.emptyNoteSize,
      "--publication-year-size": t.publicationYearSize,
      "--publication-link-size": t.publicationLinkSize,
      "--gallery-title-size": t.galleryTitleSize,
      "--gallery-meta-size": t.galleryMetaSize,
      "--gallery-caption-size": t.galleryCaptionSize,
      "--footer-font-size": t.footerFontSize,
      "--footer-font-weight": t.footerFontWeight,
      "--footer-font-style": t.footerFontStyle,
      "--mobile-hero-name-size": t.mobileHeroNameSize,
      "--mobile-hero-role-size": t.mobileHeroRoleSize,
      "--mobile-hero-role-letter-spacing": t.mobileHeroRoleLetterSpacing,
      "--mobile-hero-intro-size": t.mobileHeroIntroSize,
      "--mobile-nav-font-size": t.mobileNavFontSize,
      "--mobile-profile-size": t.mobileProfileSize,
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
      `<a href="#${esc(item.target)}" data-nav-target="${esc(item.target)}">${esc(item.label)}</a>`
    ).join("") + '<span class="nav-indicator" id="nav-indicator" aria-hidden="true"></span>';
  }

  function renderHero() {
    setText("brand-name", cfg.shortName || "Alphe");
    setText("theme-toggle-label", cfg.themeToggleLabel || "Sunny");
    setText("hero-name", cfg.name || "Your Name");
    setText("hero-role", cfg.role || "");
    setText("hero-eyebrow", cfg.eyebrow || "");
    setText("hero-intro", cfg.intro || "");

    // Do not show initials while the real profile photograph is loading.
    // The blank portrait treatment is intentional; initials appear nowhere as a flash.
    const image = $("profile-image");
    const fallback = $("portrait-fallback");
    let imageDisplayed = false;
    image.hidden = true;
    image.classList.remove("is-loaded");
    fallback.hidden = true;

    const showLoadedProfile = () => {
      if (imageDisplayed || !image.naturalWidth) return;
      imageDisplayed = true;
      fallback.hidden = true;
      image.hidden = false;
      requestAnimationFrame(() => image.classList.add("is-loaded"));
    };

    if (cfg.profileImage) {
      image.addEventListener("load", showLoadedProfile, { once: true });
      image.addEventListener("error", () => {
        image.hidden = true;
        fallback.hidden = false;
        fallback.setAttribute("aria-label", "Profile photograph could not be loaded");
      }, { once: true });
      image.src = safeUrl(cfg.profileImage);
      if (image.complete && image.naturalWidth > 0) showLoadedProfile();
    } else {
      fallback.hidden = false;
    }

    // Symbolic Alphesunny logo below the portrait.
    const logoWrap = $("profile-signature-wrap");
    const logo = $("profile-logo");
    if (cfg.profileLogoImage) {
      logoWrap.hidden = false;
      logo.onload = () => { logoWrap.hidden = false; };
      logo.onerror = () => { logoWrap.hidden = true; };
      logo.src = safeUrl(cfg.profileLogoImage);
    } else {
      logo.removeAttribute("src");
      logoWrap.hidden = true;
    }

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
    const indicator = $("nav-indicator");
    const navLinks = [...nav.querySelectorAll("a[data-nav-target]")];
    const sectionIds = navLinks.map(link => link.dataset.navTarget);

    function moveIndicator(link) {
      if (!link || !indicator || window.matchMedia("(max-width: 820px)").matches) return;
      const left = link.offsetLeft;
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.transform = `translateX(${left}px)`;
      indicator.classList.add("ready");
    }

    function setActive(target) {
      const selected = navLinks.find(link => link.dataset.navTarget === target);
      navLinks.forEach(link => {
        const active = link === selected;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      moveIndicator(selected);
    }

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", event => {
      const link = event.target.closest("a[data-nav-target]");
      if (link) {
        setActive(link.dataset.navTarget);
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    // The Sunny button toggles the theme for content sections; the hero and top navigation stay dark.
    $("theme-toggle").addEventListener("click", () => {
      const light = document.body.classList.toggle("light-mode");
      $("theme-toggle").setAttribute("aria-pressed", String(light));
      $("theme-toggle").setAttribute("aria-label", light
        ? "Switch content sections to dark theme; homepage remains unchanged"
        : "Switch content sections to light theme; homepage remains unchanged");
      $("theme-toggle-icon").innerHTML = light
        ? '<path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.6 8.6 0 1 0 20.2 15.2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
        : '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3M4.8 4.8l2.1 2.1M17.1 17.1l2.1 2.1M19.2 4.8l-2.1 2.1M6.9 17.1l-2.1 2.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
    });

    // Keep the moving underline synced with the section currently visible while scrolling.
    let scrollTicking = false;
    function updateActiveFromScroll() {
      const headerHeight = document.querySelector(".topbar")?.offsetHeight || 78;
      const marker = headerHeight + Math.min(150, window.innerHeight * 0.22);
      let activeId = sectionIds[0] || "home";
      let lastVisible = null;
      sectionIds.forEach(id => {
        const section = $(id);
        if (!section || section.hidden) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker) activeId = id;
        if (rect.bottom > headerHeight) lastVisible = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        activeId = [...sectionIds].reverse().find(id => $(id) && !$(id).hidden) || activeId;
      } else if (activeId === "home" && lastVisible && $(lastVisible).getBoundingClientRect().top < marker) {
        activeId = lastVisible;
      }
      setActive(activeId);
      scrollTicking = false;
    }
    window.addEventListener("scroll", () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateActiveFromScroll);
      }
    }, { passive: true });
    window.addEventListener("resize", () => {
      const active = navLinks.find(link => link.classList.contains("active")) || navLinks[0];
      if (active) moveIndicator(active);
    });
    window.addEventListener("load", () => {
      const active = navLinks.find(link => link.classList.contains("active")) || navLinks[0];
      if (active) moveIndicator(active);
    });

    const initialTarget = sectionIds.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
    setActive(initialTarget);
    // Reposition after fonts are ready so the indicator follows the final text widths.
    if (document.fonts?.ready) document.fonts.ready.then(() => setActive(initialTarget));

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
