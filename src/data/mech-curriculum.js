// ═══════════════════════════════════════════════════════════════════════════════
// Mechanical Engineering — 4-Year Bachelor Program
// Inspired by University of Tuzla, Faculty of Mechanical Engineering
// 240 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const MECH_CURRICULUM = {
  1: {
    title: "Engineering Foundations",
    subtitle: "Year 1 — Mathematics, Physics & Engineering Basics",
    description: "Build the mathematical, physical, and computational foundations of mechanical engineering.",
    credits: 60,
    survivalTips: [
      "Mathematics and physics are the backbone of mechanical engineering",
      "Engineering drawing skills are fundamental — practice daily",
      "Learn CAD software early — it's used throughout your career",
      "Form study groups for problem-solving",
      "Start building intuition for how things move and deform"
    ],
    subjects: [
      {
        id: "math-mech-1",
        name: "Mathematics for Mechanical Engineers I",
        nameLatin: "Mathematica pro Mechanicis I",
        semester: 1,
        credits: 6,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Differential and integral calculus, limits, derivatives, optimization, and applications to mechanical engineering problems.",
        whyItMatters: "Calculus is the language of motion and change — essential for dynamics, thermodynamics, and stress analysis.",
        examFormat: "Written exam (70%) + Problem sets (30%)",
        hours: { lecture: 4, practice: 2, lab: 0 },
        topics: [
          "Limits and continuity",
          "Derivatives — rules and applications",
          "Optimization in engineering",
          "Techniques of integration",
          "Applications — area, volume, work",
          "Introduction to differential equations",
          "Sequences and series",
          "Multivariable calculus basics"
        ],
        keyConcepts: [
          "Derivatives represent rates of change — velocity, acceleration, strain rate",
          "Integrals accumulate quantities — work, energy, center of mass",
          "Differential equations model dynamic systems",
          "Optimization finds maximum efficiency and minimum stress",
          "Taylor series approximate complex engineering functions"
        ],
        highYieldFacts: [
          "d/dx(e^x) = e^x, d/dx(sin x) = cos x",
          "Chain rule: d/dx[f(g(x))] = f'(g(x)) · g'(x)",
          "∫e^x dx = e^x + C, ∫(1/x) dx = ln|x| + C",
          "Second derivative test: f''(x) < 0 → max, f''(x) > 0 → min",
          "Taylor series: f(x) ≈ f(a) + f'(a)(x-a) + f''(a)(x-a)²/2!"
        ],
        mnemonics: [
          { term: "Integration Methods", mnemonic: "LIATE for choosing u in integration by parts: Logarithmic, Inverse trig, Algebraic, Trig, Exponential" },
          { term: "Product Rule", mnemonic: "d/dx(fg) = f'g + fg' — 'First derivative times second plus first times second derivative'" }
        ],
        studyTips: [
          "Practice problems daily — calculus is learned by doing",
          "Connect every concept to a mechanical application",
          "Use Desmos for visualization",
          "Review trigonometric identities — they appear everywhere",
          "Work through past exam problems"
        ],
        keyTextbooks: [
          "Calculus: Early Transcendentals (Stewart)",
          "Advanced Engineering Mathematics (Kreyszig)",
          "Thomas' Calculus"
        ],
        onlineResources: [
          { name: "Khan Academy Calculus", url: "https://www.khanacademy.org/math/calculus-1", description: "Free calculus video lessons" },
          { name: "MIT OCW Calculus", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", description: "MIT single variable calculus" }
        ],
        prerequisites: [],
        relatedSubjects: ["math-mech-2", "statics"]
      },
      {
        id: "physics-mech",
        name: "Engineering Physics",
        nameLatin: "Physica Engineerica",
        semester: 1,
        credits: 5,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Mechanics, thermodynamics, waves, and material properties with emphasis on mechanical applications.",
        whyItMatters: "Physics provides the fundamental laws governing all mechanical systems — from bridges to engines to robots.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Newtonian mechanics — forces, motion, energy",
          "Rotational dynamics",
          "Oscillations and wave motion",
          "Thermodynamics fundamentals",
          "Fluid mechanics introduction",
          "Properties of matter — stress, strain, elasticity",
          "Heat transfer basics",
          "Simple harmonic motion"
        ],
        keyConcepts: [
          "Newton's three laws govern all mechanical motion",
          "Conservation of energy applies to all engineering systems",
          "Rotational analogs: torque = force, moment of inertia = mass",
          "Thermodynamics governs energy conversion in engines",
          "Material properties determine structural behavior"
        ],
        highYieldFacts: [
          "F = ma, τ = Iα, W = Fd cos θ",
          "Kinetic energy: KE = ½mv², rotational KE = ½Iω²",
          "Potential energy: PE = mgh, spring PE = ½kx²",
          "Ideal gas law: PV = nRT",
          "Stress = Force/Area, Strain = ΔL/L, E = σ/ε (Hooke's law)"
        ],
        mnemonics: [
          { term: "Newton's Laws", mnemonic: "1st: Inertia (objects at rest stay at rest). 2nd: F=ma (force causes acceleration). 3rd: Action-Reaction (every force has an equal opposite)" },
          { term: "Energy Conservation", mnemonic: "KE + PE = constant (no friction). With friction: KE + PE = Work done by friction" }
        ],
        studyTips: [
          "Draw free body diagrams for every problem",
          "Practice 5 physics problems daily",
          "Use PhET simulations for visualization",
          "Connect physics concepts to mechanical engineering applications",
          "Study rotational dynamics carefully — it's ME-heavy"
        ],
        keyTextbooks: [
          "Physics for Scientists and Engineers (Serway, Jewett)",
          "University Physics (Young, Freedman)",
          "Fundamentals of Physics (Halliday, Resnick)"
        ],
        onlineResources: [
          { name: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics", description: "Free physics video lessons" },
          { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations" }
        ],
        prerequisites: [],
        relatedSubjects: ["statics", "dynamics", "thermodynamics-1"]
      },
      {
        id: "eng-drawing",
        name: "Engineering Drawing & CAD",
        nameLatin: "Descriptio Engineerica et CAD",
        semester: 1,
        credits: 3,
        color: "#e8a840",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Technical drawing principles, orthographic projection, isometric views, and Computer-Aided Design (CAD) with SolidWorks/AutoCAD.",
        whyItMatters: "Engineering drawings are the universal language of manufacturing. CAD skills are essential for design and prototyping.",
        examFormat: "Drawing portfolio (40%) + CAD project (60%)",
        hours: { lecture: 1, practice: 1, lab: 3 },
        topics: [
          "Orthographic projection (1st and 3rd angle)",
          "Isometric drawing",
          "Section views and details",
          "Dimensioning and tolerancing (GD&T)",
          "Introduction to CAD (SolidWorks/AutoCAD)",
          "3D modeling fundamentals",
          "Assembly drawings",
          "Exploded views and bill of materials"
        ],
        keyConcepts: [
          "Orthographic projection shows 3 views: front, top, right side",
          "GD&T defines allowable manufacturing variation",
          "CAD enables precise digital design and simulation",
          "Assembly drawings show how parts fit together",
          "Bill of materials lists all components"
        ],
        studyTips: [
          "Practice sketching by hand before using CAD",
          "Learn CAD keyboard shortcuts for speed",
          "Study real engineering drawings from manufacturers",
          "Focus on understanding projection rules",
          "Build a portfolio of your best work"
        ],
        keyTextbooks: [
          "Engineering Drawing (N.D. Bhatt)",
          "Technical Drawing with Engineering Graphics (Giesecke)",
          "SolidWorks Tutorial (functional)"
        ],
        onlineResources: [
          { name: "SolidWorks Student", url: "https://www.solidworks.com/solution/students", description: "Free SolidWorks for students" },
          { name: "Onshape", url: "https://www.onshape.com/", description: "Free cloud-based CAD" }
        ],
        prerequisites: [],
        relatedSubjects: ["cad-advanced", "machine-design"]
      },
      {
        id: "programming-mech",
        name: "Programming for Engineers",
        nameLatin: "Programmatio pro Mechanicis",
        semester: 1,
        credits: 4,
        color: "#40b0a0",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "MATLAB/Python programming fundamentals for engineering calculations, data analysis, and simulation.",
        whyItMatters: "Programming enables numerical analysis, simulation, and automation — essential tools for modern mechanical engineers.",
        examFormat: "Written exam (30%) + Programming projects (70%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "Variables, data types, operators",
          "Control structures — if/else, loops",
          "Functions and scripts",
          "Arrays and matrices",
          "Plotting and visualization",
          "File I/O",
          "Numerical methods basics",
          "Introduction to FEA concepts"
        ],
        keyConcepts: [
          "MATLAB excels at matrix operations and engineering calculations",
          "Python with NumPy/SciPy is a free alternative for engineering",
          "Visualization helps understand engineering data",
          "Numerical methods solve problems that can't be solved analytically",
          "Programming automates repetitive engineering calculations"
        ],
        highYieldFacts: [
          "MATLAB uses 1-based indexing, Python uses 0-based",
          "Matrix multiplication in MATLAB: A*B (element-wise: A.*B)",
          "NumPy: import numpy as np; np.array(), np.dot()",
          "plot(x,y) creates 2D plots; surf(X,Y,Z) creates 3D surface plots",
          "for i = 1:n in MATLAB; for i in range(n) in Python"
        ],
        studyTips: [
          "Write code every day — programming is a muscle",
          "Start with simple calculations, then build complexity",
          "Use MATLAB for coursework, Python for personal projects",
          "Build small projects: beam calculator, gear ratio tool",
          "Debug systematically — print intermediate values"
        ],
        keyTextbooks: [
          "MATLAB: A Practical Introduction (Palm)",
          "Python for Engineers (Blankenship)",
          "Numerical Methods for Engineers (Chapra)"
        ],
        onlineResources: [
          { name: "MATLAB Onramp", url: "https://matlabacademy.mathworks.com/", description: "Free interactive MATLAB course" },
          { name: "NumPy Tutorial", url: "https://numpy.org/doc/stable/user/quickstart.html", description: "Official NumPy quickstart" }
        ],
        prerequisites: [],
        relatedSubjects: ["numerical-methods", "fea"]
      },
      {
        id: "general-chem-mech",
        name: "General Chemistry",
        nameLatin: "Chimia Generalis",
        semester: 2,
        credits: 4,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Atomic structure, chemical bonding, thermodynamics of reactions, phase equilibria, and corrosion science for engineers.",
        whyItMatters: "Chemistry explains material behavior, corrosion, coatings, and fuel processes — essential for materials selection and manufacturing.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Atomic structure and periodic trends",
          "Chemical bonding — ionic, covalent, metallic",
          "Chemical reactions and stoichiometry",
          "Thermochemistry — enthalpy, entropy, Gibbs energy",
          "Phase diagrams and equilibria",
          "Solutions and colligative properties",
          "Corrosion and oxidation",
          "Polymers and composites introduction"
        ],
        keyConcepts: [
          "Chemical bonding determines material properties",
          "Corrosion is the enemy of mechanical structures",
          "Phase diagrams predict material behavior at different temperatures",
          "Thermodynamics determines reaction feasibility",
          "Polymers and composites are modern engineering materials"
        ],
        highYieldFacts: [
          "ΔG = ΔH - TΔS (Gibbs free energy)",
          "Corrosion: Fe → Fe²⁺ + 2e⁻ (anodic), O₂ + 2H₂O + 4e⁻ → 4OH⁻ (cathodic)",
          "Phase diagram: solid → liquid at melting point, liquid → gas at boiling point",
          "Metallic bonding explains electrical conductivity and malleability",
          "Galvanic series determines which metals corrode first"
        ],
        studyTips: [
          "Connect chemistry to materials science applications",
          "Practice stoichiometry problems",
          "Understand corrosion mechanisms — they're critical for ME",
          "Use molecular visualization software",
          "Focus on thermochemistry — it connects to thermodynamics"
        ],
        keyTextbooks: [
          "Chemistry: The Central Science (Brown, LeMay)",
          "Engineering Chemistry (Dara)",
          "Materials Science and Engineering (Callister)"
        ],
        onlineResources: [
          { name: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry", description: "Free chemistry video lessons" },
          { name: "MIT OCW Chemistry", url: "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/", description: "MIT solid-state chemistry" }
        ],
        prerequisites: [],
        relatedSubjects: ["materials-science", "thermodynamics-1"]
      },
      {
        id: "math-mech-2",
        name: "Mathematics for Mechanical Engineers II",
        nameLatin: "Mathematica pro Mechanicis II",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Linear algebra, vector calculus, ordinary differential equations, and numerical methods for engineering.",
        whyItMatters: "ODEs model vibrations, heat transfer, and fluid flow. Linear algebra is essential for FEA and structural analysis.",
        examFormat: "Written exam (70%) + Problem sets (30%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Matrices and determinants",
          "Eigenvalues and eigenvectors",
          "Vector calculus — gradient, divergence, curl",
          "Ordinary differential equations (1st and 2nd order)",
          "Systems of ODEs",
          "Laplace transform",
          "Introduction to partial differential equations",
          "Numerical methods for ODEs"
        ],
        keyConcepts: [
          "Eigenvalues reveal natural frequencies of vibrating systems",
          "Vector calculus describes heat flow, fluid flow, and stress fields",
          "ODEs model dynamic systems — vibrations, thermal response",
          "Laplace transforms solve differential equations algebraically",
          "PDEs describe continuous systems — heat equation, wave equation"
        ],
        highYieldFacts: [
          "2nd order ODE: mx'' + cx' + kx = F(t) (mass-spring-damper)",
          "Natural frequency: ωn = √(k/m)",
          "Damping ratio: ζ = c/(2√(mk))",
          "Eigenvalue equation: Av = λv",
          "L{e^(at)} = 1/(s-a), L{sin(ωt)} = ω/(s²+ω²)"
        ],
        studyTips: [
          "Master matrix operations — they appear in every ME course",
          "Practice ODE solving until automatic",
          "Connect differential equations to mechanical systems",
          "Use MATLAB for numerical verification",
          "Review complex number arithmetic"
        ],
        keyTextbooks: [
          "Advanced Engineering Mathematics (Kreyszig)",
          "Engineering Mathematics (Stroud)",
          "Differential Equations (Boyce, DiPrima)"
        ],
        onlineResources: [
          { name: "MIT OCW Differential Equations", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/", description: "MIT ODE course with video lectures" },
          { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Visual explanations of linear algebra and calculus" }
        ],
        prerequisites: ["math-mech-1"],
        relatedSubjects: ["dynamics", "vibrations", "fea", "fluid-mechanics"]
      },
      {
        id: "materials-science",
        name: "Introduction to Materials Science",
        nameLatin: "Introductio ad Scientiam Materialem",
        semester: 2,
        credits: 4,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Crystal structures, phase diagrams, mechanical properties, failure mechanisms, and selection of engineering materials.",
        whyItMatters: "Choosing the right material for the right application is one of the most critical decisions in mechanical design.",
        examFormat: "Written exam (50%) + Lab reports (30%) + Project (20%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Crystal structures and bonding",
          "Phase diagrams — eutectic, peritectic",
          "Solidification and microstructure",
          "Mechanical properties — stress-strain curves",
          "Failure mechanisms — fatigue, creep, fracture",
          "Corrosion and degradation",
          "Polymers, ceramics, and composites",
          "Material selection methodology"
        ],
        keyConcepts: [
          "Crystal structure determines mechanical properties",
          "Phase diagrams predict microstructure at equilibrium",
          "Stress-strain curves reveal material behavior under load",
          "Fatigue is the most common failure mode in mechanical components",
          "Material selection balances performance, cost, and manufacturability"
        ],
        highYieldFacts: [
          "Young's modulus E = σ/ε (stiffness)",
          "Yield strength: stress at which permanent deformation begins",
          "Ductility: % elongation = (Lf - L0)/L0 × 100",
          "Fatigue limit: stress below which infinite life is expected",
          "Shade's criterion for brittle fracture: KIC = σ√(πa)"
        ],
        studyTips: [
          "Study real stress-strain curves for different materials",
          "Understand phase diagrams visually — draw them",
          "Connect material properties to design applications",
          "Perform tensile tests in the lab",
          "Use Ashby charts for material selection"
        ],
        keyTextbooks: [
          "Materials Science and Engineering (Callister)",
          "Engineering Materials 1 (Ashby, Jones)",
          "The Science and Engineering of Materials (Askeland)"
        ],
        onlineResources: [
          { name: "MIT OCW Materials", url: "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/", description: "MIT materials science course" },
          { name: "MatWeb", url: "https://www.matweb.com/", description: "Material property database" }
        ],
        prerequisites: ["general-chem-mech"],
        relatedSubjects: ["machine-design", "manufacturing", "thermodynamics-1"]
      }
    ]
  },

  2: {
    title: "Core Mechanical Sciences",
    subtitle: "Year 2 — Statics, Dynamics, Thermodynamics & Fluid Mechanics",
    description: "Master the core analytical methods of mechanical engineering — how structures carry loads, how bodies move, how energy converts, and how fluids flow.",
    credits: 60,
    survivalTips: [
      "Statics and dynamics are cumulative — master the fundamentals",
      "Thermodynamics is conceptually challenging — draw T-s and P-v diagrams always",
      "Fluid mechanics connects to everything — pipes, pumps, aerodynamics",
      "Free body diagrams solve 80% of mechanics problems",
      "Practice problem sets from textbooks — exams mirror their style"
    ],
    subjects: [
      {
        id: "statics",
        name: "Statics",
        nameLatin: "Statice",
        semester: 1,
        credits: 5,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Force systems, equilibrium of particles and rigid bodies, trusses, frames, friction, and center of gravity calculations.",
        whyItMatters: "Statics is the foundation of structural and machine analysis — every load path starts with static equilibrium.",
        examFormat: "Written exam (60%) + Problem sets (25%) + Lab (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Vector operations and force systems",
          "Equilibrium of particles",
          "Equilibrium of rigid bodies",
          "Truss analysis — joints and sections",
          "Frames and machines",
          "Friction — dry and belt friction",
          "Center of gravity and centroid",
          "Moment of inertia"
        ],
        keyConcepts: [
          "ΣF = 0 and ΣM = 0 are the equilibrium conditions",
          "Free body diagrams are the essential first step",
          "Trusses carry loads only in tension or compression",
          "Friction opposes motion — static vs kinetic friction",
          "Moment of inertia determines resistance to bending"
        ],
        highYieldFacts: [
          "ΣFx = 0, ΣFy = 0, ΣM = 0 for 2D equilibrium",
          "Moment = Force × perpendicular distance",
          "Truss: method of joints (ΣF at each joint), method of sections (ΣF, ΣM on section)",
          "Friction: Ff ≤ μs·Fn (static), Ff = μk·Fn (kinetic)",
          "Centroid of triangle: h/3 from base"
        ],
        studyTips: [
          "Always draw a complete free body diagram first",
          "Choose equilibrium equations wisely — moments about unknown forces",
          "Check: do the results make physical sense?",
          "Practice truss problems — they're exam favorites",
          "Review vector decomposition before starting the course"
        ],
        keyTextbooks: [
          "Engineering Mechanics: Statics (Hibbeler)",
          "Vector Mechanics for Engineers: Statics (Beer, Johnston)",
          "Engineering Statics (Bedford, Fowler)"
        ],
        onlineResources: [
          { name: "Khan Academy Statics", url: "https://www.khanacademy.org/science/physics/torque-and-moment", description: "Statics and torque video lessons" },
          { name: "MIT OCW Statics", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", description: "MIT statics course materials" }
        ],
        prerequisites: ["physics-mech", "math-mech-1"],
        relatedSubjects: ["dynamics", "strength-materials", "machine-design"]
      },
      {
        id: "dynamics",
        name: "Dynamics",
        nameLatin: "Dynamica",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Kinematics and kinetics of particles and rigid bodies — Newton's laws, energy methods, momentum, and vibration introduction.",
        whyItMatters: "Dynamics describes how machines and mechanisms move — essential for robotics, automotive, aerospace, and machine design.",
        examFormat: "Written exam (60%) + Problem sets (25%) + Lab (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Kinematics of particles — rectilinear and curvilinear",
          "Kinetics of particles — Newton's second law",
          "Work-energy method",
          "Impulse-momentum method",
          "Kinematics of rigid bodies",
          "Rigid body kinetics — rotation about fixed axis",
          "Planar motion of rigid bodies",
          "Introduction to vibrations"
        ],
        keyConcepts: [
          "F = ma applies to every moving component",
          "Work-energy provides scalar alternative to vector equations",
          "Impulse-momentum handles impact and collision problems",
          "Angular momentum is conserved when no external torque acts",
          "Simple harmonic motion models vibrations"
        ],
        highYieldFacts: [
          "v = v₀ + at, s = v₀t + ½at², v² = v₀² + 2as",
          "Work = ∫F·ds, KE = ½mv², PE_gravity = mgh",
          "Impulse = FΔt = Δ(mv), Angular impulse = τΔt = Δ(L)",
          "τ = Iα (rotational analog of F = ma)",
          "Natural frequency: ωn = √(k/m) for mass-spring system"
        ],
        studyTips: [
          "Choose method based on what's given: forces → Newton, velocities → Energy, impacts → Momentum",
          "Draw kinematic diagrams for every problem",
          "Relate linear and angular quantities carefully",
          "Practice 3D problems — they appear on exams",
          "Connect dynamics to real machines and mechanisms"
        ],
        keyTextbooks: [
          "Engineering Mechanics: Dynamics (Hibbeler)",
          "Vector Mechanics for Engineers: Dynamics (Beer, Johnston)",
          "Engineering Dynamics (Kern, Bland)"
        ],
        onlineResources: [
          { name: "MIT OCW Dynamics", url: "https://ocw.mit.edu/courses/2-003-science-and-engineering-of-fluids-spring-2005/", description: "MIT dynamics materials" },
          { name: "The Efficient Engineer", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Engineering dynamics visual explanations" }
        ],
        prerequisites: ["statics", "math-mech-1"],
        relatedSubjects: ["vibrations", "machine-dynamics", "control-systems"]
      },
      {
        id: "thermodynamics-1",
        name: "Engineering Thermodynamics I",
        nameLatin: "Thermodynamica Engineerica I",
        semester: 1,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Laws of thermodynamics, properties of pure substances, energy analysis of closed and open systems, and cycles.",
        whyItMatters: "Thermodynamics governs all energy conversion — engines, power plants, refrigeration, HVAC. It's the science of doing work.",
        examFormat: "Written exam (65%) + Problem sets (20%) + Lab (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Concepts — system, surroundings, state, equilibrium",
          "Properties of pure substances — steam tables, Mollier diagram",
          "First Law of Thermodynamics — energy conservation",
          "Closed system analysis — work, heat, internal energy",
          "Open system analysis — steady-flow devices",
          "Second Law of Thermodynamics — entropy",
          "Carnot cycle and ideal cycles",
          "Rankine and Brayton cycles",
          "Gas mixtures and humidity"
        ],
        keyConcepts: [
          "First Law: ΔU = Q - W (energy is conserved)",
          "Second Law: entropy of isolated system always increases",
          "Carnot efficiency sets the theoretical maximum",
          "Entropy quantifies irreversibility",
          "Thermodynamic cycles convert heat to work"
        ],
        highYieldFacts: [
          "η_Carnot = 1 - Tc/Th",
          "ΔS ≥ 0 for any process (2nd law)",
          "PV = nRT for ideal gases",
          "Q = mcΔT for temperature change",
          "Rankine cycle: 4 processes — pump, boiler, turbine, condenser"
        ],
        studyTips: [
          "Draw T-s and P-v diagrams for every problem",
          "Learn steam table navigation — it's essential",
          "Master the sign convention for Q and W",
          "Practice cycle analysis — Rankine and Brayton are exam favorites",
          "Connect abstract concepts to real power plants and engines"
        ],
        keyTextbooks: [
          "Thermodynamics: An Engineering Approach (Cengel, Boles)",
          "Engineering Thermodynamics (Moran, Shapiro)",
          "Fundamentals of Thermodynamics (Borgnakke, Sonntag)"
        ],
        onlineResources: [
          { name: "Khan Academy Thermodynamics", url: "https://www.khanacademy.org/science/physics/thermodynamics", description: "Thermodynamics video lessons" },
          { name: "LearnThermo.com", url: "https://www.learnthermo.com/", description: "Interactive thermodynamics tutorials" }
        ],
        prerequisites: ["physics-mech", "math-mech-1"],
        relatedSubjects: ["thermodynamics-2", "heat-transfer", "fluid-mechanics"]
      },
      {
        id: "linear-algebra-mech",
        name: "Linear Algebra & Numerical Methods",
        nameLatin: "Algebra Linearis et Methodi Numerici",
        semester: 2,
        credits: 4,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Matrix operations, linear systems, eigenvalue problems, numerical integration, and root-finding methods.",
        whyItMatters: "FEA, CFD, and structural analysis all rely on solving large systems of linear equations numerically.",
        examFormat: "Written exam (50%) + MATLAB projects (50%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Systems of linear equations",
          "Matrix operations and inverses",
          "LU decomposition",
          "Eigenvalues and eigenvectors",
          "Numerical integration — Simpson's rule, Gaussian quadrature",
          "Root-finding — bisection, Newton-Raphson",
          "Curve fitting and interpolation",
          "Introduction to FEA mathematics"
        ],
        keyConcepts: [
          "Large linear systems arise in FEA and structural analysis",
          "Eigenvalues determine natural frequencies and buckling loads",
          "Numerical methods solve problems without closed-form solutions",
          "MATLAB is the industry standard for engineering computation",
          "Error analysis determines the reliability of numerical results"
        ],
        highYieldFacts: [
          "Gaussian elimination: O(n³) complexity",
          "Newton-Raphson: x_{n+1} = x_n - f(x_n)/f'(x_n)",
          "Simpson's rule: ∫f(x)dx ≈ (h/3)[f(x₀) + 4f(x₁) + 2f(x₂) + ... + f(xn)]",
          "Condition number measures matrix sensitivity to errors",
          "Eigenvalue equation: Av = λv"
        ],
        studyTips: [
          "Practice matrix operations by hand first",
          "Implement algorithms in MATLAB",
          "Understand when each numerical method is appropriate",
          "Check convergence of iterative methods",
          "Connect linear algebra to FEA applications"
        ],
        keyTextbooks: [
          "Numerical Methods for Engineers (Chapra, Canale)",
          "Linear Algebra and Its Applications (Strang)",
          "Numerical Analysis (Burden, Faires)"
        ],
        onlineResources: [
          { name: "MIT OCW Linear Algebra", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/", description: "Gilbert Strang's linear algebra" },
          { name: "MATLAB Onramp", url: "https://matlabacademy.mathworks.com/", description: "Free interactive MATLAB course" }
        ],
        prerequisites: ["math-mech-1"],
        relatedSubjects: ["fea", "computational-methods"]
      },
      {
        id: "fluid-mechanics",
        name: "Fluid Mechanics",
        nameLatin: "Mechanica Fluidorum",
        semester: 2,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Fluid properties, hydrostatics, Bernoulli equation, viscous flow, pipe flow, boundary layers, and drag/lift forces.",
        whyItMatters: "Fluid mechanics governs hydraulics, HVAC, aerodynamics, turbomachinery, and pipeline systems — critical for many ME careers.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Fluid properties — viscosity, density, surface tension",
          "Hydrostatics — pressure distribution, buoyancy",
          "Fluid kinematics — velocity fields, streamlines",
          "Bernoulli equation and applications",
          "Control volume analysis — conservation laws",
          "Pipe flow — laminar and turbulent",
          "Moody chart and friction factors",
          "Boundary layer theory",
          "Drag and lift",
          "Introduction to turbomachinery"
        ],
        keyConcepts: [
          "Pressure varies with depth: P = ρgh",
          "Bernoulli: P + ½ρv² + ρgh = constant along streamline",
          "Reynolds number determines laminar vs turbulent flow",
          "Darcy-Weisbach equation governs pipe friction losses",
          "Boundary layer separation causes drag"
        ],
        highYieldFacts: [
          "Re = ρvD/μ (Reynolds number)",
          "Bernoulli: P₁/ρg + v₁²/2g + z₁ = P₂/ρg + v₂²/2g + z₂",
          "Darcy-Weisbach: hf = f(L/D)(v²/2g)",
          "Laminar: f = 64/Re; turbulent: Moody chart",
          "Drag force: FD = ½ρv²CDA"
        ],
        studyTips: [
          "Master Bernoulli equation — it appears in every exam",
          "Practice using Moody chart — essential for pipe flow",
          "Draw control volumes for every problem",
          "Understand the physics behind each equation",
          "Relate fluid mechanics to practical applications"
        ],
        keyTextbooks: [
          "Fluid Mechanics (White)",
          "Fundamentals of Fluid Mechanics (Munson, Young, Okiishi)",
          "Fluid Mechanics (Cengel, Cimbala)"
        ],
        onlineResources: [
          { name: "MIT OCW Fluid Mechanics", url: "https://ocw.mit.edu/courses/2-003-science-and-engineering-of-fluids-spring-2005/", description: "MIT fluid mechanics course" },
          { name: "Engineering Fluid Mechanics Tutorials", url: "https://www.efluids.com/", description: "Interactive fluid mechanics resources" }
        ],
        prerequisites: ["statics", "math-mech-2"],
        relatedSubjects: ["heat-transfer", "thermodynamics-2", "compressor-theory"]
      }
    ]
  },

  3: {
    title: "Advanced Specialization",
    subtitle: "Year 3 — Machine Design, Heat Transfer, Control & Manufacturing",
    description: "Apply foundational knowledge to real engineering design — machines that carry loads, systems that transfer heat, processes that manufacture products.",
    credits: 60,
    survivalTips: [
      "Machine design integrates statics, dynamics, materials, and manufacturing",
      "Heat transfer is thermodynamics applied — connect the two",
      "Control systems tie together dynamics, electronics, and programming",
      "Manufacturing is where design meets production reality",
      "Start thinking about your final thesis and career direction"
    ],
    subjects: [
      {
        id: "strength-materials",
        name: "Strength of Materials",
        nameLatin: "Resistentia Materialium",
        semester: 1,
        credits: 5,
        color: "#d08040",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Stress, strain, deformation, torsion, bending, shear, deflection of beams, and combined loading analysis.",
        whyItMatters: "Strength of materials determines whether a structure or machine part will survive its intended loads — the core of mechanical design.",
        examFormat: "Written exam (60%) + Problem sets (25%) + Lab (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Stress and strain — uniaxial loading",
          "Axial deformation and thermal stress",
          "Torsion of circular shafts",
          "Bending of beams — normal and shear stress",
          "Beam deflection methods",
          "Combined loading — Mohr's circle",
          "Column buckling",
          "Stress concentrations",
          "Fatigue and fracture basics"
        ],
        keyConcepts: [
          "σ = F/A (normal stress), τ = VQ/It (shear stress)",
          "σ = My/I (bending stress), τ = Tc/J (torsional stress)",
          "Euler's formula: Pcr = π²EI/L² for column buckling",
          "Mohr's circle visualizes combined stress states",
          "Deflection depends on material stiffness and geometry"
        ],
        highYieldFacts: [
          "σ = F/A, ε = ΔL/L, E = σ/ε (Hooke's law)",
          "Bending: σ = My/I, where I = bh³/12 for rectangle",
          "Torsion: τ = Tc/J, J = πd⁴/32 for solid shaft",
          "Euler buckling: Pcr = π²EI/(KL)²",
          "Deflection of cantilever: δ = PL³/(3EI)"
        ],
        studyTips: [
          "Master Mohr's circle — it appears in every exam",
          "Practice beam deflection problems",
          "Draw stress elements for combined loading",
          "Connect stress analysis to real machine components",
          "Review moment of inertia formulas"
        ],
        keyTextbooks: [
          "Mechanics of Materials (Hibbeler)",
          "Strength of Materials (Timoshenko)",
          "Mechanics of Materials (Beer, Johnston)"
        ],
        onlineResources: [
          { name: "The Efficient Engineer", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual explanations of stress and strength concepts" },
          { name: "MIT OCW Strength", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", description: "MIT mechanics and materials" }
        ],
        prerequisites: ["statics", "materials-science"],
        relatedSubjects: ["machine-design", "fea", "vibrations"]
      },
      {
        id: "thermodynamics-2",
        name: "Engineering Thermodynamics II",
        nameLatin: "Thermodynamica Engineerica II",
        semester: 1,
        credits: 4,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 6,
        description: "Advanced cycles, refrigeration, gas mixtures, combustion, and availability analysis.",
        whyItMatters: "Applies thermodynamic principles to real power cycles, refrigeration systems, and combustion processes.",
        examFormat: "Written exam (65%) + Design project (35%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Review of vapor power cycles",
          "Gas power cycles — Otto, Diesel, dual",
                  "Refrigeration cycles",
          "Gas mixtures and psychrometrics",
          "Combustion thermodynamics",
          "Availability and exergy analysis",
          "Thermodynamic relations — Maxwell equations",
          "Introduction to chemical equilibrium"
        ],
        keyConcepts: [
          "Otto cycle: spark-ignition engines (constant volume heat addition)",
          "Diesel cycle: compression-ignition engines (constant pressure heat addition)",
          "Refrigeration cycle: reversed Rankine cycle",
          "Exergy analysis identifies where energy is wasted",
          "Psychrometrics governs HVAC design"
        ],
        highYieldFacts: [
          "η_Otto = 1 - 1/r^(γ-1), where r = compression ratio",
          "η_Diesel depends on cutoff ratio and compression ratio",
          "COP (refrigerator) = Qc/W, COP (heat pump) = Qh/W",
          "Exergy destruction = T₀·S_gen",
          "Psychrometric chart: wet bulb, dry bulb, humidity ratio"
        ],
        studyTips: [
          "Draw P-v and T-s diagrams for every cycle",
          "Master psychrometric chart reading",
          "Practice exergy analysis — it's increasingly important",
          "Compare real vs ideal cycle efficiencies",
          "Connect cycles to real engines and HVAC systems"
        ],
        keyTextbooks: [
          "Thermodynamics: An Engineering Approach (Cengel, Boles)",
          "Engineering Thermodynamics (Moran, Shapiro)",
          "Fundamentals of Engineering Thermodynamics (Van Wylen)"
        ],
        onlineResources: [
          { name: "LearnThermo.com", url: "https://www.learnthermo.com/", description: "Interactive thermodynamics tutorials" },
          { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/", description: "Thermodynamic property calculators" }
        ],
        prerequisites: ["thermodynamics-1"],
        relatedSubjects: ["heat-transfer", "combustion-engineering", "hvac-design"]
      },
      {
        id: "heat-transfer",
        name: "Heat Transfer",
        nameLatin: "Transfusio Caloris",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Conduction, convection, and radiation heat transfer — fins, heat exchangers, and thermal analysis of engineering systems.",
        whyItMatters: "Heat transfer governs electronics cooling, engine design, HVAC, heat exchangers, and thermal management of any system.",
        examFormat: "Written exam (60%) + Lab (20%) + Design project (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Fourier's law of conduction",
          "1D steady-state conduction",
          "Fins and extended surfaces",
          "Transient conduction — lumped capacitance, Heisler charts",
          "Convection fundamentals — Newton's law of cooling",
          "Forced convection — internal and external flow",
          "Natural convection",
          "Radiation — Stefan-Boltzmann law, view factors",
          "Heat exchangers — LMTD and NTU methods",
          "Boiling and condensation"
        ],
        keyConcepts: [
          "Fourier's law: q = -k(dT/dx) — heat flux proportional to temperature gradient",
          "Newton's law of cooling: q = h(Ts - T∞)",
          "Stefan-Boltzmann law: q = εσT⁴ for radiation",
          "Heat exchangers transfer heat between fluids",
          "Thermal resistance network simplifies complex problems"
        ],
        highYieldFacts: [
          "Fourier's law: q = -kA(dT/dx)",
          "Lumped capacitance: Bi = hL/k < 0.1",
          "Reynolds analogy: St·Pr^(2/3) = Cf/2",
          "LMTD: ΔTlm = (ΔT₁-ΔT₂)/ln(ΔT₁/ΔT₂)",
          "Radiation: q = εσA(T₁⁴ - T₂⁴)"
        ],
        studyTips: [
          "Draw thermal resistance networks for every problem",
          "Master LMTD and NTU methods for heat exchangers",
          "Practice fin analysis — common exam topic",
          "Connect heat transfer to real applications",
          "Use Heisler charts for transient problems"
        ],
        keyTextbooks: [
          "Heat and Mass Transfer (Cengel)",
          "Fundamentals of Heat and Mass Transfer (Incropera, DeWitt)",
          "Introduction to Heat Transfer (Bergman, Lavine)"
        ],
        onlineResources: [
          { name: "MIT OCW Heat Transfer", url: "https://ocw.mit.edu/courses/2-005-thermal-fluids-engineering-i-fall-2004/", description: "MIT heat transfer course" },
          { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/heat-transfer-d_412.html", description: "Heat transfer calculators and data" }
        ],
        prerequisites: ["thermodynamics-1", "fluid-mechanics"],
        relatedSubjects: ["thermodynamics-2", "hvac-design", "combustion-engineering"]
      },
      {
        id: "machine-design-1",
        name: "Machine Design I",
        nameLatin: "Apparatus Design I",
        semester: 2,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Design of machine elements — gears, bearings, shafts, springs, bolts, welds, and fatigue-based design.",
        whyItMatters: "Machine design is where engineering analysis meets creative problem-solving — designing components that work reliably and economically.",
        examFormat: "Written exam (50%) + Design projects (50%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Design philosophy and failure theories",
          "Static failure theories — von Mises, Tresca",
          "Fatigue analysis — S-N curves, endurance limit",
          "Stress concentrations and notch effects",
          "Shaft design — torque, bending, combined loading",
          "Gear design — spur, helical, bevel, worm",
          "Bearing selection — rolling element, journal",
          "Spring design — compression, torsion, leaf",
          "Bolted and welded joints",
          "Fatigue design of welds and bolts"
        ],
        keyConcepts: [
          "Von Mises stress predicts yielding in ductile materials",
          "Fatigue accounts for >90% of machine failures",
          "Safety factors account for uncertainty in loading and material properties",
          "Gear tooth geometry determines load capacity",
          "Proper bearing selection extends machine life"
        ],
        highYieldFacts: [
          "Von Mises: σ_vm = √(σ₁² - σ₁σ₂ + σ₂²)",
          "Goodman criterion: σa/Se + σm/Su = 1",
          "Lewis equation: σ = Ft/(b·m·Y) for gear bending",
          "Bearing life: L₁₀ = (C/P)³ million revolutions",
          "Safety factor: n = Sy/σ_vm (yield), n = Se/σa (fatigue)"
        ],
        studyTips: [
          "Master von Mises stress calculation",
          "Practice S-N curve and fatigue analysis problems",
          "Learn to read and use gear and bearing catalogs",
          "Design real components — calculate, then check against standards",
          "Understand safety factor selection criteria"
        ],
        keyTextbooks: [
          "Shigley's Mechanical Engineering Design (Shigley, Budynas)",
          "Machine Design: An Integrated Approach (Norton)",
          "Fundamentals of Machine Component Design (Juvinall, Marshek)"
        ],
        onlineResources: [
          { name: "MIT OCW Machine Design", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", description: "MIT machine design materials" },
          { name: "Skf Bearing Calculator", url: "https://www.skf.com/group/support/engineering-tools/skf-bearing-select", description: "Online bearing selection tool" }
        ],
        prerequisites: ["strength-materials", "materials-science"],
        relatedSubjects: ["machine-design-2", "manufacturing", "vibrations"]
      },
      {
        id: "manufacturing",
        name: "Manufacturing Technology",
        nameLatin: "Technologia Fabricationis",
        semester: 2,
        credits: 5,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Manufacturing processes — casting, machining, welding, forming, additive manufacturing, and quality control.",
        whyItMatters: "Understanding manufacturing processes is essential for designing parts that can actually be made economically and to specification.",
        examFormat: "Written exam (40%) + Lab work (35%) + Project (25%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Casting processes — sand, investment, die casting",
          "Machining — turning, milling, drilling, grinding",
          "CNC machining and G-code programming",
          "Welding processes — MIG, TIG, arc, resistance",
          "Sheet metal forming — bending, deep drawing, stamping",
          "Additive manufacturing — FDM, SLS, SLA",
          "Surface treatment and finishing",
          "Quality control and metrology",
          "Design for manufacturing (DFM)"
        ],
        keyConcepts: [
          "Each manufacturing process has unique capabilities and limitations",
          "CNC machining provides high precision and repeatability",
          "Design for manufacturing reduces cost and improves quality",
          "Tolerances determine which processes are suitable",
          "Additive manufacturing enables complex geometries"
        ],
        highYieldFacts: [
          "Turning: machining cylindrical parts on a lathe",
          "Milling: machining flat/contoured surfaces with rotating cutter",
          "CNC G-code: G00 (rapid), G01 (linear feed), G02/G03 (circular)",
          "GD&T symbols define tolerances and geometric requirements",
          "Surface roughness: Ra (arithmetic average) in μm"
        ],
        studyTips: [
          "Visit workshops and see processes in action",
          "Practice CNC programming on a simulator",
          "Learn to read engineering drawings with GD&T",
          "Understand cost vs capability tradeoffs",
          "Study real manufacturing case studies"
        ],
        keyTextbooks: [
          "Manufacturing Engineering and Technology (Kalpakjian, Schmid)",
          "Fundamentals of Modern Manufacturing (Groover)",
          "Manufacturing Processes for Design Professionals (Thompson)"
        ],
        onlineResources: [
          { name: "MIT OCW Manufacturing", url: "https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2004/", description: "MIT manufacturing course" },
          { name: "Fusion 360 CAM", url: "https://www.autodesk.com/products/fusion-360/", description: "Free CAD/CAM software for students" }
        ],
        prerequisites: ["materials-science", "eng-drawing"],
        relatedSubjects: ["machine-design-1", "industrial-engineering", "cnc-machining"]
      },
      {
        id: "control-systems-mech",
        name: "Control Systems",
        nameLatin: "Systemata Regendi",
        semester: 2,
        credits: 5,
        color: "#4a90d9",
        difficulty: 5,
        weeklyStudyHours: 8,
        description: "Classical control theory — transfer functions, block diagrams, stability analysis, root locus, Bode plots, and PID controllers.",
        whyItMatters: "Control systems are everywhere — automotive, robotics, HVAC, manufacturing automation. They make machines intelligent.",
        examFormat: "Written exam (50%) + MATLAB/Simulink projects (30%) + Lab (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "System modeling — differential equations to transfer functions",
          "Block diagrams and signal flow graphs",
          "Time response — first and second order systems",
          "Stability analysis — Routh-Hurwitz criterion",
          "Root locus method",
          "Frequency response — Bode plots, Nyquist plots",
          "Gain and phase margins",
          "PID controller design",
          "Lead-lag compensators",
          "Introduction to state-space methods"
        ],
        keyConcepts: [
          "Transfer function: H(s) = Output(s)/Input(s)",
          "Stability: all poles of H(s) must be in left half-plane",
          "Root locus shows how poles move with gain K",
          "Bode plots characterize frequency response",
          "PID controller: Gc(s) = Kp + Ki/s + Kd·s"
        ],
        highYieldFacts: [
          "Characteristic equation: 1 + G(s)H(s) = 0",
          "Routh criterion: no sign changes in first column = stable",
          "Phase margin > 0° and gain margin > 0 dB for stability",
          "2nd order: ζ = damping ratio, ωn = natural frequency",
          "PID: P (proportional), I (eliminates steady-state error), D (reduces overshoot)"
        ],
        studyTips: [
          "Master block diagram reduction techniques",
          "Practice root locus construction by hand",
          "Use MATLAB for Bode and Nyquist plots",
          "Understand the physical meaning of stability margins",
          "Design PID controllers and test in Simulink"
        ],
        keyTextbooks: [
          "Modern Control Engineering (Ogata)",
          "Control Systems Engineering (Nise)",
          "Feedback Control Systems (Phillips, Parr)"
        ],
        onlineResources: [
          { name: "MATLAB Control System Toolbox", url: "https://www.mathworks.com/products/control.html", description: "MATLAB control design tools" },
          { name: "Brian Douglas YouTube", url: "https://www.youtube.com/@BrianDouglasEE", description: "Excellent control systems video tutorials" }
        ],
        prerequisites: ["dynamics", "math-mech-2", "programming-mech"],
        relatedSubjects: ["robotics", "vibrations", "mechatronics"]
      },
      {
        id: "vibrations",
        name: "Mechanical Vibrations",
        nameLatin: "Vibrationes Mechanicae",
        semester: 2,
        credits: 4,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Free and forced vibrations, damped systems, multi-degree-of-freedom systems, vibration isolation, and modal analysis.",
        whyItMatters: "Vibrations affect every machine — from engines to bridges. Understanding and controlling them is critical for reliability and noise reduction.",
        examFormat: "Written exam (60%) + MATLAB projects (25%) + Lab (15%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Free vibration of SDOF systems",
          "Damped vibration — underdamped, critically damped, overdamped",
          "Forced vibration and resonance",
          "Rotating unbalance and base excitation",
          "Vibration isolation and absorption",
          "Two-degree-of-freedom systems",
          "Modal analysis introduction",
          "Continuous systems — strings, beams, plates",
          "Introduction to finite element vibration analysis"
        ],
        keyConcepts: [
          "Resonance occurs when forcing frequency = natural frequency",
          "Damping reduces vibration amplitude but can't eliminate it",
          "Vibration isolation uses soft springs below √2× natural frequency",
          "Modal analysis decomposes complex vibration into natural modes",
          "Critical speed of rotating machinery causes resonance"
        ],
        highYieldFacts: [
          "ωn = √(k/m), f = ωn/(2π)",
          "ζ = c/(2√(mk)), ωd = ωn√(1-ζ²)",
          "Transmissibility: TR = √(1+(2ζr)²)/√((1-r²)²+(2ζr)²)",
          "Resonance amplification: X/Xst = 1/(2ζ) at r=1",
          "Isolation: TR < 1 when r > √2"
        ],
        studyTips: [
          "Master SDOF systems before moving to MDOF",
          "Draw vibration response curves for different damping ratios",
          "Use MATLAB for modal analysis",
          "Connect vibration theory to real machines",
          "Practice resonance and isolation problems"
        ],
        keyTextbooks: [
          "Mechanical Vibrations (Rao)",
          "Engineering Vibration (Inman)",
          "Mechanical Vibrations: Theory and Applications (Kelly)"
        ],
        onlineResources: [
          { name: "The Efficient Engineer", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Vibration theory visual explanations" },
          { name: "MATLAB Vibrations", url: "https://www.mathworks.com/help/vib/", description: "MATLAB vibration analysis toolbox" }
        ],
        prerequisites: ["dynamics", "math-mech-2", "strength-materials"],
        relatedSubjects: ["control-systems-mech", "fea", "noise-control"]
      }
    ]
  },

  4: {
    title: "Professional Practice & Specialization",
    subtitle: "Year 4 — FEA, Mechatronics, Thesis & Electives",
    description: "Apply everything you've learned to real engineering problems — simulation, interdisciplinary design, and your graduation thesis.",
    credits: 60,
    survivalTips: [
      "Your thesis defines your degree — choose a topic you're passionate about",
      "FEA is the most valuable simulation skill for mechanical engineers",
      "Mechatronics combines ME, EE, and CS — it's the future of engineering",
      "Industrial engineering connects engineering to business",
      "Start your thesis early — don't leave it to the last semester"
    ],
    subjects: [
      {
        id: "fea",
        name: "Finite Element Analysis",
        nameLatin: "Analytic Elementorum Finitarum",
        semester: 1,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 5,
        weeklyStudyHours: 8,
        description: "FEA theory, mesh generation, element types, boundary conditions, structural and thermal analysis using ANSYS/Abaqus.",
        whyItMatters: "FEA is the industry standard for simulating stress, thermal, and dynamic behavior — essential for modern mechanical design.",
        examFormat: "Written exam (30%) + Software projects (50%) + Lab (20%)",
        hours: { lecture: 2, practice: 2, lab: 4 },
        topics: [
          "Introduction to FEA — discretization concept",
          "Element types — 1D, 2D, 3D",
          "Shape functions and interpolation",
          "Stiffness matrix assembly",
          "Boundary conditions and loading",
          "Structural analysis — linear and nonlinear",
          "Thermal analysis — steady-state and transient",
          "Mesh refinement and convergence",
          "Post-processing and result interpretation",
          "Introduction to ANSYS/Abaqus"
        ],
        keyConcepts: [
          "FEA subdivides complex geometry into simple elements",
          "Stiffness matrix: [K]{u} = {F}",
          "Convergence study ensures mesh-independent results",
          "Element quality affects accuracy",
          "Boundary conditions must match real physical constraints"
        ],
        highYieldFacts: [
          "[K]{u} = {F} is the FEA equation to solve",
          "h-refinement: smaller elements, p-refinement: higher order",
          "Triangular elements: CST (constant strain), LST (linear strain)",
          "Typical convergence: < 5% change in results between mesh refinements",
          "von Mises stress is the standard failure criterion in FEA"
        ],
        studyTips: [
          "Run FEA on simple problems first — validate against hand calculations",
          "Learn mesh quality metrics and when to refine",
          "Understand convergence — it's the most important concept",
          "Practice with ANSYS or Abaqus student versions",
          "Always verify FEA results make physical sense"
        ],
        keyTextbooks: [
          "A First Course in the Finite Element Method (Daryl Logan)",
          "The Finite Element Method: Its Basis and Fundamentals (Zienkiewicz)",
          "Introduction to Finite Elements in Engineering (Rajput)"
        ],
        onlineResources: [
          { name: "ANSYS Student", url: "https://www.ansys.com/academic/students", description: "Free ANSYS student license" },
          { name: "SimScale", url: "https://www.simscale.com/", description: "Cloud-based FEA/CFD platform" }
        ],
        prerequisites: ["strength-materials", "linear-algebra-mech", "programming-mech"],
        relatedSubjects: ["machine-design-1", "structural-analysis", "thermal-analysis"]
      },
      {
        id: "mechatronics",
        name: "Mechatronics",
        nameLatin: "Mechatronica",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Integration of mechanical, electrical, and software systems — sensors, actuators, microcontrollers, and PLC programming.",
        whyItMatters: "Mechatronics is the intersection of ME, EE, and CS — the discipline behind robotics, automation, and smart systems.",
        examFormat: "Written exam (25%) + Lab projects (50%) + Design project (25%)",
        hours: { lecture: 2, practice: 2, lab: 4 },
        topics: [
          "System architecture — mechanical, electrical, software",
          "Sensors — position, force, temperature, pressure",
          "Actuators — DC motors, steppers, servos, pneumatics",
          "Microcontroller programming (Arduino/STM32)",
          "Signal conditioning and data acquisition",
          "PLC programming — ladder logic",
          "Motor control — H-bridge, PID speed control",
          "Mechatronic system design methodology",
          "Testing and commissioning"
        ],
        keyConcepts: [
          "Mechatronics integrates mechanical, electrical, and software",
          "Sensors convert physical quantities to electrical signals",
          "Actuators convert electrical signals to mechanical motion",
          "PLCs are industrial controllers for automation",
          "PID control is the backbone of mechatronic systems"
        ],
        highYieldFacts: [
          "Arduino PWM: analogWrite(pin, 0-255) for motor speed control",
          "H-bridge: controls motor direction using 4 transistors",
          "Encoder resolution: CPR × 4 (quadrature decoding)",
          "PLC scan cycle: Input → Program → Output → Communication",
          "PID tuning: Ziegler-Nichols method for initial parameters"
        ],
        studyTips: [
          "Build projects — a robot or automated system",
          "Learn Arduino and PLC programming",
          "Understand sensor datasheets and signal conditioning",
          "Practice PID tuning on real systems",
          "Study how commercial products integrate mechatronics"
        ],
        keyTextbooks: [
          "Mechatronics: Electronic Control Systems (Bolton)",
          "Mechatronics: An Introduction (Alciatore, Histand)",
          "Introduction to Mechatronics (Norton)"
        ],
        onlineResources: [
          { name: "Arduino Project Hub", url: "https://projecthub.arduino.cc/", description: "Arduino project tutorials and examples" },
          { name: "PLC Fiddle", url: "https://www.plcfiddle.com/", description: "Free online PLC ladder logic simulator" }
        ],
        prerequisites: ["programming-mech", "control-systems-mech"],
        relatedSubjects: ["robotics", "automation", "control-systems-mech"]
      },
      {
        id: "robotics",
        name: "Robotics",
        nameLatin: "Robotica",
        semester: 1,
        credits: 4,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Robot kinematics, dynamics, trajectory planning, sensors, and programming for industrial and mobile robots.",
        whyItMatters: "Robotics combines mechanical design, control, and programming — one of the most exciting and growing fields in engineering.",
        examFormat: "Written exam (30%) + Robot projects (50%) + Lab (20%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: [
          "Robot classification and configurations",
          "Denavit-Hartenberg convention",
          "Forward kinematics",
          "Inverse kinematics",
          "Jacobian and velocity kinematics",
          "Robot dynamics",
          "Trajectory planning",
          "Robot sensors and perception",
          "ROS (Robot Operating System) introduction",
          "Industrial robot programming"
        ],
        keyConcepts: [
          "Forward kinematics: joint angles → end effector position",
          "Inverse kinematics: desired position → required joint angles",
          "Jacobian relates joint velocities to end effector velocities",
          "Singularity: Jacobian loses rank — robot loses a degree of freedom",
          "ROS provides middleware for robot software development"
        ],
        highYieldFacts: [
          "DH parameters: θ, d, a, α for each joint",
          "Homogeneous transformation: T = Rot(z,θ)Trans(z,d)Trans(x,a)Rot(x,α)",
          "Inverse kinematics may have multiple solutions",
          "Singularity: det(J) = 0",
          "Robot workspace: set of all reachable end effector positions"
        ],
        studyTips: [
          "Practice DH parameter assignment on different robot configurations",
          "Implement forward kinematics in MATLAB/Python",
          "Use ROS for practical robot programming",
          "Build a small robot arm project",
          "Study industrial robot applications"
        ],
        keyTextbooks: [
          "Introduction to Robotics (Craig)",
          "Robotics: Modelling, Planning and Control (Siciliano)",
          "Robot Dynamics and Control (Spong, Vidyasagar)"
        ],
        onlineResources: [
          { name: "ROS Wiki", url: "https://wiki.ros.org/", description: "Robot Operating System documentation" },
          { name: "MATLAB Robotics Toolbox", url: "https://www.mathworks.com/products/robotics.html", description: "Robotics simulation in MATLAB" }
        ],
        prerequisites: ["dynamics", "control-systems-mech", "programming-mech"],
        relatedSubjects: ["mechatronics", "control-systems-mech", "ai-engineering"]
      },
      {
        id: "project-management",
        name: "Engineering Project Management",
        nameLatin: "Gestio Projectorum Engineerica",
        semester: 2,
        credits: 3,
        color: "#4a90d9",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Project planning, scheduling, budgeting, team management, risk assessment, and engineering ethics.",
        whyItMatters: "Every engineering project requires management skills — planning, budgeting, and leading teams to deliver on time and within scope.",
        examFormat: "Written exam (40%) + Group project (60%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Project life cycle — initiation, planning, execution, closure",
          "Work breakdown structure (WBS)",
          "Gantt charts and critical path method (CPM)",
          "Budget estimation and cost control",
          "Risk assessment and mitigation",
          "Team leadership and communication",
          "Engineering ethics and professional responsibility",
          "Quality management — ISO 9001"
        ],
        keyConcepts: [
          "WBS decomposes a project into manageable tasks",
          "Critical path determines minimum project duration",
          "Risk management identifies and mitigates project threats",
          "Engineering ethics guides professional conduct",
          "Quality management ensures consistent output"
        ],
        studyTips: [
          "Practice creating Gantt charts and WBS",
          "Study real engineering project case studies",
          "Understand critical path analysis",
          "Read engineering ethics case studies",
          "Work on group projects to develop teamwork skills"
        ],
        keyTextbooks: [
          "Engineering Project Management (Burke)",
          "Project Management: A Systems Approach (Kerzner)",
          "Engineering Ethics (Martin, Schinzinger)"
        ],
        onlineResources: [
          { name: "Project Management Institute", url: "https://www.pmi.org/", description: "Project management standards and resources" },
          { name: "MS Project Tutorial", url: "https://support.microsoft.com/en-us/office", description: "Microsoft Project learning resources" }
        ],
        prerequisites: [],
        relatedSubjects: ["industrial-engineering", "thesis-research-mech"]
      },
      {
        id: "elective-mech-1",
        name: "Technical Elective I",
        nameLatin: "Electivum Technique I",
        semester: 1,
        credits: 4,
        color: "#e8a840",
        difficulty: 3,
        weeklyStudyHours: 5,
        description: "Specialized topics — options include HVAC Design, Automotive Engineering, Aerospace Fundamentals, or Renewable Energy Systems.",
        whyItMatters: "Electives let you specialize in your area of interest and prepare for your career direction.",
        examFormat: "Depends on chosen elective",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Depends on chosen elective track",
          "HVAC: heating, ventilation, air conditioning systems",
          "Automotive: engine design, vehicle dynamics, powertrain",
          "Aerospace: aerodynamics, propulsion, structural design",
          "Renewable energy: solar, wind, biomass systems"
        ],
        keyConcepts: [
          "Specialized knowledge deepens expertise in chosen direction",
          "Real-world applications in specific industry sectors",
          "Interdisciplinary thinking across mechanical subfields",
          "Industry standards and regulations",
          "Economic feasibility of engineering solutions"
        ],
        studyTips: [
          "Choose electives aligned with your career goals",
          "Engage with industry professionals when possible",
          "Work on hands-on projects related to the elective",
          "Research current trends in the chosen specialization",
          "Network with classmates who share similar interests"
        ],
        keyTextbooks: [
          "Depends on chosen elective",
          "HVAC: ASHRAE Handbook",
          "Automotive: Introduction to Internal Combustion Engines (Stone)",
          "Aerospace: Introduction to Flight (Anderson)"
        ],
        onlineResources: [
          { name: "Coursera Engineering", url: "https://www.coursera.org/browse/engineering", description: "Online engineering courses" },
          { name: "edX Engineering", url: "https://www.edx.org/learn/engineering", description: "Free engineering courses from top universities" }
        ],
        prerequisites: [],
        relatedSubjects: ["elective-mech-2"]
      },
      {
        id: "elective-mech-2",
        name: "Technical Elective II",
        nameLatin: "Electivum Technique II",
        semester: 2,
        credits: 4,
        color: "#e8a840",
        difficulty: 3,
        weeklyStudyHours: 5,
        description: "Additional specialization — options include Advanced FEA, CFD, Composite Materials, or Product Design.",
        whyItMatters: "Deepens your expertise and provides advanced skills valued by employers.",
        examFormat: "Depends on chosen elective",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Advanced FEA: nonlinear analysis, contact, fatigue simulation",
          "CFD: computational fluid dynamics, turbulence modeling",
          "Composite materials: layup design, failure criteria",
          "Product design: industrial design, prototyping, user experience"
        ],
        keyConcepts: [
          "Advanced simulation tools for complex engineering problems",
          "Computational methods solve problems beyond analytical capability",
          "Composite materials offer superior strength-to-weight ratio",
          "Product design balances function, aesthetics, and manufacturability"
        ],
        studyTips: [
          "Build a portfolio of work from your elective courses",
          "Apply skills from electives to your thesis project",
          "Seek internships in your chosen specialization",
          "Join competitions related to your interests",
          "Document your projects for future job applications"
        ],
        keyTextbooks: [
          "Depends on chosen elective",
          "CFD: Computational Fluid Dynamics (Versteeg, Malalasekera)",
          "Composites: Mechanics of Composite Materials (Kaw)",
          "Product Design: Sketching (Koos, Buijs)"
        ],
        onlineResources: [
          { name: "SimScale CFD", url: "https://www.simscale.com/", description: "Cloud-based CFD simulation" },
          { name: "GrabCAD", url: "https://grabcad.com/", description: "CAD models and engineering community" }
        ],
        prerequisites: [],
        relatedSubjects: ["thesis-research-mech"]
      },
      {
        id: "engineering-ethics-mech",
        name: "Engineering Ethics & Professional Practice",
        nameLatin: "Ethica Engineerica et Praxis Professionalis",
        semester: 2,
        credits: 3,
        color: "#8a6cc8",
        difficulty: 2,
        weeklyStudyHours: 3,
        description: "Professional responsibility, engineering ethics case studies, intellectual property, environmental law, and professional certification.",
        whyItMatters: "Engineers bear responsibility for public safety — ethical practice and professional certification are non-negotiable.",
        examFormat: "Written exam (50%) + Case study analysis (50%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Professional engineering ethics codes",
          "Case studies — engineering disasters and ethical failures",
          "Public safety and welfare",
          "Environmental responsibility and sustainability",
          "Intellectual property — patents, trademarks, trade secrets",
          "Contract law basics",
          "Professional certification and licensing",
          "Global engineering practice"
        ],
        keyConcepts: [
          "Engineers must prioritize public safety above all",
          "Ethical dilemmas require structured decision-making",
          "Sustainability is an engineering responsibility",
          "Intellectual property protects engineering innovations",
          "Professional certification demonstrates competence"
        ],
        studyTips: [
          "Study real engineering disaster case studies",
          "Discuss ethical dilemmas in groups",
          "Understand local and international engineering codes",
          "Read about intellectual property protection",
          "Consider the environmental impact of engineering decisions"
        ],
        keyTextbooks: [
          "Engineering Ethics (Martin, Schinzinger)",
          "Ethics in Engineering (Harris, Rabins, James)",
          "To Engineer Is Human (Petroski)"
        ],
        onlineResources: [
          { name: "NSPE Code of Ethics", url: "https://www.nspe.org/resources/ethics/code-ethics", description: "National Society of Professional Engineers ethics code" },
          { name: "IEEE Ethics", url: "https://www.ieee.org/about/corporate/governance/p7.html", description: "IEEE ethical guidelines" }
        ],
        prerequisites: [],
        relatedSubjects: ["project-management"]
      },
      {
        id: "thesis-research-mech",
        name: "Bachelor Thesis Research",
        nameLatin: "Thesis Bacalaureatus in Scientiis Mechanicis",
        semester: 2,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "Independent research project under faculty supervision — literature review, methodology, experiments/simulation, analysis, and thesis writing.",
        whyItMatters: "Your thesis demonstrates your ability to conduct independent engineering research and solve real problems.",
        examFormat: "Thesis document (60%) + Presentation and defense (40%)",
        hours: { lecture: 1, practice: 0, lab: 0 },
        topics: [
          "Research methodology",
          "Literature review and state of the art",
          "Experimental design or simulation setup",
          "Data collection and analysis",
          "Technical writing and thesis structure",
          "Oral presentation and defense",
          "Time management for long-term projects",
          "Academic integrity and citation standards"
        ],
        keyConcepts: [
          "A thesis must address a specific engineering problem",
          "Literature review shows understanding of the field",
          "Methodology must be rigorous and reproducible",
          "Results must be analyzed and discussed critically",
          "Clear technical writing is essential for impact"
        ],
        studyTips: [
          "Choose a topic you're genuinely interested in",
          "Meet regularly with your thesis advisor",
          "Start literature review early — it shapes your methodology",
          "Keep a detailed research journal",
          "Practice your defense presentation multiple times"
        ],
        keyTextbooks: [
          "How to Write a Better Thesis (Evans, Gruba, Zobel)",
          "The Craft of Research (Booth, Colomb, Williams)",
          "Engineering Research Methodology (Racusin)"
        ],
        onlineResources: [
          { name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic literature search engine" },
          { name: "Overleaf", url: "https://www.overleaf.com/", description: "Free online LaTeX editor for thesis writing" }
        ],
        prerequisites: [],
        relatedSubjects: ["project-management"]
      }
    ]
  }
};
