// ═══════════════════════════════════════════════════════════════════════════════
// Mining Engineering — Educational Guide
// ═══════════════════════════════════════════════════════════════════════════════

export const MINING_EDUCATIONAL_GUIDE = {
  "math-mining-1": {
    overview: "Mathematics I provides the analytical foundation for geological modeling, resource estimation, and mine planning.",
    priorities: [
      { topic: "Calculus fundamentals", level: "Critical", why: "Essential for optimization and modeling" },
      { topic: "Linear algebra", level: "Critical", why: "Required for geological models and resource estimation" },
      { topic: "Analytic geometry", level: "High", why: "Describes spatial relationships in geology" }
    ],
    keyConcepts: ["Calculus provides optimization tools", "Linear algebra solves geological models", "Geometry describes spatial relationships"],
    examFocus: "Calculus problems, matrix operations, and applied geometry.",
    commonMistakes: ["Forgetting chain rule", "Sign errors in integration", "Matrix multiplication order"],
    studyApproach: "Practice problems daily. Connect math to geological applications."
  },
  "physics-mining": {
    overview: "Engineering Physics explains rock mechanics, blast dynamics, and material handling in mines.",
    priorities: [
      { topic: "Mechanics and forces", level: "Critical", why: "Foundation of rock mechanics and mine design" },
      { topic: "Energy and explosions", level: "Critical", why: "Essential for blasting calculations" },
      { topic: "Material properties", level: "High", why: "Determines rock behavior underground" }
    ],
    keyConcepts: ["Force equilibrium governs rock stability", "Energy conservation applies to blasting", "Material properties determine behavior"],
    examFocus: "Force analysis, energy calculations, and material properties.",
    commonMistakes: ["Incomplete free body diagrams", "Wrong energy unit conversions", "Ignoring material strength"],
    studyApproach: "Draw free body diagrams. Connect physics to mining applications."
  },
  "geology-1": {
    overview: "General Geology is the foundation of mining — understanding rocks, minerals, and geological structures.",
    priorities: [
      { topic: "Mineral identification", level: "Critical", why: "Essential for ore and rock recognition" },
      { topic: "Rock types and classification", level: "Critical", why: "Determines mining method and equipment" },
      { topic: "Structural geology", level: "High", why: "Affects mine stability and ore body geometry" }
    ],
    keyConcepts: ["Minerals have unique properties", "Rock types determine engineering behavior", "Structural geology affects mine design"],
    examFocus: "Mineral identification, rock classification, and map reading.",
    commonMistakes: ["Confusing similar minerals", "Ignoring structural features", "Wrong map interpretation"],
    studyApproach: "Identify minerals in the lab regularly. Study geological maps."
  },
  "general-chem-mining": {
    overview: "General Chemistry explains mineral processing, environmental impacts, and metallurgy.",
    priorities: [
      { topic: "Chemical reactions", level: "Critical", why: "Govern mineral processing and environmental chemistry" },
      { topic: "Redox reactions", level: "High", why: "Essential for metallurgical processes" },
      { topic: "Environmental chemistry", level: "Medium", why: "Guides mine environmental management" }
    ],
    keyConcepts: ["Chemical reactions govern processing", "Redox reactions drive metallurgy", "Environmental chemistry guides reclamation"],
    examFocus: "Reaction calculations, redox analysis, and environmental impacts.",
    commonMistakes: ["Unbalanced redox equations", "Wrong pH calculations", "Ignoring environmental impacts"],
    studyApproach: "Connect chemistry to mineral processing. Practice reaction balancing."
  },
  "math-mining-2": {
    overview: "Mathematics II provides statistics and geostatistics essential for resource estimation.",
    priorities: [
      { topic: "Statistics and probability", level: "Critical", why: "Foundation of resource estimation and sampling" },
      { topic: "Geostatistics introduction", level: "High", why: "Kriging and variography for ore body modeling" },
      { topic: "Differential equations", level: "Medium", why: "Model groundwater flow and blast dynamics" }
    ],
    keyConcepts: ["Statistics quantifies geological data", "Geostatistics estimates ore reserves", "ODEs model dynamic mining processes"],
    examFocus: "Statistical calculations, geostatistical methods, and ODE solving.",
    commonMistakes: ["Confusing probability distributions", "Incorrect variogram interpretation", "Wrong sample size calculations"],
    studyApproach: "Master statistics first. Practice geostatistical methods with real data."
  },
  "technical-drawing-mining": {
    overview: "Technical Drawing & CAD teaches mine plan visualization and geological section drawing.",
    priorities: [
      { topic: "Mine plan drawing", level: "Critical", why: "Communicates mining operations" },
      { topic: "Cross-section creation", level: "High", why: "Shows subsurface geology" },
      { topic: "3D modeling introduction", level: "Medium", why: "Visualizes ore bodies and mine design" }
    ],
    keyConcepts: ["Mine plans communicate operations", "Cross-sections show subsurface geology", "3D models visualize complex geometry"],
    examFocus: "Drawing problems and CAD projects.",
    commonMistakes: ["Wrong scale interpretation", "Incorrect section orientation", "Poor linework quality"],
    studyApproach: "Practice mine plan drawing. Study real mine plans."
  },
  "intro-mining": {
    overview: "Introduction to Mining Engineering provides the broad context for all mining courses.",
    priorities: [
      { topic: "Mining methods overview", level: "Critical", why: "Foundation for specialized courses" },
      { topic: "Mine safety basics", level: "Critical", why: "Safety is the top priority" },
      { topic: "Environmental impacts", level: "High", why: "Essential for sustainable mining" }
    ],
    keyConcepts: ["Mining methods depend on ore body geometry", "Safety is paramount", "Environmental management is essential"],
    examFocus: "Mining method selection, safety principles, and environmental impacts.",
    commonMistakes: ["Ignoring safety considerations", "Not considering environmental impacts", "Wrong method selection"],
    studyApproach: "Visit active mines. Study mining case studies. Understand safety regulations."
  },
  "rock-mechanics": {
    overview: "Rock Mechanics is the most important course for underground mining — determining excavation stability.",
    priorities: [
      { topic: "Rock mass classification", level: "Critical", why: "Guides all design decisions" },
      { topic: "Stress analysis", level: "Critical", why: "Predicts excavation behavior" },
      { topic: "Ground support design", level: "High", why: "Prevents failures and protects workers" }
    ],
    keyConcepts: ["Rock mass strength < intact rock strength", "Stress redistribution creates dangerous zones", "Ground support must match rock behavior"],
    examFocus: "Rock classification, stress analysis, and support design.",
    commonMistakes: ["Wrong rock classification", "Ignoring stress concentration", "Inadequate support design"],
    studyApproach: "Master classification systems. Practice stress analysis. Use numerical modeling software."
  },
  "geology-2": {
    overview: "Applied Geology & Geophysics teaches exploration methods for finding ore deposits.",
    priorities: [
      { topic: "Geophysical methods", level: "Critical", why: "Discover ore deposits without drilling" },
      { topic: "Ore deposit models", level: "Critical", why: "Guide exploration strategy" },
      { topic: "Drill core logging", level: "High", why: "Essential for resource estimation" }
    ],
    keyConcepts: ["Different methods detect different properties", "Ore models guide exploration", "Core logging provides critical data"],
    examFocus: "Geophysical interpretation, ore classification, and core logging.",
    commonMistakes: ["Wrong geophysical method selection", "Poor core logging technique", "Ignoring alteration patterns"],
    studyApproach: "Practice geophysical interpretation. Log drill cores carefully."
  },
  "mining-technology": {
    overview: "Mining Technology covers the practical application of mining methods and equipment.",
    priorities: [
      { topic: "Surface and underground methods", level: "Critical", why: "Core knowledge for mining engineers" },
      { topic: "Equipment selection", level: "High", why: "Affects productivity and cost" },
      { topic: "Blasting design", level: "High", why: "Most cost-effective rock excavation" }
    ],
    keyConcepts: ["Method depends on ore body geometry", "Equipment selection affects economics", "Blasting requires careful design"],
    examFocus: "Method selection, equipment sizing, and blasting calculations.",
    commonMistakes: ["Ignoring geological constraints", "Wrong equipment sizing", "Inadequate blast design"],
    studyApproach: "Visit mines. Practice equipment selection calculations."
  },
  "mineral-processing": {
    overview: "Mineral Processing extracts valuable minerals from ore through physical and chemical methods.",
    priorities: [
      { topic: "Flotation", level: "Critical", why: "Most common mineral separation method" },
      { topic: "Comminution", level: "Critical", why: "Liberates minerals from gangue" },
      { topic: "Plant flowsheet design", level: "High", why: "Integrates all processing steps" }
    ],
    keyConcepts: ["Comminution liberates minerals", "Flotation uses surface chemistry", "Plant design optimizes recovery and grade"],
    examFocus: "Separation methods, flotation chemistry, and flowsheet design.",
    commonMistakes: ["Wrong flotation reagent selection", "Incorrect grind size", "Poor flowsheet optimization"],
    studyApproach: "Practice mineral identification and separation. Study plant flowsheets."
  },
  "surveying-mining": {
    overview: "Mine Surveying is essential for mine planning and production control.",
    priorities: [
      { topic: "Underground survey methods", level: "Critical", why: "No GPS available underground" },
      { topic: "Volumetric calculations", level: "High", why: "Determine production quantities" },
      { topic: "Mine control", level: "High", why: "Ensures excavations follow the plan" }
    ],
    keyConcepts: ["Underground surveys face unique challenges", "Volumetric calculations determine production", "Mine control ensures accuracy"],
    examFocus: "Underground survey techniques and volumetric calculations.",
    commonMistakes: ["Error propagation in underground surveys", "Wrong volume formulas", "Poor mine control procedures"],
    studyApproach: "Practice underground survey techniques. Master volumetric calculations."
  },
  "mine-ventilation": {
    overview: "Mine Ventilation is the lifeline of underground mines — providing fresh air and removing hazards.",
    priorities: [
      { topic: "Ventilation network analysis", level: "Critical", why: "Ensures adequate airflow to all workings" },
      { topic: "Fan selection", level: "Critical", why: "Provides driving force for airflow" },
      { topic: "Air quality monitoring", level: "High", why: "Protects worker health" }
    ],
    keyConcepts: ["Fresh air must reach all working faces", "Network analysis follows Kirchhoff's laws", "Fans provide driving force"],
    examFocus: "Ventilation network analysis, fan selection, and air quality calculations.",
    commonMistakes: ["Wrong friction factor selection", "Ignoring leakage", "Inadequate monitoring"],
    studyApproach: "Master network analysis. Practice fan selection calculations."
  },
  "mine-design": {
    overview: "Mine Planning & Design determines the economic viability and safety of mining operations.",
    priorities: [
      { topic: "Pit optimization", level: "Critical", why: "Maximizes net present value" },
      { topic: "Production scheduling", level: "High", why: "Balances grade and tonnage" },
      { topic: "Equipment selection", level: "High", why: "Affects cost and productivity" }
    ],
    keyConcepts: ["Pit optimization maximizes NPV", "Scheduling balances grade and tonnage", "Equipment selection affects economics"],
    examFocus: "Pit optimization, scheduling, and equipment sizing.",
    commonMistakes: ["Wrong discount rate selection", "Ignoring geotechnical constraints", "Optimistic production estimates"],
    studyApproach: "Master pit optimization techniques. Practice with mine planning software."
  },
  "resource-estimation": {
    overview: "Resource Estimation determines ore reserves — the economic basis of mining operations.",
    priorities: [
      { topic: "Variography", level: "Critical", why: "Characterizes spatial continuity" },
      { topic: "Kriging", level: "Critical", why: "Provides best linear unbiased estimates" },
      { topic: "Resource classification", level: "High", why: "Reflects confidence in estimates" }
    ],
    keyConcepts: ["Variography characterizes spatial continuity", "Kriging provides best estimates", "Classification reflects confidence"],
    examFocus: "Variogram analysis, kriging calculations, and resource classification.",
    commonMistakes: ["Wrong variogram model selection", "Ignoring cross-validation", "Over-classification of resources"],
    studyApproach: "Master variography and kriging. Practice with real drill hole data."
  },
  "mine-safety": {
    overview: "Mine Safety protects lives — understanding hazards and managing risks in mining operations.",
    priorities: [
      { topic: "Risk assessment", level: "Critical", why: "Identifies and manages hazards" },
      { topic: "Ground control safety", level: "Critical", why: "Prevents cave-ins and rockfalls" },
      { topic: "Emergency planning", level: "High", why: "Saves lives when incidents occur" }
    ],
    keyConcepts: ["Risk = Probability × Consequence", "Ground control prevents failures", "Emergency plans must be practiced"],
    examFocus: "Risk assessment, safety systems, and emergency planning.",
    commonMistakes: ["Underestimating risks", "Inadequate emergency plans", "Ignoring safety culture"],
    studyApproach: "Study mine disaster case studies. Practice risk assessment methods."
  },
  "mine-economics": {
    overview: "Mining Economics determines whether projects are financially viable.",
    priorities: [
      { topic: "NPV and IRR calculations", level: "Critical", why: "Primary investment criteria" },
      { topic: "Sensitivity analysis", level: "High", why: "Identifies key risk factors" },
      { topic: "Feasibility studies", level: "High", why: "Guide investment decisions" }
    ],
    keyConcepts: ["NPV is the primary investment criterion", "Sensitivity analysis identifies risks", "Feasibility studies progress through stages"],
    examFocus: "Financial calculations and feasibility analysis.",
    commonMistakes: ["Wrong discount rate", "Optimistic commodity price assumptions", "Ignoring risk factors"],
    studyApproach: "Build complete financial models. Study real feasibility studies."
  },
  "environmental-mining": {
    overview: "Environmental Management ensures responsible mining practices and regulatory compliance.",
    priorities: [
      { topic: "Acid mine drainage", level: "Critical", why: "Most persistent mining environmental problem" },
      { topic: "Tailings management", level: "Critical", why: "Largest structures on earth" },
      { topic: "Mine closure planning", level: "High", why: "Must be planned from the start" }
    ],
    keyConcepts: ["AMD is the most persistent problem", "Tailings dams require careful management", "Closure must be planned from design"],
    examFocus: "Environmental impact assessment and mitigation methods.",
    commonMistakes: ["Ignoring long-term impacts", "Inadequate closure planning", "Poor tailings management"],
    studyApproach: "Study AMD prevention. Practice EIA methodology. Visit reclaimed sites."
  },
  "rock-mech-2": {
    overview: "Advanced Rock Mechanics prevents ground failures — protecting lives and equipment.",
    priorities: [
      { topic: "Numerical modeling", level: "Critical", why: "Simulates complex rock behavior" },
      { topic: "Slope stability", level: "Critical", why: "Prevents open pit failures" },
      { topic: "Monitoring systems", level: "High", why: "Provides early warning of instability" }
    ],
    keyConcepts: ["Numerical modeling simulates rock behavior", "Slope stability prevents failures", "Monitoring provides early warning"],
    examFocus: "Numerical modeling, slope stability, and monitoring design.",
    commonMistakes: ["Wrong numerical model setup", "Ignoring boundary conditions", "Inadequate monitoring"],
    studyApproach: "Learn FLAC or Phase2. Practice slope stability. Study failure case studies."
  }
};
