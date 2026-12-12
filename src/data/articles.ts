import type { Discipline, ResearchArticle } from '../types/research';

export const DISCIPLINES: Discipline[] = [
  'All',
  'Earth & Ocean',
  'Neuroscience',
  'Astrophysics',
  'Computation',
  'History of Science',
];

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    id: 'art-hydrothermal-gradients',
    accessionNumber: 'CR-2026-041',
    tier: 'lead',
    discipline: 'Earth & Ocean',
    title: 'Alkaline Carbonate Spires as Prebiotic Proton Engines Along the Mid-Atlantic Ridge',
    subtitle:
      'High-resolution submersible calorimetry reveals sustained electrochemical potentials across porous brucite chimneys independent of volcanic magma.',
    authors: ['Dr. Clara Lindqvist', 'Prof. Kenji Takahashi', 'Dr. Amara Okafor'],
    institution: 'Woods Hole & University of Bergen Deep-Ocean Consortium',
    publishedDate: 'Dec 9, 2026',
    publishedTimestamp: 20261209,
    readMinutes: 14,
    citations: 84,
    doi: '10.4821/cr.2026.041',
    imageUrl: '/src/assets/images/lead_deep_ocean_vents_1797055164458.jpg',
    imageAlt:
      'Porous carbonate hydrothermal spires rising from the abyssal seafloor illuminated by submersible lights against deep dark water',
    figureCaption:
      'Fig. 1 — Porous carbonate-brucite chimney complex sampled at 780 meters depth along the Atlantis Massif fracture zone.',
    pullQuote:
      'Across a two-millimeter mineral wall, the seafloor maintains a natural pH gradient steeper than that of a modern bacterial membrane.',
    abstract:
      'Serpentinization-driven hydrothermal fields vent warm, hydrogen-rich alkaline fluids into colder, mildly acidic ocean water. Using autonomous micro-electrode arrays deployed over fourteen months, our team measured continuous transmembrane-like redox potentials averaging 240 millivolts across naturally precipitated iron-sulfur mineral membranes. These measurements establish that abiotic carbon fixation pathways could operate uninterrupted for millennia without external enzymatic catalysis.',
    keyFindings: [
      'Direct in-situ electrodes recorded steady 215–265 mV electrochemical gradients across natural mineral pore walls.',
      'Catalytic formate and acetate synthesis occurred spontaneously at 68 °C inside unaltered mineral chambers.',
      'Isotopic fractionation patterns closely match ancient 3.7-billion-year-old sedimentary signatures from Isua, Greenland.',
    ],
    methodology:
      'Autonomous benthic observatories logged pH, dissolved H2, and cross-wall voltage every 90 seconds across six active chimney orifices, paired with Raman micro-spectroscopy on retrieved mineral thin sections.',
  },
  {
    id: 'art-hippocampal-replay',
    accessionNumber: 'CR-2026-039',
    tier: 'featured',
    discipline: 'Neuroscience',
    title: 'Compressed Temporal Replay in Hippocampal Microcircuits During Quiet Wakefulness',
    subtitle:
      'Two-photon dendritic imaging demonstrates that awake memory consolidation reorders spatial sequences up to twelve times faster than lived experience.',
    authors: ['Dr. Mateo Alvarez-Rios', 'Dr. Hannah B. Sorensen'],
    institution: 'Max Planck Institute for Biological Cybernetics',
    publishedDate: 'Dec 4, 2026',
    publishedTimestamp: 20261204,
    readMinutes: 11,
    citations: 62,
    doi: '10.4821/cr.2026.039',
    imageUrl: '/src/assets/images/feature_neural_architecture_1797055164433.jpg',
    imageAlt:
      'Darkfield optical microscopy view of stained hippocampal pyramidal neurons with fine branching dendrites',
    figureCaption:
      'Fig. 2 — Reconstruction of CA1 pyramidal dendritic spines exhibiting synchronized calcium transients during sharp-wave ripples.',
    pullQuote:
      'Idle pausing between tasks is not neural downtime; it is an accelerated editorial pass over recent experience.',
    abstract:
      'While sleep-dependent sharp-wave ripples have long been linked to memory stabilization, their counterpart during brief waking pauses remained difficult to resolve at single-dendrite scale. By pairing wide-field voltage imaging with high-density laminar probes, we show that CA1 ensembles selectively replay unrewarded spatial dead ends alongside successful trajectories, pruning structural interference before long-term cortical transfer.',
    keyFindings: [
      'Awake replay bursts compress 4-second navigational episodes into 320-millisecond dendritic cascades.',
      'Error trajectories are replayed in reverse order immediately preceding a shift in decision strategy.',
      'Selective optogenetic dampening of waking ripples impairs novel shortcut inference without affecting rote recall.',
    ],
    methodology:
      'Longitudinal optical voltage recordings across 1,400 labeled CA1 pyramidal neurons during multi-choice spatial foraging tasks with sub-millisecond spike sorting.',
  },
  {
    id: 'art-antarctic-ice-bubbles',
    accessionNumber: 'CR-2026-037',
    tier: 'featured',
    discipline: 'Earth & Ocean',
    title: 'Sub-Centennial Methane Oscillations Preserved in 1.5-Million-Year East Antarctic Basal Ice',
    subtitle:
      'Continuous-flow laser spectrometry unlocks continuous atmospheric snapshots across the Mid-Pleistocene Transition.',
    authors: ['Prof. Ingrid Halvorsen', 'Dr. Samuel Ndiaye', 'Dr. Mei-Ling Zhou'],
    institution: 'European Beyond EPICA Ice Core Collaboration',
    publishedDate: 'Nov 28, 2026',
    publishedTimestamp: 20261128,
    readMinutes: 13,
    citations: 119,
    doi: '10.4821/cr.2026.037',
    imageUrl: '/src/assets/images/feature_ancient_ice_core_1797055165247.jpg',
    imageAlt:
      'Cylindrical Antarctic glacial ice core resting on an anodized aluminum cradle over a cool laboratory light table showing trapped air bubbles',
    figureCaption:
      'Fig. 3 — Section 2641-B from Little Dome C inspected over transmitted light prior to vacuum gas extraction.',
    pullQuote:
      'Each cubic centimeter of basal glacial ice is a sealed atmospheric archive older than modern Homo sapiens.',
    abstract:
      'Between 1.25 and 0.7 million years ago, Earth’s glacial cycles shifted abruptly from 41,000-year rhythms to deeper 100,000-year intervals without a corresponding change in orbital forcing. Analysis of newly retrieved continuous basal ice cores from Little Dome C reveals rapid sub-centennial atmospheric methane inflections preceding each major deglaciation, pointing toward tropical wetland feedback loops as an early trigger.',
    keyFindings: [
      'Continuous optical gas extraction resolved 40-year atmospheric intervals at depths exceeding 2,600 meters.',
      'Methane levels climbed by 110 ppb roughly 180 years before Southern Ocean sea-surface warming signals.',
      'Dust provenance ratios confirm weakened Southern Hemisphere westerlies during transition plateaus.',
    ],
    methodology:
      'Sublimation-based continuous-flow cavity ring-down spectroscopy combined with synchrotron X-ray tomography to map crystal boundary diffusion.',
  },
  {
    id: 'art-fast-radio-polarization',
    accessionNumber: 'CR-2026-035',
    tier: 'featured',
    discipline: 'Astrophysics',
    title: 'Periodic Polarization Swings in Repeating Fast Radio Bursts From a Quiescent Dwarf Galaxy',
    subtitle:
      'Coordinated millimeter-band interferometry traces helical magnetic fields surrounding a millisecond magnetar binary.',
    authors: ['Dr. Tariq Al-Mansoor', 'Prof. Elena Rostova'],
    institution: 'Atacama High-Altitude Radio Consortium',
    publishedDate: 'Nov 21, 2026',
    publishedTimestamp: 20261121,
    readMinutes: 9,
    citations: 47,
    doi: '10.4821/cr.2026.035',
    imageUrl: '/src/assets/images/feature_radio_observatory_1797055164586.jpg',
    imageAlt:
      'High-altitude parabolic radio telescope array silhouetted against a clear blue-hour twilight sky over an arid plateau',
    figureCaption:
      'Fig. 4 — High-altitude 12-meter parabolic receivers synchronized during the 16.4-day polarization campaign.',
    pullQuote:
      'For three milliseconds, a single compact star outshines the radio emission of its entire host galaxy.',
    abstract:
      'Repeating fast radio bursts remain among the most energetic transient phenomena in observational astrophysics. By locking twenty-four high-altitude dishes onto source FRB 20241108A across four consecutive activity cycles, we detected a smooth, strictly periodic reversal in Faraday rotation measure. The timing matches orbital passage through the magnetized wind of a massive Be-type stellar companion.',
    keyFindings: [
      'Faraday rotation measure reversed sign every 16.38 days with sub-percent phase stability.',
      'High-frequency bursts exhibit zero dispersion drift, constraining emission altitude to within 120 km of the neutron star surface.',
      'Binary wind modeling accounts for both periodic silence windows and sudden polarization angle jumps.',
    ],
    methodology:
      'Coherent baseband voltage capture across 1.2–45 GHz with simultaneous optical cadence monitoring from Cerro Paranal.',
  },
  {
    id: 'art-sparse-attention-proofs',
    accessionNumber: 'CR-2026-032',
    tier: 'index',
    discipline: 'Computation',
    title: 'Formal Verification of Sparse Spectral Graph Solvers Under Low-Precision Arithmetic',
    subtitle:
      'Bounding numerical drift in iterative Laplacian preconditioners used for billion-node scientific meshes.',
    authors: ['Prof. Arjun Subramanian', 'Dr. Claire Beaumont'],
    institution: 'ETH Zurich & Alan Turing Institute',
    publishedDate: 'Nov 15, 2026',
    publishedTimestamp: 20261115,
    readMinutes: 12,
    citations: 38,
    doi: '10.4821/cr.2026.032',
    abstract:
      'Scientific simulations increasingly rely on mixed-precision accelerators to solve massive sparse linear systems, yet subtle rounding errors can silently invalidate conservation laws. We present a machine-checked error bound proving when 16-bit iterative refinement retains full double-precision convergence across ill-conditioned finite-element meshes.',
    keyFindings: [
      'Establishes a sharp condition-number threshold below which mixed-precision preconditioning guarantees monotonic convergence.',
      'Reduces energy consumption on fluid-dynamics benchmarks by 41% without relaxing residual tolerance.',
      'Includes an open Lean 4 proof artifact covering 14,000 lines of formal floating-point invariants.',
    ],
    methodology:
      'Constructive rounding-error analysis formalized in Lean 4 and validated empirically across 320 SuiteSparse structural matrices.',
  },
  {
    id: 'art-linear-a-statistical',
    accessionNumber: 'CR-2026-029',
    tier: 'index',
    discipline: 'History of Science',
    title: 'Morphological Clustering of Minoan Linear A Accounting Tablets via High-Relief Reflectance Imaging',
    subtitle:
      'Recovering eroded stylus incisions from Hagia Triada clay archives narrows the phonetic boundary of administrative signs.',
    authors: ['Dr. Sofia Papadopoulou', 'Prof. David H. Miller'],
    institution: 'British School at Athens & Cambridge Classics',
    publishedDate: 'Nov 8, 2026',
    publishedTimestamp: 20261108,
    readMinutes: 10,
    citations: 53,
    doi: '10.4821/cr.2026.029',
    abstract:
      'Deciphering Bronze Age Minoan Linear A has long been hindered by both a small surviving corpus and surface abrasion on unfired clay tablets. Using multi-angle photometric stereo imaging at 18-micron resolution, we recovered 142 previously illegible ligatures from the Hagia Triada archive, revealing systematic prefix alternations linked to commodity taxation.',
    keyFindings: [
      'Photometric surface normals revealed faint erased palimpsest tallies beneath final administrative inscriptions.',
      'Distributional co-occurrence groups 19 recurring sign sequences into three distinct grammatical suffix families.',
      'Fractional capacity marks align precisely with standardized Cretan olive-oil pithos volumes.',
    ],
    methodology:
      'Portable dome reflectance transformation imaging paired with non-parametric Bayesian sequence alignment.',
  },
  {
    id: 'art-bioacoustic-forests',
    accessionNumber: 'CR-2026-025',
    tier: 'index',
    discipline: 'Earth & Ocean',
    title: 'Acoustic Niche Partitioning Following Selective Canopy Recovery in Bornean Lowland Forests',
    subtitle:
      'Five years of continuous passive audio reveals how nocturnal insect and amphibian choruses reorganize across bandwidth.',
    authors: ['Dr. Nurul Hidayah', 'Dr. Thomas K. Vance'],
    institution: 'Universiti Malaysia Sabah & Smithsonian Tropical Research',
    publishedDate: 'Oct 30, 2026',
    publishedTimestamp: 20261030,
    readMinutes: 8,
    citations: 29,
    doi: '10.4821/cr.2026.025',
    abstract:
      'Tropical soundscapes operate like finely tuned frequency spectra where coexisting species minimize vocal overlap. Across 42,000 hours of continuous dawn-to-dusk recordings in regenerating Bornean dipterocarp stands, we observed measurable spectral partitioning returning within six years of canopy closure—well ahead of full botanical diversity.',
    keyFindings: [
      'Orthopteran and anuran calls re-establish distinct 1.2 kHz guard bands once canopy cover exceeds 72%.',
      'Acoustic entropy metrics predict understorey arthropod richness with 0.87 correlation.',
      'Fragmented edge plots retain persistent mid-band masking from invasive cicada populations.',
    ],
    methodology:
      'Grid of 64 solar-powered autonomous acoustic recorders sampling at 48 kHz analyzed via spectral entropy decomposition.',
  },
  {
    id: 'art-medieval-optics',
    accessionNumber: 'CR-2026-021',
    tier: 'index',
    discipline: 'History of Science',
    title: 'Marginalia as Experimental Method: Reconstructing Ibn al-Haytham’s Camera Obscura Trials',
    subtitle:
      'Physical replication of eleventh-century copper-aperture setups clarifies subtle geometric corrections in Book I of Kitab al-Manazir.',
    authors: ['Prof. Leila Haddad', 'Dr. Robert J. Sterling'],
    institution: 'Oxford Centre for the History of Science',
    publishedDate: 'Oct 22, 2026',
    publishedTimestamp: 20261022,
    readMinutes: 15,
    citations: 71,
    doi: '10.4821/cr.2026.021',
    abstract:
      'Historians have long debated whether the optical demonstrations in Ibn al-Haytham’s eleventh-century Book of Optics were idealized thought experiments or bench-tested measurements. By reconstructing the darkened chamber, multi-candle source array, and beaten-copper apertures described in Cairo manuscript marginalia, we replicate the exact penumbral widths recorded in his Latin and Arabic recensions.',
    keyFindings: [
      'Aperture edge thickness in hand-hammered copper accounts for the 4% angular offset noted in surviving marginal glosses.',
      'Three-candle alignment proofs require dark adaptation times consistent with the treatise’s explicit observer instructions.',
      'Demonstrates an unbroken methodological link between practical artisanal craft and mathematical proof.',
    ],
    methodology:
      'Comparative philology of three early Arabic manuscripts paired with historical experimental archaeology in a calibrated darkroom.',
  },
  {
    id: 'art-synaptic-metabolic-cost',
    accessionNumber: 'CR-2026-018',
    tier: 'index',
    discipline: 'Neuroscience',
    title: 'ATP Allocation Trade-Offs Between Sensory Precision and Cortical Prediction Error',
    subtitle:
      'Mitochondrial imaging shows that unexpected sensory stimuli trigger localized glycolytic surges in superficial cortical layers.',
    authors: ['Dr. Evelyn Park', 'Dr. Lukas Weber'],
    institution: 'University College London & Basel Neuroenergetics Lab',
    publishedDate: 'Oct 14, 2026',
    publishedTimestamp: 20261014,
    readMinutes: 10,
    citations: 44,
    doi: '10.4821/cr.2026.018',
    abstract:
      'Predictive processing theories propose that the brain conserves effort by suppressing expected sensory signals and propagating only prediction errors. Using genetically encoded ATP/ADP fluorescent biosensors in vivo, we directly measure the metabolic ledger of surprise: predictable visual gratings consume 38% less dendritic ATP than statistically matched deviant stimuli.',
    keyFindings: [
      'Layer 2/3 apical dendrites exhibit immediate localized ATP dips within 180 ms of an unexpected visual transition.',
      'Repetition suppression scales linearly with mitochondrial lactate shuttling efficiency.',
      'Provides a biophysical energy bound explaining why perceptual priors harden under metabolic fatigue.',
    ],
    methodology:
      'Dual-channel two-photon biosensor imaging combined with visual oddball paradigms in awake behaving subjects.',
  },
];
