// ═══════════════════════════════════════════════════════════════════════════════
// IT Faculty Resources — Online courses, YouTube, websites, books
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const IT_SUBJECT_RESOURCES = {
  "intro-programming": {
    freeCourses: [
      { name: "CS50: Introduction to Computer Science", platform: "Harvard/edX", level: "Beginner", url: "https://cs50.harvard.edu", description: "The best intro CS course in the world. Free." },
      { name: "Python for Everybody", platform: "Coursera (UMich)", level: "Beginner", url: "https://www.py4e.com", description: "Free Python course by Dr. Chuck." },
      { name: "freeCodeCamp Python", platform: "freeCodeCamp", level: "Beginner", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/", description: "Free certification course." }
    ],
    youtube: [
      { name: "Corey Schafer", url: "https://www.youtube.com/@coreyms", description: "Best Python tutorials on YouTube." },
      { name: "Tech With Tim", url: "https://www.youtube.com/@TechWithTim", description: "Python projects and tutorials for beginners." },
      { name: "freeCodeCamp", url: "https://www.youtube.com/@freecodecamp", description: "Full courses on Python, JS, and more." }
    ],
    websites: [
      { name: "Python.org", url: "https://docs.python.org/3/tutorial/", description: "Official Python tutorial." },
      { name: "HackerRank", url: "https://www.hackerrank.com/domains/python", description: "Practice Python challenges." },
      { name: "Real Python", url: "https://realpython.com", description: "In-depth Python tutorials." },
      { name: "SoloLearn", url: "https://www.sololearn.com", description: "Free mobile-friendly coding courses with certificates." },
      { name: "Codecademy", url: "https://www.codecademy.com", description: "Interactive coding courses with free tier." },
      { name: "CodinGame", url: "https://www.codingame.com", description: "Learn coding through games and challenges." },
      { name: "Mimo", url: "https://mimo.org", description: "Learn to code with interactive mobile lessons." },
      { name: "Grasshopper", url: "https://grasshopper.app", description: "Google's free JavaScript course for beginners." },
      { name: "TopCoder Learn", url: "https://www.topcoder.com/community/learn", description: "Competitive programming and algorithm practice." }
    ],
    books: [
      { title: "Python Crash Course", author: "Eric Matthes", year: "3rd Ed", description: "Hands-on intro to Python with projects.", sciHub: `${SCIHUB}/python+crash+course+matthes`, free: "" },
      { title: "Automate the Boring Stuff with Python", author: "Al Sweigart", year: "2nd Ed", description: "Practical Python for everyday tasks. Free online.", sciHub: "", free: "https://automatetheboringstuff.com" },
      { title: "Think Python", author: "Allen Downey", year: "2nd Ed", description: "Free textbook for learning Python.", sciHub: "", free: "https://greenteapress.com/wp/think-python-2e/" },
      { title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", year: "4th Ed", description: "The bible of algorithms.", sciHub: `${SCIHUB}/introduction+algorithms+cormen` }
    ],
    apps: [
      { name: "PyCharm Community", platform: "Desktop", price: "Free", description: "Best Python IDE for beginners." },
      { name: "VS Code", platform: "Desktop", price: "Free", description: "Most popular code editor." }
    ]
  },
  "math-discrete": {
    freeCourses: [
      { name: "Mathematics for Computer Science", platform: "MIT OCW", level: "Intermediate", url: "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/", description: "MIT's discrete math course. Free." },
      { name: "Discrete Mathematics", platform: "Khan Academy", level: "Beginner", url: "https://www.khanacademy.org/computing/computer-science", description: "Interactive exercises." }
    ],
    youtube: [
      { name: "TrevTutor", url: "https://www.youtube.com/@trevtutor", description: "University-level discrete math lectures." },
      { name: "TheTrevTutor", url: "https://www.youtube.com/@trevtutor", description: "Full discrete math course." }
    ],
    websites: [
      { name: "Mathigon Polypad", url: "https://mathigon.org/polypad", description: "Interactive math tools." },
      { name: "Brilliant.org", url: "https://brilliant.org/courses/discrete-mathematics/", description: "Interactive discrete math." }
    ],
    books: [
      { title: "Discrete Mathematics and Its Applications", author: "Kenneth Rosen", year: "8th Ed", description: "The standard discrete math textbook.", sciHub: `${SCIHUB}/rosen+discrete+mathematics` },
      { title: "How to Prove It", author: "Daniel Velleman", year: "2nd Ed", description: "Learn to write mathematical proofs.", sciHub: `${SCIHUB}/velleman+how+prove+it` }
    ],
    apps: []
  },
  "web-development-1": {
    freeCourses: [
      { name: "Responsive Web Design", platform: "freeCodeCamp", level: "Beginner", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", description: "Free certification in HTML/CSS." },
      { name: "Web Development for Beginners", platform: "Microsoft Learn", level: "Beginner", url: "https://learn.microsoft.com/en-us/training/paths/web-development-101/", description: "Microsoft's free web dev path." }
    ],
    youtube: [
      { name: "Kevin Powell", url: "https://www.youtube.com/@KevinPowell", description: "Best CSS tutorials on YouTube." },
      { name: "Traversy Media", url: "https://www.youtube.com/@TraversyMedia", description: "HTML/CSS crash courses." },
      { name: "The Net Ninja", url: "https://www.youtube.com/@NetNinja", description: "Complete web dev courses." }
    ],
    websites: [
      { name: "MDN Web Docs", url: "https://developer.mozilla.org", description: "The definitive web reference." },
      { name: "CSS-Tricks", url: "https://css-tricks.com", description: "CSS guides and techniques." },
      { name: "Can I Use", url: "https://caniuse.com", description: "Browser compatibility tables." }
    ],
    books: [
      { title: "HTML and CSS: Design and Build Websites", author: "Jon Duckett", year: "1st Ed", description: "Beautiful visual guide to HTML/CSS.", sciHub: `${SCIHUB}/duckett+html+css` }
    ],
    apps: []
  },
  "linear-algebra": {
    freeCourses: [
      { name: "Linear Algebra (18.06)", platform: "MIT OCW", level: "Intermediate", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", description: "Gilbert Strang's legendary course. Free." },
      { name: "Khan Academy Linear Algebra", platform: "Khan Academy", level: "Beginner", url: "https://www.khanacademy.org/math/linear-algebra", description: "Interactive exercises with videos." }
    ],
    youtube: [
      { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Essence of Linear Algebra — must watch." },
      { name: "Professor Leonard", url: "https://www.youtube.com/@ProfessorLeonard", description: "Full university lectures." }
    ],
    websites: [
      { name: "GeoGebra", url: "https://www.geogebra.org", description: "Visualize vectors and matrices." }
    ],
    books: [
      { title: "Linear Algebra and Its Applications", author: "David Lay", year: "6th Ed", description: "Standard linear algebra textbook.", sciHub: `${SCIHUB}/lay+linear+algebra+applications` }
    ],
    apps: []
  },
  "computer-systems": {
    freeCourses: [
      { name: "Nand2Tetris", platform: "Coursera/Hebrew Univ", level: "Beginner", url: "https://www.nand2tetris.org", description: "Build a computer from NAND gates. Free." },
      { name: "CS 61C", platform: "UC Berkeley", level: "Intermediate", url: "https://cs61c.org", description: "Great computer systems course. Free." }
    ],
    youtube: [
      { name: "Ben Eater", url: "https://www.youtube.com/@BenEater", description: "Build an 8-bit computer on breadboards." },
      { name: "Computerphile", url: "https://www.youtube.com/@Computerphile", description: "CS concepts explained beautifully." }
    ],
    websites: [
      { name: "Nand2Tetris", url: "https://www.nand2tetris.org", description: "From logic gates to OS." }
    ],
    books: [
      { title: "Computer Organization and Design", author: "Patterson & Hennessy", year: "6th Ed", description: "The classic computer architecture book.", sciHub: `${SCIHUB}/patterson+hennessy+computer+organization` },
      { title: "The Elements of Computing Systems", author: "Nisan & Schocken", year: "1st Ed", description: "Companion to Nand2Tetris.", sciHub: `${SCIHUB}/nisan+schocken+elements+computing` }
    ],
    apps: []
  },
  "math-probability": {
    freeCourses: [
      { name: "Statistics and Probability", platform: "Khan Academy", level: "Beginner", url: "https://www.khanacademy.org/math/statistics-probability", description: "Free interactive course." },
      { name: "Probability and Statistics", platform: "MIT OCW", level: "Intermediate", url: "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/", description: "MIT's probability course. Free." }
    ],
    youtube: [
      { name: "StatQuest", url: "https://www.youtube.com/@statquest", description: "The BEST statistics explanations." },
      { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Visual probability explanations." }
    ],
    websites: [
      { name: "Seeing Theory", url: "https://seeing-theory.brown.edu", description: "Visual probability and statistics." }
    ],
    books: [
      { title: "Think Stats", author: "Allen Downey", year: "2nd Ed", description: "Free textbook. Statistics for programmers.", sciHub: "", free: "https://greenteapress.com/wp/think-stats-2e/" }
    ],
    apps: []
  },
  "technical-english": {
    freeCourses: [
      { name: "Technical Writing", platform: "Coursera (Google)", level: "Beginner", url: "https://www.coursera.org/professional-certificates/google-it-support", description: "Google's IT support includes technical writing." }
    ],
    youtube: [],
    websites: [
      { name: "Grammarly", url: "https://www.grammarly.com", description: "AI writing assistant." }
    ],
    books: [],
    apps: []
  },
  "computer-graphics-intro": {
    freeCourses: [
      { name: "Computer Graphics", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/computer-graphics", description: "University course on computer graphics." }
    ],
    youtube: [
      { name: "The Cherno", url: "https://www.youtube.com/@TheCherno", description: "C++ and game engine development." },
      { name: "Bisqwit", url: "https://www.youtube.com/@Bisqwit", description: "Graphics programming deep dives." }
    ],
    websites: [
      { name: "LearnOpenGL.com", url: "https://learnopengl.com", description: "Best free OpenGL tutorial." },
      { name: "Shadertoy", url: "https://www.shadertoy.com", description: "Write and share fragment shaders." }
    ],
    books: [
      { title: "Fundamentals of Computer Graphics", author: "Marschner & Shirley", year: "5th Ed", description: "Standard graphics textbook.", sciHub: `${SCIHUB}/marschner+shirley+computer+graphics` }
    ],
    apps: []
  },
  "data-structures-1": {
    freeCourses: [
      { name: "Data Structures", platform: "UC Berkeley CS61B", level: "Intermediate", url: "https://sp21.datastructur.es", description: "Free Berkeley data structures course." },
      { name: "Algorithms Specialization", platform: "Stanford/Coursera", level: "Intermediate", url: "https://www.coursera.org/specializations/algorithms", description: "Tim Roughgond's algorithms course." }
    ],
    youtube: [
      { name: "Abdul Bari", url: "https://www.youtube.com/@abdul_bari", description: "Clear algorithm and data structure explanations." },
      { name: "NeetCode", url: "https://www.youtube.com/@NeetCode", description: "LeetCode problem explanations." },
      { name: "Errichto", url: "https://www.youtube.com/@Errichto", description: "Competitive programming techniques." }
    ],
    websites: [
      { name: "Visualgo", url: "https://visualgo.net", description: "Visualize data structures." },
      { name: "LeetCode", url: "https://leetcode.com", description: "Coding interview practice." },
      { name: "HackerRank", url: "https://www.hackerrank.com", description: "Data structures practice." }
    ],
    books: [
      { title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", year: "4th Ed", description: "The algorithms bible.", sciHub: `${SCIHUB}/clrs+introduction+algorithms` },
      { title: "Grokking Algorithms", author: "Aditya Bhargava", year: "1st Ed", description: "Illustrated guide to algorithms. Beginner-friendly.", sciHub: `${SCIHUB}/grokking+algorithms+bhargava` }
    ],
    apps: []
  },
  "object-oriented-design": {
    freeCourses: [
      { name: "Object-Oriented Programming", platform: "MIT OCW", level: "Intermediate", url: "https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/", description: "OOP with Java." }
    ],
    youtube: [
      { name: "Amigoscode", url: "https://www.youtube.com/@Amigoscode", description: "Java and design patterns." }
    ],
    websites: [
      { name: "Refactoring.Guru", url: "https://refactoring.guru", description: "Design patterns reference." },
      { name: "SourceMaking", url: "https://sourcemaking.com", description: "Design patterns catalog." },
      { name: "Educative", url: "https://www.educative.io", description: "Interactive OOP and design patterns courses with text-based learning." }
    ],
    books: [
      { title: "Head First Design Patterns", author: "Freeman & Robson", year: "2nd Ed", description: "Visual guide to design patterns.", sciHub: `${SCIHUB}/head+first+design+patterns` },
      { title: "Clean Architecture", author: "Robert C. Martin", year: "1st Ed", description: "Software architecture principles.", sciHub: `${SCIHUB}/clean+architecture+martin` },
      { title: "Effective Java", author: "Joshua Bloch", year: "3rd Ed", description: "Must-read for Java developers.", sciHub: `${SCIHUB}/effective+java+bloch` }
    ],
    apps: []
  },
  "web-development-2": {
    freeCourses: [
      { name: "The Odin Project", platform: "Free", level: "Intermediate", url: "https://www.theodinproject.com", description: "Full-stack web dev curriculum. Free." },
      { name: "React Tutorial", platform: "React Official", level: "Intermediate", url: "https://react.dev/learn", description: "Official React docs and tutorial." }
    ],
    youtube: [
      { name: "Traversy Media", url: "https://www.youtube.com/@TraversyMedia", description: "Full-stack web dev tutorials." },
      { name: "Fireship", url: "https://www.youtube.com/@Fireship", description: "Quick, entertaining tech explainers." },
      { name: "Web Dev Simplified", url: "https://www.youtube.com/@WebDevSimplified", description: "Clear JavaScript tutorials." }
    ],
    websites: [
      { name: "React Official Docs", url: "https://react.dev", description: "The best framework docs." },
      { name: "Node.js Docs", url: "https://nodejs.org/en/docs", description: "Node.js official documentation." },
      { name: "JavaScript.info", url: "https://javascript.info", description: "Modern JavaScript tutorial." }
    ],
    books: [
      { title: "Eloquent JavaScript", author: "Marijn Haverbeke", year: "3rd Ed", description: "Free online JavaScript textbook.", sciHub: "", free: "https://eloquentjavascript.net" },
      { title: "You Don't Know JS", author: "Kyle Simpson", year: "2nd Ed", description: "Deep dive into JavaScript.", sciHub: `${SCIHUB}/you+dont+know+js+simpson` }
    ],
    apps: []
  },
  "database-systems": {
    freeCourses: [
      { name: "Databases", platform: "Stanford/Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/databases", description: "Jennifer Widom's databases course." }
    ],
    youtube: [
      { name: "freeCodeCamp SQL", url: "https://www.youtube.com/@freecodecamp", description: "Full SQL course for beginners." }
    ],
    websites: [
      { name: "SQLZoo", url: "https://sqlzoo.net/wiki/SQL_Tutorial", description: "Interactive SQL tutorial." },
      { name: "DB Fiddle", url: "https://www.db-fiddle.com", description: "Online SQL sandbox." },
      { name: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com", description: "PostgreSQL step-by-step." },
      { name: "MongoDB University", url: "https://university.mongodb.com/courses/catalog", description: "Free MongoDB courses and certifications." },
      { name: "DataCamp SQL", url: "https://campus.datacamp.com/courses/introduction-to-sql", description: "Interactive SQL course on DataCamp." },
      { name: "dbt Learn", url: "https://www.getdbt.com/learn", description: "Free dbt certification program for data transformation." },
      { name: "Snowflake Essentials", url: "https://www.snowflake.com/snowflake-essentials-training/", description: "Free Snowflake data cloud training." }
    ],
    books: [
      { title: "Database System Concepts", author: "Silberschatz et al.", year: "7th Ed", description: "Standard database textbook.", sciHub: `${SCIHUB}/silberschatz+database+concepts` }
    ],
    apps: []
  },
  "algorithms-1": {
    freeCourses: [
      { name: "Algorithms", platform: "Princeton/Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/algorithms-part1", description: "Robert Sedgewick's algorithms course." }
    ],
    youtube: [
      { name: "Errichto", url: "https://www.youtube.com/@Errichto", description: "Advanced algorithm techniques." },
      { name: "NeetCode", url: "https://www.youtube.com/@NeetCode", description: "LeetCode solutions explained." },
      { name: "William Fiset", url: "https://www.youtube.com/@WilliamFiset-videos", description: "Graph algorithms visualized." }
    ],
    websites: [
      { name: "LeetCode", url: "https://leetcode.com", description: "Algorithm practice." },
      { name: "CP-Algorithms", url: "https://cp-algorithms.com", description: "Algorithm encyclopedia." },
      { name: "VisuAlgo", url: "https://visualgo.net/en/sorting", description: "Visualize sorting algorithms." }
    ],
    books: [
      { title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", year: "4th Ed", description: "The algorithms bible.", sciHub: `${SCIHUB}/clrs+introduction+algorithms` },
      { title: "Algorithm Design", author: "Kleinberg & Tardos", year: "1st Ed", description: "Focus on algorithm design techniques.", sciHub: `${SCIHUB}/kleinberg+tardos+algorithm+design` }
    ],
    apps: []
  },
  "operating-systems": {
    freeCourses: [
      { name: "Operating Systems", platform: "PintOS/Stanford", level: "Advanced", url: "https://web.stanford.edu/class/cs140/", description: "Stanford OS course with PintOS projects." }
    ],
    youtube: [
      { name: "Neso Academy", url: "https://www.youtube.com/@nesaborrowith", description: "OS concepts explained clearly." }
    ],
    websites: [
      { name: "OSTEP", url: "https://pages.cs.wisc.edu/~remzi/OSTEP/", description: "FREE excellent OS textbook online." }
    ],
    books: [
      { title: "Operating Systems: Three Easy Pieces", author: "Arpaci-Dusseau", year: "1st Ed", description: "FREE online. Best OS textbook.", sciHub: "", free: "https://pages.cs.wisc.edu/~remzi/OSTEP/" },
      { title: "Operating System Concepts", author: "Silberschatz et al.", year: "10th Ed", description: "The dinosaur book.", sciHub: `${SCIHUB}/silberschatz+operating+system+concepts` }
    ],
    apps: []
  },
  "computer-networks": {
    freeCourses: [
      { name: "Computer Networks", platform: "Stanford", level: "Intermediate", url: "https://www.scs.stanford.edu/10au-cs144/", description: "Stanford networking course." }
    ],
    youtube: [
      { name: "Practical Networking", url: "https://www.youtube.com/@PracticalNetworking", description: "Best networking explanations." }
    ],
    websites: [
      { name: "Cisco Packet Tracer", url: "https://www.netacad.com/courses/packet-tracer", description: "Free network simulation tool." },
      { name: "Wireshark", url: "https://www.wireshark.org", description: "Network protocol analyzer." },
      { name: "SkillsForElse (Cisco)", url: "https://skillsforall.com", description: "Free Cisco networking courses including CCNA prep." },
      { name: "5G MOOC", url: "https://courses.mooc.fi/org/uh-cs/courses/5g-mooc", description: "Free 5G technology course from University of Helsinki." }
    ],
    books: [
      { title: "Computer Networking: A Top-Down Approach", author: "Kurose & Ross", year: "8th Ed", description: "Standard networking textbook.", sciHub: `${SCIHUB}/kurose+ross+computer+networking` }
    ],
    apps: []
  },
  "technical-writing": {
    freeCourses: [
      { name: "Technical Writing", platform: "Google/Coursera", level: "Beginner", url: "https://www.coursera.org/professional-certificates/google-it-support", description: "Google's technical writing course." }
    ],
    youtube: [],
    websites: [
      { name: "Write the Docs", url: "https://www.writethedocs.org", description: "Documentation community." },
      { name: "Dev.to", url: "https://dev.to", description: "Technical blogging platform." }
    ],
    books: [
      { title: "Docs for Developers", author: "Bhatti et al.", year: "1st Ed", description: "Technical documentation guide.", sciHub: `${SCIHUB}/docs+for+developers` }
    ],
    apps: []
  },
  "software-engineering-1": {
    freeCourses: [
      { name: "Software Engineering", platform: "MIT OCW", level: "Intermediate", url: "https://ocw.mit.edu/courses/6-031-software-construction-spring-2022/", description: "MIT's software construction course." }
    ],
    youtube: [
      { name: "Fireship", url: "https://www.youtube.com/@Fireship", description: "Quick software engineering concepts." }
    ],
    websites: [
      { name: "Atlassian Agile Coach", url: "https://www.atlassian.com/agile", description: "Free Agile/Scrum guides." },
      { name: "Martin Fowler", url: "https://martinfowler.com", description: "Software architecture blog." }
    ],
    books: [
      { title: "Clean Code", author: "Robert C. Martin", year: "1st Ed", description: "Writing maintainable code.", sciHub: `${SCIHUB}/clean+code+martin` },
      { title: "The Pragmatic Programmer", author: "Hunt & Thomas", year: "2nd Ed", description: "Essential software engineering book.", sciHub: `${SCIHUB}/pragmatic+programmer+hunt` }
    ],
    apps: []
  },
  "machine-learning-1": {
    freeCourses: [
      { name: "Machine Learning", platform: "Stanford/Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/machine-learning", description: "Andrew Ng's legendary ML course. Free to audit." },
      { name: "fast.ai", platform: "fast.ai", level: "Intermediate", url: "https://course.fast.ai", description: "Practical deep learning. Free." }
    ],
    youtube: [
      { name: "StatQuest", url: "https://www.youtube.com/@statquest", description: "ML concepts explained simply." },
      { name: "3Blue1Brown", url: "https://www.youtube.com/@3blue1brown", description: "Neural network visualizations." }
    ],
    websites: [
      { name: "Kaggle", url: "https://www.kaggle.com", description: "Datasets, competitions, and free courses." },
      { name: "TensorFlow Playground", url: "https://playground.tensorflow.org", description: "Visual neural network experiments." },
      { name: "Elements of AI", url: "https://www.elementsofai.com", description: "Free AI course from University of Helsinki. No math required." },
      { name: "Building AI (Elements of AI)", url: "https://buildingai.elementsofai.com", description: "Hands-on AI building course from Elements of AI." },
      { name: "TensorFlow Certificate", url: "https://www.tensorflow.org/certificate", description: "Google's official TensorFlow developer certification." },
      { name: "OpenCV University", url: "https://opencv.org/university/free-courses/", description: "Free computer vision courses." },
      { name: "MATLAB Academy — Deep Learning", url: "https://matlabacademy.mathworks.com/details/deeplearning", description: "MathWorks deep learning onramp." },
      { name: "Math for ML", url: "https://mathforml.com", description: "Math foundations for machine learning." },
      { name: "IAMAI Academy", url: "https://iamai.academy/courses", description: "AI Academy courses on applied AI." },
      { name: "AWS DeepRacer", url: "https://student.deepracer.com", description: "Reinforcement learning through autonomous racing." },
      { name: "Cognitive Class (IBM)", url: "https://cognitiveclass.ai", description: "Free IBM AI and data science courses." },
      { name: "Class Central — AI", url: "https://www.classcentral.com/subject/ai", description: "Curated directory of the best AI courses." }
    ],
    books: [
      { title: "Hands-On Machine Learning", author: "Aurélien Géron", year: "3rd Ed", description: "Best practical ML book.", sciHub: `${SCIHUB}/geron+hands+on+machine+learning` },
      { title: "An Introduction to Statistical Learning", author: "James et al.", year: "2nd Ed", description: "Free textbook. Stat-focused ML.", sciHub: "", free: "https://www.statlearning.com" }
    ],
    apps: []
  },
  "cybersecurity-1": {
    freeCourses: [
      { name: "Introduction to Cyber Security", platform: "Cisco NetAcad", level: "Beginner", url: "https://www.netacad.com/courses/cybersecurity", description: "Free Cisco cybersecurity course." },
      { name: "Cybersecurity Specialization", platform: "Coursera (U Maryland)", level: "Intermediate", url: "https://www.coursera.org/specializations/cyber-security", description: "University cybersecurity specialization." }
    ],
    youtube: [
      { name: "Professor Messer", url: "https://www.youtube.com/@ProfessorMesser", description: "CompTIA Security+ free course." },
      { name: "John Hammond", url: "https://www.youtube.com/@JohnHammond010", description: "CTF walkthroughs and hacking tutorials." }
    ],
    websites: [
      { name: "TryHackMe", url: "https://tryhackme.com", description: "Learn cybersecurity through guided labs." },
      { name: "Hack The Box", url: "https://www.hackthebox.com", description: "Penetration testing practice." },
      { name: "OWASP", url: "https://owasp.org", description: "Web application security project." },
      { name: "ISC2 Certified in Cybersecurity", url: "https://www.isc2.org/landing/1mcc", description: "Free ISC2 entry-level cybersecurity certification." },
      { name: "Immersive Labs", url: "https://www.immersivelabs.com", description: "Hands-on cyber skills platform with real-world scenarios." },
      { name: "OPSWAT Academy", url: "https://get-started.opswatacademy.com", description: "Free critical infrastructure protection courses." },
      { name: "PICUS Security Academy", url: "https://academy.picussecurity.com/course/cyber-threat-intelligence", description: "Free cyber threat intelligence course." },
      { name: "Cybersecurity Base (MOOC.fi)", url: "https://cybersecuritybase.mooc.fi", description: "Free cybersecurity course from University of Helsinki." },
      { name: "FEMA Training", url: "https://training.fema.gov/is/crslist.aspx?lang=en", description: "Free emergency management and cybersecurity courses." },
      { name: "Cisco Networking Academy", url: "https://skillsforall.com", description: "Free Cisco cybersecurity and networking courses." }
    ],
    books: [
      { title: "The Web Application Hacker's Handbook", author: "Stuttard & Pinto", year: "2nd Ed", description: "Web security bible.", sciHub: `${SCIHUB}/web+application+hacker` },
      { title: "Hacking: The Art of Exploitation", author: "Jon Erickson", year: "2nd Ed", description: "Exploitation from the ground up.", sciHub: `${SCIHUB}/erickson+hacking+art+exploitation` }
    ],
    apps: []
  },
  "mobile-development": {
    freeCourses: [
      { name: "React Native Course", platform: "freeCodeCamp", level: "Intermediate", url: "https://www.freecodecamp.org/learn/mobile-development/", description: "Free React Native certification." },
      { name: "Flutter Course", platform: "Google", level: "Intermediate", url: "https://flutter.dev/learn", description: "Official Flutter learning path." }
    ],
    youtube: [
      { name: "William Candillon", url: "https://www.youtube.com/@WilliamCandillon", description: "React Native animations and components." },
      { name: "Flutter Mapp", url: "https://www.youtube.com/@FlutterMapp", description: "Flutter UI tutorials." }
    ],
    websites: [
      { name: "React Native Docs", url: "https://reactnative.dev", description: "Official React Native documentation." },
      { name: "Flutter Docs", url: "https://docs.flutter.dev", description: "Official Flutter documentation." },
      { name: "Expo", url: "https://expo.dev", description: "Easiest way to start with React Native." }
    ],
    books: [
      { title: "Programming React Native", author: "Evan Bacon", year: "1st Ed", description: "React Native development guide.", sciHub: `${SCIHUB}/react+native+programming` }
    ],
    apps: []
  },
  "cloud-computing": {
    freeCourses: [
      { name: "AWS Cloud Practitioner Essentials", platform: "AWS", level: "Beginner", url: "https://explore.skillbuilder.aws/learn/course/external/view/elearning/134/aws-cloud-practitioner-essentials", description: "Free AWS cloud basics course." },
      { name: "Cloud Computing Basics", platform: "freeCodeCamp", level: "Beginner", url: "https://www.freecodecamp.org/learn/cloud-computing/", description: "Free cloud computing certification." }
    ],
    youtube: [
      { name: "TechWorld with Nana", url: "https://www.youtube.com/@TechWorldwithNana", description: "Docker, Kubernetes, and DevOps." },
      { name: "AWS", url: "https://www.youtube.com/@AmazonWebServices", description: "Official AWS YouTube channel." }
    ],
    websites: [
      { name: "AWS Free Tier", url: "https://aws.amazon.com/free/", description: "12 months free tier for hands-on practice." },
      { name: "KodeKloud", url: "https://kodekloud.com", description: "Hands-on labs for DevOps tools." },
      { name: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google", description: "Google Cloud learning paths and hands-on labs." },
      { name: "AWS Training & Certification", url: "https://aws.amazon.com/certification/certified-cloud-practitioner/", description: "AWS cloud practitioner certification path." },
      { name: "IBM SkillsBuild", url: "https://skillsbuild.org", description: "Free IBM technology skills platform for students." },
      { name: "IBM Badges", url: "https://developer.ibm.com/badges/", description: "Earn IBM digital badges for completing courses." },
      { name: "Oracle Learning Explorer", url: "https://education.oracle.com/learning-explorer", description: "Free Oracle learning explorer programs." },
      { name: "Cloudera Certification", url: "https://www.cloudera.com/about/training/certification/ccp-data-engineer.html", description: "Cloudera Certified Data Engineer." },
      { name: "Salesforce Trailhead", url: "https://trailhead.salesforce.com/home", description: "Free Salesforce learning platform with badges." },
      { name: "Snowflake Training", url: "https://www.snowflake.com/snowflake-essentials-training/", description: "Free Snowflake data cloud training." }
    ],
    books: [
      { title: "Kubernetes in Action", author: "Marko Lukša", year: "2nd Ed", description: "Comprehensive Kubernetes guide.", sciHub: `${SCIHUB}/kubernetes+action+luksa` }
    ],
    apps: []
  },
  "data-science": {
    freeCourses: [
      { name: "Data Science Specialization", platform: "Johns Hopkins/Coursera", level: "Intermediate", url: "https://www.coursera.org/specializations/data-science-foundations-r", description: "R-based data science course." },
      { name: "Python Data Science Handbook", platform: "Free online", level: "Intermediate", url: "https://jakevdp.github.io/PythonDataScienceHandbook/", description: "Free book by Jake VanderPlas." }
    ],
    youtube: [
      { name: "Ken Jee", url: "https://www.youtube.com/@KenJee1", description: "Data science career and project tips." },
      { name: "Data School", url: "https://www.youtube.com/@DataSchool", description: "Pandas tutorials." }
    ],
    websites: [
      { name: "Kaggle", url: "https://www.kaggle.com", description: "Datasets and competitions." },
      { name: "Python Graph Gallery", url: "https://www.python-graph-gallery.com", description: "Visualization examples." },
      { name: "Towards Data Science", url: "https://towardsdatascience.com", description: "Data science articles and tutorials on Medium." },
      { name: "DataQuest", url: "https://www.dataquest.io/path/introduction-to-data-analysis-with-excel/", description: "Free data analysis with Excel course." },
      { name: "Google Analytics Academy", url: "https://analytics.google.com/analytics/academy/", description: "Free Google Analytics courses." },
      { name: "Teradata University", url: "https://learning-academics.teradata.com", description: "Free data analytics courses from Teradata." },
      { name: "DataExpert", url: "https://learn.dataexpert.io/programs", description: "Data engineering and analytics programs." },
      { name: "My Great Learning", url: "https://www.mygreatlearning.com/academy/learn-for-free/courses/data-visualization-with-power-bi", description: "Free Power BI and data visualization course." }
    ],
    books: [
      { title: "Python for Data Analysis", author: "Wes McKinney", year: "3rd Ed", description: "The pandas book by its creator.", sciHub: `${SCIHUB}/mckinney+python+data+analysis` }
    ],
    apps: []
  },
  "iot-embedded": {
    freeCourses: [
      { name: "Introduction to IoT", platform: "Cisco NetAcad", level: "Beginner", url: "https://www.netacad.com/courses/iot", description: "Free IoT course from Cisco." }
    ],
    youtube: [
      { name: "Paul McWhorter", url: "https://www.youtube.com/@PaulMcWhorter", description: "Arduino and Raspberry Pi tutorials." },
      { name: "Andreas Spiess", url: "https://www.youtube.com/@AndreasSpiess", description: "IoT sensors and electronics." }
    ],
    websites: [
      { name: "RandomNerdTutorials", url: "https://randomnerdtutorials.com", description: "Best Arduino/RPi project tutorials." },
      { name: "Arduino Docs", url: "https://docs.arduino.cc", description: "Official Arduino documentation." },
      { name: "Stanford IoT Certificate", url: "https://online.stanford.edu/programs/internet-things-graduate-certificate", description: "Stanford's IoT graduate certificate program." },
      { name: "Intro to IoT (MOOC.fi)", url: "https://courses.mooc.fi/org/uh-cs/courses/introduction-to-the-internet-of-things-mooc-2024--2025", description: "Free IoT course from University of Helsinki." },
      { name: "5G MOOC", url: "https://courses.mooc.fi/org/uh-cs/courses/5g-mooc", description: "Free 5G technology course from University of Helsinki." }
    ],
    books: [
      { title: "Internet of Things: A Hands-On Practical Guide", author: "Liang", year: "1st Ed", description: "Practical IoT development.", sciHub: `${SCIHUB}/liang+internet+things` }
    ],
    apps: []
  },
  "capstone-project": {
    freeCourses: [],
    youtube: [],
    websites: [
      { name: "GitHub Student Developer Pack", url: "https://education.github.com/pack", description: "Free tools for students." },
      { name: "Vercel", url: "https://vercel.com", description: "Free web deployment." },
      { name: "LinkedIn Learning — GenAI Path", url: "https://www.linkedin.com/learning/paths/career-essentials-in-generative-ai-by-microsoft-and-linkedin", description: "Free Career Essentials in Generative AI by Microsoft and LinkedIn." },
      { name: "Saylor Academy", url: "https://learn.saylor.org", description: "Free university-level courses with transferable credit." },
      { name: "Forage Virtual Internships", url: "https://www.theforage.com/course-catalog/data", description: "Free virtual internship programs from top companies." }
    ],
    books: [
      { title: "The Lean Startup", author: "Eric Ries", year: "1st Ed", description: "Build-Measure-Learn methodology.", sciHub: `${SCIHUB}/lean+startup+ries` }
    ],
    apps: []
  },
  "industry-internship": {
    freeCourses: [],
    youtube: [],
    websites: [
      { name: "LinkedIn", url: "https://linkedin.com", description: "Professional networking." },
      { name: "Glassdoor", url: "https://glassdoor.com", description: "Company reviews and salaries." },
      { name: "HackerRank Certifications", url: "https://www.hackerrank.com/domains/data-structures", description: "Earn certifications in data structures and algorithms." },
      { name: "BitDegree", url: "https://www.bitdegree.org/", description: "Free and paid online tech courses." },
      { name: "Programiranje.ba", url: "https://programiranje.ba/", description: "Bosnian programming community and tutorials." },
      { name: "The Campster (BiH)", url: "https://www.thecampster.com/ba/ponuda-tecajeva/programiranje", description: "Programming courses available in BiH." },
      { name: "Bit Alliance (BiH)", url: "https://bit-alliance.ba/members/", description: "Bosnian tech alliance — companies and opportunities." }
    ],
    books: [],
    apps: []
  },
  "data-structures-2": {
    freeCourses: [],
    youtube: [
      { name: "Abdul Bari", url: "https://www.youtube.com/@abdul_bari", description: "Advanced data structure implementations." }
    ],
    websites: [
      { name: "CP-Algorithms", url: "https://cp-algorithms.com", description: "Algorithm encyclopedia." }
    ],
    books: [
      { title: "Introduction to Algorithms (CLRS)", author: "Cormen et al.", year: "4th Ed", description: "Advanced chapters.", sciHub: `${SCIHUB}/clrs+introduction+algorithms` }
    ],
    apps: []
  },
  "ai-ethics": {
    freeCourses: [
      { name: "AI Ethics", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/ai-ethics", description: "Google's AI ethics course." }
    ],
    youtube: [
      { name: "CGP Grey", url: "https://www.youtube.com/@CGPGrey", description: "Thought-provoking automation videos." }
    ],
    websites: [
      { name: "AI Now Institute", url: "https://ainowinstitute.org", description: "AI social implications research." },
      { name: "AI in Society (MOOC.fi)", url: "https://courses.mooc.fi/org/uh-cs/courses/ai-in-society", description: "Free course on AI's impact on society from University of Helsinki." },
      { name: "Ethics of AI (MOOC.fi)", url: "https://ethics-of-ai.mooc.fi", description: "Free AI ethics course from University of Helsinki." },
      { name: "Computing and Society", url: "https://courses.mooc.fi/org/uh-cs/courses/computing-and-society-an-introduction", description: "Free course on computing's societal impact." },
      { name: "AI Governance (Securiti)", url: "https://education.securiti.ai/certifications/ai-governance/", description: "Free AI governance certification." }
    ],
    books: [
      { title: "Weapons of Math Destruction", author: "Cathy O'Neil", year: "1st Ed", description: "Algorithms and bias.", sciHub: `${SCIHUB}/weapons+math+destruction+oneil` },
      { title: "The Alignment Problem", author: "Brian Christian", year: "1st Ed", description: "AI safety and ethics.", sciHub: `${SCIHUB}/alignment+problem+christian` }
    ],
    apps: []
  },
  "devops-practices": {
    freeCourses: [
      { name: "Introduction to DevOps", platform: "LinuxFoundation/edX", level: "Intermediate", url: "https://www.edx.org/learn/devops", description: "Linux Foundation DevOps course." },
      { name: "OpenClassrooms — Agile at Scale", platform: "OpenClassrooms", level: "Intermediate", url: "https://openclassrooms.com/en/courses/7434371-adopt-agile-at-scale", description: "Free course on adopting Agile at scale." }
    ],
    youtube: [
      { name: "TechWorld with Nana", url: "https://www.youtube.com/@TechWorldwithNana", description: "Docker, K8s, and CI/CD." },
      { name: "Fireship", url: "https://www.youtube.com/@Fireship", description: "DevOps concepts in 100 seconds." }
    ],
    websites: [
      { name: "GitHub Actions Docs", url: "https://docs.github.com/en/actions", description: "CI/CD with GitHub Actions." },
      { name: "Kubernetes Docs", url: "https://kubernetes.io/docs", description: "Official K8s documentation." },
      { name: "Astronomer Academy", url: "https://academy.astronomer.io/page/learning-paths", description: "Free Apache Airflow and data engineering courses." },
      { name: "Celonis Academy", url: "https://academy.celonis.com/pages/microlearning", description: "Free process mining and automation microlearning." },
      { name: "DevOpsCube", url: "https://devopscube.com/pluralsight-free-subscription/", description: "DevOps tutorials and free Pluralsight access info." }
    ],
    books: [
      { title: "The Phoenix Project", author: "Gene Kim", year: "1st Ed", description: "DevOps novel — tells the story.", sciHub: `${SCIHUB}/phoenix+project+gene+kim` },
      { title: "Site Reliability Engineering", author: "Google SRE Team", year: "1st Ed", description: "FREE online. Google's SRE practices.", sciHub: "", free: "https://sre.google/sre-book/table-of-contents/" }
    ],
    apps: []
  },
  "full-stack-project": {
    freeCourses: [
      { name: "Full Stack Open", platform: "University of Helsinki", level: "Advanced", url: "https://fullstackopen.com", description: "FREE full-stack course. React, Node, GraphQL." }
    ],
    youtube: [
      { name: "Lama Dev", url: "https://www.youtube.com/@LamaDev", description: "Full-stack project tutorials." }
    ],
    websites: [
      { name: "Next.js Docs", url: "https://nextjs.org/docs", description: "Official Next.js documentation." },
      { name: "Vercel", url: "https://vercel.com", description: "Deploy Next.js apps for free." },
      { name: "Railway.app", url: "https://railway.app", description: "Easy backend hosting." },
      { name: "Webflow University", url: "https://university.webflow.com", description: "Free web design and development courses." },
      { name: "Notion", url: "https://www.notion.so", description: "All-in-one workspace for project management and documentation." }
    ],
    books: [
      { title: "Node.js Design Patterns", author: "Mario Casciaro", year: "3rd Ed", description: "Advanced Node.js patterns.", sciHub: `${SCIHUB}/nodejs+design+patterns+casciaro` }
    ],
    apps: []
  },
  "it-ethics-law": {
    freeCourses: [
      { name: "GDPR Course", platform: "Free", level: "Beginner", url: "https://gdpr.eu", description: "Free GDPR guide." }
    ],
    youtube: [],
    websites: [
      { name: "ChooseALicense", url: "https://choosealicense.com", description: "License comparison tool." },
      { name: "EFF", url: "https://www.eff.org", description: "Electronic Frontier Foundation." },
      { name: "The Open Source Way", url: "https://www.theopensourceway.org/the_open_source_way_guidebook-2.0.html", description: "Open source community guidebook." },
      { name: "Sci-Hub", url: "https://sci-hub.se/", description: "Free access to academic papers (legal status varies by country)." }
    ],
    books: [
      { title: "Free as in Freedom", author: "Richard Stallman", year: "2nd Ed", description: "Free online. Stallman's biography.", sciHub: "", free: "https://shop.fsf.org/books/free-as-in-freedom-richard-stallman-crusade-for-free-software" }
    ],
    apps: []
  },
  "entrepreneurship-it": {
    freeCourses: [
      { name: "Startup School", platform: "Y Combinator", level: "Beginner", url: "https://www.startupschool.org", description: "Free course from the best accelerator." }
    ],
    youtube: [
      { name: "Y Combinator", url: "https://www.youtube.com/@ycombinator", description: "Startup advice from YC." }
    ],
    websites: [
      { name: "Product Hunt", url: "https://producthunt.com", description: "Discover new products." },
      { name: "Indie Hackers", url: "https://www.indiehackers.com", description: "Bootstrapped founder community." }
    ],
    books: [
      { title: "The Mom Test", author: "Rob Fitzpatrick", year: "1st Ed", description: "How to talk to customers.", sciHub: `${SCIHUB}/mom+test+fitzpatrick` },
      { title: "Zero to One", author: "Peter Thiel", year: "1st Ed", description: "Startup philosophy.", sciHub: `${SCIHUB}/zero+one+thiel` }
    ],
    apps: []
  },
  "research-methods": {
    freeCourses: [],
    youtube: [],
    websites: [
      { name: "Google Scholar", url: "https://scholar.google.com/citations?view_op=new_profile&hl=en", description: "Academic paper search and citations." },
      { name: "Overleaf", url: "https://www.overleaf.com", description: "Free LaTeX editor." },
      { name: "Connected Papers", url: "https://www.connectedpapers.com", description: "Paper visualization." },
      { name: "Nature Scientific Data", url: "https://www.nature.com/sdata/", description: "Scientific Data journal — data descriptors and methods." },
      { name: "Stanford Free Courses", url: "https://online.stanford.edu/free-courses", description: "Free Stanford online courses across disciplines." },
      { name: "Towards Data Science", url: "https://towardsdatascience.com", description: "Data science research articles and tutorials." }
    ],
    books: [
      { title: "How to Read a Paper", author: "S. Keshav", year: "3rd Ed", description: "Free. Efficient paper reading.", sciHub: "", free: "https://blues.cs.berkeley.edu/wp-content/uploads/2017/10/paper.pdf" }
    ],
    apps: []
  }
};
