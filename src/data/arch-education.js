// ═══════════════════════════════════════════════════════════════════════════════
// Architecture & Civil Engineering — Educational Guide
// ═══════════════════════════════════════════════════════════════════════════════

export const ARCH_EDUCATIONAL_GUIDE = {
  "math-arch-1": {
    overview: "Mathematics I builds the analytical foundation for structural design, surveying, and environmental calculations.",
    priorities: [
      { topic: "Calculus fundamentals", level: "Critical", why: "Essential for structural analysis and optimization" },
      { topic: "Linear algebra basics", level: "Critical", why: "Required for structural matrix analysis" },
      { topic: "Analytic geometry", level: "High", why: "Describes spatial relationships in design" },
      { topic: "Problem-solving techniques", level: "High", why: "Core skill for all engineering courses" },
      { topic: "Statistical thinking", level: "Medium", why: "Analyze material test data and survey measurements" }
    ],
    keyConcepts: ["Calculus provides optimization and analysis tools", "Linear algebra solves systems of equations", "Geometry describes spatial relationships"],
    examFocus: "Calculus problems, matrix operations, and applied geometry.",
    commonMistakes: ["Forgetting chain rule in differentiation", "Sign errors in integration", "Confusing matrix multiplication order"],
    studyApproach: "Practice problems daily. Connect math to structural applications."
  },
  "physics-arch": {
    overview: "Engineering Physics explains how structures carry loads, how heat moves through buildings, and how earthquakes affect structures.",
    priorities: [
      { topic: "Force equilibrium", level: "Critical", why: "Foundation of all structural analysis" },
      { topic: "Stress and strain", level: "Critical", why: "Describes material behavior under load" },
      { topic: "Thermal effects", level: "High", why: "Temperature changes affect building materials" },
      { topic: "Wave motion", level: "Medium", why: "Relevant for acoustics and seismic design" }
    ],
    keyConcepts: ["Force equilibrium governs stability", "Material properties determine structural behavior", "Thermal expansion affects buildings"],
    examFocus: "Force analysis, material properties, and thermal calculations.",
    commonMistakes: ["Incomplete free body diagrams", "Confusing stress and strain", "Wrong unit conversions"],
    studyApproach: "Draw free body diagrams for every problem. Connect physics to building behavior."
  },
  "arch-drawing": {
    overview: "Architectural Drawing & CAD teaches the primary communication tools for architects.",
    priorities: [
      { topic: "Orthographic projection", level: "Critical", why: "Universal architectural drawing language" },
      { topic: "Perspective drawing", level: "High", why: "Creates realistic building visualization" },
      { topic: "CAD proficiency", level: "High", why: "Industry standard for design documentation" },
      { topic: "BIM fundamentals", level: "High", why: "Transforming the construction industry" }
    ],
    keyConcepts: ["Drawing communicates design intent", "BIM integrates all building information", "Scale is fundamental to architectural drawings"],
    examFocus: "Drawing problems, projection exercises, and CAD projects.",
    commonMistakes: ["Incorrect scale interpretation", "Confusing projection angles", "Poor linework quality"],
    studyApproach: "Practice sketching daily. Learn CAD shortcuts. Study real architectural drawings."
  },
  "intro-architecture": {
    overview: "Introduction to Architecture provides the cultural and theoretical foundation for design.",
    priorities: [
      { topic: "Design principles", level: "Critical", why: "Foundation for all design work" },
      { topic: "Architectural history", level: "High", why: "Informs contemporary design decisions" },
      { topic: "Spatial composition", level: "High", why: "Core skill for architectural design" },
      { topic: "Sustainability", level: "Medium", why: "Essential modern design consideration" }
    ],
    keyConcepts: ["Architecture balances function, aesthetics, and structure", "Historical context informs design", "Sustainability is a design imperative"],
    examFocus: "Design theory, historical analysis, and spatial composition.",
    commonMistakes: ["Neglecting cultural context", "Overlooking functional requirements", "Ignoring sustainability"],
    studyApproach: "Visit significant buildings. Read architectural criticism. Build a visual library."
  },
  "general-chemistry-arch": {
    overview: "General Chemistry explains construction material behavior, corrosion, and environmental impacts.",
    priorities: [
      { topic: "Corrosion chemistry", level: "Critical", why: "Degrades steel structures over time" },
      { topic: "Cement chemistry", level: "Critical", why: "Concrete is the most used construction material" },
      { topic: "Material interactions", level: "High", why: "Prevent material compatibility issues" },
      { topic: "Environmental chemistry", level: "Medium", why: "Guides sustainable material selection" }
    ],
    keyConcepts: ["Corrosion is the main degradation mechanism", "Cement hydration creates concrete strength", "Material selection affects durability"],
    examFocus: "Corrosion analysis, material properties, and environmental impact.",
    commonMistakes: ["Confusing corrosion mechanisms", "Ignoring material compatibility", "Forgetting environmental effects"],
    studyApproach: "Connect chemistry to construction materials. Understand corrosion prevention."
  },
  "math-arch-2": {
    overview: "Mathematics II provides ODEs and numerical methods for structural vibration and thermal analysis.",
    priorities: [
      { topic: "Ordinary differential equations", level: "Critical", why: "Model structural vibrations and thermal behavior" },
      { topic: "Numerical methods", level: "High", why: "Solve complex structural problems" },
      { topic: "Multivariable calculus", level: "High", why: "Describes 3D structural behavior" },
      { topic: "Statistics", level: "Medium", why: "Analyze material test data" }
    ],
    keyConcepts: ["ODEs model dynamic structural response", "Numerical methods handle complex problems", "Statistics validates design assumptions"],
    examFocus: "ODE solving, numerical implementations, and applied calculus.",
    commonMistakes: ["Incorrect ODE classification", "Numerical method convergence errors", "Statistical interpretation mistakes"],
    studyApproach: "Master ODEs. Use MATLAB for numerical verification. Connect to structural analysis."
  },
  "design-studio-1": {
    overview: "Design Studio I introduces the architectural design process through hands-on projects.",
    priorities: [
      { topic: "Design process", level: "Critical", why: "Systematic approach to creative problems" },
      { topic: "Site analysis", level: "Critical", why: "Context shapes design decisions" },
      { topic: "Spatial organization", level: "High", why: "Core architectural skill" },
      { topic: "Model making", level: "High", why: "Tests spatial relationships physically" }
    ],
    keyConcepts: ["Design is iterative exploration", "Site context informs design", "Models test spatial ideas", "Critique improves design quality"],
    examFocus: "Design projects, presentations, and portfolio development.",
    commonMistakes: ["Ignoring site context", "Skipping concept development", "Poor presentation preparation"],
    studyApproach: "Sketch daily. Visit buildings. Build models. Participate in design reviews."
  },
  "statics-arch": {
    overview: "Structural Statics is the foundation of all structural analysis — understanding force equilibrium in structures.",
    priorities: [
      { topic: "Free body diagrams", level: "Critical", why: "Essential first step for every structural problem" },
      { topic: "Shear and moment diagrams", level: "Critical", why: "Reveal internal forces for design" },
      { topic: "Truss analysis", level: "High", why: "Common structural system" },
      { topic: "Equilibrium equations", level: "High", why: "Foundation of structural mechanics" }
    ],
    keyConcepts: ["ΣF=0 and ΣM=0 solve equilibrium", "Shear and moment diagrams show internal forces", "Trusses carry loads axially"],
    examFocus: "Force equilibrium, internal force diagrams, and truss analysis.",
    commonMistakes: ["Incomplete FBDs", "Sign errors in moment diagrams", "Wrong truss method selection"],
    studyApproach: "Always draw complete FBDs. Practice shear and moment diagrams daily."
  },
  "mechanics-materials-1": {
    overview: "Mechanics of Materials determines whether structural elements can safely carry loads.",
    priorities: [
      { topic: "Bending stress", level: "Critical", why: "Beams are the most common structural element" },
      { topic: "Torsion", level: "Critical", why: "Shafts transmit torque in buildings" },
      { topic: "Deflection", level: "High", why: "Serviceability requirement for structures" },
      { topic: "Combined loading", level: "High", why: "Real structures experience multiple load types" }
    ],
    keyConcepts: ["σ = My/I (bending stress)", "Deflection depends on material and geometry", "Mohr's circle visualizes combined stresses"],
    examFocus: "Stress analysis, deflection calculations, and combined loading.",
    commonMistakes: ["Wrong moment of inertia formulas", "Incorrect Mohr's circle construction", "Forgetting deflection limits"],
    studyApproach: "Master Mohr's circle. Practice beam deflection. Draw stress elements."
  },
  "surveying": {
    overview: "Surveying is essential for site planning, construction layout, and terrain understanding.",
    priorities: [
      { topic: "Leveling", level: "Critical", why: "Establishes elevation references" },
      { topic: "Total station operation", level: "Critical", why: "Primary measurement instrument" },
      { topic: "Topographic mapping", level: "High", why: "Essential for site planning" },
      { topic: "GPS/GNSS", level: "Medium", why: "Modern positioning technology" }
    ],
    keyConcepts: ["Accurate measurements are critical", "Leveling establishes vertical control", "GPS provides global positioning"],
    examFocus: "Field measurements, data processing, and mapping.",
    commonMistakes: ["Instrument setup errors", "Coordinate system confusion", "Poor error propagation understanding"],
    studyApproach: "Practice field measurements regularly. Master total station operation."
  },
  "construction-materials": {
    overview: "Construction Materials covers the properties and applications of concrete, steel, timber, and masonry.",
    priorities: [
      { topic: "Concrete properties", level: "Critical", why: "Most widely used construction material" },
      { topic: "Steel grades and properties", level: "Critical", why: "Essential for structural design" },
      { topic: "Material testing", level: "High", why: "Validates design assumptions" },
      { topic: "Durability", level: "High", why: "Affects building lifespan" }
    ],
    keyConcepts: ["Concrete is strong in compression", "Steel provides ductility and strength", "Material testing validates design", "Durability affects lifecycle cost"],
    examFocus: "Material properties, testing methods, and selection criteria.",
    commonMistakes: ["Confusing material grades", "Ignoring durability considerations", "Wrong test interpretation"],
    studyApproach: "Perform lab testing. Understand mix design. Compare material properties."
  },
  "cad-bim": {
    overview: "CAD & BIM are the primary digital tools for architectural design and construction documentation.",
    priorities: [
      { topic: "Revit BIM modeling", level: "Critical", why: "Industry standard for building design" },
      { topic: "Construction documentation", level: "Critical", why: "Communicates design for construction" },
      { topic: "3D visualization", level: "High", why: "Communicates design to clients" },
      { topic: "BIM coordination", level: "High", why: "Prevents construction conflicts" }
    ],
    keyConcepts: ["BIM integrates all building information", "Parametric modeling enables design flexibility", "Documentation communicates construction requirements"],
    examFocus: "BIM modeling projects and construction documentation.",
    commonMistakes: ["Poor model organization", "Missing documentation standards", "Ignoring BIM coordination"],
    studyApproach: "Practice Revit daily. Build complete building models. Learn family creation."
  },
  "design-studio-2": {
    overview: "Design Studio II develops residential and site planning skills.",
    priorities: [
      { topic: "Residential design", level: "Critical", why: "Most common building type" },
      { topic: "Site planning", level: "Critical", why: "Connects building to landscape" },
      { topic: "Structural integration", level: "High", why: "Architecture and structure must work together" },
      { topic: "Sustainability", level: "High", why: "Modern design requirement" }
    ],
    keyConcepts: ["Design integrates all building systems", "Site planning responds to context", "Sustainability reduces environmental impact"],
    examFocus: "Design projects and presentations.",
    commonMistakes: ["Ignoring site context", "Poor structural integration", "Neglecting sustainability"],
    studyApproach: "Study residential precedents. Integrate structural thinking. Use BIM for design."
  },
  "surveying-practice": {
    overview: "Surveying Practice & Geomatics covers advanced surveying and GIS for site planning.",
    priorities: [
      { topic: "GIS fundamentals", level: "Critical", why: "Spatial analysis for site planning" },
      { topic: "Control surveying", level: "High", why: "Provides reference framework" },
      { topic: "Construction layout", level: "High", why: "Transfers design to ground" },
      { topic: "Deformation monitoring", level: "Medium", why: "Ensures structural safety" }
    ],
    keyConcepts: ["GIS integrates spatial data", "Control networks provide reference", "Construction layout transfers design to reality"],
    examFocus: "GIS projects, field work, and data processing.",
    commonMistakes: ["Coordinate system errors", "Poor GIS data management", "Inaccurate field measurements"],
    studyApproach: "Master GIS software. Practice construction layout. Understand coordinate systems."
  },
  "structural-analysis": {
    overview: "Structural Analysis determines internal forces in buildings — essential for safe design.",
    priorities: [
      { topic: "Indeterminate structures", level: "Critical", why: "Most real structures are indeterminate" },
      { topic: "Moment distribution", level: "Critical", why: "Powerful hand calculation method" },
      { topic: "Deflection methods", level: "High", why: "Check serviceability requirements" },
      { topic: "Structural software", level: "High", why: "Industry standard for analysis" }
    ],
    keyConcepts: ["Indeterminacy requires compatibility conditions", "Moment distribution iterates to equilibrium", "Matrix methods enable computer analysis"],
    examFocus: "Indeterminate structure analysis and software applications.",
    commonMistakes: ["Incorrect moment distribution setup", "Wrong stiffness assumptions", "Over-reliance on software"],
    studyApproach: "Master moment distribution. Validate software with hand calculations."
  },
  "reinforced-concrete": {
    overview: "Reinforced Concrete Design is the most important structural design course — concrete is everywhere.",
    priorities: [
      { topic: "Flexural design", level: "Critical", why: "Beams and slabs are fundamental elements" },
      { topic: "Shear design", level: "Critical", why: "Prevents sudden diagonal failure" },
      { topic: "Column design", level: "High", why: "Supports vertical loads in every building" },
      { topic: "Detailing", level: "High", why: "Ensures proper load transfer" }
    ],
    keyConcepts: ["Concrete carries compression, steel carries tension", "Shear reinforcement prevents brittle failure", "Detailing ensures structural integrity"],
    examFocus: "Beam, slab, and column design with proper detailing.",
    commonMistakes: ["Wrong reinforcement ratio checks", "Inadequate shear reinforcement", "Poor detailing at connections"],
    studyApproach: "Master Whitney stress block. Practice beam and slab design. Study real details."
  },
  "steel-structures": {
    overview: "Steel Structures Design covers the design of tension, compression, and flexural steel members.",
    priorities: [
      { topic: "Beam design", level: "Critical", why: "Steel beams are common in buildings" },
      { topic: "Column design", level: "Critical", why: "Buckling governs slender columns" },
      { topic: "Connection design", level: "High", why: "Connections transfer all forces" },
      { topic: "Buckling modes", level: "High", why: "Governs compression member capacity" }
    ],
    keyConcepts: ["Steel is ductile and strong", "Buckling limits column capacity", "Connections are critical design elements"],
    examFocus: "Member design and connection design problems.",
    commonMistakes: ["Ignoring lateral-torsional buckling", "Wrong effective length factors", "Inadequate connection design"],
    studyApproach: "Practice beam and column design. Learn connection types. Study both Eurocode and AISC."
  },
  "geotechnical-engineering": {
    overview: "Geotechnical Engineering determines whether the ground can support your building design.",
    priorities: [
      { topic: "Effective stress", level: "Critical", why: "Key concept governing all soil behavior" },
      { topic: "Bearing capacity", level: "Critical", why: "Determines foundation sizing" },
      { topic: "Settlement", level: "High", why: "Affects building serviceability" },
      { topic: "Slope stability", level: "Medium", why: "Prevents landslides and failures" }
    ],
    keyConcepts: ["Effective stress: σ' = σ - u", "Bearing capacity determines foundation size", "Settlement must be controlled"],
    examFocus: "Bearing capacity, settlement, and foundation design calculations.",
    commonMistakes: ["Confusing total and effective stress", "Wrong bearing capacity formula application", "Ignoring consolidation settlement"],
    studyApproach: "Master effective stress. Practice bearing capacity. Study soil test reports."
  },
  "environmental-engineering": {
    overview: "Environmental Engineering protects public health and the environment through sustainable design.",
    priorities: [
      { topic: "Water treatment", level: "Critical", why: "Provides safe drinking water" },
      { topic: "Environmental impact assessment", level: "High", why: "Required for construction projects" },
      { topic: "Green building standards", level: "High", why: "Modern design requirement" },
      { topic: "Waste management", level: "Medium", why: "Reduces environmental impact" }
    ],
    keyConcepts: ["Treatment processes remove contaminants", "EIA evaluates project environmental effects", "Green standards reduce building footprint"],
    examFocus: "Treatment processes, EIA methodology, and sustainable design.",
    commonMistakes: ["Ignoring environmental regulations", "Overlooking waste management", "Not considering long-term impacts"],
    studyApproach: "Understand treatment process flows. Study environmental regulations. Connect to sustainable design."
  },
  "timber-structures": {
    overview: "Timber & Masonry Structures covers traditional and modern design of these materials.",
    priorities: [
      { topic: "Timber beam design", level: "Critical", why: "Common structural element" },
      { topic: "Masonry wall design", level: "Critical", why: "Widely used in Bosnia" },
      { topic: "Connections", level: "High", why: "Critical in timber construction" },
      { topic: "Seismic considerations", level: "High", why: "Important in seismically active regions" }
    ],
    keyConcepts: ["Timber is anisotropic", "Masonry is strong in compression", "Connections are critical in timber"],
    examFocus: "Beam design, wall design, and connection problems.",
    commonMistakes: ["Ignoring timber moisture effects", "Inadequate seismic detailing", "Wrong material property values"],
    studyApproach: "Study traditional Bosnian construction. Practice connection design."
  },
  "design-studio-3": {
    overview: "Design Studio III tackles complex public buildings and urban design.",
    priorities: [
      { topic: "Public building design", level: "Critical", why: "Serves community needs" },
      { topic: "Urban context", level: "Critical", why: "Buildings exist in urban fabric" },
      { topic: "Technical integration", level: "High", why: "All systems must work together" },
      { topic: "Code compliance", level: "High", why: "Legal requirement" }
    ],
    keyConcepts: ["Public buildings respond to community needs", "Urban context shapes design", "Technical integration ensures performance"],
    examFocus: "Comprehensive design projects and presentations.",
    commonMistakes: ["Ignoring urban context", "Poor technical integration", "Incomplete code compliance"],
    studyApproach: "Study public building precedents. Integrate all disciplines. Prepare thorough documentation."
  },
  "structural-dynamics": {
    overview: "Structural Dynamics & Seismic Design is critical for building safety in earthquake-prone Bosnia.",
    priorities: [
      { topic: "SDOF dynamics", level: "Critical", why: "Foundation of structural dynamics" },
      { topic: "Seismic design codes", level: "Critical", why: "Legal requirement for buildings" },
      { topic: "Response spectra", level: "High", why: "Characterizes ground shaking" },
      { topic: "Ductility", level: "High", why: "Allows survival during earthquakes" }
    ],
    keyConcepts: ["Natural frequency determines seismic response", "Ductility allows energy dissipation", "Seismic codes ensure life safety"],
    examFocus: "Dynamic analysis and seismic design calculations.",
    commonMistakes: ["Wrong natural period calculation", "Ignoring P-delta effects", "Inadequate ductile detailing"],
    studyApproach: "Master SDOF dynamics. Study Eurocode 8. Analyze earthquake case studies."
  },
  "foundation-design": {
    overview: "Foundation Design transfers building loads to the ground safely.",
    priorities: [
      { topic: "Shallow foundation design", level: "Critical", why: "Most common foundation type" },
      { topic: "Pile design", level: "Critical", why: "Essential for difficult soils" },
      { topic: "Settlement control", level: "High", why: "Prevents structural damage" },
      { topic: "Retaining wall design", level: "Medium", why: "Resists lateral earth pressure" }
    ],
    keyConcepts: ["Foundation type depends on soil and loads", "Piles transfer loads to deeper layers", "Settlement must be controlled"],
    examFocus: "Foundation sizing, pile design, and settlement calculations.",
    commonMistakes: ["Wrong soil parameter selection", "Ignoring group effects for piles", "Inadequate settlement checks"],
    studyApproach: "Study soil investigation reports. Practice foundation sizing. Understand pile testing."
  },
  "building-services": {
    overview: "Building Services & MEP covers the mechanical, electrical, and plumbing systems essential for modern buildings.",
    priorities: [
      { topic: "HVAC design", level: "Critical", why: "Maintains occupant comfort" },
      { topic: "Electrical distribution", level: "Critical", why: "Powers all building systems" },
      { topic: "Fire protection", level: "High", why: "Saves lives and property" },
      { topic: "Building automation", level: "Medium", why: "Optimizes energy use" }
    ],
    keyConcepts: ["HVAC maintains thermal comfort", "Electrical systems distribute power safely", "Fire protection is life safety critical"],
    examFocus: "System design principles and coordination.",
    commonMistakes: ["Poor system coordination", "Ignoring code requirements", "Inadequate load calculations"],
    studyApproach: "Understand system coordination. Study building codes. Practice load calculations."
  },
  "sustainable-design": {
    overview: "Sustainable Design reduces the environmental impact of buildings through smart design strategies.",
    priorities: [
      { topic: "Passive design strategies", level: "Critical", why: "Reduce energy demand" },
      { topic: "Energy modeling", level: "High", why: "Quantifies energy performance" },
      { topic: "Green certifications", level: "High", why: "Industry standard frameworks" },
      { topic: "Life cycle assessment", level: "Medium", why: "Evaluates total environmental impact" }
    ],
    keyConcepts: ["Passive design reduces energy demand", "Renewable energy reduces operational carbon", "LCA evaluates total environmental impact"],
    examFocus: "Design strategies, energy calculations, and certification requirements.",
    commonMistakes: ["Focusing only on operational energy", "Ignoring embodied carbon", "Not considering local climate"],
    studyApproach: "Study LEED/BREEAM standards. Practice energy modeling. Analyze green building case studies."
  },
  "project-management-arch": {
    overview: "Construction Management ensures projects are delivered on time and within budget.",
    priorities: [
      { topic: "Scheduling (CPM)", level: "Critical", why: "Identifies project timeline" },
      { topic: "Cost estimation", level: "Critical", why: "Controls project budget" },
      { topic: "Quality management", level: "High", why: "Ensures construction quality" },
      { topic: "Safety management", level: "High", why: "Protects workers on site" }
    ],
    keyConcepts: ["CPM identifies critical path", "Cost estimation requires construction knowledge", "Safety management is legally required"],
    examFocus: "Scheduling, cost estimation, and project management principles.",
    commonMistakes: ["Optimistic time estimates", "Ignoring risk factors", "Poor communication"],
    studyApproach: "Study real construction schedules. Practice cost estimation. Understand contracts."
  },
  "ethics-arch": {
    overview: "Professional Ethics & Building Codes ensures practitioners prioritize public safety.",
    priorities: [
      { topic: "Building codes", level: "Critical", why: "Legal requirement for all construction" },
      { topic: "Professional liability", level: "Critical", why: "Practitioners bear legal responsibility" },
      { topic: "Ethical decision-making", level: "High", why: "Guides professional conduct" },
      { topic: "Licensing requirements", level: "Medium", why: "Demonstrates competence" }
    ],
    keyConcepts: ["Building codes ensure minimum safety", "Professional liability holds practitioners accountable", "Ethical practice prioritizes public safety"],
    examFocus: "Code interpretation, ethical case studies, and liability issues.",
    commonMistakes: ["Ignoring code requirements", "Confusing liability boundaries", "Not documenting decisions"],
    studyApproach: "Study relevant building codes. Analyze disaster case studies. Understand licensing."
  },
  "design-studio-4": {
    overview: "Design Studio IV is the culminating design experience integrating all skills.",
    priorities: [
      { topic: "Comprehensive design", level: "Critical", why: "Integrates all building systems" },
      { topic: "Technical documentation", level: "Critical", why: "Communicates construction requirements" },
      { topic: "Code compliance", level: "High", why: "Legal requirement" },
      { topic: "Presentation skills", level: "High", why: "Essential for professional practice" }
    ],
    keyConcepts: ["Comprehensive design integrates all disciplines", "Documentation communicates design intent", "Presentation conveys design value"],
    examFocus: "Complete design projects with full documentation.",
    commonMistakes: ["Starting too late", "Poor coordination between disciplines", "Inadequate documentation"],
    studyApproach: "Start early. Coordinate all systems. Document thoroughly. Practice presentations."
  },
  "thesis-project-arch": {
    overview: "Graduation Project demonstrates your ability to independently create a complete architectural project.",
    priorities: [
      { topic: "Design development", level: "Critical", why: "Core of the graduation project" },
      { topic: "Technical documentation", level: "Critical", why: "Communicates construction requirements" },
      { topic: "Research methodology", level: "High", why: "Informs design decisions" },
      { topic: "Defense preparation", level: "High", why: "Demonstrates professional knowledge" }
    ],
    keyConcepts: ["Graduation project demonstrates comprehensive competence", "Research informs design", "Defense tests professional knowledge"],
    examFocus: "Complete design project with defense.",
    commonMistakes: ["Choosing overly ambitious scope", "Poor time management", "Inadequate defense preparation"],
    studyApproach: "Choose meaningful site and program. Integrate all disciplines. Document thoroughly. Prepare impressive presentation."
  }
};
