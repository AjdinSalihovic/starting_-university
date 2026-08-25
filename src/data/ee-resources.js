// ═══════════════════════════════════════════════════════════════════════════════
// Electrical Engineering — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const EE_SUBJECT_RESOURCES = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "math-ee-1": {
    books: [
      { title: "Calculus: Early Transcendentals", author: "Stewart", year: "9th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "The standard calculus textbook used worldwide" },
      { title: "Advanced Engineering Mathematics", author: "Kreyszig", year: "10th Ed, 2015", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive math reference for engineers" }
    ],
    freeCourses: [
      { name: "Calculus 1A", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", level: "Intermediate", description: "MIT single variable calculus with problem sets" },
      { name: "Calculus", platform: "Khan Academy", url: "https://www.khanacademy.org/math/calculus-1", level: "Beginner", description: "Complete calculus course with practice exercises" }
    ],
    youtube: [
      { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Visual calculus and linear algebra explanations" },
      { name: "Professor Leonard", url: "https://www.youtube.com/@ProfessorLeonard", description: "Full-length calculus lectures" }
    ],
    websites: [
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Computational engine for math problems" },
      { name: "Desmos", url: "https://www.desmos.com/", description: "Free graphing calculator for visualization" }
    ]
  },
  "physics-ee": {
    books: [
      { title: "Physics for Scientists and Engineers", author: "Serway, Jewett", year: "10th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Standard physics textbook for engineering students" },
      { title: "Fundamentals of Physics", author: "Halliday, Resnick, Walker", year: "11th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive physics with engineering applications" }
    ],
    freeCourses: [
      { name: "Physics I", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", level: "Intermediate", description: "MIT physics with Walter Lewin lectures" },
      { name: "Physics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics", level: "Beginner", description: "Comprehensive physics video lessons" }
    ],
    youtube: [
      { name: "Walter Lewin Lectures", url: "https://www.youtube.com/@WalterLewin", description: "Legendary MIT physics demonstrations" },
      { name: "MinutePhysics", url: "https://www.youtube.com/@minutephysics", description: "Short, clear physics explanations" }
    ],
    websites: [
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics and electronics simulations" },
      { name: "HyperPhysics", url: "http://hyperphysics.phy-astr.gsu.edu/", description: "Concept maps linking physics topics" }
    ]
  },
  "circuit-analysis-1": {
    books: [
      { title: "Engineering Circuit Analysis", author: "Hayt, Kemmerly, Durbin", year: "9th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "The classic circuit analysis textbook" },
      { title: "Fundamentals of Electric Circuits", author: "Alexander, Sadiku", year: "7th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive with excellent problem sets" },
      { title: "Electric Circuits", author: "Nilsson, Riedel", year: "12th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Clear presentation with SPICE integration" }
    ],
    freeCourses: [
      { name: "Circuits and Electronics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", level: "Intermediate", description: "MIT circuits course with video lectures" },
      { name: "Circuit Analysis", platform: "Khan Academy", url: "https://www.khanacademy.org/science/electrical-engineering", level: "Beginner", description: "Circuit theory fundamentals" }
    ],
    youtube: [
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Excellent circuit analysis problem-solving videos" },
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear circuit analysis tutorials" }
    ],
    websites: [
      { name: "All About Circuits", url: "https://www.allaboutcircuits.com/textbook/", description: "Free online textbook for circuit theory" },
      { name: "LTspice", url: "https://www.analog.com/en/design-center/design-tools-and-calculators/ltspice-simulator.html", description: "Free circuit simulation software" }
    ],
    apps: [
      { name: "EveryCircuit", platform: "Android/iOS", price: "Free/Premium", description: "Interactive circuit simulator with real-time visualization" }
    ]
  },
  "programming-ee": {
    books: [
      { title: "The C Programming Language", author: "Kernighan, Ritchie", year: "2nd Ed, 1988", sciHub: null, description: "The definitive C reference — 'K&R C'" },
      { title: "C Programming: A Modern Approach", author: "King", year: "2nd Ed, 2008", sciHub: null, description: "Best C textbook for learning — clear and comprehensive" }
    ],
    freeCourses: [
      { name: "CS50", platform: "Harvard", url: "https://cs50.harvard.edu/", level: "Beginner", description: "World's best intro to CS and C programming — free" },
      { name: "C Programming", platform: "Khan Academy", url: "https://www.khanacademy.org/computing/computer-programming", level: "Beginner", description: "Programming fundamentals course" }
    ],
    youtube: [
      { name: "Bro Code", url: "https://www.youtube.com/@BroCodez", description: "Clear C programming tutorials" },
      { name: "Jenny's Lectures", url: "https://www.youtube.com/@JennyslecturesCSIT", description: "C programming and data structures" }
    ],
    websites: [
      { name: "Learn-C.org", url: "https://www.learn-c.org/", description: "Interactive C programming tutorials" },
      { name: "GeeksforGeeks C", url: "https://www.geeksforgeeks.org/c-programming-language/", description: "C programming reference and practice" }
    ]
  },
  "descriptive-geometry": {
    books: [
      { title: "Engineering Drawing", author: "N.D. Bhatt", year: "56th Ed, 2020", sciHub: null, description: "Standard engineering drawing textbook" }
    ],
    freeCourses: [
      { name: "Engineering Drawing", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL engineering drawing course" }
    ],
    youtube: [
      { name: "Learn Linux TV", url: "https://www.youtube.com/results?search_query=engineering+drawing+tutorial", description: "Engineering drawing tutorials" }
    ],
    websites: [
      { name: "AutoCAD Student", url: "https://www.autodesk.com/education/students", description: "Free AutoCAD for students" },
      { name: "Onshape", url: "https://www.onshape.com/", description: "Free cloud-based CAD for education" }
    ]
  },
  "math-ee-2": {
    books: [
      { title: "Advanced Engineering Mathematics", author: "Kreyszig", year: "10th Ed, 2015", sciHub: `${SCIHUB}/10.1016/`, description: "The gold standard for engineering mathematics" },
      { title: "Linear Algebra and Its Applications", author: "Strang", year: "5th Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "Best linear algebra text for engineers" }
    ],
    freeCourses: [
      { name: "Linear Algebra", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/", level: "Intermediate", description: "Gilbert Strang's legendary course — free" },
      { name: "Differential Equations", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/", level: "Intermediate", description: "MIT differential equations with applications" }
    ],
    youtube: [
      { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Visual linear algebra and Fourier transform explanations" },
      { name: "Professor Leonard", url: "https://www.youtube.com/@ProfessorLeonard", description: "Full-length differential equations lectures" }
    ],
    websites: [
      { name: "MIT OCW Math", url: "https://ocw.mit.edu/courses/mathematics/", description: "Complete MIT mathematics course library" },
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Symbolic math computation and visualization" },
      { name: "MIT Radar Course", url: "https://www.ll.mit.edu/outreach/radar-introduction-radar-systems-online-course", description: "MIT Introduction to Radar Systems — free online course" }
    ]
  },
  "digital-systems": {
    books: [
      { title: "Digital Design", author: "Mano, Ciletti", year: "6th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "The standard digital design textbook" },
      { title: "Digital Design and Computer Architecture", author: "Harris, Harris", year: "2nd Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "From logic gates to processor design" }
    ],
    freeCourses: [
      { name: "Nand2Tetris", platform: "Coursera", url: "https://www.nand2tetris.org/", level: "Intermediate", description: "Build a complete computer from logic gates — free" },
      { name: "Digital Logic", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/", level: "Intermediate", description: "MIT computation structures course" }
    ],
    youtube: [
      { name: "Nand2Tetris", url: "https://www.youtube.com/results?search_query=nand2tetris", description: "Build a computer from first principles" },
      { name: "Ben Eater", url: "https://www.youtube.com/@BenEater", description: "Build an 8-bit computer from scratch on breadboards" }
    ],
    websites: [
      { name: "Nand2Tetris", url: "https://www.nand2tetris.org/", description: "Complete computer science from logic gates" },
      { name: "VHDL Tutorial", url: "https://www.nandland.com/vhdl/tutorials/index.html", description: "Free VHDL tutorials with examples" }
    ],
    apps: [
      { name: "Logisim Evolution", platform: "Desktop", price: "Free", description: "Digital logic circuit simulator" }
    ]
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "electronics-1": {
    books: [
      { title: "Microelectronic Circuits", author: "Sedra, Smith", year: "8th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive electronics textbook" },
      { title: "Fundamentals of Microelectronics", author: "Razavi", year: "2nd Ed, 2013", sciHub: `${SCIHUB}/10.1016/`, description: "Modern approach with strong design emphasis" },
      { title: "Electronic Devices and Circuit Theory", author: "Boylestad", year: "11th Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "Practical approach with many examples" }
    ],
    freeCourses: [
      { name: "Electronics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/", level: "Intermediate", description: "MIT electronics with Anant Agarwal" },
      { name: "Electronics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/electrical-engineering", level: "Beginner", description: "Electronics fundamentals" }
    ],
    youtube: [
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Electronics and circuit problem solving" },
      { name: "EEVblog", url: "https://www.youtube.com/@eevblog", description: "Electronics engineering video blog — practical and entertaining" }
    ],
    websites: [
      { name: "All About Circuits", url: "https://www.allaboutcircuits.com/textbook/semiconductors/", description: "Free semiconductor electronics textbook" },
      { name: "LTspice", url: "https://www.analog.com/en/design-center/design-tools-and-calculators/ltspice-simulator.html", description: "Free analog circuit simulation" }
    ]
  },
  "signals-systems": {
    books: [
      { title: "Signals and Systems", author: "Oppenheim, Willsky", year: "2nd Ed, 1996", sciHub: `${SCIHUB}/10.1016/`, description: "The classic signals and systems text" },
      { title: "Signal Processing First", author: "McClellan, Schafer, Yoder", year: "2003", sciHub: `${SCIHUB}/10.1016/`, description: "Accessible introduction with MATLAB examples" }
    ],
    freeCourses: [
      { name: "Signals and Systems", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-003-signals-and-systems-fall-2011/", level: "Advanced", description: "MIT signals and systems with Alan Oppenheim" },
      { name: "Signals and Systems", platform: "Coursera", url: "https://www.coursera.org/learn/signals-systems", level: "Intermediate", description: "EPFL signals and systems course" }
    ],
    youtube: [
      { name: "Brian Douglas", url: "https://www.youtube.com/@BrianDouglasEE", description: "Signals, systems, and control video tutorials" },
      { name: "MIT OCW", url: "https://www.youtube.com/results?search_query=signals+systems+lecture", description: "MIT lectures on signals and systems" }
    ],
    websites: [
      { name: "DSP First", url: "https://dspfirst.gatech.edu/", description: "Georgia Tech DSP course materials — free" },
      { name: "MATLAB Signal Processing", url: "https://www.mathworks.com/products/signal.html", description: "Signal Processing Toolbox documentation" }
    ]
  },
  "electromagnetics": {
    books: [
      { title: "Engineering Electromagnetics", author: "Inan, Inan", year: "2nd Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Modern approach to engineering electromagnetics" },
      { title: "Elements of Electromagnetics", author: "Sadiku", year: "7th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive with many worked examples" }
    ],
    freeCourses: [
      { name: "Electromagnetics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-fall-2005/", level: "Advanced", description: "MIT electromagnetics course" },
      { name: "Electromagnetic Fields", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Advanced", description: "NPTEL electromagnetics lectures" }
    ],
    youtube: [
      { name: "MIT OpenCourseWare", url: "https://www.youtube.com/results?search_query=electromagnetics+maxwell+equations", description: "MIT electromagnetics lectures" },
      { name: "EEVblog", url: "https://www.youtube.com/@eevblog", description: "Practical EM topics and measurement" }
    ],
    websites: [
      { name: "CST Studio", url: "https://www.3ds.com/products/simulia/cst-studio-suite", description: "Electromagnetic simulation (student license)" },
      { name: "Microwaves101", url: "https://www.microwaves101.com/", description: "Comprehensive RF and microwave reference" }
    ]
  },
  "analog-electronics": {
    books: [
      { title: "Microelectronic Circuits", author: "Sedra, Smith", year: "8th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive analog and digital circuits" },
      { title: "Op Amps for Everyone", author: "Mancini (TI)", year: "2003", sciHub: null, description: "Practical op-amp design guide from Texas Instruments — free PDF" }
    ],
    freeCourses: [
      { name: "Analog Electronics", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Advanced", description: "NPTEL analog electronics lectures" },
      { name: "Op-Amp Course", platform: "Khan Academy", url: "https://www.khanacademy.org/science/electrical-engineering/analog-circuits", level: "Intermediate", description: "Op-amp fundamentals" }
    ],
    youtube: [
      { name: "EEVblog", url: "https://www.youtube.com/@eevblog", description: "Practical analog electronics and test equipment" },
      { name: "Robert Feranec", url: "https://www.youtube.com/@RobertFeranec", description: "Hardware design and analog circuits" }
    ],
    websites: [
      { name: "TI Analog Design", url: "https://www.ti.com/lit/an/slyt185/slyt185.pdf", description: "Texas Instruments analog design application notes" },
      { name: "Analog Devices Wiki", url: "https://wiki.analog.com/", description: "Analog and mixed-signal design resources" }
    ]
  },
  "measurement-instrumentation": {
    books: [
      { title: "Electronic Instrumentation and Measurement", author: "Cooper", year: "3rd Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive instrumentation textbook" }
    ],
    freeCourses: [
      { name: "Instrumentation", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL instrumentation lectures" }
    ],
    youtube: [
      { name: "Keysight Technologies", url: "https://www.youtube.com/@Keysight", description: "Measurement tutorials from Keysight (Agilent)" },
      { name: "EEVblog", url: "https://www.youtube.com/@eevblog", description: "Test equipment reviews and measurement techniques" }
    ],
    websites: [
      { name: "Keysight Education", url: "https://www.keysight.com/us/en/topics/measurement-education.html", description: "Measurement tutorials and resources" },
      { name: "NI DAQ", url: "https://www.ni.com/en/support/documentation/supplemental/06/data-acquisition-fundamentals.html", description: "Data acquisition fundamentals from NI" }
    ]
  },
  "microcontrollers": {
    books: [
      { title: "The Definitive Guide to ARM Cortex-M", author: "Yiu", year: "3rd Ed, 2014", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive ARM Cortex-M reference" },
      { title: "Making Embedded Systems", author: "White", year: "2nd Ed, 2024", sciHub: null, description: "Practical embedded systems design — O'Reilly" },
      { title: "Embedded Systems: ARM Cortex-M", author: "Valvano", year: "2020", sciHub: null, description: "Introduction with hands-on projects" }
    ],
    freeCourses: [
      { name: "Embedded Systems", platform: "Coursera", url: "https://www.coursera.org/specializations/embedded-systems", level: "Intermediate", description: "University of Colorado embedded systems specialization" },
      { name: "MIT OCW Embedded", url: "https://ocw.mit.edu/courses/6-s081-operating-system-engineering-fall-2020/", level: "Advanced", description: "MIT embedded and systems engineering" }
    ],
    youtube: [
      { name: "Fastbit Labs", url: "https://www.youtube.com/@fastbitlab", description: "ARM Cortex-M embedded systems tutorials" },
      { name: "Mitch Davis", url: "https://www.youtube.com/results?search_query=stm32+embedded+tutorial", description: "STM32 and embedded C programming tutorials" }
    ],
    websites: [
      { name: "STM32 Education", url: "https://www.st.com/en/embedded-software/stm32-mcu-embedded-software.html", description: "Free STM32 development resources" },
      { name: "Arduino Reference", url: "https://www.arduino.cc/reference/en/", description: "Arduino API reference documentation" }
    ],
    apps: [
      { name: "STM32CubeIDE", platform: "Desktop", price: "Free", description: "STM32 development environment" },
      { name: "Arduino IDE", platform: "Desktop", price: "Free", description: "Open-source Arduino development environment" }
    ]
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "control-systems": {
    books: [
      { title: "Modern Control Engineering", author: "Ogata", year: "5th Ed, 2010", sciHub: `${SCIHUB}/10.1016/`, description: "The standard control systems textbook" },
      { title: "Control Systems Engineering", author: "Nise", year: "8th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Practical approach with MATLAB integration" }
    ],
    freeCourses: [
      { name: "Control Systems", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/2-004-dynamics-and-control-ii-spring-2008/", level: "Advanced", description: "MIT control systems course" },
      { name: "Control Systems", platform: "Coursera", url: "https://www.coursera.org/learn/control-systems", level: "Intermediate", description: "University of Colorado control systems" }
    ],
    youtube: [
      { name: "Brian Douglas", url: "https://www.youtube.com/@BrianDouglasEE", description: "Excellent control systems video tutorials" },
      { name: "MATLAB", url: "https://www.youtube.com/results?search_query=control+systems+matlab", description: "Control systems tutorials with MATLAB" }
    ],
    websites: [
      { name: "MATLAB Control Systems", url: "https://www.mathworks.com/help/control/", description: "Control System Toolbox documentation" },
      { name: "Control Tutorials", url: "https://ctms.engin.umich.edu/CTMS/Content/Intro.html", description: "University of Michigan control tutorials" }
    ]
  },
  "power-systems": {
    books: [
      { title: "Power Systems Analysis and Design", author: "Glover, Overbye", year: "6th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive power systems text with simulation" },
      { title: "Electric Machinery Fundamentals", author: "Chapman", year: "5th Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "Essential reference for electric machines" }
    ],
    freeCourses: [
      { name: "Power Systems", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Advanced", description: "NPTEL power systems lectures" },
      { name: "Power Engineering", platform: "Coursera", url: "https://www.coursera.org/learn/power-systems", level: "Intermediate", description: "Power systems fundamentals" }
    ],
    youtube: [
      { name: "Rajiv Trivedi", url: "https://www.youtube.com/results?search_query=power+systems+analysis+lecture", description: "Power systems analysis video lectures" },
      { name: "IEEE Power", url: "https://www.youtube.com/results?search_query=power+systems+engineering", description: "Power systems engineering tutorials" }
    ],
    websites: [
      { name: "PowerWorld", url: "https://www.powerworld.com/", description: "Power system simulation (student version)" },
      { name: "IEEE Power & Energy", url: "https://ieeexplore.ieee.org/xpl/conhome/1003335/proceeding", description: "IEEE power systems research" }
    ]
  },
  "dsp": {
    books: [
      { title: "Discrete-Time Signal Processing", author: "Oppenheim, Schafer", year: "3rd Ed, 2010", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive DSP textbook" },
      { title: "Understanding Digital Signal Processing", author: "Lyons", year: "3rd Ed, 2010", sciHub: `${SCIHUB}/10.1016/`, description: "More accessible DSP introduction" },
      { title: "Digital Signal Processing", author: "Proakis, Manolakis", year: "4th Ed, 2006", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive DSP reference" }
    ],
    freeCourses: [
      { name: "DSP First", platform: "Georgia Tech", url: "https://dspfirst.gatech.edu/", level: "Intermediate", description: "Georgia Tech DSP course materials — free" },
      { name: "Digital Signal Processing", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Advanced", description: "MIT DSP lectures" }
    ],
    youtube: [
      { name: "Steve Smith", url: "https://www.youtube.com/results?search_query=digital+signal+processing+tutorial", description: "DSP tutorials and explanations" },
      { name: "MATLAB DSP", url: "https://www.youtube.com/results?search_query=matlab+signal+processing", description: "DSP implementation tutorials" }
    ],
    websites: [
      { name: "DSP First", url: "https://dspfirst.gatech.edu/", description: "Georgia Tech DSP course" },
      { name: "MATLAB DSP", url: "https://www.mathworks.com/help/dsp/", description: "Signal Processing Toolbox documentation" }
    ]
  },
  "communications": {
    books: [
      { title: "Communication Systems", author: "Haykin, Moher", year: "5th Ed, 2009", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive communications textbook" },
      { title: "Digital Communications", author: "Proakis, Salehi", year: "5th Ed, 2007", sciHub: `${SCIHUB}/10.1016/`, description: "The standard digital communications text" }
    ],
    freeCourses: [
      { name: "Communication Systems", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-450-principles-of-digital-communication-i-fall-2006/", level: "Advanced", description: "MIT digital communication course" },
      { name: "Communications", platform: "Coursera", url: "https://www.coursera.org/learn/digital", level: "Intermediate", description: "Communication systems fundamentals" }
    ],
    youtube: [
      { name: "MATLAB Communications", url: "https://www.youtube.com/results?search_query=communication+systems+modulation+tutorial", description: "Communication systems tutorials" },
      { name: "5G Technology", url: "https://www.youtube.com/results?search_query=5g+nr+explained", description: "5G and modern communications technology" }
    ],
    websites: [
      { name: "MATLAB Communications", url: "https://www.mathworks.com/products/communications.html", description: "Communications Toolbox documentation" },
      { name: "GNU Radio", url: "https://www.gnuradio.org/", description: "Open-source software-defined radio" },
      { name: "5G MOOC", url: "https://courses.mooc.fi/org/uh-cs/courses/5g-mooc", description: "Free 5G technology course from University of Helsinki" },
      { name: "Stanford IoT Certificate", url: "https://online.stanford.edu/programs/internet-things-graduate-certificate", description: "Stanford IoT graduate program" }
    ]
  },
  "power-electronics": {
    books: [
      { title: "Power Electronics", author: "Mohan, Undeland, Robbins", year: "3rd Ed, 2003", sciHub: `${SCIHUB}/10.1016/`, description: "The classic power electronics text" },
      { title: "Fundamentals of Power Electronics", author: "Erickson, Maksimovic", year: "3rd Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "In-depth theoretical treatment" }
    ],
    freeCourses: [
      { name: "Power Electronics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/6-622-power-electronics-spring-2011/", level: "Advanced", description: "MIT power electronics course" },
      { name: "Power Electronics", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL power electronics lectures" }
    ],
    youtube: [
      { name: "Sam Ben-Yaakov", url: "https://www.youtube.com/results?search_query=power+electronics+converter", description: "Power electronics lectures and design" },
      { name: "EEVblog", url: "https://www.youtube.com/@eevblog", description: "Practical power electronics topics" }
    ],
    websites: [
      { name: "TI Power", url: "https://www.ti.com/power-management/overview.html", description: "Power management design resources" },
      { name: "Infineon Power", url: "https://www.infineon.com/cms/en/product/power/", description: "Power semiconductor reference designs" }
    ]
  },
  "pcb-design": {
    books: [
      { title: "The Art of PCB Layout", author: "Bogatin", year: "2020", sciHub: null, description: "Practical PCB design guidance" },
      { title: "PCB Design for Real-World EMI Control", author: "Ott", year: "2009", sciHub: null, description: "EMI-focused PCB design techniques" }
    ],
    freeCourses: [
      { name: "PCB Design", platform: "Coursera", url: "https://www.coursera.org/learn/pcb-design", level: "Intermediate", description: "Introduction to PCB design" },
      { name: "KiCad Tutorials", platform: "DigiKey", url: "https://www.youtube.com/@DigiKey", level: "Beginner", description: "KiCad PCB design tutorials from DigiKey" }
    ],
    youtube: [
      { name: "Robert Feranec", url: "https://www.youtube.com/@RobertFeranec", description: "Professional PCB design tutorials" },
      { name: "Phil's Lab", url: "https://www.youtube.com/@Philslab", description: "PCB design, hardware engineering tutorials" },
      { name: "DigiKey", url: "https://www.youtube.com/@DigiKey", description: "KiCad and PCB design tutorials" }
    ],
    websites: [
      { name: "KiCad", url: "https://www.kicad.org/", description: "Free, open-source PCB design software" },
      { name: "Altium Academy", url: "https://www.altium.com/education", description: "PCB design tutorials from Altium" },
      { name: "JLCPCB", url: "https://jlcpcb.com/", description: "Affordable PCB fabrication for prototyping" }
    ]
  },

  // ═══ YEAR 4 ═════════════════════════════════════════════════════════════════
  "renewable-energy": {
    books: [
      { title: "Renewable and Efficient Electric Power Systems", author: "Masters", year: "2nd Ed, 2013", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive renewable energy engineering text" },
      { title: "Solar Energy Engineering", author: "Kalogirou", year: "2014", sciHub: `${SCIHUB}/10.1016/`, description: "Solar PV and thermal system design" }
    ],
    freeCourses: [
      { name: "Solar Energy", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Intermediate", description: "Solar energy engineering course" },
      { name: "Renewable Energy", platform: "Coursera", url: "https://www.coursera.org/learn/renewable-energy", level: "Intermediate", description: "Renewable energy fundamentals" }
    ],
    youtube: [
      { name: "Undecided with Matt Ferrell", url: "https://www.youtube.com/@UndecidedMF", description: "Solar, battery, and clean energy technology reviews" },
      { name: "Will Prowse", url: "https://www.youtube.com/@WillProwse", description: "DIY solar and battery storage systems" }
    ],
    websites: [
      { name: "NREL", url: "https://www.nrel.gov/", description: "National Renewable Energy Laboratory" },
      { name: "PVsyst", url: "https://www.pvsyst.com/", description: "PV system simulation software" }
    ]
  },
  "fpga-design": {
    books: [
      { title: "Digital Design and Computer Architecture", author: "Harris, Harris", year: "2nd Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "From logic gates to processor design" },
      { title: "Verilog HDL", author: "Ciletti", year: "5th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive Verilog reference" }
    ],
    freeCourses: [
      { name: "FPGA Design", platform: "AMD/Xilinx", url: "https://www.xilinx.com/education.html", level: "Intermediate", description: "Free FPGA courses and Vivado licenses" },
      { name: "Nand2Tetris", platform: "Coursera", url: "https://www.nand2tetris.org/", level: "Intermediate", description: "Build a computer from logic gates — free" }
    ],
    youtube: [
      { name: "Nand2Tetris", url: "https://www.youtube.com/results?search_query=nand2tetris", description: "Building a computer from scratch" },
      { name: "Ben Eater", url: "https://www.youtube.com/@BenEater", description: "8-bit computer from breadboards" }
    ],
    websites: [
      { name: "AMD/Xilinx University", url: "https://www.xilinx.com/education.html", description: "Free FPGA courses and tools" },
      { name: "Intel FPGA", url: "https://www.intel.com/content/www/us/en/products/details/fpga.html", description: "Intel/Altera FPGA resources" }
    ]
  },
  "rf-engineering": {
    books: [
      { title: "Microwave Engineering", author: "Pozar", year: "4th Ed, 2011", sciHub: `${SCIHUB}/10.1016/`, description: "The standard microwave engineering text" },
      { title: "RF Circuit Design", author: "Ludwig, Bretchko", year: "2000", sciHub: `${SCIHUB}/10.1016/`, description: "Practical RF circuit design" }
    ],
    freeCourses: [
      { name: "RF Engineering", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Advanced", description: "NPTEL RF and microwave lectures" }
    ],
    youtube: [
      { name: "Microwaves101", url: "https://www.youtube.com/results?search_query=rf+engineering+tutorial", description: "RF and microwave engineering tutorials" },
      { name: "Keysight", url: "https://www.youtube.com/@Keysight", description: "RF measurement tutorials from Keysight" }
    ],
    websites: [
      { name: "Microwaves101", url: "https://www.microwaves101.com/", description: "Comprehensive RF and microwave reference" },
      { name: "Keysight EDA", url: "https://www.keysight.com/us/en/products/software/pathwave-eda.html", description: "RF simulation and measurement" }
    ]
  },
  "robotics": {
    books: [
      { title: "Introduction to Robotics", author: "Craig", year: "4th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "The standard robotics textbook" },
      { title: "Probabilistic Robotics", author: "Thrun, Burgard, Fox", year: "2005", sciHub: `${SCIHUB}/10.1016/`, description: "Statistical approach to robotics" }
    ],
    freeCourses: [
      { name: "Robotics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/", level: "Advanced", description: "MIT robotics courses" },
      { name: "Robotics Specialization", platform: "Coursera", url: "https://www.coursera.org/specializations/robotics", level: "Intermediate", description: "University of Pennsylvania robotics specialization" }
    ],
    youtube: [
      { name: "Robotics Back End", url: "https://www.youtube.com/@RoboticsBackend", description: "ROS and robotics tutorials" },
      { name: "The Construct", url: "https://www.youtube.com/@TheConstructSim", description: "ROS and robotics simulation" }
    ],
    websites: [
      { name: "ROS.org", url: "https://www.ros.org/", description: "Robot Operating System — tutorials and documentation" },
      { name: "Arduino Robotics", url: "https://www.arduino.cc/en/Guide", description: "Arduino getting started guides" },
      { name: "AWS DeepRacer", url: "https://student.deepracer.com/home", description: "Reinforcement learning through autonomous racing" },
      { name: "MATLAB Academy", url: "https://matlabacademy.mathworks.com/?page=1&sort=featured", description: "Free MATLAB and Simulink onramp courses" }
    ]
  },
  "thesis-ee": {
    books: [
      { title: "The Art of Research", author: "de Weck", year: "2020", sciHub: null, description: "Engineering research methodology" },
      { title: "How to Write a Better Thesis", author: "Evans, Gruba, Zobel", year: "3rd Ed, 2014", sciHub: null, description: "Practical thesis writing guide" }
    ],
    freeCourses: [
      { name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/sciwrite", level: "Intermediate", description: "Stanford academic writing course" },
      { name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", level: "Intermediate", description: "Research methodology course" }
    ],
    youtube: [
      { name: "Andrew Stapleton", url: "https://www.youtube.com/@AndrewStapleton", description: "PhD advice on thesis writing and career" }
    ],
    websites: [
      { name: "Google Scholar", url: "https://scholar.google.com/", description: "Search for academic papers and theses" },
      { name: "IEEE Xplore", url: "https://ieeexplore.ieee.org/", description: "IEEE engineering research papers" }
    ]
  },
  "ethics-ee": {
    books: [
      { title: "Engineering Ethics", author: "Harris, Pritchard, Rabins", year: "5th Ed, 2018", sciHub: null, description: "Comprehensive engineering ethics text with case studies" }
    ],
    freeCourses: [
      { name: "Engineering Ethics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/21-3j-ethics-and-the-profession-practice-engineering-fall-2004/", level: "Intermediate", description: "MIT engineering ethics course" }
    ],
    youtube: [
      { name: "Engineering Ethics Cases", url: "https://www.youtube.com/results?search_query=engineering+ethics+case+study", description: "Engineering ethics case study analyses" }
    ],
    websites: [
      { name: "IEEE Ethics", url: "https://www.ieee.org/about/corporate-governance/ethics.html", description: "IEEE code of ethics and resources" },
      { name: "NSPE Code", url: "https://www.nspe.org/resources/ethics/code-ethics", description: "Professional engineers code of ethics" }
    ]
  }
};

// Helper function
export function getEESubjectResources(subjectId) {
  return EE_SUBJECT_RESOURCES[subjectId] || null;
}
