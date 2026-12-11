/*
  ALPHESUNNY.GITHUB.IO — WEBSITE CONTROL PANEL
  =============================================
  Edit this file on GitHub to update your text, links, images, publications,
  projects, gallery, colours, fonts, and layout. Keep quotation marks and commas.
*/

window.SITE_CONFIG = {
  // 1) PERSONAL DETAILS
  name: "Alphesunny Sarkar",
  // BRAND MARK — keeps the current pink-purple sparkle beside “Alphe”.
  // Change the symbol text, dimensions, colours, or optionally use an image path.
  brand: {
    name: "Alphe",
    symbol: "✦",
    symbolImage: "", // Optional: e.g. "assets/navbar-symbol.png"; leave empty to use symbol text.
    symbolSize: "22px",
    symbolBoxSize: "40px",
    symbolColor: "#ffffff",
    symbolGradientStart: "#b56cff",
    symbolGradientEnd: "#ff65b7",
    symbolGlow: true,
    fontFamily: "'DM Sans', 'Segoe UI', Arial, sans-serif",
    fontSize: "16px",
    fontWeight: "700",
    fontStyle: "normal",
    letterSpacing: "0.01em",
    textTransform: "none"
  },
  themeToggle: {
    label: "Sunny",
    showIcon: true,
    iconSize: "19px"
  },
  role: "PhD Researcher | Presidency University, Kolkata",
  eyebrow: "ASTROPHYSICS · STAR FORMATION · MILKY WAY · EXTRAGALACTIC",
  // INTRODUCTION FORMATS:
  // - One paragraph: intro: "Your introduction text here.",
  // - Multiple paragraphs: use a template literal and leave a blank line between paragraphs.
  // - Or use an array: intro: ["First paragraph.", "Second paragraph."],
  // - No introduction: intro: ""  (the introduction block will be hidden).
  intro: `How do stars form, and what determines the efficiency with which galaxies convert their gas into stars?

My research explores these questions across different spatial scales and environments, from molecular clouds in the Milky Way to star-forming regions in external galaxies. I investigate the interplay between molecular clouds and young stellar populations, examining how their physical properties and spatial relationships relate to star formation activity. My work involves analysing multi-wavelength observational data and applying quantitative methods to derive and interpret the physical properties of star-forming regions.`,
  // ABOUT TEXT FORMATS:
  // - One paragraph: about: "Your short biography here.",
  // - Multiple paragraphs: use backticks and leave a blank line between paragraphs.
  // - Or use an array: about: ["First paragraph.", "Second paragraph."],
  // - No biography: about: "" (the description area will be hidden).
  about: `I am a PhD scholar at the School of Astrophysics, Presidency University, Kolkata. My interests lie in understanding the physical processes that shape our Universe. I am especially drawn to observational astrophysics and to what astronomical observations can reveal about the cosmos through the principles of physics.
  
  Beyond academics, I enjoy exploring different forms of creativity and appreciate aesthetics. Observing nature, understanding human behaviour and reflecting on the different ways we experience life are equally interesting. I also enjoy observing the little details around me and finding interest in things that might otherwise go unnoticed.`,

  // EDUCATION TIMELINE — add institution and period for each degree when ready.
  // Empty institution/period values are hidden automatically on the website.
  education: [
    { degree: "PhD (Astrophysics)", institution: "Presidency University, Kolkata", period: "Oct 2023 – Present" },
    { degree: "M.Sc. (Physics)", institution: "Presidency University, Kolkata", period: "2020-2022" },
    { degree: "B.Sc. (Physics Hons.)", institution: "ABN Seal College, Coochbehar", period: "2017-2020" }
  ],
  email: "alphesunny2000@gmail.com", // Primary email; displayed as selectable text, not a mailto link.
  contactDetails: {
    alternateEmail: "alphesunny.rs@presiuniv.ac.in", // Alternate university email; displayed as selectable text.
    department: "School of Astrophysics",
    university: "Presidency University, Kolkata",
    location: "86/1, College Street, Kolkata – 700073, India",
    closing: "I am always happy to discuss ideas, explore potential collaborations and share insights from my research."
  },
  contactText: "I'd be delighted to hear from you! Feel free to reach out for academic discussions, research collaborations, scientific exchanges, or any questions related to my work.",
  footer: "© 2026 Alphesunny Sarkar. All rights reserved.",

  // 2) IMAGES
  // INDEPENDENT PROFILE PHOTO CONTROLS — edit only this block to change the portrait.
  // Change image path, size, crop position, border and glow without changing the signature logo.
  profile: {
    visible: true,
    image: "assets/profile.jpg", // Change this path independently of the logo.
    size: "380px",
    mobileSize: "260px",
    objectFit: "cover",
    objectPosition: "center 38%",
    borderColor: "#b56cff",
    borderWidth: "3px",
    glow: true,
    extraOuterRing: false // false removes the second thin oval/ring around the portrait.
  },
  // INDEPENDENT SIGNATURE LOGO CONTROLS — edit only this block to change the Alphesunny logo.
  // Its image path and width are independent from the profile photograph above.
  signature: {
    visible: true,
    image: "assets/alphesunny-logo.png",
    width: "250px",
    mobileWidth: "min(340px, 88vw)",
    topGap: "4px",
    glow: true
  },
  // Upload a background image to assets/ and use its path here.
  // Example: "assets/nebula.png". Set to "" to use the built-in starfield background.
  backgroundImage: "",
  // 0 = darker overlay; 1 = stronger overlay. Typical readable range: 0.35–0.70.
  backgroundOverlay: 0.48,

  // 3) COLOURS, FONTS, AND SIZES
  // Most visual typography controls live in the theme object below. Use CSS units such as px,
  // rem, em or clamp(...). Font weights: 300 (light), 400 (regular), 500 (medium), 600 (semibold),
  // 700 (bold), 800 (extra bold). Font styles are normally "normal" or "italic".
  theme: {
    accent: "#b56cff",
    accent2: "#ff65b7",
    accent3: "#72c9ff",
    background: "#090817",
    surface: "rgba(20, 18, 40, 0.78)",
    text: "#f6f2ff",
    muted: "#b9b2ca",
    border: "rgba(210, 190, 255, 0.18)",
    headingFont: "'Playfair Display', Georgia, serif",
    bodyFont: "'DM Sans', 'Segoe UI', Arial, sans-serif",
    contentWidth: "1680px",
    cardRadius: "20px",

    // TYPOGRAPHY CONTROL PANEL — every text group can be styled independently.
    // Use CSS font weights such as 300, 400, 500, 600, 700 or 800.
    navFontFamily: "'DM Sans', 'Segoe UI', Arial, sans-serif",
    navFontSize: "15px", navFontWeight: "700", navFontStyle: "normal",
    navLetterSpacing: "0.02em", navTextTransform: "none",
    navGap: "clamp(13px, 2vw, 28px)",

    // Alphe and Sunny intentionally share the same typography settings.
    brandFontFamily: "'DM Sans', 'Segoe UI', Arial, sans-serif",
    brandFontSize: "16px", brandFontWeight: "700", brandFontStyle: "normal",
    brandLetterSpacing: "0.01em", brandTextTransform: "none",

    heroEyebrowSize: "13px", heroEyebrowWeight: "700", heroEyebrowStyle: "normal", heroEyebrowSpacing: "0.22em",
    heroNameSize: "clamp(42px, 5.6vw, 76px)", heroNameWeight: "700", heroNameStyle: "normal", heroNameLetterSpacing: "-0.035em",
    heroRoleSize: "17px", heroRoleWeight: "700", heroRoleStyle: "normal", heroRoleLetterSpacing: "0.32em",
    heroIntroSize: "17px", heroIntroWeight: "600", heroIntroStyle: "normal", heroIntroLineHeight: "1.8",

    buttonFontSize: "15px", buttonFontWeight: "700", buttonFontStyle: "normal", buttonLetterSpacing: "0.01em",
    socialFontSize: "14px", socialFontWeight: "700", socialFontStyle: "normal",

    sectionEyebrowSize: "11px", sectionEyebrowWeight: "700", sectionEyebrowStyle: "normal", sectionEyebrowSpacing: "0.22em",
    sectionHeadingSize: "clamp(32px, 4vw, 46px)", sectionHeadingWeight: "600", sectionHeadingStyle: "normal", sectionHeadingLetterSpacing: "-0.02em",
    sectionBodySize: "16px", sectionBodyWeight: "400", sectionBodyStyle: "normal", sectionBodyLineHeight: "1.75",
    cardTitleSize: "23px", cardTitleWeight: "600", cardTitleStyle: "normal",
    cardBodySize: "13px", cardBodyWeight: "400", cardBodyStyle: "normal",
    cardTagSize: "10px", cardTagWeight: "700", cardTagStyle: "normal",
    smallTextSize: "12px", smallTextWeight: "500", smallTextStyle: "normal",
    sectionNoteSize: "13px", emptyNoteSize: "13px",
    publicationYearSize: "23px", publicationLinkSize: "14px",
    galleryTitleSize: "17px", galleryMetaSize: "11px", galleryCaptionSize: "12px",
    footerFontSize: "12px", footerFontWeight: "400", footerFontStyle: "normal",

    // Optional mobile overrides. Set to "" to use the desktop value.
    mobileHeroNameSize: "clamp(36px, 10vw, 48px)",
    mobileHeroRoleSize: "11px", mobileHeroRoleLetterSpacing: "0.16em", mobileHeroIntroSize: "15px",
    mobileNavFontSize: "14px",

    bodyTextSize: "16px",

    // Additional section-specific typography controls.
    factLabelSize: "11px", factLabelWeight: "700", factValueSize: "14px", factValueWeight: "600",
    publicationTitleSize: "20px", publicationTitleWeight: "700", publicationTitleStyle: "normal",
    publicationAuthorSize: "14px", publicationJournalSize: "14px", publicationDescriptionSize: "14px",
    contactTextSize: "16px", contactEmailSize: "20px", contactEmailWeight: "500",
    navIndicatorHeight: "2px", navIndicatorRadius: "99px",
    brandSymbolSize: "22px", brandSymbolBoxSize: "40px"
  },

  // 4) NAVIGATION — Home is represented by the Alphe brand at the top-left.
  // Add only content sections here; the active underline moves to Alphe at the homepage.
  navigation: [
    { label: "About", target: "about" },
    { label: "Research", target: "research" },
    { label: "Publications", target: "publications" },
    { label: "Contact", target: "contact" }
  ],

  // 5) HOMEPAGE BUTTONS
  heroButtons: [
    { label: "My Research", target: "research", style: "primary" },
    { label: "Publications", target: "publications", style: "outline" }
  ],

  // 6) SOCIAL / ACADEMIC LINKS — an empty URL hides that link.
  socialLinks: [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=lkLAp0oAAAAJ&hl=en", icon: "✦" },
    { label: "ORCID", url: "https://orcid.org/0009-0005-7533-9804", icon: "◎" },
    { label: "GitHub", url: "", icon: "⌘", clickable: true },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/alphesunny-sarkar-7139b0426/", icon: "in", clickable: true }, // Add your profile URL to display it.
    { label: "Email", text: "alphesunny2000@gmail.com", icon: "✉", clickable: false } // Reads the email field above; plain text, never clickable.
  ],

  // 7) RESEARCH INTERESTS — the first two cards open dedicated detail pages.
  // Entire cards are clickable. Cards marked "in-progress" remain informational.
  research: [
    {
      number: "01", tag: "STAR FORMATION", title: "Star Formation",
      description: "Understanding how stars form from molecular gas and how star formation activity varies across environments.",
      image: "assets/research/star-formation.webp", imageAlt: "Illustrative view of a glowing star-forming nebula",
      slug: "star-formation", status: "available", actionLabel: "Explore"
    },
    {
      number: "02", tag: "MILKY WAY", title: "Milky Way Molecular Clouds",
      description: "Studying Galactic molecular clouds, cloud-scale star formation, and gas scaling relations in the Milky Way.",
      image: "assets/research/milky-way-molecular-clouds.webp", imageAlt: "Illustrative spiral view of the Milky Way",
      slug: "milky-way-molecular-clouds", status: "available", actionLabel: "Explore"
    },
    {
      number: "03", tag: "NEARBY GALAXIES", title: "Nearby Galaxies",
      description: "Exploring star formation and molecular gas in spatially resolved regions of nearby galaxies.",
      image: "assets/research/nearby-galaxies.webp", imageAlt: "Illustrative face-on spiral galaxy",
      status: "in-progress", actionLabel: "In Progress"
    },
    {
      number: "04", tag: "HIGH-REDSHIFT GALAXIES", title: "High-Redshift Galaxies",
      description: "Investigating the physical properties and evolution of distant galaxies across cosmic time.",
      image: "assets/research/high-redshift-galaxies.webp", imageAlt: "Illustrative sequence of galaxies across cosmic time",
      status: "in-progress", actionLabel: "In Progress"
    }
  ],

  // RESEARCH CARD LAYOUT CONTROLS — customise the overview cards here.
  // textWidth controls the text/image split: 55% means 55% text and 45% image.
  // Card font sizes, height, padding, image fit and image scale can all be changed here.
  researchCardLayout: {
    columns: 2,
    gap: "18px",
    minHeight: "285px",
    padding: "28px 30px",
    textWidth: "55%",
    contentGap: "18px",
    titleSize: "clamp(21px, 1.65vw, 28px)",
    descriptionSize: "14px",
    tagSize: "9px",
    numberSize: "28px",
    actionFontSize: "13px",
    imageFit: "contain",       // "contain" shows the full image; "cover" fills the image area.
    imageScale: "1",           // Use 0.9 to make the image smaller or 1.05 to enlarge it.
    imageOpacity: "1",
    mobileImageHeight: "145px"
  },

  // DETAIL PAGE CONTENT LIVES IN SEPARATE FILES, NOT IN THIS CONFIGURATION FILE.
  // Edit only research-pages/star-formation.js to change the Star Formation page.
  // Edit only research-pages/milky-way-molecular-clouds.js to change the Milky Way page.
  // Each page file controls its title, introduction, section text, figures, captions and links.

  // 8) PUBLICATIONS — replace the example below with your real citation details.
  // For each paper, DOI and PDF can be left empty if not available.
  publications: [
  {
    year: "2026",
    title: "Cloud-scale Star Formation and Gas Scaling Relations in the Milky Way",
    authors: "Alphesunny Sarkar, Tapas Baug, Ariful Hoque, Suchetana Chatterjee, Chayan Mondal",
    journal: "The Astrophysical Journal",
    description: "",
    doi: "https://doi.org/10.3847/1538-4357/ae946b",
    pdf: "https://iopscience.iop.org/article/10.3847/1538-4357/ae946b/pdf"
  }
],

  // 9) PROJECTS — edit titles and descriptions to describe your current work.
  projects: [
    { title: "Milky Way molecular clouds", description: "Cloud-scale star formation and molecular-gas scaling relations in the Milky Way.", label: "MILKY WAY" },
    { title: "Resolved star formation in nearby galaxies", description: "Multi-wavelength study of young stellar populations and molecular gas in nearby galaxies.", label: "NEARBY GALAXIES" },
    { title: "Star-forming regions and galaxy evolution", description: "Investigating the connection between stellar populations, gas properties, and star-formation activity.", label: "GALAXY EVOLUTION" }
  ],

  // 10) PHOTOGRAPHY GALLERY
  // Upload images to assets/gallery/ and add one object per photograph below.
  // Example:
  // { image: "assets/gallery/conference.jpg", title: "Conference presentation", category: "Conferences", date: "2026", caption: "Presenting research at ..." }
  // Categories are created automatically from the entries you add.
  gallery: [],

  // 11) CV — upload a PDF to the repository and enter its path below.
  cvText: "For a summary of my academic background, research experience, and selected activities, please view my CV.",
  cvFile: "", // Example: "assets/Alphesunny_Sarkar_CV.pdf"

  // 12) DISPLAY OPTIONS
  layout: {
    heroAlignment: "left", // "left" or "center"
    showAbout: true,
    showResearch: true,
    showPublications: true,
    showProjects: false,
    showGallery: false,
    showCV: false,
    showContact: true,
    showThemeToggle: true
  }
};
