// ═══════════════════════════════════════════════════════════════════════════════
// Electrical Engineering — Educational Guide for All Subjects
// ═══════════════════════════════════════════════════════════════════════════════

export const EE_EDUCATIONAL_GUIDE = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "math-ee-1": {
    overview: "Mathematics for Engineers I is the foundation of all engineering analysis. Every subsequent course — circuits, signals, controls — depends on calculus and differential equations.",
    priorities: [
      { topic: "Derivatives and optimization", level: "Critical", why: "Used in every engineering analysis for rates of change and finding optimal values" },
      { topic: "Integration techniques", level: "Critical", why: "Computing energy, work, flux, and solving differential equations requires integration" },
      { topic: "Differential equations", level: "High", why: "Model dynamic systems — circuits, motors, heat transfer, vibrations" },
      { topic: "Trigonometric identities", level: "High", why: "Essential for AC circuit analysis and signal processing" },
      { topic: "Taylor series", level: "Medium", why: "Approximate complex functions for engineering analysis" }
    ],
    keyConcepts: [
      "Derivatives represent instantaneous rate of change",
      "Integrals accumulate quantities over intervals",
      "Differential equations describe how systems evolve over time",
      "Euler's formula connects exponentials and trigonometry",
      "Optimization finds the best design parameters"
    ],
    examFocus: "Optimization problems, integration techniques, solving ODEs, and applying calculus to circuit problems.",
    commonMistakes: [
      "Forgetting the chain rule: d/dx[f(g(x))] = f'(g(x))·g'(x)",
      "Mixing up integration by parts UVW assignment",
      "Not checking boundary conditions when solving differential equations",
      "Confusing convergence of series with the actual function value"
    ],
    studyApproach: "Practice 10+ problems daily. Connect every concept to an engineering application. Use Desmos for visualization."
  },
  "physics-ee": {
    overview: "Engineering Physics provides the physical laws underlying all electrical and electronic systems — from static charges to electromagnetic waves.",
    priorities: [
      { topic: "Kirchhoff's laws (KCL, KVL)", level: "Critical", why: "Foundation of all circuit analysis — everything builds on these" },
      { topic: "Electromagnetic induction", level: "Critical", why: "Faraday's law powers generators, transformers, and wireless charging" },
      { topic: "Coulomb's law and electric fields", level: "High", why: "Understand how charges create forces and energy storage" },
      { topic: "Oscillations and waves", level: "High", why: "AC circuits, communications, and RF engineering all use wave physics" },
      { topic: "Thermodynamics basics", level: "Medium", why: "Power systems and thermal management require thermodynamic understanding" }
    ],
    keyConcepts: [
      "Ohm's law: V = IR — the most fundamental circuit equation",
      "Kirchhoff's current law: sum of currents at a node = 0",
      "Kirchhoff's voltage law: sum of voltages around a loop = 0",
      "Faraday's law: EMF = -dΦ/dt",
      "Energy conservation applies to all electrical systems"
    ],
    examFocus: "Circuit problems using KCL/KVL, electromagnetic calculations, and mechanics problems.",
    commonMistakes: [
      "Confusing current direction with electron flow direction",
      "Forgetting to include all voltage drops in KVL loops",
      "Not paying attention to sign conventions in circuit analysis",
      "Mixing up magnetic field units (Tesla vs Gauss)"
    ],
    studyApproach: "Solve 5+ circuit problems daily. Use PhET simulations for visualization. Connect physics to EE applications."
  },
  "circuit-analysis-1": {
    overview: "Circuit Analysis I is THE core skill of electrical engineering. Every subsequent course builds on the techniques learned here.",
    priorities: [
      { topic: "Nodal and mesh analysis", level: "Critical", why: "These are the primary methods for solving any circuit" },
      { topic: "Thevenin and Norton equivalents", level: "Critical", why: "Simplify complex circuits for analysis and design" },
      { topic: "Superposition theorem", level: "High", why: "Analyze circuits with multiple independent sources" },
      { topic: "Operational amplifiers", level: "High", why: "Op-amps are used in virtually every analog circuit" },
      { topic: "Power calculations", level: "Medium", why: "Understand energy delivery and efficiency in circuits" }
    ],
    keyConcepts: [
      "Nodal analysis: apply KCL at each node, solve for voltages",
      "Mesh analysis: apply KVL around each mesh, solve for currents",
      "Thevenin: replace circuit with Vth in series with Rth",
      "Superposition: turn on one source at a time, sum responses",
      "Maximum power transfer: load resistance = Thevenin resistance"
    ],
    examFocus: "Circuit calculation problems using all major analysis techniques, including op-amp circuits.",
    commonMistakes: [
      "Sign errors in nodal/mesh equations",
      "Forgetting to turn off sources when finding Thevenin resistance",
      "Not checking answers with KCL/KVL verification",
      "Confusing independent and dependent sources"
    ],
    studyApproach: "Practice 10 circuit problems daily. Always verify answers. Simulate in LTspice to build intuition."
  },
  "programming-ee": {
    overview: "Programming for Engineers teaches C — the language of embedded systems, microcontrollers, and firmware development.",
    priorities: [
      { topic: "Pointers and memory management", level: "Critical", why: "Essential for embedded systems and efficient memory use" },
      { topic: "Arrays and data structures", level: "Critical", why: "Store and process sensor data, signals, and system states" },
      { topic: "Control structures", level: "High", why: "Implement decision logic in embedded programs" },
      { topic: "Functions and modularity", level: "High", why: "Write reusable, maintainable code" },
      { topic: "File I/O", level: "Medium", why: "Log data, read configuration, process files" }
    ],
    keyConcepts: [
      "C provides direct memory access through pointers",
      "Arrays store sequential data for signal processing",
      "Functions enable modular, reusable code design",
      "Debugging is a critical engineering skill",
      "C is the foundation for all embedded programming"
    ],
    examFocus: "Writing C programs to solve engineering problems, debugging code, and pointer manipulation.",
    commonMistakes: [
      "Buffer overflow from unchecked array access",
      "Memory leaks from malloc without free",
      "Dangling pointers after free",
      "Off-by-one errors in loop conditions",
      "Forgetting null terminators for strings"
    ],
    studyApproach: "Write code every day. Start simple, build complexity. Use a debugger. Build projects: calculator, file processor, sensor logger."
  },
  "descriptive-geometry": {
    overview: "Engineering Drawing & CAD teaches you to communicate design intent through technical drawings and computer-aided design tools.",
    priorities: [
      { topic: "Orthographic projection", level: "Critical", why: "Universal language for communicating 3D designs in 2D" },
      { topic: "Dimensioning and tolerancing", level: "Critical", why: "Manufacturing requires precise specifications" },
      { topic: "CAD software proficiency", level: "High", why: "Industry uses CAD for all design work" },
      { topic: "PCB layout basics", level: "High", why: "Essential for electrical engineers designing circuits" },
      { topic: "Isometric drawing", level: "Medium", why: "Visualize 3D assemblies and configurations" }
    ],
    keyConcepts: [
      "Orthographic projection: front, top, and right-side views",
      "Dimensioning follows ISO/ANSI standards",
      "Tolerancing defines acceptable manufacturing variation",
      "CAD enables precise digital design and documentation",
      "PCB layout is electrical engineering drawing"
    ],
    examFocus: "Drawing problems, projection exercises, and CAD projects.",
    commonMistakes: [
      "Confusing 1st angle and 3rd angle projection",
      "Inconsistent dimensioning practices",
      "Not following standard tolerance symbols",
      "Drawing invisible lines as visible"
    ],
    studyApproach: "Practice sketching by hand before CAD. Learn keyboard shortcuts. Study real engineering drawings from manufacturers."
  },
  "math-ee-2": {
    overview: "Mathematics for Engineers II provides the advanced mathematical tools essential for signals, systems, electromagnetics, and control theory.",
    priorities: [
      { topic: "Fourier transform", level: "Critical", why: "Fundamental to signal processing, communications, and filter design" },
      { topic: "Laplace transform", level: "Critical", why: "Converts differential equations to algebraic equations — core of control theory" },
      { topic: "Linear algebra (eigenvalues)", level: "Critical", why: "Essential for state-space control, power systems, and signal processing" },
      { topic: "Vector calculus", level: "High", why: "Language of electromagnetic theory (divergence, curl, gradient)" },
      { topic: "Z-transform", level: "Medium", why: "Discrete-time equivalent of Laplace transform for digital systems" }
    ],
    keyConcepts: [
      "Fourier transform decomposes signals into frequency components",
      "Laplace transform converts differential equations to algebraic equations",
      "Eigenvalues reveal natural frequencies of systems",
      "Transfer functions characterize linear systems",
      "Convolution in time = multiplication in frequency"
    ],
    examFocus: "Transform calculations, matrix operations, and applying mathematical tools to EE problems.",
    commonMistakes: [
      "Confusing Fourier and Laplace transform domains",
      "Forgetting the region of convergence in Laplace transforms",
      "Mixing up eigenvalues and eigenvectors",
      "Not using complex number arithmetic correctly"
    ],
    studyApproach: "Master transforms by practicing problems. Use MATLAB to visualize. Connect every concept to a circuit or signal problem."
  },
  "digital-systems": {
    overview: "Digital Systems covers the fundamentals of digital logic — the foundation of computers, FPGAs, and all modern digital electronics.",
    priorities: [
      { topic: "Boolean algebra and K-maps", level: "Critical", why: "Simplify digital circuits — essential for efficient design" },
      { topic: "Sequential circuits and flip-flops", level: "Critical", why: "Memory elements are the basis of all digital storage and state machines" },
      { topic: "Finite state machines", level: "High", why: "Model any digital system's behavior systematically" },
      { topic: "HDL (VHDL/Verilog)", level: "High", why: "Industry standard for digital design" },
      { topic: "Combinational circuits", level: "Medium", why: "Logic gates, multiplexers, decoders are building blocks" }
    ],
    keyConcepts: [
      "Boolean algebra simplifies digital logic expressions",
      "Karnaugh maps provide visual simplification",
      "Sequential circuits have memory — state depends on history",
      "Finite state machines model any digital system's behavior",
      "HDL describes hardware, not sequential software"
    ],
    examFocus: "Logic simplification, circuit design from specifications, state machine design, and HDL coding.",
    commonMistakes: [
      "Forgetting De Morgan's laws for gate conversion",
      "Not considering all states in FSM design",
      "Confusing level-triggered and edge-triggered flip-flops",
      "Race conditions in asynchronous circuits"
    ],
    studyApproach: "Draw truth tables for every problem. Build circuits on breadboards. Practice state machine diagrams. Use Logisim for simulation."
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "electronics-1": {
    overview: "Electronics I introduces semiconductor devices and transistor circuits — the heart of analog and mixed-signal design.",
    priorities: [
      { topic: "BJT and MOSFET biasing", level: "Critical", why: "Every amplifier needs proper DC bias to operate correctly" },
      { topic: "Small-signal analysis", level: "Critical", why: "Linearize transistors to analyze and design amplifiers" },
      { topic: "Amplifier configurations", level: "High", why: "CE/CS, CC/CD, CB/CG each serve different applications" },
      { topic: "Diode circuits", level: "High", why: "Rectifiers, clippers, and clampers are practical building blocks" },
      { topic: "Frequency response", level: "Medium", why: "Determine bandwidth and high-frequency limitations" }
    ],
    keyConcepts: [
      "Semiconductors can be doped to create N-type and P-type material",
      "BJTs are current-controlled; MOSFETs are voltage-controlled",
      "Small-signal analysis linearizes transistors around bias point",
      "Each amplifier configuration has unique gain, impedance, and bandwidth",
      "AC and DC analysis are done separately, then combined"
    ],
    examFocus: "Bias calculations, small-signal gain computation, amplifier design, and frequency response analysis.",
    commonMistakes: [
      "Forgetting to do DC bias analysis before AC analysis",
      "Confusing NPN and PNP transistor polarities",
      "Using wrong small-signal model for the configuration",
      "Not checking if the transistor is in the active/saturation region"
    ],
    studyApproach: "Always do DC first, then AC. Draw equivalent circuits. Build and measure amplifiers in the lab. Read datasheets."
  },
  "signals-systems": {
    overview: "Signals and Systems is the mathematical backbone for communications, control, DSP, and every area that processes information.",
    priorities: [
      { topic: "Fourier transform and its properties", level: "Critical", why: "Converts between time and frequency domains — the most important transform in EE" },
      { topic: "Laplace transform for system analysis", level: "Critical", why: "Determines system stability, transient response, and transfer functions" },
      { topic: "Transfer functions and stability", level: "Critical", why: "Pole locations determine if a system is stable or unstable" },
      { topic: "Convolution", level: "High", why: "Computes output of any LTI system from its impulse response" },
      { topic: "Sampling and Nyquist theorem", level: "High", why: "Bridge between continuous and discrete signal processing" }
    ],
    keyConcepts: [
      "LTI systems are fully characterized by impulse response",
      "Convolution in time = multiplication in frequency",
      "Fourier transform reveals frequency content of signals",
      "Stability: all poles must be in left half-plane",
      "Nyquist: sampling rate ≥ 2× maximum signal frequency"
    ],
    examFocus: "Transform calculations, stability analysis, transfer function manipulation, and convolution problems.",
    commonMistakes: [
      "Confusing Fourier and Laplace transform convergence",
      "Forgetting the Nyquist criterion leads to aliasing",
      "Not checking pole locations for stability",
      "Making errors in partial fraction expansion"
    ],
    studyApproach: "Master all four transforms. Practice convolution by hand. Use MATLAB for visualization. Connect to circuit applications."
  },
  "electromagnetics": {
    overview: "Electromagnetic Theory is the most mathematically rigorous EE course — it unifies electricity and magnetism through Maxwell's equations.",
    priorities: [
      { topic: "Maxwell's equations", level: "Critical", why: "The four equations that govern all electromagnetic phenomena" },
      { topic: "Wave propagation", level: "Critical", why: "Understanding how EM waves travel is essential for communications and RF" },
      { topic: "Transmission lines", level: "High", why: "Critical for high-speed digital and RF circuit design" },
      { topic: "Smith chart and impedance matching", level: "High", why: "Practical tool for RF and microwave design" },
      { topic: "Antenna fundamentals", level: "Medium", why: "Convert electrical signals to electromagnetic radiation" }
    ],
    keyConcepts: [
      "Maxwell's 4 equations unify electricity and magnetism",
      "EM waves propagate at speed of light in free space",
      "Transmission lines carry high-frequency signals with minimal loss",
      "Impedance matching maximizes power transfer",
      "Antenna gain and radiation pattern determine wireless performance"
    ],
    examFocus: "Maxwell's equation applications, wave calculations, transmission line analysis, and Smith chart problems.",
    commonMistakes: [
      "Confusing differential and integral forms of Maxwell's equations",
      "Sign errors in vector calculus operations",
      "Forgetting boundary conditions at material interfaces",
      "Not understanding the physical meaning of each equation"
    ],
    studyApproach: "Master vector calculus first. Draw field diagrams. Use CST/HFSS for simulation. Practice Smith chart problems."
  },
  "analog-electronics": {
    overview: "Analog Electronics builds on transistor fundamentals to teach practical circuit design — filters, oscillators, regulators, and signal conditioning.",
    priorities: [
      { topic: "Op-amp circuit design", level: "Critical", why: "Op-amps are used in virtually every analog system" },
      { topic: "Active filter design", level: "High", why: "Butterworth, Chebyshev filters shape frequency response" },
      { topic: "Feedback theory", level: "High", why: "Negative feedback stabilizes and linearizes amplifiers" },
      { topic: "Voltage regulators", level: "High", why: "Every electronic system needs stable power" },
      { topic: "Oscillator design", level: "Medium", why: "Generate clock signals and carrier waves" }
    ],
    keyConcepts: [
      "Negative feedback stabilizes gain and improves linearity",
      "Active filters use op-amps for precise frequency response",
      "Barkhausen criterion for oscillation: loop gain = 1, phase = 0°",
      "Class AB eliminates crossover distortion in power amplifiers",
      "Bandgap references provide temperature-independent voltage"
    ],
    examFocus: "Op-amp circuit analysis, filter design, oscillator analysis, and power supply design.",
    commonMistakes: [
      "Ignoring op-amp limitations (slew rate, bandwidth, input offset)",
      "Not considering stability when adding feedback",
      "Confusing Butterworth and Chebyshev filter characteristics",
      "Forgetting to check power dissipation in regulator circuits"
    ],
    studyApproach: "Design and build filters in the lab. Study real datasheets. Use Bode plots for analysis. Practice filter design tools."
  },
  "measurement-instrumentation": {
    overview: "Measurement & Instrumentation teaches you to observe, measure, and quantify physical phenomena — the eyes and ears of engineering.",
    priorities: [
      { topic: "Transducers and signal conditioning", level: "Critical", why: "Converting physical quantities to electrical signals for measurement" },
      { topic: "Oscilloscope and spectrum analyzer operation", level: "Critical", why: "Essential instruments for every EE lab" },
      { topic: "ADC/DAC fundamentals", level: "High", why: "Bridge between analog and digital worlds" },
      { topic: "Measurement uncertainty", level: "High", why: "Every measurement has error — quantify it" },
      { topic: "Bridge circuits", level: "Medium", why: "Precise resistance measurement using Wheatstone bridge" }
    ],
    keyConcepts: [
      "Every measurement has uncertainty — always quantify it",
      "Transducers convert physical quantities to electrical signals",
      "ADC resolution determines the smallest detectable change",
      "Impedance matching prevents measurement errors",
      "Signal conditioning prepares signals for processing"
    ],
    examFocus: "Transducer selection, measurement setup design, uncertainty calculations, and instrument operation.",
    commonMistakes: [
      "Using an oscilloscope with insufficient bandwidth",
      "Not considering input impedance effects on measurements",
      "Ignoring quantization error in ADC measurements",
      "Forgetting to calibrate instruments"
    ],
    studyApproach: "Use every lab instrument. Measure real signals. Learn triggering on oscilloscopes. Practice error analysis."
  },
  "microcontrollers": {
    overview: "Microcontrollers & Embedded Systems teaches you to program the tiny computers inside every electronic device — from appliances to cars.",
    priorities: [
      { topic: "GPIO, interrupts, and timers", level: "Critical", why: "Basic peripherals needed for any embedded application" },
      { topic: "Communication protocols (UART, SPI, I2C)", level: "Critical", why: "How microcontrollers talk to sensors, displays, and other devices" },
      { topic: "C programming for embedded", level: "Critical", why: "Firmware development in C is the industry standard" },
      { topic: "ADC and PWM", level: "High", why: "Interface analog sensors and control motors/LEDs" },
      { topic: "RTOS basics", level: "Medium", why: "Manage multiple real-time tasks" }
    ],
    keyConcepts: [
      "Microcontrollers integrate CPU, memory, and peripherals",
      "Interrupts enable real-time response to events",
      "PWM controls power delivery to loads",
      "Communication protocols enable peripheral connectivity",
      "RTOS provides deterministic multi-task scheduling"
    ],
    examFocus: "Writing embedded C code, configuring peripherals, implementing communication protocols, and designing embedded systems.",
    commonMistakes: [
      "Not using volatile for hardware registers",
      "Forgetting to enable peripheral clocks",
      "Incorrect baud rate calculation",
      "Not handling interrupt priority properly"
    ],
    studyApproach: "Start with Arduino, then STM32. Build projects: weather station, robot, home automation. Read datasheets."
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "control-systems": {
    overview: "Control Systems teaches you to make systems behave the way you want — from cruise control to industrial automation to robotics.",
    priorities: [
      { topic: "Transfer functions and block diagrams", level: "Critical", why: "Represent and analyze any linear system mathematically" },
      { topic: "Stability analysis (Routh, Nyquist, Bode)", level: "Critical", why: "Determine if a system will oscillate, converge, or diverge" },
      { topic: "Root locus", level: "High", why: "See how system poles move with gain — design for stability" },
      { topic: "PID controller design", level: "High", why: "The most widely used controller in industry" },
      { topic: "State-space representation", level: "Medium", why: "Modern control method for MIMO systems" }
    ],
    keyConcepts: [
      "Feedback improves stability, accuracy, and disturbance rejection",
      "Transfer function H(s) = Output/Input characterizes the system",
      "Stability: all poles in left half of s-plane",
      "PID combines proportional, integral, and derivative action",
      "Root locus shows pole movement as gain varies"
    ],
    examFocus: "Root locus drawing, Bode plot interpretation, stability analysis, and PID tuning.",
    commonMistakes: [
      "Forgetting the characteristic equation when using Routh criterion",
      "Confusing gain margin and phase margin",
      "Not considering steady-state error requirements",
      "Ignoring integrator windup in PID controllers"
    ],
    studyApproach: "Draw root locus by hand. Use MATLAB for Bode/Nyquist. Tune a PID on a real system (motor, inverted pendulum)."
  },
  "power-systems": {
    overview: "Power Systems covers the generation, transmission, and distribution of electrical energy — the infrastructure that powers modern civilization.",
    priorities: [
      { topic: "Three-phase circuit analysis", level: "Critical", why: "Three-phase is the standard for power generation and transmission" },
      { topic: "Power factor and correction", level: "Critical", why: "Poor PF wastes transmission capacity and increases costs" },
      { topic: "Transformer models", level: "High", why: "Enable efficient high-voltage transmission" },
      { topic: "Power flow analysis", level: "High", why: "Determine voltages and flows across the grid" },
      { topic: "Fault analysis and protection", level: "Medium", why: "Ensure the grid survives equipment failures safely" }
    ],
    keyConcepts: [
      "Three-phase power: P = √3 × VL × IL × cos(φ)",
      "Per-unit system simplifies power calculations",
      "Transformers enable efficient power transmission",
      "Power flow determines voltage magnitudes and angles",
      "Fault analysis sizes protection equipment"
    ],
    examFocus: "Three-phase calculations, power flow, transformer analysis, and fault calculations.",
    commonMistakes: [
      "Confusing line and phase values in three-phase calculations",
      "Forgetting per-unit base conversions",
      "Not checking power factor angle sign",
      "Confusing symmetrical and unsymmetrical fault analysis"
    ],
    studyApproach: "Master per-unit calculations. Practice three-phase problems extensively. Use PowerWorld for simulation."
  },
  "dsp": {
    overview: "Digital Signal Processing converts analog signals to digital form and processes them with mathematical algorithms — used in audio, radar, communications, and AI.",
    priorities: [
      { topic: "DFT and FFT", level: "Critical", why: "The most important algorithm in DSP — spectral analysis" },
      { topic: "FIR filter design", level: "Critical", why: "Linear phase filters for audio, communications, and control" },
      { topic: "Sampling and quantization", level: "Critical", why: "Bridge between analog and digital worlds" },
      { topic: "IIR filter design", level: "High", why: "Efficient recursive filters for real-time processing" },
      { topic: "Real-time DSP implementation", level: "Medium", why: "Apply DSP on microprocessors and FPGAs" }
    ],
    keyConcepts: [
      "DFT converts discrete signals to frequency domain",
      "FFT computes DFT in O(N log N) time",
      "Nyquist: sampling rate ≥ 2× max frequency",
      "FIR: stable, linear phase, more taps needed",
      "IIR: efficient, can be unstable, feedback involved"
    ],
    examFocus: "DFT calculations, filter design specifications, FFT interpretation, and sampling theory.",
    commonMistakes: [
      "Aliasing from insufficient sampling rate",
      "Spectral leakage from non-periodic signals in DFT",
      "Confusing FIR and IIR design methods",
      "Not windowing data before DFT analysis"
    ],
    studyApproach: "Implement FFT by hand for small N. Design filters in MATLAB. Build real-time audio filters. Compare FIR vs IIR."
  },
  "communications": {
    overview: "Communication Systems covers how information is transmitted over distance — from AM radio to 5G cellular networks.",
    priorities: [
      { topic: "Modulation techniques (AM, FM, PSK, QAM)", level: "Critical", why: "How signals are encoded for wireless and wired transmission" },
      { topic: "Shannon's channel capacity", level: "Critical", why: "Theoretical limit on data rate — fundamental to all communications" },
      { topic: "Digital modulation (PSK, QAM)", level: "High", why: "Modern communications are predominantly digital" },
      { topic: "Channel coding", level: "High", why: "Error correction makes reliable communication possible" },
      { topic: "OFDM", level: "Medium", why: "Basis of WiFi, LTE, and 5G — multi-carrier modulation" }
    ],
    keyConcepts: [
      "Modulation shifts baseband signals to carrier frequencies",
      "Shannon: C = B·log₂(1+SNR) — the ultimate capacity limit",
      "Digital modulation trades power for bandwidth efficiency",
      "Coding adds redundancy for error detection and correction",
      "Higher-order modulation carries more bits per symbol"
    ],
    examFocus: "Modulation calculations, capacity analysis, BER computation, and modulation tradeoffs.",
    commonMistakes: [
      "Confusing bandwidth of different modulation types",
      "Forgetting that Shannon's limit is theoretical maximum",
      "Mixing up symbol rate and bit rate",
      "Not accounting for channel effects in calculations"
    ],
    studyApproach: "Draw constellation diagrams. Simulate in MATLAB. Study WiFi/LTE/5G standards. Calculate SNR, BER, and capacity."
  },
  "power-electronics": {
    overview: "Power Electronics enables efficient conversion and control of electrical power — from solar inverters to EV drivetrains.",
    priorities: [
      { topic: "DC-DC converters (Buck, Boost)", level: "Critical", why: "Efficient voltage conversion — used in every electronic device" },
      { topic: "Inverter design", level: "Critical", why: "Convert DC to AC for motor drives and grid-tie systems" },
      { topic: "Power device selection", level: "High", why: "MOSFET vs IGBT selection affects efficiency and performance" },
      { topic: "PWM control strategies", level: "High", why: "Control output voltage and current precisely" },
      { topic: "Thermal management", level: "Medium", why: "Every watt of loss becomes heat — must be managed" }
    ],
    keyConcepts: [
      "Switching converters are 85-98% efficient",
      "Buck: Vout = D × Vin, Boost: Vout = Vin/(1-D)",
      "PWM controls average output voltage",
      "Thermal management is critical for reliability",
      "Gate driver design affects switching speed and losses"
    ],
    examFocus: "Converter calculations, efficiency analysis, waveform analysis, and component selection.",
    commonMistakes: [
      "Confusing Buck and Boost converter formulas",
      "Forgetting inductor current ripple in converter design",
      "Not considering switching losses at high frequency",
      "Ignoring EMI from fast switching transients"
    ],
    studyApproach: "Build buck/boost converters in the lab. Simulate in LTspice. Measure efficiency. Study real EV charger schematics."
  },
  "pcb-design": {
    overview: "PCB Design & Prototyping teaches you to take electronic designs from schematic to manufactured circuit boards.",
    priorities: [
      { topic: "Schematic capture and component placement", level: "Critical", why: "Proper placement is 80% of good PCB design" },
      { topic: "Power integrity — ground planes, decoupling", level: "Critical", why: "Noise on power rails causes circuit malfunction" },
      { topic: "Routing techniques", level: "High", why: "Trace width, via placement, and layer stackup affect performance" },
      { topic: "Design rules and DRC", level: "High", why: "Ensure manufacturability and reliability" },
      { topic: "Soldering and assembly", level: "Medium", why: "Physical construction of the designed PCB" }
    ],
    keyConcepts: [
      "Ground planes reduce noise and improve signal integrity",
      "Decoupling caps must be close to IC power pins",
      "Trace width determines current capacity",
      "4-layer stackup: Signal-GND-Power-Signal for most designs",
      "Design for Manufacturability reduces production costs"
    ],
    examFocus: "PCB layout projects, design rule compliance, and signal/power integrity analysis.",
    commonMistakes: [
      "Insufficient decoupling capacitor placement",
      "Split ground planes creating return current paths",
      "Routing high-speed signals over plane splits",
      "Not following manufacturer's design rules"
    ],
    studyApproach: "Start with KiCad. Build a complete project from schematic to manufactured PCB. Order boards from JLCPCB."
  },

  // ═══ YEAR 4 ═════════════════════════════════════════════════════════════════
  "renewable-energy": {
    overview: "Renewable Energy Systems covers solar, wind, storage, and grid integration — the fastest-growing area of electrical engineering.",
    priorities: [
      { topic: "Solar PV system design", level: "Critical", why: "PV is now the cheapest energy source globally" },
      { topic: "MPPT algorithms", level: "Critical", why: "Extract maximum power from varying conditions" },
      { topic: "Battery energy storage", level: "High", why: "Enables renewable dispatchability and grid stability" },
      { topic: "Grid-tie inverters", level: "High", why: "Connect renewable generation to the utility grid" },
      { topic: "Energy economics and policy", level: "Medium", why: "Understanding market drivers for renewable adoption" }
    ],
    keyConcepts: [
      "PV cells convert sunlight via the photovoltaic effect",
      "MPPT tracks the maximum power point under varying conditions",
      "Battery storage provides energy dispatchability",
      "Grid-tie inverters must synchronize with utility frequency",
      "LCOE determines economic viability of renewable projects"
    ],
    examFocus: "PV system design, MPPT analysis, battery sizing, and grid integration calculations.",
    commonMistakes: [
      "Ignoring temperature effects on PV panel output",
      "Sizing batteries without considering depth of discharge",
      "Not accounting for inverter efficiency in system sizing",
      "Forgetting anti-islanding requirements for grid-tie systems"
    ],
    studyApproach: "Design a residential PV system end-to-end. Use PVsyst for simulation. Study real system specifications."
  },
  "fpga-design": {
    overview: "FPGA Design enables custom hardware acceleration for AI, communications, and real-time processing at speeds software cannot match.",
    priorities: [
      { topic: "HDL design (VHDL/Verilog)", level: "Critical", why: "Industry standard for digital hardware design" },
      { topic: "State machines in HDL", level: "Critical", why: "Model any sequential digital system" },
      { topic: "Timing analysis", level: "High", why: "Ensure the design meets clock frequency requirements" },
      { topic: "FPGA resource utilization", level: "High", why: "Optimize design to fit target FPGA" },
      { topic: "Testbench and simulation", level: "High", why: "Verify design before synthesis — catch errors early" }
    ],
    keyConcepts: [
      "FPGAs implement custom digital hardware in reconfigurable logic",
      "HDL describes hardware behavior, not sequential software",
      "Parallelism is the key FPGA advantage",
      "Timing closure ensures the design meets clock requirements",
      "Testbenches verify design functionality before synthesis"
    ],
    examFocus: "HDL coding, state machine implementation, timing analysis, and FPGA resource optimization.",
    commonMistakes: [
      "Using blocking (=) instead of non-blocking (<=) in sequential blocks",
      "Inferring latches instead of flip-flops",
      "Not considering clock domain crossing",
      "Ignoring timing constraints during design"
    ],
    studyApproach: "Start with Vivado tutorials. Always simulate before synthesis. Build real designs: UART, VGA controller, processor."
  },
  "rf-engineering": {
    overview: "RF & Microwave Engineering covers high-frequency circuit design for wireless communications, radar, and satellite systems.",
    priorities: [
      { topic: "Impedance matching", level: "Critical", why: "Maximize power transfer at RF frequencies" },
      { topic: "S-parameters and Smith chart", level: "Critical", why: "Essential tools for RF circuit characterization and design" },
      { topic: "RF amplifier design (LNA, PA)", level: "High", why: "Low-noise and power amplifiers are key RF building blocks" },
      { topic: "Mixers and frequency conversion", level: "High", why: "Translate signals between baseband and RF frequencies" },
      { topic: "RF measurements (VNA, spectrum analyzer)", level: "Medium", why: "Verify RF circuit performance" }
    ],
    keyConcepts: [
      "Impedance matching maximizes power transfer",
      "S-parameters describe RF network behavior",
      "Smith chart is a graphical impedance matching tool",
      "Noise figure quantifies amplifier signal degradation",
      "Return loss measures port matching quality"
    ],
    examFocus: "Impedance matching calculations, S-parameter interpretation, amplifier design, and Smith chart problems.",
    commonMistakes: [
      "Confusing dBm and dBW power units",
      "Not considering the noise figure cascade (Friis formula)",
      "Forgetting that S-parameters are complex numbers",
      "Ignoring parasitic effects at high frequencies"
    ],
    studyApproach: "Master the Smith chart. Use ADS for RF simulation. Measure S-parameters with VNA. Study real RF front-end schematics."
  },
  "robotics": {
    overview: "Robotics & Mechatronics combines electronics, mechanics, programming, and control to create intelligent machines.",
    priorities: [
      { topic: "Motor control (DC, servo, stepper)", level: "Critical", why: "Motors are the muscles of any robot" },
      { topic: "PID control for motion", level: "Critical", why: "Precise speed and position control" },
      { topic: "Sensor integration", level: "High", why: "Robots need to perceive their environment" },
      { topic: "Kinematics (forward/inverse)", level: "High", why: "Calculate robot arm positions and movements" },
      { topic: "ROS basics", level: "Medium", why: "Industry standard for robot software development" }
    ],
    keyConcepts: [
      "Motor control is fundamental to robotic motion",
      "Forward kinematics: joint angles → end-effector position",
      "Inverse kinematics: desired position → joint angles",
      "PID provides precise speed and position control",
      "Sensor fusion combines multiple sensors for accuracy"
    ],
    examFocus: "Motor control design, PID tuning, kinematics calculations, and robot system integration.",
    commonMistakes: [
      "Not accounting for motor dead zone in PID tuning",
      "Forgetting gear ratio in kinematics calculations",
      "Ignoring sensor noise in position feedback",
      "Not considering real-time constraints in robot software"
    ],
    studyApproach: "Build a robot from scratch. Start with 2-wheel differential drive. Use Arduino then ROS. Join a robotics competition."
  },
  "thesis-ee": {
    overview: "Your Bachelor Thesis is the capstone — demonstrating independent research and engineering problem-solving ability.",
    priorities: [
      { topic: "Problem definition and research methodology", level: "Critical", why: "A clear problem statement determines research success" },
      { topic: "Experimental design and measurement", level: "Critical", why: "Proper methodology ensures valid, reproducible results" },
      { topic: "Implementation and testing", level: "High", why: "Build and verify your proposed solution" },
      { topic: "Thesis writing", level: "High", why: "Clear communication is as important as technical work" },
      { topic: "Defense presentation", level: "Medium", why: "Present and defend your work to the examination committee" }
    ],
    keyConcepts: [
      "Good research starts with a well-defined, specific problem",
      "Literature review identifies state-of-the-art and gaps",
      "Experimental design must include controls and repeatability",
      "Results must be validated and compared with theory",
      "A thesis demonstrates mastery of engineering research"
    ],
    examFocus: "Thesis evaluation (technical rigor, writing quality) and oral defense (communication, knowledge depth).",
    commonMistakes: [
      "Choosing a topic too broad or too narrow",
      "Not consulting supervisor regularly enough",
      "Starting to write too late",
      "Including irrelevant results that don't support conclusions"
    ],
    studyApproach: "Choose a supervisor whose work excites you. Start literature review immediately. Write methods while doing experiments."
  },
  "ethics-ee": {
    overview: "Engineering Ethics ensures you practice responsibly — prioritizing safety, honesty, and societal benefit in your work.",
    priorities: [
      { topic: "Engineering codes of ethics", level: "Critical", why: "Professional guidelines for responsible practice" },
      { topic: "Safety engineering", level: "Critical", why: "Engineers must ensure products and systems are safe" },
      { topic: "Intellectual property", level: "High", why: "Protect inventions and respect others' innovations" },
      { topic: "Ethics of AI and automation", level: "High", why: "Emerging technologies create new ethical challenges" },
      { topic: "Environmental impact", level: "Medium", why: "Technology must be developed sustainably" }
    ],
    keyConcepts: [
      "Engineers must prioritize public safety above all",
      "Codes of ethics provide professional conduct guidelines",
      "Technology has unintended consequences",
      "Ethical decisions balance competing interests",
      "Professional liability comes with engineering responsibility"
    ],
    examFocus: "Ethical case analysis, code of ethics application, and professional responsibility scenarios.",
    commonMistakes: [
      "Ignoring safety implications of design decisions",
      "Not considering environmental impact",
      "Confusing legal compliance with ethical behavior",
      "Failing to report safety concerns"
    ],
    studyApproach: "Study real engineering failures. Read IEEE code of ethics. Discuss ethical dilemmas in groups."
  }
};

// Helper function
export function getEEEducationalGuide(subjectId) {
  return EE_EDUCATIONAL_GUIDE[subjectId] || null;
}
