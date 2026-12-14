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
          text: "Young Stellar Objects (YSOs) are stars in the early stages of formation and evolution. During the protostellar phase, the central object is still surrounded by material from its natal cloud. Gas can flow through an infalling envelope and a rotating disc, while outflows remove mass and angular momentum. As the envelope is depleted and the disc evolves, the observed infrared emission changes."
        },
        {
          type: "figurePair",
          figures: [
            {
              src: "assets/research/star-formation-page/protostar-structure.webp",
              alt: "Embedded protostar with infalling outer envelope, pseudo-disc and rotating inner disc",
              title: "Structure of an embedded protostar",
              text: "A protostar is surrounded by an infalling envelope and a rotating disc. The central object gains mass as material moves inward.",
              caption: "Figure credit: MTA CSFK."
            },
            {
              src: "assets/research/star-formation-page/yso-classification.webp",
              alt: "YSO evolutionary classification showing Class 0, I, II and III SED shapes alongside schematic circumstellar structures",
              title: "Evolutionary classes and SEDs",
              text: "The figure combines representative infrared spectral-energy-distribution shapes with schematic changes in the circumstellar environment. The written physical-property column from the original slide has been excluded.",
              caption: "Figure credit: A. Maeder."
            }
          ]
        },
        {
          type: "paragraph",
          text: "A widely used observational scheme groups YSOs by the slope of their infrared spectral energy distribution (SED). The spectral index is commonly written as α = d log(λFλ) / d log(λ). The SED classes broadly trace the changing contribution of an infalling envelope and circumstellar disc, although extinction, inclination and wavelength coverage can affect the measured slope."
        },
        {
          type: "propertyTable",
          title: "Infrared SED classification",
          columns: ["Class", "Typical spectral index", "Physical interpretation"],
          rows: [
            ["Class 0", "Earliest embedded stage", "Deeply embedded protostar; envelope-dominated emission."],
            ["Class I", "α ≥ +0.3", "Protostar with a substantial infalling envelope."],
            ["Flat spectrum", "−0.3 ≤ α < +0.3", "Intermediate SED between the envelope-dominated and disc-dominated stages."],
            ["Class II", "−1.6 ≤ α < −0.3", "Pre-main-sequence star with a prominent circumstellar disc."],
            ["Class III", "α < −1.6", "Weak infrared excess; the disc is greatly depleted or dispersed."]
          ],
          note: "Class 0 is an earlier protostellar stage identified through its embedded nature and submillimetre properties; it is not assigned using the same infrared-slope boundary as Classes I–III. Flat-spectrum sources are commonly included as an intermediate category."
        },
        {
          type: "callout",
          title: "An observational classification",
          text: "YSO classes are empirical categories based on the shape of the observed SED. They are related to evolutionary stages, but they are not exact age measurements for individual objects."
        },
        {
          type: "reference",
          text: "The infrared SED classification builds on Lada (1987) and the scheme refined by Greene et al. (1994).",
          label: "Example overview of the class definitions",
          url: "https://iopscience.iop.org/article/10.3847/1538-4357/abee73"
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
