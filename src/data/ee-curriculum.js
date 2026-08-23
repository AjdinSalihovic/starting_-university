// ═══════════════════════════════════════════════════════════════════════════════
// Electrical Engineering — 4-Year Bachelor Program
// Inspired by University of Tuzla, Faculty of Electrical Engineering
// 240 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const EE_CURRICULUM = {
  1: {
    title: "Engineering Foundations",
    subtitle: "Year 1 — Mathematics, Physics & Circuit Basics",
    description: "Build the mathematical and physical foundations of electrical engineering — calculus, physics, circuit theory, and programming that all advanced courses depend on.",
    credits: 60,
    survivalTips: [
      "Mathematics is the language of engineering — master it early or struggle later",
      "Circuit analysis is cumulative — don't miss any lectures in the first semester",
      "Learn to use a breadboard and multimeter from day one",
      "Programming in C/MATLAB will be used throughout your degree — practice regularly",
      "Form study groups — engineering problems are best solved together"
    ],
    subjects: [
      {
        id: "math-ee-1",
        name: "Mathematics for Engineers I",
        nameLatin: "Mathematica pro Engineeris I",
        semester: 1,
        credits: 6,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Differential and integral calculus, limits, continuity, derivatives, applications to engineering problems — optimization, rates of change, and area calculations.",
        whyItMatters: "Every engineering equation involves calculus. Signal processing, control systems, electromagnetics — they all start with derivatives and integrals.",
        examFormat: "Written exam (70%) + Problem sets (30%)",
        hours: { lecture: 4, practice: 2, lab: 0 },
        topics: [
          "Limits and continuity",
          "Derivatives — rules and applications",
          "Optimization problems in engineering",
          "Techniques of integration",
          "Applications of integrals — area, volume, work",
          "Differential equations introduction",
          "Series and sequences",
          "Multivariable calculus basics"
        ],
        keyConcepts: [
          "Derivatives represent rates of change — fundamental to circuit analysis",
          "Integrals accumulate quantities — energy, charge, flux calculations",
          "Differential equations model dynamic systems — circuits, motors, controls",
          "Optimization finds max/min values — efficiency, power, cost",
          "Taylor series approximate complex functions for engineering analysis"
        ],
        highYieldFacts: [
          "d/dx(e^x) = e^x, d/dx(sin x) = cos x, d/dx(ln x) = 1/x",
          "Chain rule: d/dx[f(g(x))] = f'(g(x)) · g'(x)",
          "∫e^x dx = e^x + C, ∫(1/x) dx = ln|x| + C",
          "Euler's formula: e^(jθ) = cos θ + j sin θ — essential for AC circuit analysis",
          "Second derivative test: f''(x) < 0 → maximum, f''(x) > 0 → minimum"
        ],
        mnemonics: [
          { term: "Integration Methods", mnemonic: "UVW rule for integration by parts. LIATE for choosing u: Logarithmic, Inverse trig, Algebraic, Trig, Exponential" },
          { term: "Common Derivatives", mnemonic: "SSC — Sin→Cos, Sec→Sec·Tan, e^x→e^x. Remember: 'Some Students Cry' during exams" }
        ],
        practicalSkills: [
          "Solve engineering optimization problems",
          "Apply calculus to circuit analysis",
          "Compute areas and volumes of engineering structures",
          "Use MATLAB/Python for numerical calculus",
          "Set up and solve differential equations"
        ],
        learningOutcomes: [
          "Apply differentiation to engineering optimization problems",
          "Evaluate definite and indefinite integrals using various techniques",
          "Solve first-order ordinary differential equations",
          "Use multivariable calculus for engineering applications",
          "Approximate functions using Taylor series"
        ],
        studyTips: [
          "Practice problems daily — calculus is learned by doing",
          "Connect every concept to an engineering application",
          "Use Desmos/Wolfram Alpha to visualize functions",
          "Review trigonometric identities — they appear everywhere in EE",
          "Work through past exam problems as practice"
        ],
        keyTextbooks: [
          "Calculus: Early Transcendentals (Stewart)",
          "Advanced Engineering Mathematics (Kreyszig)",
          "Calculus for Engineers (Trim)"
        ],
        onlineResources: [
          { name: "Khan Academy Calculus", url: "https://www.khanacademy.org/math/calculus-1", description: "Free calculus video lessons with practice exercises" },
          { name: "MIT OCW Calculus", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", description: "MIT's single variable calculus with problem sets" }
        ],
        prerequisites: [],
        relatedSubjects: ["math-ee-2", "circuit-analysis-1"]
      },
      {
        id: "physics-ee",
        name: "Engineering Physics",
        nameLatin: "Physica Engineerica",
        semester: 1,
        credits: 5,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Mechanics, thermodynamics, electromagnetism, and wave physics with emphasis on electrical and electronic applications.",
        whyItMatters: "Electromagnetic theory is the foundation of all electrical engineering — from circuits to power systems to wireless communications.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Newtonian mechanics and energy",
          "Rotational dynamics",
          "Oscillations and wave motion",
          "Thermodynamics fundamentals",
          "Electrostatics — Coulomb's law, electric field",
          "Capacitance and dielectrics",
          "DC circuits — Ohm's law, Kirchhoff's laws",
          "Magnetic fields and forces",
          "Electromagnetic induction",
          "Maxwell's equations overview"
        ],
        keyConcepts: [
          "Conservation of energy applies to all engineering systems",
          "Coulomb's law governs electrostatic forces between charges",
          "Kirchhoff's laws (KCL, KVL) are fundamental to circuit analysis",
          "Faraday's law of induction powers generators and transformers",
          "Maxwell's equations unify electricity and magnetism"
        ],
        highYieldFacts: [
          "F = ma (Newton), V = IR (Ohm), F = qE (Coulomb)",
          "Energy stored in capacitor: E = ½CV²",
          "Energy stored in inductor: E = ½LI²",
          "Faraday's law: EMF = -dΦ/dt",
          "Speed of light: c = 1/√(μ₀ε₀) ≈ 3×10⁸ m/s"
        ],
        mnemonics: [
          { term: "Kirchhoff's Laws", mnemonic: "KCL at Nodes: currents in = currents out. KVL in Loops: voltage rises = voltage drops" },
          { term: "Right Hand Rule", mnemonic: "Fingers = field, Thumb = current, Palm = force. Or: curl fingers from I to B, thumb gives F" }
        ],
        studyTips: [
          "Draw free body diagrams for every mechanics problem",
          "Practice circuit problems with Kirchhoff's laws daily",
          "Use PhET simulations for electromagnetic visualization",
          "Connect physics concepts to their EE applications",
          "Solve problems in groups — discuss different approaches"
        ],
        keyTextbooks: [
          "Physics for Scientists and Engineers (Serway, Jewett)",
          "University Physics (Young, Freedman)",
          "Fundamentals of Physics (Halliday, Resnick, Walker)"
        ],
        onlineResources: [
          { name: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics", description: "Free physics video lessons" },
          { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics and electronics simulations" }
        ],
        prerequisites: [],
        relatedSubjects: ["circuit-analysis-1", "electromagnetics"]
      },
      {
        id: "circuit-analysis-1",
        name: "Circuit Analysis I",
        nameLatin: "Analytic Circuitorum I",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "DC circuit analysis — Ohm's law, Kirchhoff's laws, nodal and mesh analysis, superposition, Thevenin/Norton equivalents, and operational amplifiers.",
        whyItMatters: "Circuit analysis is THE core skill of electrical engineering. Every subsequent course — analog, digital, power, controls — builds on these fundamentals.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Voltage, current, resistance — Ohm's law",
          "Power and energy in circuits",
          "Kirchhoff's Current Law (KCL)",
          "Kirchhoff's Voltage Law (KVL)",
          "Nodal analysis",
          "Mesh analysis",
          "Superposition theorem",
          "Thevenin and Norton equivalents",
          "Maximum power transfer",
          "Operational amplifiers — ideal model"
        ],
        topicDetails: {
          "Nodal analysis": "Apply KCL at each node. Express currents in terms of node voltages using Ohm's law. Solve the resulting system of linear equations. Reference node (ground) simplifies calculations.",
          "Thevenin and Norton equivalents": "Any linear two-terminal circuit can be replaced by Vth in series with Rth (Thevenin) or In in parallel with Rn (Norton). Find Vth = open circuit voltage, Rth = equivalent resistance with sources killed."
        },
        keyConcepts: [
          "Ohm's law: V = IR — the most fundamental circuit equation",
          "KCL: sum of currents entering = sum leaving (charge conservation)",
          "KVL: sum of voltage drops around any loop = 0 (energy conservation)",
          "Superposition: response = sum of responses from each source acting alone",
          "Thevenin's theorem: simplify complex circuits to Vth + Rth"
        ],
        highYieldFacts: [
          "Power: P = VI = I²R = V²/R",
          "Series resistors: Rtotal = R1 + R2 + ...",
          "Parallel resistors: 1/Rtotal = 1/R1 + 1/R2 + ...",
          "Voltage divider: Vout = Vin × R2/(R1+R2)",
          "Op-amp rules: V+ = V- (virtual short), I+ = I- = 0"
        ],
        mnemonics: [
          { term: "KVL Polarity", mnemonic: "VOLT — Voltage rises are positive, Ohm drops are negative, Loops sum to zero, Traversing in current direction = drop" },
          { term: "Thevenin Steps", mnemonic: "VOC (open circuit voltage), RTH (kill sources, find R), DRAW (Vth in series with Rth)" }
        ],
        practicalSkills: [
          "Build and measure DC circuits on a breadboard",
          "Use multimeter for voltage, current, and resistance measurements",
          "Perform nodal and mesh analysis by hand",
          "Calculate Thevenin/Norton equivalents",
          "Simulate circuits using LTspice or Multisim"
        ],
        learningOutcomes: [
          "Apply Ohm's law and Kirchhoff's laws to DC circuits",
          "Perform nodal and mesh analysis for circuit solving",
          "Calculate Thevenin and Norton equivalent circuits",
          "Analyze circuits with operational amplifiers",
          "Build and test DC circuits in the laboratory"
        ],
        studyTips: [
          "Draw circuit diagrams for every problem — visual clarity helps",
          "Check units at every step — catches errors early",
          "Practice 5 circuit problems daily until it becomes automatic",
          "Simulate your hand calculations in LTspice to verify",
          "Always verify KCL and KVL as a sanity check on your answers"
        ],
        keyTextbooks: [
          "Engineering Circuit Analysis (Hayt, Kemmerly, Durbin)",
          "Fundamentals of Electric Circuits (Alexander, Sadiku)",
          "Electric Circuits (Nilsson, Riedel)"
        ],
        onlineResources: [
          { name: "All About Circuits", url: "https://www.allaboutcircuits.com/", description: "Free textbook and worksheets for circuit theory" },
          { name: "MIT OCW Circuits", url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", description: "MIT circuits course with video lectures" },
          { name: "LTspice", url: "https://www.analog.com/en/design-center/design-tools-and-calculators/ltspice-simulator.html", description: "Free circuit simulation software from Analog Devices" }
        ],
        apps: [
          { name: "EveryCircuit", platform: "Android/iOS", price: "Free/Premium", description: "Interactive circuit simulator with real-time visualization" }
        ],
        prerequisites: [],
        relatedSubjects: ["circuit-analysis-2", "electronics-1"]
      },
      {
        id: "programming-ee",
        name: "Programming for Engineers",
        nameLatin: "Programmatio pro Engineeris",
        semester: 1,
        credits: 4,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "C programming language fundamentals — variables, control structures, functions, arrays, pointers, and file I/O for engineering applications.",
        whyItMatters: "Programming is essential for embedded systems, signal processing, automation, and simulation. C is the foundation for microcontroller and firmware development.",
        examFormat: "Written exam (40%) + Programming projects (60%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "C syntax — variables, data types, operators",
          "Control structures — if/else, switch, loops",
          "Functions and scope",
          "Arrays and strings",
          "Pointers and memory management",
          "Structures and file I/O",
          "Introduction to algorithms",
          "Debugging techniques"
        ],
        keyConcepts: [
          "C is the language of embedded systems and firmware",
          "Pointers give direct memory access — powerful but dangerous",
          "Arrays store sequential data — fundamental for signal processing",
          "Functions enable modular, reusable code",
          "Debugging is a critical engineering skill"
        ],
        highYieldFacts: [
          "Arrays are zero-indexed in C: arr[0] to arr[n-1]",
          "Pointers store memory addresses: int *p = &x",
          "malloc/free for dynamic memory allocation",
          "scanf/printf for input/output in C",
          "Buffer overflow is the most common C security vulnerability"
        ],
        mnemonics: [
          { term: "C Data Types", mnemonic: "char (1 byte), short (2), int (4), long (8), float (4), double (8) — 'Can She Introduce Long Floats Double?'" }
        ],
        studyTips: [
          "Write code every day — programming is a muscle",
          "Start with simple programs, then build complexity",
          "Use a debugger (GDB) instead of printf debugging",
          "Read other people's code — learn different styles",
          "Build small projects: calculator, file processor, game"
        ],
        keyTextbooks: [
          "The C Programming Language (Kernighan, Ritchie)",
          "C Programming: A Modern Approach (King)",
          "Head First C (Griffiths, Griffiths)"
        ],
        onlineResources: [
          { name: "CS50 (Harvard)", url: "https://cs50.harvard.edu/", description: "World's best intro to CS and C programming — free" },
          { name: "Learn-C.org", url: "https://www.learn-c.org/", description: "Interactive C programming tutorials" },
          { name: "GeeksforGeeks C", url: "https://www.geeksforgeeks.org/c-programming-language/", description: "C programming reference and practice problems" }
        ],
        apps: [
          { name: "Replit", platform: "Web/Mobile", price: "Free/Premium", description: "Online IDE supporting C compilation and execution" }
        ],
        prerequisites: [],
        relatedSubjects: ["microcontrollers", "digital-systems"]
      },
      {
        id: "descriptive-geometry",
        name: "Engineering Drawing & CAD",
        nameLatin: "Descriptiva Geometria et CAD",
        semester: 2,
        credits: 3,
        color: "#e8a840",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Technical drawing principles, orthographic projection, isometric views, and introduction to Computer-Aided Design (CAD) software.",
        whyItMatters: "Engineering drawings are the universal language of manufacturing. CAD skills are essential for PCB design, mechanical components, and system visualization.",
        examFormat: "Drawing portfolio (50%) + CAD project (50%)",
        hours: { lecture: 1, practice: 1, lab: 3 },
        topics: [
          "Orthographic projection (3rd angle)",
          "Isometric drawing",
          "Section views and details",
          "Dimensioning and tolerancing",
          "Introduction to CAD (AutoCAD/SolidWorks)",
          "PCB layout fundamentals",
          "Schematic symbol creation",
          "Assembly drawings"
        ],
        keyConcepts: [
          "Orthographic projection shows 3 views: front, top, right side",
          "Dimensioning follows ISO/ANSI standards",
          "Tolerancing defines acceptable manufacturing variation",
          "CAD enables precise digital design and simulation",
          "PCB layout is electrical engineering drawing"
        ],
        studyTips: [
          "Practice sketching by hand before using CAD",
          "Learn keyboard shortcuts — they dramatically speed up CAD work",
          "Study real engineering drawings from manufacturers",
          "Focus on understanding projection rules — they're exam favorites"
        ],
        keyTextbooks: [
          "Engineering Drawing (N.D. Bhatt)",
          "Technical Drawing with Engineering Graphics (Giesecke)",
          "AutoCAD and Its Applications (Giesecke)"
        ],
        onlineResources: [
          { name: "AutoCAD Student", url: "https://www.autodesk.com/education/students", description: "Free AutoCAD for students" },
          { name: "Onshape", url: "https://www.onshape.com/", description: "Free cloud-based CAD for education" }
        ],
        apps: [
          { name: "AutoCAD", platform: "Desktop", price: "Free (student)", description: "Industry-standard CAD software" }
        ],
        prerequisites: [],
        relatedSubjects: ["pcb-design", "mechanical-engineering"]
      },
      {
        id: "math-ee-2",
        name: "Mathematics for Engineers II",
        nameLatin: "Mathematica pro Engineeris II",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Linear algebra, vector calculus, Fourier analysis, and Laplace transforms — mathematical tools for signals, systems, and electromagnetic theory.",
        whyItMatters: "Linear algebra is essential for signal processing and control systems. Fourier and Laplace transforms are the mathematical backbone of circuit and system analysis.",
        examFormat: "Written exam (70%) + Problem sets (30%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Matrices and determinants",
          "Eigenvalues and eigenvectors",
          "Vector calculus — gradient, divergence, curl",
          "Line and surface integrals",
          "Fourier series",
          "Fourier transform",
          "Laplace transform",
          "Transfer functions"
        ],
        topicDetails: {
          "Fourier transform": "Decomposes signals into frequency components. X(f) = ∫x(t)e^(-j2πft)dt. Fundamental to signal processing, communications, and filter design.",
          "Laplace transform": "Generalizes Fourier transform to complex frequency s = σ + jω. Converts differential equations to algebraic equations. F(s) = ∫f(t)e^(-st)dt."
        },
        keyConcepts: [
          "Matrix operations are fundamental for solving systems of equations",
          "Eigenvalues reveal natural frequencies and modes of systems",
          "Fourier analysis decomposes signals into sinusoidal components",
          "Laplace transforms convert differential equations to algebraic equations",
          "Transfer functions characterize linear time-invariant systems"
        ],
        highYieldFacts: [
          "L{e^(at)} = 1/(s-a), L{sin(ωt)} = ω/(s²+ω²)",
          "Fourier: any periodic signal = sum of sinusoids",
          "Eigenvalue equation: Av = λv",
          "Laplace converts convolution to multiplication: L{f*g} = F(s)·G(s)",
          "Determinant of 2×2 matrix: det = ad - bc"
        ],
        mnemonics: [
          { term: "Laplace Pairs", mnemonic: "L{1}=1/s, L{t}=1/s², L{e^at}=1/(s-a), L{sin ωt}=ω/(s²+ω²), L{cos ωt}=s/(s²+ω²)" },
          { term: "Vector Operations", mnemonic: "Gradient points uphill, Divergence measures source/sink, Curl measures rotation" }
        ],
        studyTips: [
          "Master matrix operations — they appear in every EE course",
          "Practice Fourier series problems until they're automatic",
          "Use MATLAB/Python for transform visualization",
          "Connect Laplace transforms directly to circuit analysis",
          "Review complex number arithmetic — j is everywhere in EE"
        ],
        keyTextbooks: [
          "Advanced Engineering Mathematics (Kreyszig)",
          "Engineering Mathematics (Stroud, Booth)",
          "Linear Algebra and Its Applications (Strang)"
        ],
        onlineResources: [
          { name: "MIT OCW Linear Algebra", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/", description: "Gilbert Strang's legendary linear algebra course" },
          { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Visual explanations of linear algebra and Fourier transforms" }
        ],
        apps: [
          { name: "MATLAB", platform: "Desktop/Mobile", price: "Free (student)", description: "Industry-standard numerical computing for EE" }
        ],
        prerequisites: ["math-ee-1"],
        relatedSubjects: ["signals-systems", "control-systems", "electromagnetics"]
      },
      {
        id: "digital-systems",
        name: "Digital Systems",
        nameLatin: "Systema Digitalia",
        semester: 2,
        credits: 5,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Number systems, Boolean algebra, logic gates, combinational and sequential circuits, flip-flops, counters, registers, and introduction to FPGA.",
        whyItMatters: "Digital systems are the foundation of computers, microcontrollers, and all modern electronics. Understanding digital logic is essential for embedded systems and digital design.",
        examFormat: "Written exam (50%) + Lab projects (50%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Binary and hexadecimal number systems",
          "Boolean algebra — theorems and simplification",
          "Logic gates — AND, OR, NOT, NAND, NOR, XOR",
          "Karnaugh maps for simplification",
          "Combinational circuits — mux, decoder, adder",
          "Sequential circuits — flip-flops (D, JK, T)",
          "Registers and counters",
          "Finite state machines",
          "Introduction to VHDL/Verilog",
          "Introduction to FPGA design"
        ],
        keyConcepts: [
          "Boolean algebra simplifies digital circuit design",
          "Karnaugh maps provide visual simplification of logic expressions",
          "Sequential circuits have memory — output depends on current state AND input",
          "Flip-flops store one bit of data",
          "Finite state machines model any digital system's behavior"
        ],
        highYieldFacts: [
          "De Morgan's laws: (A+B)' = A'·B' and (A·B)' = A'+B'",
          "NAND and NOR are universal gates — any logic can be built from them",
          "D flip-flop captures input on clock edge: Q(next) = D",
          "JK flip-flop: J=K=1 toggles, J=K=0 holds",
          "A 4-variable K-map has 16 cells arranged in Gray code order"
        ],
        mnemonics: [
          { term: "Truth Tables", mnemonic: "AND = both 1 → 1. OR = any 1 → 1. NAND = AND then NOT. NOR = OR then NOT. XOR = different → 1" },
          { term: "K-Map Adjacency", mnemonic: "Cells differ by only 1 bit. Wrap-around is allowed. Group powers of 2: 1, 2, 4, 8, 16" }
        ],
        practicalSkills: [
          "Implement logic circuits on breadboards",
          "Use logic analyzer to observe digital signals",
          "Write VHDL/Verilog for simple circuits",
          "Program FPGAs with basic designs",
          "Simulate digital circuits using ModelSim"
        ],
        learningOutcomes: [
          "Simplify Boolean expressions using algebra and K-maps",
          "Design combinational circuits from specifications",
          "Design sequential circuits using flip-flops",
          "Implement finite state machines",
          "Write basic VHDL/Verilog code"
        ],
        studyTips: [
          "Draw truth tables for every problem — they clarify the logic",
          "Practice K-map simplification until it's second nature",
          "Build actual circuits on breadboards — theory alone isn't enough",
          "Simulate designs in ModelSim before building",
          "Learn state machine diagrams — they appear in every digital course"
        ],
        keyTextbooks: [
          "Digital Design (Mano, Ciletti)",
          "Fundamentals of Digital Logic (Roth)",
          "Digital Design and Computer Architecture (Harris, Harris)"
        ],
        onlineResources: [
          { name: "Nand2Tetris", url: "https://www.nand2tetris.org/", description: "Build a computer from logic gates to high-level language — free course" },
          { name: "VHDL Tutorial", url: "https://www.nandland.com/vhdl/tutorials/index.html", description: "Free VHDL tutorials with examples" }
        ],
        apps: [
          { name: "Logisim Evolution", platform: "Desktop", price: "Free", description: "Digital logic circuit simulator" }
        ],
        prerequisites: [],
        relatedSubjects: ["microcontrollers", "fpga-design"]
      }
    ]
  },

  2: {
    title: "Core Electrical Sciences",
    subtitle: "Year 2 — Electronics, Signals & Electromagnetics",
    description: "Dive into analog and digital electronics, signal analysis, electromagnetic theory, and measurement techniques that define the electrical engineering discipline.",
    credits: 60,
    survivalTips: [
      "Electronics is where theory meets practice — spend time in the lab",
      "Signals and systems is abstract but incredibly powerful — persist through the difficulty",
      "Electromagnetics is mathematically intensive — review vector calculus regularly",
      "Learn to read datasheets — it's a practical skill used daily in industry",
      "Start using oscilloscopes and spectrum analyzers — they're your eyes in the lab"
    ],
    subjects: [
      {
        id: "electronics-1",
        name: "Electronics I",
        nameLatin: "Electronica I",
        semester: 1,
        credits: 6,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Semiconductor physics, diodes, BJT and MOSFET transistors, biasing, small-signal analysis, and basic amplifier circuits.",
        whyItMatters: "Electronics is the art of controlling electron flow. Every device — from smartphones to power grids — relies on the transistors and circuits you learn here.",
        examFormat: "Written exam (50%) + Lab work (30%) + Design project (20%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Semiconductor physics — doping, PN junctions",
          "Diode circuits — rectifiers, clippers, clampers",
          "BJT transistor — biasing and small-signal model",
          "Common emitter, collector, base configurations",
          "MOSFET transistor — biasing and models",
          "Common source amplifier",
          "Differential amplifier",
          "Current mirrors and active loads",
          "Frequency response of amplifiers",
          "Introduction to operational amplifiers"
        ],
        topicDetails: {
          "BJT small-signal analysis": "Replace transistor with hybrid-π or T-model. Calculate gm = IC/VT, rπ = β/gm. Use superposition for DC bias and AC analysis separately.",
          "MOSFET operation regions": "Cutoff: VGS < VT. Linear: VDS < VGS - VT. Saturation: VDS ≥ VGS - VT. Amplifiers operate in saturation region."
        },
        keyConcepts: [
          "Semiconductors can be doped to create N-type and P-type material",
          "Diodes conduct current in one direction only",
          "BJTs are current-controlled devices; MOSFETs are voltage-controlled",
          "Small-signal analysis linearizes nonlinear devices around bias point",
          "Amplifier gain, input impedance, and output impedance characterize performance"
        ],
        highYieldFacts: [
          "VT (thermal voltage) ≈ 26mV at room temperature",
          "BJT current gain: IC = β·IB, typically β = 100-300",
          "MOSFET drain current (saturation): ID = ½μnCox(W/L)(VGS-VT)²",
          "Common emitter voltage gain: Av = -gm·RC",
          "Input impedance of BJT CE amplifier: rπ ≈ β·VT/IC"
        ],
        mnemonics: [
          { term: "BJT Configurations", mnemonic: "CE = high gain, CC = buffer (unity gain, high current), CB = high frequency" },
          { term: "MOSFET Regions", mnemonic: "CUT off = no current, LINEAR = low VDS, SATuration = amplifier region. Remember: 'CLS'" }
        ],
        studyTips: [
          "Always do DC bias analysis first, then small-signal AC analysis",
          "Draw equivalent circuits for every configuration",
          "Build and measure amplifiers in the lab — compare with theory",
          "Practice calculating gain, Zin, and Zout for each configuration",
          "Study datasheets for real transistors (2N3904, 2N7000)"
        ],
        keyTextbooks: [
          "Microelectronic Circuits (Sedra, Smith)",
          "Electronic Devices and Circuit Theory (Boylestad)",
          "Fundamentals of Microelectronics (Razavi)"
        ],
        onlineResources: [
          { name: "All About Circuits", url: "https://www.allaboutcircuits.com/textbook/semiconductors/", description: "Free semiconductor and electronics textbook" },
          { name: "MIT OCW Electronics", url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", description: "MIT electronics course with video lectures" }
        ],
        apps: [
          { name: "EveryCircuit", platform: "Android/iOS", price: "Free/Premium", description: "Interactive circuit simulator with transistor models" }
        ],
        prerequisites: ["circuit-analysis-1", "physics-ee"],
        relatedSubjects: ["electronics-2", "analog-design"]
      },
      {
        id: "signals-systems",
        name: "Signals and Systems",
        nameLatin: "Signales et Systemata",
        semester: 1,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Continuous and discrete-time signals, LTI systems, convolution, Fourier series/transform, Laplace transform, Z-transform, and frequency response.",
        whyItMatters: "Signals and systems is the mathematical framework for communications, control, DSP, and every area that processes information in electrical engineering.",
        examFormat: "Written exam (60%) + MATLAB projects (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Continuous-time signals and systems",
          "Discrete-time signals and systems",
          "Linear time-invariant (LTI) systems",
          "Convolution integral and sum",
          "Fourier series representation",
          "Continuous-time Fourier transform (CTFT)",
          "Discrete-time Fourier transform (DTFT)",
          "Laplace transform for system analysis",
          "Z-transform for discrete systems",
          "Transfer functions and frequency response"
        ],
        keyConcepts: [
          "LTI systems are fully characterized by their impulse response",
          "Convolution computes the output of an LTI system",
          "Fourier transform reveals the frequency content of signals",
          "Transfer function H(s) = Y(s)/X(s) characterizes system behavior",
          "Stability requires all poles of H(s) to be in the left half-plane"
        ],
        highYieldFacts: [
          "Convolution in time = multiplication in frequency",
          "Nyquist theorem: sampling rate ≥ 2× max signal frequency",
          "Parseval's theorem: energy in time = energy in frequency",
          "Stability: all poles of H(s) must have negative real parts",
          "Bandwidth of a system defines its frequency response range"
        ],
        mnemonics: [
          { term: "Transform Pairs", mnemonic: "Time domain ↔ Frequency domain: impulse↔1, step↔1/s, e^at↔1/(s-a), sin ωt↔ω/(s²+ω²)" },
          { term: "Stability Rules", mnemonic: "BIBO stable: impulse response is absolutely integrable. All poles in left half-plane. Gain margin and phase margin positive" }
        ],
        studyTips: [
          "Master the four transforms: Fourier, Laplace, Z, DTFT",
          "Practice convolution by hand — it appears in every exam",
          "Use MATLAB/Python to visualize signal transformations",
          "Connect abstract math to concrete engineering applications",
          "Work through problems from Oppenheim & Willsky textbook"
        ],
        keyTextbooks: [
          "Signals and Systems (Oppenheim, Willsky)",
          "Signals and Systems (Haykin, Van Veen)",
          "Signal Processing First (McClellan, Schafer, Yoder)"
        ],
        onlineResources: [
          { name: "MIT OCW Signals", url: "https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/", description: "MIT signals and systems with video lectures" },
          { name: "MATLAB Signal Processing", url: "https://www.mathworks.com/products/signal.html", description: "Signal processing toolbox documentation" }
        ],
        apps: [
          { name: "MATLAB", platform: "Desktop", price: "Free (student)", description: "Signal processing and system analysis" }
        ],
        prerequisites: ["math-ee-2", "circuit-analysis-1"],
        relatedSubjects: ["control-systems", "digital-signal-processing", "communications"]
      },
      {
        id: "electromagnetics",
        name: "Electromagnetic Theory",
        nameLatin: "Theoria Electromagnetica",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "Maxwell's equations, electromagnetic waves, transmission lines, waveguides, antennas, and electromagnetic compatibility.",
        whyItMatters: "Electromagnetics underlies all wireless communication, radar, power transmission, and electromagnetic compatibility. It's the most mathematically rigorous EE course.",
        examFormat: "Written exam (70%) + Simulation project (30%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Vector analysis review",
          "Electrostatics — Gauss's law",
          "Magnetostatics — Ampere's law",
          "Maxwell's equations (differential and integral forms)",
          "Electromagnetic wave propagation",
          "Plane waves in free space and media",
          "Transmission line theory",
          "Smith chart and impedance matching",
          "Waveguides and resonators",
          "Antenna fundamentals"
        ],
        keyConcepts: [
          "Maxwell's equations are the foundation of all electrical engineering",
          "Changing magnetic field creates electric field (Faraday's law)",
          "Changing electric field creates magnetic field (displacement current)",
          "Electromagnetic waves propagate at the speed of light",
          "Impedance matching maximizes power transfer"
        ],
        highYieldFacts: [
          "Maxwell's 4 equations: Gauss (E), Gauss (B), Faraday, Ampere-Maxwell",
          "Wave impedance in free space: η₀ ≈ 377Ω",
          "Intrinsic impedance: η = √(μ/ε)",
          "Power flow direction given by Poynting vector: S = E × H",
          "Transmission line impedance: Z₀ = √(L/C)"
        ],
        mnemonics: [
          { term: "Maxwell's Equations", mnemonic: "∇·D = ρ (charges create E fields). ∇·B = 0 (no magnetic monopoles). ∇×E = -∂B/∂t (Faraday). ∇×H = J + ∂D/∂t (Ampere-Maxwell)" },
          { term: "Smith Chart Quadrants", mnemonic: "Top half = inductive (positive reactance). Bottom half = capacitive (negative reactance). Center = matched load" }
        ],
        studyTips: [
          "Master vector calculus first — it's the language of EM",
          "Draw field diagrams for every problem",
          "Use CST or HFSS for electromagnetic simulation",
          "Practice Smith chart problems — they're essential for RF engineering",
          "Connect EM theory to practical applications: antennas, transmission lines"
        ],
        keyTextbooks: [
          "Engineering Electromagnetics (Inan, Inan)",
          "Elements of Electromagnetics (Sadiku)",
          "Electromagnetics with Applications (Kraus)"
        ],
        onlineResources: [
          { name: "MIT OCW Electromagnetics", url: "https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-fall-2005/", description: "MIT electromagnetics course with lecture notes" },
          { name: "CST Studio", url: "https://www.3ds.com/products/simulia/cst-studio-suite", description: "Electromagnetic simulation software (student license available)" }
        ],
        apps: [],
        prerequisites: ["physics-ee", "math-ee-2"],
        relatedSubjects: ["rf-engineering", "antenna-design", "microwave-engineering"]
      },
      {
        id: "analog-electronics",
        name: "Analog Electronics",
        nameLatin: "Electronica Analogica",
        semester: 2,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Advanced amplifier design — feedback, filters, oscillators, power amplifiers, voltage regulators, and analog signal conditioning.",
        whyItMatters: "Analog electronics is where theory meets real-world design. Sensor interfaces, audio systems, power supplies — all rely on analog circuit design skills.",
        examFormat: "Written exam (45%) + Design projects (35%) + Lab work (20%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Feedback theory — positive and negative feedback",
          "Op-amp circuits — inverting, non-inverting, differential",
          "Active filters — Butterworth, Chebyshev",
          "Oscillators — RC, LC, crystal",
          "Power amplifiers — Class A, B, AB, D",
          "Voltage regulators — linear and switching",
          "Bandgap references",
          "Analog signal conditioning",
          "Noise in analog circuits",
          "Layout considerations for analog design"
        ],
        keyConcepts: [
          "Negative feedback stabilizes gain and improves linearity",
          "Active filters use op-amps for precise frequency response",
          "Oscillators use positive feedback to generate periodic signals",
          "Class AB output stages eliminate crossover distortion",
          "Bandgap references provide temperature-independent voltage"
        ],
        highYieldFacts: [
          "Op-amp with negative feedback: Vout = Vin × (1 + R2/R1) for non-inverting",
          "Butterworth filter: maximally flat passband, -20n dB/decade rolloff",
          "Barkhausen criterion for oscillation: loop gain = 1, phase shift = 0°",
          "Class AB bias voltage ≈ 2 × VBE ≈ 1.2V for crossover distortion elimination",
          "Bandgap reference ≈ 1.25V (combines PTAT and CTAT voltages)"
        ],
        mnemonics: [
          { term: "Filter Types", mnemonic: "Butterworth = flat passband. Chebyshev = steep rolloff with ripple. Bessel = flat group delay (good for audio)" },
          { term: "Amplifier Classes", mnemonic: "A = always on (linear, hot). B = 50% duty (efficient, crossover distortion). AB = compromise. D = switching (most efficient)" }
        ],
        studyTips: [
          "Design and build filters in the lab — theory alone is insufficient",
          "Use Bode plots to analyze frequency response",
          "Study real op-amp datasheets (LM741, OP07, TL072)",
          "Practice filter design using filter design tools",
          "Measure and compare actual vs. theoretical performance"
        ],
        keyTextbooks: [
          "Microelectronic Circuits (Sedra, Smith)",
          "Analysis and Design of Analog Integrated Circuits (Gray, Hurst)",
          "Op Amps for Everyone (Ron Mancini — TI)"
        ],
        onlineResources: [
          { name: "TI Analog Design Guide", url: "https://www.ti.com/lit/an/slyt185/slyt185.pdf", description: "Texas Instruments analog design application notes" },
          { name: "Analog Devices Wiki", url: "https://wiki.analog.com/", description: "Comprehensive analog and mixed-signal design resources" }
        ],
        apps: [
          { name: "LTspice", platform: "Desktop", price: "Free", description: "Analog circuit simulation by Analog Devices" }
        ],
        prerequisites: ["electronics-1", "circuit-analysis-1"],
        relatedSubjects: ["electronics-2", "power-electronics", "rf-engineering"]
      },
      {
        id: "measurement-instrumentation",
        name: "Measurement & Instrumentation",
        nameLatin: "Mensura et Instrumentatio",
        semester: 2,
        credits: 4,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Measurement principles, transducers, signal conditioning, data acquisition, oscilloscopes, spectrum analyzers, and measurement uncertainty.",
        whyItMatters: "You can't improve what you can't measure. Instrumentation skills are essential for every lab-based engineering career and for validating designs.",
        examFormat: "Written exam (40%) + Lab reports (40%) + Project (20%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: [
          "Measurement system model",
          "Transducers — temperature, pressure, strain, position",
          "Signal conditioning — amplification, filtering",
          "Bridge circuits — Wheatstone bridge",
          "Oscilloscope operation and triggering",
          "Spectrum analyzer fundamentals",
          "Data acquisition systems (DAQ)",
          "Analog-to-digital conversion (ADC)",
          "Digital-to-analog conversion (DAC)",
          "Measurement uncertainty and error analysis"
        ],
        keyConcepts: [
          "Every measurement has uncertainty — quantify it",
          "Transducers convert physical quantities to electrical signals",
          "Signal conditioning prepares signals for measurement or processing",
          "ADC resolution determines the smallest detectable change",
          "Impedance matching is critical for accurate measurements"
        ],
        highYieldFacts: [
          "ADC resolution: N bits → 2^N levels → voltage resolution = Vref/2^N",
          "Wheatstone bridge: Vout/Vs = ΔR/(4R) for small changes",
          "Oscilloscope bandwidth should be ≥ 3× the highest frequency measured",
          "Quantization error ≈ ±0.5 LSB",
          "SNR (dB) = 6.02N + 1.76 for N-bit ADC"
        ],
        mnemonics: [
          { term: "ADC Types", mnemonic: "SAR = serial, successive approximation (moderate speed, good resolution). Flash = parallel, fastest (expensive). Sigma-Delta = oversampling, highest resolution (slowest)" }
        ],
        studyTips: [
          "Use every lab instrument — oscilloscope, DMM, spectrum analyzer, function generator",
          "Measure real signals and compare with theory",
          "Learn triggering techniques on oscilloscope",
          "Practice error analysis and uncertainty propagation",
          "Read measurement application notes from Agilent/Keysight"
        ],
        keyTextbooks: [
          "Electronic Instrumentation and Measurement Techniques (Cooper)",
          "Introduction to Instrumentation and Measurements (Norton)",
          "The Art of Measurement (Fraden)"
        ],
        onlineResources: [
          { name: "Keysight Education", url: "https://www.keysight.com/us/en/topics/measurement-education.html", description: "Measurement tutorials from Keysight (Agilent)" },
          { name: "NI DAQ Fundamentals", url: "https://www.ni.com/en/support/documentation/supplemental/06/data-acquisition-fundamentals.html", description: "Data acquisition fundamentals from National Instruments" }
        ],
        apps: [],
        prerequisites: ["circuit-analysis-1", "electronics-1"],
        relatedSubjects: ["control-systems", "sensors-iot"]
      },
      {
        id: "microcontrollers",
        name: "Microcontrollers & Embedded Systems",
        nameLatin: "Microcontrollatores et Systemata Inclusa",
        semester: 2,
        credits: 5,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "ARM Cortex-M microcontrollers, C programming for embedded, GPIO, timers, interrupts, ADC, UART, SPI, I2C, and RTOS fundamentals.",
        whyItMatters: "Embedded systems are everywhere — cars, appliances, medical devices, IoT. This is where software meets hardware, and it's one of the most employable EE skills.",
        examFormat: "Written exam (30%) + Lab projects (50%) + Final project (20%)",
        hours: { lecture: 2, practice: 2, lab: 4 },
        topics: [
          "Microcontroller architecture — ARM Cortex-M",
          "Memory mapping and peripherals",
          "GPIO configuration and control",
          "Timers and PWM generation",
          "Interrupts and priority management",
          "ADC and DAC interfaces",
          "Communication protocols — UART, SPI, I2C",
          "DMA (Direct Memory Access)",
          "Real-Time Operating Systems (RTOS) basics",
          "Power management and low-power modes"
        ],
        keyConcepts: [
          "Microcontrollers integrate CPU, memory, and peripherals on one chip",
          "Interrupts allow real-time response to external events",
          "PWM controls power to motors, LEDs, and analog circuits",
          "Communication protocols enable microcontroller-to-peripheral data transfer",
          "RTOS manages multiple tasks with deterministic timing"
        ],
        highYieldFacts: [
          "ARM Cortex-M runs at 72-480 MHz, uses Thumb-2 instruction set",
          "UART: asynchronous, 8N1 format (8 data, no parity, 1 stop)",
          "SPI: synchronous, 4 wires (MOSI, MISO, SCK, CS), full duplex",
          "I2C: synchronous, 2 wires (SDA, SCL), multi-master capable",
          "PWM duty cycle = Ton/Tperiod × 100%"
        ],
        mnemonics: [
          { term: "Communication Protocols", mnemonic: "UART = 2 wires (TX, RX), slowest, asynchronous. SPI = 4 wires, fastest, full duplex. I2C = 2 wires, addressable, slowest but simplest wiring" },
          { term: "ARM Cortex-M NVIC", mnemonic: "Nested Vectored Interrupt Controller — lower number = higher priority, 0 is highest" }
        ],
        practicalSkills: [
          "Program STM32 or Arduino in C",
          "Configure GPIO, timers, and interrupts",
          "Interface sensors via I2C and SPI",
          "Generate PWM for motor and LED control",
          "Debug with JTAG/SWD and logic analyzer"
        ],
        learningOutcomes: [
          "Program microcontrollers in C for real-time applications",
          "Configure and use common peripherals (GPIO, UART, SPI, I2C)",
          "Implement interrupt-driven systems",
          "Design embedded systems with power efficiency",
          "Integrate sensors and actuators with microcontrollers"
        ],
        studyTips: [
          "Start with Arduino for basics, then move to STM32 for professional skills",
          "Build practical projects: weather station, robot, home automation",
          "Read the microcontroller datasheet — it's your primary reference",
          "Use a logic analyzer to debug communication protocols",
          "Learn FreeRTOS for multi-task embedded applications"
        ],
        keyTextbooks: [
          "The Definitive Guide to ARM Cortex-M3/M4 (Yiu)",
          "Making Embedded Systems (White — O'Reilly)",
          "Embedded Systems: Introduction to ARM Cortex-M (Valvano)"
        ],
        onlineResources: [
          { name: "STM32 Education", url: "https://www.st.com/en/embedded-software/stm32-mcu-embedded-software.html", description: "Free STM32 development resources from STMicroelectronics" },
          { name: "Fastbit Labs", url: "https://www.youtube.com/@fastbitlab", description: "ARM Cortex-M embedded systems tutorials" }
        ],
        apps: [
          { name: "STM32CubeIDE", platform: "Desktop", price: "Free", description: "STM32 development environment from STMicroelectronics" },
          { name: "Arduino IDE", platform: "Desktop", price: "Free", description: "Open-source Arduino development environment" }
        ],
        prerequisites: ["programming-ee", "digital-systems"],
        relatedSubjects: ["fpga-design", "iot-systems", "control-systems"]
      }
    ]
  },

  3: {
    title: "Advanced Specialization",
    subtitle: "Year 3 — Power, Control, Communications & DSP",
    description: "Specialize in power systems, control theory, digital signal processing, communications, and RF engineering — the core disciplines of modern electrical engineering.",
    credits: 60,
    survivalTips: [
      "Control systems is the most mathematically abstract course — persist",
      "Power systems connects to real infrastructure — very employable skill",
      "DSP requires strong signals & systems foundation — review if needed",
      "Communications is increasingly digital — understand both analog and digital",
      "Start thinking about your career direction — choose electives wisely"
    ],
    subjects: [
      {
        id: "control-systems",
        name: "Control Systems",
        nameLatin: "Systemata Moderatoria",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Open-loop and closed-loop control, transfer functions, state-space analysis, stability criteria (Routh, Nyquist, Bode), root locus, and PID controller design.",
        whyItMatters: "Control systems are everywhere — autopilots, industrial automation, robotics, power grids. Understanding feedback control is one of the most versatile EE skills.",
        examFormat: "Written exam (50%) + MATLAB/Simulink projects (30%) + Design project (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Open-loop vs closed-loop systems",
          "Transfer function representation",
          "Block diagram algebra",
          "Signal flow graphs",
          "Stability — Routh-Hurwitz criterion",
          "Root locus method",
          "Bode plot analysis",
          "Nyquist stability criterion",
          "PID controller design",
          "State-space representation"
        ],
        keyConcepts: [
          "Feedback improves stability, accuracy, and disturbance rejection",
          "Transfer function H(s) = Output(s)/Input(s) characterizes the system",
          "Stability requires all poles in the left half of the s-plane",
          "PID combines proportional, integral, and derivative control",
          "Root locus shows how poles move as gain changes"
        ],
        highYieldFacts: [
          "Steady-state error: ess = 1/(1+Kp) for step input, type 1 system",
          "PID: u(t) = Kp·e(t) + Ki·∫e(t)dt + Kd·de(t)/dt",
          "Gain margin: how much gain can increase before instability",
          "Phase margin: how much phase lag can increase before instability",
          "Bode plot: 20log|H(jω)| in dB, phase in degrees vs frequency"
        ],
        mnemonics: [
          { term: "PID Tuning", mnemonic: "Kp = proportional (reduces error), Ki = integral (eliminates steady-state error), Kd = derivative (reduces overshoot, adds damping)" },
          { term: "Stability Tests", mnemonic: "Routh = algebraic (no graph). Root Locus = graphical (poles vs gain). Nyquist = frequency domain (encirclements). Bode = frequency domain (margin)" }
        ],
        studyTips: [
          "Practice drawing root locus by hand — it builds intuition",
          "Use MATLAB for Bode plots and Nyquist diagrams",
          "Tune a PID controller on a real system (motor, inverted pendulum)",
          "Connect control theory to real applications: cruise control, drones",
          "Master block diagram reduction before moving to signal flow graphs"
        ],
        keyTextbooks: [
          "Modern Control Engineering (Ogata)",
          "Control Systems Engineering (Nise)",
          "Automatic Control Systems (Kuo, Golnaraghi)"
        ],
        onlineResources: [
          { name: "MATLAB Control Systems", url: "https://www.mathworks.com/help/control/", description: "Control System Toolbox documentation and tutorials" },
          { name: "Brian Douglas YouTube", url: "https://www.youtube.com/@BrianDouglasEE", description: "Excellent control systems video tutorials" }
        ],
        apps: [
          { name: "MATLAB/Simulink", platform: "Desktop", price: "Free (student)", description: "Industry-standard control system design and simulation" }
        ],
        prerequisites: ["signals-systems", "math-ee-2"],
        relatedSubjects: ["robotics", "power-systems", "dsp"]
      },
      {
        id: "power-systems",
        name: "Power Systems",
        nameLatin: "Systemata Electrica potentiae",
        semester: 1,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Three-phase systems, power generation, transmission lines, transformers, power flow analysis, faults, and protection systems.",
        whyItMatters: "Power systems engineering keeps the lights on. From renewable energy integration to smart grids, this is one of the most impactful and employable specializations.",
        examFormat: "Written exam (55%) + Lab work (25%) + Design project (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Three-phase circuit analysis",
          "Power calculation — real, reactive, apparent power",
          "Power factor and correction",
          "Transformers — ideal and practical models",
          "Transmission line models (short, medium, long)",
          "Power flow analysis (Gauss-Seidel, Newton-Raphson)",
          "Symmetrical fault analysis",
          "Protective relaying fundamentals",
          "Per-unit system",
          "Introduction to renewable energy integration"
        ],
        keyConcepts: [
          "Three-phase power is the standard for generation and transmission",
          "Power factor = cos(φ) — poor PF wastes transmission capacity",
          "Transformers enable efficient high-voltage transmission",
          "Power flow determines voltage magnitudes and angles across the grid",
          "Fault analysis ensures protection systems are properly coordinated"
        ],
        highYieldFacts: [
          "3-phase power: P = √3 × VL × IL × cos(φ)",
          "Per-unit: all quantities normalized to base values",
          "Transformer: V1/V2 = N1/N2, P_in ≈ P_out (ideal)",
          "Power factor correction: add capacitor bank to cancel inductive load",
          "Short-circuit MVA = S_base / Z_per_unit"
        ],
        mnemonics: [
          { term: "Three-Phase Power", mnemonic: "P = √3 VL IL cos φ (line values). For balanced systems, analyze one phase and multiply. Star: VL = √3 VP. Delta: IL = √3 IP" },
          { term: "Power Types", mnemonic: "Real (W) does work. Reactive (VAR) creates fields. Apparent (VA) is the total. PF = Real/Apparent" }
        ],
        studyTips: [
          "Master per-unit calculations — they simplify power system analysis",
          "Practice three-phase circuit problems extensively",
          "Use PowerWorld or ETAP for power flow simulation",
          "Study real grid data from your country's transmission operator",
          "Connect power systems to renewable energy trends"
        ],
        keyTextbooks: [
          "Power Systems Analysis and Design (Glover, Overbye)",
          "Power System Analysis (Stevenson, Grainger)",
          "Electric Machinery Fundamentals (Chapman)"
        ],
        onlineResources: [
          { name: "PowerWorld Simulator", url: "https://www.powerworld.com/", description: "Power system simulation software (student version available)" },
          { name: "IEEE Power & Energy", url: "https://ieeexplore.ieee.org/xpl/conhome/1003335/proceeding", description: "Latest power systems research from IEEE" }
        ],
        apps: [
          { name: "PowerWorld", platform: "Desktop", price: "Free (student)", description: "Power system simulation and visualization" }
        ],
        prerequisites: ["circuit-analysis-1", "analog-electronics"],
        relatedSubjects: ["power-electronics", "renewable-energy", "smart-grids"]
      },
      {
        id: "dsp",
        name: "Digital Signal Processing",
        nameLatin: "Processio Signalia Digitalis",
        semester: 1,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Discrete-time signals, DFT/FFT, FIR and IIR filter design, sampling theory, quantization, and practical DSP implementation.",
        whyItMatters: "DSP is used in audio/video processing, communications, radar, medical imaging, and AI. It's one of the most versatile and employable EE specializations.",
        examFormat: "Written exam (50%) + MATLAB projects (35%) + Implementation project (15%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Discrete-time signals and systems review",
          "Discrete Fourier Transform (DFT)",
          "Fast Fourier Transform (FFT) algorithm",
          "Sampling and reconstruction",
          "Quantization and quantization noise",
          "FIR filter design — window method, equiripple",
          "IIR filter design — bilinear transform",
          "Z-transform and system function",
          "Real-time DSP on microprocessors",
          "Adaptive filtering introduction"
        ],
        keyConcepts: [
          "DFT converts finite-length discrete signals to frequency domain",
          "FFT computes DFT in O(N log N) instead of O(N²)",
          "FIR filters have linear phase; IIR filters are more efficient",
          "Nyquist theorem determines minimum sampling rate",
          "Quantization introduces noise proportional to bit depth"
        ],
        highYieldFacts: [
          "DFT: X[k] = Σ x[n]e^(-j2πkn/N), for k = 0, 1, ..., N-1",
          "FFT reduces DFT complexity from O(N²) to O(N log N)",
          "Nyquist: fs ≥ 2fmax to avoid aliasing",
          "FIR filter: y[n] = Σ b[k]·x[n-k] — only uses input samples",
          "IIR filter: y[n] = Σ b[k]·x[n-k] - Σ a[k]·y[n-k] — uses feedback"
        ],
        mnemonics: [
          { term: "FIR vs IIR", mnemonic: "FIR = no feedback, always stable, linear phase, needs more taps. IIR = feedback, can be unstable, non-linear phase, fewer coefficients" },
          { term: "Filter Design Steps", mnemonic: "SPECIFY (requirements) → APPROXIMATE (order) → DESIGN (coefficients) → VERIFY (response)" }
        ],
        studyTips: [
          "Implement FFT by hand for small N to understand the algorithm",
          "Design filters using MATLAB filter designer tool",
          "Build real-time audio filters on a DSP board or PC",
          "Study the window method — it's the most intuitive FIR design approach",
          "Compare FIR and IIR filters for the same specification"
        ],
        keyTextbooks: [
          "Discrete-Time Signal Processing (Oppenheim, Schafer)",
          "Digital Signal Processing (Proakis, Manolakis)",
          "Understanding Digital Signal Processing (Lyons)"
        ],
        onlineResources: [
          { name: "DSP First", url: "https://dspfirst.gatech.edu/", description: "Georgia Tech DSP course materials — free" },
          { name: "MATLAB DSP", url: "https://www.mathworks.com/help/dsp/", description: "Signal Processing Toolbox documentation" }
        ],
        apps: [
          { name: "MATLAB", platform: "Desktop", price: "Free (student)", description: "DSP design, analysis, and implementation" }
        ],
        prerequisites: ["signals-systems", "math-ee-2"],
        relatedSubjects: ["communications", "audio-processing", "radar-systems"]
      },
      {
        id: "communications",
        name: "Communication Systems",
        nameLatin: "Systemata Communicationis",
        semester: 2,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Analog and digital modulation, AM, FM, PM,ASK, FSK, PSK, QAM, information theory, channel coding, and spread spectrum.",
        whyItMatters: "Communication systems are the backbone of modern society — 5G, WiFi, satellite, fiber optics. Understanding modulation and coding enables you to design and optimize these systems.",
        examFormat: "Written exam (55%) + MATLAB projects (30%) + Design project (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Communication system model",
          "Amplitude modulation (AM, DSB, SSB)",
          "Frequency modulation (FM, PM)",
          "Baseband digital modulation — ASK, FSK, PSK",
          "Bandpass digital modulation — QAM, OFDM",
          "Information theory — entropy, capacity",
          "Shannon's channel capacity theorem",
          "Channel coding — block codes, convolutional codes",
          "Spread spectrum — DSSS, FHSS",
          "Introduction to wireless channels — fading, multipath"
        ],
        keyConcepts: [
          "Modulation shifts baseband signals to higher frequencies for transmission",
          "Digital modulation trades bandwidth for error performance",
          "Shannon's theorem: C = B·log₂(1 + SNR) — the ultimate capacity limit",
          "Coding adds redundancy to detect and correct errors",
          "Spread spectrum provides resistance to interference"
        ],
        highYieldFacts: [
          "Shannon capacity: C = B·log₂(1+SNR) bits/second",
          "AM bandwidth = 2×message bandwidth",
          "FM bandwidth ≈ 2(β+1)·fm (Carson's rule)",
          "QAM: M-ary modulation carries log₂(M) bits per symbol",
          "BER for BPSK in AWGN: Q(√(2Eb/N0))"
        ],
        mnemonics: [
          { term: "Modulation Types", mnemonic: "ASK = change amplitude. FSK = change frequency. PSK = change phase. QAM = change amplitude AND phase" },
          { term: "Shannon's Limit", mnemonic: "C = B log₂(1+SNR). More bandwidth or better SNR = more capacity. This is the theoretical maximum — no coding can exceed it" }
        ],
        studyTips: [
          "Draw signal constellation diagrams for digital modulation",
          "Use MATLAB to simulate modulation/demodulation",
          "Calculate SNR, BER, and capacity for given parameters",
          "Study real communication standards (WiFi, LTE, 5G)",
          "Understand the tradeoffs between bandwidth, power, and error rate"
        ],
        keyTextbooks: [
          "Communication Systems (Haykin, Moher)",
          "Digital Communications (Proakis, Salehi)",
          "Communication Systems Engineering (Proakis)"
        ],
        onlineResources: [
          { name: "MATLAB Communications", url: "https://www.mathworks.com/products/communications.html", description: "Communications Toolbox documentation" },
          { name: "5G NR", url: "https://www.sharetechnote.com/html/5G/5G_LTE.html", description: "5G and LTE technology reference" }
        ],
        apps: [
          { name: "GNU Radio", platform: "Desktop", price: "Free", description: "Open-source software-defined radio platform" }
        ],
        prerequisites: ["signals-systems"],
        relatedSubjects: ["rf-engineering", "wireless-systems", "dsp"]
      },
      {
        id: "power-electronics",
        name: "Power Electronics",
        nameLatin: "Electronica Potentiae",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Power semiconductor devices (diodes, MOSFETs, IGBTs), rectifiers, DC-DC converters, inverters, motor drives, and thermal management.",
        whyItMatters: "Power electronics enables electric vehicles, renewable energy, fast charging, and industrial automation. It's one of the fastest-growing EE fields.",
        examFormat: "Written exam (50%) + Lab projects (30%) + Design project (20%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Power diodes and recovery characteristics",
          "Power MOSFETs and IGBTs",
          "Single-phase rectifiers — uncontrolled and controlled",
          "Three-phase rectifiers",
          "Buck converter — step-down",
          "Boost converter — step-up",
          "Buck-Boost and Cuk converters",
          "Single-phase and three-phase inverters",
          "Motor drive fundamentals",
          "Thermal management and heatsinking"
        ],
        keyConcepts: [
          "Power devices switch high currents and voltages efficiently",
          "DC-DC converters use inductors and capacitors for energy transfer",
          "PWM controls output voltage of inverters and converters",
          "Switching converters are 85-98% efficient (vs 30-50% for linear)",
          "Thermal management is critical — every watt of loss becomes heat"
        ],
        highYieldFacts: [
          "Buck: Vout = D × Vin (D = duty cycle)",
          "Boost: Vout = Vin / (1-D)",
          "Buck-Boost: Vout = -Vin × D/(1-D)",
          "IGBT: combines MOSFET input with BJT output characteristics",
          "Conduction loss: P = I²Rds(on) for MOSFET, P = VCE(sat) × IC for IGBT"
        ],
        mnemonics: [
          { term: "Converter Formulas", mnemonic: "BUCK steps DOWN: Vout < Vin. BOOST steps UP: Vout > Vin. Remember: 'Buck-down, Boost-up'" },
          { term: "Power Devices", mnemonic: "Diode = simplest switch. MOSFET = fastest, low power. IGBT = high voltage/current, slower. Choose based on application" }
        ],
        studyTips: [
          "Build buck and boost converters in the lab — measure efficiency",
          "Use LTspice to simulate switching waveforms",
          "Study thermal design — calculate junction temperatures",
          "Analyze real EV charger and solar inverter schematics",
          "Measure switching losses with oscilloscope and current probe"
        ],
        keyTextbooks: [
          "Power Electronics (Mohan, Undeland, Robbins)",
          "Power Electronics: Converters, Applications, and Design (Hart)",
          "Fundamentals of Power Electronics (Erickson, Maksimovic)"
        ],
        onlineResources: [
          { name: "TI Power Management", url: "https://www.ti.com/power-management/overview.html", description: "Power electronics design resources from Texas Instruments" },
          { name: "Infineon Power", url: "https://www.infineon.com/cms/en/product/power/", description: "Power semiconductor reference designs and tools" }
        ],
        apps: [
          { name: "LTspice", platform: "Desktop", price: "Free", description: "Power electronics circuit simulation" }
        ],
        prerequisites: ["electronics-1", "analog-electronics"],
        relatedSubjects: ["power-systems", "renewable-energy", "motor-drives"]
      },
      {
        id: "pcb-design",
        name: "PCB Design & Prototyping",
        nameLatin: "Designatio PCB et Prototypatio",
        semester: 2,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "PCB layout using KiCad/Altium, schematic capture, component placement, routing, design rules, fabrication, and assembly.",
        whyItMatters: "Every electronic product needs a PCB. PCB design skills make you immediately productive in any electronics company — from startups to multinationals.",
        examFormat: "Design project (80%) + Presentation (20%)",
        hours: { lecture: 1, practice: 2, lab: 3 },
        topics: [
          "Schematic capture in KiCad/Altium",
          "Component library management",
          "PCB layout fundamentals",
          "Component placement strategy",
          "Routing techniques — traces, vias, planes",
          "Design rules — clearance, trace width, via size",
          "Power integrity — decoupling, ground planes",
          "Signal integrity basics",
          "Gerber file generation for fabrication",
          "Soldering and assembly techniques"
        ],
        keyConcepts: [
          "Schematic defines connectivity; PCB defines physical implementation",
          "Ground planes reduce noise and improve signal integrity",
          "Decoupling capacitors must be close to IC power pins",
          "Trace width determines current capacity",
          "Design for Manufacturability (DFM) reduces production costs"
        ],
        highYieldFacts: [
          "Typical trace width for 1A signal: 0.3mm (12 mil) on outer layer",
          "Decoupling: 100nF ceramic + 10μF bulk for each IC",
          "4-layer stackup: Signal-GND-Power-Signal (best for most designs)",
          "Minimum trace/space for standard PCB: 0.15mm/0.15mm (6/6 mil)",
          "Via inductance ≈ 1nH per mm of depth"
        ],
        mnemonics: [
          { term: "PCB Design Order", mnemonic: "SCH (schematic) → LIB (components) → PLACE (components) → ROUTE (traces) → DRC (design rules) → GERBER (fabrication)" }
        ],
        studyTips: [
          "Start with KiCad — it's free and industry-capable",
          "Build a simple project from schematic to manufactured PCB",
          "Learn from existing open-source hardware designs",
          "Practice soldering — both through-hole and SMD",
          "Order PCBs from JLCPCB or PCBWay — they're cheap for students"
        ],
        keyTextbooks: [
          "The Art of PCB Layout (Bogatin)",
          "Printed Circuit Board Design Techniques for EMC Compliance (Montrose)",
          "PCB Design for Real-World EMI Control (Ott)"
        ],
        onlineResources: [
          { name: "KiCad", url: "https://www.kicad.org/", description: "Free, open-source PCB design software" },
          { name: "Altium Academy", url: "https://www.altium.com/education", description: "PCB design tutorials from Altium" },
          { name: "Robert Feranec", url: "https://www.youtube.com/@RobertFeranec", description: "Professional PCB design tutorials on YouTube" }
        ],
        apps: [
          { name: "KiCad", platform: "Desktop", price: "Free", description: "Professional-grade open-source PCB design" },
          { name: "EasyEDA", platform: "Web/Desktop", price: "Free", description: "Online PCB design with integrated LCSC parts library" }
        ],
        prerequisites: ["electronics-1", "digital-systems"],
        relatedSubjects: ["embedded-systems", "analog-design"]
      }
    ]
  },

  4: {
    title: "Applied Research & Professional Practice",
    subtitle: "Year 4 — Specialization, Projects & Career",
    description: "Apply all knowledge to advanced specializations, final projects, internships, and thesis preparation for a career in electrical engineering.",
    credits: 60,
    survivalTips: [
      "Your final project defines your portfolio — choose a topic you're passionate about",
      "Start writing your thesis early — it's a marathon, not a sprint",
      "Industrial internships give invaluable real-world experience",
      "Attend conferences and workshops — networking matters for your career",
      "Build a GitHub portfolio — it speaks louder than grades"
    ],
    subjects: [
      {
        id: "renewable-energy",
        name: "Renewable Energy Systems",
        nameLatin: "Systemata Energiae Renovabilis",
        semester: 1,
        credits: 5,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Solar PV systems, wind energy, energy storage, grid integration, power electronics for renewables, and energy policy.",
        whyItMatters: "The global energy transition to renewables is the defining engineering challenge of our generation. This specialization combines power systems, power electronics, and sustainability.",
        examFormat: "Written exam (40%) + Design project (40%) + Presentation (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Solar PV cell physics and modeling",
          "PV system design — residential and utility-scale",
          "MPPT algorithms for solar tracking",
          "Wind turbine generators — types and control",
          "Battery energy storage systems",
          "Grid-tie inverters and anti-islanding",
          "Microgrid design and operation",
          "Hydrogen and fuel cells introduction",
          "Energy policy and economics",
          "Sustainability and life cycle analysis"
        ],
        keyConcepts: [
          "PV cells convert sunlight directly to electricity (photovoltaic effect)",
          "MPPT extracts maximum power from PV panels under varying conditions",
          "Grid-tie inverters synchronize with utility frequency and phase",
          "Battery storage enables renewable energy dispatchability",
          "Microgrids can operate independently from the main grid"
        ],
        highYieldFacts: [
          "Typical PV cell efficiency: 15-22% (monocrystalline silicon)",
          "MPPT adjusts voltage/current to track maximum power point (MPP)",
          "Battery capacity: kWh (energy), power rating: kW (rate of delivery)",
          "Anti-islanding: grid-tie inverters must disconnect during grid outage",
          "Levelized Cost of Energy (LCOE) for solar is now cheapest in most regions"
        ],
        mnemonics: [
          { term: "MPPT Algorithms", mnemonic: "P&O (Perturb & Observe) = simple, oscillates around MPP. INC (Incremental Conductance) = more accurate, computationally heavier" }
        ],
        studyTips: [
          "Design a residential PV system end-to-end for practice",
          "Use PVsyst or Helioscope for solar simulation",
          "Study real PV system specifications and datasheets",
          "Analyze local renewable energy policies and incentives",
          "Build a small PV system with battery storage"
        ],
        keyTextbooks: [
          "Renewable and Efficient Electric Power Systems (Masters)",
          "Solar Energy Engineering (Kalogirou)",
          "Wind Energy Explained (Manwell, McGowan, Rogers)"
        ],
        onlineResources: [
          { name: "NREL", url: "https://www.nrel.gov/", description: "National Renewable Energy Laboratory — research and tools" },
          { name: "PVsyst", url: "https://www.pvsyst.com/", description: "PV system simulation software" }
        ],
        apps: [
          { name: "PVsyst", platform: "Desktop", price: "Free (demo)", description: "PV system design and simulation" }
        ],
        prerequisites: ["power-systems", "power-electronics"],
        relatedSubjects: ["smart-grids", "energy-storage", "electric-vehicles"]
      },
      {
        id: "fpga-design",
        name: "FPGA & Hardware Description Languages",
        nameLatin: "Designatio FPGA et Linguae Descriptionis Hardware",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "VHDL/Verilog design, FPGA architecture, combinational and sequential logic implementation, timing analysis, and system-on-chip design.",
        whyItMatters: "FPGAs enable hardware acceleration for AI, telecommunications, and real-time processing. FPGA engineers are among the highest-paid in the industry.",
        examFormat: "Written exam (30%) + Design projects (70%)",
        hours: { lecture: 2, practice: 2, lab: 4 },
        topics: [
          "FPGA architecture — LUTs, BRAM, DSP blocks",
          "VHDL design flow — entity, architecture, testbench",
          "Verilog design — module, always, assign",
          "State machine implementation in HDL",
          "Combinational logic design in HDL",
          "Sequential logic — counters, shift registers, FIFOs",
          "Clock domain crossing",
          "Timing analysis and closure",
          "Block RAM and DSP48 usage",
          "SoC design with soft-core processors (Nios II, MicroBlaze)"
        ],
        keyConcepts: [
          "FPGAs implement custom digital hardware in reconfigurable logic",
          "HDL describes hardware behavior, not sequential software execution",
          "Timing closure ensures the design meets clock frequency requirements",
          "Parallelism is the key FPGA advantage — thousands of operations simultaneously",
          "Testbenches verify design functionality before synthesis"
        ],
        highYieldFacts: [
          "FPGA: Field-Programmable Gate Array — configurable digital logic",
          "LUT (Look-Up Table) implements any boolean function of N inputs",
          "BRAM: on-chip memory blocks (typically 18-36 Kbits each)",
          "DSP blocks multiply and accumulate — essential for DSP on FPGA",
          "Synthesis converts HDL to netlist of gates; P&R maps to FPGA resources"
        ],
        mnemonics: [
          { term: "HDL vs Software", mnemonic: "HDL describes WIRING, not INSTRUCTIONS. Everything in an always block runs in PARALLEL. No 'main function' — hardware is always running" },
          { term: "FPGA Design Flow", mnemonic: "CODE (HDL) → SIMULATE (testbench) → SYNTHESIZE (netlist) → MAP (to FPGA) → TIMING CHECK → GENERATE BITSTREAM → PROGRAM" }
        ],
        studyTips: [
          "Start with Vivado tutorials from AMD/Xilinx",
          "Always simulate before synthesis — catch errors early",
          "Implement real designs: UART, VGA controller, simple processor",
          "Learn timing constraints (XDC/SDC) from the beginning",
          "Use ChipScope/SignalTap for on-chip debugging"
        ],
        keyTextbooks: [
          "Digital Design and Computer Architecture (Harris, Harris)",
          "Circuit Design with VHDL (Vollen)",
          "Verilog HDL (Ciletti)"
        ],
        onlineResources: [
          { name: "AMD/Xilinx University", url: "https://www.xilinx.com/education.html", description: "Free FPGA courses and Vivado licenses for students" },
          { name: "Intel/Altera FPGA", url: "https://www.intel.com/content/www/us/en/products/details/fpga.html", description: "FPGA design resources from Intel" }
        ],
        apps: [
          { name: "Vivado", platform: "Desktop", price: "Free (WebPACK)", description: "AMD/Xilinx FPGA design suite" },
          { name: "Quartus Prime", platform: "Desktop", price: "Free (Lite)", description: "Intel/Altera FPGA design suite" }
        ],
        prerequisites: ["digital-systems", "programming-ee"],
        relatedSubjects: ["embedded-systems", "dsp", "ai-hardware"]
      },
      {
        id: "rf-engineering",
        name: "RF & Microwave Engineering",
        nameLatin: "Engineering RF et Microunda",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "RF circuit design, impedance matching, S-parameters, filters, amplifiers, oscillators, and RF measurement techniques.",
        whyItMatters: "RF engineering is critical for 5G, radar, satellite, and IoT. It's a high-demand, high-salary specialization with strong growth in wireless technology.",
        examFormat: "Written exam (45%) + Design project (40%) + Lab work (15%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Transmission line theory review",
          "Impedance matching — L-network, stub matching",
          "S-parameters and scattering matrix",
          "Smith chart design techniques",
          "RF amplifier design — LNA, PA",
          "RF oscillator design",
          "Microwave filters — coupled line, cavity",
          "Mixers and frequency conversion",
          "RF measurement techniques — VNA, spectrum analyzer",
          "Introduction to wireless standards (WiFi, LTE, 5G)"
        ],
        keyConcepts: [
          "Impedance matching maximizes power transfer at RF frequencies",
          "S-parameters describe how RF signals interact with networks",
          "Smith chart is a graphical tool for impedance matching",
          "Noise figure quantifies signal degradation by an amplifier",
          "Return loss measures how well a port is matched"
        ],
        highYieldFacts: [
          "Return Loss (dB) = -20log|Γ|, VSWR = (1+|Γ|)/(1-|Γ|)",
          "LNA: low noise figure (< 2dB), moderate gain (10-20dB)",
          "PA: high output power, efficiency is critical (PAE)",
          "Mixers: fout = fin ± flo (frequency translation)",
          "Minimum noise figure: Fmin, optimal source impedance: Γopt"
        ],
        mnemonics: [
          { term: "S-Parameters", mnemonic: "S11 = input reflection (how well matched). S21 = forward transmission (gain). S12 = reverse isolation. S22 = output reflection" },
          { term: "RF Design Chain", mnemonic: "ANT (antenna) → LNA (amplify weak signal) → MIXER (downconvert) → IF FILTER → ADC" }
        ],
        studyTips: [
          "Master the Smith chart — practice matching network design",
          "Use ADS or AWR for RF circuit simulation",
          "Measure S-parameters with a Vector Network Analyzer",
          "Study real RF front-end schematics from phones and radios",
          "Practice impedance matching by hand before using tools"
        ],
        keyTextbooks: [
          "RF Circuit Design (Ludwig, Bretchko)",
          "Microwave Engineering (Pozar)",
          "The ARRL Handbook for Radio Communications"
        ],
        onlineResources: [
          { name: "Keysight EDA", url: "https://www.keysight.com/us/en/products/software/pathwave-eda.html", description: "RF simulation and measurement resources" },
          { name: "Microwaves101", url: "https://www.microwaves101.com/", description: "Comprehensive RF and microwave reference" }
        ],
        apps: [
          { name: "Keysight ADS", platform: "Desktop", price: "Free (student)", description: "Advanced Design System for RF/microwave simulation" }
        ],
        prerequisites: ["electromagnetics", "analog-electronics"],
        relatedSubjects: ["antenna-design", "wireless-systems", "radar-systems"]
      },
      {
        id: "robotics",
        name: "Robotics & Mechatronics",
        nameLatin: "Robotica et Mechatronica",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Robot kinematics, motor control, sensors, actuators, ROS, embedded programming for robots, and autonomous navigation.",
        whyItMatters: "Robotics combines electronics, programming, mechanics, and control — it's the ultimate multidisciplinary field. Robotics engineers are in extremely high demand.",
        examFormat: "Written exam (25%) + Robot project (55%) + Presentation (20%)",
        hours: { lecture: 2, practice: 2, lab: 5 },
        topics: [
          "Robot classifications and applications",
          "DC motors and servo motors",
          "Motor drivers and H-bridges",
          "Encoder and potentiometer feedback",
          "Robot kinematics — forward and inverse",
          "PID control for motor speed and position",
          "Sensors — ultrasonic, LIDAR, IMU, cameras",
          "ROS (Robot Operating System) basics",
          "Path planning algorithms",
          "Autonomous navigation introduction"
        ],
        keyConcepts: [
          "Motor control is fundamental to all robotic motion",
          "Forward kinematics: joint angles → end-effector position",
          "Inverse kinematics: desired position → joint angles",
          "PID provides precise speed and position control",
          "Sensor fusion combines multiple sensors for accurate perception"
        ],
        highYieldFacts: [
          "H-Bridge: 4 switches control motor direction (2 on at a time)",
          "Encoder resolution: pulses per revolution → angular precision",
          "Forward kinematics uses DH parameters and transformation matrices",
          "ROS provides middleware for robot communication and control",
          "LIDAR measures distance using time-of-flight of laser pulses"
        ],
        mnemonics: [
          { term: "H-Bridge States", mnemonic: "Q1+Q4 on = forward. Q2+Q3 on = reverse. Same-side on = brake (short motor). All off = coast" },
          { term: "Robot Design Stack", mnemonic: "MECHANICAL (structure) → ELECTRICAL (motors, sensors) → EMBEDDED (firmware) → SOFTWARE (algorithms) → AI (perception)" }
        ],
        studyTips: [
          "Build a robot from scratch — start with a 2-wheel differential drive",
          "Use Arduino for motor control, then upgrade to ROS on Raspberry Pi",
          "Implement line-following, maze-solving, and obstacle avoidance",
          "Study kinematics with 3D visualization tools",
          "Join a robotics competition — FIRST, RoboCup, or local events"
        ],
        keyTextbooks: [
          "Introduction to Robotics (Craig)",
          "Robotics: Modelling, Planning and Control (Siciliano)",
          "Probabilistic Robotics (Thrun, Burgard, Fox)"
        ],
        onlineResources: [
          { name: "ROS.org", url: "https://www.ros.org/", description: "Robot Operating System — tutorials and documentation" },
          { name: "Arduino Robotics", url: "https://www.arduino.cc/en/Guide", description: "Arduino getting started guides" }
        ],
        apps: [
          { name: "ROS2", platform: "Desktop", price: "Free", description: "Robot Operating System for robot software development" }
        ],
        prerequisites: ["microcontrollers", "control-systems"],
        relatedSubjects: ["embedded-systems", "ai-hardware", "autonomous-systems"]
      },
      {
        id: "thesis-ee",
        name: "Bachelor Thesis Research",
        nameLatin: "Thesis Triennalis Baccalaureatus",
        semester: 2,
        credits: 8,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 12,
        description: "Independent research project under faculty supervision — literature review, experimental design, implementation, testing, and thesis writing.",
        whyItMatters: "The thesis is the capstone of your degree. It demonstrates your ability to solve real engineering problems independently and prepares you for industry or graduate studies.",
        examFormat: "Thesis document (60%) + Defense presentation (25%) + Supervisor evaluation (15%)",
        hours: { lecture: 0, practice: 0, lab: 10 },
        topics: [
          "Research methodology for engineering",
          "Literature review and state-of-the-art analysis",
          "Experimental design and measurement planning",
          "Implementation — hardware and/or software",
          "Testing and validation methodology",
          "Statistical analysis of results",
          "Thesis writing — IMRAD format",
          "Oral defense preparation",
          "Patent and IP awareness",
          "Engineering ethics"
        ],
        keyConcepts: [
          "Good engineering research starts with a well-defined problem",
          "Literature review identifies the state-of-the-art and research gaps",
          "Experimental design must include proper controls and repeatability",
          "Results must be validated through testing and comparison with theory",
          "A thesis demonstrates mastery of the engineering research process"
        ],
        studyTips: [
          "Choose a supervisor whose research excites you",
          "Start the literature review in semester 1",
          "Write a detailed project plan with milestones",
          "Keep a detailed lab notebook — document everything",
          "Practice your thesis defense with peers and family"
        ],
        keyTextbooks: [
          "The Art of Research (de Weck)",
          "How to Write a Better Thesis (Evans, Gruba, Zobel)",
          "The Craft of Research (Booth, Colomb, Williams)"
        ],
        onlineResources: [
          { name: "Google Scholar", url: "https://scholar.google.com/", description: "Search for academic papers and theses" },
          { name: "IEEE Xplore", url: "https://ieeexplore.ieee.org/", description: "IEEE engineering research papers" }
        ],
        apps: [
          { name: "Zotero", platform: "Desktop", price: "Free", description: "Reference manager for organizing research papers" }
        ],
        prerequisites: [],
        relatedSubjects: []
      },
      {
        id: "ethics-ee",
        name: "Engineering Ethics & Professional Practice",
        nameLatin: "Ethica Engineering et Praxis Professionalis",
        semester: 2,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Engineering ethics, codes of conduct, professional responsibility, safety standards, intellectual property, and societal impact of technology.",
        whyItMatters: "Engineers have a responsibility to society. Understanding ethics, safety standards, and professional conduct is essential for responsible engineering practice.",
        examFormat: "Written exam (40%) + Case analysis (40%) + Ethics essay (20%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Engineering codes of ethics (IEEE, ABET)",
          "Professional responsibility and liability",
          "Safety engineering and failure analysis",
          "Intellectual property — patents, trade secrets",
          "Ethics of AI and automation",
          "Environmental impact of technology",
          "Whistleblowing and corporate ethics",
          "Global engineering practice"
        ],
        keyConcepts: [
          "Engineers must prioritize public safety above all else",
          "Codes of ethics provide guidelines for professional conduct",
          "Intellectual property protects innovations and designs",
          "Technology has unintended consequences — engineers must consider them",
          "Ethical decision-making requires balancing competing interests"
        ],
        studyTips: [
          "Study real engineering failures (Challenger, Boeing 737 MAX, Chernobyl)",
          "Read IEEE and ABET codes of ethics",
          "Discuss ethical dilemmas in groups",
          "Analyze case studies of engineering ethics violations"
        ],
        keyTextbooks: [
          "Engineering Ethics: Concepts and Cases (Harris, Pritchard, Rabins)",
          "Ethics in Engineering (Martin, Schinzinger)",
          "The Ethics of Engineering (Whitbeck)"
        ],
        onlineResources: [
          { name: "IEEE Ethics", url: "https://www.ieee.org/about/corporate-governance/ethics.html", description: "IEEE code of ethics and resources" },
          { name: "NSPE Code", url: "https://www.nspe.org/resources/ethics/code-ethics", description: "National Society of Professional Engineers code of ethics" }
        ],
        apps: []
        ,
        prerequisites: [],
        relatedSubjects: []
      }
    ]
  }
};
