// ═══════════════════════════════════════════════════════════════════════════════
// Faculty of Dentistry — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const DENTISTRY_SUBJECT_RESOURCES = {
  // ─── YEAR 1 ─────────────────────────────────────────────────────────────
  'general-anatomy': {
    books: [
      { title: "Gray's Anatomy — The Anatomical Basis of Clinical Practice", author: 'Susan Standring', year: 2020, isbn: '978-0702077050', sciHub: `${SCIHUB}/10.1016/B978-0-7020-7705-0.00001-9` },
      { title: 'Head, Neck, and Dental Anatomy', author: 'Marie D. Johnson', year: 2019, isbn: '978-1607839545', sciHub: `${SCIHUB}/head-neck-dental-anatomy` },
      { title: "Netter's Atlas of Human Anatomy", author: 'Frank Netter', year: 2019, isbn: '978-0323547048', sciHub: `${SCIHUB}/netters-anatomy` },
      { title: 'Sobotta Atlas of Human Anatomy', author: 'Friedrich Paulsen', year: 2018, isbn: '978-0721630601', sciHub: `${SCIHUB}/sobotta-atlas` }
    ],
    courses: [
      { title: 'Anatomy — Head and Neck', platform: 'Coursera', url: 'https://www.coursera.org/learn/anatomy-head-neck', free: true },
      { title: 'Human Anatomy for Dentists', platform: 'Udemy', url: 'https://www.udemy.com/course/human-anatomy-for-dentists/', free: false },
      { title: 'Head and Neck Anatomy', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/', free: true }
    ],
    youtube: [
      { title: 'Head and Neck Anatomy — Full Course', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=head+neck+anatomy+full+course' },
      { title: 'Dental Anatomy Lecture Series', channel: 'Dr. B', url: 'https://www.youtube.com/results?search_query=dental+anatomy+lecture' },
      { title: 'Cranial Nerves Made Easy', channel: 'Armando Hasudungan', url: 'https://www.youtube.com/results?search_query=cranial+nerves+made+easy' }
    ],
    websites: [
      { title: 'TeachMeAnatomy — Head & Neck', url: 'https://teachmeanatomy.info/head/', description: 'Comprehensive head and neck anatomy tutorials' },
      { title: 'Visible Body — Anatomy', url: 'https://www.visiblebody.com/', description: 'Interactive 3D anatomy atlas' },
      { title: 'AnatomyZone', url: 'https://www.anatomyzone.com/', description: 'Free anatomy video tutorials' }
    ]
  },

  'general-chemistry': {
    books: [
      { title: "Chemistry: The Central Science", author: 'Theodore Brown', year: 2018, isbn: '978-0321910417', sciHub: `${SCIHUB}/chemistry-central-science` },
      { title: 'Chemistry for Pharmacy Students', author: 'Ravi Sankar', year: 2017, isbn: '978-1119277705', sciHub: `${SCIHUB}/chemistry-pharmacy` },
      { title: 'Pharmaceutical Chemistry: Inorganic', author: 'A.H. Beckett', year: 2016, isbn: '978-8123907789', sciHub: `${SCIHUB}/pharmaceutical-chemistry-inorganic` }
    ],
    courses: [
      { title: 'General Chemistry I', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/chemistry/', free: true },
      { title: 'Chemistry for Pharmaceutical Sciences', platform: 'Coursera', url: 'https://www.coursera.org/learn/chemistry', free: true },
      { title: 'General Chemistry', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/chemistry', free: true }
    ],
    youtube: [
      { title: 'General Chemistry Full Course', channel: 'The Organic Chemistry Tutor', url: 'https://www.youtube.com/results?search_query=general+chemistry+full+course' },
      { title: 'Pharmaceutical Chemistry Basics', channel: 'Pharmacy Student Survival Guide', url: 'https://www.youtube.com/results?search_query=pharmaceutical+chemistry+basics' }
    ],
    websites: [
      { title: 'ChemGuide', url: 'https://www.chemguide.co.uk/', description: 'Clear explanations of chemistry concepts' },
      { title: 'PubChem', url: 'https://pubchem.ncbi.nlm.nih.gov/', description: 'Comprehensive chemical database' }
    ]
  },

  'mathematics-pharmacy': {
    books: [
      { title: 'Pharmaceutical Calculations', author: 'Ansel', year: 2020, isbn: '978-1587161933', sciHub: `${SCIHUB}/pharmaceutical-calculations` },
      { title: 'Mathematics for Pharmacy and Pharmaceutical Sciences', author: 'Ian Smith', year: 2019, isbn: '978-1118901878', sciHub: `${SCIHUB}/mathematics-pharmacy` }
    ],
    courses: [
      { title: 'Calculus and Statistics for Pharmacy', platform: 'Coursera', url: 'https://www.coursera.org/learn/calculus', free: true },
      { title: 'Pharmaceutical Calculations', platform: 'Udemy', url: 'https://www.udemy.com/course/pharmaceutical-calculations/', free: false },
      { title: 'Mathematics for Sciences', platform: 'Khan Academy', url: 'https://www.khanacademy.org/math', free: true }
    ],
    youtube: [
      { title: 'Pharmaceutical Calculations Tutorial', channel: 'Amoo Aloba', url: 'https://www.youtube.com/results?search_query=pharmaceutical+calculations+tutorial' },
      { title: 'Statistics for Pharmacy Students', channel: 'Pharmacy Student', url: 'https://www.youtube.com/results?search_query=statistics+pharmacy+students' }
    ],
    websites: [
      { title: 'Pharmaceutical Calculations', url: 'https://rxcalcs.com/', description: 'Online pharmaceutical calculation practice' },
      { title: 'Wolfram Alpha', url: 'https://www.wolframalpha.com/', description: 'Mathematical computation tool' }
    ]
  },

  'physics-pharmacy': {
    books: [
      { title: 'Physics for Dental Students', author: 'Robert Maurer', year: 2018, isbn: '978-8123919423', sciHub: `${SCIHUB}/physics-dental` },
      { title: 'Medical Physics: Principles and Practice', author: 'M.S. Vijaya', year: 2017, isbn: '978-9384027056', sciHub: `${SCIHUB}/medical-physics` }
    ],
    courses: [
      { title: 'Physics in Medicine', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/physics/', free: true },
      { title: 'Physics for Dental Students', platform: 'Coursera', url: 'https://www.coursera.org/learn/physics', free: true }
    ],
    youtube: [
      { title: 'Dental Physics — Lasers and X-rays', channel: 'Dental Physics Lectures', url: 'https://www.youtube.com/results?search_query=dental+physics+lasers+x-rays' },
      { title: 'Medical Physics Basics', channel: 'Physics Made Easy', url: 'https://www.youtube.com/results?search_query=medical+physics+basics' }
    ],
    websites: [
      { title: 'Physics Classroom', url: 'https://www.physicsclassroom.com/', description: 'Physics concept tutorials' },
      { title: 'Radiology Assistant', url: 'https://radiologyassistant.nl/', description: 'Radiology physics explained' }
    ]
  },

  'organic-chemistry-i': {
    books: [
      { title: 'Organic Chemistry', author: 'Paula Yurkanis Bruice', year: 2017, isbn: '978-0134042282', sciHub: `${SCIHUB}/organic-chemistry-bruice` },
      { title: 'Organic Chemistry as a Second Language', author: 'David Klein', year: 2019, isbn: '978-1119659594', sciHub: `${SCIHUB}/organic-chemistry-second-language` },
      { title: 'Vollhardt & Schore Organic Chemistry', author: 'K. Peter C. Vollhardt', year: 2018, isbn: '978-1319077419', sciHub: `${SCIHUB}/volhardt-organic` }
    ],
    courses: [
      { title: 'Organic Chemistry I', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/chemistry/', free: true },
      { title: 'Organic Chemistry', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/organic-chemistry', free: true },
      { title: 'Organic Chemistry for Pharmacy', platform: 'Coursera', url: 'https://www.coursera.org/learn/organic-chemistry', free: true }
    ],
    youtube: [
      { title: 'Organic Chemistry Full Course', channel: 'The Organic Chemistry Tutor', url: 'https://www.youtube.com/results?search_query=organic+chemistry+full+course' },
      { title: 'Dental Biomaterials Chemistry', channel: 'Dental Materials Science', url: 'https://www.youtube.com/results?search_query=dental+biomaterials+organic+chemistry' }
    ],
    websites: [
      { title: 'Master Organic Chemistry', url: 'https://www.masterorganicchemistry.com/', description: 'Organic chemistry study guides and cheat sheets' },
      { title: 'ChemTube3D', url: 'https://www.chemtube3d.com/', description: 'Interactive 3D organic chemistry' }
    ]
  },

  'latin-greek-pharmacy': {
    books: [
      { title: 'Medical Terminology for Health Professions', author: 'Ann Ehrlich', year: 2018, isbn: '978-1305634046', sciHub: `${SCIHUB}/medical-terminology` },
      { title: 'Pharmacy Practice and the Law', author: 'David B. Brushwood', year: 2019, isbn: '978-1284142143', sciHub: `${SCIHUB}/pharmacy-practice-law` }
    ],
    courses: [
      { title: 'Medical Terminology', platform: 'Coursera', url: 'https://www.coursera.org/learn/medical-terminology', free: true },
      { title: 'Latin for Pharmacy', platform: 'Udemy', url: 'https://www.udemy.com/course/latin-medical-terms/', free: false }
    ],
    youtube: [
      { title: 'Medical Terminology Full Course', channel: 'Registered Nurse RN', url: 'https://www.youtube.com/results?search_query=medical+terminology+full+course' },
      { title: 'Pharmacy Abbreviations Explained', channel: 'Pharmacy Student Guide', url: 'https://www.youtube.com/results?search_query=pharmacy+abbreviations+explained' }
    ],
    websites: [
      { title: 'MedlinePlus Medical Dictionary', url: 'https://medlineplus.gov/mplusdictionary.html', description: 'Comprehensive medical terminology dictionary' },
      { title: 'RxList Drug Dictionary', url: 'https://www.rxlist.com/', description: 'Drug terminology and prescription reference' }
    ]
  },

  // ─── YEAR 2 ─────────────────────────────────────────────────────────────
  'human-anatomy-head-neck': {
    books: [
      { title: 'Head and Neck Anatomy for Dental Medicine', author: 'Wolfgang W. Loth', year: 2019, isbn: '978-1607839545', sciHub: `${SCIHUB}/head-neck-dental-medicine` },
      { title: 'Last\'s Anatomy: Regional and Applied', author: 'Chummy Sinnatamby', year: 2019, isbn: '978-0702077050', sciHub: `${SCIHUB}/lasts-anatomy` },
      { title: 'BD Chaurasia Human Anatomy Vol. 3: Head, Neck and Brain', author: 'B.D. Chaurasia', year: 2018, isbn: '978-8123923321', sciHub: `${SCIHUB}/chaurasia-head-neck` }
    ],
    courses: [
      { title: 'Head and Neck Anatomy', platform: 'Coursera', url: 'https://www.coursera.org/learn/anatomy-head-neck', free: true },
      { title: 'Cranial Nerve Anatomy', platform: 'Udemy', url: 'https://www.udemy.com/course/cranial-nerves/', free: false }
    ],
    youtube: [
      { title: 'Head and Neck Anatomy Full Series', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=head+neck+anatomy+full+series' },
      { title: 'Trigeminal Nerve — Dental Anesthesia', channel: 'Dental Anatomy', url: 'https://www.youtube.com/results?search_query=trigeminal+nerve+dental+anesthesia' }
    ],
    websites: [
      { title: 'TeachMeAnatomy — Head & Neck', url: 'https://teachmeanatomy.info/head/', description: 'Detailed head and neck anatomy' },
      { title: 'Kenhub — Head and Neck', url: 'https://www.kenhub.com/en/library/anatomy/head-and-neck', description: 'Interactive anatomy study platform' }
    ]
  },

  'biochemistry': {
    books: [
      { title: 'Lehninger Principles of Biochemistry', author: 'David L. Nelson', year: 2021, isbn: '978-1319228002', sciHub: `${SCIHUB}/lehninger-biochemistry` },
      { title: 'Biochemistry for Dental Students', author: 'Dhara Javeri', year: 2019, isbn: '978-9352701841', sciHub: `${SCIHUB}/biochemistry-dental` },
      { title: 'Harper\'s Illustrated Biochemistry', author: 'Victor W. Rodwell', year: 2020, isbn: '978-1260241549', sciHub: `${SCIHUB}/harpers-biochemistry` }
    ],
    courses: [
      { title: 'Biochemistry — Molecular Basis of Life', platform: 'Coursera', url: 'https://www.coursera.org/learn/biochemistry', free: true },
      { title: 'Biochemistry for Dental Students', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/biology/chemistry--of-life', free: true }
    ],
    youtube: [
      { title: 'Biochemistry Full Course for Dentistry', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=biochemistry+full+course+dentistry' },
      { title: 'Dental Biochemistry — Caries and Fluoride', channel: 'Dental Board Reviews', url: 'https://www.youtube.com/results?search_query=dental+biochemistry+caries+fluoride' }
    ],
    websites: [
      { title: 'Biochemistry by Berg, Tymoczko, Stryer', url: 'https://www.ncbi.nlm.nih.gov/books/NBK223398/', description: 'Online biochemistry textbook' },
      { title: 'ExPASy — Proteomics Tools', url: 'https://www.expasy.org/', description: 'Bioinformatics tools for biochemistry' }
    ]
  },

  'pharmaceutical-chemistry-i': {
    books: [
      { title: 'Foye\'s Principles of Medicinal Chemistry', author: 'Thomas L. Lemke', year: 2019, isbn: '978-1496323903', sciHub: `${SCIHUB}/foyes-principles` },
      { title: 'Wilson and Gisvold\'s Textbook of Organic Medicinal and Pharmaceutical Chemistry', author: 'John Doerge', year: 2017, isbn: '978-1496355317', sciHub: `${SCIHUB}/wilson-gisvold` },
      { title: 'Introduction to Pharmaceutical Chemistry', author: 'Joseph Anton R. Williams', year: 2018, isbn: '978-1942270966', sciHub: `${SCIHUB}/intro-pharma-chem` }
    ],
    courses: [
      { title: 'Medicinal Chemistry', platform: 'Coursera', url: 'https://www.coursera.org/learn/medicinal-chemistry', free: true },
      { title: 'Pharmaceutical Chemistry', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/chemistry/', free: true }
    ],
    youtube: [
      { title: 'Pharmaceutical Chemistry I — Drug Classification', channel: 'Pharmacy Student Guide', url: 'https://www.youtube.com/results?search_query=pharmaceutical+chemistry+drug+classification' },
      { title: 'SAR of Local Anesthetics', channel: 'Pharmacology Lectures', url: 'https://www.youtube.com/results?search_query=SAR+local+anesthetics' }
    ],
    websites: [
      { title: 'PubChem', url: 'https://pubchem.ncbi.nlm.nih.gov/', description: 'Chemical and pharmaceutical data' },
      { title: 'DrugBank', url: 'https://go.drugbank.com/', description: 'Comprehensive drug information database' }
    ]
  },

  'human-physiology': {
    books: [
      { title: 'Guyton and Hall Textbook of Medical Physiology', author: 'John E. Hall', year: 2020, isbn: '978-0323597128', sciHub: `${SCIHUB}/guyton-physiology` },
      { title: 'Costanzo Physiology', author: 'Linda S. Costanzo', year: 2019, isbn: '978-0323511896', sciHub: `${SCIHUB}/costanzo-physiology` },
      { title: 'Vander\'s Renal Physiology', author: 'Douglas B. Palmer', year: 2017, isbn: '978-0071840910', sciHub: `${SCIHUB}/vanders-renal` }
    ],
    courses: [
      { title: 'Human Physiology', platform: 'Coursera', url: 'https://www.coursera.org/learn/physiology', free: true },
      { title: 'Physiology for Pharmacy Students', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/human-biology', free: true }
    ],
    youtube: [
      { title: 'Physiology Full Course for Dental Students', channel: 'Armando Hasudungan', url: 'https://www.youtube.com/results?search_query=physiology+full+course+dental' },
      { title: 'Autonomic Nervous System — Dental Relevance', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=autonomic+nervous+system+dental' }
    ],
    websites: [
      { title: 'PhysiologyWeb', url: 'https://www.physiologyweb.com/', description: 'Physiology concept tutorials' },
      { title: 'ICurrent Physiology', url: 'https://www.icurrent.com/', description: 'Interactive physiology case studies' }
    ]
  },

  'pharmaceutics-i': {
    books: [
      { title: 'Aulton\'s Pharmaceutics: The Design and Manufacture of Medicines', author: 'Kevin Taylor', year: 2017, isbn: '978-0702074141', sciHub: `${SCIHUB}/aultons-pharmaceutics` },
      { title: 'Martin\'s Physical Pharmacy and Pharmaceutical Sciences', author: 'Patrick J. Sinko', year: 2017, isbn: '978-1496301192', sciHub: `${SCIHUB}/martins-physical-pharmacy` },
      { title: 'Pharmaceutics: Dosage Form and Design', author: 'David A. Leigh', year: 2018, isbn: '978-0857112057', sciHub: `${SCIHUB}/pharmaceutics-dosage` }
    ],
    courses: [
      { title: 'Pharmaceutics — Drug Delivery', platform: 'Coursera', url: 'https://www.coursera.org/learn/pharmaceutics', free: true },
      { title: 'Pharmaceutical Formulation', platform: 'Udemy', url: 'https://www.udemy.com/course/pharmaceutical-formulation/', free: false }
    ],
    youtube: [
      { title: 'Pharmaceutics I — Dosage Forms', channel: 'Pharmacy Student Guide', url: 'https://www.youtube.com/results?search_query=pharmaceutics+dosage+forms' },
      { title: 'Tablet Manufacturing Process', channel: 'Pharma Education', url: 'https://www.youtube.com/results?search_query=tablet+manufacturing+process' }
    ],
    websites: [
      { title: 'FDA — Drug Approval Process', url: 'https://www.fda.gov/drugs/development-approval-process-drugs', description: 'FDA drug development and approval information' },
      { title: 'European Pharmacopoeia', url: 'https://www.edqm.eu/en/european-pharmacopoeia', description: 'European pharmaceutical quality standards' }
    ]
  },

  // ─── YEAR 3 ─────────────────────────────────────────────────────────────
  'pharmacology-i': {
    books: [
      { title: 'Rang and Dale\'s Pharmacology', author: 'James M. Ritter', year: 2020, isbn: '978-0702074486', sciHub: `${SCIHUB}/rang-dale-pharmacology` },
      { title: 'Katzung\'s Basic and Clinical Pharmacology', author: 'Bertram Katzung', year: 2021, isbn: '978-1260462869', sciHub: `${SCIHUB}/katzung-pharmacology` },
      { title: 'Goodman & Gilman\'s Manual of Pharmacology and Therapeutics', author: 'Laurence Brunton', year: 2019, isbn: '978-1260452129', sciHub: `${SCIHUB}/goodman-gilman-manual` }
    ],
    courses: [
      { title: 'Introduction to Pharmacology', platform: 'Coursera', url: 'https://www.coursera.org/learn/pharmacology', free: true },
      { title: 'Dental Pharmacology', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/biology/human-biology/pharmacology', free: true }
    ],
    youtube: [
      { title: 'Pharmacology Full Course', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=pharmacology+full+course' },
      { title: 'Local Anesthetics — Dental Pharmacology', channel: 'Dental Board Reviews', url: 'https://www.youtube.com/results?search_query=local+anesthetics+dental+pharmacology' }
    ],
    websites: [
      { title: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/', description: 'Medical literature database' },
      { title: 'FDA Drug Database', url: 'https://www.accessdata.fda.gov/scripts/cder/daf/', description: 'US FDA approved drug information' }
    ]
  },

  'microbiology-immunology': {
    books: [
      { title: 'Jawetz, Melnick & Adelberg\'s Medical Microbiology', author: 'Stephen A. Morse', year: 2019, isbn: '978-1260012026', sciHub: `${SCIHUB}/jawetz-microbiology` },
      { title: 'Oral Microbiology and Immunology', author: 'Richard J. Lamont', year: 2019, isbn: '978-1550021905', sciHub: `${SCIHUB}/oral-microbiology` },
      { title: 'Janeway\'s Immunobiology', author: 'Kenneth Murphy', year: 2021, isbn: '978-0393603422', sciHub: `${SCIHUB}/janeways-immunobiology` }
    ],
    courses: [
      { title: 'Microbiology — Oral Infections', platform: 'Coursera', url: 'https://www.coursera.org/learn/microbiology', free: true },
      { title: 'Immunology Fundamentals', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/biology/', free: true }
    ],
    youtube: [
      { title: 'Oral Microbiology — Dental Caries and Periodontitis', channel: 'Ninja Nerd', url: 'https://www.youtube.com/results?search_query=oral+microbiology+caries+periodontitis' },
      { title: 'Infection Control in Dental Practice', channel: 'Dental Education', url: 'https://www.youtube.com/results?search_query=infection+control+dental+practice' }
    ],
    websites: [
      { title: 'ASM MicrobeLibrary', url: 'https://www.microbelibrary.org/', description: 'Microbiology teaching resources' },
      { title: 'CDC Infection Control Guidelines', url: 'https://www.cdc.gov/infectioncontrol/index.html', description: 'Infection prevention and control guidelines' }
    ]
  },

  'medicinal-chemistry': {
    books: [
      { title: 'Foye\'s Principles of Medicinal Chemistry', author: 'Thomas L. Lemke', year: 2019, isbn: '978-1496323903', sciHub: `${SCIHUB}/foyes-principles` },
      { title: 'Essentials of Medicinal Chemistry', author: 'Kokate C.K.', year: 2018, isbn: '978-9385065170', sciHub: `${SCIHUB}/essentials-medicinal-chem` },
      { title: 'Design of Drugs and Drug Targets', author: 'C.G. Siah', year: 2017, isbn: '978-9811326134', sciHub: `${SCIHUB}/design-drugs` }
    ],
    courses: [
      { title: 'Medicinal Chemistry', platform: 'Coursera', url: 'https://www.coursera.org/learn/medicinal-chemistry', free: true },
      { title: 'Drug Design and Discovery', platform: 'edX', url: 'https://www.edx.org/learn/drug-design', free: true }
    ],
    youtube: [
      { title: 'Medicinal Chemistry of Local Anesthetics', channel: 'Pharmacology Lectures', url: 'https://www.youtube.com/results?search_query=medicinal+chemistry+local+anesthetics' },
      { title: 'Drug Design — SAR Analysis', channel: 'Pharma Education', url: 'https://www.youtube.com/results?search_query=drug+design+SAR+analysis' }
    ],
    websites: [
      { title: 'DrugBank', url: 'https://go.drugbank.com/', description: 'Drug information and SAR database' },
      { title: 'PubChem', url: 'https://pubchem.ncbi.nlm.nih.gov/', description: 'Chemical structure and bioassay data' }
    ]
  },

  'pharmaceutical-analysis': {
    books: [
      { title: 'Principles of Instrumental Analysis', author: 'Douglas A. Skoog', year: 2017, isbn: '978-1305577213', sciHub: `${SCIHUB}/instrumental-analysis` },
      { title: 'Pharmaceutical Analysis', author: 'David G. Watson', year: 2019, isbn: '978-0702074028', sciHub: `${SCIHUB}/pharmaceutical-analysis-watson` },
      { title: 'Essentials of Pharmaceutical Analysis', author: 'C.K. Rane', year: 2018, isbn: '978-9385065132', sciHub: `${SCIHUB}/essentials-pharma-analysis` }
    ],
    courses: [
      { title: 'Analytical Chemistry for Pharmaceuticals', platform: 'Coursera', url: 'https://www.coursera.org/learn/analytical-chemistry', free: true },
      { title: 'Instrumental Analysis', platform: 'MIT OpenCourseWare', url: 'https://ocw.mit.edu/courses/chemistry/', free: true }
    ],
    youtube: [
      { title: 'HPLC — Theory and Practice', channel: 'Analytical Chemistry', url: 'https://www.youtube.com/results?search_query=HPLC+theory+practice' },
      { title: 'UV-Vis Spectroscopy in Pharmacy', channel: 'Pharma Education', url: 'https://www.youtube.com/results?search_query=UV-Vis+spectroscopy+pharmacy' }
    ],
    websites: [
      { title: 'Spectroscopy Solutions', url: 'https://www.spectroscopynow.com/', description: 'Spectroscopy techniques and applications' },
      { title: 'AOAC International', url: 'https://www.aoac.org/', description: 'Analytical method standards' }
    ]
  },

  'pharmaceutics-ii': {
    books: [
      { title: 'Aulton\'s Pharmaceutics: The Design and Manufacture of Medicines', author: 'Kevin Taylor', year: 2017, isbn: '978-0702074141', sciHub: `${SCIHUB}/aultons-pharmaceutics` },
      { title: 'Controlled Drug Delivery: Fundamentals and Applications', author: 'Naheed Chawla', year: 2019, isbn: '978-1498723626', sciHub: `${SCIHUB}/controlled-drug-delivery` },
      { title: 'Pharmaceutical Nanotechnology', author: 'Cristina F. da Costa', year: 2018, isbn: '978-3319702728', sciHub: `${SCIHUB}/pharma-nanotechnology` }
    ],
    courses: [
      { title: 'Advanced Drug Delivery Systems', platform: 'Coursera', url: 'https://www.coursera.org/learn/drug-delivery', free: true },
      { title: 'Nanotechnology in Medicine', platform: 'edX', url: 'https://www.edx.org/learn/nanotechnology', free: true }
    ],
    youtube: [
      { title: 'Controlled Release Drug Delivery', channel: 'Pharmacy Student Guide', url: 'https://www.youtube.com/results?search_query=controlled+release+drug+delivery' },
      { title: 'Biopharmaceutics — Dissolution and Bioavailability', channel: 'Pharma Education', url: 'https://www.youtube.com/results?search_query=biopharmaceutics+dissolution+bioavailability' }
    ],
    websites: [
      { title: 'Nanotechnology in Drug Delivery', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3999868/', description: 'Review of nanotechnology in drug delivery' },
      { title: 'FDA — Nanotechnology', url: 'https://www.fda.gov/science-research/nanotechnology', description: 'FDA guidance on nanotechnology products' }
    ]
  },

  'pharmacognosy': {
    books: [
      { title: 'Pharmacognosy and Phytochemistry', author: 'Vinod Rangari', year: 2018, isbn: '978-8176221459', sciHub: `${SCIHUB}/pharmacognosy-phytochemistry` },
      { title: 'Pharmacognosy: Fundamentals and Applications', author: 'Andrea Mattei', year: 2017, isbn: '978-3319609362', sciHub: `${SCIHUB}/pharmacognosy-fundamentals` },
      { title: 'Natural Products in the Oral Cavity', author: 'Various Authors', year: 2019, isbn: '978-3030128029', sciHub: `${SCIHUB}/natural-products-oral` }
    ],
    courses: [
      { title: 'Pharmacognosy', platform: 'Coursera', url: 'https://www.coursera.org/learn/pharmacognosy', free: true },
      { title: 'Natural Products Chemistry', platform: 'edX', url: 'https://www.edx.org/learn/natural-products', free: true }
    ],
    youtube: [
      { title: 'Pharmacognosy — Medicinal Plants', channel: 'Pharmacy Lectures', url: 'https://www.youtube.com/results?search_query=pharmacognosy+medicinal+plants' },
      { title: 'Natural Products in Dentistry', channel: 'Dental Research', url: 'https://www.youtube.com/results?search_query=natural+products+dentistry' }
    ],
    websites: [
      { title: 'NAPRALERT', url: 'https://naosm.iit.edu/', description: 'Natural product database' },
      { title: 'Herbal Medicine — NCCIH', url: 'https://www.nccih.nih.gov/health/herbal-products', description: 'NIH herbal medicine information' }
    ]
  },

  // ─── YEAR 4 ─────────────────────────────────────────────────────────────
  'pharmacology-ii': {
    books: [
      { title: 'Rang and Dale\'s Pharmacology', author: 'James M. Ritter', year: 2020, isbn: '978-0702074486', sciHub: `${SCIHUB}/rang-dale-pharmacology` },
      { title: 'Brenner and Rector\'s The Kidney', author: 'Glenn M. Chertow', year: 2019, isbn: '978-0323449878', sciHub: `${SCIHUB}/brenner-kidney` },
      { title: 'Burray\'s Dental Pharmacology and Therapeutics', author: 'Derek Richards', year: 2018, isbn: '978-0702078026', sciHub: `${SCIHUB}/burray-dental-pharma` }
    ],
    courses: [
      { title: 'Advanced Pharmacology', platform: 'Coursera', url: 'https://www.coursera.org/learn/advanced-pharmacology', free: true },
      { title: 'Clinical Pharmacology for Dentistry', platform: 'Khan Academy', url: 'https://www.khanacademy.org/science/biology/human-biology/pharmacology', free: true }
    ],
    youtube: [
      { title: 'Medical Emergencies in Dental Practice', channel: 'Dental Education', url: 'https://www.youtube.com/results?search_query=medical+emergencies+dental+practice' },
      { title: 'Anticoagulants and Dental Surgery', channel: 'Dental Board Reviews', url: 'https://www.youtube.com/results?search_query=anticoagulants+dental+surgery' }
    ],
    websites: [
      { title: 'BNF (British National Formulary)', url: 'https://bnf.nice.org.uk/', description: 'Comprehensive drug reference' },
      { title: 'PubMed', url: 'https://pubmed.ncbi.nlm.nih.gov/', description: 'Clinical pharmacology literature' }
    ]
  },

  'pharmaceutical-technology': {
    books: [
      { title: 'Pharmaceutical Process Development', author: 'Moji C. Adeyeye', year: 2017, isbn: '978-1439837412', sciHub: `${SCIHUB}/pharma-process-dev` },
      { title: 'Pharmaceutical Manufacturing Handbook', author: 'Lawrence L. Augsburger', year: 2019, isbn: '978-1574448351', sciHub: `${SCIHUB}/pharma-manufacturing` }
    ],
    courses: [
      { title: 'Pharmaceutical Manufacturing', platform: 'edX', url: 'https://www.edx.org/learn/pharmaceutical', free: true },
      { title: 'GMP and Quality Assurance', platform: 'Udemy', url: 'https://www.udemy.com/course/gmp-quality-assurance/', free: false }
    ],
    youtube: [
      { title: 'Tablet Manufacturing Process — Complete', channel: 'Pharma Education', url: 'https://www.youtube.com/results?search_query=tablet+manufacturing+complete' },
      { title: 'GMP in Pharmaceutical Manufacturing', channel: 'Quality Management', url: 'https://www.youtube.com/results?search_query=GMP+pharmaceutical+manufacturing' }
    ],
    websites: [
      { title: 'WHO GMP Guidelines', url: 'https://www.who.int/publications/i/item/who-good-manufacturing-practices-for-pharmaceutical-products', description: 'WHO Good Manufacturing Practice guidelines' },
      { title: 'FDA Guidance Documents', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents', description: 'FDA pharmaceutical manufacturing guidance' }
    ]
  },

  'toxicology': {
    books: [
      { title: 'Casarett and Doull\'s Toxicology: The Basic Science of Poisons', author: 'Curtis D. Klaassen', year: 2019, isbn: '978-1259863745', sciHub: `${SCIHUB}/casarett-toxicology` },
      { title: 'Dental Materials Toxicology', author: 'J. Willmert', year: 2018, isbn: '978-3319702728', sciHub: `${SCIHUB}/dental-toxicology` }
    ],
    courses: [
      { title: 'Introduction to Toxicology', platform: 'Coursera', url: 'https://www.coursera.org/learn/toxicology', free: true },
      { title: 'Environmental and Dental Toxicology', platform: 'edX', url: 'https://www.edx.org/learn/toxicology', free: true }
    ],
    youtube: [
      { title: 'Dental Material Toxicity — Mercury, BPA', channel: 'Dental Toxicology', url: 'https://www.youtube.com/results?search_query=dental+material+toxicity+mercury+BPA' },
      { title: 'Occupational Safety in Dental Practice', channel: 'Dental Safety', url: 'https://www.youtube.com/results?search_query=occupational+safety+dental+practice' }
    ],
    websites: [
      { title: 'NIEHS — Environmental Health', url: 'https://www.niehs.nih.gov/', description: 'National Institute of Environmental Health Sciences' },
      { title: 'TOXNET', url: 'https://toxnet.nlm.nih.gov/', description: 'Toxicology data network' }
    ]
  },

  'clinical-pharmacy-patient-care': {
    books: [
      { title: 'Comprehensive Patient Care in Pharmacy', author: 'Robert J. Brigali', year: 2019, isbn: '978-1587161933', sciHub: `${SCIHUB}/patient-care-pharmacy` },
      { title: 'Applied Therapeutics: The Clinical Use of Drugs', author: 'Alice L. Fong', year: 2018, isbn: '978-1496302960', sciHub: `${SCIHUB}/applied-therapeutics` }
    ],
    courses: [
      { title: 'Clinical Pharmacy Practice', platform: 'Coursera', url: 'https://www.coursera.org/learn/clinical-pharmacy', free: true },
      { title: 'Patient Communication Skills', platform: 'edX', url: 'https://www.edx.org/learn/communication', free: true }
    ],
    youtube: [
      { title: 'Patient Counseling in Pharmacy', channel: 'Pharmacy Practice', url: 'https://www.youtube.com/results?search_query=patient+counseling+pharmacy' },
      { title: 'Medication Therapy Management', channel: 'Clinical Pharmacy', url: 'https://www.youtube.com/results?search_query=medication+therapy+management' }
    ],
    websites: [
      { title: 'ASHP — Pharmacy Practice', url: 'https://www.ashp.org/pharmacy-practice', description: 'American Society of Health-System Pharmacists practice guidelines' },
      { title: 'RxFiles', url: 'https://www.rxfiles.ca/', description: 'Evidence-based drug therapy information' }
    ]
  },

  'pharmacotherapy': {
    books: [
      { title: 'Therapeutic Use of Drugs in Dentistry', author: 'Gunnar Bengtsson', year: 2019, isbn: '978-0702078026', sciHub: `${SCIHUB}/therapeutic-drugs-dental` },
      { title: 'Applied Therapeutics: The Clinical Use of Drugs', author: 'Alice L. Fong', year: 2018, isbn: '978-1496302960', sciHub: `${SCIHUB}/applied-therapeutics` },
      { title: 'Pharmacotherapy: A Pathophysiologic Approach', author: 'John T. DiPiro', year: 2020, isbn: '978-1260019506', sciHub: `${SCIHUB}/dipiro-pharmacotherapy` }
    ],
    courses: [
      { title: 'Clinical Pharmacotherapy', platform: 'Coursera', url: 'https://www.coursera.org/learn/pharmacotherapy', free: true },
      { title: 'Evidence-Based Medicine', platform: 'edX', url: 'https://www.edx.org/learn/evidence-based-medicine', free: true }
    ],
    youtube: [
      { title: 'Antibiotic Prescribing in Dental Infections', channel: 'Dental Pharmacology', url: 'https://www.youtube.com/results?search_query=antibiotic+prescribing+dental+infections' },
      { title: 'Pain Management in Dentistry', channel: 'Dental Board Reviews', url: 'https://www.youtube.com/results?search_query=pain+management+dentistry' }
    ],
    websites: [
      { title: 'ADA — Antibiotic Prophylaxis', url: 'https://www.ada.org/resources/practice/practice-management/infection-control', description: 'ADA guidelines for antibiotic prophylaxis' },
      { title: 'UpToDate', url: 'https://www.uptodate.com/', description: 'Clinical decision support resource' }
    ]
  },

  // ─── YEAR 5 ─────────────────────────────────────────────────────────────
  'hospital-community-pharmacy': {
    books: [
      { title: 'Community Pharmacy Practice', author: 'Robert Quigley', year: 2019, isbn: '978-1587161933', sciHub: `${SCIHUB}/community-pharmacy` },
      { title: 'Hospital Pharmacy and Clinical Pharmacy Services', author: 'Dennis Purcell', year: 2018, isbn: '978-0702078026', sciHub: `${SCIHUB}/hospital-pharmacy` }
    ],
    courses: [
      { title: 'Clinical Pharmacy Rotations', platform: 'Coursera', url: 'https://www.coursera.org/learn/clinical-pharmacy', free: true },
      { title: 'Pharmacy Practice Management', platform: 'edX', url: 'https://www.edx.org/learn/pharmacy', free: true }
    ],
    youtube: [
      { title: 'Community Pharmacy Dispensing', channel: 'Pharmacy Practice', url: 'https://www.youtube.com/results?search_query=community+pharmacy+dispensing' },
      { title: 'Hospital Pharmacy Operations', channel: 'Clinical Pharmacy', url: 'https://www.youtube.com/results?search_query=hospital+pharmacy+operations' }
    ],
    websites: [
      { title: 'FIP — Pharmacy Education', url: 'https://www.fip.org/education', description: 'International pharmacy education resources' },
      { title: 'Pharmacy Times', url: 'https://www.pharmacytimes.com/', description: 'Pharmacy practice news and clinical updates' }
    ]
  },

  'pharmacovigilance-drug-safety': {
    books: [
      { title: 'Meyler\'s Side Effects of Drugs', author: 'Jeffrey K. Aronson', year: 2019, isbn: '978-0444639509', sciHub: `${SCIHUB}/meylers-side-effects` },
      { title: 'Pharmacovigilance', author: 'Raiu Rane', year: 2018, isbn: '978-1118984734', sciHub: `${SCIHUB}/pharmacovigilance` }
    ],
    courses: [
      { title: 'Pharmacovigilance — Drug Safety', platform: 'Coursera', url: 'https://www.coursera.org/learn/pharmacovigilance', free: true },
      { title: 'Drug Safety and Risk Management', platform: 'edX', url: 'https://www.edx.org/learn/drug-safety', free: true }
    ],
    youtube: [
      { title: 'Pharmacovigilance — ADR Reporting', channel: 'Drug Safety', url: 'https://www.youtube.com/results?search_query=pharmacovigilance+ADR+reporting' },
      { title: 'Drug Safety Monitoring', channel: 'Clinical Pharmacy', url: 'https://www.youtube.com/results?search_query=drug+safety+monitoring' }
    ],
    websites: [
      { title: 'WHO Uppsala Monitoring Centre', url: 'https://who-umc.org/', description: 'Global ADR reporting centre' },
      { title: 'FDA MedWatch', url: 'https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program', description: 'FDA adverse event reporting' }
    ]
  },

  'pharmacy-ethics-law': {
    books: [
      { title: 'Pharmacy Practice and the Law', author: 'David B. Brushwood', year: 2019, isbn: '978-1284142143', sciHub: `${SCIHUB}/pharmacy-practice-law` },
      { title: 'Pharmaceutical Ethics', author: 'Raanaas', year: 2018, isbn: '978-3319702728', sciHub: `${SCIHUB}/pharma-ethics` }
    ],
    courses: [
      { title: 'Pharmacy Ethics and Law', platform: 'Coursera', url: 'https://www.coursera.org/learn/pharmacy-ethics', free: true },
      { title: 'Healthcare Ethics', platform: 'edX', url: 'https://www.edx.org/learn/ethics', free: true }
    ],
    youtube: [
      { title: 'Pharmacy Ethics — Case Studies', channel: 'Ethics in Pharmacy', url: 'https://www.youtube.com/results?search_query=pharmacy+ethics+case+studies' },
      { title: 'Controlled Substance Regulations', channel: 'Pharmacy Law', url: 'https://www.youtube.com/results?search_query=controlled+substance+regulations+pharmacy' }
    ],
    websites: [
      { title: 'DEA — Controlled Substances', url: 'https://www.deadiversion.usdoj.gov/', description: 'Drug Enforcement Administration regulations' },
      { title: 'FIP — Pharmacy Ethics', url: 'https://www.fip.org/pharmacy-ethics', description: 'International pharmacy ethics guidelines' }
    ]
  },

  'bachelor-thesis-dentistry': {
    books: [
      { title: 'How to Write a Thesis', author: 'Umberto Eco', year: 2019, isbn: '978-0262533393', sciHub: `${SCIHUB}/how-to-write-thesis` },
      { title: 'Research Methodology in Pharmacy', author: 'Various Authors', year: 2018, isbn: '978-3319702728', sciHub: `${SCIHUB}/research-methodology-pharmacy` }
    ],
    courses: [
      { title: 'Academic Writing and Research', platform: 'Coursera', url: 'https://www.coursera.org/learn/academic-writing', free: true },
      { title: 'Statistics for Research', platform: 'edX', url: 'https://www.edx.org/learn/statistics', free: true }
    ],
    youtube: [
      { title: 'How to Write a Research Thesis', channel: 'Academic Writing', url: 'https://www.youtube.com/results?search_query=how+to+write+research+thesis' },
      { title: 'Thesis Defense Tips', channel: 'Academic Success', url: 'https://www.youtube.com/results?search_query=thesis+defense+tips' }
    ],
    websites: [
      { title: 'Google Scholar', url: 'https://scholar.google.com/', description: 'Academic literature search engine' },
      { title: 'Mendeley — Reference Manager', url: 'https://www.mendeley.com/', description: 'Reference management and academic networking' }
    ]
  },

  'pharmacy-management-economics': {
    books: [
      { title: 'Pharmacy Management and Leadership', author: 'Robert P. Navarro', year: 2019, isbn: '978-1587161933', sciHub: `${SCIHUB}/pharmacy-management` },
      { title: 'Health Economics and Pharmacoeconomics', author: 'Michael Drummond', year: 2018, isbn: '978-0198738220', sciHub: `${SCIHUB}/health-economics` }
    ],
    courses: [
      { title: 'Health Economics', platform: 'Coursera', url: 'https://www.coursera.org/learn/health-economics', free: true },
      { title: 'Pharmacy Business Management', platform: 'edX', url: 'https://www.edx.org/learn/pharmacy-management', free: true }
    ],
    youtube: [
      { title: 'Pharmacy Business Management', channel: 'Pharmacy Entrepreneurship', url: 'https://www.youtube.com/results?search_query=pharmacy+business+management' },
      { title: 'Pharmacoeconomics — Cost-Benefit Analysis', channel: 'Health Economics', url: 'https://www.youtube.com/results?search_query=pharmacoeconomics+cost+benefit' }
    ],
    websites: [
      { title: 'ISPOR — Pharmacoeconomics', url: 'https://www.ispor.org/', description: 'International Society for Pharmacoeconomics and Outcomes Research' },
      { title: 'WHO — Essential Medicines', url: 'https://www.who.int/health-topics/medicines', description: 'WHO essential medicines list and policy' }
    ]
  }
};
