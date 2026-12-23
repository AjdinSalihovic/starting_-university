export default [
  {
    id: 'software-engineering', name: 'Software Engineering', icon: '🧑‍💻', university: 'IUS • IBU',
    color: '#40b0a0', group: 'engineering', ects: 240,
    description: 'Faculty of Engineering and Natural Sciences — 4-year Bachelor of Software Engineering (240 ECTS). Programming, software design, testing, DevOps and project work.',
    prefix: 'swe',
    books: [
      ['Clean Code', 'Robert C. Martin', 2009],
      ['Software Engineering: A Practitioner Approach', 'Roger Pressman', 2020],
      ['Design Patterns', 'Gamma et al.', 1994],
      ['The Pragmatic Programmer', 'Hunt and Thomas', 2019]
    ],
    websites: [
      ['IEEE Software', 'https://www.computer.org/csdl/magazine/so', 'Software engineering research and practice'],
      ['Martin Fowler', 'https://martinfowler.com/', 'Articles on architecture and refactoring'],
      ['GitHub', 'https://github.com/', 'Code hosting and open source projects']
    ],
    plan: [
      { subjects: [
        ['Programming Fundamentals', 3, 'Variables and types;Control flow;Functions;Arrays and strings;Debugging', 'Programs are algorithms in code;Functions break problems into parts;Testing catches errors early', 'Python and Java are common first languages;Index errors are common bugs'],
        ['Discrete Mathematics', 3, 'Logic;Sets and relations;Graphs;Combinatorics;Proofs', 'Logic underpins program correctness;Graphs model networks;Proofs show general truth', 'A graph has vertices and edges;De Morgan laws simplify logic'],
        ['Computer Systems Essentials', 3, 'Binary numbers;CPU and memory;Operating systems;Networks basics;Version control', 'Computers store data in binary;Memory hierarchy affects speed;Version control tracks changes', 'One byte has eight bits;Git commits save snapshots']
      ]},
      { subjects: [
        ['Object-Oriented Programming', 4, 'Classes and objects;Inheritance;Polymorphism;Interfaces;Design patterns', 'Objects combine data and behavior;Inheritance reuses code;Interfaces define contracts', 'The SOLID principles guide design;Encapsulation hides internal state'],
        ['Data Structures and Algorithms', 4, 'Lists and stacks;Trees;Graphs;Sorting;Complexity analysis', 'Choice of structure affects performance;Big O describes growth;Correct algorithms solve general cases', 'Hash tables give average constant lookup;Binary search needs sorted data', 'Written exam (50%) + Coding assignments (50%)'],
        ['Databases and SQL', 3, 'Relational model;SQL queries;Normalization;Indexes;Transactions', 'Normalization reduces redundancy;Indexes speed up queries;Transactions keep data consistent', 'Primary keys uniquely identify rows;ACID describes transaction guarantees']
      ]},
      { subjects: [
        ['Software Design and Architecture', 4, 'Architecture patterns;Modularity;Layered design;APIs;Technical documentation', 'Good architecture reduces change cost;Loose coupling eases testing;APIs are contracts', 'MVC separates user interface and logic;Microservices scale independently'],
        ['Web and Mobile Development', 4, 'HTML and CSS;JavaScript;Frontend frameworks;REST APIs;Mobile basics', 'The browser renders web apps;APIs connect client and server;Responsive design fits all screens', 'HTTP is stateless;JSON is a common data format'],
        ['Software Testing and Quality', 4, 'Unit testing;Integration testing;Test design;Code review;Quality metrics', 'Tests document expected behavior;Automated tests prevent regression;Bugs cost more later', 'Test pyramid puts many unit tests at base;Boundary values expose off-by-one bugs', 'Written exam (40%) + Testing project (60%)']
      ]},
      { subjects: [
        ['DevOps and Cloud', 4, 'Continuous integration;Containers;Cloud services;Monitoring;Deployment pipelines', 'Automation makes releases reliable;Containers standardize environments;Monitoring detects failures', 'Docker packages apps with dependencies;Rollbacks reduce deployment risk'],
        ['Software Project Management', 3, 'Agile methods;Scrum roles;Estimation;Risk management;Team communication', 'Agile delivers value in short cycles;Estimation is uncertain;Clear communication reduces risk', 'Sprint reviews gather feedback;Backlogs list pending work'],
        ['Software Engineering Capstone', 5, 'Requirements;Design;Implementation;Testing;Presentation', 'Real projects integrate many skills;Requirements drive design;Delivery needs planning', 'Teams use issues to split work;Demo day proves the result', 'Project (70%) + Defense (30%)']
      ]}
    ]
  },
  {
    id: 'computer-science', name: 'Computer Science', icon: '🖥️', university: 'SSST • IUS',
    color: '#4a90d9', group: 'engineering', ects: 240,
    description: 'Faculty of Engineering and Natural Sciences — 4-year Bachelor of Computer Science (240 ECTS). Algorithms, systems, artificial intelligence and theory.',
    prefix: 'cs',
    books: [
      ['Introduction to Algorithms', 'Cormen et al.', 2022],
      ['Computer Networking: A Top-Down Approach', 'Kurose and Ross', 2021],
      ['Operating Systems: Three Easy Pieces', 'Arpaci-Dusseau', 2018],
      ['Artificial Intelligence: A Modern Approach', 'Russell and Norvig', 2021]
    ],
    websites: [
      ['MIT OpenCourseWare Computer Science', 'https://ocw.mit.edu/search/?d=Electrical%20Engineering%20and%20Computer%20Science', 'Free university courses'],
      ['Papers With Code', 'https://paperswithcode.com/', 'Research papers with implementations']
    ],
    plan: [
      { subjects: [
        ['Programming I', 3, 'Variables and expressions;Conditions;Loops;Functions;Files', 'Programs automate tasks;Functions reduce repetition;Errors have clear messages', 'Syntax errors stop compilation;Logic errors give wrong output'],
        ['Calculus for Computer Science', 3, 'Limits;Derivatives;Integrals;Series;Optimization', 'Calculus models change;Derivatives find rates;Optimization finds best values', 'The derivative of x squared is two x;Integrals measure area'],
        ['Computer Organization', 3, 'Binary and logic gates;CPU design;Memory;Assembly basics;Performance', 'Hardware executes instructions;Memory hierarchy matters;Performance depends on architecture', 'Registers are the fastest memory;Clock speed is not the only measure']
      ]},
      { subjects: [
        ['Data Structures', 4, 'Arrays and lists;Stacks and queues;Trees;Hash tables;Heaps', 'Structures trade speed for memory;Balanced trees keep height small;Hash tables map keys to values', 'A binary heap supports fast minimum;Linked lists insert in constant time'],
        ['Algorithms', 4, 'Divide and conquer;Greedy methods;Dynamic programming;Graph algorithms;Complexity', 'Correctness must be proven;Complexity predicts scaling;Dynamic programming caches subproblems', 'Dijkstra finds shortest paths in weighted graphs;Quicksort runs in average n log n', 'Written exam (50%) + Assignments (50%)'],
        ['Linear Algebra', 3, 'Matrices;Vector spaces;Eigenvalues;Linear transformations;Applications', 'Matrices represent transformations;Eigenvalues reveal stable directions;Linear algebra powers graphics and machine learning', 'Matrix multiplication is not commutative;Dot product measures alignment']
      ]},
      { subjects: [
        ['Operating Systems', 4, 'Processes;Scheduling;Memory management;File systems;Concurrency', 'The OS manages shared resources;Scheduling affects fairness;Concurrency creates race conditions', 'Deadlock needs four conditions;Virtual memory uses paging'],
        ['Computer Networks', 4, 'Layers;TCP and UDP;Routing;DNS;Security basics', 'Layers separate concerns;TCP guarantees delivery;Routing finds paths', 'TCP uses a three-way handshake;DNS translates names to addresses'],
        ['Artificial Intelligence', 4, 'Search;Knowledge representation;Machine learning basics;Neural networks;Ethics', 'Search finds solutions in state spaces;Learning improves with data;AI systems need oversight', 'A* uses heuristics to speed search;Neural networks learn features from data', 'Written exam (40%) + Project (60%)'],
        ['Software Engineering', 4, 'Requirements;Design patterns;Testing;Version control;Agile', 'Good design reduces cost of change;Tests protect against regression;Requirements drive development', 'Design patterns name common solutions;Unit tests check small parts', 'Written exam (40%) + Project (60%)']
      ]},
      { subjects: [
        ['Machine Learning', 4, 'Supervised learning;Unsupervised learning;Model evaluation;Overfitting;Applications', 'Models learn patterns from data;Evaluation estimates generalization;Simple models often win', 'Cross validation estimates test error;Regularization reduces overfitting', 'Written exam (40%) + Project (60%)'],
        ['Distributed Systems and Cloud', 4, 'Cloud models;Containers;Replication;Consistency;Scalability', 'Distribution adds failure modes;Replication increases availability;Consistency trades off with latency', 'CAP theorem limits consistency and availability;Containers package software', 'Written exam (50%) + Project (50%)'],
        ['Computer Science Thesis', 4, 'Topic selection;Literature review;Methodology;Implementation;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
