/*
  MILKY WAY MOLECULAR CLOUDS — DETAIL PAGE
  ----------------------------------------
  This file controls only the Milky Way Molecular Clouds research page.
  Edit the text, section order, tables and figure paths below as needed.

  It uses the modular research-detail.js renderer from the Star Formation
  page update. Supported content items include: paragraph, image, list,
  callout, split, propertyTable, figurePair, reference and link.

  Figures from the paper can be added later by inserting an item such as:
  {
    type: "image",
    src: "assets/research/milky-way-clouds/your-figure.webp",
    align: "full",
    alt: "Description of the figure",
    caption: "Figure caption"
  }
*/
window.RESEARCH_PAGE_DATA = {
  eyebrow: "GALACTIC MOLECULAR CLOUDS",
  title: "Milky Way Molecular Clouds",
  subtitle: "CLOUD-SCALE STAR FORMATION · GAS SCALING RELATIONS",
  intro: "This study investigates the physical properties and star formation activity of molecular clouds in the Milky Way. By combining FUGIN molecular-line observations with infrared-selected young stellar objects, we examine how cloud properties are connected to star formation and how these relations behave on individual-cloud scales.",
  heroImage: "assets/research/milky-way-molecular-clouds.webp",
  heroImageAlt: "A wide view of the Milky Way's star-rich plane and interstellar dust lanes",
  heroImageCaption: "Illustrative Milky Way artwork.",

  blocks: [
    {
      id: "overview",
      title: "Overview",
      navLabel: "Overview",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "paragraph",
          text: "Molecular clouds are the principal reservoirs of cold molecular gas in the Milky Way and the sites where stars form. This work studies a sample of 46 molecular cloud regions associated with H II regions, connecting their gas properties with the young stellar populations identified within them."
        },
        {
          type: "paragraph",
          text: "The central aim is to investigate how star formation activity relates to the amount and surface density of molecular gas, and how the efficiency of star formation varies with cloud properties. Studying individual clouds provides a way to examine gas–star formation relations below the scale of whole galaxies."
        },
        {
          type: "callout",
          title: "Scientific focus",
          text: "How do molecular-cloud properties regulate the amount of star formation taking place within individual Galactic clouds?"
        }
      ]
    },

    {
      id: "data-sample",
      title: "Data and Sample",
      navLabel: "Data & Sample",
      headingOutsideCard: true,
      textSize: "16.5px",
      content: [
        {
          type: "paragraph",
          text: "The molecular gas analysis uses the FOREST Unbiased Galactic-plane Imaging survey with the Nobeyama 45 m telescope (FUGIN). The survey provides complementary views of the molecular material through the ¹²CO, ¹³CO and C¹⁸O rotational transitions."
        },
        {
          type: "propertyTable",
          title: "FUGIN observations and cloud sample",
          columns: ["Parameter", "Value"],
          rows: [
            ["Molecular-line data", "¹²CO, ¹³CO and C¹⁸O"],
            ["Galactic longitude coverage", "10° < l < 50°"],
            ["Angular resolution", "20 arcsec"],
            ["Velocity resolution", "1.3 km s⁻¹"],
            ["Number of cloud regions", "46"],
            ["Cloud distances", "1.1–14.4 kpc"],
            ["Galactocentric radii", "3.1–10.7 kpc"]
          ],
          note: "The sample consists of molecular cloud regions associated with H II region positions. Distances and Galactocentric radii refer to the updated sample used in the analysis."
        },
        {
          type: "callout",
          title: "Why multiple CO transitions?",
          text: "The different isotopologues provide complementary information about the molecular gas. ¹²CO traces the more extended and optically thick emission, while ¹³CO and C¹⁸O help characterise the denser molecular material and estimate cloud properties."
        }
      ]
    },

    {
      id: "methodology",
      title: "Methodology",
      navLabel: "Methodology",
      headingOutsideCard: true,
      textSize: "16.5px",
      content: [
        {
          type: "paragraph",
          text: "The analysis proceeds from the identification of molecular cloud emission to the estimation of gas and stellar properties, followed by a comparison of the resulting quantities across the cloud sample."
        },
        {
          type: "split",
          ratio: "1fr 1fr",
          left: [
            {
              type: "callout",
              title: "Cloud selection and boundaries",
              text: "H II region positions are adopted as cloud centres. A Gaussian is fitted to the ¹³CO spectrum in a 20′ × 20′ region, and the velocity interval within ±3σ is used to construct the moment-0 map. The cloud boundary is defined using a 3σ contour above the background level."
            },
            {
              type: "callout",
              title: "Molecular gas properties",
              text: "The excitation temperature is estimated from the ¹²CO peak brightness temperature. The ¹³CO data are then used to derive LTE column densities and molecular cloud masses, using the adopted conversion prescription in the study."
            }
          ],
          right: [
            {
              type: "callout",
              title: "Young stellar population",
              text: "YSO candidates are selected using Spitzer GLIMPSE/IRAC, MIPS 24 μm and 2MASS JHK data, following the selection criteria of Gutermuth et al. (2009). A Kroupa initial mass function is used to estimate the stellar population properties."
            },
            {
              type: "callout",
              title: "Star formation metrics",
              text: "The total stellar mass is used to estimate the star formation rate over an adopted timescale of 3 Myr. Cloud-scale star formation efficiency is calculated as the ratio of YSO mass to the sum of YSO and cloud masses."
            }
          ]
        },
        {
          type: "callout",
          title: "From measurements to scaling relations",
          text: "For each cloud, the derived gas and stellar quantities are combined to investigate relations between star formation rate, gas surface density, cloud mass and star formation efficiency."
        }
      ]
    },

    {
      id: "results",
      title: "Results and Scaling Relations",
      navLabel: "Results",
      headingOutsideCard: true,
      textSize: "16.5px",
      content: [
        {
          type: "paragraph",
          text: "The cloud sample exhibits systematic relations between molecular gas and star formation. The fitted trends describe how star formation rate changes with cloud mass and gas surface density, and how the fraction of cloud material converted into stars varies across the sample."
        },
        {
          type: "propertyTable",
          title: "Principal fitted relations",
          columns: ["Relation", "Fitted slope", "Interpretation"],
          rows: [
            ["ΣSFR – Σgas (Kennicutt–Schmidt relation)", "0.79 ± 0.10", "Sub-linear gas–star formation relation"],
            ["SFR – Mcloud", "1.02 ± 0.07", "Nearly linear scaling with cloud mass"],
            ["SFE – Mcloud", "−0.13 ± 0.06", "A mild decrease in SFE with cloud mass"],
            ["ΣSFR – Σgas/tff", "0.57 ± 0.13", "Sub-linear volumetric star formation relation"]
          ],
          note: "Slopes are included as an editable first draft based on the reported fits. Insert the corresponding paper figures and confirm the final fit labels before publication."
        },
        {
          type: "split",
          ratio: "1fr 1fr",
          left: [
            {
              type: "callout",
              title: "Star formation efficiency",
              text: "The cloud-scale SFE spans approximately 0.03–0.33, with a median value of about 0.09. The fitted SFE–cloud-mass trend indicates a weak decline in efficiency toward higher cloud masses."
            }
          ],
          right: [
            {
              type: "callout",
              title: "Volumetric star formation",
              text: "The volumetric comparison relates the star formation rate surface density to the gas surface density divided by the free-fall time. The reported fit gives a slope of 0.57 ± 0.13 and an efficiency per free-fall time of approximately 0.013."
            }
          ]
        },
        {
          type: "paragraph",
          text: "The paper's plots can be added to this section as full-width figures or paired panels. The section is intentionally kept text-led for now so the final observational plots can replace the placeholders without changing the page structure."
        }
      ]
    },

    {
      id: "summary",
      title: "Summary",
      navLabel: "Summary",
      headingOutsideCard: true,
      textSize: "17px",
      content: [
        {
          type: "paragraph",
          text: "This study connects the molecular gas content of individual Milky Way clouds with their young stellar populations. The cloud sample follows clear gas–star formation scaling relations: the SFR increases nearly linearly with cloud mass, the Kennicutt–Schmidt relation is sub-linear, and the star formation efficiency shows a mild decline with increasing cloud mass."
        },
        {
          type: "paragraph",
          text: "Together, these results provide a cloud-scale view of how molecular gas is linked to ongoing star formation in the Milky Way, offering a Galactic reference point for comparisons with star-forming regions in external galaxies."
        },
        {
          type: "callout",
          title: "A cloud-scale perspective",
          text: "Individual molecular clouds provide a bridge between the structure of the interstellar medium and the young stellar populations formed within it."
        }
      ]
    }
  ]
};
