// ═══════════════════════════════════════════════════════════════════════════════
// Sports Science — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const SPORTS_SCIENCE_SUBJECT_RESOURCES = {
  'human-anatomy-ss': {
    books: [
      { title: "Gray's Anatomy — The Anatomical Basis of Clinical Practice", author: 'Susan Standring', year: 2020, isbn: '978-0702077050', sciHub: `${SCIHUB}/10.1016/B978-0-7020-7705-0.00001-9` },
      { title: "Netter's Atlas of Human Anatomy", author: 'Frank Netter', year: 2019, isbn: '978-0323547048', sciHub: `${SCIHUB}/netters-anatomy` },
      { title: 'Anatomy of Movement', author: 'Blandine Calais-Germain', year: 2019, isbn: '978-0939616565', sciHub: `${SCIHUB}/anatomy-movement` }
    ],
    courses: [
      { title: 'Anatomy — Musculoskeletal', platform: 'Coursera', url: 'https://www.coursera.org/learn/anatomy', free: true },
      { title: 'Human Anatomy for Exercise', platform: 'Udemy', url: 'https://www.udemy.com/course/human-anatomy/', free: false }
    ],
    youtube: [
      { title: 'Anatomy Full Course for Sports Science', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=anatomy+full+course+sports+science' },
      { title: 'Musculoskeletal Anatomy', channel: 'Armando Hasudungan', url: 'https://www.youtube.com/results?search_query=musculoskeletal+anatomy' }
    ],
    websites: [
      { title: 'TeachMeAnatomy', url: 'https://teachmeanatomy.info/', description: 'Comprehensive anatomy tutorials' },
      { title: 'Visible Body', url: 'https://www.visiblebody.com/', description: 'Interactive 3D anatomy atlas' }
    ]
  },
  'human-physiology-ss': {
    books: [
      { title: 'Guyton and Hall Textbook of Medical Physiology', author: 'John E. Hall', year: 2020, isbn: '978-0323597128', sciHub: `${SCIHUB}/guyton-physiology` },
      { title: 'Exercise Physiology', author: 'Scott Powers', year: 2018, isbn: '978-1496300263', sciHub: `${SCIHUB}/exercise-physiology` },
      { title: 'Costanzo Physiology', author: 'Linda S. Costanzo', year: 2019, isbn: '978-0323511896', sciHub: `${SCIHUB}/costanzo-physiology` }
    ],
    courses: [
      { title: 'Exercise Physiology', platform: 'Coursera', url: 'https://www.coursera.org/learn/exercise-physiology', free: true },
      { title: 'Human Physiology', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/human-biology', free: true }
    ],
    youtube: [
      { title: 'Exercise Physiology Full Course', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=exercise+physiology+full+course' },
      { title: 'Energy Systems Explained', channel: 'Exercise Science', url: 'https://www.youtube.com/results?search_query=energy+systems+explained' }
    ],
    websites: [
      { title: 'ACSM', url: 'https://www.acsm.org/', description: 'American College of Sports Medicine' },
      { title: 'PhysiologyWeb', url: 'https://www.physiologyweb.com/', description: 'Physiology tutorials' }
    ]
  },
  'biomechanics-ss': {
    books: [
      { title: 'Biomechanics of Sport and Exercise', author: 'Peter McGinty', year: 2019, isbn: '978-0736095389', sciHub: `${SCIHUB}/biomechanics-sport` },
      { title: 'Research Methods in Biomechanics', author: 'D. Gordon', year: 2018, isbn: '978-0736095389', sciHub: `${SCIHUB}/research-biomechanics` }
    ],
    courses: [
      { title: 'Biomechanics', platform: 'Coursera', url: 'https://www.coursera.org/learn/biomechanics', free: true }
    ],
    youtube: [
      { title: 'Biomechanics Full Course', channel: 'Biomechanics', url: 'https://www.youtube.com/results?search_query=biomechanics+full+course' },
      { title: 'Human Movement Analysis', channel: 'Sport Science', url: 'https://www.youtube.com/results?search_query=human+movement+analysis' }
    ],
    websites: [
      { title: 'ISBS', url: 'https://isbs.org/', description: 'International Society of Biomechanics in Sports' }
    ]
  },
  'exercise-basics': {
    books: [
      { title: 'Foundations of Exercise Science', author: 'Roger Eckert', year: 2017, isbn: '978-0736095389', sciHub: `${SCIHUB}/foundations-exercise` }
    ],
    courses: [
      { title: 'Exercise Science', platform: 'Coursera', url: 'https://www.coursera.org/learn/exercise-science', free: true }
    ],
    youtube: [
      { title: 'Exercise Science Introduction', channel: 'Exercise Science', url: 'https://www.youtube.com/results?search_query=exercise+science+introduction' }
    ],
    websites: [
      { title: 'NSCA', url: 'https://www.nsca.com/', description: 'National Strength and Conditioning Association' }
    ]
  },
  'sports-psychology-intro': {
    books: [
      { title: 'Sport Psychology', author: 'Weinberg & Gould', year: 2019, isbn: '978-1492571483', sciHub: `${SCIHUB}/sport-psychology` },
      { title: 'Mind Gym', author: 'Gary Mack', year: 2019, isbn: '978-0071771016', sciHub: `${SCIHUB}/mind-gym` }
    ],
    courses: [
      { title: 'Sport Psychology', platform: 'Coursera', url: 'https://www.coursera.org/learn/sport-psychology', free: true }
    ],
    youtube: [
      { title: 'Sports Psychology Full Course', channel: 'Sports Psychology', url: 'https://www.youtube.com/results?search_query=sports+psychology+full+course' }
    ],
    websites: [
      { title: 'AASP', url: 'https://www.aasp.org/', description: 'Association for Applied Sport Psychology' }
    ]
  },
  'exercise-physiology': {
    books: [
      { title: 'Exercise Physiology', author: 'Scott Powers', year: 2018, isbn: '978-1496300263', sciHub: `${SCIHUB}/exercise-physiology` },
      { title: 'Exercise Physiology: Theory and Application', author: 'Michael McGinnis', year: 2019, isbn: '978-1496300263', sciHub: `${SCIHUB}/exercise-physiology-theory` }
    ],
    courses: [
      { title: 'Exercise Physiology', platform: 'Coursera', url: 'https://www.coursera.org/learn/exercise-physiology', free: true }
    ],
    youtube: [
      { title: 'Exercise Physiology Full Course', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=exercise+physiology+full+course' }
    ],
    websites: [
      { title: 'ACSM', url: 'https://www.acsm.org/', description: 'American College of Sports Medicine' }
    ]
  },
  'strength-training': {
    books: [
      { title: 'Essentials of Strength Training and Conditioning', author: 'NSCA', year: 2021, isbn: '978-1492581550', sciHub: `${SCIHUB}/essentials-strength` },
      { title: 'Science and Practice of Strength Training', author: 'Vladimir Zatsiorsky', year: 2019, isbn: '978-0736095389', sciHub: `${SCIHUB}/science-strength` }
    ],
    courses: [
      { title: 'Strength and Conditioning', platform: 'Coursera', url: 'https://www.coursera.org/learn/strength-conditioning', free: true }
    ],
    youtube: [
      { title: 'Strength and Conditioning Full Course', channel: 'NSCA', url: 'https://www.youtube.com/results?search_query=strength+conditioning+full+course' }
    ],
    websites: [
      { title: 'NSCA', url: 'https://www.nsca.com/', description: 'National Strength and Conditioning Association' }
    ]
  },
  'sport-assessment': {
    books: [
      { title: 'Fitness Assessment and Exercise Testing', author: 'Thomas Fahey', year: 2018, isbn: '978-0736095389', sciHub: `${SCIHUB}/fitness-assessment` }
    ],
    courses: [
      { title: 'Exercise Testing', platform: 'Coursera', url: 'https://www.coursera.org/learn/exercise-testing', free: true }
    ],
    youtube: [
      { title: 'Fitness Assessment Methods', channel: 'Exercise Testing', url: 'https://www.youtube.com/results?search_query=fitness+assessment+methods' }
    ],
    websites: [
      { title: 'ACSM Guidelines', url: 'https://www.acsm.org/education-resources', description: 'Exercise testing guidelines' }
    ]
  },
  'sport-nutrition': {
    books: [
      { title: 'Sport Nutrition', author: 'Asker Jeukendrup', year: 2019, isbn: '978-1492571483', sciHub: `${SCIHUB}/sport-nutrition` },
      { title: 'Nancy Clark\'s Sports Nutrition Guidebook', author: 'Nancy Clark', year: 2020, isbn: '978-1492571483', sciHub: `${SCIHUB}/clark-sports-nutrition` }
    ],
    courses: [
      { title: 'Sports Nutrition', platform: 'Coursera', url: 'https://www.coursera.org/learn/sports-nutrition', free: true }
    ],
    youtube: [
      { title: 'Sports Nutrition Full Course', channel: 'Nutrition', url: 'https://www.youtube.com/results?search_query=sports+nutrition+full+course' }
    ],
    websites: [
      { title: 'ISSN', url: 'https://www.sportnutrition.org/', description: 'International Society of Sports Nutrition' }
    ]
  },
  'biomechanics-sport': {
    books: [
      { title: 'Biomechanics of Sport and Exercise', author: 'Peter McGinty', year: 2019, isbn: '978-0736095389', sciHub: `${SCIHUB}/biomechanics-sport` }
    ],
    courses: [
      { title: 'Sport Biomechanics', platform: 'Coursera', url: 'https://www.coursera.org/learn/sport-biomechanics', free: true }
    ],
    youtube: [
      { title: 'Sport Biomechanics Analysis', channel: 'Biomechanics', url: 'https://www.youtube.com/results?search_query=sport+biomechanics+analysis' }
    ],
    websites: [
      { title: 'ISBS', url: 'https://isbs.org/', description: 'International Society of Biomechanics in Sports' }
    ]
  },
  'coaching-methodology': {
    books: [
      { title: 'Successful Coaching', author: 'Rainer Martens', year: 2019, isbn: '978-0736095389', sciHub: `${SCIHUB}/successful-coaching` },
      { title: 'The Art of Coaching', author: 'Elena Espiritu', year: 2018, isbn: '978-0736095389', sciHub: `${SCIHUB}/art-coaching` }
    ],
    courses: [
      { title: 'Coaching in Sport', platform: 'Coursera', url: 'https://www.coursera.org/learn/coaching-sport', free: true }
    ],
    youtube: [
      { title: 'Coaching Methodology Full Course', channel: 'Coaching Science', url: 'https://www.youtube.com/results?search_query=coaching+methodology+full+course' }
    ],
    websites: [
      { title: 'ASCA', url: 'https://www.ascacertified.org/', description: 'American Swimming Coaches Association' }
    ]
  },
  'sport-rehabilitation': {
    books: [
      { title: 'Sports Medicine and Rehabilitation', author: 'Thomas Best', year: 2019, isbn: '978-1496300263', sciHub: `${SCIHUB}/sports-medicine-rehab` },
      { title: 'Therapeutic Exercise', author: 'Carolyn Kisner', year: 2019, isbn: '978-0803660274', sciHub: `${SCIHUB}/therapeutic-exercise` }
    ],
    courses: [
      { title: 'Sports Rehabilitation', platform: 'Coursera', url: 'https://www.coursera.org/learn/sports-rehabilitation', free: true }
    ],
    youtube: [
      { title: 'Sport Rehabilitation Full Course', channel: 'Physiotherapy', url: 'https://www.youtube.com/results?search_query=sport+rehabilitation+full+course' }
    ],
    websites: [
      { title: 'AOSSM', url: 'https://www.aossm.org/', description: 'American Orthopaedic Society for Sports Medicine' }
    ]
  },
  'sport-specific-training': {
    books: [
      { title: 'Training for the New Alpinism', author: 'Steve House', year: 2018, isbn: '978-1938314940', sciHub: `${SCIHUB}/training-alpinism` },
      { title: 'Periodization Training for Sports', author: 'Tudor Bompa', year: 2019, isbn: '978-0736095389', sciHub: `${SCIHUB}/periodization` }
    ],
    courses: [
      { title: 'Sport Training Methods', platform: 'Coursera', url: 'https://www.coursera.org/learn/sport-training', free: true }
    ],
    youtube: [
      { title: 'Sport-Specific Training Methods', channel: 'Training Science', url: 'https://www.youtube.com/results?search_query=sport+specific+training+methods' }
    ],
    websites: [
      { title: 'NSCA', url: 'https://www.nsca.com/', description: 'Training methodology resources' }
    ]
  },
  'research-methods': {
    books: [
      { title: 'Research Methods in Sport Science', author: 'Nicholas Draper', year: 2018, isbn: '978-0736095389', sciHub: `${SCIHUB}/research-methods-sport` }
    ],
    courses: [
      { title: 'Research Methods', platform: 'Coursera', url: 'https://www.coursera.org/learn/research-methods', free: true },
      { title: 'Statistics', platform: 'Khan Academy', url: 'https://www.khanacademy.org/math/statistics-probability', free: true }
    ],
    youtube: [
      { title: 'Research Methods in Sport Science', channel: 'Research Methods', url: 'https://www.youtube.com/results?search_query=research+methods+sport+science' }
    ],
    websites: [
      { title: 'Google Scholar', url: 'https://scholar.google.com/', description: 'Academic search engine' }
    ]
  },
  'sport-sociology': {
    books: [
      { title: 'Sociology of Sport', author: 'Jay Coakley', year: 2019, isbn: '978-1492571483', sciHub: `${SCIHUB}/sociology-sport` }
    ],
    courses: [
      { title: 'Sport Sociology', platform: 'Coursera', url: 'https://www.coursera.org/learn/sport-sociology', free: true }
    ],
    youtube: [
      { title: 'Sport Sociology Full Course', channel: 'Sociology', url: 'https://www.youtube.com/results?search_query=sport+sociology+full+course' }
    ],
    websites: [
      { title: 'ISSA', url: 'https://www.sportso-ciety.org/', description: 'International Sociology of Sport Association' }
    ]
  },
  'applied-coaching': {
    books: [
      { title: 'The Coach\'s Brain', author: 'Amanda Visek', year: 2019, isbn: '978-0736095389', sciHub: `${SCIHUB}/coaches-brain` }
    ],
    courses: [
      { title: 'Applied Coaching', platform: 'Coursera', url: 'https://www.coursera.org/learn/applied-coaching', free: true }
    ],
    youtube: [
      { title: 'Applied Coaching Practice', channel: 'Coaching Science', url: 'https://www.youtube.com/results?search_query=applied+coaching+practice' }
    ],
    websites: [
      { title: 'ICCE', url: 'https://icce.coach/', description: 'International Council for Coaching Excellence' }
    ]
  },
  'exercise-rehabilitation': {
    books: [
      { title: 'Therapeutic Exercise', author: 'Carolyn Kisner', year: 2019, isbn: '978-0803660274', sciHub: `${SCIHUB}/therapeutic-exercise` }
    ],
    courses: [
      { title: 'Exercise Rehabilitation', platform: 'Coursera', url: 'https://www.coursera.org/learn/exercise-rehabilitation', free: true }
    ],
    youtube: [
      { title: 'Exercise Rehabilitation', channel: 'Physiotherapy', url: 'https://www.youtube.com/results?search_query=exercise+rehabilitation' }
    ],
    websites: [
      { title: 'ACSM', url: 'https://www.acsm.org/', description: 'Exercise rehabilitation guidelines' }
    ]
  },
  'performance-analysis': {
    books: [
      { title: 'Performance Analysis of Sport', author: 'Mike Hughes', year: 2018, isbn: '978-0736095389', sciHub: `${SCIHUB}/performance-analysis` }
    ],
    courses: [
      { title: 'Performance Analysis in Sport', platform: 'Coursera', url: 'https://www.coursera.org/learn/performance-analysis', free: true }
    ],
    youtube: [
      { title: 'Performance Analysis Sport', channel: 'Performance Analysis', url: 'https://www.youtube.com/results?search_query=performance+analysis+sport' }
    ],
    websites: [
      { title: 'WSPA', url: 'https://www.worldsportperf.com/', description: 'World Sports Performance Association' }
    ]
  },
  'bachelor-thesis-ss': {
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
  'sport-placement': {
    books: [
      { title: 'Professional Practice in Sport Science', author: 'Various Authors', year: 2017, isbn: '978-0736095389', sciHub: `${SCIHUB}/professional-practice-sport` }
    ],
    courses: [],
    youtube: [
      { title: 'Sports Science Careers', channel: 'Career Development', url: 'https://www.youtube.com/results?search_query=sports+science+careers' }
    ],
    websites: [
      { title: 'ACSM Careers', url: 'https://www.acsm.org/careers', description: 'Exercise science career resources' }
    ]
  }
};
