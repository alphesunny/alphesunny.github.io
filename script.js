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

  // Render editable text blocks as accessible paragraph elements.
  // Accepts a single string, a template literal with blank-line paragraph breaks,
  // an array of paragraph strings, or an empty value to hide the introduction.
  function renderIntro(id, value) {
    const element = $(id);
    if (!element) return;

    const cleanParagraph = (text) => String(text ?? "")
      .replace(/\r\n?/g, "\n")
      .replace(/\s*\n\s*/g, " ")
      .trim();

    let paragraphs = [];
    if (Array.isArray(value)) {
      paragraphs = value.map(cleanParagraph).filter(Boolean);
    } else if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed) {
        paragraphs = trimmed
          .split(/\n\s*\n+/)
          .map(cleanParagraph)
          .filter(Boolean);
      }
    } else if (value !== undefined && value !== null) {
      const paragraph = cleanParagraph(value);
      if (paragraph) paragraphs = [paragraph];
    }

    element.innerHTML = paragraphs.map(paragraph => `<p>${esc(paragraph)}</p>`).join("");
    element.hidden = paragraphs.length === 0;
  }

  function applyTheme() {
    const t = cfg.theme || {};
    const profile = cfg.profile || {};
    const signature = cfg.signature || {};
    const brand = cfg.brand || {};
    const toggle = cfg.themeToggle || {};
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
      "--profile-size": profile.size || "380px",
      "--profile-mobile-size": profile.mobileSize || "260px",
      "--profile-border-color": profile.borderColor || t.accent,
      "--profile-border-width": profile.borderWidth || "3px",
      "--profile-glow": profile.glow === false ? "none" : "0 0 30px rgba(181,108,255,.34)",
      "--profile-logo-width": signature.width || "330px",
      "--profile-logo-mobile-width": signature.mobileWidth || "min(340px, 92vw)",
      "--profile-logo-gap": signature.topGap || "8px",
      "--signature-glow": signature.glow === false ? "none" : "drop-shadow(0 0 13px rgba(181,108,255,.24))",
      "--brand-symbol-shadow": brand.symbolGlow === false ? "none" : "0 0 24px rgba(181,108,255,.55)",
      "--base-font-size": t.bodyTextSize || "16px",
      "--brand-symbol-size": brand.symbolSize || t.brandSymbolSize || "22px",
      "--brand-symbol-box-size": brand.symbolBoxSize || t.brandSymbolBoxSize || "40px",
      "--brand-symbol-color": brand.symbolColor || "#ffffff",
      "--brand-symbol-gradient-start": brand.symbolGradientStart || t.accent,
      "--brand-symbol-gradient-end": brand.symbolGradientEnd || t.accent2,
      "--brand-font": brand.fontFamily || t.brandFontFamily,
      "--brand-font-size": brand.fontSize || t.brandFontSize,
      "--brand-font-weight": brand.fontWeight || t.brandFontWeight,
      "--brand-font-style": brand.fontStyle || t.brandFontStyle,
      "--brand-letter-spacing": brand.letterSpacing || t.brandLetterSpacing,
      "--brand-text-transform": brand.textTransform || t.brandTextTransform,
      "--toggle-icon-size": toggle.iconSize || "19px",
      "--card-radius": t.cardRadius,
      "--nav-font": t.navFontFamily,
      "--nav-font-size": t.navFontSize,
      "--nav-font-weight": t.navFontWeight,
      "--nav-font-style": t.navFontStyle,
      "--nav-letter-spacing": t.navLetterSpacing,
      "--nav-text-transform": t.navTextTransform,
      "--nav-gap": t.navGap,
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
      "--fact-label-size": t.factLabelSize,
      "--fact-label-weight": t.factLabelWeight,
      "--fact-value-size": t.factValueSize,
      "--fact-value-weight": t.factValueWeight,
      "--publication-title-size": t.publicationTitleSize,
      "--publication-title-weight": t.publicationTitleWeight,
      "--publication-title-style": t.publicationTitleStyle,
      "--publication-author-size": t.publicationAuthorSize,
      "--publication-journal-size": t.publicationJournalSize,
      "--publication-description-size": t.publicationDescriptionSize,
      "--contact-text-size": t.contactTextSize,
      "--contact-email-size": t.contactEmailSize,
      "--contact-email-weight": t.contactEmailWeight,
      "--nav-indicator-height": t.navIndicatorHeight,
      "--nav-indicator-radius": t.navIndicatorRadius,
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
    if (toggle.showIcon === false) $("theme-toggle-icon").hidden = true;
    else $("theme-toggle-icon").hidden = false;
  }

  function renderNav() {
    const nav = cfg.navigation || [];
    const navElement = $("main-nav");
    navElement.innerHTML = nav.map(item =>
      `<a href="#${esc(item.target)}" data-nav-target="${esc(item.target)}">${esc(item.label)}</a>`
    ).join("");
  }

  function renderHero() {
    const brand = cfg.brand || {};
    const themeToggle = cfg.themeToggle || {};
    setText("brand-name", brand.name || cfg.shortName || "Alphe");
    setText("theme-toggle-label", themeToggle.label || cfg.themeToggleLabel || "Sunny");
    const brandMark = $("brand-mark");
    if (brandMark) {
      if (brand.symbolImage) {
        brandMark.innerHTML = `<img src="${esc(safeUrl(brand.symbolImage))}" alt="" class="brand-mark-image">`;
      } else {
        brandMark.textContent = brand.symbol || "✦";
      }
      brandMark.style.display = brand.showSymbol === false ? "none" : "grid";
    }
    setText("hero-name", cfg.name || "Your Name");
    setText("hero-role", cfg.role || "");
    setText("hero-eyebrow", cfg.eyebrow || "");
    renderIntro("hero-intro", cfg.intro);

    // Do not show initials while the real profile photograph is loading.
    // The blank portrait treatment is intentional; initials appear nowhere as a flash.
    const image = $("profile-image");
    const fallback = $("portrait-fallback");
    const profile = cfg.profile || {};
    const signature = cfg.signature || {};
    let imageDisplayed = false;
    image.hidden = true;
    image.classList.remove("is-loaded");
    fallback.hidden = true;
    image.style.objectFit = profile.objectFit || "cover";
    image.style.objectPosition = profile.objectPosition || "center";
    const portraitWrap = image.closest(".portrait-wrap");
    if (portraitWrap) portraitWrap.hidden = profile.visible === false;

    const showLoadedProfile = () => {
      if (imageDisplayed || !image.naturalWidth) return;
      imageDisplayed = true;
      fallback.hidden = true;
      image.hidden = false;
      requestAnimationFrame(() => image.classList.add("is-loaded"));
    };

    const profilePath = profile.image;
    if (profile.visible !== false && profilePath) {
      image.addEventListener("load", showLoadedProfile, { once: true });
      image.addEventListener("error", () => {
        image.hidden = true;
        fallback.hidden = false;
        fallback.setAttribute("aria-label", "Profile photograph could not be loaded");
      }, { once: true });
      image.src = safeUrl(profilePath);
      if (image.complete && image.naturalWidth > 0) showLoadedProfile();
    } else if (profile.visible !== false) {
      fallback.hidden = false;
    }

    // The signature logo is independently sized and sourced from config.js.
    const logoWrap = $("profile-signature-wrap");
    const logo = $("profile-logo");
    const logoPath = signature.image;
    if (signature.visible !== false && logoPath) {
      logoWrap.hidden = false;
      logo.onload = () => { logoWrap.hidden = false; };
      logo.onerror = () => { logoWrap.hidden = true; };
      logo.src = safeUrl(logoPath);
    } else {
      logo.removeAttribute("src");
      logoWrap.hidden = true;
    }

    $("hero-actions").innerHTML = (cfg.heroButtons || []).map(button => {
      const target = button.target || "contact";
      const style = button.style === "primary" ? "button-primary" : "button-outline";
      return `<a class="button ${style}" href="#${esc(target)}">${esc(button.label)} <span>↗</span></a>`;
    }).join("");

    $("social-links").innerHTML = (cfg.socialLinks || []).map(link => {
      const plainText = link.text || (link.label === "Email" ? cfg.email : "");
      const clickable = link.clickable !== false && Boolean(link.url);
      if (!clickable && !plainText) return "";
      const content = `<span class="social-icon">${esc(link.icon || "↗")}</span><span>${esc(link.label === "Email" && plainText ? plainText : link.label)}</span>`;
      if (clickable) {
        const url = safeUrl(link.url);
        const external = /^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `<a class="social-item" href="${esc(url)}"${external}>${content}</a>`;
      }
      return `<span class="social-item social-item-plain">${content}</span>`;
    }).join("");
  }

  function renderAbout() {
    // The About biography uses the same flexible paragraph formats as the homepage intro.
    renderIntro("about-text", cfg.about);
    const aboutText = $("about-text");
    const aboutBioCard = $("about-bio-card");
    if (aboutBioCard && aboutText) aboutBioCard.hidden = aboutText.hidden;

    // Build the Education timeline from config.js. Blank institution/period fields are omitted.
    const education = Array.isArray(cfg.education) ? cfg.education : [];
    const educationList = $("education-list");
    if (educationList) {
      educationList.innerHTML = education.map(item => {
        const degree = String(item.degree || "").trim();
        if (!degree) return "";
        const institution = String(item.institution || "").trim();
        const period = String(item.period || "").trim();
        return `
          <article class="education-item">
            <span class="education-node" aria-hidden="true"></span>
            <div class="education-card">
              <div class="education-copy">
                <h3>${esc(degree)}</h3>
                ${institution ? `<p>${esc(institution)}</p>` : ""}
              </div>
              ${period ? `<span class="education-period">${esc(period)}</span>` : ""}
            </div>
          </article>`;
      }).join("");
    }
  }

  function applyResearchCardLayout() {
    const layout = cfg.researchCardLayout || {};
    const root = document.documentElement;
    const vars = {
      "--research-columns": layout.columns ?? 2,
      "--research-card-gap": layout.gap || "18px",
      "--research-card-min-height": layout.minHeight || "285px",
      "--research-card-padding": layout.padding || "28px 30px",
      "--research-text-width": layout.textWidth || "55%",
      "--research-card-content-gap": layout.contentGap || "18px",
      "--research-card-title-size": layout.titleSize || "clamp(21px, 1.65vw, 28px)",
      "--research-card-description-size": layout.descriptionSize || "14px",
      "--research-card-tag-size": layout.tagSize || "9px",
      "--research-card-number-size": layout.numberSize || "28px",
      "--research-card-action-size": layout.actionFontSize || "13px",
      "--research-card-image-fit": layout.imageFit || "contain",
      "--research-card-image-scale": layout.imageScale || "1",
      "--research-card-image-opacity": layout.imageOpacity ?? "1",
      "--research-card-mobile-image-height": layout.mobileImageHeight || "145px"
    };
    Object.entries(vars).forEach(([key, value]) => {
      if (value !== undefined && value !== "") root.style.setProperty(key, String(value));
    });
  }

  function renderCards() {
    const researchGrid = $("research-grid");
    if (researchGrid) {
      researchGrid.classList.add("research-grid");
      researchGrid.innerHTML = (cfg.research || []).map(item => {
        const title = esc(item.title || "");
        const number = esc(item.number || "✦");
        const tag = esc(item.tag || "RESEARCH");
        const description = esc(item.description || "");
        const hasImage = Boolean(item.image);
        const image = hasImage ? `
          <div class="research-card-visual" aria-hidden="true">
            <img src="${esc(safeUrl(item.image))}" alt="" loading="lazy">
          </div>` : "";
        const copy = `
          <div class="research-card-copy">
            <div class="research-card-meta"><span class="card-number">${number}</span><span class="research-card-rule"></span><span class="card-tag">${tag}</span></div>
            <div class="research-card-text">
              <h3>${title}</h3>
              <span class="research-card-description">${description}</span>
            </div>
            ${item.status === "available" && item.slug
              ? `<span class="research-card-action">${esc(item.actionLabel || "Explore")} <span aria-hidden="true">→</span></span>`
              : `<span class="research-card-status">${esc(item.actionLabel || "In Progress")} <span aria-hidden="true">◷</span></span>`}
          </div>`;
        const inner = `<div class="research-card-inner${hasImage ? " has-image" : " no-image"}">${copy}${image}</div>`;
        if (item.status === "available" && item.slug) {
          const href = `research-detail.html?topic=${encodeURIComponent(String(item.slug))}`;
          return `<a class="info-card research-card research-card-clickable" href="${esc(href)}" aria-label="Open ${title} research details">${inner}</a>`;
        }
        return `<article class="info-card research-card research-card-upcoming" aria-label="${title} — in progress">${inner}</article>`;
      }).join("");
    }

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

  function renderContact() {
    const details = cfg.contactDetails || {};
    setText("contact-text", cfg.contactText || "");
    setText("contact-closing", details.closing || "");

    // Contact email addresses are intentionally rendered as plain, selectable text.
    const emailItems = [
      { label: "Primary Email", value: cfg.email || "" },
      { label: "Alternate Email", value: details.alternateEmail || "" }
    ].filter(item => String(item.value).trim());
    const emailGrid = $("contact-email-grid");
    if (emailGrid) {
      emailGrid.innerHTML = emailItems.map(item => `
        <article class="contact-info-card contact-email-card">
          <span class="contact-info-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <rect x="5" y="9" width="38" height="30" rx="5" stroke="currentColor" stroke-width="2.2"/>
              <path d="M7 13L24 27L41 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="contact-info-copy">
            <span class="contact-info-label">${esc(item.label)}</span>
            <span class="contact-info-value">${esc(item.value)}</span>
          </span>
        </article>`).join("");
    }

    const department = String(details.department || "").trim();
    const university = String(details.university || "").trim();
    const location = String(details.location || "").trim();
    setText("contact-department", department);
    setText("contact-university", university);
    setText("contact-location", location);
    const affiliation = $("contact-affiliation-card");
    if (affiliation) affiliation.hidden = !(department || university || location);
    const locationItem = $("contact-location-item");
    if (locationItem) locationItem.hidden = !location;

    const cvArea = $("contact-cv-area");
    if (cvArea) {
      if (cfg.cvFile) {
        const cvPath = safeUrl(cfg.cvFile);
        cvArea.innerHTML = `
          <a class="contact-cv-button" href="${esc(cvPath)}" download>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3V15M7.5 10.5L12 15L16.5 10.5M4 18.5V21H20V18.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Download CV</span><span class="contact-cv-arrow" aria-hidden="true">↗</span>
          </a>`;
      } else {
        cvArea.innerHTML = `
          <span class="contact-cv-button is-disabled" aria-disabled="true" title="Add a CV PDF path in config.js to enable this button">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 3V15M7.5 10.5L12 15L16.5 10.5M4 18.5V21H20V18.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Download CV</span><span class="contact-cv-arrow" aria-hidden="true">↗</span>
          </span>
          <small class="contact-cv-hint">Add your CV PDF to the site and set <code>cvFile</code> in <code>config.js</code> to activate this button.</small>`;
      }
    }
  }

  function renderFooter() {
    setText("cv-text", cfg.cvText || "");
    const cv = $("cv-link");
    if (cv) {
      if (cfg.cvFile) {
        cv.href = safeUrl(cfg.cvFile);
        cv.textContent = "Download CV ↗";
        cv.target = "_blank";
        cv.rel = "noopener noreferrer";
      } else {
        cv.href = "#contact";
        cv.textContent = "CV coming soon ↗";
      }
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
    const topbar = document.querySelector(".topbar");
    const brandName = $("brand-name");
    const brandLink = document.querySelector(".brand");
    const navLinks = [...nav.querySelectorAll("a[data-nav-target]")];
    const sectionIds = navLinks.map(link => link.dataset.navTarget);
    const observedSectionIds = ["home", ...sectionIds];

    function moveIndicator(element) {
      if (!element || !indicator || !topbar || window.matchMedia("(max-width: 820px)").matches) return;
      const targetRect = element.getBoundingClientRect();
      const barRect = topbar.getBoundingClientRect();
      indicator.style.width = `${targetRect.width}px`;
      indicator.style.transform = `translateX(${targetRect.left - barRect.left}px)`;
      indicator.classList.add("ready");
    }

    function setActive(target) {
      const isHome = target === "home";
      const selected = navLinks.find(link => link.dataset.navTarget === target);
      navLinks.forEach(link => {
        const active = link === selected;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
      if (brandName) brandName.classList.toggle("active-home", isHome);
      if (brandLink) {
        if (isHome) brandLink.setAttribute("aria-current", "page");
        else brandLink.removeAttribute("aria-current");
      }
      moveIndicator(isHome ? brandName : selected);
    }

    if (brandLink) {
      brandLink.addEventListener("click", () => setActive("home"));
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
      let activeId = "home";
      observedSectionIds.forEach(id => {
        const section = $(id);
        if (!section || section.hidden) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker) activeId = id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        activeId = [...sectionIds].reverse().find(id => $(id) && !$(id).hidden) || activeId;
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
      const isHome = brandName?.classList.contains("active-home");
      const active = isHome ? brandName : (navLinks.find(link => link.classList.contains("active")) || navLinks[0]);
      if (active) moveIndicator(active);
    });
    window.addEventListener("load", () => {
      const isHome = brandName?.classList.contains("active-home");
      const active = isHome ? brandName : (navLinks.find(link => link.classList.contains("active")) || navLinks[0]);
      if (active) moveIndicator(active);
    });

    const initialTarget = observedSectionIds.includes(location.hash.slice(1)) ? location.hash.slice(1) : "home";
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
  applyResearchCardLayout();
  renderNav();
  renderHero();
  renderAbout();
  renderCards();
  renderPublications();
  renderGallery();
  renderFooter();
  renderContact();
  applyVisibility();
  addInteractions();
  document.title = `${cfg.name || "Academic Website"} | ${cfg.role || "Research"}`;
})();
