(() => {
  "use strict";

  const cfg = window.SITE_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  const esc = (value = "") => String(value).replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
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
    return `<p>${esc(text || "")}</p>`;
  }

  function renderContentItem(item) {
    if (!item || typeof item !== "object") return "";
    const type = item.type || "paragraph";
    if (type === "paragraph" || type === "text") return renderParagraph(item.text);
    if (type === "image") {
      const src = safeUrl(item.src || item.image || "");
      if (!src) return "";
      const align = ["left", "right", "center", "full"].includes(item.align) ? item.align : "center";
      const caption = item.caption ? `<figcaption>${esc(item.caption)}</figcaption>` : "";
      return `<figure class="detail-inline-figure align-${align}">
        <img src="${esc(src)}" alt="${esc(item.alt || item.caption || "Research figure")}" loading="lazy">
        ${caption}
      </figure>`;
    }
    if (type === "list" && Array.isArray(item.items)) {
      return `<ul class="detail-list">${item.items.map(entry => `<li>${esc(entry)}</li>`).join("")}</ul>`;
    }
    if (type === "callout") {
      return `<aside class="detail-callout">${item.title ? `<h3>${esc(item.title)}</h3>` : ""}<p>${esc(item.text || "")}</p></aside>`;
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
    let items = Array.isArray(block.content) ? block.content : [];
    if (!items.length && Array.isArray(block.paragraphs)) {
      items = block.paragraphs.map(text => ({ type: "paragraph", text }));
      if (block.image) {
        const position = ["left", "right", "center", "full"].includes(block.imagePosition) ? block.imagePosition : "center";
        const insertAt = Math.max(0, Math.min(items.length, Number(block.imageAfter ?? 1)));
        items.splice(insertAt, 0, { type: "image", src: block.image, align: position, alt: block.imageAlt, caption: block.imageCaption });
      }
    }
    const content = items.map(renderContentItem).join("");
    const links = Array.isArray(block.links) ? block.links.map(link => renderContentItem({ type: "link", ...link })).join("") : "";
    if (!content.trim() && !links.trim() && !block.title) return "";
    return `<section class="detail-section-card" id="${esc(id)}">
      ${block.title ? `<h2>${esc(block.title)}</h2>` : ""}
      <div class="detail-prose">${content}${links}</div>
    </section>`;
  }

  function renderTopic(topic) {
    if (!topic || typeof topic !== "object") {
      showTopicError("Research topic data could not be loaded.");
      return;
    }

    document.title = `${topic.title || "Research"} | ${cfg.name || "Alphesunny Sarkar"}`;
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
      return `<a href="#${esc(id)}">${esc(block.navLabel || block.title)}</a>`;
    }).join("");
    $("detail-jump-nav").hidden = validBlocks.length === 0;
    $("detail-sections").innerHTML = validBlocks.map(renderBlock).join("");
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
