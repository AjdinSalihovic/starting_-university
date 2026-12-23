export default [
  {
    id: 'social-work', name: 'Social Work', icon: '🤝', university: 'University of Sarajevo • University of Tuzla',
    color: '#c98a5a', group: 'law-social', ects: 240,
    description: 'Faculty of Political Sciences — 4-year programme (240 ECTS) in social work, social policy, counselling and community practice.',
    prefix: 'socwork',
    books: [
      ['Social Work: An Introduction', 'Joyce Lishman', 2020],
      ['The Social Work Dictionary', 'Robert L. Barker', 2013],
      ['Direct Social Work Practice', 'Hepworth, Rooney and Rooney', 2017],
      ['Social Policy', 'Hartley Dean', 2019]
    ],
    websites: [
      ['International Federation of Social Workers', 'https://www.ifsw.org/', 'Global social work standards and ethics'],
      ['SOS Children’s Villages', 'https://www.sos-childrensvillages.org/', 'Child welfare resources'],
      ['World Health Organization', 'https://www.who.int/', 'Health and social care guidance']
    ],
    plan: [
      { title: 'Foundations', description: 'Society, psychology and the values of social work.', subjects: [
        ['Introduction to Social Work', 3, 'Social work values;Methods;Fields of practice;Ethics;History', 'Social work promotes well-being;Values guide practice;Fields range from child care to health', 'Social work core values include dignity and social justice;Casework is a core method'],
        ['Sociology', 3, 'Social structure;Culture;Family;Stratification;Social change', 'Society shapes individual lives;Social structures persist over time;Inequality affects opportunities', 'Socialization teaches norms and values;Social mobility measures movement between classes'],
        ['Psychology for Social Workers', 3, 'Development;Personality;Stress;Mental health;Behaviour', 'Psychology explains behaviour;Stress affects coping;Understanding development helps assessment', 'Maslow ordered human needs;Attachment shapes relationships in early life']
      ]},
      { title: 'Social Work Practice', description: 'Casework, social policy and working with individuals and families.', subjects: [
        ['Social Work Methods and Casework', 4, 'Assessment;Planning;Intervention;Evaluation;Documentation', 'Assessment guides intervention;Planning involves the client;Evaluation shows results', 'The helping process moves from intake to termination;Strengths perspective focuses on assets', 'Written exam (50%) + Case documentation (50%)'],
        ['Social Policy', 3, 'Welfare states;Poverty;Social security;Housing;Health policy', 'Policy shapes peoples lives;Welfare reduces poverty;Policy needs evidence', 'Social insurance pools risk;Poverty is measured relatively and absolutely'],
        ['Family and Child Social Work', 4, 'Family assessment;Child protection;Parenting support;Domestic violence;Foster care', 'Children need safety and stability;Protection decisions must be careful;Family support prevents removal', 'Best interests of the child guide decisions;Early intervention reduces harm', 'Written exam (50%) + Assessment task (50%)']
      ]},
      { title: 'Advanced Practice', description: 'Counselling, community work and working with vulnerable groups.', subjects: [
        ['Counselling and Communication', 4, 'Listening;Empathy;Motivational interviewing;Confidentiality;Boundaries', 'Listening builds trust;Empathy supports change;Boundaries protect both parties', 'Reflective listening restates feelings;Motivational interviewing explores ambivalence', 'Practical exam (60%) + Reflection (40%)'],
        ['Community Social Work', 4, 'Community assessment;Participation;Networking;Local resources;Advocacy', 'Communities have strengths;Participation builds ownership;Advocacy gives voice to groups', 'Community mapping identifies assets;Networking shares resources'],
        ['Social Work with Vulnerable Groups', 3, 'Older adults;Disability;Migration;Addiction;Homelessness', 'Vulnerable groups face barriers;Rights based practice empowers clients;Support needs individual plans', 'Disability is understood as social and medical;Addiction is a chronic condition']
      ]},
      { title: 'Research and Placement', description: 'Research methods, practical placement and the final thesis.', subjects: [
        ['Research Methods in Social Work', 3, 'Research designs;Interviews;Surveys;Evaluation research;Ethics', 'Research informs practice;Qualitative methods explore meaning;Ethics protect participants', 'Informed consent is a research basic;Triangulation increases confidence in findings'],
        ['Field Placement', 4, 'Placement;Supervision;Client work;Documentation;Reflection', 'Practice builds professional skills;Supervision supports learning;Reflection improves practice', 'Learning contracts set placement goals;Case notes record key facts', 'Supervisor evaluation (70%) + Portfolio (30%)'],
        ['Social Work Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Ethics protect participants', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'public-administration', name: 'Public Administration', icon: '🏛️', university: 'UNSA • University of Sarajevo',
    color: '#6a8ab8', group: 'law-social', ects: 240,
    description: 'Faculty of Administration — 4-year programme (240 ECTS) in public administration, public policy, local government and administrative law.',
    prefix: 'pubadmin',
    books: [
      ['Public Administration: Concepts and Cases', 'Richard Stillman', 2019],
      ['Public Management and Administration', 'Owen Hughes', 2018],
      ['Understanding Public Policy', 'Thomas Dye', 2020],
      ['Administrative Law', 'Various authors', 2020]
    ],
    websites: [
      ['OECD Public Governance', 'https://www.oecd.org/governance/', 'Public administration research and standards'],
      ['World Bank Governance', 'https://www.worldbank.org/en/topic/governance', 'Governance data and reports'],
      ['Civil Service Bureau of BiH institutions', 'https://www.paragraf.ba/', 'Local public administration information']
    ],
    plan: [
      { title: 'Foundations', description: 'Politics, law and the basics of public administration.', subjects: [
        ['Introduction to Public Administration', 3, 'Public organizations;Bureaucracy;Administrative functions;Public interest;Reform', 'Public administration delivers public services;Organizations shape outcomes;Reform aims to improve service', 'Weber described ideal bureaucracy;New Public Management borrows business methods'],
        ['Constitutional and Administrative Law', 3, 'Constitutional principles;Administrative acts;Judicial review;Rights;Procedure', 'Law limits public power;Administrative acts need legality;Courts review decisions', 'Proportionality tests limits on rights;Due process protects citizens'],
        ['Political Science', 3, 'Political systems;Power;Democracy;Elections;Political parties', 'Politics allocates values in society;Institutions shape behaviour;Democracy needs participation', 'Separation of powers divides authority;Electoral systems change representation']
      ]},
      { title: 'Core Administration', description: 'Management, policy and finance in public organisations.', subjects: [
        ['Public Management', 4, 'Planning;Organization;Human resources;Performance;Accountability', 'Public managers serve citizens;Performance measures results;Accountability ensures responsibility', 'Performance indicators must be valid;Transparency supports trust', 'Written exam (60%) + Case study (40%)'],
        ['Public Policy Analysis', 4, 'Policy cycle;Agenda setting;Formulation;Implementation;Evaluation', 'Policy solves public problems;Implementation determines success;Evaluation shows what works', 'The policy cycle runs from agenda to evaluation;Stakeholders influence policy', 'Written exam (50%) + Policy memo (50%)'],
        ['Public Finance', 3, 'Budgets;Taxation;Public expenditure;Fiscal policy;Audit', 'Budgets allocate public money;Taxes fund services;Audits protect public funds', 'A balanced budget matches revenue and spending;Progressive taxes take a higher share from higher incomes']
      ]},
      { title: 'Advanced Administration', description: 'Human resources, local government and digital public services.', subjects: [
        ['Human Resource Management in Public Sector', 4, 'Civil service;Recruitment;Performance appraisal;Training;Ethics', 'Civil servants need competence and integrity;Fair recruitment builds trust;Appraisal guides development', 'Merit systems hire on ability;Codes of ethics guide conduct', 'Written exam (50%) + HR case (50%)'],
        ['Local Government', 4, 'Decentralization;Municipalities;Local finance;Local services;Citizen participation', 'Local government brings decisions closer to people;Decentralization transfers power;Participation improves decisions', 'Subsidiarity assigns tasks to lowest effective level;Local budgets fund local services'],
        ['Digital Government', 3, 'E-government;Digital services;Data protection;Open data;Cybersecurity', 'Digital services improve access;Data protection protects citizens;Open data supports transparency', 'Single sign-on simplifies access;Open data can be reused by anyone']
      ]},
      { title: 'Specialization & Thesis', description: 'Integrity, EU integration and the final thesis.', subjects: [
        ['Public Procurement and Integrity', 3, 'Procurement principles;Transparency;Competition;Corruption;Audit', 'Transparent procurement protects public money;Competition improves value;Integrity prevents corruption', 'Open tenders widen competition;Conflicts of interest must be disclosed'],
        ['EU Integration and Governance', 3, 'EU institutions;Accession process;Regional policy;Governance standards;Reforms', 'EU integration changes national law;Accession needs reforms;Regional policy reduces gaps', 'The Copenhagen criteria define membership conditions;Acquis communautaire is the body of EU law'],
        ['Public Administration Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Data needs careful interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
