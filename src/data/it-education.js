// ═══════════════════════════════════════════════════════════════════════════════
// IT Faculty Educational Guides — What to Learn Per Subject
// ═══════════════════════════════════════════════════════════════════════════════

export const IT_EDUCATIONAL_GUIDE = {
  "intro-programming": {
    overview: "Programming fundamentals in Python. This is the foundation of everything you'll build as a software engineer. Master this and everything else becomes easier.",
    priorities: [
      { topic: "Variables, loops, and conditionals", level: "Critical", why: "The absolute building blocks. Every program uses these." },
      { topic: "Functions and scope", level: "Critical", why: "Functions organize code. Understanding scope prevents bugs." },
      { topic: "Data structures (lists, dicts)", level: "Critical", why: "You'll use these in every single program you write." },
      { topic: "Object-oriented programming", level: "High", why: "Used in every large codebase. Interviewers test this." },
      { topic: "File I/O and exception handling", level: "High", why: "Real programs read files and handle errors." },
      { topic: "Git basics", level: "Medium", why: "Essential for team work but can be learned alongside projects." }
    ],
    keyConcepts: [
      "Think algorithmically: break problems into steps before coding",
      "Test your code with edge cases (empty, null, negative, large)",
      "Write readable code: meaningful names, proper indentation",
      "Debug methodically: print, comment out, use debugger",
      "Practice daily — coding is a muscle that strengthens with use"
    ],
    examFocus: "Expect: 5-8 coding problems (write functions, manipulate data structures), 2-3 debugging exercises, 1 design question (how would you structure a program for X?). Time yourself — practice under exam conditions.",
    commonMistakes: [
      "Off-by-one errors in loops (remember: indexing starts at 0)",
      "Forgetting to return values from functions",
      "Using == instead of = in wrong contexts",
      "Not handling edge cases (empty input, division by zero)",
      "Overthinking problems — start with a simple solution, then optimize"
    ],
    studyApproach: "Code every single day, even if just 30 minutes. Don't just read — type out examples. Build a small project alongside coursework (calculator, game, organizer). Use Python Tutor to visualize code execution."
  },
  "math-discrete": {
    overview: "The mathematical language of computer science — logic, sets, graphs, and proofs. It's abstract but it underpins everything from algorithms to cryptography to databases.",
    priorities: [
      { topic: "Propositional and predicate logic", level: "Critical", why: "Logic is the foundation of all CS reasoning and programming conditions." },
      { topic: "Mathematical induction", level: "Critical", why: "Used to prove algorithms correct — common exam topic." },
      { topic: "Graph theory", level: "Critical", why: "Networks, social media, GPS — graphs are everywhere in CS." },
      { topic: "Combinatorics", level: "High", why: "Counting problems appear in probability and algorithm analysis." },
      { topic: "Sets and relations", level: "High", why: "Foundation of databases (relational model) and type theory." },
      { topic: "Number theory", level: "Medium", why: "Direct application in cryptography (RSA, Diffie-Hellman)." }
    ],
    keyConcepts: [
      "Truth tables are mechanical — draw them step by step",
      "Induction: prove base case, assume for n, prove for n+1",
      "Graphs model relationships — learn to translate problems into graph problems",
      "Practice proofs until they become natural",
      "Connect abstract concepts to programming applications"
    ],
    examFocus: "Expect: 2-3 proof questions (induction, contradiction), truth table construction, graph theory problems, counting problems, Boolean algebra simplification. Show all work for proofs.",
    commonMistakes: [
      "Confusing implication (→) with biconditional (↔)",
      "Incorrect base case in induction",
      "Mixing up permutation (order matters) vs combination",
      "Not simplifying Boolean expressions before answering",
      "Forgetting that ∅ (empty set) is a subset of every set"
    ],
    studyApproach: "Draw truth tables by hand repeatedly. Practice proofs on paper — don't just read solutions. Work through textbook problems in order of difficulty. Form study groups to explain proofs to each other."
  },
  "web-development-1": {
    overview: "HTML5, CSS3, and responsive design — the building blocks of every website. This is the most immediately rewarding course: you'll create visible things from day one.",
    priorities: [
      { topic: "HTML5 semantic elements", level: "Critical", why: "Proper structure is the foundation of every website." },
      { topic: "CSS Flexbox and Grid", level: "Critical", why: "Every modern layout uses these. Master them completely." },
      { topic: "Responsive design", level: "Critical", why: "Websites must work on all devices." },
      { topic: "CSS selectors and specificity", level: "High", why: "Debugging CSS requires understanding specificity." },
      { topic: "Accessibility", level: "High", why: "Legal requirement and ethical imperative." },
      { topic: "DevTools", level: "Medium", why: "Essential for debugging but learn through practice." }
    ],
    keyConcepts: [
      "The box model is the foundation of ALL CSS layout",
      "Flexbox for 1D (rows/columns), Grid for 2D (complex layouts)",
      "Mobile-first design: start small, scale up",
      "Semantic HTML improves SEO and accessibility simultaneously",
      "CSS specificity determines which rule wins when conflicts exist"
    ],
    examFocus: "Expect: Build a responsive page from a mockup, explain Flexbox/Grid properties, debug broken CSS, discuss accessibility improvements for a given page. Portfolio of 5 websites is 60% of grade.",
    commonMistakes: [
      "Using divs for everything instead of semantic elements",
      "Not setting viewport meta tag for responsive design",
      "Confusing margin (outside) with padding (inside)",
      "Forgetting alt text on images",
      "Overusing !important instead of fixing specificity"
    ],
    studyApproach: "Rebuild popular websites (Apple, Spotify, GitHub) for practice. Use Flexbox Froggy game. Learn DevTools shortcuts. Build your personal portfolio site — it becomes your professional showcase."
  },
  "linear-algebra": {
    overview: "Vectors, matrices, eigenvalues, and vector spaces — essential for computer graphics, machine learning, data science, and game development.",
    priorities: [
      { topic: "Matrix operations and inverses", level: "Critical", why: "Foundation of all graphics and ML computations." },
      { topic: "Eigenvalues and eigenvectors", level: "Critical", why: "Core of PCA, PageRank, and many ML algorithms." },
      { topic: "Vector spaces and bases", level: "High", why: "Understanding dimensions is key to data science." },
      { topic: "Linear transformations", level: "High", why: "Every image rotation, game movement uses these." },
      { topic: "Determinants", level: "Medium", why: "Useful but less frequently applied than eigenvalues." }
    ],
    keyConcepts: [
      "Matrix multiplication is NOT commutative: AB ≠ BA",
      "Eigenvalues tell you the 'natural frequencies' of a system",
      "PCA reduces dimensions while preserving maximum variance",
      "Determinant = 0 means the matrix is singular (can't be inverted)",
      "Every linear transformation can be represented as a matrix"
    ],
    examFocus: "Expect: Matrix multiplication, finding eigenvalues/eigenvectors, Gaussian elimination, proving vector space properties, applying PCA to small datasets. Show all calculation steps.",
    commonMistakes: [
      "Matrix multiplication: row × column (not element-wise)",
      "Forgetting that the determinant of a 2×2 matrix is ad-bc",
      "Assuming all matrices are invertible",
      "Confusing linear independence with orthogonality",
      "Not checking if eigenvalue calculation is correct"
    ],
    studyApproach: "Watch 3Blue1Brown's Essence of Linear Algebra first — it builds intuition. Then do exercises from Lay's textbook. Practice finding eigenvalues until it's automatic. Apply concepts to graphics problems."
  },
  "computer-systems": {
    overview: "How computers work at the hardware level — binary, processors, memory, and assembly. Understanding hardware makes you a fundamentally better software engineer.",
    priorities: [
      { topic: "CPU architecture and execution cycle", level: "Critical", why: "Understanding how code actually runs on hardware." },
      { topic: "Memory hierarchy", level: "Critical", why: "Cache awareness is key to writing fast code." },
      { topic: "Number systems (binary, hex)", level: "High", why: "Data representation, debugging, networking." },
      { topic: "Data representation", level: "High", why: "Understanding float precision prevents bugs." },
      { topic: "Assembly basics", level: "Medium", why: "Helps understand compilation but rarely written directly." }
    ],
    keyConcepts: [
      "Everything is binary — on or off, 1 or 0",
      "The fetch-decode-execute cycle repeats billions of times per second",
      "Cache hits are fast (1-10 ns), cache misses are slow (100+ ns)",
      "Floating point has precision limits — 0.1 + 0.2 ≠ 0.3 in IEEE 754",
      "Pipelining overlaps instruction execution for speed"
    ],
    examFocus: "Expect: Binary/hex conversions, tracing CPU execution, memory hierarchy questions, data representation calculations, assembly code reading. Lab assignments are 50% of grade.",
    commonMistakes: [
      "Confusing big-endian and little-endian byte ordering",
      "Forgetting that integers overflow silently",
      "Assuming floating point is exact",
      "Not understanding two's complement negation",
      "Mixing up logical and arithmetic shifts"
    ],
    studyApproach: "Watch Ben Eater's YouTube series on building an 8-bit computer. Use Nand2Tetris to build a computer from scratch. Draw CPU datapaths by hand. Practice number conversions until automatic."
  },
  "math-probability": {
    overview: "Probability theory, distributions, hypothesis testing, and statistical inference — the mathematical backbone of data science and machine learning.",
    priorities: [
      { topic: "Conditional probability and Bayes' theorem", level: "Critical", why: "Most important formula in statistics, used in ML constantly." },
      { topic: "Normal distribution and CLT", level: "Critical", why: "Foundation of all statistical inference." },
      { topic: "Hypothesis testing", level: "High", why: "Used in A/B testing, research, and quality assurance." },
      { topic: "Regression and correlation", level: "High", why: "Foundation of predictive modeling." },
      { topic: "Common distributions", level: "Medium", why: "Know when to apply Binomial, Poisson, etc." }
    ],
    keyConcepts: [
      "Bayes' Theorem: P(A|B) = P(B|A)×P(A) / P(B)",
      "p-value < 0.05 is standard significance threshold",
      "Correlation does NOT imply causation",
      "95% of data within ±2 standard deviations (normal)",
      "Sample size affects reliability of all statistical conclusions"
    ],
    examFocus: "Expect: Probability calculations using Bayes, hypothesis testing steps, confidence interval construction, regression analysis interpretation, distribution identification. Data analysis project is 40% of grade.",
    commonMistakes: [
      "Confusing independent events with mutually exclusive events",
      "Using p-value as probability that the hypothesis is true",
      "Forgetting to check assumptions before applying a test",
      "Overfitting regression models",
      "Ignoring confounding variables"
    ],
    studyApproach: "Watch StatQuest for intuitive explanations. Practice problems daily — statistics is learned by doing. Use real datasets from Kaggle. Master Bayes' theorem — it appears in exams and interviews."
  },
  "computer-graphics-intro": {
    overview: "Fundamentals of 2D/3D graphics — coordinate systems, transformations, rendering pipeline, and OpenGL. Where math meets art.",
    priorities: [
      { topic: "Transformation matrices", level: "Critical", why: "Every 3D operation uses matrices." },
      { topic: "The rendering pipeline", level: "Critical", why: "Understanding how 3D becomes 2D on screen." },
      { topic: "Homogeneous coordinates", level: "High", why: "Enables translation in matrix form." },
      { topic: "Lighting models (Phong)", level: "High", why: "Makes 3D objects look realistic." },
      { topic: "Projections (perspective, orthographic)", level: "Medium", why: "Different views for different applications." }
    ],
    keyConcepts: [
      "All transformations are 4×4 matrix multiplications",
      "The rendering pipeline: vertices → transform → rasterize → pixels",
      "Phong model: Ambient + Diffuse + Specular = realistic lighting",
      "Z-buffer solves visibility (which object is in front)",
      "Barycentric coordinates handle triangle interpolation"
    ],
    examFocus: "Expect: Matrix transformation calculations, pipeline stage descriptions, projection math, lighting calculations, and a graphics project (40% of grade).",
    commonMistakes: [
      "Order of transformations matters (rotate then translate ≠ translate then rotate)",
      "Confusing column-major vs row-major matrix ordering",
      "Forgetting homogeneous coordinates require 4×4 matrices",
      "Not handling depth buffer precision correctly",
      "Confusing local/world/view/screen coordinate spaces"
    ],
    studyApproach: "Start with 2D before 3D. Draw transformations on paper before coding. Use LearnOpenGL.com as primary reference. Build a small game to apply concepts. Debug shaders step by step."
  },
  "data-structures-1": {
    overview: "THE most important course for technical interviews and career success. Arrays, linked lists, trees, hash tables, and fundamental algorithms.",
    priorities: [
      { topic: "Hash tables", level: "Critical", why: "O(1) lookup — most useful data structure in practice." },
      { topic: "Binary search trees", level: "Critical", why: "Foundation for databases and sorted data operations." },
      { topic: "BFS and DFS", level: "Critical", why: "Used in countless graph problems and real applications." },
      { topic: "Big-O analysis", level: "Critical", why: "Interviewers test this more than anything else." },
      { topic: "Sorting algorithms", level: "High", why: "Know trade-offs between merge, quick, heap sort." },
      { topic: "Stacks and queues", level: "High", why: "Fundamental for many algorithms and systems design." }
    ],
    keyConcepts: [
      "Big-O tells you HOW code scales with input size",
      "Hash tables: O(1) average, O(n) worst case",
      "BFS = queue (level by level), DFS = stack (go deep first)",
      "Always consider edge cases: empty, single element, duplicates",
      "Choose the right structure BEFORE you code"
    ],
    examFocus: "Expect: Implement a data structure from scratch, analyze Big-O of given code, trace through BFS/DFS on a graph, choose optimal sorting algorithm for scenario, solve 2-3 algorithmic problems. Programming assignments are 50% of grade.",
    commonMistakes: [
      "Not handling null/empty inputs",
      "Confusing time complexity with space complexity",
      "Using O(n²) when O(n log n) exists",
      "Not understanding amortized analysis",
      "Implementing from memory instead of understanding the design"
    ],
    studyApproach: "Implement every data structure from scratch. Do 3 LeetCode problems per week minimum. Draw memory diagrams. Watch Abdul Bari's YouTube videos. Time yourself on practice exams."
  },
  "object-oriented-design": {
    overview: "Advanced OOP, design patterns, SOLID principles, and UML — the shared vocabulary of professional software engineers.",
    priorities: [
      { topic: "SOLID principles", level: "Critical", why: "Every code review checks for these." },
      { topic: "Design patterns (Singleton, Factory, Observer)", level: "Critical", why: "Used in every professional codebase." },
      { topic: "Composition over inheritance", level: "High", why: "Modern code favors composition." },
      { topic: "UML diagrams", level: "Medium", why: "Communication tool for design discussions." }
    ],
    keyConcepts: [
      "SOLID: Single responsibility, Open-closed, Liskov, Interface segregation, Dependency inversion",
      "Favor composition over inheritance",
      "Design patterns are templates, not laws",
      "Abstractions should be stable; details should change"
    ],
    examFocus: "Expect: Apply SOLID to refactoring examples, implement a specific design pattern, create UML diagrams for a system, discuss trade-offs between approaches.",
    commonMistakes: [
      "Using patterns where simple code suffices",
      "God classes that do too much",
      "Tight coupling between classes",
      "Not programming to interfaces",
      "Premature abstraction"
    ],
    studyApproach: "Implement each design pattern in Java. Read 'Head First Design Patterns'. Find patterns in open-source code. Practice refactoring your own old code."
  },
  "web-development-2": {
    overview: "JavaScript, React, Node.js, and full-stack web development — the most in-demand skill in the IT job market.",
    priorities: [
      { topic: "React (components, hooks, state)", level: "Critical", why: "React dominates the frontend job market." },
      { topic: "Node.js and Express APIs", level: "Critical", why: "Backend development with JavaScript." },
      { topic: "Async programming (Promises, async/await)", level: "Critical", why: "JavaScript is async by nature." },
      { topic: "REST API design", level: "High", why: "Every frontend needs a backend API." },
      { topic: "Authentication (JWT)", level: "High", why: "Every app needs user accounts." },
      { topic: "MongoDB", level: "Medium", why: "NoSQL alternative to PostgreSQL." }
    ],
    keyConcepts: [
      "React is declarative: describe WHAT, not HOW",
      "The event loop makes JavaScript non-blocking despite being single-threaded",
      "REST: GET=read, POST=create, PUT=update, DELETE=remove",
      "Never store passwords in plain text",
      "State management is the hardest part of frontend development"
    ],
    examFocus: "Expect: Build a full-stack app from scratch, explain React component lifecycle, debug async code, design REST endpoints, implement authentication. Portfolio is 50% of grade.",
    commonMistakes: [
      "Using == instead of === (loose vs strict equality)",
      "Mutating state directly in React (always use setState/useState)",
      "Forgetting error handling in async code",
      "Not validating user input on the backend",
      "Storing secrets in client-side code"
    ],
    studyApproach: "Build something you actually want to use. Follow official React docs. Test APIs with Postman before building frontend. Deploy every project — learning DevOps basics is essential."
  },
  "database-systems": {
    overview: "Relational databases, SQL, normalization, and NoSQL — every application needs to store and retrieve data efficiently.",
    priorities: [
      { topic: "SQL (JOINs, subqueries, aggregations)", level: "Critical", why: "Used every day in every backend developer's work." },
      { topic: "Normalization (1NF, 2NF, 3NF)", level: "Critical", why: "Prevents data anomalies and redundancy." },
      { topic: "Indexing and query optimization", level: "High", why: "Databases are slow without proper indexes." },
      { topic: "ER diagram design", level: "High", why: "Planning your database before coding." },
      { topic: "Transactions and ACID", level: "Medium", why: "Data consistency in concurrent systems." }
    ],
    keyConcepts: [
      "Normalization eliminates redundancy",
      "Indexes speed reads but slow writes",
      "JOINs combine rows from multiple tables",
      "ACID: Atomicity, Consistency, Isolation, Durability",
      "Primary key uniquely identifies each row"
    ],
    examFocus: "Expect: Complex SQL queries with JOINs and subqueries, ER diagram design, normalization exercises, index optimization analysis. Database project is 60% of grade.",
    commonMistakes: [
      "N+1 query problem (fetching related data in a loop)",
      "Not using proper JOIN types (INNER vs LEFT vs CROSS)",
      "Over-normalizing (too many small tables)",
      "Not adding indexes on frequently queried columns",
      "SQL injection: never concatenate user input into queries"
    ],
    studyApproach: "Practice SQL daily on sqlzoo.net. Draw ER diagrams before creating tables. Understand WHY normalization matters. Build a project with both PostgreSQL and MongoDB."
  },
  "algorithms-1": {
    overview: "Advanced algorithm design — divide and conquer, dynamic programming, greedy algorithms, and graph algorithms. THE most important course for technical interviews.",
    priorities: [
      { topic: "Dynamic programming", level: "Critical", why: "Most common hard interview topic." },
      { topic: "Graph algorithms (Dijkstra, BFS/DFS)", level: "Critical", why: "Used in networking, maps, social networks." },
      { topic: "Greedy algorithms", level: "High", why: "Optimization problems often use greedy approaches." },
      { topic: "NP-completeness", level: "Medium", why: "Understanding computational limits." },
      { topic: "String matching", level: "Medium", why: "Text processing, search engines." }
    ],
    keyConcepts: [
      "DP = recursion + memoization",
      "Greedy works when local optimum → global optimum",
      "Dijkstra requires non-negative edge weights",
      "NP-complete = no known polynomial solution",
      "Identify the right paradigm before coding"
    ],
    examFocus: "Expect: Design an algorithm for a given problem, prove correctness, analyze complexity, implement a dynamic programming solution, trace graph algorithms. Assignments are 40% of grade.",
    commonMistakes: [
      "Trying greedy when DP is needed (or vice versa)",
      "Off-by-one errors in DP transitions",
      "Not considering negative edge weights in Dijkstra",
      "Overcomplicating simple problems",
      "Not analyzing time complexity of final solution"
    ],
    studyApproach: "Do 5+ LeetCode problems per week. Draw recursion trees for DP. Implement each algorithm from scratch. Watch Errichto's YouTube for competitive programming techniques."
  },
  "operating-systems": {
    overview: "Process management, memory management, file systems, and concurrency — understanding how the OS works makes you write better software.",
    priorities: [
      { topic: "Process synchronization (mutexes, semaphores)", level: "Critical", why: "Concurrency bugs are the hardest to debug." },
      { topic: "CPU scheduling algorithms", level: "High", why: "Understanding fairness and efficiency trade-offs." },
      { topic: "Memory management (paging, virtual memory)", level: "High", why: "Why programs use more memory than expected." },
      { topic: "Deadlock detection and prevention", level: "High", why: "Prevents systems from hanging." },
      { topic: "Linux command line", level: "High", why: "Every developer needs to be comfortable in terminal." }
    ],
    keyConcepts: [
      "Context switching is expensive",
      "Deadlock requires all 4 conditions: mutual exclusion, hold & wait, no preemption, circular wait",
      "Virtual memory uses disk as extension of RAM",
      "Mutex = one thread at a time; Semaphore = N threads",
      "Zombie process = finished but parent hasn't collected exit status"
    ],
    examFocus: "Expect: Implement scheduling algorithms, solve synchronization problems (producer-consumer, readers-writers), analyze memory management scenarios, Linux command exercises.",
    commonMistakes: [
      "Race conditions in multithreaded code",
      "Deadlock by circular waiting",
      "Not releasing locks in finally blocks",
      "Forgetting that page faults are expensive",
      "Confusing processes with threads"
    ],
    studyApproach: "Read OSTEP (free online). Practice Linux daily in WSL or a VM. Implement the OS projects seriously. Draw diagrams for scheduling and memory management."
  },
  "computer-networks": {
    overview: "Network protocols, TCP/IP, HTTP, and routing — the internet runs on networks, and every developer needs to understand how.",
    priorities: [
      { topic: "TCP/IP model layers", level: "Critical", why: "Framework for understanding all networking." },
      { topic: "TCP vs UDP", level: "Critical", why: "Fundamental protocol choice for applications." },
      { topic: "HTTP/HTTPS", level: "Critical", why: "The web's language — used by every web developer." },
      { topic: "IP addressing and subnetting", level: "High", why: "Network configuration and security." },
      { topic: "DNS", level: "High", why: "How domain names become IP addresses." }
    ],
    keyConcepts: [
      "Each layer adds its own header — nested envelopes",
      "TCP: reliable, ordered; UDP: fast, unordered",
      "DNS translates domain names to IP addresses",
      "HTTP: GET=read, POST=create, PUT=update, DELETE=remove",
      "3-way handshake: SYN → SYN-ACK → ACK"
    ],
    examFocus: "Expect: OSI/TCP-IP layer descriptions, protocol analysis with Wireshark, subnetting calculations, HTTP request/response tracing, network troubleshooting scenarios.",
    commonMistakes: [
      "Confusing TCP and UDP use cases",
      "Incorrect subnet mask calculations",
      "Forgetting that DNS uses UDP port 53",
      "Not understanding HTTP status codes",
      "Confusing encryption (TLS) with authentication"
    ],
    studyApproach: "Use Wireshark to capture real traffic. Practice subnetting calculations. Draw the protocol stack. Build a simple socket chat application. Watch Practical Networking on YouTube."
  },
  "software-engineering-1": {
    overview: "Software development lifecycle, Agile/Scrum, testing, CI/CD — building software PROFESSIONALLY, not just as a hobby.",
    priorities: [
      { topic: "Agile/Scrum methodology", level: "Critical", why: "90%+ of companies use Agile." },
      { topic: "Unit testing and TDD", level: "Critical", why: "Tested code is reliable code." },
      { topic: "CI/CD pipelines", level: "High", why: "Automated deployment is industry standard." },
      { topic: "Code review practices", level: "High", why: "Quality assurance through peer review." },
      { topic: "Requirements engineering", level: "Medium", why: "Building the right thing matters." }
    ],
    keyConcepts: [
      "Agile = iterative development with frequent feedback",
      "TDD: write test first, code to pass it",
      "CI/CD: build → test → deploy automatically",
      "Technical debt = shortcuts that cost more later",
      "The 80/20 rule: 80% of bugs in 20% of code"
    ],
    examFocus: "Expect: Design testing strategies, set up CI/CD, plan sprints, estimate project timelines, analyze code quality. Team project is 70% of grade.",
    commonMistakes: [
      "Skipping tests to save time (costs more later)",
      "Not writing documentation",
      "Ignoring code smells and technical debt",
      "Poor sprint planning (over-committing)",
      "Not conducting code reviews"
    ],
    studyApproach: "Form a team of 4-5. Use GitHub Projects for Kanban. Write tests for every function. Attend Agile meetups. Read 'The Mythical Man-Month' for project management wisdom."
  },
  "machine-learning-1": {
    overview: "Supervised and unsupervised learning, neural networks, and practical ML with Python. AI is transforming every industry.",
    priorities: [
      { topic: "Linear/logistic regression", level: "Critical", why: "Foundation of all ML — must understand before deep learning." },
      { topic: "Neural networks and backpropagation", level: "Critical", why: "Core of deep learning revolution." },
      { topic: "Model evaluation (precision, recall, F1)", level: "Critical", why: "Knowing if your model is actually good." },
      { topic: "Feature engineering", level: "High", why: "Often more important than algorithm choice." },
      { topic: "Decision trees and random forests", level: "High", why: "Most used ML algorithm in industry." },
      { topic: "PCA", level: "Medium", why: "Dimensionality reduction for data visualization." }
    ],
    keyConcepts: [
      "Supervised = labeled data; Unsupervised = no labels",
      "Gradient descent minimizes loss iteratively",
      "Overfitting: model memorizes training data — use regularization",
      "Train/validation/test split prevents data leakage",
      "Feature engineering often beats fancy algorithms"
    ],
    examFocus: "Expect: Implement regression from scratch, apply classification to a dataset, evaluate models with appropriate metrics, discuss trade-offs between algorithms. ML project is 60% of grade.",
    commonMistakes: [
      "Not splitting data before training (data leakage)",
      "Using accuracy for imbalanced datasets",
      "Not normalizing/standardizing features",
      "Overfitting to training data",
      "Ignoring class imbalance"
    ],
    studyApproach: "Start with Andrew Ng's Coursera course. Implement algorithms from scratch before using libraries. Join Kaggle competitions. Build an end-to-end project: data → model → deploy."
  },
  "cybersecurity-1": {
    overview: "Security principles, cryptography, web security, and ethical hacking — every developer must understand security.",
    priorities: [
      { topic: "OWASP Top 10", level: "Critical", why: "Most common web vulnerabilities." },
      { topic: "Cryptography basics", level: "Critical", why: "Encryption protects everything." },
      { topic: "Authentication and access control", level: "High", why: "Every app needs proper auth." },
      { topic: "Network security", level: "High", why: "Firewalls, IDS/IPS basics." },
      { topic: "Penetration testing", level: "Medium", why: "Finding vulnerabilities before attackers." }
    ],
    keyConcepts: [
      "CIA triad: Confidentiality, Integrity, Availability",
      "Never roll your own cryptography",
      "Defense in depth: multiple security layers",
      "The human is the weakest link",
      "Encryption at rest + in transit = baseline"
    ],
    examFocus: "Expect: Identify OWASP vulnerabilities, explain cryptographic concepts, design security architectures, use penetration testing tools. CTF competition is part of assessment.",
    commonMistakes: [
      "Storing passwords in plain text",
      "Not validating user input (SQL injection)",
      "Hardcoding secrets in source code",
      "Using deprecated encryption algorithms",
      "Ignoring security headers"
    ],
    studyApproach: "Practice on TryHackMe and Hack The Box. Read the OWASP Top 10 thoroughly. Set up a home lab with VMs. Follow Krebs on Security for real-world news."
  },
  "mobile-development": {
    overview: "Cross-platform mobile development — building apps for iOS and Android from a single codebase.",
    priorities: [
      { topic: "React Native or Flutter fundamentals", level: "Critical", why: "Choose one framework and master it." },
      { topic: "State management", level: "Critical", why: "The hardest part of mobile development." },
      { topic: "Navigation patterns", level: "High", why: "Users navigate — your app must too." },
      { topic: "API integration", level: "High", why: "Mobile apps get data from servers." },
      { topic: "App store deployment", level: "Medium", why: "Publishing requires specific steps." }
    ],
    keyConcepts: [
      "React Native: JavaScript, Flutter: Dart",
      "Mobile apps must work offline — always cache data",
      "State management is the hardest mobile challenge",
      "App store review can reject for minor issues",
      "Performance: minimize re-renders and network calls"
    ],
    examFocus: "Expect: Build working mobile apps, implement navigation and state, integrate APIs, handle offline data. Portfolio of 3 apps is 60% of grade.",
    commonMistakes: [
      "Not handling network errors gracefully",
      "Ignoring platform-specific design guidelines",
      "Over-fetching data from APIs",
      "Not testing on real devices",
      "Ignoring app permissions requirements"
    ],
    studyApproach: "Choose React Native OR Flutter (not both). Build apps you actually want on your phone. Read platform design guidelines (Material Design, Apple HIG). Test on real devices."
  },
  "cloud-computing": {
    overview: "Cloud platforms, containers, serverless, and cloud-native architecture — 90%+ of new apps are cloud-native.",
    priorities: [
      { topic: "Docker containers", level: "Critical", why: "Industry standard for application packaging." },
      { topic: "AWS core services", level: "Critical", why: "AWS dominates cloud market." },
      { topic: "Kubernetes basics", level: "High", why: "Container orchestration at scale." },
      { topic: "Serverless architecture", level: "High", why: "Growing trend for backend services." },
      { topic: "Infrastructure as Code", level: "Medium", why: "Reproducible infrastructure." }
    ],
    keyConcepts: [
      "IaaS=VMs, PaaS=platform, SaaS=software",
      "Containers: package app + dependencies = consistent deployment",
      "Serverless: no server management, pay per execution",
      "Cloud auto-scales: more traffic → more instances → more cost",
      "IaC means version-controlled infrastructure"
    ],
    examFocus: "Expect: Deploy applications to cloud, containerize apps, explain cloud service models, design cloud architectures. Cloud project is 60% of grade.",
    commonMistakes: [
      "Not understanding cost implications of cloud services",
      "Hardcoding credentials instead of using IAM",
      "Not setting up monitoring and alerting",
      "Over-provisioning resources",
      "Ignoring security groups and network policies"
    ],
    studyApproach: "Get AWS Free Tier account. Dockerize your previous projects. Build a serverless API with Lambda + API Gateway. Get AWS Cloud Practitioner certification."
  },
  "data-science": {
    overview: "Data wrangling, visualization, and exploratory analysis with Python — extracting insights from messy real-world data.",
    priorities: [
      { topic: "Pandas data wrangling", level: "Critical", why: "Data cleaning is 80% of data science work." },
      { topic: "Exploratory Data Analysis (EDA)", level: "Critical", why: "Understand data before modeling." },
      { topic: "Data visualization", level: "High", why: "Visualizations tell the story." },
      { topic: "Feature engineering", level: "High", why: "Better features beat better algorithms." },
      { topic: "A/B testing", level: "Medium", why: "Data-driven decision making." }
    ],
    keyConcepts: [
      "EDA before modeling — always understand your data first",
      "Garbage in, garbage out — data quality is everything",
      "Visualization tells the story; statistics proves it",
      "Feature engineering often matters more than algorithm choice",
      "Correlation ≠ Causation"
    ],
    examFocus: "Expect: Clean and analyze messy datasets, create insightful visualizations, perform EDA, present findings. Data analysis project is 70% of grade.",
    commonMistakes: [
      "Not handling missing values properly",
      "Creating visualizations without clear purpose",
      "Overfitting exploratory analysis to small samples",
      "Not documenting data transformations",
      "Ignoring data types and conversions"
    ],
    studyApproach: "Practice with real Kaggle datasets. Learn pandas inside out. Tell stories with visualizations. Read 'Storytelling with Data'. Participate in Kaggle competitions."
  },
  "iot-embedded": {
    overview: "IoT architecture, microcontrollers, sensors, and smart device development — connecting the physical and digital worlds.",
    priorities: [
      { topic: "Arduino programming", level: "Critical", why: "Easiest entry point to IoT." },
      { topic: "Sensor integration", level: "Critical", why: "IoT is about reading and acting on sensor data." },
      { topic: "MQTT protocol", level: "High", why: "The backbone of IoT messaging." },
      { topic: "Wireless communication", level: "High", why: "IoT devices need to communicate wirelessly." },
      { topic: "Cloud IoT platforms", level: "Medium", why: "Scaling IoT requires cloud integration." }
    ],
    keyConcepts: [
      "MQTT = lightweight pub/sub messaging for IoT",
      "ESP32 has built-in WiFi + Bluetooth — perfect for IoT",
      "Edge computing processes data near the source",
      "Sensor data needs filtering (moving average, Kalman)",
      "IoT security is critical — billions of devices = billions of attack surfaces"
    ],
    examFocus: "Expect: Build IoT prototypes, integrate sensors, set up MQTT communication, process sensor data in cloud. IoT project is 60% of grade.",
    commonMistakes: [
      "Not filtering noisy sensor data",
      "Ignoring power consumption constraints",
      "Not securing IoT communications",
      "Hardcoding network credentials",
      "Not considering scalability from the start"
    ],
    studyApproach: "Start with Arduino. Build a smart home project step by step. Learn MQTT. Follow RandomNerdTutorials.com. Attend maker spaces in Sarajevo."
  },
  "devops-practices": {
    overview: "CI/CD, containers, Kubernetes, monitoring, and infrastructure automation — bridging development and operations.",
    priorities: [
      { topic: "Docker in depth", level: "Critical", why: "Industry standard for containerization." },
      { topic: "CI/CD pipelines", level: "Critical", why: "Automated testing and deployment." },
      { topic: "Kubernetes", level: "High", why: "Container orchestration at scale." },
      { topic: "Monitoring and observability", level: "High", why: "Can't improve what you can't measure." },
      { topic: "Infrastructure as Code", level: "Medium", why: "Reproducible, version-controlled infrastructure." }
    ],
    keyConcepts: [
      "DevOps is a cultural shift, not just tools",
      "Infrastructure as Code = version-controlled infrastructure",
      "Monitoring is not optional",
      "Containers: package once, run anywhere",
      "GitOps: Git is the single source of truth"
    ],
    examFocus: "Expect: Set up CI/CD pipelines, containerize applications, deploy to Kubernetes, configure monitoring. DevOps pipeline project is 70% of grade.",
    commonMistakes: [
      "Not caching Docker layers properly",
      "Ignoring security scanning in CI/CD",
      "Not setting up alerting thresholds",
      "Over-engineering infrastructure",
      "Not documenting runbooks"
    ],
    studyApproach: "Get Docker running locally. Containerize your projects. Follow KodeKloud for Kubernetes. Set up a full CI/CD pipeline for your capstone project."
  },
  "capstone-project": {
    overview: "A semester-long team project solving a real-world problem, from requirements to deployment. Your portfolio centerpiece.",
    priorities: [
      { topic: "Requirements gathering", level: "Critical", why: "Building the wrong thing wastes everyone's time." },
      { topic: "Architecture design", level: "Critical", why: "Good architecture prevents technical debt." },
      { topic: "Sprint-based development", level: "High", why: "Iterative delivery with feedback." },
      { topic: "Testing and QA", level: "High", why: "Ship quality software." },
      { topic: "Documentation", level: "Medium", why: "Future developers (including you) need it." }
    ],
    keyConcepts: [
      "Start with MVP and iterate",
      "Document everything — you'll need it for the thesis",
      "User feedback early saves hours of wrong-direction work",
      "A good demo beats a good codebase",
      "Team communication is more important than technical skill"
    ],
    examFocus: "Project demo (40%) + Written report/thesis (30%) + Presentation and defense (30%). Start the report early.",
    commonMistakes: [
      "Starting too late",
      "Over-engineering the architecture",
      "Not getting user feedback early enough",
      "Ignoring the written report until the last week",
      "Not using version control properly as a team"
    ],
    studyApproach: "Choose a project you're passionate about. Use project management tools from day one. Record demo presentations. Write the report incrementally."
  },
  "industry-internship": {
    overview: "12-week internship at a tech company. Transitioning from academic to professional software development.",
    priorities: [
      { topic: "Professional workplace culture", level: "Critical", why: "Understanding how companies actually work." },
      { topic: "Working with legacy code", level: "High", why: "Most jobs involve maintaining existing systems." },
      { topic: "Communication with non-technical people", level: "High", why: "Articulating technical concepts clearly." },
      { topic: "Time management", level: "High", why: "Professional deadlines are real." }
    ],
    keyConcepts: [
      "Be curious — ask questions, shadow senior developers",
      "Document what you learn — valuable for your career",
      "Code quality matters more than quantity",
      "Soft skills are as important as technical skills"
    ],
    examFocus: "Internship report (50%) + Supervisor evaluation (50%). Document your learning journey.",
    commonMistakes: [
      "Being afraid to ask questions",
      "Not documenting what you learn",
      "Only doing assigned tasks without exploring",
      "Not networking with colleagues",
      "Treating the internship casually"
    ],
    studyApproach: "Treat it like a job interview. Take daily notes. Network with everyone. Ask for feedback regularly. Keep a portfolio of contributions."
  },
  "data-structures-2": {
    overview: "Red-black trees, B-trees, tries, bloom filters — advanced structures powering databases, compilers, and OS at scale.",
    priorities: [
      { topic: "Red-black trees", level: "Critical", why: "Self-balancing BST — used in many standard libraries." },
      { topic: "B-trees", level: "Critical", why: "How databases index data at scale." },
      { topic: "Tries", level: "High", why: "Efficient string operations, autocomplete." },
      { topic: "Bloom filters", level: "High", why: "Probabilistic data structure used in caching and databases." },
      { topic: "Union-Find", level: "Medium", why: "Efficient set operations and connectivity." }
    ],
    keyConcepts: [
      "B-trees minimize disk I/O — optimized for storage",
      "Tries: O(m) string lookup where m = key length",
      "Bloom filters: may have false positives, never false negatives",
      "Red-black trees guarantee O(log n) for all operations"
    ],
    examFocus: "Expect: Implement advanced data structures, analyze their properties, choose the right structure for a scenario, solve complex algorithmic problems.",
    commonMistakes: [
      "Confusing B-tree with BST",
      "Not understanding amortized analysis",
      "Implementing from memory without understanding",
      "Not considering worst-case performance",
      "Ignoring space complexity"
    ],
    studyApproach: "Implement each from scratch. Draw insertion/deletion steps. Study B-trees by reading how databases actually index data. Practice competitive programming."
  },
  "ai-ethics": {
    overview: "Ethical implications of AI, bias in algorithms, responsible development, and technology policy.",
    priorities: [
      { topic: "Bias and fairness in AI", level: "Critical", why: "Algorithms affect real people's lives." },
      { topic: "Privacy and data protection", level: "Critical", why: "GDPR compliance and user rights." },
      { topic: "Explainable AI", level: "High", why: "Understanding why AI makes decisions." },
      { topic: "AI regulation", level: "Medium", why: "EU AI Act and global regulation trends." }
    ],
    keyConcepts: [
      "Algorithms reflect biases in training data",
      "Fairness has multiple competing definitions",
      "Transparency builds trust in AI",
      "Regulation lags behind technology"
    ],
    examFocus: "Essay (40%) + Group presentation on AI case study (60%). Focus on analysis and argumentation.",
    commonMistakes: [
      "Assuming technology is neutral",
      "Ignoring diverse perspectives in AI development",
      "Focusing only on technical solutions to ethical problems",
      "Not considering long-term implications"
    ],
    studyApproach: "Read 'Weapons of Math Destruction'. Watch 'The Social Dilemma'. Debate both sides. Study real cases of algorithmic bias."
  },
  "full-stack-project": {
    overview: "Build, deploy, and maintain a complete full-stack web application — demonstrating end-to-end capability.",
    priorities: [
      { topic: "Architecture planning", level: "Critical", why: "Plan before you code." },
      { topic: "Authentication and security", level: "Critical", why: "Every app needs proper auth." },
      { topic: "Real-time features", level: "High", why: "WebSocket integration." },
      { topic: "Performance optimization", level: "High", why: "Speed matters for user experience." },
      { topic: "Production deployment", level: "High", why: "Ship it live." }
    ],
    keyConcepts: [
      "Plan architecture before coding",
      "Error handling must be comprehensive",
      "Redis caching = 1000x faster than DB reads",
      "CDN serves static assets from nearest location",
      "Sentry catches bugs in production"
    ],
    examFocus: "Working deployed application (50%) + Technical presentation (25%) + Code review (25%).",
    commonMistakes: [
      "Building too many features instead of perfecting core ones",
      "Not handling errors gracefully",
      "Ignoring security best practices",
      "Not testing on different devices",
      "Poor project documentation"
    ],
    studyApproach: "Build something you want to use daily. Start with MVP and add features. Use Next.js for best DX. Deploy to Vercel + Railway. Record a project walkthrough video."
  },
  "it-ethics-law": {
    overview: "Software patents, open source licensing, GDPR, and professional ethics in IT — every developer needs this knowledge.",
    priorities: [
      { topic: "Open source licenses", level: "Critical", why: "You'll use and contribute to open source daily." },
      { topic: "GDPR compliance", level: "Critical", why: "Fines up to €20M or 4% of revenue." },
      { topic: "Intellectual property", level: "High", why: "Code ownership and copyright." },
      { topic: "Professional ethics", level: "Medium", why: "ACM/IEEE codes of ethics." }
    ],
    keyConcepts: [
      "GPL is copyleft: derivatives must also be GPL",
      "MIT is permissive: do almost anything",
      "GDPR requires explicit consent for personal data",
      "Work for hire: employer owns code unless agreed otherwise"
    ],
    examFocus: "Written exam (50%) + Case study analysis (50%). Apply legal concepts to real scenarios.",
    commonMistakes: [
      "Ignoring license requirements",
      "Not understanding GDPR implications",
      "Assuming all open source is free to use without restrictions",
      "Not reading employment contracts carefully"
    ],
    studyApproach: "Read GDPR basics. Compare licenses on choosealicense.com. Study Oracle v. Google case. Create a GDPR compliance checklist."
  },
  "entrepreneurship-it": {
    overview: "Startup methodology, business models, MVP development, and pitch preparation — thinking like an entrepreneur.",
    priorities: [
      { topic: "Lean Startup methodology", level: "Critical", why: "Build-Measure-Learn loop." },
      { topic: "Business Model Canvas", level: "Critical", why: "Framework for business planning." },
      { topic: "Customer discovery", level: "High", why: "Validate before building." },
      { topic: "MVP development", level: "High", why: "Ship the minimum to learn." }
    ],
    keyConcepts: [
      "Startup = experiment, not smaller company",
      "Product-market fit = customers love your product",
      "Unit economics: CAC < LTV",
      "Build-Measure-Learn: iterate quickly"
    ],
    examFocus: "Business plan + pitch deck (100%). Deliver a professional investor pitch.",
    commonMistakes: [
      "Building before validating",
      "Not talking to potential customers",
      "Overcomplicating the business model",
      "Ignoring competition",
      "Not understanding unit economics"
    ],
    studyApproach: "Attend Y Combinator Startup School (free). Interview 10 potential customers. Read 'The Mom Test'. Practice your 60-second elevator pitch."
  },
  "research-methods": {
    overview: "Scientific method, literature review, experimental design, and academic writing in CS.",
    priorities: [
      { topic: "Literature review techniques", level: "Critical", why: "Foundation of all research." },
      { topic: "Academic writing structure", level: "High", why: "Writing papers for conferences/journals." },
      { topic: "Reproducibility", level: "High", why: "Gold standard in CS research." },
      { topic: "Experimental design", level: "Medium", why: "Valid conclusions require good design." }
    ],
    keyConcepts: [
      "Good research: specific, measurable, novel question",
      "Reproducibility is the gold standard",
      "Related work section proves you understand the field"
    ],
    examFocus: "Literature review paper (50%) + Research proposal (50%).",
    commonMistakes: [
      "Not citing sources properly",
      "Plagiarism (even unintentional)",
      "Weak research questions",
      "Ignoring related work",
      "Not checking reproducibility"
    ],
    studyApproach: "Read 2-3 papers per week. Use Google Scholar. Write your first literature review. Attend research seminars."
  }
};
