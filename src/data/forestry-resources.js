// ═══════════════════════════════════════════════════════════════════════════════
// Forestry — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const FORESTRY_SUBJECT_RESOURCES = {
  "general-biology-forest": {
    books: [{ title: "Campbell Biology", author: "Urry", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology", free: true }],
    youtube: [{ channel: "Crash Course Biology", video: "Biology", url: "https://www.youtube.com/@CrashCourse", description: "Biology videos" }],
    websites: [{ name: "Khan Academy", url: "https://www.khanacademy.org/science/biology", description: "Free biology courses" }]
  },
  "botany-forest": {
    books: [{ title: "Plant Biology", author: "Taiz", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Biology", platform: "MIT", url: "https://ocw.mit.edu/courses/biology/", free: true }],
    youtube: [{ channel: "Crash Course Biology", video: "Botany", url: "https://www.youtube.com/@CrashCourse", description: "Botany videos" }],
    websites: [{ name: "USDA Plants", url: "https://plants.usda.gov/", description: "Plant database" }]
  },
  "chemistry-forest": {
    books: [{ title: "Chemistry: The Central Science", author: "Brown", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", free: true }],
    youtube: [{ channel: "Professor Dave Explains", video: "Chemistry", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Chemistry tutorials" }],
    websites: [{ name: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", description: "Free chemistry courses" }]
  },
  "math-forest": {
    books: [{ title: "Statistics for Foresters", author: "Avery", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Statistics", platform: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", free: true }],
    youtube: [{ channel: "StatQuest", video: "Statistics", url: "https://www.youtube.com/@statquest", description: "Statistics made simple" }],
    websites: [{ name: "R Project", url: "https://www.r-project.org/", description: "Statistical computing" }]
  },
  "introduction-forestry": {
    books: [{ title: "Fundamentals of Forest Ecology", author: "Frelich", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Ecology", platform: "Coursera", url: "https://www.coursera.org/learn/forest-ecology", free: true }],
    youtube: [{ channel: "USDA Forest Service", video: "Forestry", url: "https://www.youtube.com/@usaboralhara", description: "Forestry resources" }],
    websites: [{ name: "FAO Forestry", url: "https://www.fao.org/forests", description: "Global forestry" }]
  },
  "physics-forest": {
    books: [{ title: "Physics for Foresters", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Physics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics", free: true }],
    youtube: [{ channel: "PhET Simulations", video: "Physics", url: "https://www.youtube.com/@PhETSimulations", description: "Physics simulations" }],
    websites: [{ name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Physics simulations" }]
  },
  "ecology-forest": {
    books: [{ title: "Forest Ecology", author: "Frelich", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Ecology", platform: "MIT", url: "https://ocw.mit.edu/courses/biology/", free: true }],
    youtube: [{ channel: "Crash Course Ecology", video: "Ecology", url: "https://www.youtube.com/@CrashCourse", description: "Ecology videos" }],
    websites: [{ name: "USDA Forest Service", url: "https://www.fs.usda.gov/", description: "Forest research" }]
  },
  "dendrology": {
    books: [{ title: "Dendrology", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Dendrology", platform: "Coursera", url: "https://www.coursera.org/learn/dendrology", free: true }],
    youtube: [{ channel: "Tree Identification", video: "Tree ID", url: "https://www.youtube.com/results?search_query=tree+identification", description: "Tree identification" }],
    websites: [{ name: "Leafsnap", url: "https://leafsnap.com/", description: "Tree identification app" }]
  },
  "soil-science": {
    books: [{ title: "Soil Science", author: "Brady, Weil", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Soil Science", platform: "Coursera", url: "https://www.coursera.org/learn/soil-science", free: true }],
    youtube: [{ channel: "Soil Science", video: "Soil Basics", url: "https://www.youtube.com/results?search_query=soil+science+tutorial", description: "Soil science" }],
    websites: [{ name: "USDA Soil Survey", url: "https://www.nrcs.usda.gov/", description: "Soil data" }]
  },
  "silviculture": {
    books: [{ title: "Silviculture: Concepts and Applications", author: "Nyland", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Silviculture", platform: "Coursera", url: "https://www.coursera.org/learn/silviculture", free: true }],
    youtube: [{ channel: "Silviculture", video: "Silvicultural Methods", url: "https://www.youtube.com/results?search_query=silviculture+tutorial", description: "Silviculture" }],
    websites: [{ name: "IUFRO", url: "https://www.iufro.org/", description: "Forestry research" }]
  },
  "forest-inventory": {
    books: [{ title: "Forest Inventory", author: "Avery, Burkhart", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Inventory", platform: "USDA", url: "https://www.fs.usda.gov/research/treesearch", free: true }],
    youtube: [{ channel: "Forest Inventory", video: "Tree Measurement", url: "https://www.youtube.com/results?search_query=forest+inventory+tutorial", description: "Inventory methods" }],
    websites: [{ name: "USDA Forest Service", url: "https://www.fs.usda.gov/research/treesearch", description: "Forest inventory" }]
  },
  "forest-protection": {
    books: [{ title: "Forest Protection", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Protection", platform: "Coursera", url: "https://www.coursera.org/learn/forest-protection", free: true }],
    youtube: [{ channel: "Forest Protection", video: "Forest Pests", url: "https://www.youtube.com/results?search_query=forest+pest+management", description: "Forest protection" }],
    websites: [{ name: "EUFORGEN", url: "https://www.efor.gen/res/EUFORGEN.php", description: "Forest genetic resources" }]
  },
  "forest-management": {
    books: [{ title: "Forest Management and Planning", author: "Bettinger", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Management", platform: "Coursera", url: "https://www.coursera.org/learn/forest-management", free: true }],
    youtube: [{ channel: "Forest Management", video: "Planning", url: "https://www.youtube.com/results?search_query=forest+management+planning", description: "Forest management" }],
    websites: [{ name: "FSC", url: "https://fsc.org/", description: "Forest certification" }]
  },
  "forest-products": {
    books: [{ title: "Wood Science and Technology", author: "Grosveld", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Wood Science", platform: "Coursera", url: "https://www.coursera.org/learn/wood-science", free: true }],
    youtube: [{ channel: "Wood Science", video: "Wood Properties", url: "https://www.youtube.com/results?search_query=wood+science+tutorial", description: "Wood science" }],
    websites: [{ name: "Wood Database", url: "https://www.wood-database.com/", description: "Wood properties" }]
  },
  "forest-economics": {
    books: [{ title: "Forest Economics", author: "Kuuluvainen", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Economics", platform: "Coursera", url: "https://www.coursera.org/learn/forest-economics", free: true }],
    youtube: [{ channel: "Forest Economics", video: "Valuation", url: "https://www.youtube.com/results?search_query=forest+economics+tutorial", description: "Forest economics" }],
    websites: [{ name: "USDA Forest Service", url: "https://www.fs.usda.gov/research/treesearch", description: "Forest research" }]
  },
  "gis-forestry": {
    books: [{ title: "GIS for Foresters", author: "Shakesby", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "GIS", platform: "Coursera", url: "https://www.coursera.org/specializations/gis", free: true }],
    youtube: [{ channel: "QGIS", video: "GIS Tutorial", url: "https://www.youtube.com/@qgis", description: "GIS software" }],
    websites: [{ name: "QGIS", url: "https://qgis.org/", description: "Free GIS software" }]
  },
  "forest-policy": {
    books: [{ title: "Forest Policy", author: "Humphreys", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Policy", platform: "FAO", url: "https://www.fao.org/forests-policy", free: true }],
    youtube: [{ channel: "FAO", video: "Forest Policy", url: "https://www.youtube.com/@FAO", description: "Forestry policy" }],
    websites: [{ name: "FAO Forestry Policy", url: "https://www.fao.org/forests-policy", description: "Global forestry policy" }]
  },
  "advanced-silviculture": {
    books: [{ title: "Restoration Ecology", author: "Hobbs", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Forest Restoration", platform: "Coursera", url: "https://www.coursera.org/learn/forest-restoration", free: true }],
    youtube: [{ channel: "IUFRO", video: "Advanced Silviculture", url: "https://www.youtube.com/@IUFRO", description: "Forestry research" }],
    websites: [{ name: "IUFRO", url: "https://www.iufro.org/", description: "Forestry research" }]
  },
  "environmental-forestry": {
    books: [{ title: "Environmental Forestry", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Climate and Forests", platform: "Coursera", url: "https://www.coursera.org/learn/climate-forests", free: true }],
    youtube: [{ channel: "IPCC", video: "Climate Change", url: "https://www.youtube.com/@IPCC", description: "Climate science" }],
    websites: [{ name: "IPCC", url: "https://www.ipcc.ch/", description: "Climate change" }]
  },
  "elective-forest-1": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Forestry", platform: "Coursera", url: "https://www.coursera.org/browse/life-sciences/forestry", free: true }],
    youtube: [{ channel: "USDA Forest Service", video: "Forestry", url: "https://www.youtube.com/@usaboralhara", description: "Forestry videos" }],
    websites: [{ name: "EFI", url: "https://www.efi.int/", description: "European Forest Institute" }]
  },
  "elective-forest-2": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Forestry", platform: "Coursera", url: "https://www.coursera.org/browse/life-sciences/forestry", free: true }],
    youtube: [{ channel: "IUFRO", video: "Forestry Research", url: "https://www.youtube.com/@IUFRO", description: "Forestry research" }],
    websites: [{ name: "IUFRO", url: "https://www.iufro.org/", description: "Forestry research" }]
  },
  "field-practice": {
    books: [{ title: "Professional Forestry Practice", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Field Practice", platform: "EFI", url: "https://www.efi.int/", free: true }],
    youtube: [{ channel: "Forestry Practice", video: "Field Work", url: "https://www.youtube.com/results?search_query=forestry+field+practice", description: "Field practice" }],
    websites: [{ name: "EFI", url: "https://www.efi.int/", description: "European Forest Institute" }]
  },
  "thesis-forestry": {
    books: [{ title: "Research Methods in Forestry", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Thesis Writing", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Writing tutorials" }],
    websites: [{ name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic search" }]
  }
};
