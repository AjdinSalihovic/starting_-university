export default [
  {
    id: 'speech-language-therapy', name: 'Speech-Language Therapy', icon: '🗣️', university: 'University of Sarajevo • University of Tuzla', group: 'medical',
    color: '#8e6bbf', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in speech-language pathology, communication disorders and swallowing rehabilitation.',
    prefix: 'slt',
    books: [
      ['Language Disorders from Infancy through Adolescence', 'Rhea Paul', 2019],
      ['Assessment in Speech-Language Pathology', 'Kenneth Shipley', 2020],
      ['Voice and Voice Therapy', 'Daniel Boone', 2019],
      ['Dysphagia: Clinical Management in Adults and Children', 'Michael Groher', 2020]
    ],
    websites: [
      ['International Association of Communication Sciences and Disorders', 'https://ialp.com/', 'Global network for speech-language professionals'],
      ['PubMed Speech Pathology', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on communication disorders']
    ],
    plan: [
      { title: 'Foundations of Communication', description: 'Anatomy, linguistics and normal speech development.', subjects: [
        ['Anatomy and Physiology of Speech', 3, 'Respiration;Phonation;Resonance;Articulation;Swallowing', 'Breath powers speech;Vocal folds create voice;Articulators shape sounds', 'The larynx sits in the neck;Swallowing has oral pharyngeal and esophageal phases'],
        ['Linguistics and Phonetics', 3, 'Phonology;Morphology;Syntax;Semantics;Pragmatics', 'Language has structure and meaning;Phonemes distinguish words;Pragmatics guides social use', 'There are about 44 sounds in English;Morphemes are the smallest meaning units'],
        ['Typical Speech and Language Development', 3, 'Prelinguistic stages;First words;Grammar growth;Vocabulary;Pragmatic development', 'Development follows predictable stages;Early interaction supports language;Milestones guide referral', 'First words appear around twelve months;Two-word phrases appear around two years']
      ]},
      { title: 'Assessment and Disorders', description: 'Assessment methods and common communication disorders.', subjects: [
        ['Speech and Language Assessment', 4, 'Case history;Standardized tests;Language samples;Phonological analysis;Report writing', 'Assessment guides therapy;Valid tools measure ability;Language samples show real use', 'Standard scores compare to age norms;Reports must describe strengths and needs', 'Written exam (50%) + Practical assessment (50%)'],
        ['Speech Sound Disorders', 4, 'Articulation;Phonological processes;Apraxia;Dysarthria;Intervention', 'Sound errors follow patterns;Motor planning differs from motor execution;Practice changes speech', 'Most children use sounds correctly by age five;Apraxia needs intensive motor practice', 'Written exam (60%) + Case analysis (40%)'],
        ['Language Disorders in Children', 4, 'Developmental language disorder;Autism;Learning disability;Early intervention;Parent coaching', 'Early support improves outcomes;Parent coaching extends practice;Language supports learning', 'Developmental language disorder affects meaning and grammar;Autism affects social communication', 'Written exam (60%) + Case study (40%)']
      ]},
      { title: 'Advanced Practice', description: 'Adult disorders, voice, swallowing and augmentative communication.', subjects: [
        ['Adult Neurogenic Disorders', 4, 'Aphasia;Dysarthria;Cognitive communication;Dementia;Right hemisphere damage', 'Stroke damages language areas;Pragmatic skills affect communication;Recovery varies by lesion', 'Broca area supports speech production;Wernicke area supports comprehension', 'Written exam (60%) + Case report (40%)'],
        ['Voice and Fluency Disorders', 3, 'Dysphonia;Vocal hygiene;Stuttering;Cluttering;Counseling', 'Voice needs good habits;Stuttering worsens under stress;Fluency therapy builds confidence', 'Stuttering starts in childhood;Vocal rest supports healing', 'Written exam (60%) + Practical project (40%)'],
        ['Dysphagia and Augmentative Communication', 3, 'Swallowing assessment;Aspiration risk;Diet textures;AAC tools;Partner training', 'Swallowing protects the airway;Texture changes reduce risk;AAC gives a voice to non-speaking people', 'Aspiration can happen without coughing;AAC tools range from symbols to speech devices', 'Written exam (50%) + Simulation exam (50%)']
      ]},
      { title: 'Clinical Practice and Thesis', description: 'Clinical placement, evidence-based practice and research.', subjects: [
        ['Clinical Practice', 4, 'Client assessment;Therapy sessions;Progress notes;Family counseling;Team work', 'Practice builds clinical skill;Supervision supports growth;Family involvement improves results', 'Each session starts with data review;Progress notes track measurable goals', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Evidence-Based Practice and Research', 3, 'Study designs;Critical appraisal;Outcome measures;Guidelines;Statistics', 'Evidence guides therapy;Appraisal checks study quality;Outcome measures track change', 'Single case designs suit speech therapy;Randomized trials give strong evidence', 'Written exam (60%) + Literature review (40%)'],
        ['Professional Issues and Ethics', 3, 'Consent;Confidentiality;Scope of practice;Advocacy;Record keeping', 'Consent protects clients;Confidentiality builds trust;Scope of practice protects the public', 'Records are legal documents;Conflicts of interest must be disclosed']
      ]}
    ]
  },
  {
    id: 'emergency-medical-care', name: 'Emergency Medical Care', icon: '🚑', university: 'University of Sarajevo', group: 'medical',
    color: '#d9534f', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in emergency medicine, paramedic science, trauma care and resuscitation.',
    prefix: 'emc',
    books: [
      ['Prehospital Emergency Care', 'Joseph Mistovich', 2019],
      ['Advanced Cardiovascular Life Support Provider Manual', 'American Heart Association', 2020],
      ['Emergency Medicine Manual', 'O. John Ma', 2018],
      ['PHTLS Prehospital Trauma Life Support', 'National Association of EMTs', 2019]
    ],
    websites: [
      ['World Health Organization Emergency Care', 'https://www.who.int/health-topics/emergency-care', 'Guidance on emergency care systems'],
      ['PubMed Emergency Medicine', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on emergency and prehospital care']
    ],
    plan: [
      { title: 'Foundations of Emergency Care', description: 'Anatomy, physiology and the role of the paramedic.', subjects: [
        ['Anatomy and Physiology', 3, 'Cells and tissues;Circulation;Respiration;Nervous system;Musculoskeletal system', 'Structure supports function;Organs work as systems;Homeostasis maintains health', 'The heart pumps about five liters per minute;Red blood cells carry oxygen'],
        ['Introduction to Emergency Medical Care', 3, 'EMS systems;Roles and scope;Ethics;Communication;Scene safety', 'Scene safety comes first;Fast triage saves lives;Clear reports improve handover', 'Emergency medical services have dispatch and response phases;Patient handover uses structured formats'],
        ['Body Systems in Crisis', 3, 'Shock;Respiratory failure;Cardiac ischemia;Stroke;Sepsis', 'Shock reduces tissue perfusion;Time matters in stroke and heart attack;Sepsis needs early antibiotics', 'Strokes need assessment at once;Early CPR improves cardiac arrest survival']
      ]},
      { title: 'Prehospital Care Skills', description: 'Core paramedic skills and emergency assessment.', subjects: [
        ['Patient Assessment in Emergencies', 4, 'Primary survey;Secondary survey;Vital signs;History taking;Documentation', 'Primary survey finds life threats;Vital signs reveal deterioration;Structured history guides care', 'The primary survey follows ABCDE steps;Glasgow coma scale totals 3 to 15', 'Written exam (50%) + Practical exam (50%)'],
        ['Airway and Resuscitation', 4, 'Airway opening;Basic life support;Advanced airway;Defibrillation;CPR', 'Airway comes first;High quality CPR saves lives;Defibrillation treats shockable rhythms', 'Compressions go five to six centimeters deep;Adult compressions run at 100 to 120 per minute', 'Written exam (40%) + Simulation exam (60%)'],
        ['Trauma Care and Immobilization', 4, 'Bleeding control;Fracture care;Spinal motion restriction;Burns;Head injury', 'Control bleeding first;Spinal precautions protect the spine;Burns need cooling and cover', 'Serious bleeding is stopped with direct pressure;A tourniquet stops limb bleeding', 'Written exam (50%) + Practical exam (50%)']
      ]},
      { title: 'Advanced Emergency Practice', description: 'Pharmacology, toxicology and special populations.', subjects: [
        ['Emergency Pharmacology', 4, 'Drug routes;IV therapy;Analgesia;Cardiac drugs;Dosage calculation', 'IV drugs act fastest;Correct dose calculation prevents errors;Drugs need monitoring', 'Epinephrine treats anaphylaxis;Naloxone reverses opioid overdose', 'Written exam (60%) + Calculation test (40%)'],
        ['Medical Emergencies and Toxicology', 4, 'Chest pain;Shortness of breath;Diabetes emergencies;Poisoning;Psychiatric emergencies', 'Chest pain needs rapid assessment;Hypoglycemia needs sugar fast;Poisoning needs history and decontamination', 'Hypoglycemia presents with low blood sugar;Carbon monoxide poisoning gives headache and confusion', 'Written exam (60%) + Case study (40%)'],
        ['Special Populations in Emergencies', 3, 'Pediatric emergencies;Obstetric emergencies;Elderly patients;Disability care;Triage', 'Children need weight-based dosing;Obstetric care protects two lives;Triage sorts by urgency', 'Pediatric blood volume is low;Triage uses color and urgency categories']
      ]},
      { title: 'Rescue, Practice and Research', description: 'Disaster response, field placement and evidence-based practice.', subjects: [
        ['Disaster Medicine and Rescue', 3, 'Mass casualty incidents;Triage in disasters;Ambulance operations;Rescue coordination;Terrorism response', 'Mass casualties need triage first;Coordination prevents chaos;Channels must stay clear', 'Incident command organizes large responses;START triage assigns color tags'],
        ['Field Practice', 4, 'Ambulance shifts;Emergency department;Patient handover;Reflection;Team work', 'Field work builds speed and calm;Feedback improves technique;Structured handover shares key facts', 'Each call starts with scene assessment;Documentation protects patients and crews', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Evidence-Based Practice and Research', 3, 'Study designs;Critical appraisal;Guidelines;Outcomes;Research proposal', 'Evidence guides protocols;Appraisal checks study quality;Guidelines standardize care', 'Randomized trials test interventions;Outcome measures track survival and function', 'Written exam (60%) + Research plan (40%)']
      ]}
    ]
  },
  {
    id: 'health-management', name: 'Health Management', icon: '🏥', university: 'University of Sarajevo', group: 'medical',
    color: '#2e9e8f', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in healthcare management, health economics, quality and health policy.',
    prefix: 'hman',
    books: [
      ['Introduction to Health Care Management', 'Sharon Buchbinder', 2020],
      ['Health Economics', 'Charles Phelps', 2018],
      ['Healthcare Quality Book', 'Maulik Joshi', 2019],
      ['Health Policy: A Critical Perspective', 'Iain Crinson', 2019]
    ],
    websites: [
      ['World Health Organization Health Systems', 'https://www.who.int/health-topics/health-systems', 'Guidance on health systems and policy'],
      ['PubMed Health Services Research', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on health management and quality']
    ],
    plan: [
      { title: 'Foundations', description: 'Health systems, public health and management principles.', subjects: [
        ['Introduction to Health Systems', 3, 'Health system building blocks;Financing;Service delivery;Workforce;Governance', 'Systems depend on all parts;Financing shapes access;Governance sets direction', 'Health systems cover financing workforce and delivery;Universal coverage means care for all'],
        ['Public Health Basics', 3, 'Epidemiology;Prevention;Health promotion;Screening;Determinants of health', 'Prevention protects populations;Data guide actions;Social factors shape health', 'Incidence counts new cases;Prevalence counts existing cases'],
        ['Management Principles', 3, 'Planning;Organizing;Leading;Controlling;Decision making', 'Managers set direction;Planning matches resources to goals;Control tracks progress', 'SMART goals are specific and measurable;Delegation matches task to skill']
      ]},
      { title: 'Health Economics and Finance', description: 'Financing, budgeting and economic evaluation in health.', subjects: [
        ['Health Economics', 4, 'Demand for health;Insurance;Moral hazard;Cost effectiveness;Markets in health', 'Health differs from other goods;Insurance spreads risk;Resources are limited', 'Cost effectiveness compares cost per outcome;Moral hazard rises with insurance coverage', 'Written exam (60%) + Case analysis (40%)'],
        ['Healthcare Finance and Budgeting', 4, 'Budgets;Cost accounting;Reimbursement;Capital planning;Financial statements', 'Budgets plan spending;Costs need tracking;Cash flow keeps services running', 'Fixed costs do not change with volume;Variable costs change with volume', 'Written exam (50%) + Budget project (50%)'],
        ['Health Information Systems', 3, 'Electronic records;Data quality;Privacy;Decision support;Interoperability', 'Good data supports decisions;Privacy rules protect patients;Standards allow systems to talk', 'Electronic records improve continuity;Data quality needs checks']
      ]},
      { title: 'Quality and Operations', description: 'Quality improvement, leadership and human resources.', subjects: [
        ['Quality and Patient Safety', 4, 'Quality models;Improvement cycles;Patient safety;Indicators;Accreditation', 'Quality needs measurement;Improvement uses cycles;Safety culture reduces harm', 'Plan do study act drives improvement;Accreditation checks standards', 'Written exam (60%) + Improvement project (40%)'],
        ['Operations and Project Management', 4, 'Process design;Waiting times;Capacity;Project planning;Risk management', 'Processes create quality;Capacity affects waiting;Good plans manage risk', 'Bottlenecks limit flow;Critical paths set project length', 'Written exam (50%) + Project plan (50%)'],
        ['Leadership and Human Resources', 3, 'Leadership styles;Teams;Motivation;Staffing;Conflict resolution', 'Leaders shape culture;Motivated staff perform better;Fair staffing protects services', 'Servant leaders put patients and staff first;Clear roles reduce conflict']
      ]},
      { title: 'Policy, Practice and Thesis', description: 'Health policy, internship and research.', subjects: [
        ['Health Policy and Law', 3, 'Policy process;Regulation;Patients rights;Ethics;Reform', 'Policy sets rules;Law protects patients;Reform responds to needs', 'Policy cycles include agenda setting and evaluation;Informed consent protects autonomy'],
        ['Professional Internship and Research', 4, 'Internship;Process analysis;Research methods;Statistics;Thesis writing', 'Practice shows how systems work;Research improves decisions;Data supports arguments', 'Process mapping shows steps and delays;Surveys measure satisfaction', 'Internship evaluation (50%) + Thesis (50%)'],
        ['Change Management in Health', 3, 'Change models;Resistance;Communication;Culture;Sustainability', 'Change needs clear vision;Communication reduces resistance;Culture sustains change', 'Stakeholder analysis maps interests;Small wins build momentum']
      ]}
    ]
  },
  {
    id: 'sanitary-engineering', name: 'Sanitary Engineering', icon: '🚰', university: 'University of Sarajevo • University of Tuzla', group: 'medical',
    color: '#4caf7c', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in environmental health, water quality, sanitation, food safety and public health engineering.',
    prefix: 'san',
    books: [
      ['Environmental Health', 'Howard Frumkin', 2019],
      ['Water Quality Engineering', 'Mark Benjamin', 2017],
      ['Sanitation and Hygiene in Public Health', 'Jamie Bartram', 2018],
      ['Food Safety Management', 'Yasmine Motarjemi', 2018]
    ],
    websites: [
      ['World Health Organization Water and Sanitation', 'https://www.who.int/health-topics/water-sanitation-and-health', 'Guidance on water, sanitation and hygiene'],
      ['PubMed Environmental Health', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on environmental and public health']
    ],
    plan: [
      { title: 'Environmental Foundations', description: 'Biology, chemistry and public health basics.', subjects: [
        ['Chemistry for Environmental Health', 3, 'Water chemistry;pH;Disinfection;Heavy metals;Organic pollutants', 'pH controls treatment;Chlorine kills microbes;Toxins harm health at low doses', 'Safe drinking water has a neutral pH;Chlorine removes bacteria'],
        ['Public Health and Epidemiology', 3, 'Disease transmission;Outbreaks;Surveillance;Risk assessment;Health promotion', 'Transmission follows pathways;Surveillance spots outbreaks;Prevention breaks the chain', 'Cholera spreads through contaminated water;Hand washing breaks transmission'],
        ['Introduction to Sanitary Engineering', 3, 'Environmental health;Regulations;Sanitation systems;Risk analysis;Professional roles', 'Sanitation protects populations;Regulations set standards;Engineers design safe systems', 'Safe water prevents many diseases;Waste must be treated before release']
      ]},
      { title: 'Water and Waste', description: 'Drinking water treatment, wastewater and solid waste.', subjects: [
        ['Water Supply and Treatment', 4, 'Sources;Coagulation;Filtration;Disinfection;Distribution', 'Treatment removes particles then microbes;Filtration and disinfection work together;Distribution keeps water safe', 'Turbidity measures cloudiness;Chlorine residual protects water in pipes', 'Written exam (60%) + Project (40%)'],
        ['Wastewater and Solid Waste Management', 4, 'Sewage;Biological treatment;Sludge;Landfills;Recycling', 'Wastewater needs treatment;Recycling reduces waste;Landfills need sealing', 'Biological treatment uses microbes;Leachate must be collected from landfills', 'Written exam (60%) + Design task (40%)'],
        ['Air and Soil Quality', 3, 'Air pollutants;Indoor air;Soil contamination;Monitoring;Remediation', 'Air pollution harms lungs;Soil can store toxins;Monitoring shows trends', 'Fine particles reach deep lungs;Indoor smoke is a major risk']
      ]},
      { title: 'Food Safety and Health', description: 'Food safety, pest control and health risk assessment.', subjects: [
        ['Food Safety and Hygiene', 4, 'Food pathogens;HACCP;Food handling;Hygiene standards;Inspection', 'HACCP prevents hazards;Temperature control limits growth;Clean surfaces prevent contamination', 'HACCP has seven principles;Pathogens grow fast between 5 and 60 degrees', 'Written exam (60%) + Inspection report (40%)'],
        ['Vector Control and Housing Health', 4, 'Pests and vectors;Mosquito control;Housing standards;Institutional hygiene;Sanitation inspection', 'Vectors spread disease;Housing affects health;Inspections find risks', 'Standing water breeds mosquitoes;Ventilation reduces indoor pollution', 'Written exam (50%) + Field report (50%)'],
        ['Environmental Risk Assessment', 3, 'Hazard identification;Exposure assessment;Dose response;Risk characterization;Communication', 'Risk needs hazard and exposure;Dose matters;Clear communication builds trust', 'Risk is hazard times exposure;Threshold doses may exist for toxins']
      ]},
      { title: 'Practice and Research', description: 'Field practical work, monitoring and the final thesis.', subjects: [
        ['Field Practice and Monitoring', 4, 'Sampling;Lab analysis;Water testing;Inspection;Reporting', 'Good sampling gives valid results;Records prove compliance;Reports guide actions', 'Samples must be labeled and stored cold;Chain of custody protects evidence', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Sanitary Legislation and Ethics', 3, 'Public health law;Inspection powers;Consent;Confidentiality;Enforcement', 'Law protects public health;Fair enforcement builds trust;Ethics guide decisions', 'Inspectors must document findings;Confidential data must be protected'],
        ['Research Methods and Thesis', 3, 'Study designs;Statistics;Questionnaires;Evaluation;Scientific writing', 'Research improves practice;Valid methods give reliable results;Data guides policy', 'Cross-sectional studies measure prevalence;Randomized trials test interventions', 'Written exam (50%) + Thesis (50%)']
      ]}
    ]
  },
  {
    id: 'nutrition-dietetics', name: 'Nutrition and Dietetics', icon: '🥗', university: 'University of Sarajevo', group: 'medical',
    color: '#7cb342', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in human nutrition, clinical dietetics, food science and public health nutrition.',
    prefix: 'nutr',
    books: [
      ['Krauses Food and the Nutrition Care Process', 'L. Kathleen Mahan', 2020],
      ['Modern Nutrition in Health and Disease', 'A. Catharine Ross', 2019],
      ['Nutritional Assessment', 'Robert Lee', 2018],
      ['Public Health Nutrition', 'Judith Buttriss', 2017]
    ],
    websites: [
      ['World Health Organization Nutrition', 'https://www.who.int/health-topics/nutrition', 'Guidance on nutrition and health'],
      ['PubMed Nutrition Research', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on nutrition and dietetics']
    ],
    plan: [
      { title: 'Nutrition Foundations', description: 'Biology, chemistry and basic nutrition science.', subjects: [
        ['Human Anatomy and Physiology', 3, 'Digestive system;Metabolism;Circulation;Endocrine system;Cells and tissues', 'Digestion breaks food into nutrients;Metabolism turns nutrients into energy;Organs work as systems', 'Most nutrient absorption happens in the small intestine;The liver stores glycogen'],
        ['Food Chemistry and Biochemistry', 3, 'Macromolecules;Enzymes;Energy metabolism;Vitamins;Minerals', 'Enzymes speed reactions;Macronutrients supply energy;Micronutrients regulate processes', 'Proteins yield four kilocalories per gram;Fats yield nine kilocalories per gram'],
        ['Introduction to Nutrition', 3, 'Nutrients;Dietary guidelines;Food groups;Nutrient requirements;Assessment basics', 'Food supplies energy and nutrients;Guidelines support health;Requirements vary by age', 'Water is the largest body component;Balanced diet covers all nutrient groups']
      ]},
      { title: 'Clinical Nutrition', description: 'Assessment, diet therapy and life-stage nutrition.', subjects: [
        ['Nutritional Assessment', 4, 'Diet history;Anthropometry;Body composition;Lab markers;Nutrition diagnosis', 'Assessment guides care plans;Anthropometry tracks growth;Lab values show nutrient status', 'BMI divides weight by height squared;Malnutrition needs early detection', 'Written exam (50%) + Practical assessment (50%)'],
        ['Diet Therapy for Disease', 4, 'Diabetes nutrition;Cardiovascular diets;Renal diets;Oncology nutrition;Food allergies', 'Diet can manage disease;Portion control affects blood sugar;Allergies need strict avoidance', 'Low sodium diets support blood pressure control;Diabetes nutrition balances carbohydrates', 'Written exam (60%) + Case study (40%)'],
        ['Nutrition Across the Life Cycle', 4, 'Pregnancy;Infancy;Childhood;Adolescence;Aging', 'Needs change with age;Growth needs extra energy;Older adults need protein and calcium', 'Folic acid is vital in early pregnancy;Exclusive breastfeeding is advised for six months', 'Written exam (60%) + Case report (40%)']
      ]},
      { title: 'Public Health Nutrition', description: 'Food safety, community nutrition and health promotion.', subjects: [
        ['Public Health Nutrition', 4, 'Malnutrition;Overweight and obesity;Food security;Fortification;Programs', 'Prevention works at population level;Food security needs stable supply;Fortification addresses gaps', 'Fortified foods add vitamins and minerals;Obesity raises disease risk', 'Written exam (60%) + Program plan (40%)'],
        ['Food Safety and Quality', 4, 'Microbiology;Hygiene;Food labels;Additives;Regulations', 'Safe handling prevents illness;Labels inform choice;Regulations set limits', 'Low temperatures slow bacterial growth;Labels list allergens clearly', 'Written exam (50%) + Lab practical (50%)'],
        ['Health Behavior and Counseling', 3, 'Motivational interviewing;Behavior change;Counseling skills;Health literacy;Ethics', 'People need support to change;Open questions invite talk;Small goals build habits', 'Motivational interviewing explores ambivalence;Tailored messages improve uptake']
      ]},
      { title: 'Practice and Thesis', description: 'Clinical placement, nutrition counseling and research.', subjects: [
        ['Dietetic Practice', 4, 'Clinical placement;Meal planning;Counseling;Record keeping;Team work', 'Practice builds counseling skill;Records guide follow up;Team work improves care', 'Care plans follow the nutrition care process;Notes must be objective and dated', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Nutrition Research and Epidemiology', 3, 'Study designs;Diet surveys;Statistics;Critical appraisal;Thesis writing', 'Research informs guidelines;Diet surveys estimate intake;Statistics test findings', 'Randomized trials test diets;Recall bias affects diet surveys', 'Written exam (50%) + Thesis (50%)'],
        ['Food Service and Business Basics', 3, 'Menu planning;Food service systems;Cost control;Purchasing;Quality control', 'Menus must meet nutrient needs;Cost control keeps services sustainable;Quality needs standards', 'Cycle menus repeat over a set time;Standard recipes control portions']
      ]}
    ]
  }
];
