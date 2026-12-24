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
          text: "The analysis combines molecular-line CO surveys with infrared observations used to identify and characterise young stellar objects. FUGIN data from the Nobeyama 45-m telescope provide ¹²CO, ¹³CO and C¹⁸O maps, while ThrUMMS observations from the Mopra 22-m telescope extend the molecular-line coverage across the inner Galactic plane. Infrared survey data provide complementary information on the young stellar population."
        },
        {
          type: "observingFacilities",
          infraredTitle: "Infrared surveys",
          infraredSubtitle: "Multi-wavelength data used to identify and characterise young stellar populations",
          infrared: [
            {
              name: "Spitzer",
              dataset: "GLIMPSE / MIPSGAL",
              src: "assets/research/milky-way-molecular-clouds/spitzer.webp",
              alt: "Illustrative Spitzer space telescope artwork"
            },
            {
              name: "WISE",
              dataset: "All-sky infrared survey",
              src: "assets/research/milky-way-molecular-clouds/wise.webp",
              alt: "Illustrative WISE space telescope artwork"
            },
            {
              name: "2MASS",
              dataset: "J, H, Ks near-infrared bands",
              src: "assets/research/milky-way-molecular-clouds/2mass.webp",
              alt: "Illustrative 2MASS observatory artwork"
            },
            {
              name: "Herschel",
              dataset: "Hi-GAL",
              src: "assets/research/milky-way-molecular-clouds/herschel.webp",
              alt: "Illustrative Herschel space observatory artwork"
            },
            {
              name: "AKARI",
              dataset: "IRC / infrared all-sky survey",
              src: "assets/research/milky-way-molecular-clouds/akari.webp",
              alt: "Illustrative AKARI space telescope artwork"
            }
          ],
          coTitle: "Molecular-line CO surveys",
          coSubtitle: "Mapping the molecular gas and cloud structure",
          coSurveys: [
            {
              name: "FUGIN · Nobeyama 45-m",
              dataset: "¹²CO, ¹³CO and C¹⁸O",
              note: "FOREST Unbiased Galactic-plane Imaging survey",
              src: "assets/research/milky-way-molecular-clouds/fugin-nobeyama-45m.webp",
              alt: "Illustrative Nobeyama 45-m radio telescope artwork"
            },
            {
              name: "ThrUMMS · Mopra 22-m",
              dataset: "Three-mm molecular-line survey",
              note: "The Three-mm Ultimate Mopra Milky Way Survey",
              src: "assets/research/milky-way-molecular-clouds/thrummms-mopra-22m.webp",
              alt: "Illustrative Mopra 22-m radio telescope artwork"
            }
          ],
          sampleTitle: "Cloud sample",
          sampleSubtitle: "Selected molecular clouds in the inner Galactic plane",
          metrics: [
            { label: "Sample size", value: "46 regions", note: "Molecular clouds" },
            { label: "Heliocentric distance", value: "1.1–14.4 kpc" },
            { label: "Galactocentric radius", value: "3.1–10.7 kpc", note: "Rgal" },
            { label: "Longitude coverage", value: "0°–50° · 300°–360°", note: "Inner Galactic plane" }
          ],
          map: "assets/research/milky-way-molecular-clouds/galactic-cloud-sample.webp",
          mapAlt: "Galactic-coordinate map showing the positions of the 46 selected molecular cloud regions in the Milky Way",
          mapCaption: "Spatial distribution of the 46 molecular cloud regions (green circles) in the Milky Way. The selected sample lies in the inner Galactic plane and covers the longitude intervals l = 0°–50° and l = 300°–360°.",
          imageNote: "The facility pictures are illustrative artwork rather than official observatory photographs."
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
          text: "Our methodology has two complementary parts: identifying molecular clouds and defining their boundaries from ¹³CO emission, and characterising the young stellar population associated with those clouds using infrared photometry. The resulting cloud gas masses and YSO stellar masses are carried forward to the Results section for the cloud-scale analysis."
        },
        {
          type: "split",
          ratio: "1fr 1fr",
          left: [
            {
              type: "callout",
              title: "Cloud selection and boundaries",
              text: "Molecular-cloud regions are selected around H II region centres from Anderson et al. (2014). For each target, the ¹³CO spectrum is extracted from a 20′ × 20′ region and fitted with a Gaussian to determine the systemic velocity and velocity dispersion. The velocity interval within ±3σ of the fitted component is integrated to construct the moment-0 (integrated-intensity) map. The cloud boundary is then defined by a 3σ contour above the local background RMS, enclosing the significant ¹³CO emission associated with the cloud. The resulting cloud mask and ¹³CO-derived column density are used to estimate the molecular gas mass."
            }
          ],
          right: [
            {
              type: "callout",
              title: "Young stellar population",
              text: "Young stellar object (YSO) candidates are identified using Spitzer GLIMPSE/IRAC, MIPSGAL 24 μm and 2MASS JHK photometry, following the selection criteria of Gutermuth et al. (2009). The multi-band infrared data are used to identify the young stellar population associated with each selected cloud region. The stellar mass of the YSO population is estimated by adopting a Kroupa initial mass function over 0.08–50 M⊙, with a mean stellar mass of 0.41 M⊙. This provides the stellar-mass estimate associated with each cloud for the subsequent analysis."
            }
          ]
        },
        {
          type: "callout",
          title: "Examples of cloud identification",
          text: "The two figures illustrate the steps from fitting the ¹³CO spectrum to defining the cloud region and examining its H₂ column-density distribution."
        },
        {
          type: "figurePair",
          figures: [
            {
              src: "assets/research/milky-way-molecular-clouds/methodology-13co-spectrum.webp",
              alt: "Observed ¹³CO spectrum with the fitted Gaussian component overlaid",
              title: "(a) ¹³CO spectrum and Gaussian fit",
              text: "The observed spectrum is shown in black and the fitted Gaussian component in blue dashed lines. The fitted velocity range is used to construct the cloud's integrated-intensity map."
            },
            {
              src: "assets/research/milky-way-molecular-clouds/methodology-cloud-boundary-column-density.webp",
              alt: "Cloud and background regions with the corresponding H₂ column-density map",
              title: "(b) Cloud boundary and H₂ column density",
              text: "The selected cloud and local background regions are marked on the integrated-intensity map. The right-hand panel shows the corresponding H₂ column-density distribution within the cloud boundary."
            }
          ]
        },
        {
          type: "callout",
          title: "From cloud and stellar masses to the Results",
          text: "The identified cloud regions and their ¹³CO-derived column densities are used to estimate the molecular gas mass of each cloud. Independently, the selected YSO population is used to estimate the associated stellar mass by adopting a Kroupa initial mass function. These cloud gas masses and YSO stellar masses form the basis for the gas–star formation comparisons and scaling relations presented in the Results section."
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
