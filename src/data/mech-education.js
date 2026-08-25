// ═══════════════════════════════════════════════════════════════════════════════
// Mechanical Engineering — Educational Guide for All Subjects
// ═══════════════════════════════════════════════════════════════════════════════

export const MECH_EDUCATIONAL_GUIDE = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "math-mech-1": {
    overview: "Mathematics for Mechanical Engineers I builds the calculus foundation for all engineering analysis — from stress calculations to thermal modeling.",
    priorities: [
      { topic: "Derivatives and optimization", level: "Critical", why: "Used in every ME analysis for rates of change, velocity, and finding optimal values" },
      { topic: "Integration techniques", level: "Critical", why: "Computing work, energy, moment of inertia, and center of mass requires integration" },
      { topic: "Differential equations", level: "High", why: "Model dynamic systems — vibrations, heat transfer, fluid flow" },
      { topic: "Trigonometric identities", level: "High", why: "Essential for structural analysis and oscillation problems" },
      { topic: "Multivariable calculus", level: "Medium", why: "Required for heat transfer, fluid mechanics, and FEA" }
    ],
    keyConcepts: [
      "Derivatives represent rates of change — velocity, acceleration, strain rate",
      "Integrals accumulate quantities — work, energy, center of mass",
      "Differential equations describe how systems evolve over time",
      "Optimization finds maximum efficiency and minimum stress",
      "Taylor series approximate complex functions for engineering analysis"
    ],
    examFocus: "Optimization problems, integration techniques, solving ODEs, and applying calculus to mechanical systems.",
    commonMistakes: [
      "Forgetting the chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x)",
      "Mixing up integration by parts UVW assignment",
      "Not checking boundary conditions when solving differential equations",
      "Confusing convergence of series with the actual function value"
    ],
    studyApproach: "Practice 10+ problems daily. Connect every concept to a mechanical application. Use Desmos for visualization."
  },
  "physics-mech": {
    overview: "Engineering Physics provides the fundamental laws governing all mechanical systems — from static bridges to moving engines.",
    priorities: [
      { topic: "Newton's laws and free body diagrams", level: "Critical", why: "Foundation of all structural and dynamic analysis" },
      { topic: "Rotational dynamics", level: "Critical", why: "Gears, motors, and any rotating component require rotational analysis" },
      { topic: "Energy conservation", level: "High", why: "Provides scalar alternative to vector force analysis" },
      { topic: "Thermodynamics introduction", level: "High", why: "Foundation for engines, power systems, and heat transfer" },
      { topic: "Wave motion and oscillations", level: "Medium", why: "Connects to vibrations and structural dynamics" }
    ],
    keyConcepts: [
      "Newton's three laws govern all mechanical motion",
      "Conservation of energy applies to all engineering systems",
      "Rotational analogs: torque = force, moment of inertia = mass",
      "Thermodynamics governs energy conversion in engines",
      "Material properties determine structural behavior"
    ],
    examFocus: "Force analysis, energy conservation, rotational dynamics, and thermodynamic calculations.",
    commonMistakes: [
      "Confusing mass and weight",
      "Forgetting to include all forces in free body diagrams",
      "Mixing up linear and rotational quantities",
      "Not converting units consistently",
      "Ignoring friction in energy problems"
    ],
    studyApproach: "Draw free body diagrams for every problem. Practice 5 physics problems daily. Use PhET simulations."
  },
  "eng-drawing": {
    overview: "Engineering Drawing & CAD teaches you to communicate design intent through technical drawings and computer-aided design tools.",
    priorities: [
      { topic: "Orthographic projection", level: "Critical", why: "Universal language for communicating 3D designs in 2D" },
      { topic: "Dimensioning and GD&T", level: "Critical", why: "Manufacturing requires precise specifications" },
      { topic: "3D CAD modeling", level: "High", why: "Industry uses CAD for all design work" },
      { topic: "Assembly drawings", level: "High", why: "Show how components fit together in complex machines" },
      { topic: "Bill of materials", level: "Medium", why: "Essential for manufacturing and procurement" }
    ],
    keyConcepts: [
      "Orthographic projection: front, top, and right-side views",
      "GD&T defines allowable manufacturing variation",
      "CAD enables precise digital design and simulation",
      "Assembly drawings show component relationships",
      "Bill of materials lists all parts for manufacturing"
    ],
    examFocus: "Drawing problems, projection exercises, GD&T applications, and CAD projects.",
    commonMistakes: [
      "Confusing 1st angle and 3rd angle projection",
      "Inconsistent dimensioning practices",
      "Not following standard tolerance symbols",
      "Drawing invisible lines as visible"
    ],
    studyApproach: "Practice sketching by hand before CAD. Learn keyboard shortcuts. Study real engineering drawings from manufacturers."
  },
  "programming-mech": {
    overview: "Programming for Engineers teaches MATLAB and Python — essential tools for numerical analysis, simulation, and automation.",
    priorities: [
      { topic: "Matrix operations", level: "Critical", why: "FEA and structural analysis use matrix methods extensively" },
      { topic: "Plotting and visualization", level: "High", why: "Engineering data requires clear visualization" },
      { topic: "Numerical methods basics", level: "High", why: "Solve problems without closed-form solutions" },
      { topic: "Control structures and functions", level: "High", why: "Implement engineering algorithms" },
      { topic: "File I/O and data processing", level: "Medium", why: "Log and analyze experimental data" }
    ],
    keyConcepts: [
      "MATLAB excels at matrix operations and engineering calculations",
      "Python with NumPy/SciPy is a free alternative",
      "Visualization helps understand engineering data",
      "Numerical methods solve problems beyond analytical capability",
      "Programming automates repetitive engineering calculations"
    ],
    examFocus: "Writing programs to solve engineering problems, numerical method implementations, and data visualization.",
    commonMistakes: [
      "Confusing element-wise and matrix operations in MATLAB",
      "Indexing errors (1-based in MATLAB vs 0-based in Python)",
      "Not vectorizing operations for efficiency",
      "Forgetting to initialize variables"
    ],
    studyApproach: "Write code every day. Start simple, build complexity. Build projects: beam calculator, gear ratio tool."
  },
  "general-chem-mech": {
    overview: "General Chemistry provides the chemical foundations for understanding materials, corrosion, coatings, and fuel processes.",
    priorities: [
      { topic: "Corrosion science", level: "Critical", why: "Corrosion is the enemy of mechanical structures" },
      { topic: "Phase diagrams", level: "Critical", why: "Predict material behavior at different temperatures" },
      { topic: "Chemical bonding and material properties", level: "High", why: "Understanding why materials behave as they do" },
      { topic: "Thermochemistry", level: "High", why: "Connects to thermodynamics and energy systems" },
      { topic: "Polymers and composites", level: "Medium", why: "Modern engineering materials" }
    ],
    keyConcepts: [
      "Chemical bonding determines material properties",
      "Corrosion mechanisms affect structural integrity",
      "Phase diagrams predict material behavior",
      "Thermodynamics determines reaction feasibility",
      "Polymers and composites are modern engineering materials"
    ],
    examFocus: "Corrosion analysis, phase diagram interpretation, stoichiometry, and thermochemistry calculations.",
    commonMistakes: [
      "Confusing corrosion mechanisms (galvanic vs crevice vs pitting)",
      "Misreading phase diagrams",
      "Incorrect stoichiometry calculations",
      "Not balancing redox equations properly"
    ],
    studyApproach: "Connect chemistry to materials science. Practice stoichiometry. Understand corrosion mechanisms — they're critical for ME."
  },
  "math-mech-2": {
    overview: "Mathematics for Mechanical Engineers II provides ODEs, linear algebra, and numerical methods essential for vibrations, heat transfer, and FEA.",
    priorities: [
      { topic: "Ordinary differential equations", level: "Critical", why: "Model vibrations, thermal response, and fluid flow" },
      { topic: "Eigenvalue problems", level: "Critical", why: "Determine natural frequencies and buckling loads" },
      { topic: "Laplace transform", level: "High", why: "Solve ODEs algebraically for control and vibration analysis" },
      { topic: "Vector calculus", level: "High", why: "Language of heat transfer and fluid mechanics" },
      { topic: "Numerical methods", level: "Medium", why: "Solve problems without analytical solutions" }
    ],
    keyConcepts: [
      "Eigenvalues reveal natural frequencies of vibrating systems",
      "Vector calculus describes heat flow and fluid flow",
      "ODEs model dynamic mechanical systems",
      "Laplace transforms solve differential equations algebraically",
      "Numerical methods handle complex real-world problems"
    ],
    examFocus: "ODE solving, eigenvalue problems, Laplace transforms, and numerical method implementations.",
    commonMistakes: [
      "Confusing homogeneous and particular solutions",
      "Incorrect eigenvalue/eigenvector calculations",
      "Laplace transform sign errors",
      "Not checking boundary conditions for ODE solutions"
    ],
    studyApproach: "Master ODEs and eigenvalue problems. Use MATLAB for numerical verification. Connect to vibration and heat transfer."
  },
  "materials-science": {
    overview: "Introduction to Materials Science covers how material structure determines mechanical properties — essential for material selection in design.",
    priorities: [
      { topic: "Stress-strain behavior", level: "Critical", why: "Fundamental to all structural and machine design" },
      { topic: "Phase diagrams", level: "Critical", why: "Predict microstructure and select processing routes" },
      { topic: "Failure mechanisms", level: "High", why: "Understanding why components fail prevents future failures" },
      { topic: "Material selection", level: "High", why: "Choosing the right material for the right application" },
      { topic: "Composites and polymers", level: "Medium", why: "Modern lightweight materials for advanced applications" }
    ],
    keyConcepts: [
      "Crystal structure determines mechanical properties",
      "Phase diagrams predict microstructure at equilibrium",
      "Stress-strain curves reveal material behavior under load",
      "Fatigue is the most common failure mode",
      "Material selection balances performance, cost, and manufacturability"
    ],
    examFocus: "Phase diagram analysis, stress-strain interpretation, failure mechanism identification, and material selection.",
    commonMistakes: [
      "Confusing ductile and brittle fracture characteristics",
      "Misreading phase diagrams at different temperatures",
      "Not considering service conditions in material selection",
      "Ignoring fatigue in design calculations"
    ],
    studyApproach: "Study real stress-strain curves. Draw phase diagrams. Connect material properties to design applications. Use Ashby charts."
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "statics": {
    overview: "Statics is the foundation of structural analysis — understanding how forces create equilibrium in structures and machines.",
    priorities: [
      { topic: "Free body diagrams", level: "Critical", why: "Every mechanics problem starts with an FBD" },
      { topic: "Equilibrium equations", level: "Critical", why: "ΣF=0 and ΣM=0 solve any static problem" },
      { topic: "Truss analysis", level: "High", why: "Common structural system in bridges and buildings" },
      { topic: "Centroid and moment of inertia", level: "High", why: "Essential for bending stress calculations in strength of materials" },
      { topic: "Friction", level: "Medium", why: "Affects machine design and structural stability" }
    ],
    keyConcepts: [
      "ΣF = 0 and ΣM = 0 are the equilibrium conditions",
      "Free body diagrams are the essential first step",
      "Trusses carry loads only in tension or compression",
      "Moment of inertia determines resistance to bending",
      "Friction opposes motion — static vs kinetic"
    ],
    examFocus: "Force equilibrium problems, truss analysis, centroid/moment of inertia calculations, and friction problems.",
    commonMistakes: [
      "Incomplete free body diagrams missing reaction forces",
      "Sign errors in moment calculations",
      "Confusing method of joints with method of sections",
      "Not choosing the best point for moment equilibrium"
    ],
    studyApproach: "Always draw a complete FBD first. Practice 5 problems daily. Check results make physical sense."
  },
  "dynamics": {
    overview: "Dynamics describes how machines and mechanisms move — from simple linkages to complex robotic systems.",
    priorities: [
      { topic: "Newton's second law applications", level: "Critical", why: "F=ma governs all mechanical motion analysis" },
      { topic: "Work-energy method", level: "Critical", why: "Scalar approach for velocity/displacement problems" },
      { topic: "Impulse-momentum", level: "High", why: "Handles impact and collision problems" },
      { topic: "Rigid body rotation", level: "High", why: "Gears, motors, and flywheels require rotational analysis" },
      { topic: "Vibration introduction", level: "Medium", why: "Foundation for mechanical vibrations course" }
    ],
    keyConcepts: [
      "F = ma applies to every moving component",
      "Work-energy provides scalar alternative to vector equations",
      "Angular momentum is conserved when no external torque acts",
      "Simple harmonic motion models vibrations",
      "Relative motion analysis handles complex mechanisms"
    ],
    examFocus: "Particle and rigid body kinetics, energy methods, momentum problems, and vibration fundamentals.",
    commonMistakes: [
      "Confusing linear and angular quantities",
      "Sign errors in work-energy calculations",
      "Not accounting for all forces doing work",
      "Incorrect moment of inertia for compound bodies"
    ],
    studyApproach: "Choose method based on what's given: forces → Newton, velocities → Energy, impacts → Momentum. Draw kinematic diagrams."
  },
  "thermodynamics-1": {
    overview: "Engineering Thermodynamics I governs all energy conversion — engines, power plants, refrigeration, and HVAC systems.",
    priorities: [
      { topic: "First Law analysis", level: "Critical", why: "Energy conservation is fundamental to all thermal systems" },
      { topic: "Second Law and entropy", level: "Critical", why: "Determines efficiency limits and irreversibility" },
      { topic: "Vapor and gas cycles", level: "High", why: "Rankine and Brayton cycles power modern power plants" },
      { topic: "Property tables and diagrams", level: "High", why: "Essential for solving any thermodynamics problem" },
      { topic: "Carnot cycle", level: "Medium", why: "Sets theoretical maximum efficiency" }
    ],
    keyConcepts: [
      "First Law: ΔU = Q - W (energy is conserved)",
      "Second Law: entropy of isolated system always increases",
      "Carnot efficiency sets the theoretical maximum",
      "Entropy quantifies irreversibility",
      "Thermodynamic cycles convert heat to work"
    ],
    examFocus: "First Law analysis, entropy calculations, cycle analysis, and property evaluation.",
    commonMistakes: [
      "Sign convention errors for Q and W",
      "Incorrectly reading steam tables",
      "Confusing adiabatic and isothermal processes",
      "Not applying second law to check feasibility"
    ],
    studyApproach: "Draw T-s and P-v diagrams for every problem. Learn steam table navigation. Master sign conventions."
  },
  "linear-algebra-mech": {
    overview: "Linear Algebra & Numerical Methods provide the mathematical tools for FEA, CFD, and structural analysis.",
    priorities: [
      { topic: "Matrix operations and systems", level: "Critical", why: "FEA solves large linear systems [K]{u}={F}" },
      { topic: "Eigenvalue problems", level: "Critical", why: "Determine natural frequencies and buckling loads" },
      { topic: "Numerical integration", level: "High", why: "Compute integrals without closed-form solutions" },
      { topic: "Root-finding methods", level: "High", why: "Solve nonlinear engineering equations" },
      { topic: "Curve fitting", level: "Medium", why: "Model experimental data for engineering analysis" }
    ],
    keyConcepts: [
      "Large linear systems arise in FEA and structural analysis",
      "Eigenvalues determine natural frequencies and buckling loads",
      "Numerical methods solve problems without analytical solutions",
      "Error analysis determines reliability of results",
      "MATLAB is the industry standard for engineering computation"
    ],
    examFocus: "Matrix operations, eigenvalue calculation, numerical method implementation, and error analysis.",
    commonMistakes: [
      "Incorrect matrix multiplication order",
      "Not checking convergence of iterative methods",
      "Confusing condition number with accuracy",
      "Implementing numerical methods with incorrect step sizes"
    ],
    studyApproach: "Practice matrix operations by hand first. Implement algorithms in MATLAB. Understand when each method is appropriate."
  },
  "fluid-mechanics": {
    overview: "Fluid Mechanics governs hydraulics, HVAC, aerodynamics, turbomachinery, and pipeline systems.",
    priorities: [
      { topic: "Bernoulli equation", level: "Critical", why: "Fundamental to nearly all fluid flow problems" },
      { topic: "Pipe flow and Moody chart", level: "Critical", why: "Essential for piping system design" },
      { topic: "Control volume analysis", level: "High", why: "Apply conservation laws to any fluid system" },
      { topic: "Boundary layers", level: "High", why: "Determine drag and heat transfer characteristics" },
      { topic: "Drag and lift", level: "Medium", why: "Critical for aerodynamics and vehicle design" }
    ],
    keyConcepts: [
      "Pressure varies with depth: P = ρgh",
      "Bernoulli: P + ½ρv² + ρgh = constant along streamline",
      "Reynolds number determines laminar vs turbulent flow",
      "Darcy-Weisbach equation governs pipe friction losses",
      "Boundary layer separation causes drag"
    ],
    examFocus: "Bernoulli applications, pipe flow calculations, control volume analysis, and boundary layer problems.",
    commonMistakes: [
      "Applying Bernoulli along a streamline with friction",
      "Using wrong friction factor from Moody chart",
      "Incorrect control volume selection",
      "Confusing laminar and turbulent flow regimes"
    ],
    studyApproach: "Master Bernoulli equation. Practice Moody chart reading. Draw control volumes for every problem."
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "strength-materials": {
    overview: "Strength of Materials determines whether structures and machine parts will survive their intended loads.",
    priorities: [
      { topic: "Bending stress and deflection", level: "Critical", why: "Beams and shafts are the most common structural elements" },
      { topic: "Torsion analysis", level: "Critical", why: "Shafts transmit torque in every rotating machine" },
      { topic: "Mohr's circle", level: "Critical", why: "Visualizes combined stress states for failure analysis" },
      { topic: "Column buckling", level: "High", why: "Compression members can fail suddenly without warning" },
      { topic: "Stress concentrations", level: "Medium", why: "Geometric features amplify local stresses" }
    ],
    keyConcepts: [
      "σ = My/I (bending stress), τ = Tc/J (torsional stress)",
      "Euler's formula: Pcr = π²EI/L² for column buckling",
      "Mohr's circle visualizes combined stress states",
      "Deflection depends on material stiffness and geometry",
      "Stress concentrations multiply local stresses"
    ],
    examFocus: "Stress analysis, beam deflection, torsion, combined loading, and column buckling problems.",
    commonMistakes: [
      "Confusing first moment of area Q with second moment I",
      "Using wrong moment of inertia for non-rectangular sections",
      "Forgetting to check both yield and buckling failure",
      "Incorrect Mohr's circle construction"
    ],
    studyApproach: "Master Mohr's circle. Practice beam deflection. Draw stress elements for combined loading. Review I formulas."
  },
  "thermodynamics-2": {
    overview: "Engineering Thermodynamics II applies thermodynamic principles to real power cycles, refrigeration, and combustion.",
    priorities: [
      { topic: "Gas power cycles (Otto, Diesel)", level: "Critical", why: "Analyze internal combustion engine performance" },
      { topic: "Refrigeration cycles", level: "Critical", why: "Design cooling systems for various applications" },
      { topic: "Psychrometrics", level: "High", why: "Govern HVAC design for human comfort" },
      { topic: "Exergy analysis", level: "High", why: "Identify where energy is wasted in systems" },
      { topic: "Combustion thermodynamics", level: "Medium", why: "Understanding fuel energy release and emissions" }
    ],
    keyConcepts: [
      "Otto cycle: spark-ignition engines (constant volume heat addition)",
      "Diesel cycle: compression-ignition engines (constant pressure heat addition)",
      "Refrigeration cycle: reversed Rankine cycle",
      "Exergy analysis identifies where energy is wasted",
      "Psychrometrics governs HVAC design"
    ],
    examFocus: "Cycle analysis, refrigeration calculations, psychrometric chart usage, and exergy analysis.",
    commonMistakes: [
      "Confusing Otto and Diesel cycle processes",
      "Incorrect COP calculations for refrigeration",
      "Misreading psychrometric chart",
      "Forgetting reference state in exergy calculations"
    ],
    studyApproach: "Draw P-v and T-s diagrams for every cycle. Master psychrometric chart. Practice exergy analysis."
  },
  "heat-transfer": {
    overview: "Heat Transfer governs electronics cooling, engine design, HVAC, and thermal management of engineering systems.",
    priorities: [
      { topic: "Conduction analysis", level: "Critical", why: "Thermal resistance networks simplify complex problems" },
      { topic: "Convection correlations", level: "Critical", why: "Predict heat transfer coefficients for various flows" },
      { topic: "Heat exchanger design", level: "High", why: "Essential for power plants, HVAC, and process industries" },
      { topic: "Radiation exchange", level: "High", why: "Important for high-temperature and space applications" },
      { topic: "Transient conduction", level: "Medium", why: "Analyze heating/cooling of components" }
    ],
    keyConcepts: [
      "Fourier's law: q = -k(dT/dx) — heat flux proportional to temperature gradient",
      "Newton's law of cooling: q = h(Ts - T∞)",
      "Stefan-Boltzmann law: q = εσT⁴ for radiation",
      "Heat exchangers transfer heat between fluids",
      "Thermal resistance network simplifies complex problems"
    ],
    examFocus: "Conduction, convection, radiation calculations, and heat exchanger design.",
    commonMistakes: [
      "Using wrong convection correlation for the flow type",
      "Incorrect LMTD calculation for heat exchangers",
      "Forgetting thermal contact resistance",
      "Confusing thermal conductivity and thermal diffusivity"
    ],
    studyApproach: "Draw thermal resistance networks. Master LMTD/NTU methods. Practice fin analysis. Connect to real applications."
  },
  "machine-design-1": {
    overview: "Machine Design I teaches you to design machine elements that work reliably — gears, bearings, shafts, springs, and joints.",
    priorities: [
      { topic: "Fatigue analysis", level: "Critical", why: "Accounts for >90% of machine failures" },
      { topic: "Von Mises stress and failure theories", level: "Critical", why: "Predict yielding under combined loading" },
      { topic: "Gear design", level: "High", why: "Power transmission in most machines" },
      { topic: "Shaft design", level: "High", why: "Transmit torque and support rotating components" },
      { topic: "Bearing selection", level: "Medium", why: "Support rotating shafts with minimal friction" }
    ],
    keyConcepts: [
      "Von Mises stress predicts yielding in ductile materials",
      "Fatigue accounts for >90% of machine failures",
      "Safety factors account for uncertainty in loading and materials",
      "Gear tooth geometry determines load capacity",
      "Proper bearing selection extends machine life"
    ],
    examFocus: "Fatigue calculations, stress analysis, gear sizing, shaft design, and bearing selection.",
    commonMistakes: [
      "Using ultimate strength instead of yield strength for static design",
      "Ignoring stress concentrations in fatigue analysis",
      "Incorrect gear tooth geometry calculations",
      "Not checking bearing life under combined loads"
    ],
    studyApproach: "Master von Mises stress. Practice S-N curves. Learn gear and bearing catalogs. Design real components."
  },
  "manufacturing": {
    overview: "Manufacturing Technology teaches how parts are actually made — from raw material to finished product.",
    priorities: [
      { topic: "CNC machining", level: "Critical", why: "Most common precision manufacturing process" },
      { topic: "Welding processes", level: "High", why: "Permanent joining of structural components" },
      { topic: "Casting and forming", level: "High", why: "Mass production of complex shapes" },
      { topic: "Design for manufacturing", level: "High", why: "Reduces cost and improves quality" },
      { topic: "Additive manufacturing", level: "Medium", why: "Emerging technology for prototyping and production" }
    ],
    keyConcepts: [
      "Each process has unique capabilities and limitations",
      "CNC provides high precision and repeatability",
      "DFM reduces cost and improves quality",
      "Tolerances determine which processes are suitable",
      "Additive manufacturing enables complex geometries"
    ],
    examFocus: "Process selection, CNC programming, welding parameters, and DFM principles.",
    commonMistakes: [
      "Selecting processes that can't achieve required tolerances",
      "Ignoring material-process compatibility",
      "Not considering production volume in process selection",
      "Overlooking secondary operations (finishing, heat treatment)"
    ],
    studyApproach: "Visit workshops. Practice CNC programming. Learn GD&T. Understand cost vs capability tradeoffs."
  },
  "control-systems-mech": {
    overview: "Control Systems make machines intelligent — from simple temperature control to complex robotic systems.",
    priorities: [
      { topic: "Transfer functions and block diagrams", level: "Critical", why: "Foundation of all control system analysis" },
      { topic: "Stability analysis", level: "Critical", why: "Unstable systems are dangerous and useless" },
      { topic: "Root locus", level: "High", why: "Visualize how system behavior changes with gain" },
      { topic: "PID controller design", level: "High", why: "Most widely used controller in industry" },
      { topic: "Bode plots", level: "Medium", why: "Frequency domain analysis for robust design" }
    ],
    keyConcepts: [
      "Transfer function: H(s) = Output(s)/Input(s)",
      "Stability: all poles of H(s) must be in left half-plane",
      "Root locus shows how poles move with gain K",
      "Bode plots characterize frequency response",
      "PID controller: Gc(s) = Kp + Ki/s + Kd·s"
    ],
    examFocus: "Block diagram reduction, stability analysis, root locus, and PID tuning.",
    commonMistakes: [
      "Incorrect block diagram reduction",
      "Confusing open-loop and closed-loop transfer functions",
      "Misapplying Routh-Hurwitz criterion",
      "Not checking steady-state error for step inputs"
    ],
    studyApproach: "Master block diagram reduction. Practice root locus by hand. Use MATLAB for Bode plots. Design PID controllers."
  },
  "vibrations": {
    overview: "Mechanical Vibrations affects every machine — from engines to bridges. Understanding and controlling them is critical.",
    priorities: [
      { topic: "Natural frequency and resonance", level: "Critical", why: "Resonance causes catastrophic failures" },
      { topic: "Damped vibration", level: "Critical", why: "Real systems always have damping" },
      { topic: "Forced vibration analysis", level: "High", why: "Predict response to operating conditions" },
      { topic: "Vibration isolation", level: "High", why: "Protect structures and improve comfort" },
      { topic: "Modal analysis", level: "Medium", why: "Decompose complex vibration into natural modes" }
    ],
    keyConcepts: [
      "Resonance occurs when forcing frequency = natural frequency",
      "Damping reduces vibration amplitude",
      "Vibration isolation uses soft springs below √2× natural frequency",
      "Modal analysis decomposes complex vibration into natural modes",
      "Critical speed of rotating machinery causes resonance"
    ],
    examFocus: "Natural frequency calculation, damped response, forced vibration, and isolation design.",
    commonMistakes: [
      "Confusing natural frequency with forcing frequency",
      "Incorrect damping ratio calculation",
      "Not checking for resonance in rotating machinery",
      "Using wrong isolation formula"
    ],
    studyApproach: "Master SDOF systems first. Draw response curves for different damping. Use MATLAB for modal analysis."
  }
};
