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
          text: "Star formation begins in cold, dense regions of molecular clouds. When gravity overcomes the support provided by thermal pressure, turbulence and magnetic fields, the gas fragments into clumps and then denser cores. As a core collapses, its central density and temperature rise, forming a protostar at its centre. Material from the surrounding envelope moves inward through a rotating accretion disc and continues to accrete onto the protostar, increasing its mass. As the central temperature rises, hydrogen fusion eventually becomes sustained and the star settles onto the main sequence."
        },
        {
          type: "list",
          items: [
            "Molecular cloud: a cold reservoir of molecular gas and dust.",
            "Clump and dense core: hierarchical substructures in which the gas becomes progressively denser.",
            "Protostar: a forming star that gains mass through accretion from its surroundings.",
            "Main-sequence star: a star that has begun sustained hydrogen fusion in its core."
          ]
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
          text: "Molecular clouds are cold, structured reservoirs of interstellar gas and dust. Star formation does not occur uniformly throughout a cloud: the material is arranged hierarchically, with denser clumps embedded in clouds and compact cores within clumps. These increasingly concentrated regions provide the sites where gravitational collapse can lead to individual stars or groups of stars."
        },
        {
          type: "split",
          ratio: "0.9fr 1.1fr",
          left: [
            {
              type: "image",
              src: "assets/research/star-formation-page/cloud-clump-core.webp",
              align: "full",
              alt: "Schematic of a molecular cloud containing clumps, with smaller dense cores inside each clump",
              caption: "Schematic hierarchy of a molecular cloud, clumps and dense cores. The size labels are indicative. Source note: user-supplied schematic; the original creator or publication credit was not shown on the slide."
            }
          ],
          right: [
            {
              type: "paragraph",
              text: "The physical conditions change across this hierarchy. Molecular clouds are cold, typically around 10–30 K, while denser clumps and cores contain progressively higher gas densities. Dense cores are often colder still, and are the compact structures most directly associated with the formation of individual stars or multiple systems."
            },
            {
              type: "propertyTable",
              title: "Representative physical properties",
              columns: ["Structure", "Temperature", "Typical H₂ density", "Indicative scale"],
              rows: [
                ["Molecular cloud", "10–30 K", "10²–10⁴ cm⁻³", "Few to tens of pc"],
                ["Clump", "10–30 K", "10³–10⁵ cm⁻³", "~0.1–2 pc"],
                ["Dense core", "~7–15 K", ">10⁵ cm⁻³", "≲0.1 pc"]
              ],
              note: "These are representative ranges, not universal boundaries. Values vary with environment, cloud definition and observational method."
            }
          ]
        },
        {
          type: "callout",
          title: "How are the structures traced?",
          text: "Different tracers probe different density regimes. ¹³CO emission and dust extinction are commonly used to study molecular-cloud material; C¹⁸O and submillimetre dust emission help identify denser clumps; NH₃ emission and dust-continuum observations are useful for compact, dense cores. The choice of tracer affects which structures are detected."
        },
        {
          type: "reference",
          text: "Representative cloud, clump and core properties are summarised in Mac Low & Klessen (2004), Reviews of Modern Physics, 76, 125.",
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
