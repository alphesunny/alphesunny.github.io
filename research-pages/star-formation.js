/*
  STAR FORMATION DETAIL PAGE
  --------------------------
  Edit this file to change ONLY the Star Formation page.
  Text supports multiple paragraphs. Add images as content items in any order:
    { type: "image", src: "assets/research/your-figure.png", align: "left", alt: "...", caption: "..." }
  align options: left, right, center, full.
  Put an image between paragraph items to position it between those paragraphs.
  Supported content types: paragraph, image, list, callout, link.
*/
window.RESEARCH_PAGE_DATA = {
  eyebrow: "RESEARCH INTEREST",
  title: "Star Formation",
  subtitle: "MOLECULAR CLOUDS · GRAVITATIONAL COLLAPSE · STELLAR EVOLUTION",
  intro: "The birth of stars begins with the gravitational collapse and fragmentation of dense molecular clouds. These processes transform interstellar gas into protostars and eventually into fully formed stars.",
  heroImage: "assets/research/star-formation.webp",
  heroImageAlt: "Illustrative star-forming nebula",
  blocks: [
    {
      id: "overview", title: "Overview",
      content: [
        { type: "paragraph", text: "Add an overview of the scientific background and questions addressed in this research area." },
        { type: "image", src: "", align: "right", alt: "", caption: "" },
        { type: "paragraph", text: "Add a second paragraph here. You can place an image between paragraphs by adding an image item at the desired position in this list." }
      ]
    },
    {
      id: "data-methodology", title: "Data & Methodology",
      content: [
        { type: "paragraph", text: "Describe the datasets, observations, measurements, and analysis methods used in this work." },
        { type: "image", src: "", align: "left", alt: "", caption: "" },
        { type: "paragraph", text: "Add further methodological details here, including any figures or diagrams that help explain the analysis." }
      ]
    },
    {
      id: "results", title: "Figures & Results",
      content: [
        { type: "paragraph", text: "Summarise your main findings here. Add plots, maps, tables, or other figures as image items in the content list." }
      ]
    },
    {
      id: "related-work", title: "Related Work",
      content: [
        { type: "paragraph", text: "Add relevant publications, preprints, presentations, or links related to this research topic." }
      ]
    }
  ]
};
