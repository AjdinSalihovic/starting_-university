export default [
  {
    id: 'phd-sport-science', name: 'PhD in Sport Science', icon: '🏅', university: 'University of Sarajevo • University of Tuzla',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Faculty of Sport and Physical Education — 3-year doctoral programme (180 ECTS) in exercise science, training and sport management.',
    prefix: 'phdsport',
    books: [
      ['Exercise Physiology', 'McArdle, Katch and Katch', 2018],
      ['Research Methods in Physical Activity', 'Thomas, Silverman and Nelson', 2020],
      ['Biomechanics of Sport and Exercise', 'Peter McGinnis', 2019],
      ['Sport Psychology', 'Various authors', 2019]
    ],
    websites: [
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database'],
      ['American College of Sports Medicine', 'https://www.acsm.org/', 'Exercise science guidelines'],
      ['European College of Sport Science', 'https://www.sport-science.org/', 'Sport science research community']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, statistics and scientific writing in sport science.', subjects: [
        ['Research Methods in Sport Science', 5, 'Study design;Field testing;Lab testing;Validity;Ethics', 'Good design makes findings reliable;Field tests measure performance;Lab tests measure physiology', 'Reliability is consistency of measurement;Validity is accuracy of measurement', 'Written exam (60%) + Proposal (40%)'],
        ['Advanced Sport Statistics', 5, 'Statistics;Repeated measures;Regression;Sampling;Software', 'Statistics quantify training effects;Repeated measures track change;Sampling affects validity', 'Effect size measures practical importance;Confidence intervals show precision'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in physiology, training and sport performance.', subjects: [
        ['Advanced Exercise Physiology', 5, 'Energy systems;Cardiovascular response;Muscle;Fatigue;Recovery', 'Exercise demands energy and oxygen;Training adapts the body;Recovery restores capacity', 'VO2 max measures aerobic capacity;Lactate threshold marks heavy intensity', 'Written exam (50%) + Lab work (50%)'],
        ['Training Theory and Performance', 5, 'Periodization;Load;Monitoring;Tapering;Testing', 'Training load shapes adaptation;Monitoring guides load;Tapering peaks performance', 'Periodization plans training phases;Acute chronic workload ratio tracks load spikes'],
        ['Biomechanics and Injury Prevention', 4, 'Kinematics;Kinetics;Movement analysis;Injury mechanisms;Prevention', 'Biomechanics explains movement;Injury mechanisms guide prevention;Video analysis measures technique', 'Ground reaction force acts during landing;Eccentric exercise helps tendon recovery', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Sport Science', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  },
  {
    id: 'phd-sociology', name: 'PhD in Sociology', icon: '👥', university: 'University of Sarajevo • University of Tuzla',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Faculty of Philosophy — 3-year doctoral programme (180 ECTS) in sociological theory, social research and public sociology.',
    prefix: 'phdsocio',
    books: [
      ['Sociology', 'Anthony Giddens and Philip Sutton', 2021],
      ['The Sociological Imagination', 'C. Wright Mills', 2019],
      ['Social Research Methods', 'Alan Bryman', 2021],
      ['Modern Sociological Theory', 'George Ritzer', 2020]
    ],
    websites: [
      ['American Sociological Association', 'https://www.asanet.org/', 'Sociology research and resources'],
      ['Eurostat', 'https://ec.europa.eu/eurostat', 'European social statistics'],
      ['Our World in Data', 'https://ourworldindata.org/', 'Social and economic data']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Sociological theory, research methods and scientific writing.', subjects: [
        ['Advanced Sociological Theory', 5, 'Classical theory;Functionalism;Conflict theory;Interpretive sociology;Contemporary theory', 'Theory explains social patterns;Different theories emphasize different forces;Concepts guide research', 'Durkheim studied social facts;Weber analyzed rationalization', 'Written exam (60%) + Essay (40%)'],
        ['Advanced Research Methods in Sociology', 5, 'Quantitative methods;Qualitative methods;Mixed methods;Sampling;Ethics', 'Methods produce evidence about society;Surveys measure populations;Interviews explore meaning', 'Representative samples allow generalization;Informed consent protects participants', 'Written exam (50%) + Research design (50%)'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in social structure, change and inequality.', subjects: [
        ['Social Stratification and Inequality', 5, 'Class;Mobility;Poverty;Gender;Ethnicity', 'Stratification shapes life chances;Mobility measures movement between positions;Inequality affects outcomes', 'Social class correlates with education and health;Intersectionality examines overlapping identities', 'Written exam (50%) + Seminar (50%)'],
        ['Sociology of Organizations and Work', 5, 'Organizations;Work;Labor markets;Bureaucracy;Change', 'Organizations coordinate work;Labor markets match supply and demand;Bureaucracy standardizes processes', 'Weber described ideal bureaucracy;Networks complement hierarchies', 'Written exam (50%) + Seminar (50%)'],
        ['Social Change, Globalization and Policy', 4, 'Modernization;Globalization;Social movements;Policy;Demography', 'Social change reshapes institutions;Globalization links societies;Movements drive reform', 'Demographic transition shifts birth and death rates;Social movements mobilize collective action', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Sociology', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  }
];
