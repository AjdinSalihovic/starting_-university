// ═══════════════════════════════════════════════════════════════════════════════
// Faculty of Information Technology — Software Engineering
// Inspired by International Burch University, Sarajevo
// 4-Year Bachelor Program (240 ECTS) — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const IT_CURRICULUM = {
  1: {
    title: "Foundations of Computing",
    subtitle: "Year 1 — Building Blocks",
    description: "Master the fundamental concepts of computer science, programming, and mathematics that form the backbone of every software system.",
    credits: 60,
    survivalTips: [
      "Start coding from day one — don't just read, build things",
      "Master Git early — it will save you hundreds of hours later",
      "Form study groups for math courses, practice problems together",
      "Build a personal project alongside coursework to reinforce learning",
      "Don't skip the math — it becomes critical in algorithms and AI courses"
    ],
    subjects: [
      {
        id: "intro-programming",
        name: "Introduction to Programming",
        nameLatin: "Introductiones ad Programmandum",
        semester: 1,
        credits: 7,
        color: "#4a90d9",
        difficulty: 2,
        weeklyStudyHours: 10,
        description: "Learn programming fundamentals using Python — variables, control flow, functions, data structures, and basic algorithms.",
        whyItMatters: "Every software engineer starts here. This course determines whether you love or hate programming.",
        examFormat: "Written exam (coding problems on paper) + practical exam (live coding task in IDE) + 3 assignments",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Variables, data types, and operators",
          "Control flow: if/else, loops (for, while)",
          "Functions and scope",
          "Lists, dictionaries, tuples, sets",
          "File I/O and exception handling",
          "Object-oriented programming basics (classes, objects, inheritance)",
          "Recursion fundamentals",
          "Introduction to algorithms (sorting, searching)",
          "Debugging and code documentation",
          "Introduction to version control (Git basics)"
        ],
        topicDetails: {
          "Variables, data types, and operators": "Understand how computers store and manipulate data. Learn int, float, string, boolean types, and arithmetic/logical/comparison operators.",
          "Control flow: if/else, loops (for, while)": "Master decision-making and repetition in programs. Learn when to use for vs while loops, nested conditions, and break/continue statements.",
          "Functions and scope": "Write reusable code blocks. Understand parameters, return values, local vs global scope, and the DRY principle.",
          "Lists, dictionaries, tuples, sets": "Work with Python's built-in data structures. Know when to use each: lists for ordered data, dicts for key-value pairs, sets for uniqueness.",
          "File I/O and exception handling": "Read/write files, handle errors gracefully with try/except blocks, and understand common file formats (txt, csv, json).",
          "Object-oriented programming basics (classes, objects, inheritance)": "Design programs using classes. Understand encapsulation, inheritance, polymorphism, and when OOP is appropriate.",
          "Recursion fundamentals": "Solve problems by having functions call themselves. Understand base cases, call stacks, and when recursion vs iteration is preferred.",
          "Introduction to algorithms (sorting, searching)": "Learn bubble sort, selection sort, insertion sort, binary search, and understand Big-O notation basics.",
          "Debugging and code documentation": "Use print debugging, breakpoints, and learn to write clear comments and docstrings.",
          "Introduction to version control (Git basics)": "Initialize repos, make commits, create branches, and collaborate using GitHub."
        },
        keyConcepts: [
          "Think algorithmically before coding",
          "Test your code with edge cases (empty, null, negative, large inputs)",
          "Read error messages carefully — they tell you exactly what's wrong",
          "Write readable code: meaningful variable names, proper indentation",
          "Practice on LeetCode Easy problems from week 1"
        ],
        highYieldFacts: [
          "Python uses 0-based indexing: first element is at index 0",
          "A function with no return statement returns None",
          "Dictionaries in Python 3.7+ preserve insertion order",
          "Git commit messages should be imperative: 'Add feature' not 'Added feature'",
          "List comprehension: [x*2 for x in range(10)] is faster than a for loop",
          "The 'self' parameter in Python class methods refers to the instance itself"
        ],
        mnemonics: [
          { term: "OOP Pillars", mnemonic: "Encapsulation, Inheritance, Polymorphism, Abstraction — Remember: 'Every Indian Produces Apples'" },
          { term: "Git Commands Order", mnemonic: "status → add → commit → push — 'Some Always Celebrate Progress'" },
          { term: "Data Structures Speed", mnemonic: "List = slow search, Dict = fast lookup — 'Lists Lose, Dicts Dominate'" }
        ],
        practicalSkills: [
          "Write Python programs from scratch to solve given problems",
          "Use Git for version control (init, add, commit, push, pull, branch)",
          "Debug code using print statements and IDE debugger",
          "Read and understand error tracebacks",
          "Collaborate on a small group project using GitHub"
        ],
        learningOutcomes: [
          "Write programs using variables, loops, conditionals, and functions",
          "Design simple object-oriented programs",
          "Use Git for basic version control",
          "Analyze time complexity of simple algorithms",
          "Debug and test programs systematically"
        ],
        clinicalCorrelation: "In software engineering, 'clinical correlation' is debugging — connecting symptoms (error messages) to root causes (bugs) and applying fixes.",
        studyTips: [
          "Code every day — even 30 minutes of practice builds muscle memory",
          "Type out examples from lectures instead of copy-pasting",
          "Build a personal project (calculator, to-do app, game) alongside coursework",
          "Use Python Tutor (pythontutor.com) to visualize code execution",
          "Practice on HackerRank or LeetCode Easy problems weekly"
        ],
        examFormat: "Written exam (50%) + Practical coding exam (30%) + Assignments (20%)",
        keyTextbooks: [
          "Python Crash Course (Eric Matthes)",
          "Automate the Boring Stuff with Python (Al Sweigart)",
          "Think Python (Allen Downey)",
          "Introduction to Algorithms (Cormen et al.)"
        ],
        prerequisites: [],
        relatedSubjects: ["data-structures-1", "web-development-1"],
        onlineResources: [
          { name: "Python.org Tutorial", description: "Official Python documentation and tutorials" },
          { name: "freeCodeCamp (YouTube)", description: "Comprehensive Python course for beginners" },
          { name: "Codecademy Python", description: "Interactive Python course with browser-based coding" },
          { name: "HackerRank", description: "Practice coding challenges and earn certificates" },
          { name: "Real Python", description: "In-depth Python tutorials and articles" }
        ]
      },
      {
        id: "math-discrete",
        name: "Discrete Mathematics",
        nameLatin: "Mathematica Discreta",
        semester: 1,
        credits: 6,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Logic, set theory, combinatorics, graph theory, and algebraic structures — the mathematical language of computer science.",
        whyItMatters: "Discrete math is the foundation of algorithms, cryptography, databases, and AI. Without it, you can't truly understand CS.",
        examFormat: "Written exam (proofs + problem solving)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Propositional logic and truth tables",
          "Predicate logic and quantifiers",
          "Sets, relations, and functions",
          "Mathematical induction and proof techniques",
          "Combinatorics (permutations, combinations)",
          "Graph theory basics (vertices, edges, paths, trees)",
          "Recurrence relations",
          "Boolean algebra",
          "Number theory basics (modular arithmetic, GCD)",
          "Introduction to formal languages"
        ],
        topicDetails: {
          "Propositional logic and truth tables": "Learn AND, OR, NOT, XOR, IMPLIES operators. Construct truth tables and evaluate compound propositions.",
          "Predicate logic and quantifiers": "Universal (∀) and existential (∃) quantifiers. Translate English statements into logical formulas.",
          "Sets, relations, and functions": "Set operations (union, intersection, complement), equivalence relations, injective/surjective/bijective functions.",
          "Mathematical induction and proof techniques": "Prove statements for all natural numbers using base case + inductive step. Also learn direct proof and contradiction.",
          "Combinatorics (permutations, combinations)": "Count objects systematically. Pascal's triangle, binomial theorem, pigeonhole principle.",
          "Graph theory basics (vertices, edges, paths, trees)": "Model relationships using graphs. Euler/Hamilton paths, graph coloring, spanning trees.",
          "Recurrence relations": "Define sequences recursively. Solve linear recurrences for algorithm analysis.",
          "Boolean algebra": "Simplify logical expressions using laws (De Morgan's, distributive, etc.). Karnaugh maps for simplification.",
          "Number theory basics (modular arithmetic, GCD)": "Euclidean algorithm, Fermat's little theorem — foundations of cryptography.",
          "Introduction to formal languages": "Regular expressions, finite automata, context-free grammars — how compilers understand code."
        },
        keyConcepts: [
          "Master truth tables — they appear in every exam",
          "Practice proofs until they become natural",
          "Graph theory connects to real-world problems (social networks, routing)",
          "Modular arithmetic is the backbone of cryptography",
          "Recursion in math = recursion in programming"
        ],
        highYieldFacts: [
          "P → Q is equivalent to ¬P ∨ Q",
          "De Morgan's Laws: ¬(A∧B) = ¬A∨¬B and ¬(A∨B) = ¬A∧¬B",
          "The number of subsets of a set with n elements is 2^n",
          "Euler's formula for planar graphs: V - E + F = 2",
          "A graph is bipartite if and only if it contains no odd cycles",
          "Modular arithmetic: (a+b) mod n = ((a mod n) + (b mod n)) mod n"
        ],
        mnemonics: [
          { term: "P → Q truth table", mnemonic: "Only false when P is true and Q is false — 'The Promise (P) is broken only when kept (P) but not delivered (Q)'" },
          { term: "Permutation vs Combination", mnemonic: "Order Matters = Permutation (P), Order doesn't = Combination (C) — 'People in Line = Permutation'" },
          { term: "Pigeonhole Principle", mnemonic: "If n+1 pigeons in n holes, one hole has 2 — 'You can't avoid double-up'" }
        ],
        practicalSkills: [
          "Construct and evaluate truth tables",
          "Write mathematical proofs (induction, contradiction)",
          "Model real-world problems as graphs",
          "Simplify Boolean expressions",
          "Solve recurrence relations for algorithm analysis"
        ],
        learningOutcomes: [
          "Apply logical reasoning to solve problems",
          "Construct valid mathematical proofs",
          "Model problems using sets, relations, and graphs",
          "Analyze algorithms using recurrence relations",
          "Use discrete math concepts in programming"
        ],
        clinicalCorrelation: "Discrete math is to CS what anatomy is to medicine — the foundational structure everything else is built upon.",
        studyTips: [
          "Draw truth tables by hand repeatedly until they're automatic",
          "Practice proofs on paper — don't just read solutions",
          "Use Brilliant.org for visual interactive discrete math",
          "Work through problems from the textbook, not just examples",
          "Form a study group — explaining proofs to others reinforces understanding"
        ],
        keyTextbooks: [
          "Discrete Mathematics and Its Applications (Kenneth Rosen)",
          "Discrete Mathematics with Applications (Susanna Epp)",
          "How to Prove It (Daniel Velleman)"
        ],
        prerequisites: [],
        relatedSubjects: ["algorithms-1", "linear-algebra"],
        onlineResources: [
          { name: "Mathigon Polypad", description: "Interactive visual discrete math tools" },
          { name: "3Blue1Brown (YouTube)", description: "Beautiful math visualizations" },
          { name: "Brilliant.org", description: "Interactive discrete math course" },
          { name: "Professor Leonard (YouTube)", description: "Full university-level math lectures" }
        ]
      },
      {
        id: "web-development-1",
        name: "Web Development I",
        nameLatin: "Informatio et Communicatio I",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 2,
        weeklyStudyHours: 10,
        description: "HTML5, CSS3, and responsive web design — build your first websites from scratch.",
        whyItMatters: "Web development is the most accessible and in-demand skill in IT. Every business needs a website.",
        examFormat: "Portfolio of 5 websites (60%) + Final project (40%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "HTML5 semantic elements and document structure",
          "CSS3 selectors, box model, and layouts",
          "Flexbox and CSS Grid",
          "Responsive design and media queries",
          "CSS animations and transitions",
          "Accessibility (ARIA, semantic HTML)",
          "Web standards and browser compatibility",
          "DevTools for debugging and inspection",
          "Introduction to web hosting and deployment",
          "Version control for web projects"
        ],
        topicDetails: {
          "HTML5 semantic elements and document structure": "Use header, nav, main, article, section, footer properly. Build accessible, well-structured pages.",
          "CSS3 selectors, box model, and layouts": "Master specificity, inheritance, padding, margin, border, and how elements are sized.",
          "Flexbox and CSS Grid": "Two modern layout systems. Flexbox for 1D layouts, Grid for 2D. Know when to use each.",
          "Responsive design and media queries": "Make websites work on all screen sizes. Mobile-first approach.",
          "CSS animations and transitions": "Add motion to websites: hover effects, keyframe animations, transform properties.",
          "Accessibility (ARIA, semantic HTML)": "Make websites usable by everyone, including screen reader users.",
          "Web standards and browser compatibility": "W3C standards, progressive enhancement, cross-browser testing.",
          "DevTools for debugging and inspection": "Chrome/Firefox DevTools for inspecting elements, debugging CSS, network analysis.",
          "Introduction to web hosting and deployment": "Deploy websites using GitHub Pages, Netlify, or Vercel.",
          "Version control for web projects": "Use Git for tracking changes in HTML/CSS/JS projects."
        },
        keyConcepts: [
          "The box model is the foundation of all CSS layout",
          "Flexbox for rows/columns, Grid for complex 2D layouts",
          "Mobile-first design: start with phone, scale up",
          "Semantic HTML improves SEO and accessibility",
          "Always validate your HTML and CSS"
        ],
        highYieldFacts: [
          "display: flex creates a flex container; display: grid creates a grid container",
          "margin: auto centers a block element horizontally",
          "position: fixed stays in viewport; position: sticky scrolls then sticks",
          "@media (max-width: 768px) targets tablets and below",
          "alt text on images is required for accessibility",
          "CSS specificity: !important > inline > #id > .class > element"
        ],
        mnemonics: [
          { term: "CSS Box Model", mnemonic: "Content → Padding → Border → Margin — 'CPBM' like 'Can Please Be Mine'" },
          { term: "Flex vs Grid", mnemonic: "Flex = flow (1D), Grid = grid (2D) — 'Flex Flows, Grid Grabs'" },
          { term: "HTML5 Semantic Tags", mnemonic: "header nav main article section footer aside — 'Happy Nerds Make Awesome Sandwiches For All'" }
        ],
        practicalSkills: [
          "Build responsive websites from scratch using HTML and CSS",
          "Use Flexbox and CSS Grid for complex layouts",
          "Debug layout issues using browser DevTools",
          "Deploy websites to GitHub Pages or Netlify",
          "Write accessible HTML following WCAG guidelines"
        ],
        learningOutcomes: [
          "Create well-structured HTML documents",
          "Apply CSS layouts using Flexbox and Grid",
          "Build responsive websites for all screen sizes",
          "Deploy websites to production",
          "Follow web accessibility guidelines"
        ],
        clinicalCorrelation: "Front-end development is the 'user interface' of software — like how a doctor's bedside manner affects patient experience.",
        studyTips: [
          "Rebuild popular websites (Apple, Spotify) to practice layouts",
          "Use CSS-Tricks and MDN as references daily",
          "Practice Flexbox with Flexbox Froggy game",
          "Build a portfolio site — it's your professional showcase",
          "Learn DevTools shortcuts — they save hours of debugging"
        ],
        keyTextbooks: [
          "HTML and CSS: Design and Build Websites (Jon Duckett)",
          "Learning Web Design (Jennifer Robbins)",
          "CSS: The Definitive Guide (Eric Meyer)"
        ],
        prerequisites: [],
        relatedSubjects: ["intro-programming", "web-development-2"],
        onlineResources: [
          { name: "MDN Web Docs", description: "The definitive web development reference" },
          { name: "freeCodeCamp", description: "Free responsive web design certification" },
          { name: "Flexbox Froggy", description: "Learn Flexbox through a fun game" },
          { name: "CSS-Tricks", description: "Articles, guides, and cheatsheets for CSS" },
          { name: "Kevin Powell (YouTube)", description: "Best CSS/responsive design tutorials" }
        ]
      },
      {
        id: "linear-algebra",
        name: "Linear Algebra",
        nameLatin: "Algebra Linearis",
        semester: 1,
        credits: 5,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Vectors, matrices, eigenvalues, and vector spaces — essential for graphics, machine learning, and data science.",
        whyItMatters: "Every 3D game, every AI model, every data visualization uses linear algebra. It's the math of the digital world.",
        examFormat: "Written exam (problems + proofs)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Systems of linear equations and Gaussian elimination",
          "Vectors in R^n and vector operations",
          "Matrices and matrix operations",
          "Determinants and their properties",
          "Vector spaces and subspaces",
          "Linear independence, basis, and dimension",
          "Linear transformations",
          "Eigenvalues and eigenvectors",
          "Orthogonality and least squares",
          "Applications: computer graphics and PCA"
        ],
        topicDetails: {
          "Systems of linear equations and Gaussian elimination": "Solve multiple equations simultaneously using row reduction. Understand consistent, inconsistent, and underdetermined systems.",
          "Vectors in R^n and vector operations": "Add, subtract, scale, dot product, cross product. Understand magnitude and direction.",
          "Matrices and matrix operations": "Add, multiply, transpose, invert matrices. Understand identity matrix and its properties.",
          "Determinants and their properties": "Calculate 2x2 and 3x3 determinants. Use cofactor expansion. Understand relationship between determinant and invertibility.",
          "Vector spaces and subspaces": "Understand abstract vector spaces. Row space, column space, null space of a matrix.",
          "Linear independence, basis, and dimension": "Determine if vectors are independent. Find basis and dimension of vector spaces.",
          "Linear transformations": "Functions between vector spaces. Matrix representation of transformations.",
          "Eigenvalues and eigenvectors": "Find eigenvalues by solving characteristic equation. Understand diagonalization.",
          "Orthogonality and least squares": "Gram-Schmidt process. Solve overdetermined systems using least squares approximation.",
          "Applications: computer graphics and PCA": "Rotation, scaling, translation matrices in 3D graphics. Principal Component Analysis for data reduction."
        },
        keyConcepts: [
          "Matrix multiplication is NOT commutative: AB ≠ BA",
          "Determinant = 0 means matrix is singular (non-invertible)",
          "Eigenvalues tell you the 'natural frequencies' of a system",
          "PCA reduces dimensions while preserving maximum variance",
          "The rank of a matrix = dimension of its column space"
        ],
        highYieldFacts: [
          "det(AB) = det(A) × det(B)",
          "A matrix is invertible if and only if det(A) ≠ 0",
          "The transpose of a product: (AB)^T = B^T × A^T",
          "A set of vectors is linearly independent iff the only solution to Ax=0 is x=0",
          "Eigenvalue λ satisfies det(A - λI) = 0",
          "Orthogonal matrices preserve lengths: ||Qx|| = ||x||"
        ],
        mnemonics: [
          { term: "Matrix Multiplication", mnemonic: "Row × Column — 'RACE: Rows Across, Columns Enter'" },
          { term: "Determinant Sign", mnemonic: "Positive = preserves orientation, Negative = flips — 'Green Light Go, Red Light Reverse'" },
          { term: "Eigenmeaning", mnemonic: "Eigen means 'characteristic' in German — eigenvalues characterize the matrix" }
        ],
        practicalSkills: [
          "Solve systems of equations using row reduction",
          "Compute determinants and inverses by hand and with NumPy",
          "Find eigenvalues and eigenvectors",
          "Apply PCA to reduce dataset dimensions",
          "Use matrices to perform 2D/3D transformations"
        ],
        learningOutcomes: [
          "Solve systems of linear equations",
          "Compute with vectors and matrices",
          "Determine properties of vector spaces",
          "Apply eigenvalue methods to practical problems",
          "Use linear algebra in graphics and data science"
        ],
        clinicalCorrelation: "Linear algebra is to AI/ML what anatomy is to surgery — the essential structural knowledge that everything else builds upon.",
        studyTips: [
          "Practice matrix operations by hand before using calculators",
          "Watch 3Blue1Brown's Essence of Linear Algebra series",
          "Use GeoGebra to visualize vectors and transformations",
          "Solve practice exams — linear algebra exams follow patterns",
          "Connect abstract concepts to applications (graphics, ML)"
        ],
        keyTextbooks: [
          "Linear Algebra and Its Applications (David Lay)",
          "Introduction to Linear Algebra (Gilbert Strang)",
          "Linear Algebra Done Right (Sheldon Axler)"
        ],
        prerequisites: [],
        relatedSubjects: ["algorithms-1", "machine-learning-1"],
        onlineResources: [
          { name: "3Blue1Brown (YouTube)", description: "Essence of Linear Algebra video series" },
          { name: "MIT OpenCourseWare 18.06", description: "Gilbert Strang's full linear algebra course" },
          { name: "Khan Academy Linear Algebra", description: "Step-by-step linear algebra practice" },
          { name: "GeoGebra", description: "Visualize vectors, matrices, and transformations" }
        ]
      },
      {
        id: "computer-systems",
        name: "Computer Systems Fundamentals",
        nameLatin: "Fundamenta Systematis Computatoris",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "How computers work at the hardware level — binary, processors, memory, and assembly language basics.",
        whyItMatters: "Understanding hardware makes you a better software engineer. You'll write more efficient code when you know what the machine actually does.",
        examFormat: "Written exam (50%) + Lab assignments (50%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Number systems (binary, octal, hexadecimal)",
          "Boolean logic gates and circuits",
          "CPU architecture (fetch-decode-execute cycle)",
          "Memory hierarchy (registers, cache, RAM, disk)",
          "Assembly language basics (x86 or ARM)",
          "Data representation (integers, floats, strings)",
          "Instruction set architecture",
          "I/O systems and interrupts",
          "Performance metrics and optimization basics",
          "Introduction to digital logic design"
        ],
        keyConcepts: [
          "Everything in a computer is binary — on or off",
          "The fetch-decode-execute cycle is the heartbeat of a CPU",
          "Cache is fast but small, RAM is big but slow, disk is huge but very slow",
          "Two's complement is how negative numbers are stored",
          "Floating point has precision limits — that's why 0.1 + 0.2 ≠ 0.3"
        ],
        highYieldFacts: [
          "1 byte = 8 bits, can represent 0-255 (unsigned) or -128 to 127 (signed)",
          "Two's complement: flip bits and add 1 for negation",
          "IEEE 754 float: 1 sign + 8 exponent + 23 mantissa bits",
          "Cache hit = data found in cache (fast), cache miss = must go to RAM (slow)",
          "A 32-bit address bus can address 4GB of memory",
          "Pipeline hazards: data, control, structural"
        ],
        mnemonics: [
          { term: "Binary Prefixes", mnemonic: "K=2^10, M=2^20, G=2^30, T=2^40 — 'Kings Make Great Toast'" },
          { term: "Fetch-Decode-Execute", mnemonic: "FDE — 'First Decide, then Execute'" }
        ],
        practicalSkills: [
          "Convert between number systems (binary, hex, decimal)",
          "Read simple assembly code",
          "Use a simulator to trace CPU execution",
          "Measure program performance using hardware counters",
          "Design simple digital circuits"
        ],
        learningOutcomes: [
          "Convert between number representations",
          "Explain CPU architecture and execution model",
          "Write and trace basic assembly programs",
          "Analyze memory hierarchy effects on performance",
          "Design basic digital logic circuits"
        ],
        clinicalCorrelation: "Computer systems is like physiology for IT — understanding how the 'body' of a computer works before you can optimize its 'health' (performance).",
        studyTips: [
          "Draw the CPU datapath by hand — it clarifies everything",
          "Use online binary converters to practice number conversions",
          "Watch Ben Eater's YouTube series on building an 8-bit computer",
          "Practice assembly in an online simulator like NASM or Sim8086",
          "Understand WHY things work, not just HOW"
        ],
        keyTextbooks: [
          "Computer Organization and Design (Patterson & Hennessy)",
          "The Elements of Computing Systems (Nisan & Schocken)",
          "Computer Systems: A Programmer's Perspective (Bryant & O'Hallaron)"
        ],
        prerequisites: [],
        relatedSubjects: ["data-structures-1", "intro-programming"],
        onlineResources: [
          { name: "Ben Eater (YouTube)", description: "Build an 8-bit computer on breadboards — best CS hardware course" },
          { name: "Nand2Tetris", description: "Build a computer from first principles (NAND gates to OS)" },
          { name: "CS 61C (Berkeley)", description: "Great computer systems course on YouTube" },
          { name: "Logisim Evolution", description: "Digital circuit simulator for practice" }
        ]
      },
      {
        id: "math-probability",
        name: "Probability and Statistics",
        nameLatin: "Probabilitas et Statistica",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Probability theory, statistical inference, distributions, and hypothesis testing — essential for data science and machine learning.",
        whyItMatters: "Every decision in tech involves data. Probability and statistics teach you to make data-driven decisions.",
        examFormat: "Written exam (60%) + Data analysis project (40%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Descriptive statistics (mean, median, mode, variance, std dev)",
          "Probability axioms and rules",
          "Conditional probability and Bayes' theorem",
          "Random variables (discrete and continuous)",
          "Common distributions (Binomial, Poisson, Normal, Uniform)",
          "Central Limit Theorem",
          "Statistical estimation and confidence intervals",
          "Hypothesis testing (z-test, t-test, chi-square)",
          "Correlation and linear regression",
          "Introduction to Bayesian statistics"
        ],
        keyConcepts: [
          "Bayes' Theorem: P(A|B) = P(B|A)×P(A) / P(B) — the most important formula in statistics",
          "Normal distribution is everywhere — thanks to CLT",
          "p-value < 0.05 is the standard significance threshold",
          "Correlation does NOT imply causation",
          "Sample size affects the reliability of results"
        ],
        highYieldFacts: [
          "Variance = E[X²] - (E[X])²",
          "CLT: sample means approach normal distribution regardless of population",
          "95% of data falls within ±2 standard deviations of the mean (normal)",
          "Bayes' theorem reverses conditional probabilities",
          "Type I error = false positive, Type II error = false negative",
          "R² measures how much variance the model explains"
        ],
        mnemonics: [
          { term: "Bayes Theorem", mnemonic: "Posterior = (Likelihood × Prior) / Evidence — 'PLP/E' like 'Please Pay Late Penalties Every'" },
          { term: "Type I vs Type II Error", mnemonic: "Type I = False Positive (cry wolf), Type II = False Negative (missed detection)" },
          { term: "Measures of Center", mnemonic: "Mean is sensitive to outliers, Median is robust — 'Median is Tough'" }
        ],
        practicalSkills: [
          "Calculate descriptive statistics from datasets",
          "Apply probability rules to solve problems",
          "Perform hypothesis tests and interpret results",
          "Build linear regression models",
          "Use Python (pandas, scipy) for statistical analysis"
        ],
        learningOutcomes: [
          "Calculate and interpret descriptive statistics",
          "Apply probability rules and Bayes' theorem",
          "Perform hypothesis testing and construct confidence intervals",
          "Build and evaluate simple regression models",
          "Use statistical software for data analysis"
        ],
        clinicalCorrelation: "Statistics is the backbone of evidence-based practice — in medicine AND in tech. A/B testing is hypothesis testing applied to product decisions.",
        studyTips: [
          "Practice problems daily — statistics is learned by doing",
          "Use real datasets from Kaggle for practice projects",
          "Watch StatQuest (YouTube) for intuitive explanations",
          "Master Bayes' theorem — it appears in interviews and exams",
          "Learn to use Python pandas + scipy for analysis"
        ],
        keyTextbooks: [
          "Probability and Statistics for Engineering (Walpole)",
          "The Elements of Statistical Learning (Hastie, Tibshirani)",
          "Think Stats (Allen Downey)"
        ],
        prerequisites: [],
        relatedSubjects: ["machine-learning-1", "algorithms-1"],
        onlineResources: [
          { name: "StatQuest (YouTube)", description: "The best statistics explanations on the internet" },
          { name: "Khan Academy Statistics", description: "Free interactive statistics course" },
          { name: "Seeing Theory (Brown)", description: "Visual interactive probability and statistics" },
          { name: "Kaggle Datasets", description: "Real datasets to practice statistical analysis" }
        ]
      },
      {
        id: "technical-english",
        name: "Technical English",
        nameLatin: "Anglicus Technicus",
        semester: 2,
        credits: 4,
        color: "#40b0a0",
        difficulty: 1,
        weeklyStudyHours: 4,
        description: "English for IT professionals — technical writing, documentation, presentations, and industry vocabulary.",
        whyItMatters: "All documentation, Stack Overflow, and most programming resources are in English. Fluency is a career accelerator.",
        examFormat: "Written exam (40%) + Presentation (30%) + Technical documentation project (30%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Technical vocabulary (programming, networking, databases)",
          "Reading and writing technical documentation",
          "Writing emails and professional communication",
          "Giving technical presentations",
          "Understanding API documentation",
          "Writing README files and project documentation",
          "Technical blog writing",
          "Interview preparation in English"
        ],
        keyConcepts: [
          "Technical writing is clear, concise, and unambiguous",
          "Good documentation is as important as good code",
          "API docs should have examples for every endpoint"
        ],
        highYieldFacts: [
          "Active voice is preferred in technical writing",
          "The inverted pyramid: most important info first",
          "Code comments explain WHY, not WHAT",
          "README should answer: What? Why? How?"
        ],
        practicalSkills: [
          "Write clear technical documentation",
          "Give a 10-minute technical presentation in English",
          "Read and understand English API documentation",
          "Write professional emails and Slack messages"
        ],
        learningOutcomes: [
          "Communicate technical concepts clearly in English",
          "Write professional documentation",
          "Present technical topics to an audience",
          "Read and interpret technical English texts"
        ],
        clinicalCorrelation: "In IT, clear communication prevents 'bugs' in understanding — just like clear patient communication prevents medical errors.",
        studyTips: [
          "Read one English tech article daily (Hacker News, TechCrunch)",
          "Write a technical blog post each month",
          "Record yourself giving presentations and review",
          "Join English-speaking Discord/Slack communities"
        ],
        keyTextbooks: [
          "Technical Writing (Mike Kpeer),",
          "Docs for Developers (Bhatti et al.)",
          "On Writing Well (William Zinsser)"
        ],
        prerequisites: [],
        relatedSubjects: ["software-engineering-1"],
        onlineResources: [
          { name: "Grammarly", description: "AI writing assistant for better English" },
          { name: "TED-Ed (YouTube)", description: "Practice listening to clear English presentations" },
          { name: "Coursera Technical Writing", description: "Google's technical writing course" }
        ]
      },
      {
        id: "computer-graphics-intro",
        name: "Introduction to Computer Graphics",
        nameLatin: "Introductio ad Graphicos Computatoris",
        semester: 2,
        credits: 5,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Fundamentals of 2D/3D graphics — coordinate systems, transformations, rendering pipeline, and OpenGL basics.",
        whyItMatters: "Computer graphics power games, VR, CAD, medical imaging, and data visualization. It's where math meets art.",
        examFormat: "Written exam (40%) + Graphics project (60%)",
        hours: { lecture: 2, practice: 1, lab: 3 },
        topics: [
          "2D coordinate systems and transformations",
          "3D coordinate systems and projections",
          "Transformation matrices (translation, rotation, scaling)",
          "Homogeneous coordinates",
          "The rendering pipeline",
          "Rasterization and shading",
          "Color models (RGB, HSV)",
          "Introduction to OpenGL/WebGL",
          "Texture mapping basics",
          "Basic lighting models (Phong, Lambert)"
        ],
        keyConcepts: [
          "All transformations are matrix multiplications",
          "Homogeneous coordinates let you combine translation with linear transforms",
          "The rendering pipeline converts 3D scene → 2D screen pixels",
          "Z-buffer solves the visibility problem"
        ],
        highYieldFacts: [
          "A 4×4 matrix is needed for 3D transformations with translation",
          "Perspective projection makes distant objects smaller",
          "Phong shading model: Ambient + Diffuse + Specular",
          "The cross product gives you the normal (perpendicular) vector",
          "Barycentric coordinates are used for triangle rasterization"
        ],
        practicalSkills: [
          "Implement 2D/3D transformations using matrices",
          "Build a basic OpenGL/WebGL renderer",
          "Apply textures and lighting to 3D models",
          "Debug shader programs",
          "Create interactive graphics applications"
        ],
        learningOutcomes: [
          "Apply transformation matrices to 2D/3D objects",
          "Explain the graphics rendering pipeline",
          "Implement basic rendering with OpenGL/WebGL",
          "Apply lighting and shading models",
          "Build interactive graphics applications"
        ],
        clinicalCorrelation: "Computer graphics are used in medical imaging (CT, MRI visualization), surgical planning, and medical training simulations.",
        studyTips: [
          "Start with 2D before moving to 3D — it's less overwhelming",
          "Draw transformations on paper before coding them",
          "Use LearnOpenGL.com as your primary tutorial",
          "Build a small game (Pong, Breakout) to apply graphics concepts",
          "Debug shaders step by step — they fail silently"
        ],
        keyTextbooks: [
          "Computer Graphics: Principles and Practice (Foley et al.)",
          "Fundamentals of Computer Graphics (Marschner & Shirley)",
          "Real-Time Rendering (Akenine-Möller)"
        ],
        prerequisites: ["linear-algebra"],
        relatedSubjects: ["web-development-2", "game-development"],
        onlineResources: [
          { name: "LearnOpenGL.com", description: "Best free OpenGL tutorial" },
          { name: "The Cherno (YouTube)", description: "C++ and game engine development tutorials" },
          { name: "Shadertoy", description: "Write and share fragment shaders online" },
          { name: "Three.js Journey", description: "WebGL and Three.js courses" }
        ]
      }
    ]
  },

  2: {
    title: "Core Computer Science",
    subtitle: "Year 2 — Leveling Up",
    description: "Dive deep into data structures, algorithms, databases, and object-oriented design — the core of computer science.",
    credits: 60,
    survivalTips: [
      "Data Structures & Algorithms is the most important year — invest heavily here",
      "Start doing LeetCode problems (at least 3 per week)",
      "Build projects that combine multiple courses (e.g., a full-stack web app)",
      "Attend tech meetups in Sarajevo — networking matters",
      "Contribute to open source — even small PRs count"
    ],
    subjects: [
      {
        id: "data-structures-1",
        name: "Data Structures and Algorithms I",
        nameLatin: "Structurae Datorum et Algorithmi I",
        semester: 1,
        credits: 8,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 15,
        description: "Arrays, linked lists, stacks, queues, trees, hash tables, and fundamental algorithms with complexity analysis.",
        whyItMatters: "This is THE course that determines your success in technical interviews and competitive programming.",
        examFormat: "Written exam (algorithm design + analysis) (50%) + Programming assignments (50%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Algorithm analysis and Big-O notation",
          "Arrays and dynamic arrays",
          "Linked lists (singly, doubly, circular)",
          "Stacks and queues",
          "Hash tables and collision resolution",
          "Binary search trees (BST)",
          "AVL trees and balanced BSTs",
          "Heap and priority queues",
          "Graph representations (adjacency list/matrix)",
          "BFS and DFS traversal algorithms",
          "Sorting algorithms (merge, quick, heap, insertion, selection)",
          "Basic greedy algorithms"
        ],
        topicDetails: {
          "Algorithm analysis and Big-O notation": "Analyze time and space complexity. O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). Master the art of complexity analysis.",
          "Arrays and dynamic arrays": "Contiguous memory allocation. Amortized O(1) insertion in dynamic arrays. Know when to use arrays vs linked lists.",
          "Hash tables and collision resolution": "O(1) average lookup. Chaining vs open addressing. Good hash functions and load factors.",
          "Binary search trees (BST)": "O(log n) operations when balanced. Inorder traversal gives sorted order.",
          "Sorting algorithms": "Merge sort O(n log n) stable, Quick sort O(n log n) avg, Heap sort O(n log n). Know trade-offs.",
          "BFS and DFS traversal": "BFS uses queue (level-order), DFS uses stack/recursion. Applications: shortest path, cycle detection, connectivity."
        },
        keyConcepts: [
          "Big-O notation is more important than implementation details",
          "Hash tables give O(1) lookup — the most useful data structure",
          "Recursion is essential for tree and graph algorithms",
          "Always consider edge cases: empty, single element, duplicates",
          "Practice implementing from scratch, don't just use libraries"
        ],
        highYieldFacts: [
          "Binary search reduces search space by half each step: O(log n)",
          "QuickSort average case O(n log n), worst case O(n²)",
          "Hash table worst case O(n), average O(1)",
          "BFS finds shortest path in unweighted graphs",
          "DFS uses O(h) stack space where h is tree height",
          "A balanced BST guarantees O(log n) for all operations"
        ],
        mnemonics: [
          { term: "Big-O Hierarchy", mnemonic: "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) — '1, log, n, nlog, n², exponential'" },
          { term: "BFS vs DFS", mnemonic: "BFS = Queue (breadth-first, level by level), DFS = Stack (depth-first, go deep first)" },
          { term: "Sorting Stability", mnemonic: "Stable: Merge, Insertion, Bubble — 'Many IB students are Stable'" }
        ],
        practicalSkills: [
          "Implement all major data structures from scratch",
          "Analyze algorithm complexity using Big-O",
          "Choose the right data structure for a given problem",
          "Implement BFS and DFS for graph problems",
          "Solve sorting and searching problems efficiently"
        ],
        learningOutcomes: [
          "Implement and use fundamental data structures",
          "Analyze time and space complexity of algorithms",
          "Select appropriate data structures for problems",
          "Apply BFS and DFS to graph problems",
          "Implement efficient sorting and searching algorithms"
        ],
        clinicalCorrelation: "Choosing the right data structure is like choosing the right diagnostic test — the wrong choice wastes time and resources.",
        studyTips: [
          "Implement every data structure from scratch in your language of choice",
          "Do 3 LeetCode problems per week minimum",
          "Draw memory diagrams to understand pointer-based structures",
          "Watch Abdul Bari's algorithm videos on YouTube",
          "Time yourself on practice exams — speed matters in interviews"
        ],
        keyTextbooks: [
          "Introduction to Algorithms (Cormen, Leiserson, Rivest, Stein)",
          "Data Structures and Algorithm Analysis (Mark Allen Weiss)",
          "Grokking Algorithms (Aditya Bhargava)"
        ],
        prerequisites: ["intro-programming", "math-discrete"],
        relatedSubjects: ["algorithms-1", "data-structures-2"],
        onlineResources: [
          { name: "NeetCode (YouTube)", description: "Best LeetCode problem explanations" },
          { name: "Visualgo", description: "Visualize data structures and algorithms" },
          { name: "Abdul Bari (YouTube)", description: "Clear algorithm explanations" },
          { name: "LeetCode", description: "Practice coding interview problems" }
        ]
      },
      {
        id: "object-oriented-design",
        name: "Object-Oriented Design",
        nameLatin: "Designum Object-Orientatum",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Advanced OOP concepts, design patterns, SOLID principles, and UML modeling.",
        whyItMatters: "Design patterns are the shared vocabulary of software engineers. Every codebase uses them.",
        examFormat: "Written exam (40%) + Design project (60%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Encapsulation, inheritance, polymorphism deep dive",
          "Abstract classes and interfaces",
          "Design patterns (Singleton, Factory, Observer, Strategy, MVC)",
          "SOLID principles",
          "UML class diagrams and sequence diagrams",
          "Composition over inheritance",
          "Dependency injection",
          "SOLID principles in practice",
          "Refactoring techniques",
          "Code review best practices"
        ],
        keyConcepts: [
          "Favor composition over inheritance",
          "SOLID: Single responsibility, Open-closed, Liskov substitution, Interface segregation, Dependency inversion",
          "Design patterns are templates, not laws — apply judiciously"
        ],
        highYieldFacts: [
          "Singleton: only one instance allowed (database connection, config)",
          "Observer: one-to-many notification (event systems, MVC)",
          "Strategy: swap algorithms at runtime (payment methods, sorting)",
          "Factory: create objects without specifying exact class",
          "S in SOLID = a class should have only one reason to change"
        ],
        practicalSkills: [
          "Apply SOLID principles to code design",
          "Implement common design patterns",
          "Create UML diagrams for software systems",
          "Refactor legacy code to improve design",
          "Conduct and participate in code reviews"
        ],
        learningOutcomes: [
          "Apply advanced OOP concepts in Java",
          "Implement common design patterns",
          "Design software using SOLID principles",
          "Model systems using UML diagrams",
          "Refactor code for better maintainability"
        ],
        clinicalCorrelation: "Design patterns are to software what treatment protocols are to medicine — proven solutions to common problems.",
        studyTips: [
          "Implement each design pattern — reading isn't enough",
          "Read 'Head First Design Patterns' — it's visual and fun",
          "Find design patterns in open-source codebases",
          "Practice creating UML diagrams for your projects",
          "Review your own old code and refactor it"
        ],
        keyTextbooks: [
          "Design Patterns (Gang of Four)",
          "Head First Design Patterns (Freeman & Robson)",
          "Clean Architecture (Robert C. Martin)",
          "Effective Java (Joshua Bloch)"
        ],
        prerequisites: ["intro-programming"],
        relatedSubjects: ["software-engineering-1", "data-structures-1"],
        onlineResources: [
          { name: "Refactoring.Guru", description: "Best design patterns reference with examples" },
          { name: "SourceMaking", description: "Detailed design pattern catalog" },
          { name: "Amigoscode (YouTube)", description: "Java design patterns tutorials" }
        ]
      },
      {
        id: "web-development-2",
        name: "Web Development II",
        nameLatin: "Informatio et Communicatio II",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 10,
        description: "JavaScript, React, Node.js, and full-stack web application development.",
        whyItMatters: "Full-stack web development is the most in-demand skill in the IT job market right now.",
        examFormat: "Portfolio of 3 full-stack apps (50%) + Final capstone project (50%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "JavaScript ES6+ fundamentals",
          "DOM manipulation and events",
          "Async programming (Promises, async/await)",
          "React (components, state, props, hooks)",
          "React Router and SPA architecture",
          "Node.js and Express.js",
          "RESTful API design",
          "MongoDB and Mongoose",
          "Authentication (JWT, OAuth)",
          "Deployment (Docker basics, CI/CD intro)"
        ],
        keyConcepts: [
          "JavaScript is single-threaded but non-blocking (event loop)",
          "React is declarative: describe WHAT you want, not HOW",
          "REST APIs: GET=read, POST=create, PUT=update, DELETE=remove",
          "Never store passwords in plain text — always hash",
          "The DOM is slow — minimize direct DOM manipulation"
        ],
        highYieldFacts: [
          "=== checks value AND type, == only checks value (use ===)",
          "useState and useEffect are the most used React hooks",
          "Express middleware runs in order — place error handlers last",
          "JWT tokens contain encoded (not encrypted) user data",
          "MongoDB stores JSON-like documents, not relational tables",
          "CORS errors happen when frontend and backend are on different ports"
        ],
        practicalSkills: [
          "Build full-stack applications with React + Node.js",
          "Design and implement REST APIs",
          "Set up authentication and authorization",
          "Use MongoDB for data persistence",
          "Deploy full-stack apps to cloud platforms"
        ],
        learningOutcomes: [
          "Build modern single-page applications with React",
          "Create RESTful APIs with Node.js and Express",
          "Implement user authentication and authorization",
          "Use MongoDB for data storage",
          "Deploy full-stack applications"
        ],
        clinicalCorrelation: "Full-stack development is like being a general practitioner — you handle everything from database (patient history) to UI (patient interaction).",
        studyTips: [
          "Build a project you actually want to use — motivation matters",
          "Follow the official React docs — they're excellent now",
          "Use Postman to test APIs before writing frontend code",
          "Learn Git branching strategies (Git Flow or trunk-based)",
          "Deploy every project — it's the only way to learn DevOps basics"
        ],
        keyTextbooks: [
          "Eloquent JavaScript (Marijn Haverbeke)",
          "You Don't Know JS (Kyle Simpson)",
          "Full-Stack React with Node.js (Adam Scott)"
        ],
        prerequisites: ["intro-programming", "web-development-1"],
        relatedSubjects: ["database-systems", "software-engineering-1"],
        onlineResources: [
          { name: "The Odin Project", description: "Free full-stack web development curriculum" },
          { name: "Traversy Media (YouTube)", description: "Web development tutorials for all levels" },
          { name: "React Official Docs", description: "The definitive React reference" },
          { name: "Node.js Official Docs", description: "Node.js API documentation and guides" }
        ]
      },
      {
        id: "database-systems",
        name: "Database Systems",
        nameLatin: "Systemata Datorum",
        semester: 1,
        credits: 6,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Relational databases, SQL, normalization, indexing, transactions, and introduction to NoSQL.",
        whyItMatters: "Every application needs to store data. Databases are the backbone of all software systems.",
        examFormat: "Written exam (40%) + Database design project (60%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Relational database model",
          "SQL (DDL, DML, DCL, TCL)",
          "Complex queries (JOINs, subqueries, window functions)",
          "Database design and ER diagrams",
          "Normalization (1NF, 2NF, 3NF, BCNF)",
          "Indexing and query optimization",
          "Transactions and ACID properties",
          "NoSQL databases (MongoDB, Redis)",
          "Database security and access control",
          "Introduction to data warehousing"
        ],
        keyConcepts: [
          "Normalization eliminates redundancy and ensures data integrity",
          "Indexes speed up reads but slow down writes",
          "ACID: Atomicity, Consistency, Isolation, Durability",
          "JOINs combine rows from multiple tables based on a related column",
          "NoSQL trades ACID for scalability (BASE model)"
        ],
        highYieldFacts: [
          "A primary key uniquely identifies each row in a table",
          "Foreign key creates a link between two tables",
          "3NF: no transitive dependencies (non-key → non-key)",
          "B-tree index allows O(log n) lookups",
          "INNER JOIN only returns matching rows; LEFT JOIN returns all from left table",
          "MongoDB uses BSON (Binary JSON) internally"
        ],
        practicalSkills: [
          "Design relational databases using ER diagrams",
          "Write complex SQL queries with JOINs and aggregations",
          "Normalize databases to 3NF",
          "Create and optimize database indexes",
          "Set up and use MongoDB alongside PostgreSQL"
        ],
        learningOutcomes: [
          "Design normalized relational databases",
          "Write complex SQL queries",
          "Apply normalization principles",
          "Understand indexing and query optimization",
          "Compare SQL and NoSQL approaches"
        ],
        clinicalCorrelation: "Database design is like organizing a medical records system — poor structure leads to errors, duplication, and inefficiency.",
        studyTips: [
          "Practice SQL daily on sqlzoo.net or leetcode.com/database",
          "Draw ER diagrams on paper before creating tables",
          "Understand WHY normalization matters, not just the rules",
          "Build a small project with both PostgreSQL and MongoDB",
          "Learn to use EXPLAIN to optimize slow queries"
        ],
        keyTextbooks: [
          "Database System Concepts (Silberschatz)",
          "Database Design and Relational Theory (C.J. Date)",
          "SQL in 10 Minutes (Ben Forta)"
        ],
        prerequisites: ["intro-programming"],
        relatedSubjects: ["web-development-2", "data-structures-1"],
        onlineResources: [
          { name: "SQLZoo", description: "Interactive SQL practice" },
          { name: "PostgreSQL Official Docs", description: "Comprehensive PostgreSQL documentation" },
          { name: "MODE SQL Tutorial", description: "Advanced SQL with real-world examples" },
          { name: "DB Fiddle", description: "Online SQL sandbox for practice" }
        ]
      },
      {
        id: "algorithms-1",
        name: "Algorithms",
        nameLatin: "Algorithmi",
        semester: 2,
        credits: 7,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 12,
        description: "Advanced algorithm design paradigms — divide and conquer, dynamic programming, greedy algorithms, and NP-completeness.",
        whyItMatters: "Algorithms are the heart of computer science and the #1 topic in technical interviews.",
        examFormat: "Written exam (algorithm design proofs) (60%) + Programming assignments (40%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Divide and conquer algorithms",
          "Merge sort, quick sort analysis",
          "Dynamic programming",
          "Greedy algorithms",
          "Graph algorithms (Dijkstra, Bellman-Ford, Floyd-Warshall)",
          "Minimum spanning trees (Kruskal, Prim)",
          "Network flow",
          "String matching (KMP, Rabin-Karp)",
          "NP-completeness and computational complexity",
          "Approximation algorithms"
        ],
        keyConcepts: [
          "DP = recursion + memoization (store and reuse subproblem solutions)",
          "Greedy works when local optimum leads to global optimum",
          "Dijkstra requires non-negative edge weights",
          "NP-complete means no known polynomial solution",
          "Choose the right paradigm: DP for overlapping subproblems, Greedy for locally optimal choices"
        ],
        highYieldFacts: [
          "DP time complexity = number of substates × time per state",
          "Dijkstra with binary heap: O((V+E) log V)",
          "Bellman-Ford handles negative weights: O(VE)",
          "Kruskal's MST: O(E log E) using Union-Find",
          "2-SAT is in P; 3-SAT is NP-complete",
          "P vs NP is the biggest open problem in CS"
        ],
        practicalSkills: [
          "Identify which algorithmic paradigm to apply",
          "Implement dynamic programming solutions",
          "Use Dijkstra's algorithm for shortest path problems",
          "Analyze NP-completeness of problems",
          "Optimize solutions for large inputs"
        ],
        learningOutcomes: [
          "Design algorithms using divide and conquer, DP, and greedy",
          "Implement graph algorithms for real problems",
          "Analyze algorithm correctness and complexity",
          "Recognize NP-complete problems",
          "Apply string matching algorithms"
        ],
        clinicalCorrelation: "Algorithm design is like differential diagnosis — you evaluate different approaches and choose the most efficient one for the given constraints.",
        studyTips: [
          "Do at least 5 LeetCode problems per week (Medium/Hard)",
          "Draw the recursion tree for DP problems",
          "Implement each algorithm from scratch at least once",
          "Watch Errichto's YouTube for competitive programming techniques",
          "Study the CLRS textbook — it's the bible of algorithms"
        ],
        keyTextbooks: [
          "Introduction to Algorithms (CLRS)",
          "Algorithm Design (Kleinberg & Tardos)",
          "The Algorithm Design Manual (Steven Skiena)"
        ],
        prerequisites: ["data-structures-1", "math-discrete"],
        relatedSubjects: ["data-structures-2", "machine-learning-1"],
        onlineResources: [
          { name: "LeetCode", description: "Practice algorithm problems for interviews" },
          { name: "Errichto (YouTube)", description: "Competitive programming techniques" },
          { name: "AlgoExpert", description: "Curated algorithm course with solutions" },
          { name: "CP-Algorithms", description: "Comprehensive algorithm encyclopedia" }
        ]
      },
      {
        id: "operating-systems",
        name: "Operating Systems",
        nameLatin: "Systemata Operandi",
        semester: 2,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "Process management, memory management, file systems, concurrency, and OS design principles.",
        whyItMatters: "Understanding how the OS works makes you write better, more efficient, and bug-free code.",
        examFormat: "Written exam (50%) + OS project (simulating process scheduler) (50%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "OS architecture (monolithic, microkernel, hybrid)",
          "Processes and threads",
          "CPU scheduling algorithms (FCFS, SJF, Round Robin)",
          "Inter-process communication (pipes, message queues, shared memory)",
          "Synchronization (mutexes, semaphores, monitors)",
          "Deadlock detection and prevention",
          "Memory management (paging, segmentation)",
          "Virtual memory and page replacement",
          "File systems (FAT, NTFS, ext4)",
          "I/O systems and device drivers",
          "Introduction to Linux kernel"
        ],
        keyConcepts: [
          "Context switching is expensive — minimize it",
          "Deadlock requires all 4 conditions: mutual exclusion, hold & wait, no preemption, circular wait",
          "Paging divides memory into fixed-size blocks; segmentation into variable-size",
          "Virtual memory uses disk as extension of RAM",
          "Mutex = lock (only one thread), Semaphore = counter (N threads)"
        ],
        highYieldFacts: [
          "Round Robin gives equal time slices — fair but context-switch heavy",
          "Banker's algorithm prevents deadlock by checking safe states",
          "Page fault = page not in RAM, must load from disk (slow!)",
          "TLB (Translation Lookaside Buffer) caches page table entries",
          "Zombie process = finished but parent hasn't read its exit status",
          "Linux is monolithic; Windows NT is hybrid; Minix is microkernel"
        ],
        practicalSkills: [
          "Implement process scheduling algorithms",
          "Use semaphores for synchronization",
          "Write multithreaded programs with proper synchronization",
          "Navigate and script in Linux (bash)",
          "Monitor system performance (CPU, memory, I/O)"
        ],
        learningOutcomes: [
          "Explain OS architecture and components",
          "Implement CPU scheduling algorithms",
          "Solve synchronization problems using mutexes and semaphores",
          "Manage virtual memory and paging",
          "Use Linux command line effectively"
        ],
        clinicalCorrelation: "An operating system manages resources like a hospital manages beds, staff, and equipment — scheduling, prioritizing, and preventing conflicts.",
        studyTips: [
          "Use the OSTEP textbook — it's free online and excellent",
          "Practice Linux commands daily in a VM or WSL",
          "Build the OS projects from the course seriously",
          "Draw diagrams for scheduling and memory management",
          "Read the xv6 source code (MIT's teaching OS)"
        ],
        keyTextbooks: [
          "Operating Systems: Three Easy Pieces (Arpaci-Dusseau) — FREE",
          "Operating System Concepts (Silberschatz)",
          "Modern Operating Systems (Tanenbaum)"
        ],
        prerequisites: ["computer-systems", "data-structures-1"],
        relatedSubjects: ["computer-networks", "concurrent-programming"],
        onlineResources: [
          { name: "OSTEP (free online)", description: "Best free OS textbook — OSTEP" },
          { name: "MIT 6.S081 (YouTube)", description: "MIT operating system engineering course" },
          { name: "OS Dev Wiki", description: "Resources for OS development hobby projects" }
        ]
      },
      {
        id: "computer-networks",
        name: "Computer Networks",
        nameLatin: "Retia Computatorum",
        semester: 2,
        credits: 6,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Network protocols, TCP/IP model, routing, HTTP/HTTPS, and modern networking concepts.",
        whyItMatters: "The internet runs on networks. Every web developer, cloud engineer, and security specialist needs this knowledge.",
        examFormat: "Written exam (50%) + Network simulation lab (50%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "OSI model and TCP/IP model",
          "Physical layer (cables, signals, encoding)",
          "Data link layer (Ethernet, MAC addresses, switches)",
          "Network layer (IP, routing, subnetting)",
          "Transport layer (TCP, UDP, port numbers)",
          "Application layer (HTTP, DNS, SMTP, FTP)",
          "Network security basics (TLS/SSL, firewalls)",
          "Wireless networks and mobile protocols",
          "Network troubleshooting tools (ping, traceroute, Wireshark)",
          "Introduction to cloud networking (AWS, Azure basics)"
        ],
        keyConcepts: [
          "Each layer adds its own header — like nested envelopes",
          "TCP = reliable, ordered; UDP = fast, unordered",
          "DNS translates domain names to IP addresses",
          "HTTP/HTTPS: GET, POST, PUT, DELETE — the web's language",
          "Subnetting divides networks into smaller segments"
        ],
        highYieldFacts: [
          "TCP 3-way handshake: SYN → SYN-ACK → ACK",
          "IPv4 has 32 bits (4.3B addresses); IPv6 has 128 bits",
          "DNS uses UDP port 53 for queries, TCP for zone transfers",
          "HTTPS = HTTP + TLS encryption (port 443)",
          "HTTP status: 2xx=success, 3xx=redirect, 4xx=client error, 5xx=server error",
          "MTU (Maximum Transmission Unit) for Ethernet is 1500 bytes"
        ],
        practicalSkills: [
          "Configure network settings (IP, subnet, gateway)",
          "Use Wireshark to capture and analyze packets",
          "Set up a home network with routers and switches",
          "Write simple socket programs (client/server)",
          "Debug network issues using ping, traceroute, nslookup"
        ],
        learningOutcomes: [
          "Explain the TCP/IP protocol stack",
          "Configure and troubleshoot network connections",
          "Analyze network traffic using Wireshark",
          "Implement simple client-server applications",
          "Understand network security basics"
        ],
        clinicalCorrelation: "Networks are like circulatory systems — data flows through them, and blockages (congestion) or leaks (security breaches) cause problems.",
        studyTips: [
          "Use Wireshark to capture real traffic — it makes concepts tangible",
          "Draw the TCP/IP stack and what happens at each layer",
          "Practice subnetting — it's always on exams",
          "Watch Practical Networking (YouTube) for clear explanations",
          "Build a simple chat application using sockets"
        ],
        keyTextbooks: [
          "Computer Networking: A Top-Down Approach (Kurose & Ross)",
          "TCP/IP Illustrated (W. Richard Stevens)",
          "Computer Networks (Andrew Tanenbaum)"
        ],
        prerequisites: ["computer-systems"],
        relatedSubjects: ["operating-systems", "web-development-2"],
        onlineResources: [
          { name: "Practical Networking (YouTube)", description: "Best networking explanations" },
          { name: "Computer Networking: A Top-Down Approach", description: "Free companion site with slides and labs" },
          { name: "Cisco Packet Tracer", description: "Free network simulation tool" },
          { name: "Wireshark", description: "Network protocol analyzer — essential tool" }
        ]
      },
      {
        id: "technical-writing",
        name: "Technical Writing and Documentation",
        nameLatin: "Scriptura Technica",
        semester: 2,
        credits: 3,
        color: "#40b0a0",
        difficulty: 1,
        weeklyStudyHours: 4,
        description: "Software documentation, README files, API docs, architecture decision records, and technical blog posts.",
        whyItMatters: "Good documentation separates professional developers from hobbyists. It's also a high-paying freelance skill.",
        examFormat: "Documentation portfolio (100%)",
        hours: { lecture: 1, practice: 2, lab: 1 },
        topics: [
          "Types of software documentation",
          "Writing effective README files",
          "API documentation (OpenAPI/Swagger)",
          "Architecture Decision Records (ADRs)",
          "Technical blog writing",
          "Writing user guides and tutorials",
          "Documentation as code (Markdown, MDX)",
          "Code commenting best practices"
        ],
        keyConcepts: [
          "Write for your audience — beginners vs experts need different docs",
          "Examples are worth 1000 words in documentation",
          "Documentation is a living document — update it regularly"
        ],
        highYieldFacts: [
          "Good README answers: What is it? Why use it? How to install? How to use?",
          "API docs should include request/response examples for every endpoint",
          "MDX lets you write docs with embedded React components",
          "ADR captures the context, decision, and consequences of architectural choices"
        ],
        practicalSkills: [
          "Write comprehensive README files for projects",
          "Generate API documentation using Swagger/OpenAPI",
          "Create technical tutorials and blog posts",
          "Write ADRs for design decisions"
        ],
        learningOutcomes: [
          "Write clear, structured technical documentation",
          "Generate API documentation automatically",
          "Create user-friendly tutorials and guides",
          "Apply documentation best practices"
        ],
        clinicalCorrelation: "Technical documentation is like medical charts — without clear records, the next person (developer/doctor) can't continue the work.",
        studyTips: [
          "Write documentation for every project you build",
          "Read great READMEs (React, Vue, Next.js) for inspiration",
          "Publish a technical blog post monthly on Medium or Dev.to",
          "Practice Markdown — it's the universal documentation format"
        ],
        keyTextbooks: [
          "Docs for Developers (Bhatti et al.)",
          "On Writing Well (William Zinsser)",
          "Docs Like Code (Anne Gentle)"
        ],
        prerequisites: ["technical-english"],
        relatedSubjects: ["software-engineering-1"],
        onlineResources: [
          { name: "Write the Docs", description: "Community and resources for technical documentation" },
          { name: "Dev.to", description: "Platform for technical blog posts" },
          { name: "Swagger/OpenAPI", description: "API documentation standard and tools" }
        ]
      }
    ]
  },

  3: {
    title: "Advanced Topics",
    subtitle: "Year 3 — Specialization Begins",
    description: "Explore advanced CS topics: software engineering, AI/ML, cybersecurity, and mobile development.",
    credits: 60,
    survivalTips: [
      "This is where you start choosing your specialization — explore everything first",
      "Build a portfolio project that showcases your skills",
      "Apply for internships — real-world experience is invaluable",
      "Start preparing for technical interviews if targeting big tech",
      "Join open-source projects — it's the best resume builder"
    ],
    subjects: [
      {
        id: "software-engineering-1",
        name: "Software Engineering",
        nameLatin: "Ingenium Software",
        semester: 1,
        credits: 7,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 10,
        description: "Software development lifecycle, Agile/Scrum, testing, CI/CD, and team-based project development.",
        whyItMatters: "Software engineering is about building software PROFESSIONALLY — on time, within budget, and maintainable.",
        examFormat: "Written exam (30%) + Team project with presentation (70%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Software development lifecycle (SDLC)",
          "Waterfall vs Agile methodologies",
          "Scrum framework (sprints, standups, retrospectives)",
          "Requirements engineering",
          "System design and architecture",
          "Software testing (unit, integration, E2E)",
          "Test-driven development (TDD)",
          "CI/CD pipelines (GitHub Actions, Jenkins)",
          "Code quality and technical debt",
          "Software metrics and project estimation",
          "DevOps fundamentals",
          "Agile tools (Jira, Trello, GitHub Projects)"
        ],
        keyConcepts: [
          "Agile = iterative development with frequent feedback",
          "TDD: write test first, then code to pass it",
          "CI/CD automates: build → test → deploy",
          "Technical debt = shortcuts that cost more later",
          "The 80/20 rule: 80% of bugs are in 20% of code"
        ],
        highYieldFacts: [
          "Scrum sprint length is typically 1-4 weeks",
          "Unit tests test individual functions; integration tests test modules together",
          "A good test has: setup → action → assertion",
          "Code coverage of 80%+ is a reasonable goal",
          "SOLID principles prevent code rot over time",
          "The cost of fixing a bug increases 10x for each phase it's missed"
        ],
        practicalSkills: [
          "Work in Agile/Scrum teams on real projects",
          "Write unit and integration tests",
          "Set up CI/CD pipelines with GitHub Actions",
          "Use project management tools (Jira, Trello)",
          "Perform code reviews and refactor code"
        ],
        learningOutcomes: [
          "Apply Agile methodologies to software projects",
          "Design and implement testing strategies",
          "Set up CI/CD pipelines",
          "Estimate and plan software projects",
          "Work effectively in development teams"
        ],
        clinicalCorrelation: "Software engineering practices mirror quality assurance in medicine — both use protocols, reviews, and continuous improvement to prevent errors.",
        studyTips: [
          "Form a team of 4-5 for the semester project",
          "Use GitHub Projects for Kanban board",
          "Write tests for EVERY function you create",
          "Attend Agile meetups to hear real industry practices",
          "Read 'The Mythical Man-Month' for project management wisdom"
        ],
        keyTextbooks: [
          "Software Engineering (Ian Sommerville)",
          "Clean Code (Robert C. Martin)",
          "The Pragmatic Programmer (Hunt & Thomas)",
          "Continuous Delivery (Jez Humble)"
        ],
        prerequisites: ["object-oriented-design", "web-development-2"],
        relatedSubjects: ["cloud-computing", "devops-practices"],
        onlineResources: [
          { name: "Atlassian Agile Coach", description: "Free Agile and Scrum guides" },
          { name: "GitHub Actions Docs", description: "Learn CI/CD with GitHub Actions" },
          { name: "Martin Fowler (blog)", description: "Software architecture and design patterns" }
        ]
      },
      {
        id: "machine-learning-1",
        name: "Introduction to Machine Learning",
        nameLatin: "Introductio ad Discerptionem Automatam",
        semester: 1,
        credits: 6,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 12,
        description: "Supervised and unsupervised learning, regression, classification, neural networks, and practical ML with Python.",
        whyItMatters: "AI/ML is transforming every industry. Understanding it is essential for a modern CS career.",
        examFormat: "Written exam (40%) + ML project with report (60%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "What is machine learning? Types of ML",
          "Linear regression and gradient descent",
          "Logistic regression",
          "Decision trees and random forests",
          "Support vector machines (SVM)",
          "K-means clustering",
          "Principal component analysis (PCA)",
          "Neural networks and backpropagation",
          "Model evaluation (accuracy, precision, recall, F1)",
          "Feature engineering and data preprocessing",
          "Introduction to deep learning (CNN, RNN)",
          "Practical ML with scikit-learn and TensorFlow"
        ],
        keyConcepts: [
          "Supervised = labeled data, Unsupervised = no labels",
          "Gradient descent minimizes the loss function iteratively",
          "Overfitting: model memorizes training data; use regularization or more data",
          "Train/validation/test split prevents data leakage",
          "No free lunch theorem: no algorithm works best for every problem"
        ],
        highYieldFacts: [
          "Linear regression: y = mx + b, minimize MSE",
          "Gradient descent update: θ = θ - α × ∇J(θ)",
          "Precision = TP/(TP+FP), Recall = TP/(TP+FN)",
          "F1 = 2 × (Precision × Recall) / (Precision + Recall)",
          "Neural network: input → hidden layers → output, each neuron: f(Wx + b)",
          "CNN for images (spatial features), RNN for sequences (temporal features)"
        ],
        practicalSkills: [
          "Implement ML algorithms from scratch in Python",
          "Use scikit-learn for rapid prototyping",
          "Build and train neural networks with TensorFlow/PyTorch",
          "Perform data preprocessing and feature engineering",
          "Evaluate and compare ML models"
        ],
        learningOutcomes: [
          "Implement supervised and unsupervised learning algorithms",
          "Preprocess and engineer features from raw data",
          "Build, train, and evaluate ML models",
          "Understand neural network architectures",
          "Apply ML to real-world problems"
        ],
        clinicalCorrelation: "ML in medicine: diagnostic imaging, drug discovery, patient outcome prediction, electronic health record analysis.",
        studyTips: [
          "Start with Andrew Ng's Machine Learning course on Coursera",
          "Implement algorithms from scratch before using libraries",
          "Kaggle competitions are the best way to learn ML",
          "Read papers on arxiv for cutting-edge techniques",
          "Build an end-to-end project: data collection → model → deployment"
        ],
        keyTextbooks: [
          "Hands-On Machine Learning (Aurélien Géron)",
          "Pattern Recognition and Machine Learning (Bishop)",
          "An Introduction to Statistical Learning (James et al.)"
        ],
        prerequisites: ["linear-algebra", "math-probability", "algorithms-1"],
        relatedSubjects: ["deep-learning", "data-science"],
        onlineResources: [
          { name: "Andrew Ng's ML Course (Coursera)", description: "The definitive intro to ML course" },
          { name: "Kaggle Learn", description: "Free ML courses with practice competitions" },
          { name: "fast.ai", description: "Practical deep learning course" },
          { name: "StatQuest (YouTube)", description: "Intuitive explanations of ML concepts" }
        ]
      },
      {
        id: "cybersecurity-1",
        name: "Introduction to Cybersecurity",
        nameLatin: "Introductio ad Securitatem Cyber",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Security principles, cryptography, network security, web security, and ethical hacking basics.",
        whyItMatters: "Cybersecurity threats cost billions annually. Every developer must understand security fundamentals.",
        examFormat: "Written exam (50%) + Capture The Flag competition + Security audit project (50%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Security principles (CIA triad, defense in depth)",
          "Cryptography (symmetric, asymmetric, hashing)",
          "PKI and digital certificates",
          "Network security (firewalls, IDS/IPS)",
          "Web security (OWASP Top 10)",
          "Authentication and access control",
          "Malware types and analysis",
          "Vulnerability assessment and penetration testing",
          "Security compliance (GDPR, ISO 27001)",
          "Incident response and forensics basics"
        ],
        keyConcepts: [
          "CIA: Confidentiality, Integrity, Availability — the security triad",
          "Never roll your own cryptography — use established libraries",
          "Defense in depth: multiple layers of security",
          "The human is the weakest link in security",
          "Encryption at rest + encryption in transit = baseline security"
        ],
        highYieldFacts: [
          "AES-256 is the standard symmetric encryption algorithm",
          "RSA uses large prime numbers for key generation",
          "SHA-256 is a one-way hash function (can't reverse it)",
          "SQL injection is still in OWASP Top 10 after 20+ years",
          "HTTPS = HTTP + TLS, which provides encryption and authentication",
          "Two-factor authentication (2FA) prevents 99.9% of account compromise"
        ],
        practicalSkills: [
          "Set up firewalls and network security rules",
          "Identify and mitigate OWASP Top 10 vulnerabilities",
          "Use tools: Nmap, Burp Suite, Wireshark for security testing",
          "Implement encryption in applications",
          "Perform basic penetration testing"
        ],
        learningOutcomes: [
          "Apply security principles to software design",
          "Implement cryptographic solutions",
          "Identify and mitigate common web vulnerabilities",
          "Use security testing tools",
          "Understand security compliance requirements"
        ],
        clinicalCorrelation: "Cybersecurity in IT is like infection control in medicine — multiple layers of defense to protect the system (and its users).",
        studyTips: [
          "Practice on Hack The Box and TryHackMe",
          "Read the OWASP Top 10 and understand each vulnerability",
          "Set up a home lab with VMs for practicing security",
          "Follow Krebs on Security for real-world security news",
          "Take the CompTIA Security+ as a career starter"
        ],
        keyTextbooks: [
          "Computer Security: Principles and Practice (Stallings)",
          "The Web Application Hacker's Handbook",
          "Hacking: The Art of Exploitation (Jon Erickson)"
        ],
        prerequisites: ["computer-networks"],
        relatedSubjects: ["operating-systems", "cloud-computing"],
        onlineResources: [
          { name: "TryHackMe", description: "Learn cybersecurity through guided labs" },
          { name: "Hack The Box", description: "Practice penetration testing on real machines" },
          { name: "OWASP", description: "Open Web Application Security Project" },
          { name: "Professor Messer (YouTube)", description: "CompTIA Security+ free course" }
        ]
      },
      {
        id: "mobile-development",
        name: "Mobile Application Development",
        nameLatin: "Developatio Applicationum Mobile",
        semester: 2,
        credits: 6,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 10,
        description: "Cross-platform mobile development with React Native or Flutter, app design, and publishing to stores.",
        whyItMatters: "Mobile apps are the primary way billions interact with technology. It's a huge job market.",
        examFormat: "Portfolio of 3 mobile apps (60%) + Final app published to store (40%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "Mobile app architecture",
          "React Native or Flutter fundamentals",
          "UI/UX design for mobile",
          "Navigation patterns (tabs, stacks, drawers)",
          "State management",
          "API integration and data fetching",
          "Local storage and offline support",
          "Push notifications",
          "App performance optimization",
          "Publishing to App Store / Google Play",
          "Testing mobile apps"
        ],
        keyConcepts: [
          "React Native: write once, run on iOS and Android",
          "Flutter: Google's UI toolkit for beautiful cross-platform apps",
          "State management is the hardest part of mobile development",
          "Mobile apps must work offline — always cache data locally",
          "App store review guidelines can reject your app for minor issues"
        ],
        highYieldFacts: [
          "React Native uses JavaScript; Flutter uses Dart",
          "React Native bridges JS to native components; Flutter renders its own pixels",
          "Expo makes React Native development much easier to start",
          "Push notifications require platform-specific setup (FCM for Android, APNs for iOS)",
          "App Store takes 30% commission on in-app purchases",
          "Performance tip: avoid unnecessary re-renders in React Native"
        ],
        practicalSkills: [
          "Build cross-platform mobile applications",
          "Implement navigation and state management",
          "Integrate with REST APIs and handle offline data",
          "Publish apps to App Store and Google Play",
          "Debug mobile apps using device simulators"
        ],
        learningOutcomes: [
          "Build cross-platform mobile applications",
          "Implement common mobile UI patterns",
          "Integrate mobile apps with backend APIs",
          "Publish apps to app stores",
          "Optimize mobile app performance"
        ],
        clinicalCorrelation: "Mobile health apps are transforming medicine — remote monitoring, telemedicine, and health tracking all need mobile developers.",
        studyTips: [
          "Choose React Native or Flutter — don't try to learn both simultaneously",
          "Build apps you actually want to use on your phone",
          "Read platform-specific design guidelines (Material Design, Apple HIG)",
          "Test on real devices, not just simulators",
          "Study how popular apps implement features you admire"
        ],
        keyTextbooks: [
          "Programming React Native (Evan Bacon)",
          "Flutter in Action (Eric Windmill)",
          "Mobile App Development with React Native (Grigoryan)"
        ],
        prerequisites: ["web-development-2"],
        relatedSubjects: ["web-development-2", "software-engineering-1"],
        onlineResources: [
          { name: "React Native Official Docs", description: "Official React Native documentation" },
          { name: "Flutter Dev (YouTube)", description: "Official Flutter YouTube channel" },
          { name: "Expo", description: "Easiest way to start with React Native" },
          { name: "Figma", description: "Design app UIs before coding" }
        ]
      },
      {
        id: "cloud-computing",
        name: "Cloud Computing",
        nameLatin: "Computatio Nubium",
        semester: 2,
        credits: 5,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Cloud platforms (AWS, Azure, GCP), virtualization, containers, serverless, and cloud-native architecture.",
        whyItMatters: "90%+ of new applications are cloud-native. Cloud skills are among the highest-paying in IT.",
        examFormat: "Written exam (40%) + Cloud project deployment (60%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Cloud computing models (IaaS, PaaS, SaaS)",
          "Virtualization and hypervisors",
          "AWS core services (EC2, S3, RDS, Lambda)",
          "Docker containers",
          "Kubernetes basics",
          "Serverless architecture",
          "Cloud storage and databases",
          "CDN and edge computing",
          "Cloud security and IAM",
          "Cost optimization and monitoring",
          "Infrastructure as Code (Terraform basics)"
        ],
        keyConcepts: [
          "IaaS = rent VMs, PaaS = rent platform, SaaS = rent software",
          "Containers package app + dependencies = consistent deployment",
          "Serverless = no server management, pay per execution",
          "Kubernetes orchestrates containers at scale",
          "Cloud = someone else's computer, but you manage the software"
        ],
        highYieldFacts: [
          "AWS S3 stores objects; EC2 runs virtual machines; Lambda runs functions",
          "Docker images are templates; containers are running instances",
          "Kubernetes Pods group related containers; Services expose them",
          "Serverless cold start = first invocation delay",
          "Cloud auto-scales: more traffic → more instances → more cost",
          "Terraform uses HCL to define infrastructure as code"
        ],
        practicalSkills: [
          "Deploy applications to AWS or Azure",
          "Containerize applications with Docker",
          "Set up basic Kubernetes clusters",
          "Configure serverless functions with AWS Lambda",
          "Monitor and optimize cloud costs"
        ],
        learningOutcomes: [
          "Explain cloud computing models and services",
          "Deploy applications using containers",
          "Use cloud storage and compute services",
          "Implement serverless architectures",
          "Manage cloud security and costs"
        ],
        clinicalCorrelation: "Cloud computing is like hospital infrastructure — it provides the bed, equipment, and utilities so doctors (developers) can focus on treating patients (building apps).",
        studyTips: [
          "Get AWS Free Tier account — practice with real services",
          "Follow 'AWS in Plain English' to understand service names",
          "Dockerize your previous projects for practice",
          "Build a full serverless API with AWS Lambda + API Gateway",
          "Get AWS Cloud Practitioner certification — it's entry-level"
        ],
        keyTextbooks: [
          "Cloud Computing: Concepts, Technology & Architecture (Erl)",
          "Kubernetes in Action (Marko Lukša)",
          "The Serverless Framework Handbook"
        ],
        prerequisites: ["operating-systems", "computer-networks"],
        relatedSubjects: ["cybersecurity-1", "devops-practices"],
        onlineResources: [
          { name: "AWS Free Tier", description: "Free hands-on cloud practice" },
          { name: "freeCodeCamp Cloud Computing", description: "Free cloud computing course" },
          { name: "TechWorld with Nana (YouTube)", description: "Docker and Kubernetes tutorials" },
          { name: "KodeKloud", description: "Interactive labs for DevOps tools" }
        ]
      },
      {
        id: "data-science",
        name: "Data Science",
        nameLatin: "Scientia Datorum",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Data wrangling, visualization, statistical modeling, and exploratory data analysis with Python.",
        whyItMatters: "Data science combines programming, statistics, and domain expertise to extract insights from data.",
        examFormat: "Written exam (30%) + Data analysis project with report (70%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "Data wrangling with pandas",
          "Data visualization (matplotlib, seaborn, Plotly)",
          "Exploratory Data Analysis (EDA)",
          "Statistical modeling",
          "Feature engineering",
          "Time series analysis basics",
          "Natural Language Processing basics",
          "A/B testing and experimentation",
          "Data pipelines and ETL processes",
          "Presenting data insights effectively"
        ],
        keyConcepts: [
          "EDA before modeling — always understand your data first",
          "Garbage in, garbage out — data quality is everything",
          "Visualization tells the story; statistics proves it",
          "Feature engineering often matters more than algorithm choice",
          "Correlation ≠ Causation — but it can suggest hypotheses"
        ],
        highYieldFacts: [
          "pandas DataFrame: rows = observations, columns = variables",
          "Handle missing values: drop, fill (mean/median), or impute",
          "Box plots show outliers; histograms show distributions",
          "Time series: seasonal decomposition separates trend + seasonality + residual",
          "TF-IDF measures word importance in a document relative to a corpus",
          "A/B test sample size depends on effect size, significance level, and power"
        ],
        practicalSkills: [
          "Clean and transform messy real-world datasets",
          "Create insightful data visualizations",
          "Perform end-to-end data analysis projects",
          "Use Jupyter Notebooks effectively",
          "Communicate data findings to non-technical stakeholders"
        ],
        learningOutcomes: [
          "Wrangle and clean real-world datasets",
          "Perform exploratory data analysis",
          "Create effective data visualizations",
          "Apply statistical modeling to data problems",
          "Communicate data insights through reports and presentations"
        ],
        clinicalCorrelation: "Data science in medicine: analyzing clinical trial results, predicting patient outcomes, optimizing hospital operations, and drug discovery.",
        studyTips: [
          "Practice with real datasets from Kaggle and UCI ML Repository",
          "Learn pandas inside out — it's the most important data tool",
          "Tell stories with your visualizations, don't just make charts",
          "Read 'Storytelling with Data' for data presentation skills",
          "Participate in Kaggle competitions"
        ],
        keyTextbooks: [
          "Python for Data Analysis (Wes McKinney)",
          "Storytelling with Data (Cole Nussbaumer Knaflic)",
          "Hands-On Machine Learning (Géron)"
        ],
        prerequisites: ["math-probability", "linear-algebra", "web-development-2"],
        relatedSubjects: ["machine-learning-1", "database-systems"],
        onlineResources: [
          { name: "Kaggle", description: "Free datasets, courses, and competitions" },
          { name: "Towards Data Science (Medium)", description: "Data science articles and tutorials" },
          { name: "Jupyter Notebook", description: "Interactive data analysis environment" },
          { name: "Python Graph Gallery", description: "Visual examples of all chart types" }
        ]
      },
      {
        id: "iot-embedded",
        name: "IoT and Embedded Systems",
        nameLatin: "Systemata Inclusa et IoT",
        semester: 2,
        credits: 4,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Internet of Things architecture, microcontrollers (Arduino, Raspberry Pi), sensors, and smart device development.",
        whyItMatters: "IoT is connecting the physical and digital worlds — smart homes, wearables, industrial sensors, and autonomous vehicles.",
        examFormat: "Written exam (40%) + IoT project prototype (60%)",
        hours: { lecture: 2, practice: 1, lab: 2 },
        topics: [
          "IoT architecture and protocols (MQTT, CoAP)",
          "Microcontrollers (Arduino, ESP32, Raspberry Pi)",
          "Sensor integration (temperature, humidity, motion)",
          "Wireless communication (WiFi, Bluetooth, Zigbee)",
          "Edge computing and fog computing",
          "IoT cloud platforms (AWS IoT, Azure IoT Hub)",
          "Data collection and processing from sensors",
          "IoT security challenges",
          "Smart home automation",
          "Industrial IoT (IIoT)"
        ],
        keyConcepts: [
          "MQTT = lightweight pub/sub protocol for IoT messaging",
          "Edge computing processes data near the source (lower latency)",
          "IoT security is critical — billions of connected devices = billions of attack surfaces",
          "Raspberry Pi = full Linux computer; Arduino = simple microcontroller"
        ],
        highYieldFacts: [
          "MQTT uses publish/subscribe model with topics",
          "ESP32 has built-in WiFi and Bluetooth — perfect for IoT projects",
          "Sensor data typically needs filtering (moving average, Kalman filter)",
          "IoT data pipelines: Sensor → Gateway → Cloud → Analytics → Action",
          "Low Power Wide Area Networks (LPWAN) enable long-range, low-power IoT"
        ],
        practicalSkills: [
          "Build IoT prototypes with Arduino and Raspberry Pi",
          "Integrate sensors and actuators",
          "Set up MQTT broker and client communication",
          "Process sensor data on cloud platforms",
          "Design basic smart home automation systems"
        ],
        learningOutcomes: [
          "Design IoT system architectures",
          "Program microcontrollers for sensor integration",
          "Implement IoT communication protocols",
          "Process and analyze IoT data in the cloud",
          "Address IoT security concerns"
        ],
        clinicalCorrelation: "IoT in medicine: patient monitoring wearables, smart hospital equipment, remote health tracking, and medication adherence systems.",
        studyTips: [
          "Start with Arduino — it's the easiest entry point",
          "Build a smart home project step by step",
          "Learn MQTT protocol — it's the backbone of IoT messaging",
          "Follow randomnerdtutorials.com for Arduino/RPi projects",
          "Attend maker spaces or IoT meetups in Sarajevo"
        ],
        keyTextbooks: [
          "Internet of Things: A Hands-On Practical Guide (Liang)",
          "Programming Arduino (Simon Monk)",
          "Learning Internet of Things (Patrick Vankalkeren)"
        ],
        prerequisites: ["computer-systems", "computer-networks"],
        relatedSubjects: ["cloud-computing", "cybersecurity-1"],
        onlineResources: [
          { name: "RandomNerdTutorials", description: "Best Arduino and Raspberry Pi tutorials" },
          { name: "Arduino Official Docs", description: "Arduino reference and projects" },
          { name: "Raspberry Pi Foundation", description: "Free coding resources and projects" },
          { name: "Mosquitto MQTT", description: "Free MQTT broker for IoT projects" }
        ]
      }
    ]
  },

  4: {
    title: "Integration and Capstone",
    subtitle: "Year 4 — Professional Ready",
    description: "Complete your education with advanced electives, industry internship, and capstone project — preparing for the professional world.",
    credits: 60,
    survivalTips: [
      "Start your capstone project early — it's more complex than you think",
      "Use the internship to network and explore career options",
      "Focus on building a strong GitHub portfolio",
      "Prepare for technical interviews during this year",
      "Attend career fairs and company presentations"
    ],
    subjects: [
      {
        id: "capstone-project",
        name: "Capstone Project",
        nameLatin: "Projectus Finale",
        semester: 1,
        credits: 12,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 15,
        description: "A semester-long team project solving a real-world problem, from requirements to deployment.",
        whyItMatters: "This is your portfolio centerpiece and the closest experience to real software development.",
        examFormat: "Project demo (40%) + Written report/thesis (30%) + Presentation and defense (30%)",
        hours: { lecture: 1, practice: 4, lab: 4 },
        topics: [
          "Project planning and requirements gathering",
          "System architecture and design",
          "Sprint-based development with Agile",
          "Code review and quality assurance",
          "User testing and feedback",
          "Project deployment and documentation",
          "Presentation and defense",
          "Team collaboration and conflict resolution"
        ],
        keyConcepts: [
          "Start with MVP (Minimum Viable Product) and iterate",
          "Document everything — you'll need it for the thesis",
          "Git branching strategy prevents team conflicts",
          "User feedback early saves hours of wrong-direction work"
        ],
        practicalSkills: [
          "Lead or participate in a full software development lifecycle",
          "Create technical documentation and presentation",
          "Deploy a production application",
          "Work effectively in a development team"
        ],
        learningOutcomes: [
          "Complete a software project from conception to deployment",
          "Apply knowledge from all previous years",
          "Work in teams using professional development practices",
          "Present and defend technical decisions"
        ],
        clinicalCorrelation: "The capstone is like a medical residency — applying everything you've learned in a supervised real-world setting.",
        studyTips: [
          "Choose a project you're passionate about — motivation matters",
          "Use a project management tool from day one",
          "Set up CI/CD and automated testing early",
          "Record your demo presentation multiple times before the real thing",
          "Start writing the report early — don't leave it to the last week"
        ],
        keyTextbooks: [
          "The Lean Startup (Eric Ries)",
          "Shape Up (Basecamp) — free online",
          "Don't Make Me Think (Steve Krug)"
        ],
        prerequisites: ["software-engineering-1"],
        relatedSubjects: ["software-engineering-1", "web-development-2"],
        onlineResources: [
          { name: "GitHub Student Developer Pack", description: "Free tools for students (JetBrains, AWS credits, etc.)" },
          { name: "Vercel", description: "Free deployment for web projects" },
          { name: "Notion", description: "Project management and documentation" }
        ]
      },
      {
        id: "industry-internship",
        name: "Industry Internship",
        nameLatin: "Internatus in Industria",
        semester: 1,
        credits: 10,
        color: "#40b0a0",
        difficulty: 2,
        weeklyStudyHours: 0,
        description: "12-week internship at a tech company, applying knowledge in a professional environment.",
        whyItMatters: "Work experience is the #1 factor in getting hired after graduation. Many interns get full-time offers.",
        examFormat: "Internship report (50%) + Supervisor evaluation (50%)",
        hours: { lecture: 0, practice: 0, lab: 0 },
        topics: [
          "Professional workplace culture",
          "Agile/Scrum in production environments",
          "Working with legacy codebases",
          "Code reviews by senior developers",
          "Communication with non-technical stakeholders",
          "Time management in professional settings",
          "Understanding business requirements",
          "Professional networking"
        ],
        keyConcepts: [
          "Be curious — ask questions, shadow senior developers",
          "Document what you learn — it's valuable for your career",
          "Code quality matters more than code quantity",
          "Soft skills (communication, teamwork) are as important as technical skills"
        ],
        practicalSkills: [
          "Work on production code in a professional team",
          "Navigate large, unfamiliar codebases",
          "Communicate technical concepts to non-technical people",
          "Follow company coding standards and processes"
        ],
        learningOutcomes: [
          "Apply technical skills in a professional environment",
          "Understand workplace culture and expectations",
          "Develop professional communication skills",
          "Build industry connections"
        ],
        clinicalCorrelation: "The internship is like clinical rotations in medicine — transitioning from theory to real patient (user) care.",
        studyTips: [
          "Treat the internship like a full-time job interview",
          "Take notes daily — document what you learn",
          "Network with everyone — you never know who'll help later",
          "Ask for feedback regularly and act on it",
          "Keep a portfolio of your contributions"
        ],
        keyTextbooks: [
          "The Pragmatic Programmer (Hunt & Thomas)",
          "Soft Skills: The Software Developer's Life Manual (Sonmez)"
        ],
        prerequisites: [],
        relatedSubjects: ["capstone-project"],
        onlineResources: [
          { name: "LinkedIn", description: "Professional networking and job search" },
          { name: "Glassdoor", description: "Company reviews and salary info" },
          { name: "Wellfound (AngelList)", description: "Startup job board" }
        ]
      },
      {
        id: "data-structures-2",
        name: "Advanced Data Structures",
        nameLatin: "Structurae Datorum Avanzatae",
        semester: 1,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 5,
        weeklyStudyHours: 12,
        description: "Red-black trees, B-trees, tries, bloom filters, disjoint sets, and advanced graph algorithms.",
        whyItMatters: "Advanced data structures power databases, compilers, and operating systems at scale.",
        examFormat: "Written exam (60%) + Implementation assignments (40%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Red-black trees",
          "B-trees and B+ trees (database indexing)",
          "Tries (prefix trees)",
          "Bloom filters and hash-based structures",
          "Disjoint set (Union-Find)",
          "Segment trees and Fenwick trees",
          "Suffix arrays and suffix trees",
          "Advanced graph algorithms (topological sort, strongly connected components)",
          "Amortized analysis",
          "Persistent data structures"
        ],
        keyConcepts: [
          "B-trees are optimized for disk-based storage (databases)",
          "Tries enable O(m) string lookup where m = string length",
          "Bloom filters are probabilistic: may have false positives, never false negatives",
          "Union-Find with path compression and union by rank is nearly O(1)"
        ],
        highYieldFacts: [
          "Red-black tree guarantees O(log n) for insert, delete, and search",
          "B-tree node typically holds hundreds of keys — minimizes disk I/O",
          "Trie: each node represents one character of the key",
          "Bloom filter: k hash functions, m bits, n elements → false positive rate ≈ (1-e^(-kn/m))^k",
          "Tarjan's algorithm finds SCCs in O(V+E)",
          "Topological sort exists iff the graph is a DAG"
        ],
        practicalSkills: [
          "Implement red-black trees and B-trees from scratch",
          "Use tries for autocomplete and spell-checking",
          "Apply bloom filters for membership testing",
          "Solve advanced graph problems efficiently"
        ],
        learningOutcomes: [
          "Implement and analyze advanced data structures",
          "Choose appropriate data structures for complex problems",
          "Apply amortized analysis to algorithm complexity",
          "Use advanced graph algorithms"
        ],
        clinicalCorrelation: "Advanced data structures are like specialized surgical techniques — they handle the most complex cases that basic approaches can't solve.",
        studyTips: [
          "Implement each data structure from scratch — don't use libraries",
          "Draw insertion/deletion operations step by step",
          "Study B-trees by reading how databases actually index data",
          "Practice competitive programming problems involving these structures",
          "Read the Wikipedia pages — they have excellent visualizations"
        ],
        keyTextbooks: [
          "Introduction to Algorithms (CLRS) — Advanced chapters",
          "Advanced Data Structures (Peter Brass)",
          "Algorithm Design (Kleinberg & Tardos)"
        ],
        prerequisites: ["data-structures-1", "algorithms-1"],
        relatedSubjects: ["algorithms-1", "database-systems"],
        onlineResources: [
          { name: "Visualgo", description: "Visualize advanced data structures" },
          { name: "Ben Eater (YouTube)", description: "Build data structures at the hardware level" },
          { name: "CP-Algorithms", description: "Comprehensive algorithms and data structures wiki" }
        ]
      },
      {
        id: "ai-ethics",
        name: "AI Ethics and Society",
        nameLatin: "Ethica et Societas Artificii Intelligentis",
        semester: 1,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Ethical implications of AI, bias in algorithms, responsible AI development, and technology policy.",
        whyItMatters: "AI is making decisions that affect people's lives. Every developer needs to understand the ethical implications.",
        examFormat: "Essay (40%) + Group presentation on AI case study (60%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Ethics frameworks for technology",
          "Bias and fairness in AI systems",
          "Privacy and surveillance",
          "Automation and job displacement",
          "AI in healthcare, criminal justice, hiring",
          "Explainable AI (XAI)",
          "AI regulation (EU AI Act)",
          "Responsible AI development practices",
          "Digital rights and data sovereignty",
          "Future of AI and society"
        ],
        keyConcepts: [
          "Algorithms reflect the biases in their training data",
          "Fairness has multiple competing definitions",
          "Transparency and explainability build trust in AI",
          "Regulation lags behind technology — developers must self-regulate"
        ],
        practicalSkills: [
          "Audit algorithms for bias",
          "Write ethical impact assessments",
          "Analyze case studies of AI failures",
          "Engage with policy discussions about technology"
        ],
        learningOutcomes: [
          "Identify ethical issues in AI and technology",
          "Apply ethical frameworks to technology decisions",
          "Analyze the societal impact of AI systems",
          "Advocate for responsible technology development"
        ],
        clinicalCorrelation: "AI ethics in medicine: ensuring diagnostic AI doesn't discriminate by race/gender, protecting patient data, maintaining human oversight in clinical decisions.",
        studyTips: [
          "Read 'Weapons of Math Destruction' by Cathy O'Neil",
          "Watch 'The Social Dilemma' documentary",
          "Debate both sides of AI ethics topics",
          "Study real cases of algorithmic bias (COMPAS, Amazon hiring)"
        ],
        keyTextbooks: [
          "Weapons of Math Destruction (Cathy O'Neil)",
          "The Alignment Problem (Brian Christian)",
          "Artificial Unintelligence (Meredith Broussard)"
        ],
        prerequisites: [],
        relatedSubjects: ["machine-learning-1", "cybersecurity-1"],
        onlineResources: [
          { name: "AI Ethics Guidelines (EU)", description: "European AI ethics framework" },
          { name: "AlgorithmWatch", description: "Monitoring algorithmic decision-making" },
          { name: "AI Now Institute", description: "Research on AI's social implications" }
        ]
      },
      {
        id: "devops-practices",
        name: "DevOps and Software Delivery",
        nameLatin: "Devops et Distributio Software",
        semester: 2,
        credits: 5,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "CI/CD, container orchestration, monitoring, infrastructure automation, and DevOps culture.",
        whyItMatters: "DevOps engineers bridge development and operations. It's one of the fastest-growing and highest-paying IT roles.",
        examFormat: "Written exam (30%) + DevOps pipeline project (70%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "DevOps culture and principles",
          "CI/CD pipelines (GitHub Actions, GitLab CI)",
          "Docker in depth (Dockerfile, Compose)",
          "Kubernetes (pods, services, deployments, ingress)",
          "Infrastructure as Code (Terraform)",
          "Configuration management (Ansible)",
          "Monitoring and observability (Prometheus, Grafana)",
          "Log management (ELK stack)",
          "SRE practices (SLIs, SLOs, error budgets)",
          "GitOps and deployment strategies"
        ],
        keyConcepts: [
          "DevOps = cultural shift, not just tools",
          "Infrastructure as Code means version-controlled infrastructure",
          "Monitoring is not optional — you can't improve what you can't measure",
          "Containers are lightweight VMs — package once, run anywhere",
          "GitOps: Git is the single source of truth for infrastructure"
        ],
        highYieldFacts: [
          "Dockerfile instructions are cached — order them from least to most frequently changing",
          "Kubernetes self-heals: if a pod crashes, it's automatically restarted",
          "SLI = what you measure, SLO = what you promise, SLA = what you're contractually bound to",
          "Terraform plan shows what will change before applying",
          "Prometheus scrapes metrics; Grafana visualizes them",
          "Blue-green deployment reduces downtime to zero"
        ],
        practicalSkills: [
          "Set up CI/CD pipelines for automated testing and deployment",
          "Containerize applications with Docker",
          "Deploy applications on Kubernetes",
          "Write Terraform for infrastructure provisioning",
          "Set up monitoring dashboards with Grafana"
        ],
        learningOutcomes: [
          "Design and implement CI/CD pipelines",
          "Containerize and orchestrate applications",
          "Automate infrastructure provisioning",
          "Implement monitoring and alerting systems",
          "Apply SRE practices to software delivery"
        ],
        clinicalCorrelation: "DevOps is like hospital operations management — ensuring the systems that support doctors (developers) run smoothly and reliably.",
        studyTips: [
          "Get Docker running locally and containerize your projects",
          "Follow KodeKloud for hands-on Kubernetes labs",
          "Set up a full CI/CD pipeline for your capstone project",
          "Learn by breaking things — set up monitoring to catch the failures",
          "Get Docker Certified Associate or CKA certification"
        ],
        keyTextbooks: [
          "The Phoenix Project (Gene Kim) — DevOps novel",
          "Site Reliability Engineering (Google SRE Book) — free online",
          "Docker Deep Dive (Nigel Poulton)"
        ],
        prerequisites: ["cloud-computing", "operating-systems"],
        relatedSubjects: ["cloud-computing", "software-engineering-1"],
        onlineResources: [
          { name: "KodeKloud", description: "Hands-on DevOps labs and certifications" },
          { name: "Kubernetes Official Tutorials", description: "Interactive Kubernetes learning" },
          { name: "GitHub Actions Marketplace", description: "Ready-made CI/CD workflows" },
          { name: "Prometheus + Grafana", description: "Open-source monitoring stack" }
        ]
      },
      {
        id: "full-stack-project",
        name: "Full-Stack Development Project",
        nameLatin: "Projectus Developamenti Full-Stack",
        semester: 2,
        credits: 5,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 12,
        description: "Build, deploy, and maintain a complete full-stack web application using modern technologies.",
        whyItMatters: "A full-stack project demonstrates end-to-end capability — the most valued skill in the job market.",
        examFormat: "Working deployed application (50%) + Technical presentation (25%) + Code review (25%)",
        hours: { lecture: 1, practice: 4, lab: 4 },
        topics: [
          "Architecture planning for full-stack apps",
          "Frontend: React/Next.js advanced patterns",
          "Backend: Node.js/Express or Python/Django",
          "Database design for real applications",
          "Authentication and authorization (OAuth, JWT)",
          "Real-time features (WebSockets, Server-Sent Events)",
          "Payment integration basics",
          "Performance optimization",
          "SEO and web analytics",
          "Monitoring and error tracking in production"
        ],
        keyConcepts: [
          "Plan architecture before writing code",
          "Error handling must be comprehensive — never let errors crash the app",
          "Performance optimization: lazy loading, caching, CDN",
          "Security: input validation, rate limiting, HTTPS everywhere"
        ],
        highYieldFacts: [
          "Next.js enables SSR (server-side rendering) for better SEO",
          "WebSockets maintain persistent connections for real-time features",
          "Redis is an in-memory cache — 1000x faster than database reads",
          "CDN serves static assets from the nearest geographic location",
          "Error tracking with Sentry catches bugs in production"
        ],
        practicalSkills: [
          "Design and build a complete full-stack application",
          "Implement real-time features",
          "Set up monitoring and error tracking",
          "Optimize application performance",
          "Deploy and maintain a production application"
        ],
        learningOutcomes: [
          "Architect and build full-stack applications",
          "Implement modern frontend and backend patterns",
          "Integrate third-party services (payments, auth, storage)",
          "Deploy and monitor production applications",
          "Apply security best practices throughout the stack"
        ],
        clinicalCorrelation: "Full-stack development is like running a private practice — you handle everything from infrastructure to patient-facing interactions.",
        studyTips: [
          "Build something you want to use daily",
          "Start with a simple MVP and add features incrementally",
          "Use Next.js for the best developer experience in full-stack",
          "Deploy to Vercel (frontend) + Railway/Render (backend) for free",
          "Record a video walkthrough of your project for your portfolio"
        ],
        keyTextbooks: [
          "Full-Stack React Projects (Shama Hoque)",
          "Node.js Design Patterns (Mario Casciaro)",
          "Next.js and React (Flavio Copes)"
        ],
        prerequisites: ["web-development-2", "database-systems", "software-engineering-1"],
        relatedSubjects: ["capstone-project", "cloud-computing"],
        onlineResources: [
          { name: "Next.js Official Docs", description: "The React framework for production" },
          { name: "Railway.app", description: "Easy backend hosting for projects" },
          { name: "Sentry", description: "Error tracking for production apps" },
          { name: "Vercel", description: "Free frontend deployment platform" }
        ]
      },
      {
        id: "it-ethics-law",
        name: "IT Law and Professional Ethics",
        nameLatin: "Jus IT et Ethica Professionalis",
        semester: 2,
        credits: 3,
        color: "#8a6cc8",
        difficulty: 1,
        weeklyStudyHours: 3,
        description: "Software patents, open source licensing, GDPR, data protection, and professional ethics in IT.",
        whyItMatters: "Every developer needs to understand legal requirements — GDPR fines can reach billions of euros.",
        examFormat: "Written exam (50%) + Case study analysis (50%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Software patents and intellectual property",
          "Open source licenses (MIT, GPL, Apache)",
          "GDPR and data protection",
          "Copyright in software",
          "Professional codes of ethics (ACM, IEEE)",
          "Digital contracts and e-signatures",
          "Liability for software failures",
          "Whistleblower protection",
          "Non-disclosure agreements (NDAs)",
          "Employment law for developers"
        ],
        keyConcepts: [
          "GPL is copyleft: derivative works must also be GPL",
          "MIT license is permissive: do almost anything with it",
          "GDPR: explicit consent required for personal data collection",
          "Software patents are controversial — many developers oppose them"
        ],
        highYieldFacts: [
          "GDPR fines up to €20M or 4% of global annual turnover",
          "Open source ≠ free of restrictions — read the license!",
          "Work for hire: employer owns the code unless agreed otherwise",
          "ACM Code of Ethics: prioritize public good",
          "GDPR right to be forgotten: users can request data deletion"
        ],
        practicalSkills: [
          "Choose appropriate open source licenses for projects",
          "Write GDPR-compliant privacy policies",
          "Navigate intellectual property questions in software",
          "Apply ethical frameworks to technology decisions"
        ],
        learningOutcomes: [
          "Understand intellectual property law as it applies to software",
          "Choose appropriate licenses for open source projects",
          "Ensure GDPR compliance in application development",
          "Apply professional ethics codes to real situations"
        ],
        clinicalCorrelation: "IT law is like medical law — understanding liability, patient data privacy, and professional obligations is essential for practice.",
        studyTips: [
          "Read the GDPR basics — it's shorter than you think",
          "Compare open source licenses using choosealicense.com",
          "Study real court cases involving software (Oracle v. Google)",
          "Create a checklist for GDPR compliance in your projects"
        ],
        keyTextbooks: [
          "Free as in Freedom (Richard Stallman)",
          "Information Technology Law (Burkitt)",
          "GDPR: A Guide to Legal Compliance (informative online resources)"
        ],
        prerequisites: [],
        relatedSubjects: ["cybersecurity-1", "ai-ethics"],
        onlineResources: [
          { name: "ChooseALicense.com", description: "License comparison tool" },
          { name: "GDPR.eu", description: "Plain English GDPR guide" },
          { name: "EFF (Electronic Frontier Foundation)", description: "Digital rights advocacy and resources" }
        ]
      },
      {
        id: "entrepreneurship-it",
        name: "IT Entrepreneurship",
        nameLatin: "Entrepreneurship Informaticum",
        semester: 2,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Startup methodology, business models, MVP development, pitch preparation, and tech startup ecosystem.",
        whyItMatters: "Even if you don't start a company, understanding business makes you a more valuable engineer.",
        examFormat: "Business plan + pitch deck (100%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Startup methodology (Lean Startup, Design Thinking)",
          "Business Model Canvas",
          "Market research and validation",
          "MVP development strategy",
          "Funding options (bootstrapping, angels, VCs)",
          "Pitch deck creation",
          "Unit economics and financial projections",
          "Legal structure for startups",
          "Marketing for tech products",
          "Building a technical co-founder relationship"
        ],
        keyConcepts: [
          "Build-Measure-Learn loop: build MVP, measure traction, learn and iterate",
          "A startup is not a smaller version of a company — it's an experiment",
          "Product-market fit: when customers love your product",
          "Unit economics: Customer Acquisition Cost < Lifetime Value"
        ],
        practicalSkills: [
          "Create a Business Model Canvas",
          "Build and validate an MVP",
          "Prepare and deliver an investor pitch",
          "Conduct customer discovery interviews",
          "Develop financial projections"
        ],
        learningOutcomes: [
          "Apply lean startup methodology",
          "Create business models for tech products",
          "Validate product ideas through customer research",
          "Prepare investor-ready pitch decks",
          "Understand startup funding and growth"
        ],
        clinicalCorrelation: "IT entrepreneurship is like starting a medical practice — you need both technical skills and business acumen to succeed.",
        studyTips: [
          "Attend local startup events and hackathons in Sarajevo",
          "Watch Y Combinator Startup School (free online)",
          "Interview 10 potential customers before building anything",
          "Practice your elevator pitch — 60 seconds to explain your idea",
          "Read 'The Mom Test' for customer interview techniques"
        ],
        keyTextbooks: [
          "The Lean Startup (Eric Ries)",
          "The Mom Test (Rob Fitzpatrick)",
          "Zero to One (Peter Thiel)",
          "Business Model Generation (Alexander Osterwalder)"
        ],
        prerequisites: [],
        relatedSubjects: ["capstone-project", "software-engineering-1"],
        onlineResources: [
          { name: "Y Combinator Startup School", description: "Free startup course from YC" },
          { name: "Product Hunt", description: "Discover new tech products" },
          { name: "Indie Hackers", description: "Community of bootstrapped founders" },
          { name: "Canva", description: "Free pitch deck design tool" }
        ]
      },
      {
        id: "research-methods",
        name: "Research Methods in Computer Science",
        nameLatin: "Methodologia Investigationis in Scientia Computatoria",
        semester: 2,
        credits: 3,
        color: "#4a90d9",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Scientific method, literature review, experimental design, and academic writing in CS.",
        whyItMatters: "Research skills open the door to graduate studies, R&D roles, and cutting-edge industry positions.",
        examFormat: "Literature review paper (50%) + Research proposal (50%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Scientific method in computer science",
          "Literature review and survey techniques",
          "Experimental design for CS research",
          "Academic writing and paper structure",
          "Reproducibility and open science",
          "Statistical analysis for research",
          "Citation and plagiarism avoidance",
          "Presenting research at conferences",
          "Peer review process",
          "From research paper to industry application"
        ],
        keyConcepts: [
          "A good research question is specific, measurable, and novel",
          "Reproducibility is the gold standard in CS research",
          "Related work section shows you understand the field"
        ],
        practicalSkills: [
          "Write a structured literature review",
          "Design experiments with proper controls",
          "Write academic papers following IEEE/ACM format",
          "Present research findings clearly"
        ],
        learningOutcomes: [
          "Conduct literature reviews using academic databases",
          "Design reproducible experiments",
          "Write academic papers in CS",
          "Evaluate and critique research papers"
        ],
        clinicalCorrelation: "Research methods are the same in medicine and CS — both require rigorous methodology, peer review, and evidence-based conclusions.",
        studyTips: [
          "Read 2-3 papers per week from top venues (ICSE, FSE, NeurIPS)",
          "Use Google Scholar and Semantic Scholar for literature search",
          "Write your first literature review on a topic you're passionate about",
          "Attend research seminars at the university"
        ],
        keyTextbooks: [
          "The Craft of Research (Booth et al.)",
          "Writing for Computer Science (Justin Zobel)",
          "How to Read a Paper (S. Keshav)"
        ],
        prerequisites: [],
        relatedSubjects: ["capstone-project"],
        onlineResources: [
          { name: "Google Scholar", description: "Academic paper search engine" },
          { name: "Semantic Scholar", description: "AI-powered research paper search" },
          { name: "Overleaf", description: "Free online LaTeX editor for papers" },
          { name: "Connected Papers", description: "Visualize paper citation networks" }
        ]
      }
    ]
  }
};
