// ═══════════════════════════════════════════════════════════════════════════════
// Food Technology — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const FOOD_TECH_SUBJECT_RESOURCES = {
  'gen-chem-ft': {
    books: [
      { title: "Chemistry: The Central Science", author: 'Theodore Brown', year: 2018, isbn: '978-0321910417', sciHub: `${SCIHUB}/chemistry-central-science` },
      { title: 'Food Chemistry', author: 'H. Belitz', year: 2009, isbn: '978-3540699330', sciHub: `${SCIHUB}/food-chemistry-belitz` }
    ],
    courses: [
      { title: 'General Chemistry', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/chemistry', free: true },
      { title: 'Chemistry for Food Science', platform: 'Coursera', url: 'https://www.coursera.org/learn/chemistry', free: true }
    ],
    youtube: [
      { title: 'General Chemistry Full Course', channel: 'The Organic Chemistry Tutor', url: 'https://www.youtube.com/results?search_query=general+chemistry+full+course' }
    ],
    websites: [
      { title: 'ChemGuide', url: 'https://www.chemguide.co.uk/', description: 'Clear chemistry explanations' },
      { title: 'PubChem', url: 'https://pubchem.ncbi.nlm.nih.gov/', description: 'Chemical database' }
    ]
  },
  'gen-biology-ft': {
    books: [
      { title: "Campbell Biology", author: 'Lisa Urry', year: 2020, isbn: '978-0135188743', sciHub: `${SCIHUB}/campbell-biology` },
      { title: 'Food Microbiology', author: 'William Jayner', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-microbiology` }
    ],
    courses: [
      { title: 'Biology', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/biology', free: true }
    ],
    youtube: [
      { title: 'Biology Full Course', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=biology+full+course' }
    ],
    websites: [
      { title: 'Khan Academy Biology', url: 'https://www.khanacademy.org/science/biology', description: 'Free biology courses' }
    ]
  },
  'math-ft': {
    books: [
      { title: "Mathematics for Food Technology", author: 'Various Authors', year: 2018, isbn: '978-1118901878', sciHub: `${SCIHUB}/mathematics-food-tech` }
    ],
    courses: [
      { title: 'Mathematics', platform: 'Khan Academy', url: 'https://www.khanacademy.org/math', free: true },
      { title: 'Statistics', platform: 'Coursera', url: 'https://www.coursera.org/learn/statistics', free: true }
    ],
    youtube: [
      { title: 'Statistics for Food Science', channel: 'Statistics Lectures', url: 'https://www.youtube.com/results?search_query=statistics+food+science' }
    ],
    websites: [
      { title: 'Wolfram Alpha', url: 'https://www.wolframalpha.com/', description: 'Mathematical computation' }
    ]
  },
  'physics-ft': {
    books: [
      { title: "Physics for Food Scientists", author: 'Various Authors', year: 2017, isbn: '978-8123919423', sciHub: `${SCIHUB}/physics-food` }
    ],
    courses: [
      { title: 'Physics', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/physics/', free: true }
    ],
    youtube: [
      { title: 'Heat Transfer in Food Processing', channel: 'Food Engineering', url: 'https://www.youtube.com/results?search_query=heat+transfer+food+processing' }
    ],
    websites: [
      { title: 'Physics Classroom', url: 'https://www.physicsclassroom.com/', description: 'Physics tutorials' }
    ]
  },
  'org-chem-ft': {
    books: [
      { title: 'Organic Chemistry', author: 'Paula Bruice', year: 2017, isbn: '978-0134042282', sciHub: `${SCIHUB}/organic-chemistry-bruice` },
      { title: 'Food Chemistry', author: 'H. Belitz', year: 2009, isbn: '978-3540699330', sciHub: `${SCIHUB}/food-chemistry` }
    ],
    courses: [
      { title: 'Organic Chemistry', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/organic-chemistry', free: true }
    ],
    youtube: [
      { title: 'Organic Chemistry Full Course', channel: 'The Organic Chemistry Tutor', url: 'https://www.youtube.com/results?search_query=organic+chemistry+full+course' }
    ],
    websites: [
      { title: 'Master Organic Chemistry', url: 'https://www.masterorganicchemistry.com/', description: 'Organic chemistry guides' }
    ]
  },
  'food-intro': {
    books: [
      { title: 'Introduction to Food Science and Technology', author: 'George Jr. Stewart', year: 2018, isbn: '978-1498700634', sciHub: `${SCIHUB}/intro-food-science` }
    ],
    courses: [
      { title: 'Food Science', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-science', free: true }
    ],
    youtube: [
      { title: 'Food Technology Introduction', channel: 'Food Science', url: 'https://www.youtube.com/results?search_query=food+technology+introduction' }
    ],
    websites: [
      { title: 'IFST', url: 'https://www.ifst.org/', description: 'Institute of Food Science & Technology' }
    ]
  },
  'food-microbiology': {
    books: [
      { title: 'Food Microbiology', author: 'William Jayner', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-microbiology` },
      { title: 'Microbiology: An Introduction', author: 'Gerard Tortora', year: 2019, isbn: '978-0134602615', sciHub: `${SCIHUB}/microbiology-intro` }
    ],
    courses: [
      { title: 'Food Microbiology', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-microbiology', free: true }
    ],
    youtube: [
      { title: 'Food Microbiology Full Course', channel: 'Food Science', url: 'https://www.youtube.com/results?search_query=food+microbiology+full+course' }
    ],
    websites: [
      { title: 'ASM MicrobeLibrary', url: 'https://www.microbelibrary.org/', description: 'Microbiology resources' }
    ]
  },
  'food-chemistry': {
    books: [
      { title: 'Food Chemistry', author: 'H. Belitz', year: 2009, isbn: '978-3540699330', sciHub: `${SCIHUB}/food-chemistry` },
      { title: 'Fennema\'s Food Chemistry', author: 'Srinivasan Damodaran', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/fennema-food-chemistry` }
    ],
    courses: [
      { title: 'Food Chemistry', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-chemistry', free: true }
    ],
    youtube: [
      { title: 'Food Chemistry Full Course', channel: 'Food Science', url: 'https://www.youtube.com/results?search_query=food+chemistry+full+course' }
    ],
    websites: [
      { title: 'Food Chemistry Journal', url: 'https://www.sciencedirect.com/journal/food-chemistry', description: 'Research articles' }
    ]
  },
  'nutrition-science': {
    books: [
      { title: 'Krause\'s Food & the Nutrition Care Process', author: 'L. Kathleen Mahan', year: 2020, isbn: '978-0323625838', sciHub: `${SCIHUB}/krause-food` }
    ],
    courses: [
      { title: 'Nutrition', platform: 'Coursera', url: 'https://www.coursera.org/learn/nutrition', free: true }
    ],
    youtube: [
      { title: 'Nutrition Science Full Course', channel: 'Nutrition Facts', url: 'https://www.youtube.com/results?search_query=nutrition+science+full+course' }
    ],
    websites: [
      { title: 'WHO Nutrition', url: 'https://www.who.int/health-topics/nutrition', description: 'Global nutrition information' }
    ]
  },
  'food-analysis': {
    books: [
      { title: 'Food Analysis', author: 'S. Suzanne Nielsen', year: 2017, isbn: '978-1493923533', sciHub: `${SCIHUB}/food-analysis` }
    ],
    courses: [
      { title: 'Food Analysis', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-analysis', free: true }
    ],
    youtube: [
      { title: 'Food Analysis Methods', channel: 'Food Science', url: 'https://www.youtube.com/results?search_query=food+analysis+methods' }
    ],
    websites: [
      { title: 'AOAC International', url: 'https://www.aoac.org/', description: 'Analytical method standards' }
    ]
  },
  'biochem-food': {
    books: [
      { title: 'Biochemistry', author: 'Jeremy Berg', year: 2019, isbn: '978-1319114671', sciHub: `${SCIHUB}/biochemistry-berg` }
    ],
    courses: [
      { title: 'Biochemistry', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/biology/chemistry--of-life', free: true }
    ],
    youtube: [
      { title: 'Biochemistry for Food Science', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=biochemistry+food+science' }
    ],
    websites: [
      { title: 'ExPASy', url: 'https://www.expasy.org/', description: 'Bioinformatics tools' }
    ]
  },
  'food-engineering': {
    books: [
      { title: 'Food Engineering Operations', author: 'R. Paul Singh', year: 2019, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-engineering` }
    ],
    courses: [
      { title: 'Food Engineering', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-engineering', free: true }
    ],
    youtube: [
      { title: 'Food Engineering Full Course', channel: 'Food Engineering', url: 'https://www.youtube.com/results?search_query=food+engineering+full+course' }
    ],
    websites: [
      { title: 'IFT', url: 'https://www.ift.org/', description: 'Institute of Food Technologists' }
    ]
  },
  'food-safety': {
    books: [
      { title: 'Food Safety Management Programs', author: 'Debbie Moody', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-safety-management` }
    ],
    courses: [
      { title: 'Food Safety', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-safety', free: true }
    ],
    youtube: [
      { title: 'HACCP Full Course', channel: 'Food Safety', url: 'https://www.youtube.com/results?search_query=HACCP+full+course' }
    ],
    websites: [
      { title: 'FDA Food Safety', url: 'https://www.fda.gov/food/food-safety', description: 'US FDA food safety guidelines' }
    ]
  },
  'food-processing': {
    books: [
      { title: 'Food Processing Technology', author: 'P.J. Fellows', year: 2017, isbn: '978-0815520269', sciHub: `${SCIHUB}/food-processing` }
    ],
    courses: [
      { title: 'Food Processing', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-processing', free: true }
    ],
    youtube: [
      { title: 'Food Processing Full Course', channel: 'Food Technology', url: 'https://www.youtube.com/results?search_query=food+processing+full+course' }
    ],
    websites: [
      { title: 'IFST', url: 'https://www.ifst.org/', description: 'Food science and technology resources' }
    ]
  },
  'product-development': {
    books: [
      { title: 'New Food Product Development', author: 'Gavin R. Macgregor', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/new-food-product` }
    ],
    courses: [
      { title: 'Food Product Development', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-development', free: true }
    ],
    youtube: [
      { title: 'Food Product Development Process', channel: 'Food Innovation', url: 'https://www.youtube.com/results?search_query=food+product+development+process' }
    ],
    websites: [
      { title: 'New Food Magazine', url: 'https://www.newfoodmagazine.com/', description: 'Food industry news' }
    ]
  },
  'food-quality': {
    books: [
      { title: 'Food Quality Assurance', author: 'Michael R. Johnson', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-quality` }
    ],
    courses: [
      { title: 'Quality Management', platform: 'Coursera', url: 'https://www.coursera.org/learn/quality-management', free: true }
    ],
    youtube: [
      { title: 'ISO 9001 Quality Management', channel: 'Quality Management', url: 'https://www.youtube.com/results?search_query=ISO+9001+quality+management' }
    ],
    websites: [
      { title: 'ISO', url: 'https://www.iso.org/', description: 'International standards organization' }
    ]
  },
  'food-biotechnology': {
    books: [
      { title: 'Food Biotechnology', author: 'William J. Spillman', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-biotech` }
    ],
    courses: [
      { title: 'Biotechnology', platform: 'Coursera', url: 'https://www.coursera.org/learn/biotechnology', free: true }
    ],
    youtube: [
      { title: 'Food Biotechnology', channel: 'Biotechnology', url: 'https://www.youtube.com/results?search_query=food+biotechnology' }
    ],
    websites: [
      { title: 'EUROPA', url: 'https://ec.europa.eu/research/bioeconomy/index_en.cfm?pg=food', description: 'EU food biotechnology' }
    ]
  },
  'functional-foods': {
    books: [
      { title: 'Functional Foods', author: 'R. Paul Singh', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/functional-foods` }
    ],
    courses: [
      { title: 'Functional Foods', platform: 'Coursera', url: 'https://www.coursera.org/learn/functional-foods', free: true }
    ],
    youtube: [
      { title: 'Functional Foods and Nutraceuticals', channel: 'Nutrition', url: 'https://www.youtube.com/results?search_query=functional+foods+nutraceuticals' }
    ],
    websites: [
      { title: 'NIH Dietary Supplements', url: 'https://ods.od.nih.gov/', description: 'Dietary supplement information' }
    ]
  },
  'food-packaging': {
    books: [
      { title: 'Food Packaging', author: 'Y.H. Hui', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-packaging` }
    ],
    courses: [
      { title: 'Food Packaging', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-packaging', free: true }
    ],
    youtube: [
      { title: 'Food Packaging Technology', channel: 'Packaging', url: 'https://www.youtube.com/results?search_query=food+packaging+technology' }
    ],
    websites: [
      { title: 'PMMI', url: 'https://www.pmmi.org/', description: 'Packaging and processing industry' }
    ]
  },
  'food-law': {
    books: [
      { title: 'Food Law', author: 'David A. Ball', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/food-law` }
    ],
    courses: [
      { title: 'Food Law', platform: 'Coursera', url: 'https://www.coursera.org/learn/food-law', free: true }
    ],
    youtube: [
      { title: 'Food Law and Regulation', channel: 'Food Law', url: 'https://www.youtube.com/results?search_query=food+law+regulation' }
    ],
    websites: [
      { title: 'FDA Food Labeling', url: 'https://www.fda.gov/food/food-labeling-nutrition', description: 'FDA food labeling guidance' }
    ]
  },
  'bachelor-thesis-ft': {
    books: [
      { title: 'How to Write a Thesis', author: 'Umberto Eco', year: 2019, isbn: '978-0262533393', sciHub: `${SCIHUB}/how-to-write-thesis` }
    ],
    courses: [
      { title: 'Academic Writing', platform: 'Coursera', url: 'https://www.coursera.org/learn/academic-writing', free: true }
    ],
    youtube: [
      { title: 'How to Write a Research Thesis', channel: 'Academic Writing', url: 'https://www.youtube.com/results?search_query=how+to+write+research+thesis' }
    ],
    websites: [
      { title: 'Google Scholar', url: 'https://scholar.google.com/', description: 'Academic search engine' }
    ]
  },
  'industry-placement': {
    books: [
      { title: 'Professional Practice in Food Technology', author: 'Various Authors', year: 2017, isbn: '978-1498700634', sciHub: `${SCIHUB}/professional-practice` }
    ],
    courses: [],
    youtube: [
      { title: 'Food Industry Careers', channel: 'Food Careers', url: 'https://www.youtube.com/results?search_query=food+industry+careers' }
    ],
    websites: [
      { title: 'IFT Careers', url: 'https://www.ift.org/careers', description: 'Food technology career resources' }
    ]
  }
};
