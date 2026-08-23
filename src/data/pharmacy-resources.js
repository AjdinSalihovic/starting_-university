// ═══════════════════════════════════════════════════════════════════════════════
// Pharmacy — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const PHARMACY_SUBJECT_RESOURCES = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "general-chemistry-pharm": {
    books: [
      { title: "Chemistry: The Central Science", author: "Brown, LeMay", year: "14th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "The standard general chemistry textbook" },
      { title: "Pharmaceutical Chemistry", author: "Aulton", year: "4th Ed, 2013", sciHub: `${SCIHUB}/10.1016/`, description: "Chemistry applied to pharmaceutical sciences" }
    ],
    freeCourses: [
      { name: "General Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", level: "Beginner", description: "Complete general chemistry course" },
      { name: "Chemistry", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/", level: "Intermediate", description: "MIT chemistry course with lectures" }
    ],
    youtube: [
      { name: "Tyler DeWitt", url: "https://www.youtube.com/@tylerdewitt", description: "Makes chemistry fun and accessible" },
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Problem-solving videos for chemistry" }
    ],
    websites: [
      { name: "ChemLibreTexts", url: "https://chem.libretexts.org/", description: "Open-access chemistry textbooks" },
      { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Chemical compound database" }
    ]
  },
  "general-biology-pharm": {
    books: [
      { title: "Campbell Biology", author: "Urry, Cain", year: "12th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "The gold standard for biology" },
      { title: "Molecular Biology of the Cell", author: "Alberts et al.", year: "7th Ed, 2022", sciHub: `${SCIHUB}/10.1201/`, description: "Comprehensive cell biology reference" }
    ],
    freeCourses: [
      { name: "Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology", level: "Beginner", description: "Complete biology video course" },
      { name: "MIT Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-01sc-introductory-biology-fall-2011/", level: "Intermediate", description: "MIT introductory biology" }
    ],
    youtube: [
      { name: "Amoeba Sisters", url: "https://www.youtube.com/@AmoebaSisters", description: "Fun biology animations" },
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed biology lectures" }
    ],
    websites: [
      { name: "Learn.Genetics", url: "https://learn.genetics.utah.edu/", description: "Interactive biology learning" },
      { name: "Biology LibreTexts", url: "https://bio.libretexts.org/", description: "Open-access biology textbook" }
    ]
  },
  "math-pharm": {
    books: [
      { title: "Pharmaceutical Calculations", author: "Ansel", year: "16th Ed, 2020", sciHub: null, description: "The standard pharmacy calculations text" }
    ],
    freeCourses: [
      { name: "Statistics", platform: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", level: "Beginner", description: "Statistics for pharmacy" }
    ],
    youtube: [
      { name: "Pharmacy Calculations", url: "https://www.youtube.com/results?search_query=pharmacy+calculations+tutorial", description: "Pharmacy calculation tutorials" }
    ],
    websites: [
      { name: "RxCalc", url: "https://www.rncalculator.com/", description: "Pharmacy calculation practice" }
    ]
  },
  "physics-pharm": {
    books: [
      { title: "Physics for the Life Sciences", author: "Zottola", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Physics applied to biological/pharmaceutical sciences" }
    ],
    freeCourses: [
      { name: "Physics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics", level: "Beginner", description: "Free physics video lessons" }
    ],
    youtube: [
      { name: "MinutePhysics", url: "https://www.youtube.com/@minutephysics", description: "Clear physics explanations" }
    ],
    websites: [
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations" }
    ]
  },
  "organic-chemistry-pharm": {
    books: [
      { title: "Organic Chemistry", author: "Clayden, Greeves, Warren", year: "2nd Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "Best modern organic chemistry text" },
      { title: "The Organic Chemistry of Drug Design", author: "Silverman", year: "2nd Ed, 2004", sciHub: `${SCIHUB}/10.1016/`, description: "Organic chemistry applied to drug design" }
    ],
    freeCourses: [
      { name: "Organic Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/organic-chemistry", level: "Intermediate", description: "Organic chemistry video course" }
    ],
    youtube: [
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Organic chemistry problem solving" },
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear organic chemistry tutorials" }
    ],
    websites: [
      { name: "Organic Chemistry Portal", url: "https://www.organic-chemistry.org/", description: "Named reactions database" },
      { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Drug compound structures" }
    ]
  },
  "latin-greek-pharm": {
    books: [
      { title: "Medical Terminology for Health Professions", author: "Ehrlich", year: "9th Ed, 2020", sciHub: null, description: "Comprehensive medical terminology" }
    ],
    freeCourses: [
      { name: "Medical Terminology", platform: "Coursera", url: "https://www.coursera.org/learn/medical-terminology", level: "Beginner", description: "Medical terminology course" }
    ],
    youtube: [
      { name: "Medical Terminology", url: "https://www.youtube.com/results?search_query=medical+terminology+pharmacy", description: "Medical terminology tutorials" }
    ],
    websites: [
      { name: "MedTerms", url: "https://www.medterms.com/", description: "Medical terminology dictionary" }
    ]
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "anatomy-pharm": {
    books: [
      { title: "Gray's Anatomy for Students", author: "Drake", year: "4th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Student-friendly anatomy text" },
      { title: "Moore's Clinically Oriented Anatomy", author: "Moore", year: "9th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical anatomy with pharmaceutical correlations" }
    ],
    freeCourses: [
      { name: "Anatomy", platform: "Khan Academy", url: "https://www.khanacademy.org/science/human-biology/human-anatomy-and-physiology", level: "Intermediate", description: "Human anatomy video lessons" }
    ],
    youtube: [
      { name: "Anatomy Zone", url: "https://www.youtube.com/@AnatomyZone", description: "3D anatomy video tutorials" },
      { name: "Kenhub", url: "https://www.youtube.com/@kenhub", description: "Anatomy tutorials with quizzes" }
    ],
    websites: [
      { name: "Kenhub", url: "https://www.kenhub.com/", description: "Anatomy articles and quizzes" },
      { name: "Visible Body", url: "https://www.visiblebody.com/", description: "3D anatomy reference" }
    ]
  },
  "biochemistry-pharm": {
    books: [
      { title: "Lehninger Principles of Biochemistry", author: "Nelson, Cox", year: "8th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "The standard biochemistry text" },
      { title: "Harper's Illustrated Biochemistry", author: "Rodwell", year: "32nd Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical biochemistry with drug correlations" }
    ],
    freeCourses: [
      { name: "Biochemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/chemistry--of-life", level: "Intermediate", description: "Biochemistry video lessons" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed biochemistry lectures" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Biochemistry illustrations" }
    ],
    websites: [
      { name: "RCSB PDB", url: "https://www.rcsb.org/", description: "Protein Data Bank — drug target structures" },
      { name: "BRENDA", url: "https://www.brenda-enzymes.org/", description: "Enzyme database — drug targets" }
    ]
  },
  "pharmaceutical-chemistry": {
    books: [
      { title: "Pharmaceutical Chemistry: Drug Synthesis", author: "Wells", year: "2008", sciHub: `${SCIHUB}/10.1016/`, description: "Drug synthesis and quality control" },
      { title: "Remington: The Science and Practice of Pharmacy", author: "Various", year: "23rd Ed, 2020", sciHub: null, description: "The pharmacist's bible — comprehensive reference" }
    ],
    freeCourses: [
      { name: "Pharmaceutical Chemistry", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL pharmaceutical chemistry lectures" }
    ],
    youtube: [
      { name: "Pharmaceutical Chemistry", url: "https://www.youtube.com/results?search_query=pharmaceutical+chemistry+lecture", description: "Pharmaceutical chemistry lectures" }
    ],
    websites: [
      { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Chemical compound database" },
      { name: "Pharmacopoeia Online", url: "https://www.edqm.eu/", description: "European Pharmacopoeia" }
    ]
  },
  "physiology-pharm": {
    books: [
      { title: "Guyton and Hall Textbook of Medical Physiology", author: "Hall", year: "14th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "The standard physiology text" },
      { title: "Medical Physiology (Boron & Boulpaep)", author: "Boron", year: "3rd Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive with clinical correlations" }
    ],
    freeCourses: [
      { name: "Physiology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/human-biology/human-physiology", level: "Intermediate", description: "Human physiology video lessons" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed physiology lectures" },
      { name: "Osmosis", url: "https://www.youtube.com/@osaborka", description: "Medical and physiology tutorials" }
    ],
    websites: [
      { name: "Osmosis", url: "https://www.osmosis.org/", description: "Medical education platform" },
      { name: "PhysiologyWeb", url: "https://www.physiologyweb.com/", description: "Physiology reference and tutorials" }
    ]
  },
  "pharmaceutics-1": {
    books: [
      { title: "Pharmaceutics: The Science of Dosage Form Design", author: "Aulton", year: "4th Ed, 2013", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive pharmaceutics text" },
      { title: "Martin's Physical Pharmacy", author: "Sinko", year: "6th Ed, 2011", sciHub: `${SCIHUB}/10.1016/`, description: "Physical pharmacy and dosage form science" }
    ],
    freeCourses: [
      { name: "Pharmaceutics", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL pharmaceutics lectures" }
    ],
    youtube: [
      { name: "Pharmaceutics Tutorials", url: "https://www.youtube.com/results?search_query=pharmaceutics+dosage+forms+tutorial", description: "Dosage form and formulation tutorials" }
    ],
    websites: [
      { name: "USP-NF", url: "https://www.uspnf.com/", description: "US Pharmacopeia — official standards" },
      { name: "Pharmaceutical Technology", url: "https://www.pharmaceutical-technology.com/", description: "Industry formulation resources" }
    ]
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "pharmacology-1": {
    books: [
      { title: "Rang & Dale's Pharmacology", author: "Rang et al.", year: "10th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "The standard pharmacology text" },
      { title: "Goodman & Gilman's", author: "Brunton et al.", year: "14th Ed, 2022", sciHub: `${SCIHUB}/10.1016/`, description: "The pharmacological bible" },
      { title: "Katzung's Basic & Clinical Pharmacology", author: "Katzung", year: "15th Ed, 2022", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive with clinical emphasis" }
    ],
    freeCourses: [
      { name: "Pharmacology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/human-biology/pharmacology", level: "Intermediate", description: "Pharmacology video lessons" },
      { name: "Pharmacology", platform: "Coursera", url: "https://www.coursera.org/learn/pharmacology", level: "Intermediate", description: "Pharmacology course from top universities" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed pharmacology lectures" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Pharmacology illustrations" }
    ],
    websites: [
      { name: "PharmGKB", url: "https://www.pharmgkb.org/", description: "Pharmacogenomics knowledge base" },
      { name: "RxList", url: "https://www.rxlist.com/", description: "Drug information and references" }
    ],
    apps: [
      { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference and interaction checker" }
    ]
  },
  "microbiology-pharm": {
    books: [
      { title: "Brock Biology of Microorganisms", author: "Madigan et al.", year: "16th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "The standard microbiology text" },
      { title: "Jawetz Medical Microbiology", author: "Brooks et al.", year: "28th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Medical microbiology for pharmacy" }
    ],
    freeCourses: [
      { name: "Microbiology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/human-biology/immunology", level: "Intermediate", description: "Microbiology and immunology" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Microbiology and immunology lectures" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Microbiology illustrations" }
    ],
    websites: [
      { name: "ASM MicrobeLibrary", url: "https://www.microbelibrary.org/", description: "Microbiology teaching resources" },
      { name: "CDC Antibiotics", url: "https://www.cdc.gov/antibiotic-use/", description: "Antibiotic stewardship resources" }
    ]
  },
  "medicinal-chemistry": {
    books: [
      { title: "Medicinal Chemistry: The Drug Designer's Approach", author: "Wermuth", year: "2008", sciHub: `${SCIHUB}/10.1016/`, description: "Drug design and SAR" },
      { title: "Foye's Principles of Medicinal Chemistry", author: "Lemke", year: "8th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive medicinal chemistry" }
    ],
    freeCourses: [
      { name: "Drug Design", platform: "Coursera", url: "https://www.coursera.org/learn/drug-discovery", level: "Intermediate", description: "Drug discovery and design course" }
    ],
    youtube: [
      { name: "Medicinal Chemistry", url: "https://www.youtube.com/results?search_query=medicinal+chemistry+SAR+tutorial", description: "Medicinal chemistry tutorials" }
    ],
    websites: [
      { name: "ChEMBL", url: "https://www.ebi.ac.uk/chembl/", description: "Drug bioactivity database" },
      { name: "DrugBank", url: "https://go.drugbank.com/", description: "Comprehensive drug information" }
    ]
  },
  "pharmaceutical-analysis": {
    books: [
      { title: "Pharmaceutical Analysis", author: "Sethi", year: "4th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Analytical methods for drug testing" },
      { title: "Principles of Instrumental Analysis", author: "Skoog", year: "7th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Instrumental analysis reference" }
    ],
    freeCourses: [
      { name: "Analytical Chemistry", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/5-310-laboratory-chemistry-fall-2012/", level: "Intermediate", description: "MIT analytical chemistry" }
    ],
    youtube: [
      { name: "HPLC Tutorials", url: "https://www.youtube.com/results?search_query=HPLC+tutorial+pharmaceutical", description: "HPLC and analytical method tutorials" }
    ],
    websites: [
      { name: "Agilent Education", url: "https://www.agilent.com/en-us/education", description: "HPLC and analytical resources" },
      { name: "Pharmacopoeia Online", url: "https://www.edqm.eu/", description: "Official analytical methods" }
    ]
  },
  "pharmaceutics-2": {
    books: [
      { title: "Biopharmaceutics and Clinical Pharmacokinetics", author: "Shargel", year: "4th Ed, 2005", sciHub: `${SCIHUB}/10.1016/`, description: "Biopharmaceutics and drug delivery" },
      { title: "Controlled Drug Delivery", author: "Kwon", year: "2013", sciHub: `${SCIHUB}/10.1016/`, description: "Advanced drug delivery systems" }
    ],
    freeCourses: [
      { name: "Drug Delivery", platform: "Coursera", url: "https://www.coursera.org/learn/drug-delivery", level: "Intermediate", description: "Drug delivery systems course" }
    ],
    youtube: [
      { name: "Drug Delivery", url: "https://www.youtube.com/results?search_query=drug+delivery+systems+controlled+release", description: "Drug delivery and controlled release tutorials" }
    ],
    websites: [
      { name: "FDA BE", url: "https://www.fda.gov/drugs/development-approval-process-drugs/bioequivalence-guidances", description: "FDA bioequivalence guidelines" }
    ]
  },
  "pharmacognosy": {
    books: [
      { title: "Pharmacognosy and Phytochemistry", author: "Evans", year: "3rd Ed, 2009", sciHub: `${SCIHUB}/10.1016/`, description: "Natural products in pharmacy" },
      { title: "Trease and Evans' Pharmacognosy", author: "Evans", year: "16th Ed, 2009", sciHub: `${SCIHUB}/10.1016/`, description: "Classic pharmacognosy text" }
    ],
    freeCourses: [
      { name: "Pharmacognosy", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL pharmacognosy lectures" }
    ],
    youtube: [
      { name: "Pharmacognosy", url: "https://www.youtube.com/results?search_query=pharmacognosy+alkaloids+lecture", description: "Pharmacognosy and natural products lectures" }
    ],
    websites: [
      { name: "WHO Herbal", url: "https://www.who.int/publications/i/item/9789241549899", description: "WHO medicinal plant monographs" },
      { name: "NAPRALERT", url: "http://napralert.org/", description: "Natural product database" }
    ]
  },

  // ═══ YEAR 4 ═════════════════════════════════════════════════════════════════
  "pharmacology-2": {
    books: [
      { title: "Rang & Dale's Pharmacology", author: "Rang et al.", year: "10th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive pharmacology" },
      { title: "Pharmacotherapy: A Pathophysiologic Approach", author: "DiPiro", year: "12th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical pharmacotherapy reference" }
    ],
    freeCourses: [
      { name: "Clinical Pharmacology", platform: "Coursera", url: "https://www.coursera.org/learn/clinical-pharmacology", level: "Advanced", description: "Clinical pharmacology course" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Clinical pharmacology lectures" }
    ],
    websites: [
      { name: "Micromedex", url: "https://www.micromedexsolutions.com/", description: "Clinical drug information" },
      { name: "UpToDate", url: "https://www.uptodate.com/", description: "Evidence-based clinical resource" }
    ],
    apps: [
      { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference and interactions" },
      { name: "Medscape", platform: "Android/iOS", price: "Free", description: "Clinical drug information" }
    ]
  },
  "pharmaceutical-technology": {
    books: [
      { title: "Remington: The Science and Practice of Pharmacy", author: "Various", year: "23rd Ed, 2020", sciHub: null, description: "The pharmacist's comprehensive reference" }
    ],
    freeCourses: [
      { name: "Pharmaceutical Manufacturing", platform: "NPTEL", url: "https://nptel.ac.in/", level: "Intermediate", description: "NPTEL pharmaceutical technology lectures" }
    ],
    youtube: [
      { name: "Pharmaceutical Manufacturing", url: "https://www.youtube.com/results?search_query=tablet+manufacturing+GMP+pharmaceutical", description: "Manufacturing process tutorials" }
    ],
    websites: [
      { name: "FDA GMP", url: "https://www.fda.gov/drugs/", description: "FDA GMP regulations" },
      { name: "ISPE", url: "https://ispe.org/", description: "Pharmaceutical engineering resources" }
    ]
  },
  "toxicology": {
    books: [
      { title: "Casarett and Doull's Toxicology", author: "Klaassen", year: "9th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "The standard toxicology reference" },
      { title: "Poisoning and Drug Overdose", author: "Olson", year: "7th Ed, 2018", sciHub: null, description: "Clinical toxicology and emergency management" }
    ],
    freeCourses: [
      { name: "Toxicology", platform: "Coursera", url: "https://www.coursera.org/learn/toxicology", level: "Intermediate", description: "Toxicology fundamentals" }
    ],
    youtube: [
      { name: "Toxicology", url: "https://www.youtube.com/results?search_query=toxicology+poisoning+antidote+tutorial", description: "Toxicology lectures and case studies" }
    ],
    websites: [
      { name: "Poison Control", url: "https://www.poison.org/", description: "Poison control center resources" },
      { name: "TOXNET", url: "https://toxnet.nlm.nih.gov/", description: "NIH toxicology database" }
    ]
  },
  "clinical-pharmacy": {
    books: [
      { title: "Clinical Pharmacy and Therapeutics", author: "Walker, Whittlesea", year: "6th Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical pharmacy practice" },
      { title: "Applied Therapeutics", author: "Koda-Kimble", year: "11th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical use of drugs" }
    ],
    freeCourses: [
      { name: "Clinical Pharmacy", platform: "Coursera", url: "https://www.coursera.org/learn/clinical-pharmacy", level: "Advanced", description: "Clinical pharmacy practice course" }
    ],
    youtube: [
      { name: "Clinical Pharmacy", url: "https://www.youtube.com/results?search_query=clinical+pharmacy+patient+counseling+tutorial", description: "Clinical pharmacy practice tutorials" }
    ],
    websites: [
      { name: "UpToDate", url: "https://www.uptodate.com/", description: "Evidence-based clinical resource" },
      { name: "ASHP", url: "https://www.ashp.org/", description: "American Society of Health-System Pharmacists" }
    ]
  },
  "pharmacotherapy": {
    books: [
      { title: "Pharmacotherapy: A Pathophysiologic Approach", author: "DiPiro", year: "12th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Evidence-based pharmacotherapy" },
      { title: "Applied Therapeutics", author: "Koda-Kimble", year: "11th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical drug therapy reference" }
    ],
    freeCourses: [
      { name: "Therapeutics", platform: "Coursera", url: "https://www.coursera.org/learn/therapeutics", level: "Advanced", description: "Pharmacotherapy course" }
    ],
    youtube: [
      { name: "Pharmacotherapy", url: "https://www.youtube.com/results?search_query=pharmacotherapy+disease+management+lecture", description: "Pharmacotherapy lectures by disease" }
    ],
    websites: [
      { name: "NICE Guidelines", url: "https://www.nice.org.uk/guidance", description: "Clinical practice guidelines" },
      { name: "ADA Standards", url: "https://diabetes.org/", description: "Diabetes treatment guidelines" }
    ]
  },

  // ═══ YEAR 5 ═════════════════════════════════════════════════════════════════
  "pharmacy-practice": {
    books: [
      { title: "Remington: The Science and Practice of Pharmacy", author: "Various", year: "23rd Ed, 2020", sciHub: null, description: "The pharmacist's comprehensive reference" }
    ],
    freeCourses: [
      { name: "Pharmacy Practice", platform: "FIP", url: "https://www.fip.org/pharmacy-practice", level: "Advanced", description: "FIP pharmacy practice resources" }
    ],
    youtube: [
      { name: "Pharmacy Practice", url: "https://www.youtube.com/results?search_query=pharmacy+practice+dispensing+counseling", description: "Pharmacy practice tutorials" }
    ],
    websites: [
      { name: "FIP", url: "https://www.fip.org/", description: "International Pharmaceutical Federation" },
      { name: "ASHP", url: "https://www.ashp.org/", description: "Health-system pharmacy resources" }
    ]
  },
  "pharmacovigilance": {
    books: [
      { title: "Meyler's Side Effects of Drugs", author: "Aronson", year: "16th Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive ADR reference" },
      { title: "Pharmacovigilance", author: "Mann, Andrews", year: "3rd Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "Principles and practice of pharmacovigilance" }
    ],
    freeCourses: [
      { name: "Pharmacovigilance", platform: "WHO", url: "https://www.who.int/teams/health-product-and-policy-standards/essentials/medicines-and-health-products/pharmacovigilance", level: "Intermediate", description: "WHO pharmacovigilance resources" }
    ],
    youtube: [
      { name: "Pharmacovigilance", url: "https://www.youtube.com/results?search_query=pharmacovigilance+adverse+drug+reaction+tutorial", description: "Pharmacovigilance tutorials" }
    ],
    websites: [
      { name: "WHO Uppsala", url: "https://www.who-umc.org/", description: "WHO drug monitoring centre" },
      { name: "FDA MedWatch", url: "https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program", description: "FDA safety reporting" }
    ]
  },
  "pharmacy-ethics": {
    books: [
      { title: "Pharmaceutical Ethics", author: "Hawkins, Koberstein", year: "2004", sciHub: null, description: "Ethics in pharmaceutical practice" }
    ],
    freeCourses: [
      { name: "Health Ethics", platform: "Coursera", url: "https://www.coursera.org/learn/ethics", level: "Intermediate", description: "Healthcare ethics course" }
    ],
    youtube: [
      { name: "Pharmacy Ethics", url: "https://www.youtube.com/results?search_query=pharmacy+ethics+case+study", description: "Pharmacy ethics case studies" }
    ],
    websites: [
      { name: "FIP Ethics", url: "https://www.fip.org/pharmacy-education", description: "FIP pharmacy ethics resources" },
      { name: "FIP", url: "https://www.fip.org/", description: "International Pharmaceutical Federation" }
    ]
  },
  "thesis-pharm": {
    books: [
      { title: "How to Write and Publish a Scientific Paper", author: "Day, Gastel", year: "9th Ed, 2022", sciHub: `${SCIHUB}/10.1016/`, description: "Scientific writing guide" }
    ],
    freeCourses: [
      { name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/sciwrite", level: "Intermediate", description: "Stanford scientific writing course" }
    ],
    youtube: [
      { name: "Academic Writing", url: "https://www.youtube.com/results?search_query=thesis+writing+scientific+paper+tutorial", description: "Thesis and paper writing tutorials" }
    ],
    websites: [
      { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", description: "Biomedical literature database" },
      { name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic paper search" }
    ]
  },
  "pharmacy-management": {
    books: [
      { title: "Pharmacy Management", author: "Hostetler", year: "5th Ed, 2017", sciHub: null, description: "Pharmacy business management" }
    ],
    freeCourses: [
      { name: "Healthcare Management", platform: "Coursera", url: "https://www.coursera.org/learn/healthcare-management", level: "Intermediate", description: "Healthcare management course" }
    ],
    youtube: [
      { name: "Pharmacy Business", url: "https://www.youtube.com/results?search_query=pharmacy+management+business+tutorial", description: "Pharmacy business tutorials" }
    ],
    websites: [
      { name: "FIP Pharmacy Practice", url: "https://www.fip.org/pharmacy-practice", description: "Pharmacy practice resources" },
      { name: "WHO Pharmacy", url: "https://www.who.int/health-topics/pharmaceutical-products", description: "WHO pharmaceutical resources" }
    ]
  }
};

// Helper function
export function getPharmacySubjectResources(subjectId) {
  return PHARMACY_SUBJECT_RESOURCES[subjectId] || null;
}
