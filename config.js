/*
  YOUR WEBSITE CONTROL PANEL
  --------------------------
  Edit this file on GitHub whenever you want to change your website content,
  links, colours, fonts, images, or layout. Keep the quotation marks and commas.
*/

window.SITE_CONFIG = {
  // 1) PERSONAL DETAILS
  name: "Alphesunny Sarkar",
  shortName: "A. Sarkar",
  role: "PhD Researcher in Astrophysics",
  eyebrow: "ASTROPHYSICS · RESEARCH",
  intro: "I study star formation across cosmic environments, connecting molecular clouds in the Milky Way with resolved star-forming regions in nearby galaxies.",
  about: "Write a longer introduction here. You can describe your academic background, research questions, observing programmes, methods, and what motivates your work.",
  email: "your.email@example.com",
  contactText: "For research discussions, collaborations, or academic enquiries, feel free to get in touch.",
  footer: "© 2026 Your Name. All rights reserved.",

  // 2) IMAGES
  // Upload your own image to the assets folder in GitHub and change the path below.
  // Example: "assets/profile.jpg". You can replace that file whenever you like.
  profileImage: "assets/profile.jpg",
  // Optional background image. Upload one to assets and enter its path, e.g. "assets/nebula.jpg".
  // Leave as an empty string to use the built-in CSS starfield and nebula gradients.
  backgroundImage: "assets/nebula.png",
  // Set to 0.35–0.85 to make a background image darker or lighter.
  backgroundOverlay: 0.48,

  // 3) COLOURS — change these hex values to restyle the whole website.
  theme: {
    accent: "#b56cff",
    accent2: "#ff65b7",
    accent3: "#72c9ff",
    background: "#090817",
    surface: "rgba(20, 18, 40, 0.78)",
    text: "#f6f2ff",
    muted: "#b9b2ca",
    border: "rgba(210, 190, 255, 0.18)",
    headingFont: "Georgia, 'Times New Roman', serif",
    bodyFont: "Inter, 'Segoe UI', Arial, sans-serif",
    contentWidth: "1120px",
    profileSize: "250px",
    cardRadius: "20px"
  },

  // 4) NAVIGATION
  navigation: [
    { label: "Home", target: "home" },
    { label: "About", target: "about" },
    { label: "Research", target: "research" },
    { label: "Publications", target: "publications" },
    { label: "Projects", target: "projects" },
    { label: "CV", target: "cv" },
    { label: "Contact", target: "contact" }
  ],

  // 5) BUTTONS ON THE HOMEPAGE
  heroButtons: [
    { label: "My Research", target: "research", style: "primary" },
    { label: "Publications", target: "publications", style: "outline" }
  ],

  // 6) SOCIAL / ACADEMIC LINKS — remove a line or leave url empty to hide it.
  socialLinks: [
    { label: "Google Scholar", url: "", icon: "✦" },
    { label: "ORCID", url: "", icon: "◎" },
    { label: "GitHub", url: "https://github.com/alphesunny", icon: "⌘" },
    { label: "Email", url: "mailto:your.email@example.com", icon: "✉" }
  ],

  // 7) ABOUT-SECTION FACTS
  aboutFacts: [
    { label: "Research area", value: "Star formation and galaxy evolution" },
    { label: "Methods", value: "Multi-wavelength observations and data analysis" },
    { label: "Facilities", value: "AstroSat UVIT · ALMA · HST" }
  ],

  // 8) RESEARCH INTERESTS — duplicate an item to add more cards.
  research: [
    { number: "01", title: "Star formation", description: "How stars form in molecular clouds, and how star formation efficiency varies across environments.", tag: "STAR FORMATION" },
    { number: "02", title: "Molecular clouds", description: "The structure, physical properties, and scaling relations of molecular gas in galaxies.", tag: "INTERSTELLAR MEDIUM" },
    { number: "03", title: "Nearby galaxies", description: "Connecting young stellar populations and molecular gas at resolved, cloud and region scales.", tag: "GALAXY EVOLUTION" }
  ],

  // 9) PUBLICATIONS — replace the sample entry with your real citation and links.
  publications: [
    { year: "YEAR", title: "Add your publication title here", authors: "Author list", journal: "Journal name", description: "Add a one- or two-sentence summary of the paper.", doi: "", pdf: "" }
  ],

  // 10) PROJECTS
  projects: [
    { title: "Milky Way molecular clouds", description: "Add a short description of your cloud-scale star-formation project.", label: "MILKY WAY" },
    { title: "Resolved star formation in nearby galaxies", description: "Add a short description of your UV, optical, and molecular-gas studies.", label: "NEARBY GALAXIES" }
  ],

  // 11) CV SECTION — upload your CV PDF to the repository and update the path.
  cvText: "For a summary of my academic background, research experience, and selected activities, view my CV.",
  cvFile: "", // Example: "assets/YourName_CV.pdf"

  // 12) DISPLAY OPTIONS
  layout: {
    heroAlignment: "left", // "left" or "center"
    showAbout: true,
    showResearch: true,
    showPublications: true,
    showProjects: true,
    showCV: true,
    showContact: true,
    showThemeToggle: true
  }
};
