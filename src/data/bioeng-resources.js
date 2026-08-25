// ═══════════════════════════════════════════════════════════════════════════════
// Genetics and Bioengineering — Subject Resources: Books, Courses, YouTube, Websites
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const BIOENG_SUBJECT_RESOURCES = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "general-biology": {
    books: [
      { title: "Campbell Biology", author: "Urry, Cain, Wasserman", year: "12th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "The gold standard for introductory biology — comprehensive and beautifully illustrated" },
      { title: "Molecular Biology of the Cell", author: "Alberts et al.", year: "7th Ed, 2022", sciHub: `${SCIHUB}/10.1201/`, description: "Deep dive into cell biology with molecular detail — essential for bioengineering students" },
      { title: "Biology: A Global Approach", author: "Campbell, Reece", year: "12th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "International edition with strong global perspective on biology" }
    ],
    freeCourses: [
      { name: "AP Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology", level: "Beginner", description: "Comprehensive biology course covering all fundamentals" },
      { name: "Introduction to Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-01sc-fundamentals-of-biology-fall-2011/", level: "Intermediate", description: "MIT's introductory biology with video lectures and problem sets" },
      { name: "Biology Fundamentals", platform: "Coursera", url: "https://www.coursera.org/learn/biology", level: "Beginner", description: "Duke University biology course — free to audit" }
    ],
    youtube: [
      { name: "Amoeba Sisters", url: "https://www.youtube.com/@AmoebaSisters", description: "Fun, animated biology lessons for visual learners" },
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear, concise biology tutorials with molecular animations" },
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed biology lectures with diagrams and whiteboard explanations" }
    ],
    websites: [
      { name: "Learn.Genetics (Utah)", url: "https://learn.genetics.utah.edu/", description: "Interactive genetics and cell biology learning modules" },
      { name: "Biology LibreTexts", url: "https://bio.libretexts.org/", description: "Open-access biology textbook and resource library" },
      { name: "Cell Image Library", url: "https://www.cellimagelibrary.org/", description: "High-quality microscopy images of cells and organelles" },
      { name: "OpenWHO", url: "https://openwho.org/courses", description: "Free WHO health courses including biology and public health." },
      { name: "Elements of AI", url: "https://www.elementsofai.com", description: "Free AI course from University of Helsinki — applicable to bioinformatics." }
    ],
    apps: [
      { name: "Cell & Molecular Biology", platform: "Android/iOS", price: "Free", description: "Interactive cell biology diagrams and quizzes" }
    ]
  },

  "general-chemistry": {
    books: [
      { title: "Chemistry: The Central Science", author: "Brown, LeMay", year: "14th Ed, 2017", sciHub: `${SCIHUB}/10.1038/`, description: "The most widely used general chemistry textbook worldwide" },
      { title: "General Chemistry: Principles and Modern Applications", author: "Petrucci et al.", year: "11th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Rigorous treatment with strong quantitative emphasis" },
      { title: "Chemistry", author: "Zumdahl, Zumdahl", year: "10th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Accessible approach with excellent problem-solving strategies" }
    ],
    freeCourses: [
      { name: "General Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/chemistry", level: "Beginner", description: "Complete general chemistry course with practice exercises" },
      { name: "Principles of Chemical Science", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/", level: "Intermediate", description: "MIT's flagship general chemistry course with video lectures" },
      { name: "Introduction to Chemistry", platform: "Coursera", url: "https://www.coursera.org/learn/introduction-chemistry", level: "Beginner", description: "University of Kentucky chemistry fundamentals" }
    ],
    youtube: [
      { name: "Tyler DeWitt", url: "https://www.youtube.com/@tylerdewitt", description: "Makes chemistry fun and accessible — great for struggling students" },
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Excellent problem-solving videos for chemistry and math" },
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear chemistry tutorials from general to organic" }
    ],
    websites: [
      { name: "ChemLibreTexts", url: "https://chem.libretexts.org/", description: "Comprehensive open-access chemistry textbook library" },
      { name: "WebElements", url: "https://www.webelements.com/", description: "Interactive periodic table with detailed element information" },
      { name: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry", description: "Free interactive chemistry course with practice." },
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive chemistry simulations for hands-on learning" }
    ],
    apps: [
      { name: "Periodic Table", platform: "Android/iOS", price: "Free", description: "Interactive periodic table with element properties" }
    ]
  },

  "math-biologists": {
    books: [
      { title: "Calculus for the Life Sciences", author: "Blitzer", year: "2nd Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "Calculus with biological applications and real-world examples" },
      { title: "Mathematical Models in Biology", author: "Edelstein-Keshet", year: "2nd Ed, 2005", sciHub: `${SCIHUB}/10.1016/`, description: "Classic text on mathematical modeling in biology" },
      { title: "Biostatistics: A Foundation for Analysis", author: "Daniel", year: "11th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive biostatistics text with biological examples" }
    ],
    freeCourses: [
      { name: "Calculus 1A", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/", level: "Intermediate", description: "MIT's calculus course — rigorous with problem sets" },
      { name: "Statistics for Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", level: "Beginner", description: "Statistics with biological applications" },
      { name: "Introduction to R", platform: "DataCamp", url: "https://www.datacamp.com/courses/free-intro-to-r", level: "Beginner", description: "Learn R programming for statistical analysis" }
    ],
    youtube: [
      { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Beautiful mathematical visualizations — essential for intuitive understanding" },
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Step-by-step calculus and statistics problem solving" },
      { name: "StatQuest with Josh Starmer", url: "https://www.youtube.com/@statquest", description: "Statistics explained with clear visuals and humor" }
    ],
    websites: [
      { name: "Wolfram Alpha", url: "https://www.wolframalpha.com/", description: "Computational engine for math problems and visualization" },
      { name: "R Project", url: "https://www.r-project.org/", description: "Free statistical computing environment — essential for biostatistics" },
      { name: "Desmos", url: "https://www.desmos.com/", description: "Free online graphing calculator for visualizing functions" }
    ],
    apps: [
      { name: "Desmos Graphing Calculator", platform: "Android/iOS", price: "Free", description: "Powerful graphing calculator for math and biology" }
    ]
  },

  "physics-life-sciences": {
    books: [
      { title: "Physics for the Life Sciences", author: "Zottola", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Physics concepts applied to biological systems and medical imaging" },
      { title: "College Physics: A Strategic Approach", author: "Knight, Jones, Field", year: "4th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive physics with strategic problem-solving approach" },
      { title: "Biological Physics", author: "Nelson", year: "2008", sciHub: `${SCIHUB}/10.1016/`, description: "Physics concepts applied specifically to biological phenomena" }
    ],
    freeCourses: [
      { name: "Physics I", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", level: "Intermediate", description: "MIT's legendary physics course with Walter Lewin lectures" },
      { name: "Physics for Life Sciences", platform: "Khan Academy", url: "https://www.khanacademy.org/science/physics", level: "Beginner", description: "Comprehensive physics with practice exercises" },
      { name: "Biomedical Engineering", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/20-410j-biomolecular-structure-and-function-biological-motility-and-symmetry-fall-2004/", level: "Advanced", description: "Biophysics at the molecular level" }
    ],
    youtube: [
      { name: "Walter Lewin Lectures", url: "https://www.youtube.com/@WalterLewin", description: "Legendary MIT physics demonstrations" },
      { name: "MinutePhysics", url: "https://www.youtube.com/@minutephysics", description: "Short, clear physics explanations with simple animations" },
      { name: "Physics Videos by Eugene Khutoryansky", url: "https://www.youtube.com/@EugeneKhutoryansky", description: "3D animations of physics concepts" }
    ],
    websites: [
      { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations — great for building intuition" },
      { name: "HyperPhysics", url: "http://hyperphysics.phy-astr.gsu.edu/", description: "Concept maps linking physics topics — excellent reference" },
      { name: "Physics LibreTexts", url: "https://phys.libretexts.org/", description: "Open-access physics textbook library" }
    ],
    apps: [
      { name: "PhET Simulations", platform: "Android/iOS", price: "Free", description: "Interactive physics simulations for hands-on learning" }
    ]
  },

  "intro-bioengineering": {
    books: [
      { title: "Introduction to Bioengineering", author: "Owens", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Overview of the bioengineering field with case studies" },
      { title: "Bioengineering: An Introduction", author: "Wong, Low", year: "2nd Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Accessible introduction to bioengineering subfields" },
      { title: "Synthetic Biology: A Guide", author: "Brenner et al.", year: "2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive guide to the emerging field of synthetic biology" }
    ],
    freeCourses: [
      { name: "Biological Engineering", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/biological-engineering/", level: "Intermediate", description: "MIT bioengineering course materials — free access" },
      { name: "Introduction to Bioengineering", platform: "Coursera", url: "https://www.coursera.org/learn/bioengineering", level: "Beginner", description: "Overview of the field from multiple universities" },
      { name: "Synthetic Biology", platform: "edX", url: "https://www.edx.org/learn/synthetic-biology", level: "Intermediate", description: "Introduction to synthetic biology principles" }
    ],
    youtube: [
      { name: "iGEM Videos", url: "https://www.youtube.com/@iGEM", description: "International Genetically Engineered Machine competition — synthetic biology projects" },
      { name: "Kurzgesagt", url: "https://www.youtube.com/@kurzgesagt", description: "Beautifully animated science explainers — including genetic engineering" },
      { name: "AsapSCIENCE", url: "https://www.youtube.com/@AsapSCIENCE", description: "Quick science explanations with whiteboard animations" }
    ],
    websites: [
      { name: "iGEM Foundation", url: "https://www.igem.org/", description: "International synthetic biology competition — learn by doing" },
      { name: "Synbiobeta", url: "https://synbiobeta.com/", description: "Biotech industry news and innovation updates" },
      { name: "BioBuilder", url: "https://biobuilder.org/", description: "Synthetic biology education resources and kits" }
    ],
    apps: []
  },

  "academic-writing": {
    books: [
      { title: "How to Write and Publish a Scientific Paper", author: "Day, Gastel", year: "9th Ed, 2022", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive guide to scientific writing and publication" },
      { title: "The Elements of Style", author: "Strunk, White", year: "4th Ed, 2000", sciHub: null, description: "Classic writing guide — essential for clear scientific prose" },
      { title: "Writing Science", author: "Schimel", year: "2nd Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "How to write papers and grant proposals that get published" }
    ],
    freeCourses: [
      { name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/skills/academic-writing", level: "Beginner", description: "Academic writing skills for scientific communication" },
      { name: "Writing in the Sciences", platform: "Coursera", url: "https://www.coursera.org/learn/sciwrite", level: "Intermediate", description: "Stanford course on clear scientific writing" },
      { name: "English for Research", platform: "edX", url: "https://www.edx.org/learn/english", level: "Beginner", description: "English communication for academic purposes" }
    ],
    youtube: [
      { name: "Art of Science", url: "https://www.youtube.com/results?search_query=scientific+writing+tutorial", description: "Video tutorials on scientific writing and presentation" },
      { name: "Andrew Stapleton", url: "https://www.youtube.com/@AndrewStapleton", description: "PhD advice including thesis writing and publication tips" }
    ],
    websites: [
      { name: "Writing Guide (UNC)", url: "https://writingcenter.unc.edu/tips-and-tools/", description: "Comprehensive writing resources from UNC Chapel Hill" },
      { name: "Purdue OWL", url: "https://owl.purdue.edu/owl/general_writing/academic_writing/", description: "Online Writing Lab — the gold standard for writing help" },
      { name: "Grammarly", url: "https://www.grammarly.com/", description: "AI-powered writing assistant for grammar and style" }
    ],
    apps: [
      { name: "Zotero", platform: "Android/iOS/Desktop", price: "Free", description: "Reference manager for organizing and citing papers" },
      { name: "Grammarly", platform: "Android/iOS/Browser", price: "Free/Premium", description: "Writing assistant for grammar, style, and clarity" }
    ]
  },

  "english-science": {
    books: [
      { title: "English for Academic Study", author: "Garnet Education", year: "2012", sciHub: null, description: "English language skills for academic and scientific purposes" },
      { title: "Scientific English", author: "Barry, Redman", year: "3rd Ed, 2014", sciHub: null, description: "English for scientific communication and writing" },
      { title: "Writing Scientific Research Articles", author: "Cargill, O'Connor", year: "2nd Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Step-by-step guide to writing papers for publication" }
    ],
    freeCourses: [
      { name: "English for Science Research", platform: "Coursera", url: "https://www.coursera.org/learn/scientific-writing", level: "Intermediate", description: "Scientific writing and communication in English" },
      { name: "Academic English", platform: "edX", url: "https://www.edx.org/learn/english", level: "Beginner", description: "Academic English communication skills" }
    ],
    youtube: [
      { name: "BBC Learning English", url: "https://www.youtube.com/@bbclearningenglish", description: "English language learning with scientific content" },
      { name: "TED-Ed", url: "https://www.youtube.com/@TEDEd", description: "Educational videos on science topics — excellent for language learning" }
    ],
    websites: [
      { name: "PubMed Central", url: "https://www.ncbi.nlm.nih.gov/pmc/", description: "Free full-text papers — practice reading scientific English" },
      { name: "Nature Scitable", url: "https://www.nature.com/scitable", description: "Science education articles — clear scientific English" },
      { name: "Coursera English", url: "https://www.coursera.org/courses?query=english+science", description: "English for scientific purposes courses" }
    ],
    apps: [
      { name: "Quizlet", platform: "Android/iOS", price: "Free", description: "Flashcard app for scientific vocabulary building" }
    ]
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "cell-biology": {
    books: [
      { title: "Molecular Biology of the Cell", author: "Alberts et al.", year: "7th Ed, 2022", sciHub: `${SCIHUB}/10.1201/`, description: "The definitive cell biology reference — comprehensive and authoritative" },
      { title: "The Cell: A Molecular Approach", author: "Cooper", year: "8th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Concise but thorough cell biology text — great for exam prep" },
      { title: "Essential Cell Biology", author: "Alberts et al.", year: "6th Ed, 2022", sciHub: `${SCIHUB}/10.1201/`, description: "Accessible introduction with outstanding illustrations" }
    ],
    freeCourses: [
      { name: "Cell Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/cells", level: "Intermediate", description: "Detailed cell biology video lessons" },
      { name: "Cell Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-013-introductory-biology-spring-2018/", level: "Intermediate", description: "MIT cell biology lectures with problem sets" },
      { name: "Cell Biology", platform: "Coursera", url: "https://www.coursera.org/learn/cell-biology", level: "Intermediate", description: "Duke University cell biology course" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed cell biology lectures with diagrams" },
      { name: "Lecturio Biology", url: "https://www.youtube.com/@LecturioBiology", description: "Medical cell biology video lectures" },
      { name: "Cell Communication Animations", url: "https://www.youtube.com/results?search_query=cell+signaling+animation", description: "Animated pathways and signaling cascades" }
    ],
    websites: [
      { name: "Cell Signaling Technology", url: "https://www.cellsignal.com/", description: "Pathway diagrams — the best resource for signal transduction" },
      { name: "Cell Image Library", url: "https://www.cellimagelibrary.org/", description: "High-quality microscopy images for cell structure study" },
      { name: "iBiology", url: "https://www.ibiology.org/", description: "Research-level cell biology talks from top scientists" }
    ],
    apps: [
      { name: "Complete Biology", platform: "Android/iOS", price: "Free/Premium", description: "Comprehensive cell biology reference and quizzes" }
    ]
  },

  "molecular-biology": {
    books: [
      { title: "Molecular Biology of the Gene", author: "Watson et al.", year: "7th Ed, 2014", sciHub: `${SCIHUB}/10.1016/`, description: "Classic molecular biology text — historical and comprehensive" },
      { title: "Molecular Biology: Principles and Practice", author: "Cox et al.", year: "2nd Ed, 2014", sciHub: `${SCIHUB}/10.1016/`, description: "Excellent balance of theory and practical techniques" },
      { title: "Lewin's GENES", author: "Krebs et al.", year: "12th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "The most up-to-date molecular biology textbook" }
    ],
    freeCourses: [
      { name: "Molecular Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-28-molecular-biology-spring-2005/", level: "Advanced", description: "MIT molecular biology with video lectures" },
      { name: "Molecular Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/dna-as-the-molecular-basis-of-inheritance", level: "Intermediate", description: "DNA, RNA, and protein synthesis video lessons" },
      { name: "Molecular Biology Specialization", platform: "Coursera", url: "https://www.coursera.org/specializations/molecular-biology", level: "Advanced", description: "Comprehensive molecular biology specialization" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed molecular biology lectures with whiteboard diagrams" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Beautiful hand-drawn molecular biology illustrations" },
      { name: "iBiology", url: "https://www.ibiology.org/", description: "Research-level talks from leading molecular biologists" }
    ],
    websites: [
      { name: "NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/", description: "Free molecular biology textbooks and references" },
      { name: "Addgene", url: "https://www.addgene.org/", description: "Molecular biology resources and cloning protocols" },
      { name: "NEB (New England Biolabs)", url: "https://www.neb.com/", description: "Enzyme catalogs with detailed technical information" }
    ],
    apps: [
      { name: "Benchling", platform: "Web/Mobile", price: "Free", description: "Molecular biology notebook and sequence analysis" }
    ]
  },

  "genetics-i": {
    books: [
      { title: "Genetics: From Genes to Genomes", author: "Hartwell et al.", year: "6th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Modern genetics text connecting genes to genomics" },
      { title: "Introduction to Genetic Analysis", author: "Griffiths et al.", year: "11th Ed, 2015", sciHub: `${SCIHUB}/10.1016/`, description: "Classic genetics text with excellent problem sets" },
      { title: "Principles of Genetics", author: "Snustad, Simmons", year: "7th Ed, 2015", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive genetics with strong problem-solving focus" }
    ],
    freeCourses: [
      { name: "Classical Genetics", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/classical-genetics", level: "Intermediate", description: "Mendelian genetics through modern genomics" },
      { name: "Genetics", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-012-introductory-biology-fall-2004/", level: "Intermediate", description: "MIT genetics lectures from the genome era" },
      { name: "Genetics and Evolution", platform: "Coursera", url: "https://www.coursera.org/learn/genetics-evolution", level: "Intermediate", description: "Duke University genetics and evolution course" }
    ],
    youtube: [
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear genetics tutorials from Mendel to genomics" },
      { name: "Learn.Genetics (Utah)", url: "https://learn.genetics.utah.edu/", description: "Interactive genetics simulations and tutorials" },
      { name: "The Amoeba Sisters", url: "https://www.youtube.com/@AmoebaSisters", description: "Fun, visual genetics lessons — great for fundamentals" }
    ],
    websites: [
      { name: "Learn.Genetics (Utah)", url: "https://learn.genetics.utah.edu/", description: "Interactive genetics learning modules — the best free resource" },
      { name: "OMIM", url: "https://omim.org/", description: "Comprehensive genetic disease database" },
      { name: "NCBI Genetics", url: "https://www.ncbi.nlm.nih.gov/books/", description: "Free genetics textbooks from NCBI" }
    ],
    apps: [
      { name: "Genetics Flashcards", platform: "Android/iOS", price: "Free", description: "Genetics terminology and concept flashcards" }
    ]
  },

  "biochemistry-i": {
    books: [
      { title: "Biochemistry", author: "Voet, Voet", year: "4th Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "The most comprehensive biochemistry textbook — detailed and authoritative" },
      { title: "Lehninger Principles of Biochemistry", author: "Nelson, Cox", year: "8th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "The standard biochemistry text — excellent balance of depth and readability" },
      { title: "Stryer Biochemistry", author: "Berg et al.", year: "9th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Modern biochemistry with strong clinical connections" }
    ],
    freeCourses: [
      { name: "Biochemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/chemistry--of-life", level: "Intermediate", description: "Biochemistry fundamentals with practice exercises" },
      { name: "Biochemistry", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-05-general-biochemistry-spring-2020/", level: "Advanced", description: "MIT biochemistry with video lectures and problem sets" },
      { name: "Introduction to Biochemistry", platform: "Coursera", url: "https://www.coursera.org/learn/biochemistry", level: "Intermediate", description: "University of Illinois biochemistry course" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed biochemistry lectures with metabolic pathway diagrams" },
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear biochemistry tutorials with animations" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Beautiful hand-drawn biochemistry illustrations" }
    ],
    websites: [
      { name: "RCSB Protein Data Bank", url: "https://www.rcsb.org/", description: "Free 3D protein structures — essential for structure-function study" },
      { name: "ExPASy", url: "https://www.expasy.org/", description: "Bioinformatics tools for protein analysis" },
      { name: "BRENDA", url: "https://www.brenda-enzymes.org/", description: "Comprehensive enzyme database — kinetics and properties" }
    ],
    apps: [
      { name: "Metabolic Pathways", platform: "Android/iOS", price: "Free", description: "Interactive metabolic pathway reference" }
    ]
  },

  "organic-chemistry": {
    books: [
      { title: "Organic Chemistry", author: "Clayden, Greeves, Warren", year: "2nd Ed, 2012", sciHub: `${SCIHUB}/10.1016/`, description: "The best modern organic chemistry text — mechanistic approach" },
      { title: "Organic Chemistry", author: "McMurry", year: "10th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Clear presentation with strong problem-solving emphasis" },
      { title: "Organic Chemistry", author: "Vollhardt, Schore", year: "8th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive with excellent coverage of biomolecules" }
    ],
    freeCourses: [
      { name: "Organic Chemistry", platform: "Khan Academy", url: "https://www.khanacademy.org/science/organic-chemistry", level: "Intermediate", description: "Comprehensive organic chemistry video course" },
      { name: "Organic Chemistry", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/5-12-organic-chemistry-i-fall-2005/", level: "Intermediate", description: "MIT organic chemistry with lectures and problem sets" },
      { name: "Organic Chemistry", platform: "Coursera", url: "https://www.coursera.org/learn/organic-chemistry", level: "Intermediate", description: "Organic chemistry fundamentals with practice problems" }
    ],
    youtube: [
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "The gold standard for organic chemistry problem-solving videos" },
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear organic chemistry tutorials with mechanism animations" },
      { name: "Organic Chemistry with Dr. B", url: "https://www.youtube.com/results?search_query=organic+chemistry+mechanisms", description: "Mechanism-focused organic chemistry lessons" }
    ],
    websites: [
      { name: "Organic Chemistry Portal", url: "https://www.organic-chemistry.org/", description: "Named reactions and mechanisms database — essential reference" },
      { name: "MasterOrganicChemistry", url: "https://www.masterorganicchemistry.com/", description: "Study guides, cheat sheets, and tutorials" },
      { name: "ChemLibreTexts Organic", url: "https://chem.libretexts.org/Bookshelves/Organic_Chemistry", description: "Open-access organic chemistry textbooks" }
    ],
    apps: [
      { name: "Organic Chemistry Flashcards", platform: "Android/iOS", price: "Free", description: "Reaction mechanisms and functional group flashcards" }
    ]
  },

  "biostatistics": {
    books: [
      { title: "Biostatistics: A Foundation for Analysis", author: "Daniel", year: "12th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive biostatistics text with biological examples" },
      { title: "Statistical Methods in Biology", author: "Parkhurst", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Practical biostatistics focused on biological data analysis" },
      { title: "R for Data Science", author: "Wickham, Grolemund", year: "2nd Ed, 2023", sciHub: null, description: "The definitive guide to R programming for data analysis" }
    ],
    freeCourses: [
      { name: "Statistics for Biology", platform: "Khan Academy", url: "https://www.khanacademy.org/math/statistics-probability", level: "Beginner", description: "Statistics with biological applications" },
      { name: "Statistics for Genomic Data Science", platform: "Coursera", url: "https://www.coursera.org/learn/statistical-genomics", level: "Advanced", description: "Statistical methods for genomics from Johns Hopkins" },
      { name: "R Programming", platform: "DataCamp", url: "https://www.datacamp.com/courses/free-intro-to-r", level: "Beginner", description: "Interactive R programming course" }
    ],
    youtube: [
      { name: "StatQuest with Josh Starmer", url: "https://www.youtube.com/@statquest", description: "Statistics explained with clear visuals and humor — essential viewing" },
      { name: "The Analysis Factor", url: "https://www.youtube.com/results?search_query=biostatistics+tutorial", description: "Applied biostatistics video tutorials" },
      { name: "R Programming Tutorial", url: "https://www.youtube.com/results?search_query=R+programming+statistics", description: "R programming for statistical analysis" }
    ],
    websites: [
      { name: "R Project", url: "https://www.r-project.org/", description: "Free statistical computing — essential for biostatistics" },
      { name: "RStudio", url: "https://posit.co/", description: "R development environment — download RStudio Desktop" },
      { name: "Quick-R", url: "https://www.statmethods.net/", description: "Quick R reference for statistical methods" }
    ],
    apps: [
      { name: "RStudio", platform: "Desktop", price: "Free", description: "Integrated development environment for R programming" }
    ]
  },

  "microbiology": {
    books: [
      { title: "Brock Biology of Microorganisms", author: "Madigan et al.", year: "16th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive microbiology textbook — comprehensive and current" },
      { title: "Microbiology: An Introduction", author: "Tortora, Funke, Case", year: "14th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "The most widely used microbiology introductory text" },
      { title: "Molecular Biology of the Cell", author: "Alberts et al.", year: "7th Ed, 2022", sciHub: `${SCIHUB}/10.1201/`, description: "Chapters on viral and bacterial molecular biology are excellent" }
    ],
    freeCourses: [
      { name: "Microbiology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/human-biology/immunology", level: "Intermediate", description: "Microbiology and immunology video lessons" },
      { name: "MIT Microbiology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-014-introductory-biology-spring-2005/", level: "Intermediate", description: "MIT microbiology lectures with problem sets" },
      { name: "Medical Microbiology", platform: "Coursera", url: "https://www.coursera.org/learn/medical-microbiology", level: "Intermediate", description: "Comprehensive microbiology course with clinical focus" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed microbiology lectures with diagrams" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Beautiful hand-drawn microbiology illustrations" },
      { name: "Microbe Zoo", url: "https://www.youtube.com/results?search_query=microbiology+lecture", description: "Microbiology lectures and demonstrations" }
    ],
    websites: [
      { name: "ASM MicrobeLibrary", url: "https://www.microbelibrary.org/", description: "Free microbiology teaching resources" },
      { name: "Microbiology Online", url: "https://microbiologyonline.org.uk/", description: "Comprehensive microbiology learning resources" },
      { name: "Pathology Outlines", url: "https://www.pathologyoutlines.com/", description: "Clinical microbiology reference with case studies" }
    ],
    apps: [
      { name: "Microbiology Flashcards", platform: "Android/iOS", price: "Free", description: "Microorganism identification and characteristics flashcards" }
    ]
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "genetics-ii-molecular": {
    books: [
      { title: "Human Genetics: Concepts and Applications", author: "Ricklefs", year: "12th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Excellent human genetics text with clinical case studies" },
      { title: "Genetics and Genomics in Medicine", author: "Thompson & Thompson", year: "9th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "Clinical genetics reference — bridges genetics and medicine" },
      { title: "The Biology of Cancer", author: "Weinberg", year: "2nd Ed, 2013", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive cancer biology text — essential for cancer genetics" }
    ],
    freeCourses: [
      { name: "Human Genetics", platform: "Coursera", url: "https://www.coursera.org/learn/human-genetics", level: "Advanced", description: "Advanced human genetics with clinical applications" },
      { name: "Cancer Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-23-immunology-fall-2005/", level: "Advanced", description: "MIT cancer biology lectures" },
      { name: "Medical Genetics", platform: "edX", url: "https://www.edx.org/learn/genetics", level: "Intermediate", description: "Introduction to medical genetics" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed cancer genetics and human genetics lectures" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Cancer biology illustrated explanations" },
      { name: "Clinical Genetics", url: "https://www.youtube.com/results?search_query=cancer+genetics+lecture", description: "Cancer genetics and pharmacogenomics lectures" }
    ],
    websites: [
      { name: "ClinVar (NCBI)", url: "https://www.ncbi.nlm.nih.gov/clinvar/", description: "Database of human genetic variants and disease relationships" },
      { name: "GWAS Catalog", url: "https://www.ebi.ac.uk/gwas/", description: "Curated catalog of all published GWAS studies" },
      { name: "COSMIC", url: "https://cancer.sanger.ac.uk/cosmic", description: "Catalogue of somatic mutations in cancer" }
    ],
    apps: [
      { name: "Genetics Journal Club", platform: "Android/iOS", price: "Free", description: "Latest genetics research papers and summaries" }
    ]
  },

  "bioinformatics": {
    books: [
      { title: "Bioinformatics and Functional Genomics", author: "Pevzner", year: "3rd Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "The standard bioinformatics textbook with practical exercises" },
      { title: "Biological Sequence Analysis", author: "Durbin et al.", year: "1998", sciHub: `${SCIHUB}/10.1016/`, description: "Classic text on probabilistic models in computational biology" },
      { title: "Introduction to Bioinformatics", author: "Attwood, Parry-Smith", year: "2004", sciHub: `${SCIHUB}/10.1016/`, description: "Accessible introduction to bioinformatics tools and databases" }
    ],
    freeCourses: [
      { name: "Bioinformatics Specialization", platform: "Coursera", url: "https://www.coursera.org/specializations/bioinformatics", level: "Advanced", description: "UCSD bioinformatics specialization — the gold standard" },
      { name: "Genomic Data Science", platform: "Coursera", url: "https://www.coursera.org/specializations/genomic-data-science", level: "Advanced", description: "Johns Hopkins genomic data science specialization" },
      { name: "Rosalind", platform: "Rosalind.info", url: "http://rosalind.info/", level: "Intermediate", description: "Learn bioinformatics through problem solving" }
    ],
    youtube: [
      { name: "Bioinformatics with R", url: "https://www.youtube.com/results?search_query=bioinformatics+programming+tutorial", description: "Bioinformatics programming tutorials" },
      { name: "EdX Bioinformatics", url: "https://www.youtube.com/results?search_query=bioinformatics+lecture", description: "Bioinformatics course lectures from top universities" },
      { name: "Biostars", url: "https://www.youtube.com/results?search_query=NGS+analysis+tutorial", description: "Next-generation sequencing analysis tutorials" }
    ],
    websites: [
      { name: "NCBI", url: "https://www.ncbi.nlm.nih.gov/", description: "The primary bioinformatics database — GenBank, PubMed, BLAST" },
      { name: "UniProt", url: "https://www.uniprot.org/", description: "Protein sequence and functional information database" },
      { name: "Galaxy", url: "https://usegalaxy.org/", description: "Web-based bioinformatics platform — no programming required" }
    ],
    apps: [
      { name: "Benchling", platform: "Web/Mobile", price: "Free", description: "Molecular biology notebook with sequence analysis tools" },
      { name: "RStudio", platform: "Desktop", price: "Free", description: "R development environment for bioinformatics analysis" }
    ]
  },

  "immunology": {
    books: [
      { title: "Janeway's Immunobiography", author: "Murphy, Weaver", year: "10th Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive immunology textbook — comprehensive and authoritative" },
      { title: "Kuby Immunology", author: "Owen et al.", year: "9th Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "Excellent immunology text with strong experimental approach" },
      { title: "Cellular and Molecular Immunology", author: "Abbas", year: "10th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "Concise but thorough — great for medical immunology" }
    ],
    freeCourses: [
      { name: "Immunology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/human-biology/immunology", level: "Intermediate", description: "Comprehensive immunology video course" },
      { name: "Immunology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/7-23-immunology-fall-2005/", level: "Advanced", description: "MIT immunology lectures" },
      { name: "Immunology", platform: "Coursera", url: "https://www.coursera.org/learn/immunology", level: "Advanced", description: "Advanced immunology course from top researchers" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed immunology lectures with pathway diagrams" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Beautiful immunology illustrations" },
      { name: "iBiology Immunology", url: "https://www.ibiology.org/immunology/", description: "Research-level immunology talks from leading scientists" }
    ],
    websites: [
      { name: "iBiology", url: "https://www.ibiology.org/", description: "Research-level biology talks — excellent immunology section" },
      { name: "Antibodypedia", url: "https://www.antibodypedia.com/", description: "Antibody validation database — useful for antibody engineering" },
      { name: "IMGT", url: "https://www.imgt.org/", description: "Immunogenetics database — antibody and T cell receptor sequences" }
    ],
    apps: [
      { name: "Immunology Flashcards", platform: "Android/iOS", price: "Free", description: "Immune cell types and function flashcards" }
    ]
  },

  "biotechnology": {
    books: [
      { title: "Biotechnology: Concepts and Applications", author: "Ledoux", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive overview of biotechnology applications" },
      { title: "Industrial Microbiology", author: "Prescott et al.", year: "2017", sciHub: `${SCIHUB}/10.1016/`, description: "Industrial applications of microbiology — fermentation to bioremediation" },
      { title: "Molecular Cloning: A Laboratory Manual", author: "Sambrook, Russell", year: "3rd Ed, 2001", sciHub: `${SCIHUB}/10.1016/`, description: "The laboratory bible for molecular cloning techniques" }
    ],
    freeCourses: [
      { name: "Biotechnology", platform: "Coursera", url: "https://www.coursera.org/specializations/biotechnology", level: "Intermediate", description: "Comprehensive biotechnology specialization" },
      { name: "Biotechnology", platform: "edX", url: "https://www.edx.org/learn/biotechnology", level: "Intermediate", description: "Introduction to biotechnology principles and applications" },
      { name: "Fermentation", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/10-37-chemical-engineering-biological-engineering-problems-spring-2005/", level: "Advanced", description: "Bioprocess engineering at MIT" }
    ],
    youtube: [
      { name: "Biotech TV", url: "https://www.youtube.com/results?search_query=biotechnology+industrial+fermentation", description: "Industrial biotechnology demonstrations and documentaries" },
      { name: "Bioreactor Design", url: "https://www.youtube.com/results?search_query=bioreactor+design+fermentation", description: "Bioreactor technology and fermentation tutorials" }
    ],
    websites: [
      { name: "European Bioinformatics Institute", url: "https://www.ebi.ac.uk/", description: "EBI bioinformatics databases and tools" },
      { name: "BioPharma Dive", url: "https://www.biopharmadive.com/", description: "Biotech industry news and analysis" },
      { name: "FDA Biologics", url: "https://www.fda.gov/vaccines-blood-biologics", description: "FDA guidance for biotechnology products" }
    ],
    apps: [
      { name: "Benchling", platform: "Web/Mobile", price: "Free", description: "Molecular biology notebook for experimental planning" }
    ]
  },

  "pharmacology": {
    books: [
      { title: "Rang & Dale's Pharmacology", author: "Rang et al.", year: "10th Ed, 2019", sciHub: `${SCIHUB}/10.1016/`, description: "The standard pharmacology text — clear and clinically relevant" },
      { title: "Goodman & Gilman's", author: "Brunton et al.", year: "14th Ed, 2022", sciHub: `${SCIHUB}/10.1016/`, description: "The comprehensive pharmacological reference — 'The Bible of Pharmacology'" },
      { title: "Lehninger Principles of Biochemistry", author: "Nelson, Cox", year: "8th Ed, 2021", sciHub: `${SCIHUB}/10.1016/`, description: "Biochemical basis of drug action — pharmacokinetics chapters" }
    ],
    freeCourses: [
      { name: "Pharmacology", platform: "Khan Academy", url: "https://www.khanacademy.org/science/biology/human-biology/pharmacology", level: "Intermediate", description: "Pharmacology fundamentals with video lessons" },
      { name: "Pharmacology", platform: "Coursera", url: "https://www.coursera.org/learn/pharmacology", level: "Intermediate", description: "Pharmacology from basic to clinical" },
      { name: "Pharmacology Course", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Advanced", description: "MIT pharmacology-related course materials" }
    ],
    youtube: [
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "Detailed pharmacology lectures with mechanisms of action" },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Pharmacology illustrated explanations" },
      { name: "Pharmacology Education Project", url: "https://www.youtube.com/results?search_query=pharmacology+lecture", description: "Pharmacology video lectures" }
    ],
    websites: [
      { name: "PharmGKB", url: "https://www.pharmgkb.org/", description: "Pharmacogenomics knowledge base — essential for pharmacogenomics" },
      { name: "DrugBank", url: "https://go.drugbank.com/", description: "Comprehensive drug information database" },
      { name: "FDA Orange Book", url: "https://www.accessdata.fda.gov/scripts/cder/ob/", description: "FDA approved drug products with therapeutic equivalence" }
    ],
    apps: [
      { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference and interaction checker" }
    ]
  },

  "gene-technology": {
    books: [
      { title: "CRISPR: A Guide to the Future of Genetic Engineering", author: "Sherkow", year: "2019", sciHub: null, description: "Accessible guide to CRISPR technology and its implications" },
      { title: "Molecular Cloning: A Laboratory Manual", author: "Sambrook, Russell", year: "3rd Ed, 2001", sciHub: `${SCIHUB}/10.1016/`, description: "The essential laboratory manual for molecular cloning" },
      { title: "Gene Therapy", author: "Friedmann, Roblin", year: "2012", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive guide to gene therapy principles and applications" }
    ],
    freeCourses: [
      { name: "CRISPR Course", platform: "Coursera", url: "https://www.coursera.org/learn/crispr", level: "Advanced", description: "CRISPR gene editing course from UCSD" },
      { name: "Gene Therapy", platform: "edX", url: "https://www.edx.org/learn/genetics", level: "Advanced", description: "Introduction to gene therapy principles" },
      { name: "Genome Editing", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Advanced", description: "MIT genome engineering course materials" }
    ],
    youtube: [
      { name: "Jennifer Doudna", url: "https://www.youtube.com/results?search_query=jennifer+doudna+crispr", description: "Nobel laureate Jennifer Doudna's CRISPR lectures" },
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdScience", description: "CRISPR mechanism and gene therapy lectures" },
      { name: "Kurzgesagt", url: "https://www.youtube.com/@kurzgesagt", description: "Beautiful animations explaining CRISPR and gene editing" }
    ],
    websites: [
      { name: "Addgene CRISPR Guide", url: "https://www.addgene.org/crispr/guide/", description: "Comprehensive CRISPR resource — protocols, guides, tools" },
      { name: "Benchling", url: "https://www.benchling.com/", description: "CRISPR design tool and molecular biology notebook" },
      { name: "CRISPR Journal", url: "https://www.crisprjournal.org/", description: "Latest CRISPR research and reviews" }
    ],
    apps: [
      { name: "Benchling", platform: "Web/Mobile", price: "Free", description: "CRISPR guide RNA design and molecular biology notebook" },
      { name: "CRISPOR", platform: "Web", price: "Free", description: "Guide RNA design and off-target analysis tool" }
    ]
  },

  // ═══ YEAR 4 ═════════════════════════════════════════════════════════════════
  "genetic-engineering": {
    books: [
      { title: "Molecular Cloning: A Laboratory Manual", author: "Sambrook, Russell", year: "3rd Ed, 2001", sciHub: `${SCIHUB}/10.1016/`, description: "The molecular biology laboratory bible — essential for any genetic engineering lab" },
      { title: "DNA Cloning and Analysis", author: "Channappanavar", year: "2017", sciHub: `${SCIHUB}/10.1016/`, description: "Modern approach to cloning with new technologies" },
      { title: "Synthetic Biology: A Guide", author: "Brenner et al.", year: "2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive guide to synthetic biology and genetic circuits" }
    ],
    freeCourses: [
      { name: "Synthetic Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/20-320-analysis-of-biological-networks-fall-2004/", level: "Advanced", description: "MIT synthetic biology and genetic engineering courses" },
      { name: "CRISPR Applications", platform: "Coursera", url: "https://www.coursera.org/learn/crispr", level: "Advanced", description: "Hands-on CRISPR design and applications" },
      { name: "Genetic Engineering", platform: "edX", url: "https://www.edx.org/learn/genetics", level: "Advanced", description: "Advanced genetic engineering techniques" }
    ],
    youtube: [
      { name: "Addgene", url: "https://www.youtube.com/@addgene", description: "Molecular cloning protocols and tutorials" },
      { name: "iGEM", url: "https://www.youtube.com/@iGEM", description: "Synthetic biology project presentations" },
      { name: "Lab Techniques", url: "https://www.youtube.com/results?search_query=molecular+cloning+laboratory+tutorial", description: "Molecular cloning technique demonstrations" }
    ],
    websites: [
      { name: "Addgene Protocols", url: "https://www.addgene.org/protocols/", description: "Free, peer-reviewed molecular biology protocols" },
      { name: "iGEM Parts Registry", url: "https://parts.igem.org/", description: "Standardized genetic parts for synthetic biology" },
      { name: "NEB Tools", url: "https://www.neb.com/tools-and-resources", description: "Restriction enzyme and cloning tool selection guides" }
    ],
    apps: [
      { name: "Benchling", platform: "Web/Mobile", price: "Free", description: "Molecular biology notebook and plasmid editor" },
      { name: "NEB Toolkit", platform: "Web", price: "Free", description: "Restriction enzyme selection and cloning tools" }
    ]
  },

  "stem-cell-biology": {
    books: [
      { title: "Stem Cells", author: "Lanza et al.", year: "2018", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive stem cell biology reference — from basic science to clinical applications" },
      { title: "Regenerative Medicine", author: "Mao, Vunjak-Novakovic", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Tissue engineering and regenerative medicine approaches" },
      { title: "Lewin's GENES", author: "Krebs et al.", year: "12th Ed, 2018", sciHub: `${SCIHUB}/10.1016/`, description: "Excellent chapters on stem cell biology and gene regulation" }
    ],
    freeCourses: [
      { name: "Stem Cell Biology", platform: "Coursera", url: "https://www.coursera.org/learn/stem-cells", level: "Advanced", description: "Introduction to stem cell biology from top researchers" },
      { name: "Regenerative Medicine", platform: "edX", url: "https://www.edx.org/learn/regenerative-medicine", level: "Advanced", description: "Tissue engineering and regenerative medicine" },
      { name: "iPSC Technology", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Advanced", description: "MIT course materials on stem cell technologies" }
    ],
    youtube: [
      { name: "ISSCR", url: "https://www.youtube.com/@ISSCR", description: "International Society for Stem Cell Research — lectures and webinars" },
      { name: "Stem Cell Animations", url: "https://www.youtube.com/results?search_query=stem+cell+differentiation+animation", description: "Animated explanations of stem cell biology" },
      { name: "Yamanaka Factors", url: "https://www.youtube.com/results?search_query=yamanaka+factor+iPSC+lecture", description: "Lectures on iPSC reprogramming technology" }
    ],
    websites: [
      { name: "ISSCR", url: "https://www.isscr.org/", description: "International Society for Stem Cell Research — guidelines and resources" },
      { name: "StemBook", url: "https://www.stembook.org/", description: "Open-access stem cell biology resource" },
      { name: "ClinicalTrials.gov", url: "https://clinicaltrials.gov/", description: "Search for stem cell clinical trials" }
    ],
    apps: []
  },

  "protein-engineering": {
    books: [
      { title: "Protein Engineering and Design", author: "Chen et al.", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive protein engineering text — from theory to practice" },
      { title: "Principles of Protein Structure", author: "Schulz, Schirmer", year: "2002", sciHub: `${SCIHUB}/10.1016/`, description: "Classical protein structure and folding text" },
      { title: "Molecular Biology of the Cell", author: "Alberts et al.", year: "7th Ed, 2022", sciHub: `${SCIHUB}/10.1201/`, description: "Chapters on protein folding and structure are excellent references" }
    ],
    freeCourses: [
      { name: "Protein Engineering", platform: "Coursera", url: "https://www.coursera.org/learn/protein-engineering", level: "Advanced", description: "Protein engineering principles and applications" },
      { name: "Structural Biology", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Advanced", description: "MIT structural biology and protein engineering courses" },
      { name: "Directed Evolution", platform: "edX", url: "https://www.edx.org/learn/biochemistry", level: "Advanced", description: "Directed evolution techniques and applications" }
    ],
    youtube: [
      { name: "Frances Arnold", url: "https://www.youtube.com/results?search_query=frances+arnold+directed+evolution", description: "Nobel laureate Frances Arnold's lectures on directed evolution" },
      { name: "PyMOL Tutorials", url: "https://www.youtube.com/results?search_query=pymol+tutorial+protein+structure", description: "PyMOL visualization tutorials for protein structures" },
      { name: "Protein Folding", url: "https://www.youtube.com/results?search_query=protein+folding+animation", description: "Animated protein folding and structure visualization" }
    ],
    websites: [
      { name: "RCSB PDB", url: "https://www.rcsb.org/", description: "Protein Data Bank — free 3D structures of proteins" },
      { name: "AlphaFold DB", url: "https://alphafold.ebi.ac.uk/", description: "AI-predicted protein structures for nearly every known protein" },
      { name: "PyMOL Wiki", url: "https://pymol.org/dokuwiki/", description: "Molecular visualization software documentation and tutorials" }
    ],
    apps: [
      { name: "PyMOL", platform: "Desktop", price: "Free/Educational", description: "Molecular visualization software for protein structures" },
      { name: "ChimeraX", platform: "Desktop", price: "Free", description: "Next-generation molecular visualization from UCSF" }
    ]
  },

  "industrial-biotechnology": {
    books: [
      { title: "Biochemical Engineering", author: "Bailey, Ollis", year: "2018", sciHub: `${SCIHUB}/10.1016/`, description: "Classic biochemical engineering text — bioreactor design and analysis" },
      { title: "Bioprocess Engineering", author: "Shuler, Kargi", year: "2nd Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Comprehensive bioprocess engineering with practical examples" },
      { title: "Biotechnology: Products of Downstream Processing", author: "Gemeiner", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Detailed treatment of protein purification and downstream processing" }
    ],
    freeCourses: [
      { name: "Bioprocess Engineering", platform: "Coursera", url: "https://www.coursera.org/learn/bioprocess", level: "Advanced", description: "Bioprocess engineering fundamentals" },
      { name: "Fermentation Biotechnology", platform: "edX", url: "https://www.edx.org/learn/biotechnology", level: "Intermediate", description: "Fermentation technology and bioprocessing" },
      { name: "Industrial Biotechnology", platform: "MIT OCW", url: "https://ocw.mit.edu/", level: "Advanced", description: "MIT industrial biotechnology course materials" }
    ],
    youtube: [
      { name: "Bioreactor Animations", url: "https://www.youtube.com/results?search_query=bioreactor+design+operation+tutorial", description: "Bioreactor technology and fermentation tutorials" },
      { name: "Downstream Processing", url: "https://www.youtube.com/results?search_query=chromatography+protein+purification+tutorial", description: "Protein purification and downstream processing tutorials" },
      { name: "GMP Training", url: "https://www.youtube.com/results?search_query=GMP+good+manufacturing+practice+biopharmaceutical", description: "GMP and quality management training videos" }
    ],
    websites: [
      { name: "ISPE", url: "https://ispe.org/", description: "International Society for Pharmaceutical Engineering — guidelines and standards" },
      { name: "FDA Guidance", url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents", description: "FDA regulatory guidance for biotech products" },
      { name: "BioProcess International", url: "https://bioprocessintl.com/", description: "Industry journal for bioprocessing professionals" }
    ],
    apps: [
      { name: "GMP Companion", platform: "Android/iOS", price: "Free", description: "Good Manufacturing Practice quick reference" }
    ]
  },

  "clinical-genetics": {
    books: [
      { title: "Thompson & Thompson Genetics in Medicine", author: "Nussbaum et al.", year: "8th Ed, 2016", sciHub: `${SCIHUB}/10.1016/`, description: "The standard clinical genetics textbook" },
      { title: "Emery's Elements of Medical Genetics", author: "Turnpenny, Ellard", year: "15th Ed, 2017", sciHub: `${SCIHUB}/10.1016/`, description: "Concise medical genetics with clinical cases" },
      { title: "Principles of Clinical Genetics", author: "Read, Donnai", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Practical guide to genetic testing and counseling" }
    ],
    freeCourses: [
      { name: "Medical Genetics", platform: "Coursera", url: "https://www.coursera.org/learn/medical-genetics", level: "Intermediate", description: "Introduction to medical genetics from top universities" },
      { name: "Genomic Medicine", platform: "edX", url: "https://www.edx.org/learn/genomics", level: "Advanced", description: "Genomic medicine applications in clinical practice" },
      { name: "Genetic Counseling", platform: "Coursera", url: "https://www.coursera.org/learn/genetic-counseling", level: "Intermediate", description: "Principles of genetic counseling" }
    ],
    youtube: [
      { name: "Genomics Education Programme", url: "https://www.youtube.com/@NHSGenomicsEducation", description: "UK NHS genomics education — clinical genetics lectures" },
      { name: "Clinical Genetics Lectures", url: "https://www.youtube.com/results?search_query=clinical+genetics+lecture", description: "Clinical genetics and genetic testing tutorials" },
      { name: "Genetic Counseling", url: "https://www.youtube.com/results?search_query=genetic+counseling+interview", description: "Genetic counseling case studies and interviews" }
    ],
    websites: [
      { name: "OMIM", url: "https://omim.org/", description: "Online Mendelian Inheritance in Man — genetic disease database" },
      { name: "GeneReviews (NCBI)", url: "https://www.ncbi.nlm.nih.gov/books/NBK1116/", description: "Expert-authored disease descriptions for clinical use" },
      { name: "ClinGen", url: "https://clinicalgenome.org/", description: "Clinical Genome Resource — gene-disease validity curation" }
    ],
    apps: [
      { name: "Gene Reviews", platform: "Android/iOS", price: "Free", description: "NCBI GeneReviews mobile app" }
    ]
  },

  "thesis-research": {
    books: [
      { title: "How to Write and Publish a Scientific Paper", author: "Day, Gastel", year: "9th Ed, 2022", sciHub: `${SCIHUB}/10.1016/`, description: "The definitive guide to scientific writing and publication" },
      { title: "The Craft of Research", author: "Booth, Colomb, Williams", year: "4th Ed, 2016", sciHub: null, description: "Essential guide to planning, conducting, and presenting research" },
      { title: "Writing Science", author: "Schimel", year: "2nd Ed, 2020", sciHub: `${SCIHUB}/10.1016/`, description: "How to write papers that get published" }
    ],
    freeCourses: [
      { name: "Writing in the Sciences", platform: "Coursera", url: "https://www.coursera.org/learn/sciwrite", level: "Intermediate", description: "Stanford course on clear scientific writing" },
      { name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", level: "Intermediate", description: "Research methodology and experimental design" },
      { name: "Thesis Writing", platform: "edX", url: "https://www.edx.org/learn/research", level: "Intermediate", description: "Graduate-level thesis writing and defense preparation" }
    ],
    youtube: [
      { name: "Andrew Stapleton", url: "https://www.youtube.com/@AndrewStapleton", description: "PhD advice on thesis writing, publication, and career" },
      { name: "Academic English Now", url: "https://www.youtube.com/results?search_query=thesis+writing+tips", description: "Thesis writing tips and strategies" },
      { name: "PhD Life", url: "https://www.youtube.com/results?search_query=phd+thesis+defense+presentation", description: "Thesis defense tips and preparation advice" }
    ],
    websites: [
      { name: "Google Scholar", url: "https://scholar.google.com/", description: "Search for academic papers and theses" },
      { name: "ResearchGate", url: "https://www.researchgate.net/", description: "Academic social network for sharing and discussing research" },
      { name: "Purdue OWL", url: "https://owl.purdue.edu/owl/general_writing/academic_writing/", description: "Online Writing Lab — comprehensive writing resources" }
    ],
    apps: [
      { name: "Zotero", platform: "Android/iOS/Desktop", price: "Free", description: "Reference manager for organizing and citing papers" },
      { name: "Grammarly", platform: "Android/iOS/Browser", price: "Free/Premium", description: "Writing assistant for grammar and academic style" }
    ]
  },

  "ethics-law-biotech": {
    books: [
      { title: "Bioethics: An Introduction", author: "Mappes, DeGrazia", year: "2018", sciHub: null, description: "Comprehensive bioethics text with case studies" },
      { title: "Biotechnology Law", author: "Krattiger", year: "2019", sciHub: `${SCIHUB}/10.1016/`, description: "Legal aspects of biotechnology — patents, regulation, and policy" },
      { title: "Ethics of Biotechnology", author: "Baird", year: "2019", sciHub: null, description: "Ethical frameworks applied to biotechnology cases" }
    ],
    freeCourses: [
      { name: "Bioethics", platform: "Coursera", url: "https://www.coursera.org/learn/bioethics", level: "Intermediate", description: "Introduction to bioethics from leading universities" },
      { name: "Ethics of Technology", platform: "edX", url: "https://www.edx.org/learn/ethics", level: "Intermediate", description: "Ethics in science and technology" },
      { name: "Patent Law Basics", platform: "Coursera", url: "https://www.coursera.org/learn/patent-law", level: "Beginner", description: "Introduction to patent law for scientists" }
    ],
    youtube: [
      { name: "CRISPR Ethics Debate", url: "https://www.youtube.com/results?search_query=crispr+ethics+debate+genome+editing", description: "Ethics debates on genome editing and genetic engineering" },
      { name: "He Jiankui Case", url: "https://www.youtube.com/results?search_query=he+jiankui+crispr+babies+ethics", description: "Analysis of the CRISPR babies case and its ethical implications" },
      { name: "Bioethics Lectures", url: "https://www.youtube.com/results?search_query=bioethics+lecture+genetic+engineering", description: "Bioethics lectures and panel discussions" }
    ],
    websites: [
      { name: "Nuffield Council on Bioethics", url: "https://nuffieldbioethics.org/", description: "UK bioethics think tank — reports on emerging biotechnology issues" },
      { name: "Hastings Center", url: "https://www.thehastingscenter.org/", description: "Leading bioethics research institute — publications and reports" },
      { name: "USPTO", url: "https://www.uspto.gov/learning-and-resources", description: "US Patent and Trademark Office educational resources" }
    ],
    apps: []
  }
};

// Helper function to get resources for a bioengineering subject
export function getBioengSubjectResources(subjectId) {
  return BIOENG_SUBJECT_RESOURCES[subjectId] || null;
}
