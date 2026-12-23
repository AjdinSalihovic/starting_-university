export default [
  {
    id: 'master-data-science', name: 'Master of Data Science', icon: '📈', university: 'SSST • IUS • IBU',
    color: '#5a9fd4', group: 'master', ects: 120,
    description: 'School of Science and Technology — 2-year master programme (120 ECTS) in machine learning, big data and data driven decision making.',
    prefix: 'mds',
    books: [
      ['An Introduction to Statistical Learning', 'James, Witten, Hastie and Tibshirani', 2021],
      ['Pattern Recognition and Machine Learning', 'Christopher Bishop', 2016],
      ['Hands On Machine Learning', 'Aurelien Geron', 2022],
      ['Designing Data Intensive Applications', 'Martin Kleppmann', 2017]
    ],
    websites: [
      ['Kaggle', 'https://www.kaggle.com/', 'Datasets and data science competitions'],
      ['Papers With Code', 'https://paperswithcode.com/', 'Research papers with implementations'],
      ['Towards Data Science', 'https://towardsdatascience.com/', 'Practical data science articles']
    ],
    plan: [
      { title: 'Core Data Science', description: 'Statistics, machine learning and programming foundations.', subjects: [
        ['Machine Learning', 4, 'Supervised learning;Unsupervised learning;Model evaluation;Regularization;Ensembles', 'Models learn patterns from data;Evaluation estimates generalization;Ensembles reduce variance', 'Cross validation estimates test error;Random forests combine many trees', 'Written exam (40%) + Project (60%)'],
        ['Statistical Inference and Probability', 4, 'Probability;Estimation;Hypothesis testing;Bayesian methods;Simulation', 'Statistics quantifies uncertainty;Bayesian methods update beliefs;Simulation approximates complex distributions', 'Confidence intervals show precision;Bayes theorem updates prior beliefs', 'Written exam (60%) + Assignments (40%)'],
        ['Data Engineering and Databases', 4, 'SQL;Data pipelines;Data warehouses;NoSQL;Data quality', 'Clean data enables good models;Pipelines move and transform data;Data quality needs checks', 'Normalization reduces redundancy;Indexes speed up queries', 'Written exam (40%) + Project (60%)']
      ]},
      { title: 'Advanced Methods', description: 'Deep learning, big data and visualization at scale.', subjects: [
        ['Deep Learning', 4, 'Neural networks;Convolutional networks;Recurrent networks;Transformers;Training', 'Deep models learn features;Regularization prevents overfitting;Data quality drives performance', 'Backpropagation computes gradients;Dropout regularizes networks', 'Written exam (40%) + Project (60%)'],
        ['Big Data Technologies', 4, 'Distributed storage;MapReduce;Spark;Streaming;Cloud', 'Distributed systems process large data;Streaming handles real time data;Fault tolerance keeps jobs running', 'Hadoop uses MapReduce;Spark runs in memory for speed', 'Written exam (40%) + Project (60%)'],
        ['Data Visualization and Communication', 3, 'Visual encoding;Dashboards;Storytelling;Reporting;Ethics', 'Visualization reveals patterns;Encoding choices shape perception;Clear reports drive decisions', 'Bar charts compare categories;Line charts show trends over time', 'Project (60%) + Presentation (40%)']
      ]},
      { title: 'Specialization & Thesis', description: 'Applied project, professional skills and the master thesis.', subjects: [
        ['Reinforcement Learning and Optimization', 3, 'Markov decision processes;Value functions;Policy learning;Optimization;Applications', 'Rewards guide learning;Exploration trades off with exploitation;Value functions estimate future reward', 'The Bellman equation defines optimal value;Epsilon greedy balances exploration', 'Written exam (50%) + Project (50%)'],
        ['Data Science Capstone Project', 4, 'Problem framing;Data collection;Modeling;Deployment;Communication', 'Real projects solve business problems;Deployment makes models useful;Communication sells insight', 'A capstone report states problem method and results;Version control tracks code changes', 'Project (70%) + Presentation (30%)'],
        ['Master Thesis in Data Science', 6, 'Topic selection;Literature review;Method;Experiments;Defense', 'A thesis answers one clear question;Experiments must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'master-cyber-security', name: 'Master of Cyber Security', icon: '🔐', university: 'SSST • IUS',
    color: '#6a8ab8', group: 'master', ects: 120,
    description: 'School of Science and Technology — 2-year master programme (120 ECTS) in information security, cryptography and digital forensics.',
    prefix: 'mcyber',
    books: [
      ['Computer Security: Principles and Practice', 'Stallings and Brown', 2018],
      ['Applied Cryptography', 'Bruce Schneier', 2017],
      ['The Web Application Hacker’s Handbook', 'Stuttard and Pinto', 2020],
      ['Digital Forensics and Incident Response', 'Gerard Johansen', 2019]
    ],
    websites: [
      ['OWASP', 'https://owasp.org/', 'Web security resources and top risks'],
      ['MITRE ATT&CK', 'https://attack.mitre.org/', 'Knowledge base of adversary tactics'],
      ['NIST Cybersecurity Framework', 'https://www.nist.gov/cyberframework', 'Security standards and guidelines']
    ],
    plan: [
      { title: 'Security Foundations', description: 'Cryptography, networks and secure systems.', subjects: [
        ['Cryptography and Applied Security', 4, 'Symmetric encryption;Public key;Hashing;Signatures;Key management', 'Encryption protects confidentiality;Hashes verify integrity;Signatures prove authenticity', 'RSA uses public and private keys;SHA-256 produces a 256 bit digest', 'Written exam (50%) + Lab work (50%)'],
        ['Network Security', 4, 'Protocols;Firewalls;Intrusion detection;VPN;TLS', 'Layered defenses protect networks;Encryption secures traffic;Monitoring detects attacks', 'TLS encrypts web traffic;A DMZ isolates public facing systems', 'Written exam (50%) + Lab work (50%)'],
        ['Secure Software Development', 4, 'Threat modeling;Input validation;Authentication;Secure coding;Testing', 'Most breaches exploit code flaws;Validation blocks injection;Security must be designed in', 'SQL injection exploits unvalidated input;Least privilege limits damage', 'Written exam (40%) + Project (60%)']
      ]},
      { title: 'Defense and Forensics', description: 'Offensive testing, incident response and governance.', subjects: [
        ['Penetration Testing and Ethical Hacking', 4, 'Reconnaissance;Scanning;Exploitation;Reporting;Ethics', 'Testing finds weaknesses before attackers;Authorization is mandatory;Reports guide fixes', 'Nmap scans open ports;A penetration test ends with a report', 'Lab project (60%) + Report (40%)'],
        ['Digital Forensics and Incident Response', 4, 'Evidence acquisition;Disk analysis;Malware analysis;Incident handling;Reporting', 'Good forensics preserves evidence;Incident response limits damage;Documentation supports legal use', 'Chain of custody protects evidence integrity;Volatility memory holds running state', 'Written exam (40%) + Lab project (60%)'],
        ['Security Governance and Risk', 3, 'Risk assessment;Compliance;ISO standards;Privacy;Business continuity', 'Governance aligns security with goals;Risk assessment prioritizes work;Compliance proves diligence', 'ISO 27001 defines security management;Risk equals likelihood times impact', 'Written exam (60%) + Case analysis (40%)']
      ]},
      { title: 'Specialization & Thesis', description: 'Cloud security, capstone project and the master thesis.', subjects: [
        ['Cloud and Application Security', 3, 'Cloud models;Identity;Container security;API security;DevSecOps', 'Shared responsibility divides cloud security;Identity is the new perimeter;Automation scales security', 'Least privilege limits cloud risk;API authentication protects services', 'Written exam (50%) + Project (50%)'],
        ['Cyber Security Capstone Project', 4, 'Problem framing;Threat model;Implementation;Testing;Reporting', 'Real projects solve security problems;Testing proves defenses;Reporting communicates risk', 'Security projects balance usability and protection;Threat models list assets and threats', 'Project (70%) + Presentation (30%)'],
        ['Master Thesis in Cyber Security', 6, 'Topic selection;Literature review;Method;Experiments;Defense', 'A thesis answers one clear question;Experiments must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
