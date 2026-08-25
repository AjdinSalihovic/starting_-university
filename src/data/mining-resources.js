// ═══════════════════════════════════════════════════════════════════════════════
// Mining Engineering — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const MINING_SUBJECT_RESOURCES = {
  "math-mining-1": {
    books: [{ title: "Calculus", author: "Stewart", edition: "9th", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Math", platform: "Khan Academy", url: "https://www.khanacademy.org/math", free: true }],
    youtube: [{ channel: "3Blue1Brown", video: "Essence of Calculus", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr", description: "Visual calculus" }],
    websites: [{ name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Math computation" }]
  },
  "physics-mining": {
    books: [{ title: "Physics for Scientists and Engineers", author: "Serway", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Physics", platform: "MIT", url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", free: true }],
    youtube: [{ channel: "The Organic Chemistry Tutor", video: "Physics", url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BVoTlaXWFcFZ7fU3RvmFMMG", description: "Physics tutorials" }],
    websites: [{ name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Physics simulations" }]
  },
  "geology-1": {
    books: [{ title: "Earth: Physical Geology", author: "Tarbuck", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Geology", platform: "MIT", url: "https://ocw.mit.edu/courses/earth-atmospheric-and-planetary-sciences/", free: true }],
    youtube: [{ channel: "Geology Hub", video: "Mineral Identification", url: "https://www.youtube.com/results?search_query=mineral+identification+tutorial", description: "Geology tutorials" }],
    websites: [{ name: "USGS", url: "https://www.usgs.gov/", description: "Geological surveys" }]
  },
  "general-chem-mining": {
    books: [{ title: "Chemistry: The Central Science", author: "Brown", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", free: true }],
    youtube: [{ channel: "Professor Dave Explains", video: "Chemistry", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Chemistry tutorials" }],
    websites: [{ name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Chemical database" }]
  },
  "math-mining-2": {
    books: [{ title: "Applied Geostatistics", author: "Isaaks", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Statistics", platform: "MIT", url: "https://ocw.mit.edu/courses/statistics/", free: true }],
    youtube: [{ channel: "3Blue1Brown", video: "Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", description: "Linear algebra visual" }],
    websites: [{ name: "R Project", url: "https://www.r-project.org/", description: "Statistical computing" }]
  },
  "technical-drawing-mining": {
    books: [{ title: "Engineering Drawing", author: "Bhatt", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "AutoCAD Student", platform: "Autodesk", url: "https://www.autodesk.com/education/students", free: true }],
    youtube: [{ channel: "CAD CAM Tutorial", video: "AutoCAD", url: "https://www.youtube.com/@CADCAMTUTORIAL", description: "CAD tutorials" }],
    websites: [{ name: "GrabCAD", url: "https://grabcad.com/", description: "CAD models" }]
  },
  "intro-mining": {
    books: [{ title: "SME Mining Engineering Handbook", author: "Darling", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mining Engineering", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "Mining Engineering", video: "Mining Methods", url: "https://www.youtube.com/results?search_query=mining+methods+tutorial", description: "Mining tutorials" }],
    websites: [{ name: "SME", url: "https://www.smenet.org/", description: "Mining engineering" }]
  },
  "rock-mechanics": {
    books: [{ title: "Rock Mechanics for Underground Mining", author: "Herget", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Rock Mechanics", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "Itasca Consulting", video: "Rock Mechanics", url: "https://www.youtube.com/results?search_query=rock+mechanics+tutorial", description: "Rock mechanics" }],
    websites: [{ name: "Itasca", url: "https://www.itascacg.com/", description: "Rock mechanics software" }]
  },
  "geology-2": {
    books: [{ title: "Exploration Geophysics", author: "Telford", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Geophysics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/12-463-surface-processes-and-landscape-evolution-spring-2005/", free: true }],
    youtube: [{ channel: "Geophysics Tutorials", video: "Geophysical Methods", url: "https://www.youtube.com/results?search_query=geophysical+exploration+tutorial", description: "Geophysics tutorials" }],
    websites: [{ name: "USGS Mineral Resources", url: "https://www.usgs.gov/centers/national-minerals-information-center", description: "Mineral data" }]
  },
  "mining-technology": {
    books: [{ title: "Surface Mining", author: "Pfleider", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mining Technology", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "Mining Engineering", video: "Mining Equipment", url: "https://www.youtube.com/results?search_query=mining+equipment+tutorial", description: "Mining equipment" }],
    websites: [{ name: "Mining Technology", url: "https://www.mining-technology.com/", description: "Mining industry news" }]
  },
  "mineral-processing": {
    books: [{ title: "Principles of Mineral Processing", author: "Fuerstenau", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mineral Processing", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "MEI Online", video: "Mineral Processing", url: "https://www.youtube.com/results?search_query=mineral+processing+tutorial", description: "Processing tutorials" }],
    websites: [{ name: "MEI Online", url: "https://www.mei-online.com/", description: "Mineral processing" }]
  },
  "surveying-mining": {
    books: [{ title: "Surveying: Principles and Applications", author: "Kavanagh", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mine Surveying", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "Mine Survey", video: "Total Station", url: "https://www.youtube.com/results?search_query=total+station+mining", description: "Mine surveying" }],
    websites: [{ name: "Mine Surveying", url: "https://www.minesurvey.net/", description: "Mine survey resources" }]
  },
  "mine-ventilation": {
    books: [{ title: "Mine Ventilation", author: "McElroy", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mine Ventilation", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "Ventilation Tutorials", video: "Mine Ventilation", url: "https://www.youtube.com/results?search_query=mine+ventilation+tutorial", description: "Ventilation" }],
    websites: [{ name: "VUMA", url: "https://www.vuma.co.za/", description: "Ventilation software" }]
  },
  "mine-design": {
    books: [{ title: "SME Mining Engineering Handbook", author: "Darling", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mine Planning", platform: "NPTEL", url: "https://nptel.ac.in/courses/105108102/", free: true }],
    youtube: [{ channel: "Mine Planning", video: "Pit Optimization", url: "https://www.youtube.com/results?search_query=open+pit+mine+optimization", description: "Mine planning" }],
    websites: [{ name: "Datamine", url: "https://www.dataminesoftware.com/", description: "Mine planning software" }]
  },
  "resource-estimation": {
    books: [{ title: "Applied Geostatistics", author: "Isaaks", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Geostatistics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/1-952-classical-mechanics-applied-mathematics-fall-2002/", free: true }],
    youtube: [{ channel: "Geostatistics", video: "Kriging Tutorial", url: "https://www.youtube.com/results?search_query=kriging+tutorial", description: "Geostatistics" }],
    websites: [{ name: "Datamine", url: "https://www.dataminesoftware.com/", description: "Geostatistics software" }]
  },
  "mine-safety": {
    books: [{ title: "Mine Health and Safety Management", author: "Mitchell", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mine Safety", platform: "MSHA", url: "https://www.msha.gov/training", free: true }],
    youtube: [{ channel: "MSHA", video: "Mine Safety", url: "https://www.youtube.com/results?search_query=mine+safety+training", description: "Safety training" }],
    websites: [{ name: "MSHA", url: "https://www.msha.gov/", description: "Mine safety resources" }]
  },
  "mine-economics": {
    books: [{ title: "Mining Economics and Strategy", author: "Runge", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mining Finance", platform: "Coursera", url: "https://www.coursera.org/learn/mining-finance", free: true }],
    youtube: [{ channel: "Mining Finance", video: "Mine Economics", url: "https://www.youtube.com/results?search_query=mining+economics+tutorial", description: "Mining economics" }],
    websites: [{ name: "Mining Data Solutions", url: "https://www.miningdatasolutions.com/", description: "Mining financial analysis" }]
  },
  "environmental-mining": {
    books: [{ title: "Environmental Aspects of Mining", author: "Nirode", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Mining Environment", platform: "Coursera", url: "https://www.coursera.org/learn/mining-environment", free: true }],
    youtube: [{ channel: "Mining Environment", video: "Acid Mine Drainage", url: "https://www.youtube.com/results?search_query=acid+mine+drainage+tutorial", description: "Environmental mining" }],
    websites: [{ name: "ICMM", url: "https://www.icmm.com/", description: "Mining sustainability" }]
  },
  "rock-mech-2": {
    books: [{ title: "Rock Slope Engineering", author: "Hoek, Bray", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Advanced Rock Mechanics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/1-361-advanced-geotechnical-engineering-fall-2008/", free: true }],
    youtube: [{ channel: "Itasca", video: "FLAC Modeling", url: "https://www.youtube.com/results?search_query=flac+numerical+modeling", description: "Numerical modeling" }],
    websites: [{ name: "Itasca", url: "https://www.itascacg.com/", description: "Numerical modeling" }]
  }
};
