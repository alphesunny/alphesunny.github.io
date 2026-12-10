/*
  MILKY WAY MOLECULAR CLOUDS DETAIL PAGE
  -------------------------------------
  Edit this file to change ONLY the Milky Way Molecular Clouds page.
  Text supports multiple paragraphs. Add images as content items in any order:
    { type: "image", src: "assets/research/your-figure.png", align: "left", alt: "...", caption: "..." }
  align options: left, right, center, full.
  Put an image between paragraph items to position it between those paragraphs.
  Supported content types: paragraph, image, list, callout, link.
*/
window.RESEARCH_PAGE_DATA = {
  eyebrow: "RESEARCH INTEREST",
  title: "Milky Way Molecular Clouds",
  subtitle: "GALACTIC MOLECULAR CLOUDS · CLOUD-SCALE STAR FORMATION · GAS SCALING RELATIONS",
  intro: "This page is a space for a detailed overview of your Milky Way molecular-cloud research. Replace this introduction with the specific scientific context you would like to share.",
  heroImage: "assets/research/milky-way-molecular-clouds.webp",
  heroImageAlt: "Illustrative spiral galaxy representing the Milky Way",
  blocks: [
    {
      id: "overview", title: "Overview",
      content: [
        { type: "paragraph", text: "Introduce the Galactic molecular-cloud sample, the scientific motivation, and the questions addressed in this study." },
        { type: "image", src: "", align: "right", alt: "", caption: "" },
        { type: "paragraph", text: "Add additional context here. Images can be placed before, between, or after the text paragraphs." }
      ]
    },
    {
      id: "data-methodology", title: "Data & Methodology",
      content: [
        { type: "paragraph", text: "Describe the surveys, molecular-line data, cloud identification, physical-property estimates, and analysis methods used." },
        { type: "image", src: "", align: "left", alt: "", caption: "" },
        { type: "paragraph", text: "Add any further details, including equations, observational maps, or workflow figures." }
      ]
    },
    {
      id: "results", title: "Figures & Results",
      content: [
        { type: "paragraph", text: "Add the key results and supporting figures from your Milky Way study here." }
      ]
    },
    {
      id: "related-work", title: "Related Work",
      content: [
        { type: "paragraph", text: "Add related publications, preprints, presentations, and useful references here." }
      ]
    }
  ]
};
