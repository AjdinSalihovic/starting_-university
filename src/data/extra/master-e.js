export default [
  {
    id: 'master-hospitality-tourism', name: 'Master of Hospitality & Tourism', icon: '🏨', university: 'UNSA • University of Sarajevo',
    color: '#d4a24c', group: 'master', ects: 120,
    description: 'Faculty of Tourism and Business — 2-year master programme (120 ECTS) in tourism management, sustainable tourism and destination development.',
    prefix: 'mhosp',
    books: [
      ['Tourism Management: An Introduction', 'Clare Inkson and Lynn Minnaert', 2022],
      ['Sustainable Tourism', 'Weaver and Lawton', 2020],
      ['Strategic Management for Hospitality and Tourism', 'Okumus, Altinay and Chathoth', 2019],
      ['Destination Marketing', 'Steven Pike', 2021]
    ],
    websites: [
      ['UN World Tourism Organization', 'https://www.unwto.org/', 'Global tourism statistics and trends'],
      ['World Travel and Tourism Council', 'https://wttc.org/', 'Economic impact reports'],
      ['Sustainable Hospitality Alliance', 'https://sustainablehospitalityalliance.org/', 'Sustainability standards for hotels']
    ],
    plan: [
      { title: 'Advanced Tourism Management', description: 'Strategic management, marketing and research in tourism.', subjects: [
        ['Strategic Management in Tourism', 4, 'Strategy;Competitiveness;Business models;Change;Innovation', 'Strategy aligns resources and environment;Competitiveness requires advantage;Innovation renews business models', 'Porter five forces explain industry profitability;SWOT links internal and external factors', 'Written exam (50%) + Case analysis (50%)'],
        ['Tourism Marketing and Branding', 4, 'Branding;Digital marketing;Segmentation;Experience design;Reputation', 'Brands shape destination choice;Digital channels reach travelers;Experience design builds loyalty', 'Destination brands need consistent messages;Reviews influence trust', 'Written exam (50%) + Marketing plan (50%)'],
        ['Research Methods in Tourism', 3, 'Research design;Surveys;Qualitative methods;Statistics;Ethics', 'Research informs tourism strategy;Surveys measure demand;Qualitative methods explore experiences', 'Sampling affects representativeness;Validity checks measurement accuracy']
      ]},
      { title: 'Sustainability and Policy', description: 'Sustainable tourism, policy and destination development.', subjects: [
        ['Sustainable Tourism and Climate', 4, 'Sustainability pillars;Carrying capacity;Climate impact;Certification;Community', 'Sustainability balances economic and social and environmental goals;Tourism contributes emissions;Certification verifies standards', 'Carrying capacity limits visitor pressure;Community involvement spreads benefits', 'Written exam (50%) + Sustainability project (50%)'],
        ['Tourism Policy and Planning', 4, 'Policy instruments;Planning;Stakeholders;Regional development;Regulation', 'Policy guides tourism growth;Planning coordinates stakeholders;Regulation protects resources', 'Zoning limits development;Public private partnerships share responsibility'],
        ['Events and MICE Management', 3, 'Business events;Conferences;Exhibitions;Planning;Impact', 'Events generate income and image;Planning controls logistics;Impact can be positive or negative', 'The meetings industry includes meetings incentives conferences exhibitions;Venue capacity guides event choice', 'Project (60%) + Exam (40%)']
      ]},
      { title: 'Specialization & Thesis', description: 'Digital transformation, internship and the master thesis.', subjects: [
        ['Digital Transformation in Hospitality', 3, 'Smart tourism;Data analytics;Online distribution;Automation;Personalization', 'Technology changes guest experience;Data supports personalization;Automation improves efficiency', 'Yield management sets prices by demand;Online travel agencies cost commissions', 'Written exam (50%) + Case project (50%)'],
        ['Professional Practice and Internship', 4, 'Management practice;Service leadership;Operations;Documentation;Reflection', 'Practice develops management skills;Leadership shapes service;Reflection turns experience into learning', 'Standard operating procedures guide service;Guest feedback drives improvement', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Master Thesis in Hospitality and Tourism', 6, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'master-agriculture-food', name: 'Master of Agriculture & Food', icon: '🌾', university: 'University of Sarajevo • University of Banja Luka',
    color: '#7aa84a', group: 'master', ects: 120,
    description: 'Faculty of Agriculture and Food Sciences — 2-year master programme (120 ECTS) in sustainable production, food quality and agribusiness.',
    prefix: 'magri',
    books: [
      ['Food Chemistry', 'Belitz, Grosch and Schieberle', 2019],
      ['Principles of Animal Nutrition', 'Guoyao Wu', 2020],
      ['Plant Pathology', 'Agrios', 2020],
      ['Agribusiness Management', 'Freddie Barnard et al.', 2019]
    ],
    websites: [
      ['FAO', 'https://www.fao.org/', 'Food and agriculture data and guidance'],
      ['EFSA', 'https://www.efsa.europa.eu/', 'Food safety risk assessment'],
      ['CGIAR', 'https://www.cgiar.org/', 'Agricultural research for development']
    ],
    plan: [
      { title: 'Advanced Agricultural Science', description: 'Crop science, animal nutrition and food analysis.', subjects: [
        ['Advanced Crop Science and Breeding', 4, 'Genetics;Breeding methods;Stress tolerance;Seed production;Biotechnology', 'Breeding improves traits over generations;Stress tolerance protects yield;Biotech speeds selection', 'Selection response depends on heritability;Hybrid vigor increases yield', 'Written exam (50%) + Research project (50%)'],
        ['Animal Nutrition and Production', 4, 'Nutrients;Ration formulation;Feed efficiency;Animal health;Welfare', 'Balanced rations support production;Feed efficiency reduces cost;Welfare affects productivity', 'Metabolizable energy measures usable energy;Protein quality depends on amino acids', 'Written exam (50%) + Lab practical (50%)'],
        ['Food Chemistry and Analysis', 4, 'Nutrients;Food additives;Analysis methods;Quality;Adulteration', 'Chemistry explains food properties;Analysis verifies quality;Adulteration harms consumers', 'HPLC and GC separate food compounds;Moisture content affects shelf life', 'Written exam (50%) + Lab report (50%)']
      ]},
      { title: 'Sustainability and Business', description: 'Sustainable farming, food safety and agribusiness.', subjects: [
        ['Sustainable Agricultural Systems', 4, 'Agroecology;Organic farming;Carbon;Water;Soil health', 'Sustainable systems protect resources;Soil health supports yield;Carbon farming stores carbon', 'Crop rotation breaks pest cycles;Conservation tillage reduces erosion', 'Written exam (50%) + Project (50%)'],
        ['Food Safety Management', 4, 'HACCP;Microbiology;Traceability;Standards;Audits', 'Safety systems prevent hazards;Traceability enables recalls;Audits verify compliance', 'Critical control points prevent hazards;Listeria is a key food pathogen', 'Written exam (50%) + Audit plan (50%)'],
        ['Agribusiness and Rural Development', 3, 'Value chains;Markets;Cooperatives;Rural policy;Finance', 'Value chains connect farms to consumers;Cooperatives strengthen bargaining;Policy shapes rural areas', 'Value chain analysis maps actors;Gross margin guides farm choices']
      ]},
      { title: 'Specialization & Thesis', description: 'Research practice, project and the master thesis.', subjects: [
        ['Precision Agriculture and Digital Tools', 3, 'Sensors;Remote sensing;Variable rate;Data;Decision support', 'Precision farming matches inputs to needs;Sensors measure field conditions;Data supports decisions', 'NDVI measures vegetation greenness;Variable rate reduces input waste', 'Project (60%) + Exam (40%)'],
        ['Research Project and Internship', 4, 'Research design;Field or lab work;Analysis;Reporting;Presentation', 'Research answers practical questions;Field work tests ideas;Reporting shares findings', 'Field trials need controls;Lab reports state methods and results', 'Project report (60%) + Supervisor evaluation (40%)'],
        ['Master Thesis in Agriculture and Food', 6, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
