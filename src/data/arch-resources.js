// ═══════════════════════════════════════════════════════════════════════════════
// Architecture & Civil Engineering — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const ARCH_SUBJECT_RESOURCES = {
  "math-arch-1": {
    books: [
      { title: "Calculus: Early Transcendentals", author: "Stewart", edition: "9th", isbn: "978-1337613927", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Engineering Mathematics", author: "Stroud", edition: "7th", isbn: "978-1357002619", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Calculus", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", free: true }
    ],
    youtube: [
      { channel: "3Blue1Brown", video: "Essence of Calculus", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", description: "Visual calculus intuition" }
    ],
    websites: [
      { name: "Khan Academy", url: "https://www.khanacademy.org/math", description: "Free math courses" },
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Mathematical computation" }
    ]
  },
  "physics-arch": {
    books: [
      { title: "Physics for Scientists and Engineers", author: "Serway, Jewett", edition: "10th", isbn: "978-1337553292", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Physics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", free: true }
    ],
    youtube: [
      { channel: "The Organic Chemistry Tutor", video: "Physics Full Course", url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BVoTlaXWFcFZ7fU3RvmFMMG", description: "Comprehensive physics" }
    ],
    websites: [
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations" }
    ]
  },
  "arch-drawing": {
    books: [
      { title: "Architecture: Form, Space, and Order", author: "Ching", edition: "4th", isbn: "978-1118745083", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "AutoCAD Student", platform: "Autodesk", url: "https://www.autodesk.com/education/students", free: true },
      { name: "Onshape for Education", platform: "Onshape", url: "https://www.onshape.com/en/education/", free: true }
    ],
    youtube: [
      { channel: "CAD CAM Tutorial", video: "AutoCAD Tutorial", url: "https://www.youtube.com/@CADCAMTUTORIAL", description: "AutoCAD tutorials" }
    ],
    websites: [
      { name: "GrabCAD", url: "https://grabcad.com/", description: "CAD models library" }
    ]
  },
  "intro-architecture": {
    books: [
      { title: "A Global History of Architecture", author: "Ching, Jarzombek, Prakash", edition: "3rd", isbn: "978-1118983041", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Architecture", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/4-105-geometric-disciplines-tactics-and-strategies-fall-2012/", free: true }
    ],
    youtube: [
      { channel: "The B1M", video: "Construction and Architecture", url: "https://www.youtube.com/@TheB1M", description: "Construction industry insights" }
    ],
    websites: [
      { name: "ArchDaily", url: "https://www.archdaily.com/", description: "Architecture news and projects" },
      { name: "Dezeen", url: "https://www.dezeen.com/", description: "Architecture and design magazine" }
    ]
  },
  "general-chemistry-arch": {
    books: [
      { title: "Chemistry: The Central Science", author: "Brown, LeMay", edition: "14th", isbn: "978-0134414232", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Khan Academy Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", free: true }
    ],
    youtube: [
      { channel: "Professor Dave Explains", video: "Chemistry Tutorials", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear chemistry explanations" }
    ],
    websites: [
      { name: "Corrosion Doctors", url: "https://www.corrosiondoctors.org/", description: "Corrosion science resources" }
    ]
  },
  "math-arch-2": {
    books: [
      { title: "Advanced Engineering Mathematics", author: "Kreyszig", edition: "11th", isbn: "978-1119455929", sciHubUrl: `${SCIHUB}/10.1002/9781119455929` }
    ],
    courses: [
      { name: "MIT OCW Differential Equations", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/", free: true }
    ],
    youtube: [
      { channel: "3Blue1Brown", video: "Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", description: "Visual linear algebra" }
    ],
    websites: [
      { name: "Paul's Online Math Notes", url: "https://tutorial.math.lamar.edu/", description: "Math notes and examples" }
    ]
  },
  "design-studio-1": {
    books: [
      { title: "Analysing Architecture", author: "Unwin", edition: "4th", isbn: "978-0415496230", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Design Studio", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/architecture/", free: true }
    ],
    youtube: [
      { channel: "The B1M", video: "Architecture Design", url: "https://www.youtube.com/@TheB1M", description: "Architecture and construction" }
    ],
    websites: [
      { name: "ArchDaily", url: "https://www.archdaily.com/", description: "Architecture projects worldwide" }
    ]
  },
  "statics-arch": {
    books: [
      { title: "Engineering Mechanics: Statics", author: "Hibbeler", edition: "14th", isbn: "978-0133918922", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Structural Analysis", author: "Hibbeler", edition: "10th", isbn: "978-0134610672", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Statics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Statics Fundamentals", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual statics explanations" }
    ],
    websites: [
      { name: "Engineering ToolBox", url: "https://www.engineeringtoolbox.com/", description: "Engineering calculators" }
    ]
  },
  "mechanics-materials-1": {
    books: [
      { title: "Mechanics of Materials", author: "Hibbeler", edition: "10th", isbn: "978-0134610993", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Mechanics of Materials", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/2-001-mechanics-and-materials-i-fall-2006/", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Mechanics of Materials", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Visual stress and strength" }
    ],
    websites: [
      { name: "Structural Guide", url: "https://structguide.com/", description: "Structural engineering reference" }
    ]
  },
  "surveying": {
    books: [
      { title: "Surveying: Principles and Applications", author: "Kavanagh", edition: "9th", isbn: "978-0132564571", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Surveying Course", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108108/", free: true }
    ],
    youtube: [
      { channel: "Surveying Online", video: "Total Station Tutorial", url: "https://www.youtube.com/results?search_query=total+station+tutorial", description: "Surveying equipment tutorials" }
    ],
    websites: [
      { name: "QGIS", url: "https://qgis.org/", description: "Free GIS software" }
    ]
  },
  "construction-materials": {
    books: [
      { title: "Materials for Civil and Construction Engineers", author: "Mamlouk", edition: "4th", isbn: "978-0134592879", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Materials", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/3-091-introduction-to-solid-state-chemistry-fall-2018/", free: true }
    ],
    youtube: [
      { channel: "The Efficient Engineer", video: "Materials Science", url: "https://www.youtube.com/@TheEfficientEngineer", description: "Materials concepts" }
    ],
    websites: [
      { name: "MatWeb", url: "https://www.matweb.com/", description: "Material property database" }
    ]
  },
  "cad-bim": {
    books: [
      { title: "BIM Handbook", author: "Eastman", edition: "3rd", isbn: "978-1119283072", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Autodesk Education", platform: "Autodesk", url: "https://www.autodesk.com/education/students", free: true }
    ],
    youtube: [
      { channel: "Balkan Architect", video: "Revit Tutorials", url: "https://www.youtube.com/@BalkanArchitect", description: "Revit BIM tutorials" }
    ],
    websites: [
      { name: "BIM Forum", url: "https://bimforum.org/", description: "BIM industry resources" }
    ]
  },
  "design-studio-2": {
    books: [
      { title: "Sustainable Design: A Critical Guide", author: "DeKay, Brown", edition: "1st", isbn: "978-1597230148", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Coursera Sustainable Design", platform: "Coursera", url: "https://www.coursera.org/learn/sustainable-building-design", free: true }
    ],
    youtube: [
      { channel: "The B1M", video: "Sustainable Construction", url: "https://www.youtube.com/@TheB1M", description: "Green building" }
    ],
    websites: [
      { name: "ArchDaily", url: "https://www.archdaily.com/", description: "Residential design inspiration" }
    ]
  },
  "surveying-practice": {
    books: [
      { title: "Elementary Surveying", author: "Ghildani, Wolf", edition: "15th", isbn: "978-0134309156", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "QGIS Tutorials", platform: "QGIS", url: "https://docs.qgis.org/", free: true }
    ],
    youtube: [
      { channel: "GIS Lounge", video: "QGIS Tutorials", url: "https://www.youtube.com/results?search_query=qgis+tutorial", description: "GIS software tutorials" }
    ],
    websites: [
      { name: "QGIS", url: "https://qgis.org/", description: "Free open-source GIS" }
    ]
  },
  "structural-analysis": {
    books: [
      { title: "Structural Analysis", author: "Hibbeler", edition: "10th", isbn: "978-0134610672", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Matrix Analysis of Structures", author: "Kassimali", edition: "2nd", isbn: "978-1111440697", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "SAP2000 Student", platform: "CSI", url: "https://www.csiamerica.com/products/sap2000", free: true }
    ],
    youtube: [
      { channel: "LearnCivilEngineering", video: "Structural Analysis", url: "https://www.youtube.com/@LearnCivilEngineering", description: "Structural analysis tutorials" }
    ],
    websites: [
      { name: "CSI", url: "https://www.csiamerica.com/", description: "Structural analysis software" }
    ]
  },
  "reinforced-concrete": {
    books: [
      { title: "Design of Concrete Structures", author: "Nilson, Darwin, Dolan", edition: "15th", isbn: "978-0073397948", sciHubUrl: `${SCIHUB}/10.11125/022003` },
      { title: "Reinforced Concrete Design", author: "McCormac, Brown", edition: "10th", isbn: "978-1118129845", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "ACI Education", platform: "ACI", url: "https://www.concrete.org/education.aspx", free: true }
    ],
    youtube: [
      { channel: "Structural Learning", video: "RC Design", url: "https://www.youtube.com/@StructuralLearning", description: "Reinforced concrete tutorials" }
    ],
    websites: [
      { name: "ACI 318", url: "https://www.concrete.org/", description: "Concrete design code" }
    ]
  },
  "steel-structures": {
    books: [
      { title: "Design of Steel Structures", author: "McCormac, Csernak", edition: "3rd", isbn: "978-0133758719", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "AISC Education", platform: "AISC", url: "https://www.aisc.org/education/", free: true }
    ],
    youtube: [
      { channel: "AISC", video: "Steel Design Tutorials", url: "https://www.youtube.com/@aiscsteel", description: "Steel construction" }
    ],
    websites: [
      { name: "AISC", url: "https://www.aisc.org/", description: "Steel construction resources" }
    ]
  },
  "geotechnical-engineering": {
    books: [
      { title: "Principles of Geotechnical Engineering", author: "Das", edition: "9th", isbn: "978-1305635180", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Geotech", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/1-361-advanced-geotechnical-engineering-fall-2008/", free: true }
    ],
    youtube: [
      { channel: "LearnCivilEngineering", video: "Soil Mechanics", url: "https://www.youtube.com/@LearnCivilEngineering", description: "Geotechnical tutorials" }
    ],
    websites: [
      { name: "Geo-Slope", url: "https://www.geo-slope.com/", description: "Geotechnical software" }
    ]
  },
  "environmental-engineering": {
    books: [
      { title: "Environmental Engineering", author: "Davis, Cornwell", edition: "5th", isbn: "978-0078020513", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Coursera Environmental Engineering", platform: "Coursera", url: "https://www.coursera.org/learn/environmental-engineering", free: true }
    ],
    youtube: [
      { channel: "Professor Dave Explains", video: "Environmental Science", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Environmental concepts" }
    ],
    websites: [
      { name: "EPA", url: "https://www.epa.gov/", description: "Environmental protection" }
    ]
  },
  "timber-structures": {
    books: [
      { title: "Design of Wood Structures", author: "Breyer", edition: "7th", isbn: "978-0073397931", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "WoodWorks Education", platform: "WoodWorks", url: "https://woodworks.org/education/", free: true }
    ],
    youtube: [
      { channel: "Woodworking Masterclass", video: "Timber Construction", url: "https://www.youtube.com/@WoodworkingMasterclass", description: "Timber construction techniques" }
    ],
    websites: [
      { name: "WoodWorks", url: "https://woodworks.org/", description: "Timber design resources" }
    ]
  },
  "design-studio-3": {
    books: [
      { title: "Professional Practice for Architects", author: "Iora", edition: "5th", isbn: "978-1119312475", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Architecture", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/architecture/", free: true }
    ],
    youtube: [
      { channel: "The B1M", video: "Public Buildings", url: "https://www.youtube.com/@TheB1M", description: "Construction insights" }
    ],
    websites: [
      { name: "ArchDaily", url: "https://www.archdaily.com/", description: "Architecture projects" }
    ]
  },
  "structural-dynamics": {
    books: [
      { title: "Structural Dynamics", author: "Chopra", edition: "5th", isbn: "978-0133802122", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Dynamics", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/1-361-advanced-geotechnical-engineering-fall-2008/", free: true }
    ],
    youtube: [
      { channel: "Structural Dynamics", video: "Seismic Design", url: "https://www.youtube.com/results?search_query=structural+dynamics+seismic", description: "Seismic design tutorials" }
    ],
    websites: [
      { name: "PEER", url: "https://peer.berkeley.edu/", description: "Earthquake engineering research" }
    ]
  },
  "foundation-design": {
    books: [
      { title: "Foundation Design", author: "Coduto", edition: "3rd", isbn: "978-0133411867", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Coursera Foundation Engineering", platform: "Coursera", url: "https://www.coursera.org/learn/foundation-engineering", free: true }
    ],
    youtube: [
      { channel: "LearnCivilEngineering", video: "Foundation Design", url: "https://www.youtube.com/@LearnCivilEngineering", description: "Foundation tutorials" }
    ],
    websites: [
      { name: "Deep Foundations Institute", url: "https://dfi.org/", description: "Deep foundation resources" }
    ]
  },
  "building-services": {
    books: [
      { title: "Mechanical and Electrical Equipment for Buildings", author: "Stein, Reynolds", edition: "12th", isbn: "978-1118630204", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "ASHRAE Learning", platform: "ASHRAE", url: "https://www.ashrae.org/technical-resources/education", free: true }
    ],
    youtube: [
      { channel: "Engineering Mindset", video: "HVAC Systems", url: "https://www.youtube.com/@EngineeringMindset", description: "HVAC fundamentals" }
    ],
    websites: [
      { name: "ASHRAE", url: "https://www.ashrae.org/", description: "HVAC standards" }
    ]
  },
  "sustainable-design": {
    books: [
      { title: "Sustainable Design: A Critical Guide", author: "DeKay, Brown", edition: "1st", isbn: "978-1597230148", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Coursera Green Buildings", platform: "Coursera", url: "https://www.coursera.org/learn/green-building-design", free: true }
    ],
    youtube: [
      { channel: "The B1M", video: "Sustainable Construction", url: "https://www.youtube.com/@TheB1M", description: "Green building practices" }
    ],
    websites: [
      { name: "USGBC", url: "https://www.usgbc.org/", description: "LEED and green building" }
    ]
  },
  "project-management-arch": {
    books: [
      { title: "Construction Project Management", author: "Fisk", edition: "6th", isbn: "978-0132875967", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Coursera Construction Management", platform: "Coursera", url: "https://www.coursera.org/learn/construction-management", free: true }
    ],
    youtube: [
      { channel: "Procore", video: "Construction Management", url: "https://www.youtube.com/@ProcoreTech", description: "Construction industry resources" }
    ],
    websites: [
      { name: "CMAA", url: "https://www.cmaanet.org/", description: "Construction management" }
    ]
  },
  "ethics-arch": {
    books: [
      { title: "Engineering Ethics", author: "Martin, Schinzinger", edition: "5th", isbn: "978-0078028267", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "NSPE Ethics", platform: "NSPE", url: "https://www.nspe.org/resources/ethics", free: true }
    ],
    youtube: [
      { channel: "Practical Engineering", video: "Engineering Ethics", url: "https://www.youtube.com/@PracticalEngineeringChannel", description: "Engineering case studies" }
    ],
    websites: [
      { name: "ICC", url: "https://www.iccsafe.org/", description: "Building codes" }
    ]
  },
  "design-studio-4": {
    books: [
      { title: "The Architect's Guide to Presentations", author: "Serraino", edition: "1st", isbn: "978-1597230131", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "MIT OCW Architecture", platform: "MIT OpenCourseWare", url: "https://ocw.mit.edu/courses/architecture/", free: true }
    ],
    youtube: [
      { channel: "The B1M", video: "Architecture Presentations", url: "https://www.youtube.com/@TheB1M", description: "Architecture insights" }
    ],
    websites: [
      { name: "ArchDaily", url: "https://www.archdaily.com/", description: "Architecture projects" }
    ]
  },
  "thesis-project-arch": {
    books: [
      { title: "How to Write a Better Thesis", author: "Evans, Gruba, Zobel", edition: "3rd", isbn: "978-0522870015", sciHubUrl: `${SCIHUB}/10.11125/022003` }
    ],
    courses: [
      { name: "Overleaf Tutorials", platform: "Overleaf", url: "https://www.overleaf.com/learn", free: true }
    ],
    youtube: [
      { channel: "Overleaf", video: "LaTeX Tutorial", url: "https://www.youtube.com/@Overleaf", description: "LaTeX thesis writing" }
    ],
    websites: [
      { name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic literature search" },
      { name: "Overleaf", url: "https://www.overleaf.com/", description: "Online LaTeX editor" }
    ]
  }
};
