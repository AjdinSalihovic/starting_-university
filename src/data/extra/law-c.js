export default [
  {
    id: 'media-communication', name: 'Media & Communication', icon: '📡', university: 'UNSA • IBU • IUS',
    color: '#e07a9a', group: 'law-social', ects: 240,
    description: 'Faculty of Political Sciences — 4-year programme (240 ECTS) in journalism, public relations, media production and communication studies.',
    prefix: 'media',
    books: [
      ['McQuail’s Mass Communication Theory', 'Denis McQuail', 2010],
      ['Media and Culture', 'Campbell, Martin and Fabos', 2022],
      ['Public Relations: Strategies and Tactics', 'Wilcox and Cameron', 2020],
      ['Journalism: Principles and Practice', 'Tony Harcup', 2015]
    ],
    websites: [
      ['Reuters Institute', 'https://reutersinstitute.politics.ox.ac.uk/', 'Research on journalism and news media'],
      ['Poynter', 'https://www.poynter.org/', 'Journalism training and media ethics'],
      ['Pew Research Journalism', 'https://www.pewresearch.org/topic/news-habits-media/', 'Data on news audiences and media']
    ],
    plan: [
      { title: 'Communication Foundations', description: 'Theories of communication, media history and writing basics.', subjects: [
        ['Introduction to Communication Studies', 3, 'Communication models;Mass media;Media effects;Audience;Public sphere', 'Communication shapes shared meaning;Media influence depends on audience;Models simplify complex processes', 'Shannon and Weaver described linear communication;Uses and gratifications studies why people use media'],
        ['Media History', 3, 'Print;Radio;Television;Digital media;Media ownership', 'Media changed with technology;Ownership shapes content;Each new medium changed society', 'Gutenberg press spread print around 1450;Radio became a mass medium in the 1920s'],
        ['News Writing and Reporting', 3, 'News values;Interviewing;Story structure;Accuracy;Ethics', 'Clear writing serves the reader;Accuracy comes before speed;Interviews gather evidence', 'The inverted pyramid puts key facts first;Verification separates news from rumor', 'Portfolio (60%) + Exam (40%)']
      ]},
      { title: 'Core Media Skills', description: 'Communication theory, editing and audience research in practice.', subjects: [
        ['Communication Theory', 4, 'Semiotics;Framing;Agenda setting;Cultivation theory;Audience reception', 'Media frame how issues are understood;Agenda setting shapes what people think about;Audiences interpret messages actively', 'Framing selects and highlights aspects of issues;Cultivation theory links TV viewing to world views', 'Written exam (60%) + Essay (40%)'],
        ['Media Production and Editing', 4, 'Video production;Audio editing;Photojournalism;Social media;Storytelling', 'Production choices shape meaning;Editing controls rhythm and clarity;Visuals support stories', 'Rule of thirds frames shots well;Continuity editing keeps scenes coherent', 'Portfolio (70%) + Practical exam (30%)'],
        ['Audience and Media Research', 3, 'Surveys;Content analysis;Audience measurement;Focus groups;Statistics', 'Data shows who consumes media and how;Content analysis counts messages;Reliable methods give trustworthy results', 'Rating points estimate audience size;Sample size affects precision']
      ]},
      { title: 'Professional Communication', description: 'Public relations, media law and digital platforms.', subjects: [
        ['Public Relations', 4, 'Stakeholders;Campaign planning;Media relations;Crisis communication;Reputation', 'PR builds trust with stakeholders;Good campaigns start with objectives;Crisis response protects reputation', 'The RACE model plans PR work;Press releases follow a clear structure', 'Written exam (50%) + PR campaign (50%)'],
        ['Media Law and Ethics', 4, 'Freedom of expression;Defamation;Privacy;Copyright;Libel', 'Law balances expression and rights;Accuracy reduces legal risk;Ethics guide decisions beyond law', 'Defamation requires a false statement that harms reputation;Public figures face higher burdens in some systems', 'Written exam (70%) + Case analysis (30%)'],
        ['Digital Media and Platforms', 3, 'Social platforms;Algorithms;Misinformation;Data privacy;Engagement', 'Platforms shape visibility;Algorithms influence exposure;Misinformation spreads fast', 'Echo chambers reinforce existing views;Fact checking reduces false beliefs']
      ]},
      { title: 'Specialization & Thesis', description: 'Campaign practice, research project and the final thesis.', subjects: [
        ['Political Communication', 3, 'Spin;Campaigns;Public opinion;Media relations in politics;Propaganda', 'Media relations shape politics;Framing influences voting;Public opinion is measured and contested', 'Sound bites compress political messages;Spin interprets events in one favor'],
        ['Media Project', 4, 'Planning;Production;Editing;Distribution;Evaluation', 'Projects turn ideas into published work;Planning prevents rework;Evaluation shows impact', 'A production timeline lists tasks and deadlines;Distribution plans choose channels', 'Project (70%) + Defense (30%)'],
        ['Bachelor Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'criminology-security', name: 'Criminology & Security Studies', icon: '🕵️', university: 'UNSA • University of Sarajevo',
    color: '#7a6ea8', group: 'law-social', ects: 240,
    description: 'Faculty of Criminology and Security Studies — 4-year programme (240 ECTS) in criminology, criminal justice, security management and policing.',
    prefix: 'crim',
    books: [
      ['Criminology Today', 'Frank Schmalleger', 2021],
      ['Criminal Justice: A Very Short Introduction', 'Julian Roberts', 2015],
      ['Security Studies: An Introduction', 'Paul D. Williams', 2018],
      ['Introduction to Policing', 'Rowe, Ralph and Malik', 2020]
    ],
    websites: [
      ['UNODC', 'https://www.unodc.org/', 'UN data on crime and drugs'],
      ['Europol', 'https://www.europol.europa.eu/', 'European law enforcement reports'],
      ['INTERPOL', 'https://www.interpol.int/', 'International police resources']
    ],
    plan: [
      { title: 'Foundations', description: 'Law, crime and the basics of security studies.', subjects: [
        ['Introduction to Criminology', 3, 'Crime definitions;Criminological theories;Crime statistics;Victims;Deviance', 'Crime is socially defined;Theories explain offending;Statistics shape policy', 'Durkheim saw crime as normal in society;Cesare Lombroso linked crime to biology'],
        ['Criminal Law', 3, 'Elements of crime;Mens rea;Defenses;Punishments;Procedure', 'Crime needs act and intent;Defenses excuse responsibility;Procedure protects rights', 'Presumption of innocence protects the accused;Actus reus means the guilty act'],
        ['Security Studies', 3, 'Security concepts;Threats;Risk assessment;State security;Human security', 'Security studies how threats are managed;Risk combines threat and vulnerability;Security includes human rights', 'The Copenhagen School widened security beyond military;Human security focuses on people']
      ]},
      { title: 'Crime and Justice', description: 'Forensic science, policing and the criminal justice system.', subjects: [
        ['Policing and Law Enforcement', 4, 'Police powers;Community policing;Investigation;Ethics;Accountability', 'Policing needs public trust;Investigations gather evidence;Accountability prevents abuse', 'Community policing builds cooperation;Chain of custody protects evidence', 'Written exam (60%) + Case study (40%)'],
        ['Forensic Science', 4, 'Fingerprints;DNA;Ballistics;Trace evidence;Document analysis', 'Forensics links evidence to events;Methods must be validated;Evidence needs careful handling', 'DNA fingerprinting has high discrimination power;Locards principle says contact leaves traces', 'Written exam (50%) + Lab practical (50%)'],
        ['Criminal Justice Systems', 3, 'Courts;Prosecution;Sentencing;Prisons;Restorative justice', 'Justice balances rights and safety;Sentences need proportionality;Restorative justice involves all parties', 'Prosecutors decide whether to charge;Recidivism measures reoffending']
      ]},
      { title: 'Advanced Security', description: 'Terrorism, cybercrime, security management and intelligence.', subjects: [
        ['Terrorism and Political Violence', 4, 'Definitions;Radicalization;Terrorist groups;Counterterrorism;Prevention', 'Terrorism uses violence for political aims;Radicalization has many pathways;Prevention needs multidisciplinary work', 'Lone actor attacks differ from group attacks;Deradicalization aims to change beliefs', 'Written exam (60%) + Case analysis (40%)'],
        ['Cybercrime and Digital Forensics', 4, 'Cyber offenses;Digital evidence;Investigation;Malware;Online fraud', 'Digital evidence is fragile;Cybercrime crosses borders;Malware steals data or control', 'Hash values verify file integrity;Phishing tricks users into sharing data', 'Written exam (50%) + Digital investigation task (50%)'],
        ['Security Management', 3, 'Physical security;Personnel security;Risk analysis;Emergency planning;CCTV', 'Security layers reduce risk;CCTV deters and records;Planning prepares responses', 'Defense in depth uses multiple controls;Access control limits entry']
      ]},
      { title: 'Specialization & Thesis', description: 'Intelligence, victimology, research and the final thesis.', subjects: [
        ['Intelligence and National Security', 3, 'Intelligence cycle;Collection;Analysis;Oversight;Counterintelligence', 'Intelligence shapes decisions;Analysis turns information into meaning;Oversight protects democracy', 'The intelligence cycle runs from planning to feedback;Sources need protection'],
        ['Victimology', 3, 'Victim types;Victim rights;Restorative justice;Victim support;Fear of crime', 'Victims need support and rights;Crime causes harm beyond property loss;Fear of crime affects communities', 'Victim blaming harms recovery;Victim support includes emotional and legal help'],
        ['Criminology Thesis', 4, 'Topic selection;Literature review;Method;Data analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Ethics protect participants', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
