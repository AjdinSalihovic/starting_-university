// ═══════════════════════════════════════════════════════════════════════════════
// Economics — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const ECONOMICS_SUBJECT_RESOURCES = {
  "micro-econ-1": {
    books: [{ title: "Principles of Economics", author: "Mankiw", edition: "9th", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Economics", platform: "Khan Academy", url: "https://www.khanacademy.org/economics-finance-domain", free: true }],
    youtube: [{ channel: "Marginal Revolution University", video: "Microeconomics", url: "https://www.youtube.com/@MarginalRevolution", description: "Economics videos" }],
    websites: [
      { name: "Investopedia", url: "https://www.investopedia.com/", description: "Financial education" },
      { name: "EconLowdown", url: "https://econlowdown.instructure.com/courses/21", description: "Free economics courses from the St. Louis Fed." },
      { name: "Quantic MBA", url: "https://app.quantic.edu/dashboard", description: "Free interactive MBA-style business courses." },
      { name: "Battery MBA", url: "https://www.battery.mba/enroll", description: "Free online MBA-style business course." },
      { name: "FRED Data", url: "https://fred.stlouisfed.org/", description: "Federal Reserve Economic Data — thousands of economic time series." }
    ]
  },
  "macro-econ-1": {
    books: [{ title: "Macroeconomics", author: "Blanchard", edition: "8th", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Macro", platform: "Khan Academy", url: "https://www.khanacademy.org/economics-finance-domain/macroeconomics", free: true }],
    youtube: [{ channel: "MRU", video: "Macroeconomics", url: "https://www.youtube.com/@MarginalRevolution", description: "Macro videos" }],
    websites: [
      { name: "IMF Data", url: "https://data.imf.org/", description: "Global economic data" },
      { name: "World Bank Data", url: "https://data.worldbank.org/", description: "Global development data and indicators." },
      { name: "Trading Economics", url: "https://tradingeconomics.com/", description: "Economic indicators for 200+ countries." }
    ]
  },
  "business-math": {
    books: [{ title: "Mathematics for Economics", author: "Chiang", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Math", platform: "Khan Academy", url: "https://www.khanacademy.org/math", free: true }],
    youtube: [{ channel: "The Organic Chemistry Tutor", video: "Financial Math", url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BVoTlaXWFcFZ7fU3RvmFMMG", description: "Math tutorials" }],
    websites: [{ name: "Investopedia", url: "https://www.investopedia.com/", description: "Financial education" }]
  },
  "intro-business": {
    books: [{ title: "Understanding Business", author: "Nickels", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Business Fundamentals", platform: "Coursera", url: "https://www.coursera.org/learn/business-fundamentals", free: true }],
    youtube: [{ channel: "Harvard Business Review", video: "Business", url: "https://www.youtube.com/@HarvardBusinessReview", description: "Business insights" }],
    websites: [{ name: "Harvard Business Review", url: "https://hbr.org/", description: "Business insights" }]
  },
  "statistics-1": {
    books: [{ title: "Statistics for Business and Economics", author: "Anderson", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Khan Academy Statistics", platform: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", free: true }],
    youtube: [{ channel: "StatQuest", video: "Statistics", url: "https://www.youtube.com/@statquest", description: "Statistics made simple" }],
    websites: [{ name: "R Project", url: "https://www.r-project.org/", description: "Statistical computing" }]
  },
  "english-business": {
    books: [{ title: "Business English", author: "Shipside", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "BBC Learning English", platform: "BBC", url: "https://www.bbc.co.uk/learningenglish", free: true }],
    youtube: [{ channel: "BBC Learning English", video: "Business English", url: "https://www.youtube.com/@bbclearningenglish", description: "English learning" }],
    websites: [{ name: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish", description: "English courses" }]
  },
  "micro-econ-2": {
    books: [{ title: "Intermediate Microeconomics", author: "Varian", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Microeconomics", platform: "MIT", url: "https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/", free: true }],
    youtube: [{ channel: "MRU", video: "Micro Theory", url: "https://www.youtube.com/@MarginalRevolution", description: "Micro theory" }],
    websites: [{ name: "FRED", url: "https://fred.stlouisfed.org/", description: "Economic data" }]
  },
  "macro-econ-2": {
    books: [{ title: "Advanced Macroeconomics", author: "Romer", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Macro", platform: "MIT", url: "https://ocw.mit.edu/courses/14-02-principles-of-macroeconomics-fall-2023/", free: true }],
    youtube: [{ channel: "MRU", video: "Macro Theory", url: "https://www.youtube.com/@MarginalRevolution", description: "Macro theory" }],
    websites: [{ name: "FRED", url: "https://fred.stlouisfed.org/", description: "Federal Reserve data" }]
  },
  "financial-management": {
    books: [{ title: "Principles of Corporate Finance", author: "Brealey", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Finance Theory", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/", free: true }],
    youtube: [{ channel: "Aswath Damodaran", video: "Corporate Finance", url: "https://www.youtube.com/@AswathDamodaran", description: "Finance lectures" }],
    websites: [{ name: "Investopedia", url: "https://www.investopedia.com/", description: "Finance education" }]
  },
  "accounting": {
    books: [{ title: "Accounting Principles", author: "Weygandt", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [
      { name: "AccountingCoach", platform: "AccountingCoach", url: "https://www.accountingcoach.com/", free: true },
      { name: "HubSpot Academy", platform: "HubSpot", url: "https://academy.hubspot.com/certification-overview", free: true, description: "Free business and marketing certifications." }
    ],
    youtube: [{ channel: "The Organic Chemistry Tutor", video: "Accounting", url: "https://www.youtube.com/playlist?list=PL0o_zxa4K1BVoTlaXWFcFZ7fU3RvmFMMG", description: "Accounting tutorials" }],
    websites: [{ name: "AccountingCoach", url: "https://www.accountingcoach.com/", description: "Free accounting lessons" }]
  },
  "econometrics-1": {
    books: [{ title: "Introductory Econometrics", author: "Wooldridge", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Econometrics", platform: "MIT", url: "https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/", free: true }],
    youtube: [{ channel: "Ben Lambert", video: "Econometrics", url: "https://www.youtube.com/@BenLambertEconometrics", description: "Econometrics tutorials" }],
    websites: [{ name: "Stata", url: "https://www.stata.com/", description: "Statistical software" }]
  },
  "management-1": {
    books: [{ title: "Management", author: "Robbins", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Principles of Management", platform: "Coursera", url: "https://www.coursera.org/learn/principles-of-management", free: true }],
    youtube: [{ channel: "Harvard Business Review", video: "Management", url: "https://www.youtube.com/@HarvardBusinessReview", description: "Management insights" }],
    websites: [{ name: "Harvard Business Review", url: "https://hbr.org/", description: "Management insights" }]
  },
  "international-economics": {
    books: [{ title: "International Economics", author: "Krugman", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW International", platform: "MIT", url: "https://ocw.mit.edu/courses/14-54-international-trade-spring-2013/", free: true }],
    youtube: [{ channel: "MRU", video: "International Trade", url: "https://www.youtube.com/@MarginalRevolution", description: "Trade videos" }],
    websites: [{ name: "WTO", url: "https://www.wto.org/", description: "World trade data" }]
  },
  "public-economics": {
    books: [{ title: "Public Finance and Public Policy", author: "Gruber", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Public Finance", platform: "MIT", url: "https://ocw.mit.edu/courses/14-471-public-economics-ii-spring-2006/", free: true }],
    youtube: [{ channel: "MRU", video: "Public Economics", url: "https://www.youtube.com/@MarginalRevolution", description: "Public economics" }],
    websites: [{ name: "World Bank", url: "https://data.worldbank.org/", description: "Development data" }]
  },
  "financial-markets": {
    books: [{ title: "Financial Markets and Institutions", author: "Mishkin", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Financial Markets", platform: "Coursera", url: "https://www.coursera.org/learn/financial-markets-global", free: true }],
    youtube: [{ channel: "Aswath Damodaran", video: "Valuation", url: "https://www.youtube.com/@AswathDamodaran", description: "Finance lectures" }],
    websites: [{ name: "Yahoo Finance", url: "https://finance.yahoo.com/", description: "Financial data" }]
  },
  "research-methods": {
    books: [{ title: "Research Methods for Business Students", author: "Saunders", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Research Methods", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Research tutorials" }],
    websites: [{ name: "JSTOR", url: "https://www.jstor.org/", description: "Academic journals" }]
  },
  "elective-econ-1": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Economics", platform: "Coursera", url: "https://www.coursera.org/browse/social-sciences/economics", free: true }],
    youtube: [{ channel: "MRU", video: "Economics", url: "https://www.youtube.com/@MarginalRevolution", description: "Economics videos" }],
    websites: [
      { name: "NBER", url: "https://www.nber.org/", description: "National Bureau of Economic Research — working papers." },
      { name: "VOXEU", url: "https://voxeu.org/", description: "CEPR economic policy research portal." },
      { name: "Finance Path (365 Financial Analyst)", url: "https://learn.365financialanalyst.com/my-learning-path/", description: "Free financial analysis learning path." }
    ]
  },
  "elective-econ-2": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Economics", platform: "Coursera", url: "https://www.coursera.org/browse/social-sciences/economics", free: true }],
    youtube: [{ channel: "MRU", video: "Economics", url: "https://www.youtube.com/@MarginalRevolution", description: "Economics videos" }],
    websites: [{ name: "VoxEU", url: "https://voxeu.org/", description: "Economic policy research" }]
  },
  "econometrics-2": {
    books: [{ title: "Econometric Analysis of Panel Data", author: "Wooldridge", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Advanced Econometrics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/14-32-econometrics-spring-2007/", free: true }],
    youtube: [{ channel: "Ben Lambert", video: "Panel Data", url: "https://www.youtube.com/@BenLambertEconometrics", description: "Panel data methods" }],
    websites: [{ name: "R for Data Science", url: "https://r4ds.had.co.nz/", description: "R programming" }]
  },
  "strategic-management": {
    books: [{ title: "Strategic Management", author: "Hill, Jones", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Strategic Management", platform: "Coursera", url: "https://www.coursera.org/learn/strategic-management", free: true }],
    youtube: [{ channel: "Harvard Business Review", video: "Strategy", url: "https://www.youtube.com/@HarvardBusinessReview", description: "Strategy insights" }],
    websites: [{ name: "HBR Case Studies", url: "https://hbr.org/case-studies", description: "Business cases" }]
  },
  "international-business": {
    books: [{ title: "International Business", author: "Hill", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "International Business", platform: "Coursera", url: "https://www.coursera.org/learn/international-business", free: true }],
    youtube: [{ channel: "Harvard Business Review", video: "International Business", url: "https://www.youtube.com/@HarvardBusinessReview", description: "Global business" }],
    websites: [{ name: "UNCTAD", url: "https://unctad.org/", description: "Trade and development" }]
  },
  "business-research": {
    books: [{ title: "Business Research Methods", author: "Saunders", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Research Methods", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Research tutorials" }],
    websites: [{ name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic search" }]
  },
  "development-economics": {
    books: [{ title: "Development Economics", author: "Ray", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Development Economics", platform: "Coursera", url: "https://www.coursera.org/learn/development-economics", free: true }],
    youtube: [{ channel: "MRU", video: "Development", url: "https://www.youtube.com/@MarginalRevolution", description: "Development economics" }],
    websites: [{ name: "World Bank", url: "https://www.worldbank.org/", description: "Development data" }]
  },
  "economics-ethics": {
    books: [{ title: "Business Ethics", author: "DesJardins", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Business Ethics", platform: "Coursera", url: "https://www.coursera.org/learn/business-ethics", free: true }],
    youtube: [{ channel: "Ethics Unwrapped", video: "Business Ethics", url: "https://www.youtube.com/@EthicsUnwrapped", description: "Ethics cases" }],
    websites: [{ name: "Business Ethics Review", url: "https://www.ethicalcorporation.com/", description: "Ethics resources" }]
  },
  "thesis-economics": {
    books: [{ title: "How to Write Economics Papers", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/academic-writing", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Thesis Writing", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Writing tutorials" }],
    websites: [{ name: "JSTOR", url: "https://www.jstor.org/", description: "Academic journals" }]
  }
};
