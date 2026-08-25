// ═══════════════════════════════════════════════════════════════════════════════
// Mining Engineering — 4-Year Bachelor Program
// Inspired by University of Tuzla, Faculty of Mining, Geology and Civil Engineering
// 240 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const MINING_CURRICULUM = {
  1: {
    title: "Foundation Sciences",
    subtitle: "Year 1 — Mathematics, Physics, Chemistry & Geology Basics",
    description: "Build the scientific foundation for mining engineering — mathematics, physics, geology, and chemistry.",
    credits: 60,
    survivalTips: [
      "Geology is the core science of mining — study rocks and minerals early",
      "Mathematics and physics underpin all mining calculations",
      "Field trips build essential observational skills",
      "Learn to use geological mapping tools",
      "Connect surface geology to underground mining methods"
    ],
    subjects: [
      {
        id: "math-mining-1", name: "Mathematics I", nameLatin: "Mathematica I", semester: 1, credits: 6, color: "#8a6cc8", difficulty: 3, weeklyStudyHours: 7,
        description: "Calculus, analytic geometry, and linear algebra for mining engineers.",
        whyItMatters: "Mathematics is essential for geological modeling, resource estimation, and mine planning.",
        examFormat: "Written exam (70%) + Problem sets (30%)", hours: { lecture: 4, practice: 2, lab: 0 },
        topics: ["Differentiation and applications", "Integration techniques", "Analytic geometry", "Matrices", "Sequences and series"],
        keyConcepts: ["Calculus provides tools for optimization", "Linear algebra solves geological models", "Geometry describes spatial relationships"],
        highYieldFacts: ["d/dx(e^x) = e^x", "∫e^x dx = e^x + C", "Matrix: A·A⁻¹ = I"],
        studyTips: ["Practice problems daily", "Connect math to geological applications", "Use graphing tools for visualization"],
        keyTextbooks: ["Calculus (Stewart)", "Engineering Mathematics (Stroud)"],
        onlineResources: [{ name: "Khan Academy", url: "https://www.khanacademy.org/math", description: "Free math courses" }],
        prerequisites: [], relatedSubjects: ["math-mining-2", "geology-1"]
      },
      {
        id: "physics-mining", name: "Engineering Physics", nameLatin: "Physica Engineerica", semester: 1, credits: 5, color: "#4a90d9", difficulty: 3, weeklyStudyHours: 6,
        description: "Mechanics, thermodynamics, and properties of materials for mining applications.",
        whyItMatters: "Physics explains rock mechanics, blast dynamics, and material handling in mines.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Newtonian mechanics", "Energy and momentum", "Properties of matter", "Thermodynamics basics", "Wave motion and explosions"],
        keyConcepts: ["Force equilibrium governs rock stability", "Energy conservation applies to blasting", "Material properties determine rock behavior"],
        highYieldFacts: ["F = ma, σ = F/A, Q = mcΔT", "Kinetic energy of rock: KE = ½mv²", "Stress wave propagation in rock"],
        studyTips: ["Draw free body diagrams", "Connect physics to mining applications", "Study explosion dynamics"],
        keyTextbooks: ["Physics for Scientists and Engineers (Serway)"],
        onlineResources: [{ name: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics", description: "Free physics courses" }],
        prerequisites: [], relatedSubjects: ["rock-mechanics", "mining-technology"]
      },
      {
        id: "geology-1", name: "General Geology", nameLatin: "Geologia Generalis", semester: 1, credits: 5, color: "#4caf7c", difficulty: 3, weeklyStudyHours: 6,
        description: "Mineralogy, petrology, structural geology, and geological mapping fundamentals.",
        whyItMatters: "Geology is the foundation of mining — understanding rocks, minerals, and geological structures determines mine design.",
        examFormat: "Written exam (40%) + Field work (40%) + Lab (20%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Mineral identification", "Igneous, sedimentary, metamorphic rocks", "Structural geology — faults, folds, joints", "Geological maps and cross-sections", "Weathering and erosion", "Geological time scale", "Introduction to ore deposits"],
        keyConcepts: ["Minerals have unique physical and chemical properties", "Rock types determine engineering behavior", "Structural geology affects mine stability", "Ore deposits are the target of mining"],
        highYieldFacts: ["Mohs hardness scale: 1 (talc) to 10 (diamond)", "Igneous: intrusive (granite) vs extrusive (basalt)", "Sedimentary: clastic, chemical, organic", "Fault types: normal, reverse, strike-slip"],
        studyTips: ["Practice mineral identification in lab", "Learn to read geological maps", "Go on field trips and observe structures"],
        keyTextbooks: ["Earth: An Introduction to Physical Geology (Tarbuck)", "Manual of Mineralogy (Klein)"],
        onlineResources: [{ name: "USGS", url: "https://www.usgs.gov/", description: "Geological surveys and data" }],
        prerequisites: [], relatedSubjects: ["geology-2", "mineral-processing"]
      },
      {
        id: "general-chem-mining", name: "General Chemistry", nameLatin: "Chimia Generalis", semester: 2, credits: 4, color: "#d06080", difficulty: 2, weeklyStudyHours: 5,
        description: "Chemical fundamentals for mineral processing, environmental management, and metallurgy.",
        whyItMatters: "Chemistry explains mineral processing, ore beneficiation, and environmental impacts of mining.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)", hours: { lecture: 3, practice: 1, lab: 2 },
        topics: ["Atomic structure and bonding", "Chemical reactions", "Thermochemistry", "Solutions and equilibrium", "Oxidation-reduction reactions", "Environmental chemistry"],
        keyConcepts: ["Chemical bonding determines mineral properties", "Reactions govern mineral processing", "Environmental chemistry guides mine reclamation"],
        highYieldFacts: ["pH = -log[H+]", "Oxidation: loss of electrons, Reduction: gain", "Ksp determines mineral solubility"],
        studyTips: ["Connect chemistry to mineral processing", "Understand environmental impacts", "Practice redox reactions"],
        keyTextbooks: ["Chemistry: The Central Science (Brown)"],
        onlineResources: [{ name: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry", description: "Free chemistry courses" }],
        prerequisites: [], relatedSubjects: ["mineral-processing", "environmental-mining"]
      },
      {
        id: "math-mining-2", name: "Mathematics II", nameLatin: "Mathematica II", semester: 2, credits: 5, color: "#8a6cc8", difficulty: 4, weeklyStudyHours: 7,
        description: "Multivariable calculus, differential equations, probability, and statistics for mining.",
        whyItMatters: "Statistics and geostatistics are essential for resource estimation. ODEs model blast dynamics and groundwater flow.",
        examFormat: "Written exam (70%) + Problem sets (30%)", hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Multivariable calculus", "Ordinary differential equations", "Probability and statistics", "Geostatistics introduction", "Regression analysis"],
        keyConcepts: ["Geostatistics estimates ore reserves", "Statistics analyzes sampling data", "ODEs model dynamic mining processes"],
        highYieldFacts: ["Normal distribution: f(x) = (1/σ√2π)e^(-(x-μ)²/2σ²)", "Regression: y = mx + b", "Ordinary kriging for resource estimation"],
        studyTips: ["Master probability and statistics", "Practice geostatistical methods", "Use software for statistical analysis"],
        keyTextbooks: ["Probability and Statistics for Engineers (Walpole)", "Applied Geostatistics (Isaaks)"],
        onlineResources: [{ name: "MIT OCW Statistics", url: "https://ocw.mit.edu/courses/statistics/", description: "MIT statistics courses" }],
        prerequisites: ["math-mining-1"], relatedSubjects: ["resource-estimation", "rock-mechanics"]
      },
      {
        id: "technical-drawing-mining", name: "Technical Drawing & CAD", nameLatin: "Descriptio Technica et CAD", semester: 2, credits: 3, color: "#e8a840", difficulty: 2, weeklyStudyHours: 4,
        description: "Engineering drawing, mine planning visualization, and CAD applications for mining.",
        whyItMatters: "Mine plans and geological sections require precise technical drawing skills.",
        examFormat: "Drawing portfolio (40%) + CAD project (60%)", hours: { lecture: 1, practice: 2, lab: 3 },
        topics: ["Engineering drawing fundamentals", "Mine plan visualization", "Cross-section drawing", "3D geological modeling introduction", "CAD for mining applications"],
        keyConcepts: ["Mine plans communicate mining operations", "Cross-sections show subsurface geology", "CAD enables precise mine design"],
        studyTips: ["Practice drawing geological sections", "Learn mine planning software basics", "Study real mine plans"],
        keyTextbooks: ["Engineering Drawing (Bhatt)"],
        onlineResources: [{ name: "AutoCAD Student", url: "https://www.autodesk.com/education/students", description: "Free AutoCAD" }],
        prerequisites: [], relatedSubjects: ["mine-planning", "geology-2"]
      },
      {
        id: "intro-mining", name: "Introduction to Mining Engineering", nameLatin: "Introductio ad Ingenium Minatorium", semester: 2, credits: 4, color: "#40b0a0", difficulty: 2, weeklyStudyHours: 5,
        description: "Overview of mining methods, mineral processing, mine safety, and environmental aspects.",
        whyItMatters: "Provides the broad context for all mining engineering courses — surface and underground methods.",
        examFormat: "Written exam (40%) + Mine visit report (30%) + Presentation (30%)", hours: { lecture: 3, practice: 1, lab: 0 },
        topics: ["Mining history and importance", "Surface mining methods", "Underground mining methods", "Mineral processing overview", "Mine safety fundamentals", "Environmental impacts", "Mine closure and reclamation"],
        keyConcepts: ["Mining methods depend on ore body geometry and depth", "Safety is the top priority in mining", "Environmental management is essential", "Mine closure planning starts at design"],
        studyTips: ["Visit active mines when possible", "Study mining case studies", "Understand safety regulations"],
        keyTextbooks: ["SME Mining Engineering Handbook (Darling)"],
        onlineResources: [{ name: "SME", url: "https://www.smenet.org/", description: "Mining engineering resources" }],
        prerequisites: [], relatedSubjects: ["mining-technology", "mineral-processing"]
      }
    ]
  },
  2: {
    title: "Core Mining Sciences",
    subtitle: "Year 2 — Rock Mechanics, Mining Methods & Mineral Processing",
    description: "Master the core sciences of mining — rock mechanics, drilling, blasting, and mineral processing.",
    credits: 60,
    survivalTips: [
      "Rock mechanics is the most important course for mining engineers",
      "Blasting design requires careful calculation — safety is paramount",
      "Mineral processing connects geology to economic extraction",
      "Mine ventilation is critical for underground safety",
      "Practice geological mapping regularly"
    ],
    subjects: [
      {
        id: "rock-mechanics", name: "Rock Mechanics", nameLatin: "Mechanica Rupium", semester: 1, credits: 5, color: "#d08040", difficulty: 4, weeklyStudyHours: 7,
        description: "Rock properties, stress analysis in rock masses, rock failure criteria, and ground support design.",
        whyItMatters: "Rock mechanics determines whether excavations are stable — it's the most critical course for underground mining.",
        examFormat: "Written exam (50%) + Lab work (25%) + Design project (25%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Rock material properties", "Rock mass classification (RMR, Q-system)", "Stress distribution around excavations", "Rock failure criteria — Mohr-Coulomb, Hoek-Brown", "Ground support — rock bolts, shotcrete", "Numerical modeling in rock mechanics", "In-situ stress measurement", "Rock burst and squeezing ground"],
        keyConcepts: ["Rock mass strength is less than intact rock strength", "Stress redistribution creates dangerous zones around excavations", "Ground support must match rock mass behavior", "Rock classification systems guide design decisions"],
        highYieldFacts: ["UCS: uniaxial compressive strength (most important property)", "RMR = 0-100 (higher = better rock mass)", "Hoek-Brown: σ1 = σ3 + σci(mb·σ3/σci + s)^a", "Mohr-Coulomb: τ = c + σ·tan(φ)"],
        studyTips: ["Master rock classification systems", "Practice stress analysis problems", "Use numerical modeling software (FLAC, Phase2)"],
        keyTextbooks: ["Rock Mechanics for Underground Mining (Herget)", "Engineering Rock Mechanics (Hudson, Harrison)"],
        onlineResources: [{ name: "Itasca", url: "https://www.itascacg.com/", description: "Rock mechanics software" }],
        prerequisites: ["physics-mining", "geology-1"], relatedSubjects: ["mine-design", "underground-mining"]
      },
      {
        id: "geology-2", name: "Applied Geology & Geophysics", nameLatin: "Geologia Aplicata et Geophysica", semester: 1, credits: 5, color: "#4caf7c", difficulty: 3, weeklyStudyHours: 6,
        description: "Geophysical exploration methods, ore deposit geology, and geological modeling for mining.",
        whyItMatters: "Geophysics helps find ore deposits and understand subsurface geology without drilling.",
        examFormat: "Written exam (40%) + Field work (35%) + Lab (25%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Geophysical methods — gravity, magnetic, seismic", "Electromagnetic methods", "Geochemical exploration", "Ore deposit types and genesis", "Geological modeling", "Drill core logging and interpretation"],
        keyConcepts: ["Different geophysical methods detect different properties", "Ore deposit models guide exploration", "Geological models predict ore body geometry"],
        highYieldFacts: ["Gravity: detects density contrasts", "Magnetic: detects magnetic mineral concentrations", "Seismic: maps subsurface structure", "Geochemical: detects element anomalies in soil/rock"],
        studyTips: ["Practice geophysical interpretation", "Study ore deposit models", "Log drill cores carefully"],
        keyTextbooks: ["Exploration Geophysics (Telford)", "Ore Deposits and their Economic Geology (Evans)"],
        onlineResources: [{ name: "USGS Mineral Resources", url: "https://www.usgs.gov/centers/national-minerals-information-center", description: "Mineral resource data" }],
        prerequisites: ["geology-1"], relatedSubjects: ["resource-estimation", "mineral-processing"]
      },
      {
        id: "mining-technology", name: "Mining Technology", nameLatin: "Technologia Minatoria", semester: 1, credits: 5, color: "#4a90d9", difficulty: 4, weeklyStudyHours: 7,
        description: "Surface and underground mining methods, equipment selection, and production planning.",
        whyItMatters: "Mining technology is the practical application of mining engineering — how ore is actually extracted.",
        examFormat: "Written exam (40%) + Mine visit report (30%) + Design project (30%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Surface mining — open pit, quarry, strip mining", "Underground mining — room-and-pillar, longwall, cut-and-fill", "Drilling and blasting", "Loading and hauling equipment", "Material handling systems", "Mine production planning", "Mine costing and economics"],
        keyConcepts: ["Mining method depends on ore body geometry, depth, and value", "Equipment selection affects productivity and cost", "Blasting is the most cost-effective rock excavation method", "Production planning optimizes mine life and profitability"],
        highYieldFacts: ["Open pit: benches typically 10-15m high", "Longwall: 100-400m face length, 80%+ recovery", "Truck capacity: 100-400 tonnes for large mines", "Blasting: ANFO is the most common explosive"],
        studyTips: ["Visit active mines to see methods in practice", "Practice equipment selection calculations", "Study mine production planning software"],
        keyTextbooks: ["SME Mining Engineering Handbook (Darling)", "Surface Mining (Pfleider)"],
        onlineResources: [{ name: "SME", url: "https://www.smenet.org/", description: "Mining engineering resources" }],
        prerequisites: ["rock-mechanics", "geology-2"], relatedSubjects: ["mine-design", "mine-safety"]
      },
      {
        id: "mineral-processing", name: "Mineral Processing", nameLatin: "Processio Mineralium", semester: 2, credits: 5, color: "#d06080", difficulty: 4, weeklyStudyHours: 7,
        description: "Comminution, classification, gravity separation, flotation, and magnetic separation of ores.",
        whyItMatters: "Mineral processing extracts valuable minerals from ore — the bridge between mining and metallurgy.",
        examFormat: "Written exam (50%) + Lab work (30%) + Project (20%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Comminution — crushing and grinding", "Classification and screening", "Gravity separation methods", "Froth flotation principles", "Magnetic and electrostatic separation", "Hydrometallurgy introduction", "Plant design and flowsheets", "Tailings management"],
        keyConcepts: ["Comminution liberates valuable minerals from gangue", "Flotation uses surface chemistry to separate minerals", "Plant design must optimize recovery and grade", "Tailings disposal is a major environmental concern"],
        highYieldFacts: ["Bond's work index: Wi = 10·(1/√P80 - 1/√F80)", "Flotation: collector, frother, pH modifier", "Recovery = (valuable in concentrate / valuable in feed) × 100%", "Separation efficiency = recovery × grade"],
        studyTips: ["Practice mineral identification and separation", "Understand flotation chemistry", "Study plant flowsheets from operating mines"],
        keyTextbooks: ["Principles of Mineral Processing (Fuerstenau, Han)", "Mineral Processing Design (Burt)"],
        onlineResources: [{ name: "MEI Online", url: "https://www.mei-online.com/", description: "Mineral processing resources" }],
        prerequisites: ["general-chem-mining", "geology-1"], relatedSubjects: ["metallurgy", "environmental-mining"]
      },
      {
        id: "surveying-mining", name: "Mine Surveying", nameLatin: "Mensura Minatoria", semester: 2, credits: 4, color: "#40b0a0", difficulty: 3, weeklyStudyHours: 6,
        description: "Underground and surface surveying, mine control, GPS applications, and volumetric calculations.",
        whyItMatters: "Accurate surveying is essential for mine planning, production control, and safety.",
        examFormat: "Written exam (30%) + Field work (50%) + Report (20%)", hours: { lecture: 2, practice: 2, lab: 3 },
        topics: ["Underground survey methods", "Traversing and leveling in mines", "Mine control surveys", "GPS applications in mining", "Volumetric calculations", "Cadastral surveys", "Deformation monitoring"],
        keyConcepts: ["Underground surveys face unique challenges (no GPS, limited visibility)", "Mine control ensures excavations follow the plan", "Volumetric calculations determine production"],
        highYieldFacts: ["Underground accuracy: ±1:5000", "Volumetric: V = A × L (prismoidal correction for accuracy)", "GPS denied underground — use total station and gyrotheodolite"],
        studyTips: ["Practice underground survey techniques", "Master volumetric calculations", "Understand mine control procedures"],
        keyTextbooks: ["Mine Surveying (Anon)", "Surveying: Principles and Applications (Kavanagh)"],
        onlineResources: [{ name: "Mine Surveying", url: "https://www.minesurvey.net/", description: "Mine surveying resources" }],
        prerequisites: ["technical-drawing-mining"], relatedSubjects: ["mine-planning", "resource-estimation"]
      },
      {
        id: "mine-ventilation", name: "Mine Ventilation", nameLatin: "Ventilatio Minatoria", semester: 2, credits: 4, color: "#e8a840", difficulty: 3, weeklyStudyHours: 6,
        description: "Airflow in mines, ventilation network analysis, fan selection, and environmental control.",
        whyItMatters: "Ventilation is the lifeline of underground mines — it provides fresh air and removes hazards.",
        examFormat: "Written exam (50%) + Design project (50%)", hours: { lecture: 3, practice: 2, lab: 1 },
        topics: ["Ventilation principles and requirements", "Airflow distribution in mine networks", "Ventilation network analysis", "Fan selection and operation", "Air quality monitoring", "Heat and humidity control", "Emergency ventilation plans"],
        keyConcepts: ["Fresh air must reach all working faces", "Ventilation networks follow Kirchhoff's laws", "Fans provide the driving force for airflow", "Heat and gas hazards require active control"],
        highYieldFacts: ["Q = A × v (airflow = area × velocity)", "Pressure drop: ΔP = R × Q² (Atkinson's equation)", "Atkinson friction factor: k (typically 0.005-0.015)", "Minimum airflow: 0.25 m/s at working faces"],
        studyTips: ["Master ventilation network analysis", "Practice fan selection calculations", "Study mine ventilation standards"],
        keyTextbooks: ["Mine Ventilation (McElroy)"],
        onlineResources: [{ name: "VUMA", url: "https://www.vuma.co.za/", description: "Mine ventilation software" }],
        prerequisites: ["mining-technology"], relatedSubjects: ["mine-safety", "mine-design"]
      }
    ]
  },
  3: {
    title: "Advanced Mining Engineering",
    subtitle: "Year 3 — Mine Design, Economics, Safety & Environmental Management",
    description: "Apply mining knowledge to mine design, economic evaluation, safety management, and environmental protection.",
    credits: 60,
    survivalTips: [
      "Mine design integrates all previous courses",
      "Economic evaluation determines whether a mine is viable",
      "Safety management is a legal and moral requirement",
      "Environmental compliance is increasingly important",
      "Start thinking about your thesis topic"
    ],
    subjects: [
      {
        id: "mine-design", name: "Mine Planning & Design", nameLatin: "Planificatio et Designatio Minatoria", semester: 1, credits: 5, color: "#d08040", difficulty: 4, weeklyStudyHours: 7,
        description: "Open pit and underground mine design, production scheduling, and optimization.",
        whyItMatters: "Mine design determines the economic viability and safety of mining operations.",
        examFormat: "Written exam (40%) + Design project (60%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Open pit design — pit limits, bench layout", "Underground mine layout and development", "Production scheduling", "Equipment selection and fleet optimization", "Haul road design", "Cut-off grade optimization", "Mine planning software (Vulcan, Datamine, Surpac)"],
        keyConcepts: ["Pit optimization maximizes net present value", "Production scheduling balances grade and tonnage", "Equipment selection affects cost and productivity", "Cut-off grade determines what is ore vs waste"],
        highYieldFacts: ["NPV = Σ(CFt / (1+r)^t)", "Cut-off grade: g* = (Cm + Cv) / (p - Cs)", "Stripping ratio: waste tonnage / ore tonnage", "Fleet size: N = (daily tonnage) / (truck capacity × trips/day)"],
        studyTips: ["Master pit optimization techniques", "Practice production scheduling", "Learn mine planning software"],
        keyTextbooks: ["Mine Planning and Equipment Selection (Hustrulid)", "SME Mining Engineering Handbook"],
        onlineResources: [{ name: "Datamine", url: "https://www.dataminesoftware.com/", description: "Mine planning software" }],
        prerequisites: ["mining-technology", "rock-mechanics"], relatedSubjects: ["mine-economics", "resource-estimation"]
      },
      {
        id: "resource-estimation", name: "Resource Estimation & Geostatistics", nameLatin: "Aestimatio Rerum et Geostatistica", semester: 1, credits: 5, color: "#8a6cc8", difficulty: 4, weeklyStudyHours: 7,
        description: "Geostatistical methods for resource estimation — kriging, simulation, and resource classification.",
        whyItMatters: "Resource estimation determines the ore reserves — the economic basis of mining operations.",
        examFormat: "Written exam (40%) + Computer project (60%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Sampling theory and support", "Variography and spatial continuity", "Ordinary kriging", "Indicator kriging", "Simulation methods", "Resource classification", "Reconciliation and validation", "Resource reporting codes (JORC, NI 43-101)"],
        keyConcepts: ["Kriging provides best linear unbiased estimates", "Variography characterizes spatial continuity", "Resource classification reflects confidence", "Reconciliation validates estimates against production"],
        highYieldFacts: ["Ordinary kriging: Z* = Σwi·Zi", "Variogram: γ(h) = ½·Var[Z(x) - Z(x+h)]", "Nugget effect, sill, and range define variogram model", "Measured > Indicated > Inferred (resource confidence)"],
        studyTips: ["Master variography and kriging calculations", "Practice with real drill hole data", "Study resource reporting standards"],
        keyTextbooks: ["Applied Geostatistics (Isaaks)", "Geostatistics for Orebody Modelling (Webster)"],
        onlineResources: [{ name: "Datamine", url: "https://www.dataminesoftware.com/", description: "Geostatistics software" }],
        prerequisites: ["math-mining-2", "geology-2"], relatedSubjects: ["mine-design", "mine-economics"]
      },
      {
        id: "mine-safety", name: "Mine Safety & Health", nameLatin: "Salus et Sanitas Minatoria", semester: 1, credits: 4, color: "#d06080", difficulty: 3, weeklyStudyHours: 6,
        description: "Mine hazard identification, risk assessment, safety management systems, and emergency planning.",
        whyItMatters: "Mining is inherently hazardous — safety management saves lives and is legally required.",
        examFormat: "Written exam (40%) + Case study analysis (30%) + Safety plan (30%)", hours: { lecture: 3, practice: 1, lab: 2 },
        topics: ["Hazard identification and risk assessment", "Safety management systems", "Ground control safety", "Ventilation and air quality", "Fire prevention and control", "Emergency preparedness", "Occupational health — dust, noise, vibration", "Incident investigation"],
        keyConcepts: ["Risk = Probability × Consequence", "Safety management systems integrate all safety activities", "Ground control prevents cave-ins and rockfalls", "Emergency plans must be practiced regularly"],
        highYieldFacts: ["Risk matrix: likelihood × severity = risk level", "Dust limits: respirable dust < 2 mg/m³", "Noise limit: 85 dB(A) for 8-hour exposure", "Emergency refuge: 24-hour air supply minimum"],
        studyTips: ["Study mine disaster case studies", "Practice risk assessment methods", "Develop a complete safety management plan"],
        keyTextbooks: ["Mine Health and Safety Management (Mitchell)"],
        onlineResources: [{ name: "MSHA", url: "https://www.msha.gov/", description: "Mine safety resources" }],
        prerequisites: ["mining-technology", "mine-ventilation"], relatedSubjects: ["environmental-mining"]
      },
      {
        id: "mine-economics", name: "Mining Economics & Feasibility", nameLatin: "Oeconomica Minatoria et Faisabilitas", semester: 2, credits: 4, color: "#40b0a0", difficulty: 3, weeklyStudyHours: 6,
        description: "Economic evaluation of mining projects, feasibility studies, and financial modeling.",
        whyItMatters: "Every mine must be economically viable — this course teaches you to evaluate whether a project should proceed.",
        examFormat: "Written exam (30%) + Feasibility study project (70%)", hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Cash flow analysis", "Net present value (NPV)", "Internal rate of return (IRR)", "Payback period", "Sensitivity analysis", "Risk analysis", "Feasibility study stages", "Mining finance and investment"],
        keyConcepts: ["NPV is the primary investment criterion", "Sensitivity analysis identifies key risk factors", "Feasibility studies progress through scoping, pre-feasibility, definitive", "Mining costs include capital, operating, and sustaining costs"],
        highYieldFacts: ["NPV = Σ(CFt / (1+r)^t)", "IRR: discount rate where NPV = 0", "Payback period: time to recover initial investment", "Typical mining discount rate: 8-12%"],
        studyTips: ["Build complete financial models", "Practice NPV and IRR calculations", "Study real feasibility studies"],
        keyTextbooks: ["Mining Economics and Strategy (Runge)"],
        onlineResources: [{ name: "Mining Data Solutions", url: "https://www.miningdatasolutions.com/", description: "Mining financial analysis" }],
        prerequisites: ["mine-design"], relatedSubjects: ["resource-estimation"]
      },
      {
        id: "environmental-mining", name: "Environmental Management in Mining", nameLatin: "Gestio Ambientalis in Minatura", semester: 2, credits: 4, color: "#4caf7c", difficulty: 3, weeklyStudyHours: 5,
        description: "Environmental impact assessment, water management, waste handling, and mine closure planning.",
        whyItMatters: "Mining has significant environmental impacts — responsible management is both ethical and legally required.",
        examFormat: "Written exam (30%) + EIA project (40%) + Presentation (30%)", hours: { lecture: 3, practice: 1, lab: 1 },
        topics: ["Environmental impact assessment", "Water quality and treatment", "Acid mine drainage", "Tailings dam design and management", "Mine closure and reclamation", "Biodiversity management", "Carbon footprint of mining", "Community engagement"],
        keyConcepts: ["Acid mine drainage is the most persistent mining environmental problem", "Tailings dams are the largest structures on earth", "Mine closure must be planned from the start", "Community engagement is essential for social license"],
        highYieldFacts: ["AMD: oxidation of pyrite produces sulfuric acid", "Tailings: typically 99% water and 1% solids (at deposition)", "Mine closure cost: 5-15% of total mine life cost", "Reclamation bond ensures financial assurance"],
        studyTips: ["Study acid mine drainage prevention methods", "Practice EIA methodology", "Visit reclaimed mine sites"],
        keyTextbooks: ["Environmental Aspects of Mining (Nirode)"],
        onlineResources: [{ name: "ICMM", url: "https://www.icmm.com/", description: "Mining sustainability resources" }],
        prerequisites: ["mineral-processing", "mine-safety"], relatedSubjects: ["mine-design"]
      },
      {
        id: "rock-mech-2", name: "Rock Mechanics & Ground Control", nameLatin: "Mechanica Rupium et Controlle Terrae", semester: 2, credits: 5, color: "#4a90d9", difficulty: 4, weeklyStudyHours: 7,
        description: "Advanced rock mechanics — numerical modeling, slope stability, underground excavation design.",
        whyItMatters: "Advanced rock mechanics prevents ground failures — protecting lives and equipment in mines.",
        examFormat: "Written exam (40%) + Numerical modeling project (40%) + Lab (20%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Numerical modeling — FEM, FDM, DEM", "Slope stability analysis", "Pillar design and room layout", "Excavation design", "Monitoring systems", "Rock burst prediction and prevention", "Time-dependent behavior of rock"],
        keyConcepts: ["Numerical modeling simulates complex rock behavior", "Slope stability prevents open pit failures", "Pillar design balances recovery and safety", "Monitoring provides early warning of instability"],
        highYieldFacts: ["FOS > 1.3 for permanent slopes", "Pillar strength: SP = σci·(0.778 + 0.222·w/h)", "Factor of safety: FOS = Strength / Demand", "Sensitivity analysis identifies critical parameters"],
        studyTips: ["Learn FLAC or Phase2 numerical modeling", "Practice slope stability calculations", "Study real slope failure case studies"],
        keyTextbooks: ["Rock Slope Engineering (Hoek, Bray)"],
        onlineResources: [{ name: "Itasca", url: "https://www.itascacg.com/", description: "Numerical modeling software" }],
        prerequisites: ["rock-mechanics"], relatedSubjects: ["mine-design", "mine-safety"]
      }
    ]
  },
  4: {
    title: "Professional Practice & Thesis",
    subtitle: "Year 4 — Advanced Topics, Professional Skills & Graduation Research",
    description: "Complete your mining engineering education with specialized topics and your graduation thesis.",
    credits: 60,
    survivalTips: [
      "Your thesis should address a real mining problem",
      "Professional practice connects theory to industry",
      "Start networking with mining companies",
      "Consider which specialization appeals most to you",
      "Build a portfolio of your best work"
    ],
    subjects: [
      {
        id: "advanced-mining", name: "Advanced Mining Methods", nameLatin: "Methodi Minatorii Avanzati", semester: 1, credits: 4, color: "#d08040", difficulty: 4, weeklyStudyHours: 6,
        description: "Specialized mining methods — block caving, in-situ leaching, deep mining, and automation.",
        whyItMatters: "Advanced mining methods access deeper and lower-grade deposits — the future of mining.",
        examFormat: "Written exam (40%) + Research project (60%)", hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Block and panel caving", "In-situ leaching", "Deep mining challenges", "Automation and remote operation", "Underground mining equipment", "Mine digitization and IoT", "Artificial intelligence in mining"],
        keyConcepts: ["Block caving exploits natural rock fracturing", "In-situ leaching avoids conventional mining", "Deep mining faces extreme stress and heat", "Automation improves safety and productivity"],
        studyTips: ["Study cutting-edge mining operations", "Research automation technologies", "Understand deep mining challenges"],
        keyTextbooks: ["SME Mining Engineering Handbook"],
        onlineResources: [{ name: "Mining Technology", url: "https://www.mining-technology.com/", description: "Mining industry news" }],
        prerequisites: ["mining-technology", "rock-mechanics"], relatedSubjects: ["thesis-mining"]
      },
      {
        id: "metallurgy", name: "Extractive Metallurgy", nameLatin: "Metallurgia Extractiva", semester: 1, credits: 4, color: "#d06080", difficulty: 4, weeklyStudyHours: 6,
        description: "Pyrometallurgy, hydrometallurgy, and electrometallurgy — extracting metals from ores.",
        whyItMatters: "Metallurgy completes the mining value chain — from ore to refined metal.",
        examFormat: "Written exam (50%) + Lab work (30%) + Project (20%)", hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Pyrometallurgy — smelting and refining", "Hydrometallurgy — leaching and cementation", "Electrometallurgy — electrorefining", "Extractive process flowsheets", "Refining and purification", "Recycling and secondary recovery"],
        keyConcepts: ["Different extraction methods suit different metals", "Process flowsheets integrate all extraction steps", "Recycling is increasingly important for sustainability"],
        studyTips: ["Understand process chemistry", "Study metal extraction flowsheets", "Practice process calculations"],
        keyTextbooks: ["Extractive Metallurgy of Metals (Rao)"],
        onlineResources: [{ name: "TMS", url: "https://www.tms.org/", description: "Minerals, metals and materials" }],
        prerequisites: ["mineral-processing", "general-chem-mining"], relatedSubjects: ["mineral-processing"]
      },
      {
        id: "project-management-mining", name: "Mining Project Management", nameLatin: "Gestio Projectorum Minatoria", semester: 2, credits: 3, color: "#40b0a0", difficulty: 2, weeklyStudyHours: 4,
        description: "Project planning, scheduling, risk management, and stakeholder engagement for mining projects.",
        whyItMatters: "Mining projects are complex and capital-intensive — effective management is essential for success.",
        examFormat: "Written exam (40%) + Group project (60%)", hours: { lecture: 2, practice: 2, lab: 0 },
        topics: ["Project life cycle", "Scheduling and cost control", "Risk management", "Stakeholder engagement", "Contract management", "Mining community relations"],
        keyConcepts: ["Mining projects have long development timelines", "Risk management is critical for capital-intensive projects", "Community engagement maintains social license"],
        studyTips: ["Study real mining project case studies", "Practice project scheduling", "Understand stakeholder management"],
        keyTextbooks: ["Mining Project Management (Smit)"],
        onlineResources: [{ name: "PMC", url: "https://www.pmi.org/", description: "Project management resources" }],
        prerequisites: [], relatedSubjects: ["mine-economics"]
      },
      {
        id: "elective-mining-1", name: "Technical Elective I", nameLatin: "Electivum I", semester: 1, credits: 4, color: "#8a6cc8", difficulty: 3, weeklyStudyHours: 5,
        description: "Specialized topics — coal mining, hard rock mining, or mineral economics.",
        whyItMatters: "Electives let you specialize in your area of interest.",
        examFormat: "Depends on chosen elective", hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Coal mining methods and methane management", "Hard rock mining optimization", "Mineral economics and commodity markets", "Mining automation and AI"],
        keyConcepts: ["Specialization deepens expertise", "Industry trends shape mining practice", "Technology is transforming mining"],
        studyTips: ["Choose electives aligned with career goals", "Research industry trends", "Network with mining professionals"],
        keyTextbooks: ["Depends on chosen elective"],
        onlineResources: [{ name: "Mining.com", url: "https://www.mining.com/", description: "Mining industry news" }],
        prerequisites: [], relatedSubjects: ["elective-mining-2"]
      },
      {
        id: "elective-mining-2", name: "Technical Elective II", nameLatin: "Electivum II", semester: 2, credits: 4, color: "#8a6cc8", difficulty: 3, weeklyStudyHours: 5,
        description: "Additional specialization — groundwater in mining, mining geomechanics, or sustainable mining.",
        whyItMatters: "Deepens your expertise and prepares you for specialized career opportunities.",
        examFormat: "Depends on chosen elective", hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Groundwater management in mines", "Advanced geomechanics applications", "Sustainable mining practices", "Mine rehabilitation ecology"],
        keyConcepts: ["Groundwater affects mine stability and environment", "Advanced geomechanics prevents failures", "Sustainability is increasingly important"],
        studyTips: ["Apply elective knowledge to thesis", "Study cutting-edge practices", "Build portfolio of specialized work"],
        keyTextbooks: ["Depends on chosen elective"],
        onlineResources: [{ name: "IMWA", url: "https://www.imwa.info/", description: "International Mine Water Association" }],
        prerequisites: [], relatedSubjects: ["thesis-mining"]
      },
      {
        id: "engineering-ethics-mining", name: "Mining Ethics & Professional Practice", nameLatin: "Ethica Minatoria et Praxis", semester: 2, credits: 3, color: "#e8a840", difficulty: 2, weeklyStudyHours: 3,
        description: "Professional ethics, mining regulations, community engagement, and social responsibility.",
        whyItMatters: "Mining professionals have ethical obligations to communities, workers, and the environment.",
        examFormat: "Written exam (50%) + Case study analysis (50%)", hours: { lecture: 2, practice: 1, lab: 0 },
        topics: ["Mining ethics codes", "Environmental regulations", "Community engagement", "Indigenous rights", "Social license to operate", "Post-mining land use"],
        keyConcepts: ["Social license is essential for mining operations", "Environmental regulations protect ecosystems", "Ethical practice builds community trust"],
        studyTips: ["Study mining disaster case studies", "Analyze community engagement strategies", "Understand regulatory frameworks"],
        keyTextbooks: ["Mining Ethics (Singer)"],
        onlineResources: [{ name: "ICMM", url: "https://www.icmm.com/", description: "Mining sustainability principles" }],
        prerequisites: [], relatedSubjects: ["environmental-mining"]
      },
      {
        id: "thesis-mining", name: "Bachelor Thesis Research", nameLatin: "Thesis Bacalaureatus", semester: 2, credits: 8, color: "#d06080", difficulty: 4, weeklyStudyHours: 10,
        description: "Independent research project under faculty supervision — literature review, methodology, analysis, and thesis writing.",
        whyItMatters: "Your thesis demonstrates your ability to conduct independent mining engineering research.",
        examFormat: "Thesis document (60%) + Defense (40%)", hours: { lecture: 1, practice: 0, lab: 0 },
        topics: ["Research methodology", "Literature review", "Data collection and analysis", "Technical writing", "Oral defense"],
        keyConcepts: ["A thesis must address a specific mining problem", "Research methodology must be rigorous", "Clear communication is essential"],
        studyTips: ["Choose a relevant and interesting topic", "Meet regularly with your advisor", "Start early and keep a research journal"],
        keyTextbooks: ["How to Write a Better Thesis (Evans)"],
        onlineResources: [{ name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic literature search" }],
        prerequisites: [], relatedSubjects: []
      }
    ]
  }
};
