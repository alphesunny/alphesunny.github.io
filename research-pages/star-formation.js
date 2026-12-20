/*
  STAR FORMATION DETAIL PAGE
  --------------------------
  This file controls the Star Formation page only.
  Edit headings, descriptions, figure paths, alignments and captions here.
  The horizontal section navigation is generated from each block's navLabel.
*/
window.RESEARCH_PAGE_DATA = {
  eyebrow: "STELLAR BIRTH IN GALAXIES",
  title: "Star Formation",
  subtitle: "MOLECULAR CLOUDS · GRAVITATIONAL COLLAPSE · YSOs · STAR FORMATION EFFICIENCY",
  intro: "Stars are born within galaxies through the gravitational collapse of cold and dense molecular clouds. From the formation of protostars to the ignition of nuclear fusion, this process transforms interstellar gas into new generations of stars.",
  heroImage: "assets/research/star-formation-page/star-formation-hero.webp",
  heroImageAlt: "Illustrative stellar nursery with glowing gas, dust pillars and young stars",
  heroImageCaption: "Illustrative artwork created for this research page; it is not a telescope observation.",

  blocks: [
    {
      id: "overview",
      title: "From Molecular Clouds to Main-Sequence Stars",
      navLabel: "Overview",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "image",
          src: "assets/research/star-formation-page/star-formation-sequence.webp",
          align: "full",
          width: 2282,
          height: 356,
          alt: "Star-formation sequence: molecular cloud, clump, dense core, protostar and main-sequence star"
        },
        {
          type: "paragraph",
          text: "The formation of stars begins in cold and dense regions of space called molecular clouds. Gravity pulls the gas and dust together to form dense clumps. These clumps fragment into smaller and denser cores when internal pressure can no longer counteract gravity. As a core collapses its density and temperature increase, eventually forming a protostar at its centre. The surrounding gas and dust spiral into a rotating disc where material continues to feed the protostar. As it accretes more material its temperature rises until hydrogen fusion begins in its core, marking its transition from a protostar to a main-sequence star."
        }
      ]
    },

    {
      id: "clouds-cores",
      title: "Molecular Clouds, Clumps and Cores",
      navLabel: "Clouds & Cores",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "paragraph",
          text: "Molecular clouds are cold reservoirs of gas and dust, but their material is not distributed uniformly. They contain a hierarchy of structures: relatively extended clouds host denser clumps, and clumps contain compact dense cores. Filaments, turbulence and gravity all help shape this structure, so star-forming material becomes increasingly concentrated toward the smallest scales."
        },
        {
          type: "cloudHierarchy",
          image: "assets/research/star-formation-page/cloud-clump-core.webp",
          imageAlt: "Three connected zoom panels: a large blue-violet molecular cloud, an orange star-forming clump, and a compact glowing dense core, with dashed zoom guides and size labels",
          imageCaption: "Conceptual digital artwork showing a hierarchical zoom from a molecular cloud to a clump and dense core; it is not an astronomical observation. The size ranges are indicative.",
          levels: [
            {
              title: "Molecular cloud",
              scale: "Few to tens of pc",
              temperature: "10–30 K",
              density: "10²–10⁴ cm⁻³",
              description: "The large, cold reservoir of molecular gas and dust. Clouds are often filamentary and turbulent, and only some parts become sufficiently concentrated to form stars."
            },
            {
              title: "Clump",
              scale: "~0.1–2 pc",
              temperature: "~10–30 K",
              density: "10³–10⁵ cm⁻³",
              description: "A denser subregion within a cloud. A clump can contain several cores and may form a group or cluster of stars rather than a single object."
            },
            {
              title: "Dense core",
              scale: "≲0.1 pc",
              temperature: "~7–15 K",
              density: ">10⁵ cm⁻³",
              description: "A compact, cold concentration of gas. Some cores are still starless (prestellar), while others already contain an embedded protostar. Gravitationally unstable cores can collapse further."
            }
          ],
          rangeNote: "These are representative values, not strict boundaries. Physical conditions overlap and vary with environment, geometry and the tracer used.",
          tracerTitle: "How do we trace clouds, clumps and cores?",
          tracerIntro: "No single tracer reveals every part of a cloud. Their different optical depths and excitation conditions allow us to follow the gas from extended envelopes to dense, cold cores.",
          tracers: [
            { label: "¹²CO", text: "Bright and widespread, it maps the bulk molecular-cloud structure and its extended gas. It is often optically thick." },
            { label: "¹³CO", text: "Usually less optically thick than ¹²CO, it probes larger gas columns and reveals more of the cloud's internal structure." },
            { label: "C¹⁸O", text: "A weaker isotopologue that often highlights higher-column-density material in dense clumps and core-forming regions." },
            { label: "NH₃", text: "Traces dense, cold gas. Ratios between its inversion transitions can be used to estimate the gas kinetic temperature." },
            { label: "Dust continuum", text: "Thermal emission from dust at submillimetre wavelengths traces the column of material and helps identify dense clumps and cores." }
          ],
          bridgeTitle: "From dense cores to young stellar objects",
          bridgeText: "When a dense core becomes gravitationally unstable, its self-gravity can drive it to collapse. A central protostar then grows by drawing material from an infalling envelope and a rotating disc, while outflows may carry some material away. As the envelope is dispersed and the disc evolves, the young source changes its observable properties. The next section follows these early stages through the structure and infrared classification of young stellar objects (YSOs)."
        },
        {
          type: "reference",
          text: "For a review of the structure and physical processes in molecular clouds, see Mac Low & Klessen (2004), Reviews of Modern Physics, 76, 125.",
          label: "Read the review",
          url: "https://doi.org/10.1103/RevModPhys.76.125"
        }
      ]
    },

    {
      id: "ysos",
      title: "Young Stellar Objects (YSOs) and Their Classification",
      navLabel: "YSOs",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "paragraph",
          text: "Young Stellar Objects (YSOs) are stars in the early stages of formation. A YSO consists of a central protostar surrounded by a circumstellar disc of gas and dust, together with an extended envelope — a roughly spherical region of gas and dust that surrounds both the protostar and the disc. Bipolar cavities are also formed by outflows associated with the accretion process, which sweep material away along the protostar’s rotation axis."
        },
        {
          type: "figurePair",
          variant: "heading-above",
          figures: [
            {
              src: "assets/research/star-formation-page/protostar-structure.webp",
              alt: "Illustrated protostellar system showing a central protostar, circumstellar disc, surrounding envelope and bipolar outflow cavities",
              title: "Structure of a protostellar system",
              fit: "contain",
              surface: "dark",
              caption: "Schematic view of a protostellar system showing the protostar, circumstellar disc, envelope and bipolar cavities (outflows)."
            },
            {
              src: "assets/research/star-formation-page/yso-classification.webp",
              alt: "YSO evolutionary-stage schematic showing Class 0, I, II and III spectral energy distributions and circumstellar structures",
              title: "YSO evolutionary-stage schematic",
              fit: "contain",
              surface: "light",
              caption: "Schematic view of the YSO evolutionary stages (Class 0–III), with typical spectral energy distributions (left) and corresponding structures (right). Credit: Adapted from A. Maeder."
            }
          ]
        },
        {
          type: "ysoClassification",
          title: "Classification of YSOs",
          text: "A protostar is surrounded by a circumstellar disc and an envelope. The material in the disc is cooler than the protostar and therefore emits more strongly at longer wavelengths, producing an infrared (IR) excess. As material in the disc and envelope is gradually depleted, this excess decreases. The changing infrared emission is used to classify YSOs into different evolutionary classes. The infrared excess is particularly prominent over the wavelength range of approximately 2–20 μm."
        },
        {
          type: "ysoClassGrid",
          title: "YSO Classes",
          classes: [
            {
              label: "Class 0",
              src: "assets/research/star-formation-page/yso-class-0.webp",
              alt: "Deeply embedded protostar surrounded by a dense glowing envelope",
              text: "The earliest, deeply embedded stage, with a massive infalling envelope and a strong infrared excess."
            },
            {
              label: "Class I",
              src: "assets/research/star-formation-page/yso-class-1.webp",
              alt: "Accreting protostar with a circumstellar disc and bipolar outflow",
              text: "An accreting protostar with both a disc and a substantial residual envelope; infrared excess remains prominent."
            },
            {
              label: "Class II",
              src: "assets/research/star-formation-page/yso-class-2.webp",
              alt: "Young star surrounded by a prominent luminous circumstellar disc",
              text: "A more evolved young star with a prominent circumstellar disc (T Tauri-like) and a reduced envelope; moderate infrared excess."
            },
            {
              label: "Class III",
              src: "assets/research/star-formation-page/yso-class-3.webp",
              alt: "Young star with little or no remaining circumstellar disc",
              text: "A later stage with little or no envelope and a weak or absent disc; minimal infrared excess."
            }
          ]
        }
      ]
    },

    {
      id: "sfr-sfe",
      title: "Star Formation Rate and Star Formation Efficiency",
      navLabel: "SFR & SFE",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "paragraph",
          text: "Star Formation Rate (SFR) and Star Formation Efficiency (SFE) describe different aspects of star formation. SFR measures how quickly gas is converted into stellar mass, whereas SFE measures what fraction of a gas reservoir has been converted into stars. One describes a rate over time; the other describes a fraction of the available material."
        },
        {
          type: "figurePair",
          figures: [
            {
              src: "assets/research/star-formation-page/sfr-stopwatch.webp",
              alt: "Stopwatch cartoon with stars, representing the time-dependent rate of star formation",
              title: "Star Formation Rate (SFR)",
              text: "The amount of stellar mass formed per unit time. It is commonly expressed in solar masses per year.",
              formula: "SFR = ΔM★ / Δt",
              caption: "Source note: user-supplied cartoon; the original creator or publication credit was not shown in the source image."
            },
            {
              src: "assets/research/star-formation-page/sfe-gas-reservoir.webp",
              alt: "Gas-reservoir cartoon with stars, representing conversion of gas into stellar mass",
              title: "Star Formation Efficiency (SFE)",
              text: "The fraction of the combined stellar and gas mass that is in stars, using the cloud-scale definition adopted in this work.",
              formula: "SFE = M★ / (M★ + Mgas)",
              caption: "Source note: user-supplied cartoon; the original creator or publication credit was not shown in the source image."
            }
          ]
        },
        {
          type: "paragraph",
          text: "Together, SFR and SFE distinguish how rapidly a region is forming stars from how much of its available gas has already been converted into stellar mass. Their values depend on the spatial scale, the adopted timescale and the methods used to estimate the stellar and gas masses."
        }
      ]
    },

    {
      id: "summary",
      title: "From Gas to Stellar Populations",
      navLabel: "Summary",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "paragraph",
          text: "Star formation connects the cold, structured interstellar medium to the stellar populations that build galaxies. Molecular clouds provide the gas reservoir; their clumps and dense cores identify where collapse can proceed; protostars and YSOs trace the early stages of stellar growth; and SFR and SFE quantify the pace and efficiency of the conversion from gas into stars."
        },
        {
          type: "paragraph",
          text: "Taken together, the cloud hierarchy, the observed distribution of young stellar objects and the resulting stellar mass provide complementary views of how galaxies form and renew their stellar populations over time."
        },
        {
          type: "callout",
          title: "A connected picture",
          text: "From molecular gas to main-sequence stars, star formation is a hierarchical process linking the small-scale physics of clouds and cores to the growth of stellar populations across galaxies."
        }
      ]
    }
  ]
};
