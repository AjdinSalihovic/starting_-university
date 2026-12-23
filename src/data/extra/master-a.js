export default [
  {
    id: 'master-pharmacy', name: 'Master of Pharmacy', icon: '💊', university: 'University of Sarajevo • University of Tuzla',
    color: '#d06080', group: 'master', ects: 120,
    description: 'Faculty of Pharmacy — 2-year master programme (120 ECTS) in advanced pharmaceutics, clinical pharmacy and pharmaceutical care.',
    prefix: 'mpharm',
    books: [
      ['Remington: The Science and Practice of Pharmacy', 'Adeboye Adejare', 2020],
      ['Clinical Pharmacy and Therapeutics', 'Whittlesea and Hodson', 2018],
      ['Pharmaceutics: Drug Delivery and Targeting', 'Florence and Siepmann', 2017],
      ['Goodman and Gilman’s The Pharmacological Basis of Therapeutics', 'Brunton et al.', 2018]
    ],
    websites: [
      ['European Medicines Agency', 'https://www.ema.europa.eu/', 'Drug approvals and safety data'],
      ['US FDA Drugs', 'https://www.fda.gov/drugs', 'Drug information and approvals'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database']
    ],
    plan: [
      { title: 'Advanced Pharmaceutical Sciences', description: 'Drug development, analysis and quality assurance at advanced level.', subjects: [
        ['Advanced Drug Delivery Systems', 4, 'Nanocarriers;Controlled release;Targeting;Liposomes;Polymers', 'Delivery systems control where and when drugs act;Targeting improves efficacy;Controlled release improves adherence', 'Liposomes carry drugs inside lipid layers;Sustained release reduces dosing frequency', 'Written exam (50%) + Seminar (50%)'],
        ['Pharmaceutical Analysis and Quality Control', 4, 'Chromatography;Spectroscopy;Validation;Pharmacopoeia;Stability', 'Analysis verifies drug quality;Validation proves methods;Stability predicts shelf life', 'HPLC separates compounds by interactions;ICH guidelines govern method validation'],
        ['Biopharmaceutics and Pharmacokinetics', 4, 'Absorption;Distribution;Metabolism;Excretion;Bioavailability', 'Kinetics describe drug fate in the body;Bioavailability measures absorbed dose;Metabolism changes drug activity', 'Half life predicts time to steady state;First pass metabolism reduces bioavailability']
      ]},
      { title: 'Clinical Pharmacy and Research', description: 'Patient centred care, research methods and thesis work.', subjects: [
        ['Clinical Pharmacy and Pharmaceutical Care', 4, 'Medication review;Patient counselling;Adverse reactions;Interactions;Clinical cases', 'Pharmacists optimize medicines for patients;Medication review prevents harm;Interactions can change effects', 'Adverse drug reactions are a major safety concern;Therapeutic drug monitoring guides dosing', 'Written exam (50%) + Case presentation (50%)'],
        ['Pharmaceutical Care in Special Populations', 4, 'Paediatrics;Geriatrics;Pregnancy;Renal disease;Dosing adjustments', 'Dose depends on age and organ function;Pregnancy changes drug risk;Renal impairment reduces clearance', 'Creatinine clearance guides renal dosing;Children need weight based doses'],
        ['Research Methods and Biostatistics', 3, 'Study design;Statistical tests;Meta analysis;Ethics;Writing', 'Good design makes results reliable;Statistics quantifies uncertainty;Ethics protects participants', 'Randomization reduces bias;Confidence intervals show precision']
      ]},
      { title: 'Specialization & Thesis', description: 'Professional practice, electives and the master thesis.', subjects: [
        ['Pharmacoeconomics and Health Outcomes', 3, 'Cost analysis;Cost effectiveness;Outcomes;Health technology assessment;Access', 'Resources are limited so choices need evidence;Cost effectiveness compares options;Outcomes measure value', 'Cost effectiveness ratio compares cost per outcome;QALY measures health gain'],
        ['Pharmacy Internship', 4, 'Hospital pharmacy;Community pharmacy;Prescriptions;Dispensing;Counselling', 'Practice converts theory into care;Dispensing needs accuracy;Counselling improves adherence', 'Prescription checks verify dose and interactions;Supervised practice builds confidence', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Master Thesis in Pharmacy', 6, 'Topic selection;Literature review;Lab or clinical work;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'master-dentistry', name: 'Master of Dental Medicine', icon: '🦷', university: 'University of Sarajevo',
    color: '#4c9ab8', group: 'master', ects: 120,
    description: 'Faculty of Dentistry — 2-year master programme (120 ECTS) in advanced clinical dentistry, prosthodontics and oral surgery.',
    prefix: 'mdent',
    books: [
      ['Cohen’s Pathways of the Pulp', 'Hargreaves and Cohen', 2020],
      ['Contemporary Fixed Prosthodontics', 'Rosenstiel, Land and Fujimoto', 2016],
      ['Oral and Maxillofacial Surgery', 'Fonseca et al.', 2017],
      ['Clinical Periodontology', 'Newman et al.', 2019]
    ],
    websites: [
      ['American Dental Association', 'https://www.ada.org/', 'Dental practice and research resources'],
      ['International Association for Dental Research', 'https://www.iadr.org/', 'Dental research news and journals'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database']
    ],
    plan: [
      { title: 'Advanced Clinical Dentistry', description: 'Prosthodontics, endodontics and periodontics at specialist level.', subjects: [
        ['Advanced Fixed and Removable Prosthodontics', 4, 'Crowns;Bridges;Dentures;Implants;Occlusion', 'Prosthetics restore function and appearance;Occlusion guides design;Fit determines success', 'Impression accuracy affects marginal fit;Implant osseointegration anchors the fixture', 'Written exam (50%) + Clinical simulation (50%)'],
        ['Advanced Endodontics', 4, 'Root canal anatomy;Instrumentation;Obturation;Retreatment;Diagnosis', 'Cleaning shapes the canal;Obturation seals the space;Diagnosis guides treatment', 'Working length determines canal depth;Retreatment removes failed material'],
        ['Periodontology and Oral Medicine', 4, 'Periodontal disease;Regeneration;Oral lesions;Medically compromised patients;Prevention', 'Biofilm causes periodontal disease;Systemic health affects the mouth;Early treatment saves teeth', 'Periodontal probing measures pocket depth;Peri implantitis destroys implant support']
      ]},
      { title: 'Surgery, Orthodontics and Research', description: 'Oral surgery, orthodontics and clinical research methods.', subjects: [
        ['Oral and Maxillofacial Surgery', 4, 'Extractions;Impacted teeth;Cysts;Trauma;Complications', 'Surgery needs careful planning;Anesthesia controls pain;Complications follow poor assessment', 'Third molars are the most often impacted teeth;Inferior alveolar nerve risk guides planning', 'Written exam (50%) + Clinical case (50%)'],
        ['Orthodontics and Paediatric Dentistry', 4, 'Growth;Malocclusion;Appliances;Interception;Preventive care', 'Growth influences treatment timing;Early treatment guides development;Prevention protects teeth', 'Skeletal and dental malocclusions differ;Removable appliances correct simple problems'],
        ['Research Methods and Evidence Based Dentistry', 3, 'Study design;Systematic reviews;Statistics;Ethics;Critical appraisal', 'Evidence guides clinical choices;Appraisal checks study quality;Statistics measures evidence strength', 'Randomized trials give strong evidence;Cochrane reviews summarize trials']
      ]},
      { title: 'Clinical Practice & Thesis', description: 'Clinical internship, advanced cases and the master thesis.', subjects: [
        ['Clinical Practice in Dentistry', 5, 'Patient treatment;Emergency care;Infection control;Documentation;Team work', 'Practice builds safe clinical skills;Infection control protects everyone;Records support care and legal safety', 'Sterilization prevents cross infection;Treatment plans need patient consent', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Dental Emergencies and Traumatology', 3, 'Dental trauma;Avulsion;Pain management;Bleeding;Anaphylaxis', 'Fast action saves teeth;Pain relief comes first;Emergency plans prevent harm', 'An avulsed tooth should be replanted quickly;Epinephrine treats anaphylaxis', 'Written exam (60%) + Case analysis (40%)'],
        ['Master Thesis in Dental Medicine', 6, 'Topic selection;Literature review;Clinical or lab work;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'master-public-health', name: 'Master of Public Health', icon: '🏥', university: 'UNSA • University of Sarajevo • SSST',
    color: '#4caf7c', group: 'master', ects: 120,
    description: 'School of Public Health — 2-year master programme (120 ECTS) in epidemiology, health policy, health promotion and global health.',
    prefix: 'mph',
    books: [
      ['Epidemiology for Public Health Practice', 'Friis and Sellers', 2020],
      ['Public Health Nutrition', 'Judith Buttriss', 2017],
      ['Health Policy: An Introduction', 'Gill Walt', 2018],
      ['Global Health: Diseases, Programs, Systems and Policies', 'Merson et al.', 2019]
    ],
    websites: [
      ['World Health Organization', 'https://www.who.int/', 'Global health data and guidance'],
      ['CDC', 'https://www.cdc.gov/', 'Public health research and tools'],
      ['Our World in Data Health', 'https://ourworldindata.org/health-meta', 'Health statistics and trends']
    ],
    plan: [
      { title: 'Foundations of Public Health', description: 'Epidemiology, biostatistics and health systems.', subjects: [
        ['Advanced Epidemiology', 4, 'Study designs;Bias;Confounding;Causal inference;Screening', 'Good design allows causal claims;Bias distorts results;Confounding misleads associations', 'Cohort studies measure incidence;Case control studies estimate odds ratios', 'Written exam (60%) + Protocol (40%)'],
        ['Biostatistics', 4, 'Probability;Regression;Survival analysis;Sampling;Software', 'Statistics quantifies uncertainty;Regression models relationships;Sampling affects validity', 'Survival analysis models time to event;Confidence intervals show precision'],
        ['Health Systems and Policy', 4, 'Health systems;Financing;Governance;Universal coverage;Reform', 'Systems deliver preventive and curative care;Financing shapes access;Governance sets direction', 'Universal health coverage has three dimensions;Primary health care is the foundation']
      ]},
      { title: 'Applied Public Health', description: 'Health promotion, communication and management in practice.', subjects: [
        ['Health Promotion and Disease Prevention', 4, 'Behavior change;Health literacy;Programs;Evaluation;Settings', 'Prevention reduces disease burden;Health literacy enables choices;Settings shape programs', 'Ottawa Charter defines health promotion;Evaluation shows program impact', 'Written exam (50%) + Program plan (50%)'],
        ['Public Health Communication and Risk', 3, 'Risk perception;Campaigns;Infodemiology;Trust;Messages', 'Trust determines message uptake;Clear messages change behavior;Misinformation spreads quickly', 'Risk perception differs from measured risk;Segmenting audiences improves campaigns'],
        ['Health Management and Leadership', 3, 'Planning;Budgets;Human resources;Quality;Change', 'Managers organize services;Budgets control resources;Quality improvement needs data', 'PDCA cycles improve processes;Delegation matches task to skill']
      ]},
      { title: 'Specialization & Thesis', description: 'Global health, field practice and the thesis.', subjects: [
        ['Global Health and One Health', 3, 'Global burden;Health inequalities;One Health;Outbreaks;Health security', 'Health crosses borders;Social determinants shape outcomes;One Health links human animal and environment health', 'The DALY measures disease burden;Outbreak response starts with rapid detection'],
        ['Field Placement in Public Health', 4, 'Assessment;Intervention;Data collection;Reporting;Collaboration', 'Field practice builds skills;Data guides action;Collaboration multiplies impact', 'A field report states findings and recommendations;Stakeholder mapping lists key actors', 'Supervisor evaluation (60%) + Report (40%)'],
        ['Master Thesis in Public Health', 6, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
