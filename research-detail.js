(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
  // Escape supplied text while permitting only bare sub/sup tags for mathematical notation.
  // Attributes and all other HTML remain escaped, so user content cannot inject markup.
  const escInline = (value = "") => esc(value).replace(
    /&lt;(\/)?(sub|sup)&gt;/gi,
    (match, closing, tag) => `<${closing || ""}${tag.toLowerCase()}>`
  );
  const safeUrl = (value = "") => {
    const url = String(value).trim();
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^(assets\/|\.\/|\.\.\/|\/)/i.test(url)) return url;
    return "";
  };

  function applyConfiguredTheme() {
    const theme = cfg.theme || {};
    const brand = cfg.brand || {};
    const root = document.documentElement;
    const vars = {
      "--accent": theme.accent,
      "--accent-2": theme.accent2,
      "--accent-3": theme.accent3,
      "--page-bg": theme.background,
      "--surface": theme.surface,
      "--text": theme.text,
      "--muted": theme.muted,
      "--border": theme.border,
      "--heading-font": theme.headingFont,
      "--body-font": theme.bodyFont,
      "--content-width": theme.contentWidth,
      "--nav-font": theme.navFontFamily,
      "--nav-font-size": theme.navFontSize,
      "--nav-font-weight": theme.navFontWeight,
      "--nav-letter-spacing": theme.navLetterSpacing,
      "--nav-gap": theme.navGap,
      "--brand-font": brand.fontFamily || theme.brandFontFamily,
      "--brand-font-size": brand.fontSize || theme.brandFontSize,
      "--brand-font-weight": brand.fontWeight || theme.brandFontWeight
    };
    Object.entries(vars).forEach(([key, value]) => {
      if (value !== undefined && value !== "") root.style.setProperty(key, value);
    });
  }

  function renderHeader() {
    const brand = cfg.brand || {};
    const toggle = cfg.themeToggle || {};
    const mark = $("detail-brand-mark");
    $("detail-brand-name").textContent = brand.name || "Alphe";
    $("detail-theme-label").textContent = toggle.label || "Sunny";
    if (mark) {
      if (brand.symbolImage) {
        const imagePath = safeUrl(brand.symbolImage);
        if (imagePath) mark.innerHTML = `<img class="brand-mark-image" src="${esc(imagePath)}" alt="">`;
      } else {
        mark.textContent = brand.symbol || "✦";
      }
      if (brand.symbolSize) mark.style.fontSize = brand.symbolSize;
      if (brand.symbolBoxSize) {
        mark.style.width = brand.symbolBoxSize;
        mark.style.height = brand.symbolBoxSize;
      }
      if (brand.showSymbol === false) mark.hidden = true;
    }
    const nav = $("detail-main-nav");
    nav.innerHTML = (cfg.navigation || []).map(item => {
      const target = esc(item.target || "home");
      const label = esc(item.label || target);
      const active = target === "research" ? " active" : "";
      return `<a class="${active.trim()}" href="index.html#${target}" data-nav-target="${target}"${target === "research" ? ' aria-current="page"' : ""}>${label}</a>`;
    }).join("");
    if (toggle.showIcon === false) $("detail-theme-icon").hidden = true;

    const menu = $("detail-menu-toggle");
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      }
    });

    const indicator = $("detail-nav-indicator");
    const activeLink = nav.querySelector('[data-nav-target="research"]');
    const moveIndicator = () => {
      if (!activeLink || !indicator || window.matchMedia("(max-width: 820px)").matches) return;
      const bar = document.querySelector(".topbar").getBoundingClientRect();
      const rect = activeLink.getBoundingClientRect();
      indicator.style.width = `${rect.width}px`;
      indicator.style.transform = `translateX(${rect.left - bar.left}px)`;
      indicator.classList.add("ready");
    };
    window.addEventListener("resize", moveIndicator);
    window.addEventListener("load", moveIndicator);
    if (document.fonts?.ready) document.fonts.ready.then(moveIndicator);
    requestAnimationFrame(moveIndicator);

    $("detail-theme-toggle").addEventListener("click", () => {
      const light = document.body.classList.toggle("light-mode");
      $("detail-theme-toggle").setAttribute("aria-pressed", String(light));
      $("detail-theme-icon").innerHTML = light
        ? '<path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.6 8.6 0 1 0 20.2 15.2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'
        : '<circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3M4.8 4.8l2.1 2.1M17.1 17.1l2.1 2.1M19.2 4.8l-2.1 2.1M6.9 17.1l-2.1 2.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
    });
  }

  function renderParagraph(text) {
    return `<p>${escInline(text || "")}</p>`;
  }

  function renderImage(item, extraClass = "") {
    const src = safeUrl(item.src || item.image || "");
    if (!src) return "";
    const align = ["left", "right", "center", "full"].includes(item.align) ? item.align : "center";
    const width = Number.isInteger(item.width) && item.width > 0 ? ` width="${item.width}"` : "";
    const height = Number.isInteger(item.height) && item.height > 0 ? ` height="${item.height}"` : "";
    const caption = item.caption ? `<figcaption>${escInline(item.caption)}</figcaption>` : "";
    return `<figure class="detail-inline-figure align-${align} ${extraClass}">
      <img src="${esc(src)}" alt="${esc(item.alt || item.caption || "Research figure")}"${width}${height} loading="lazy" decoding="async">
      ${caption}
    </figure>`;
  }

  function renderPropertyTable(item) {
    const columns = Array.isArray(item.columns) ? item.columns : [];
    const rows = Array.isArray(item.rows) ? item.rows : [];
    if (!columns.length || !rows.length) return "";
    return `<div class="detail-property-table-wrap">
      ${item.title ? `<h3>${escInline(item.title)}</h3>` : ""}
      <div class="detail-table-scroll" role="region" aria-label="${esc(item.title || "Scrollable data table")}" tabindex="0"><table class="detail-property-table">
        <thead><tr>${columns.map(col => `<th scope="col">${escInline(col)}</th>`).join("")}</tr></thead>
        <tbody>${rows.map(row => `<tr>${row.map((cell, i) => `<${i === 0 ? "th scope=\"row\"" : "td"}>${escInline(cell)}</${i === 0 ? "th" : "td"}>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${item.note ? `<p class="detail-table-note">${escInline(item.note)}</p>` : ""}
    </div>`;
  }

  function renderPublicationCard(item) {
    const apjUrl = safeUrl(item.apjUrl || "");
    const pdfUrl = safeUrl(item.pdfUrl || "");
    const doiUrl = item.doi ? safeUrl(`https://doi.org/${String(item.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")}`) : "";
    const doi = item.doi
      ? `<p class="detail-publication-doi">DOI: ${doiUrl ? `<a href="${esc(doiUrl)}" target="_blank" rel="noopener noreferrer">${esc(String(item.doi).replace(/^https?:\/\/(dx\.)?doi\.org\//i, ""))}</a>` : esc(item.doi)}</p>`
      : "";
    const apjButton = apjUrl
      ? `<a class="detail-publication-button detail-publication-button--primary" href="${esc(apjUrl)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/></svg><span>View on ApJ</span></a>`
      : "";
    const pdfButton = pdfUrl
      ? `<a class="detail-publication-button" href="${esc(pdfUrl)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2.8h8l4 4V21H6z"/><path d="M14 2.8v4h4M8.5 13h7M8.5 16.5h7"/></svg><span>PDF</span></a>`
      : "";

    return `<article class="detail-publication-content">
      <span class="detail-publication-label">${esc(item.label || "JOURNAL ARTICLE")}</span>
      ${item.title ? `<h3>${esc(item.title)}</h3>` : ""}
      ${item.authors ? `<p class="detail-publication-authors">${esc(item.authors)}</p>` : ""}
      ${item.journal ? `<p class="detail-publication-journal">${esc(item.journal)}</p>` : ""}
      ${doi}
      ${(apjButton || pdfButton) ? `<div class="detail-publication-actions">${apjButton}${pdfButton}</div>` : ""}
    </article>`;
  }

  function renderFigurePair(item) {
    const figures = Array.isArray(item.figures) ? item.figures : [];
    if (!figures.length) return "";

    // YSO-only presentation: headings above the figures and compact captions below.
    // The default figurePair renderer remains unchanged for SFR/SFE and other sections.
    if (item.variant === "heading-above") {
      return `<div class="detail-figure-pair detail-figure-pair--heading-above">${figures.map(figure => {
        const src = safeUrl(figure.src || "");
        if (!src) return "";
        const fit = figure.fit === "cover" ? "is-cover" : "is-contain";
        const surface = figure.surface === "light" ? "is-light" : "is-dark";
        return `<article class="detail-figure-card detail-figure-card--heading-above">
          ${figure.title ? `<h3 class="detail-figure-heading">${escInline(figure.title)}</h3>` : ""}
          <figure class="detail-figure-card-image ${surface} ${fit}">
            <img src="${esc(src)}" alt="${esc(figure.alt || figure.title || "Research figure")}" loading="lazy" decoding="async">
            ${figure.caption ? `<figcaption>${escInline(figure.caption)}</figcaption>` : ""}
          </figure>
        </article>`;
      }).join("")}</div>`;
    }

    return `<div class="detail-figure-pair">${figures.map(figure => {
      const src = safeUrl(figure.src || "");
      if (!src) return "";
      return `<article class="detail-figure-card">
        <figure class="detail-figure-card-image">
          <img src="${esc(src)}" alt="${esc(figure.alt || figure.title || "Research figure")}" loading="lazy" decoding="async">
          ${figure.caption ? `<figcaption>${escInline(figure.caption)}</figcaption>` : ""}
        </figure>
        <div class="detail-figure-card-copy">
          ${figure.title ? `<h3>${escInline(figure.title)}</h3>` : ""}
          ${figure.text ? `<p>${escInline(figure.text)}</p>` : ""}
          ${figure.formula ? `<div class="detail-formula">${escInline(figure.formula)}</div>` : ""}
        </div>
      </article>`;
    }).join("")}</div>`;
  }

  function renderYsoClassification(item) {
    return `<section class="yso-classification-band">
      ${item.title ? `<h3>${esc(item.title)}</h3>` : ""}
      <p>${esc(item.text || "")}</p>
    </section>`;
  }

  function renderYsoClassGrid(item) {
    const classes = Array.isArray(item.classes) ? item.classes : [];
    if (!classes.length) return "";
    return `<section class="yso-class-section">
      ${item.title ? `<h3 class="yso-class-section-heading">${esc(item.title)}</h3>` : ""}
      <div class="yso-class-grid">${classes.map((entry, index) => {
        const src = safeUrl(entry.src || "");
        if (!src) return "";
        const stage = Math.min(3, Math.max(0, index));
        return `<article class="yso-class-card">
          <span class="yso-class-pill yso-class-pill--${stage}">${esc(entry.label || "")}</span>
          <img src="${esc(src)}" alt="${esc(entry.alt || entry.label || "YSO evolutionary stage")}" loading="lazy" decoding="async">
          <div class="yso-class-copy">
            <p>${esc(entry.text || "")}</p>
          </div>
        </article>`;
      }).join("")}</div>
    </section>`;
  }

  function renderCloudHierarchy(item) {
    const image = safeUrl(item.image || "");
    const levels = Array.isArray(item.levels) ? item.levels : [];
    const imageFigure = image ? `<figure class="cloud-hierarchy-figure">
      <div class="cloud-progression-image">
        <img src="${esc(image)}" alt="${esc(item.imageAlt || "Three linked zoom panels showing a molecular cloud, a clump and a dense core, with indicative size scales")}" loading="lazy" decoding="async">
      </div>
      ${item.imageCaption ? `<figcaption>${esc(item.imageCaption)}</figcaption>` : ""}
    </figure>` : "";

    const cards = levels.map((level, index) => `<article class="cloud-level-card">
      <div class="cloud-level-kicker">0${index + 1}</div>
      <h3>${esc(level.title || "")}</h3>
      <div class="cloud-level-metrics">
        ${level.temperature ? `<div class="cloud-metric"><span>Temperature</span><strong>${esc(level.temperature)}</strong></div>` : ""}
        ${level.density ? `<div class="cloud-metric"><span>Typical H₂ density</span><strong>${esc(level.density)}</strong></div>` : ""}
      </div>
      ${level.description ? `<p>${esc(level.description)}</p>` : ""}
    </article>`).join("");

    const tracers = (Array.isArray(item.tracers) ? item.tracers : []).map(tracer => `<article class="cloud-tracer-item">
      <span class="cloud-tracer-label">${esc(tracer.label || "")}</span>
      <p>${esc(tracer.text || "")}</p>
    </article>`).join("");

    return `<div class="cloud-hierarchy-component">
      ${imageFigure}
      ${cards ? `<div class="cloud-level-grid">${cards}</div>` : ""}
      ${item.rangeNote ? `<p class="cloud-range-note">${esc(item.rangeNote)}</p>` : ""}
      ${(item.tracerTitle || item.tracerIntro || tracers) ? `<section class="cloud-tracer-panel">
        <div class="cloud-tracer-heading">${item.tracerTitle ? `<h3>${esc(item.tracerTitle)}</h3>` : ""}${item.tracerIntro ? `<p>${esc(item.tracerIntro)}</p>` : ""}</div>
        <div class="cloud-tracer-grid">${tracers}</div>
      </section>` : ""}
      ${(item.bridgeTitle || item.bridgeText) ? `<aside class="cloud-yso-bridge">
        <div class="cloud-yso-bridge-mark" aria-hidden="true">»</div>
        <div class="cloud-yso-bridge-copy">${item.bridgeTitle ? `<h3>${esc(item.bridgeTitle)}</h3>` : ""}${item.bridgeText ? `<p>${esc(item.bridgeText)}</p>` : ""}</div>
      </aside>` : ""}
    </div>`;
  }

  function renderObservingFacilities(item) {
    const asset = (value) => safeUrl(value || "");
    const infrared = Array.isArray(item.infrared) ? item.infrared : [];
    const coSurveys = Array.isArray(item.coSurveys) ? item.coSurveys : [];
    const metrics = Array.isArray(item.metrics) ? item.metrics : [];
    const infraredCards = infrared.map(entry => {
      const src = asset(entry.src);
      if (!src) return "";
      return `<article class="mw-facility-card">
        <img src="${esc(src)}" alt="${esc(entry.alt || `${entry.name || "Infrared survey"} illustrative facility image`)}" loading="lazy" decoding="async">
        <div class="mw-facility-card-copy"><h4>${esc(entry.name || "")}</h4><p>${esc(entry.dataset || "")}</p></div>
      </article>`;
    }).join("");
    const coCards = coSurveys.map(entry => {
      const src = asset(entry.src);
      if (!src) return "";
      return `<article class="mw-co-card">
        <img src="${esc(src)}" alt="${esc(entry.alt || `${entry.name || "Molecular-line survey"} illustrative radio telescope image`)}" loading="lazy" decoding="async">
        <div class="mw-co-card-copy"><h4>${esc(entry.name || "")}</h4><p>${esc(entry.dataset || "")}</p>${entry.note ? `<small>${esc(entry.note)}</small>` : ""}</div>
      </article>`;
    }).join("");
    const metricCards = metrics.map(entry => `<article class="mw-sample-metric">
      <span>${esc(entry.label || "")}</span><strong>${esc(entry.value || "")}</strong>${entry.note ? `<small>${esc(entry.note)}</small>` : ""}
    </article>`).join("");
    const mapSrc = asset(item.map);
    const mapFigure = mapSrc ? `<figure class="mw-galactic-map">
      <img src="${esc(mapSrc)}" alt="${esc(item.mapAlt || "Galactic-coordinate map showing the 46 selected molecular cloud regions in the Milky Way")}" loading="lazy" decoding="async">
      ${item.mapCaption ? `<figcaption><span>Figure</span>${esc(item.mapCaption)}</figcaption>` : ""}
    </figure>` : "";

    return `<section class="mw-observing-facilities">
      <section class="mw-survey-panel mw-infrared-panel">
        <div class="mw-survey-heading"><div><h3>${esc(item.infraredTitle || "Infrared surveys")}</h3><p>${esc(item.infraredSubtitle || "Tracing embedded star formation and young stellar objects")}</p></div></div>
        <div class="mw-infrared-grid">${infraredCards}</div>
      </section>
      <div class="mw-observing-lower">
        <div class="mw-observing-left">
          <section class="mw-survey-panel mw-co-panel">
            <div class="mw-survey-heading"><div><h3>${esc(item.coTitle || "Molecular-line CO surveys")}</h3><p>${esc(item.coSubtitle || "Mapping molecular gas and cloud structure")}</p></div></div>
            <div class="mw-co-grid">${coCards}</div>
          </section>
          <section class="mw-survey-panel mw-sample-panel">
            <div class="mw-survey-heading"><div><h3>${esc(item.sampleTitle || "Sample")}</h3><p>${esc(item.sampleSubtitle || "Selected molecular cloud regions in the inner Galactic plane")}</p></div></div>
            <div class="mw-sample-metrics">${metricCards}</div>
          </section>
        </div>
        ${mapFigure}
      </div>
      ${item.imageNote ? `<p class="mw-image-note">${esc(item.imageNote)}</p>` : ""}
    </section>`;
  }

  function renderContentItem(item) {
    if (!item || typeof item !== "object") return "";
    const type = item.type || "paragraph";
    if (type === "paragraph" || type === "text") return renderParagraph(item.text);
    if (type === "image") return renderImage(item);
    if (type === "list" && Array.isArray(item.items)) {
      return `<ul class="detail-list">${item.items.map(entry => `<li>${escInline(entry)}</li>`).join("")}</ul>`;
    }
    if (type === "callout") {
      return `<aside class="detail-callout">${item.title ? `<h3>${esc(item.title)}</h3>` : ""}<p>${escInline(item.text || "")}</p></aside>`;
    }
    if (type === "split") {
      const columns = Array.isArray(item.columns) ? item.columns : [item.left || [], item.right || []];
      const ratio = /^[\d.]+fr\s+[\d.]+fr$/.test(item.ratio || "") ? item.ratio : "1fr 1fr";
      return `<div class="detail-split-layout" style="--detail-split-ratio:${esc(ratio)}">${columns.map(col => `<div class="detail-split-column">${(Array.isArray(col) ? col : []).map(renderContentItem).join("")}</div>`).join("")}</div>`;
    }
    if (type === "cloudHierarchy") return renderCloudHierarchy(item);
    if (type === "observingFacilities") return renderObservingFacilities(item);
    if (type === "propertyTable") return renderPropertyTable(item);
    if (type === "publicationCard") return renderPublicationCard(item);
    if (type === "figurePair") return renderFigurePair(item);
    if (type === "ysoClassification") return renderYsoClassification(item);
    if (type === "ysoClassGrid") return renderYsoClassGrid(item);
    if (type === "reference") {
      const url = safeUrl(item.url || "");
      const link = url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(item.label || "Read source")} ↗</a>` : "";
      return `<div class="detail-reference">${item.text ? `<p>${escInline(item.text)}</p>` : ""}${link}</div>`;
    }
    if (type === "link" && item.label && item.url) {
      const url = safeUrl(item.url);
      if (!url) return "";
      const external = /^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<p class="detail-link-row"><a href="${esc(url)}"${external}>${esc(item.label)} ↗</a></p>`;
    }
    return "";
  }

  function renderBlock(block, index) {
    const id = String(block.id || `section-${index + 1}`).replace(/[^a-z0-9_-]/gi, "-");
    const items = Array.isArray(block.content) ? block.content : [];
    const content = items.map(renderContentItem).join("");
    const links = Array.isArray(block.links) ? block.links.map(link => renderContentItem({ type: "link", ...link })).join("") : "";
    if (!content.trim() && !links.trim() && !block.title) return "";
    // A simple length token lets each topic section set its own readable body-text size.
    const rawTextSize = String(block.textSize || "17px");
    const textSize = /^\d+(?:\.\d+)?(?:px|rem|em)$/.test(rawTextSize) ? rawTextSize : "17px";
    const textStyle = `style="--detail-section-text-size:${esc(textSize)}"`;
    const heading = block.title ? `<h2 class="detail-section-heading">${esc(block.title)}</h2>` : "";
    const prose = `<div class="detail-prose">${content}${links}</div>`;
    if (block.headingOutsideCard) {
      const cardClass = block.cardClass && /^[a-z0-9_-]+$/i.test(block.cardClass) ? ` ${esc(block.cardClass)}` : "";
      return `<section class="detail-section-wrap detail-heading-outside" id="${esc(id)}" data-detail-section>
        ${heading}
        <div class="detail-section-card${cardClass}" ${textStyle}>${prose}</div>
      </section>`;
    }
    return `<section class="detail-section-card" id="${esc(id)}" data-detail-section ${textStyle}>
      ${heading}
      ${prose}
    </section>`;
  }

  let activeJumpSectionId = null;
  function setActiveJumpLink(id) {
    const nav = $("detail-jump-nav");
    if (!nav) return;
    const changed = id !== activeJumpSectionId;
    activeJumpSectionId = id;
    let activeLink = null;
    nav.querySelectorAll("a[data-section-link]").forEach(link => {
      const active = link.dataset.sectionLink === id;
      link.classList.toggle("active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
        activeLink = link;
      } else {
        link.removeAttribute("aria-current");
      }
    });
    // Keep the active tab visible by scrolling only the horizontal nav container.
    // Calling link.scrollIntoView() here also scrolls the document vertically and
    // caused the article page to jump while the IntersectionObserver changed tabs.
    if (changed && activeLink && nav.scrollWidth > nav.clientWidth) {
      const desiredLeft = activeLink.offsetLeft - (nav.clientWidth - activeLink.offsetWidth) / 2;
      const maxLeft = Math.max(0, nav.scrollWidth - nav.clientWidth);
      nav.scrollTo({
        left: Math.min(maxLeft, Math.max(0, desiredLeft)),
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    }
  }

  function setupJumpNavigation(blocks) {
    const nav = $("detail-jump-nav");
    const sectionElements = blocks.map(block => document.getElementById(String(block.id || "").replace(/[^a-z0-9_-]/gi, "-"))).filter(Boolean);
    nav.querySelectorAll("a[data-section-link]").forEach(link => {
      link.addEventListener("click", () => setActiveJumpLink(link.dataset.sectionLink));
    });
    if (sectionElements.length) setActiveJumpLink(sectionElements[0].id);

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveJumpLink(visible[0].target.id);
      }, { root: null, rootMargin: "-155px 0px -58% 0px", threshold: [0.05, 0.15, 0.3, 0.55] });
      sectionElements.forEach(section => observer.observe(section));
    } else {
      const onScroll = () => {
        let active = sectionElements[0];
        for (const section of sectionElements) {
          if (section.getBoundingClientRect().top < 190) active = section;
        }
        if (active) setActiveJumpLink(active.id);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
    }
  }

  function renderTopic(topic) {
    if (!topic || typeof topic !== "object") {
      showTopicError("Research topic data could not be loaded.");
      return;
    }

    document.title = `${topic.title || "Research"} | ${cfg.name || "Alphesunny Sarkar"}`;
    document.body.classList.toggle("detail-page-star-formation", topic.title === "Star Formation");
    $("detail-eyebrow").textContent = topic.eyebrow || "RESEARCH INTEREST";
    $("detail-title").textContent = topic.title || "Research";
    $("detail-subtitle").textContent = topic.subtitle || "";
    $("detail-intro").innerHTML = Array.isArray(topic.intro)
      ? topic.intro.map(renderParagraph).join("")
      : topic.intro ? renderParagraph(topic.intro) : "";

    const heroPath = safeUrl(topic.heroImage || "");
    if (heroPath) {
      const hero = $("detail-hero-visual");
      const image = $("detail-hero-image");
      image.src = heroPath;
      image.alt = topic.heroImageAlt || topic.title || "Research image";
      if (topic.heroImageCaption) {
        hero.classList.add("has-caption");
        let caption = hero.querySelector(".detail-hero-caption");
        if (!caption) {
          caption = document.createElement("figcaption");
          caption.className = "detail-hero-caption";
          hero.appendChild(caption);
        }
        caption.textContent = topic.heroImageCaption;
      } else {
        hero.classList.remove("has-caption");
        hero.querySelector(".detail-hero-caption")?.remove();
      }
      hero.hidden = false;
      image.addEventListener("error", () => { hero.hidden = true; }, { once: true });
    } else {
      $("detail-hero-visual").hidden = true;
      $("research-detail-hero").classList.add("detail-hero-no-image");
    }

    const blocks = Array.isArray(topic.blocks) ? topic.blocks : [];
    const validBlocks = blocks.filter(block => block && (block.title || block.navLabel));
    $("detail-jump-nav").innerHTML = validBlocks.map((block, index) => {
      const id = String(block.id || `section-${index + 1}`).replace(/[^a-z0-9_-]/gi, "-");
      return `<a href="#${esc(id)}" data-section-link="${esc(id)}">${esc(block.navLabel || block.title)}</a>`;
    }).join("");
    $("detail-jump-nav").hidden = validBlocks.length === 0;
    $("detail-sections").innerHTML = validBlocks.map(renderBlock).join("");
    setupJumpNavigation(validBlocks);
    $("detail-footer-text").textContent = cfg.footer || `© ${cfg.name || "Alphesunny Sarkar"}`;
  }

  function showTopicError(message) {
    $("detail-title").textContent = "Research topic unavailable";
    $("detail-intro").innerHTML = `<p>${esc(message)}</p>`;
    $("detail-jump-nav").hidden = true;
    $("detail-sections").hidden = true;
    $("detail-hero-visual").hidden = true;
    document.title = "Research | " + (cfg.name || "Alphe");
  }

  function loadTopicFile() {
    const params = new URLSearchParams(window.location.search);
    const topicKey = params.get("topic") || "";
    // Only allow slugs listed as available in the main Research section.
    const isAvailable = (cfg.research || []).some(item =>
      item && item.status === "available" && item.slug === topicKey
    );
    if (!isAvailable || !/^[a-z0-9-]+$/i.test(topicKey)) {
      showTopicError("Please return to Research Interests and choose an available topic.");
      return;
    }

    // Each topic's text, figures, captions and section order live in its own file.
    // Editing research-pages/<topic>.js does not require changing config.js or this template.
    window.RESEARCH_PAGE_DATA = null;
    const pageScript = document.createElement("script");
    pageScript.src = `research-pages/${encodeURIComponent(topicKey)}.js`;
    pageScript.async = true;
    pageScript.onload = () => {
      if (!window.RESEARCH_PAGE_DATA) {
        showTopicError(`The content file research-pages/${topicKey}.js did not define RESEARCH_PAGE_DATA.`);
        return;
      }
      renderTopic(window.RESEARCH_PAGE_DATA);
    };
    pageScript.onerror = () => showTopicError(`Could not load research-pages/${topicKey}.js. Check that the file exists in the repository.`);
    document.head.appendChild(pageScript);
  }

  applyConfiguredTheme();
  renderHeader();
  loadTopicFile();
})();
