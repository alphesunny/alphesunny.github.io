/*
  ALPHESUNNY.GITHUB.IO — WEBSITE CONTROL PANEL
  =============================================
  Edit this file on GitHub to update your text, links, images, publications,
  projects, gallery, colours, fonts, and layout. Keep quotation marks and commas.
*/

window.SITE_CONFIG = {
  // 1) PERSONAL DETAILS
  name: "Alphesunny Sarkar",
  shortName: "Alphe",
  themeToggleLabel: "Sunny",
  role: "PhD Researcher in Astrophysics · Presidency University, Kolkata",
  eyebrow: "ASTROPHYSICS · STAR FORMATION · MILKY WAY · EXTRAGALACTIC",
  intro: "I study star formation across cosmic environments, connecting molecular clouds in the Milky Way with resolved star-forming regions in nearby galaxies.",
  about: "I am a PhD researcher in astrophysics interested in understanding how stars form across a range of cosmic environments. My work connects the physical properties of molecular clouds in the Milky Way with resolved star-forming regions in nearby galaxies, using multi-wavelength observations and data analysis.",
  email: "", // Add your public academic contact email here.
  contactText: "For research discussions, collaborations, or academic enquiries, please get in touch.",
  footer: "© 2026 Alphesunny Sarkar. All rights reserved.",

  // 2) IMAGES
  // Upload your own photograph to assets/ and use its exact path here.
  profileImage: "assets/profile.jpg",
  // Upload a background image to assets/ and use its path here.
  // Example: "assets/nebula.png". Set to "" to use the built-in starfield background.
  backgroundImage: "",
  // 0 = darker overlay; 1 = stronger overlay. Typical readable range: 0.35–0.70.
  backgroundOverlay: 0.48,

  // Symbolic Alphesunny logo below your portrait. Upload/replace the image in assets/.
  profileLogoImage: "assets/alphesunny-logo.png",
  // Logo width can be changed without editing CSS (e.g. "300px", "28vw", "min(340px, 90vw)").
  profileLogoWidth: "330px",

  // 3) COLOURS, FONTS, AND SIZES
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
    contentWidth: "1180px",
    profileSize: "330px",
    cardRadius: "20px",

    // TYPOGRAPHY AND NAVIGATION — change these values to restyle the site.
    navFontFamily: "'DM Sans', 'Segoe UI', Arial, sans-serif",
    navFontSize: "13px",
    navFontWeight: "500",
    navLetterSpacing: "0.02em",
    navGap: "clamp(13px, 2vw, 28px)",
    brandFontFamily: "'DM Sans', 'Segoe UI', Arial, sans-serif",
    brandFontSize: "16px",
    brandFontWeight: "700",
    heroNameSize: "clamp(42px, 5.6vw, 76px)",
    heroRoleSize: "13px",
    heroIntroSize: "17px",
    sectionHeadingSize: "clamp(32px, 4vw, 46px)",
    bodyTextSize: "16px",
    buttonFontSize: "13px"
  },

  // 4) NAVIGATION — target must match a section id in index.html.
  navigation: [
    { label: "Home", target: "home" },
    { label: "About", target: "about" },
    { label: "Research", target: "research" },
    { label: "Publications", target: "publications" },
    { label: "Projects", target: "projects" },
    { label: "Gallery", target: "gallery" },
    { label: "CV", target: "cv" },
    { label: "Contact", target: "contact" }
  ],

  // 5) HOMEPAGE BUTTONS
  heroButtons: [
    { label: "My Research", target: "research", style: "primary" },
    { label: "Publications", target: "publications", style: "outline" }
  ],

  // 6) SOCIAL / ACADEMIC LINKS — an empty URL hides that link.
  socialLinks: [
    { label: "Google Scholar", url: "", icon: "✦" },
    { label: "ORCID", url: "", icon: "◎" },
    { label: "GitHub", url: "https://github.com/alphesunny", icon: "⌘" },
    { label: "Email", url: "", icon: "✉" }
  ],

  // 7) ABOUT-SECTION FACTS
  aboutFacts: [
    { label: "Research area", value: "Star formation and galaxy evolution" },
    { label: "Scales", value: "Milky Way clouds to resolved nearby galaxies" },
    { label: "Observations", value: "AstroSat UVIT · ALMA · HST" }
  ],

  // 8) RESEARCH INTERESTS — duplicate an item to add another research card.
  research: [
    { number: "01", title: "Star formation", description: "Investigating how stars form in molecular clouds and how star formation activity varies across environments.", tag: "STAR FORMATION" },
    { number: "02", title: "Milky Way molecular clouds", description: "Studying molecular-gas properties, cloud-scale star formation, and gas scaling relations in our Galaxy.", tag: "INTERSTELLAR MEDIUM" },
    { number: "03", title: "Resolved nearby galaxies", description: "Connecting young stellar populations with molecular gas in spatially resolved star-forming regions.", tag: "GALAXY EVOLUTION" },
    { number: "04", title: "Multi-wavelength studies", description: "Combining ultraviolet, optical, and millimetre observations to investigate star-forming environments.", tag: "OBSERVATIONAL ASTROPHYSICS" }
  ],

  // 9) PUBLICATIONS — replace the example below with your real citation details.
  // For each paper, DOI and PDF can be left empty if not available.
  publications: [],

  // 10) PROJECTS — edit titles and descriptions to describe your current work.
  projects: [
    { title: "Milky Way molecular clouds", description: "Cloud-scale star formation and molecular-gas scaling relations in the Milky Way.", label: "MILKY WAY" },
    { title: "Resolved star formation in nearby galaxies", description: "Multi-wavelength study of young stellar populations and molecular gas in nearby galaxies.", label: "NEARBY GALAXIES" },
    { title: "Star-forming regions and galaxy evolution", description: "Investigating the connection between stellar populations, gas properties, and star-formation activity.", label: "GALAXY EVOLUTION" }
  ],

  // 11) PHOTOGRAPHY GALLERY
  // Upload images to assets/gallery/ and add one object per photograph below.
  // Example:
  // { image: "assets/gallery/conference.jpg", title: "Conference presentation", category: "Conferences", date: "2026", caption: "Presenting research at ..." }
  // Categories are created automatically from the entries you add.
  gallery: [],

  // 12) CV — upload a PDF to the repository and enter its path below.
  cvText: "For a summary of my academic background, research experience, and selected activities, please view my CV.",
  cvFile: "", // Example: "assets/Alphesunny_Sarkar_CV.pdf"

  // 13) DISPLAY OPTIONS
  layout: {
    heroAlignment: "left", // "left" or "center"
    showAbout: true,
    showResearch: true,
    showPublications: true,
    showProjects: true,
    showGallery: true,
    showCV: true,
    showContact: true,
    showThemeToggle: true
  }
};
