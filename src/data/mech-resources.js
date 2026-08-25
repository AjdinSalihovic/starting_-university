// ═══════════════════════════════════════════════════════════════════════════════
// Mechanical Engineering — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const MECH_SUBJECT_RESOURCES = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "math-mech-1": {
    books: [
      { title: "Calculus: Early Transcendentals", author: "Stewart", edition: "9th", isbn: "978-1337613927", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Advanced Engineering Mathematics", author: "Kreyszig", edition: "11th", isbn: "978-1119455929", sciHubUrl: `${SCIHUB}/10.1002/9781119455929` },
      { title: "Thomas' Calculus", author: "Hass, Weir", edition: "14th", isbn: "978-0134438986", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Single Variable Calculus", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", free: true },
      { name: "Khan Academy Calculus", platform: "Khan Academy", url: "https://www.khanacademy.org/math/calculus-1", free: true }
    ],
    youtube: [
      { channel: "3Blue1Brown", video: "Essence of Calculus", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", description: "Visual intuition for calculus" },
      { channel: "Professor Leonard", video: "Calculus 1 Complete Course", url: "https://www.youtube.com/playlist?list=PLF797E961509B4255", description: "Full university calculus lectures" }
    ],
    websites: [
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Mathematical computation engine" },
      { name: "Desmos", url: "https://www.desmos.com/calculator", description: "Free graphing calculator" }
    ]
  },
  "physics-mech": {
    books: [
      { title: "Physics for Scientists and Engineers", author: "Serway, Jewett", edition: "10th", isbn: "978-1337553292", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "University Physics", author: "Young, Freedman", edition: "15th", isbn: "978-0135159552", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Fundamentals of Physics", author: "Halliday, Resnick, Walker", edition: "10th", isbn: "978-1118230718", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Physics I", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", free: true },
      { name: "Khan Academy Physics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics", free: true }
    ],
    youtube: [
      { channel: "The Organic Chemistry Tutor", video: "Physics Full Course", url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BVoTlaXWFcFZ7fU3RvmFMMG", description: "Comprehensive physics problem solving" },
      { channel: "Professor Dave Explains", video: "Physics Tutorials", url: "https://www.youtube.com/playlist?list=PLybg94GvQI9Fn1s0Y-e-sEjKIHknLfuoG", description: "Clear physics explanations" }
    ],
    websites: [
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations" },
      { name: "HyperPhysics", url: "http://hyperphysics.phy-astr.gsu.edu/", description: "Physics concept maps and explanations" }
    ]
  },
  "eng-drawing": {
    books: [
      { title: "Engineering Drawing", author: "N.D. Bhatt", edition: "56th", isbn: "978-8121925969", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Technical Drawing with Engineering Graphics", author: "Giesecke", edition: "15th", isbn: "978-0134300597", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "AutoCAD Student Access", platform: "Autodesk", url: "https://www.autodesk.com/education/students", free: true },
      { name: "Onshape for Education", platform: "Onshape", url: "https://www.onshape.com/en/education/", free: true }
    ],
    youtube: [
      { channel: "CAD CAM Tutorial", video: "AutoCAD Complete Tutorial", url: "https://www.youtube.com/@CADCAMTUTORIAL", description: "AutoCAD tutorials and tips" },
      { channel: "SolidWorks Tutorials", video: "SolidWorks for Beginners", url: "https://www.youtube.com/@SolidWorksTutorials", description: "SolidWorks 3D modeling tutorials" }
    ],
    websites: [
      { name: "GrabCAD", url: "https://grabcad.com/", description: "CAD models and engineering community" },
      { name: "TraceParts", url: "https://www.traceparts.com/", description: "Free CAD models library" }
    ]
  },
  "programming-mech": {
    books: [
      { title: "MATLAB: A Practical Introduction", author: "Palm", edition: "4th", isbn: "978-1305251809", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Numerical Methods for Engineers", author: "Chapra, Canale", edition: "7th", isbn: "978-0073397962", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MATLAB Onramp", platform: "MathWorks", url: "https://matlabacademy.mathworks.com/", free: true },
      { name: "Python for Everybody", platform: "Coursera", url: "https://www.coursera.org/specializations/python", free: true }
    ],
    youtube: [
      { channel: "MATLAB", video: "MATLAB Tutorial for Beginners", url: "https://www.youtube.com/@MATLAB", description: "Official MATLAB tutorials" },
      { channel: "Corey Schafer", video: "Python Tutorial for Beginners", url: "https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7", description: "Python programming tutorials" }
    ],
    websites: [
      { name: "NumPy Documentation", url: "https://numpy.org/doc/stable/", description: "NumPy official documentation" },
      { name: "MATLAB Documentation", url: "https://www.mathworks.com/help/matlab/", description: "MATLAB official documentation" }
    ]
  },
  "general-chem-mech": {
    books: [
      { title: "Chemistry: The Central Science", author: "Brown, LeMay", edition: "14th", isbn: "978-0134414232", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Materials Science and Engineering", author: "Callister", edition: "10th", isbn: "978-1119405498", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Khan Academy Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", free: true },
      { name: "MIT OCW Chemistry", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/", free: true }
    ],
    youtube: [
      { channel: "Professor Dave Explains", video: "General Chemistry Tutorials", url: "https://www.youtube.com/playlist?list=PLybg94GvQI9kGZrUiS8e1c4e2r4r6r6r", description: "Clear chemistry explanations" },
      { channel: "The Organic Chemistry Tutor", video: "Chemistry Tutorials", url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BVoTlaXWFcFZ7fU3RvmFMMG", description: "Comprehensive chemistry problem solving" }
    ],
    websites: [
      { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Chemical compound database" },
      { name: "Corrosion Doctors", url: "https://www.corrosiondoctors.org/", description: "Corrosion science resources" }
    ]
  },
  "math-mech-2": {
    books: [
      { title: "Advanced Engineering Mathematics", author: "Kreyszig", edition: "11th", isbn: "978-1119455929", sciHubUrl: `${SCIHUB}/10.1002/9781119455929` },
      { title: "Differential Equations", author: "Boyce, DiPrima", edition: "11th", isbn: "978-1119320630", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Differential Equations", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/", free: true },
      { name: "MIT OCW Linear Algebra", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/", free: true }
    ],
    youtube: [
      { channel: "3Blue1Brown", video: "Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", description: "Visual intuition for linear algebra" },
      { channel: "Professor Leonard", video: "Differential Equations Full Course", url: "https://www.youtube.com/playlist?list=PLF797E961509B4255", description: "Complete ODE course" }
    ],
    websites: [
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Mathematical computation engine" },
      { name: "Paul's Online Math Notes", url: "https://tutorial.math.lamar.edu/", description: "Differential equations notes and examples" }
    ]
  },
  "materials-science": {
    books: [
      { title: "Materials Science and Engineering", author: "Callister", edition: "10th", isbn: "978-1119405498", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Engineering Materials 1", author: "Ashby, Jones", edition: "5th", isbn: "978-0080966663", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Materials Science", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/", free: true },
      { name: "Coursera Materials Science", platform: "Coursera", url: "https://www.coursera.org/learn/materials-science", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Materials Science Tutorials", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual materials science explanations" },
      { channel: "NPTEL", video: "Materials Science Course", url: "https://www.youtube.com/@naboratory", description: "University-level materials science" }
    ],
    websites: [
      { name: "MatWeb", url: "https://www.matweb.com/", description: "Material property database" },
      { name: "ASM International", url: "https://www.asminternational.org/", description: "Materials engineering society" }
    ]
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "statics": {
    books: [
      { title: "Engineering Mechanics: Statics", author: "Hibbeler", edition: "14th", isbn: "978-0133918922", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Vector Mechanics for Engineers: Statics", author: "Beer, Johnston", edition: "12th", isbn: "978-0073398242", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Statics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", free: true },
      { name: "Khan Academy Statics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics/torque-and-moment", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Statics Fundamentals", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual statics explanations" },
      { channel: "Engineering Mindset", video: "Engineering Mechanics", url: "https://www.youtube.com/@EngineeringMindset", description: "Practical engineering concepts" }
    ],
    websites: [
      { name: "Engineering Statics", url: "https://www.engineeringstatics.com/", description: "Statics problem solutions and tutorials" },
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Vector and force calculations" }
    ]
  },
  "dynamics": {
    books: [
      { title: "Engineering Mechanics: Dynamics", author: "Hibbeler", edition: "14th", isbn: "978-0133915426", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Vector Mechanics for Engineers: Dynamics", author: "Beer, Johnston", edition: "12th", isbn: "978-0073398150", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Dynamics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-003-science-and-engineering-of-fluids-spring-2005/", free: true },
      { name: "Coursera Engineering Dynamics", platform: "Coursera", url: "https://www.coursera.org/learn/engineering-dynamics", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Dynamics Explained", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual dynamics explanations" },
      { channel: "Professor Dave Explains", video: "Mechanics Tutorials", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear mechanics explanations" }
    ],
    websites: [
      { name: "Engineering Dynamics", url: "https://www.engineeringdynamics.com/", description: "Dynamics problem solutions" },
      { name: "HyperPhysics", url: "http://hyperphysics.phy-astr.gsu.edu/", description: "Physics concept maps" }
    ]
  },
  "thermodynamics-1": {
    books: [
      { title: "Thermodynamics: An Engineering Approach", author: "Cengel, Boles", edition: "9th", isbn: "978-1260084719", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Engineering Thermodynamics", author: "Moran, Shapiro", edition: "8th", isbn: "978-1118412930", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Khan Academy Thermodynamics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics/thermodynamics", free: true },
      { name: "MIT OCW Thermodynamics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-005-thermal-fluids-engineering-i-fall-2004/", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Thermodynamics Explained", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual thermodynamics explanations" },
      { channel: "LearnThermo", video: "Thermodynamics Tutorials", url: "https://www.youtube.com/@LearnThermo", description: "Step-by-step thermo solutions" }
    ],
    websites: [
      { name: "LearnThermo.com", url: "https://www.learnthermo.com/", description: "Interactive thermodynamics tutorials" },
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/", description: "Thermodynamic property calculators" }
    ]
  },
  "linear-algebra-mech": {
    books: [
      { title: "Numerical Methods for Engineers", author: "Chapra, Canale", edition: "7th", isbn: "978-0073397962", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Linear Algebra and Its Applications", author: "Strang", edition: "5th", isbn: "978-0357122358", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Linear Algebra", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/", free: true },
      { name: "Numerical Methods for Engineers", platform: "Coursera", url: "https://www.coursera.org/learn/numerical-methods-engineers", free: true }
    ],
    youtube: [
      { channel: "3Blue1Brown", video: "Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", description: "Visual linear algebra intuition" },
      { channel: "MATLAB", video: "MATLAB for Engineering", url: "https://www.youtube.com/@MATLAB", description: "MATLAB engineering tutorials" }
    ],
    websites: [
      { name: "MATLAB Onramp", url: "https://matlabacademy.mathworks.com/", description: "Free interactive MATLAB course" },
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Matrix and eigenvalue computations" }
    ]
  },
  "fluid-mechanics": {
    books: [
      { title: "Fluid Mechanics", author: "White", edition: "8th", isbn: "978-1138033047", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Fundamentals of Fluid Mechanics", author: "Munson, Young, Okiishi", edition: "8th", isbn: "978-1118116135", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Fluid Mechanics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-003-science-and-engineering-of-fluids-spring-2005/", free: true },
      { name: "Khan Academy Fluids", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics/fluids", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Fluid Mechanics Explained", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual fluid mechanics explanations" },
      { channel: "Engineering Mindset", video: "Hydraulics and Pneumatics", url: "https://www.youtube.com/@EngineeringMindset", description: "Practical fluid systems" }
    ],
    websites: [
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/fluid-mechanics-d_362.html", description: "Fluid mechanics calculators" },
      { name: "eFluids", url: "https://www.efluids.com/", description: "Interactive fluid mechanics resources" }
    ]
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "strength-materials": {
    books: [
      { title: "Mechanics of Materials", author: "Hibbeler", edition: "10th", isbn: "978-0134610993", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Strength of Materials", author: "Timoshenko", edition: "4th", isbn: "978-8126519323", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Mechanics of Materials", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", free: true },
      { name: "Coursera Mechanics of Materials", platform: "Coursera", url: "https://www.coursera.org/learn/mechanics-of-materials", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Mechanics of Materials", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual stress and strength explanations" },
      { channel: "LearnCivilEngineering", video: "Structural Analysis Tutorials", url: "https://www.youtube.com/@LearnCivilEngineering", description: "Structural engineering concepts" }
    ],
    websites: [
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/stress-strain-d_1231.html", description: "Stress-strain calculators" },
      { name: "Structural Guide", url: "https://structguide.com/", description: "Structural engineering reference" }
    ]
  },
  "thermodynamics-2": {
    books: [
      { title: "Thermodynamics: An Engineering Approach", author: "Cengel, Boles", edition: "9th", isbn: "978-1260084719", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Engineering Thermodynamics", author: "Moran, Shapiro", edition: "8th", isbn: "978-1118412930", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Thermodynamics II", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-005-thermal-fluids-engineering-i-fall-2004/", free: true },
      { name: "LearnThermo.com", platform: "LearnThermo", url: "https://www.learnthermo.com/", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Power Cycles Explained", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual cycle analysis" },
      { channel: "LearnThermo", video: "Refrigeration Cycles", url: "https://www.youtube.com/@LearnThermo", description: "Refrigeration cycle tutorials" }
    ],
    websites: [
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/thermodynamics-d_803.html", description: "Thermodynamic calculators" },
      { name: "ASHRAE", url: "https://www.ashrae.org/", description: "HVAC and psychrometrics standards" }
    ]
  },
  "heat-transfer": {
    books: [
      { title: "Heat and Mass Transfer", author: "Cengel", edition: "5th", isbn: "978-1259666094", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Fundamentals of Heat and Mass Transfer", author: "Incropera, DeWitt", edition: "7th", isbn: "978-0470501993", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Heat Transfer", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-005-thermal-fluids-engineering-i-fall-2004/", free: true },
      { name: "Coursera Heat Transfer", platform: "Coursera", url: "https://www.coursera.org/learn/heat-transfer", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Heat Transfer Explained", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual heat transfer concepts" },
      { channel: "Engineering Mindset", video: "Heat Transfer Basics", url: "https://www.youtube.com/@EngineeringMindset", description: "Practical heat transfer applications" }
    ],
    websites: [
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/heat-transfer-d_412.html", description: "Heat transfer calculators" },
      { name: "SimScale", url: "https://www.simscale.com/", description: "Cloud-based thermal simulation" }
    ]
  },
  "machine-design-1": {
    books: [
      { title: "Shigley's Mechanical Engineering Design", author: "Shigley, Budynas", edition: "11th", isbn: "978-1259696596", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Machine Design: An Integrated Approach", author: "Norton", edition: "6th", isbn: "978-1506348148", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Machine Design", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", free: true },
      { name: "Coursera Machine Design", platform: "Coursera", url: "https://www.coursera.org/learn/machine-design", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Machine Elements Explained", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual machine design concepts" },
      { channel: "Machine Design", video: "Gear and Bearing Design", url: "https://www.youtube.com/@MachineDesign", description: "Practical machine element design" }
    ],
    websites: [
      { name: "SKF Bearing Calculator", url: "https://www.skf.com/group/support/engineering-tools/skf-bearing-select", description: "Online bearing selection tool" },
      { name: "KISSsoft", url: "https://www.kisssoft.ch/", description: "Gear and machine element design software" }
    ]
  },
  "manufacturing": {
    books: [
      { title: "Manufacturing Engineering and Technology", author: "Kalpakjian, Schmid", edition: "8th", isbn: "978-0134290553", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Fundamentals of Modern Manufacturing", author: "Groover", edition: "7th", isbn: "978-1119685326", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Manufacturing", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-008-design-and-manufacturing-ii-spring-2004/", free: true },
      { name: "Fusion 360 Education", platform: "Autodesk", url: "https://www.autodesk.com/products/fusion-360/", free: true }
    ],
    youtube: [
      { channel: "This Old Tony", video: "Machining Fundamentals", url: "https://www.youtube.com/@ThisOldTony", description: "Entertaining machining tutorials" },
      { channel: "Blondihacks", video: "Machining for Beginners", url: "https://www.youtube.com/@Blondihacks", description: "Practical machining projects" }
    ],
    websites: [
      { name: "Fusion 360 CAM", url: "https://www.autodesk.com/products/fusion-360/", description: "Free CAD/CAM software for students" },
      { name: "Practical Machinist", url: "https://www.practicalmachinist.com/", description: "Machining forums and resources" }
    ]
  },
  "control-systems-mech": {
    books: [
      { title: "Modern Control Engineering", author: "Ogata", edition: "5th", isbn: "978-0136019596", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Control Systems Engineering", author: "Nise", edition: "7th", isbn: "978-1118800638", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MATLAB Control System Toolbox", platform: "MathWorks", url: "https://www.mathworks.com/products/control.html", free: true },
      { name: "Coursera Control Systems", platform: "Coursera", url: "https://www.coursera.org/learn/control-systems", free: true }
    ],
    youtube: [
      { channel: "Brian Douglas", video: "Control Systems Lectures", url: "https://www.youtube.com/@BrianDouglasEE", description: "Excellent control systems video tutorials" },
      { channel: "MATLAB", video: "Control Design with MATLAB", url: "https://www.youtube.com/@MATLAB", description: "MATLAB control design tutorials" }
    ],
    websites: [
      { name: "Control Systems Corp", url: "https://www.controlsystemscorp.com/", description: "Control systems resources" },
      { name: "Simulink", url: "https://www.mathworks.com/products/simulink.html", description: "Block diagram simulation environment" }
    ]
  },
  "vibrations": {
    books: [
      { title: "Mechanical Vibrations", author: "Rao", edition: "6th", isbn: "978-1292175805", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Engineering Vibration", author: "Inman", edition: "4th", isbn: "978-0132871648", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Vibration", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-003-science-and-engineering-of-fluids-spring-2005/", free: true },
      { name: "MATLAB Vibration Analysis", platform: "MathWorks", url: "https://www.mathworks.com/help/vib/", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Mechanical Vibrations", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual vibration concepts" },
      { channel: "Engineers Academy", video: "Vibrations Tutorials", url: "https://www.youtube.com/@EngineersAcademy", description: "Engineering vibration problems" }
    ],
    websites: [
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/vibration-d_1644.html", description: "Vibration calculators and formulas" },
      { name: "PCB Piezotronics", url: "https://www.pcb.com/", description: "Vibration measurement resources" }
    ]
  }
};
