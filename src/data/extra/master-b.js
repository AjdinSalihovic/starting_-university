export default [
  {
    id: 'master-physiotherapy', name: 'Master of Physiotherapy', icon: '🦵', university: 'University of Sarajevo',
    color: '#4caf7c', group: 'master', ects: 120,
    description: 'Faculty of Health Studies — 2-year master programme (120 ECTS) in advanced physiotherapy, sports rehabilitation and manual therapy.',
    prefix: 'mphysio',
    books: [
      ['Physical Rehabilitation', 'O’Sullivan, Schmitz and Fulk', 2019],
      ['Orthopaedic Physical Therapy', 'Donatelli', 2019],
      ['Therapeutic Exercise', 'Kisner and Colby', 2018],
      ['Neurological Rehabilitation', 'Umphred et al.', 2020]
    ],
    websites: [
      ['World Physiotherapy', 'https://world.physio/', 'Global physiotherapy standards'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database'],
      ['Physiopedia', 'https://www.physio-pedia.com/', 'Rehabilitation reference articles']
    ],
    plan: [
      { title: 'Advanced Physiotherapy', description: 'Manual therapy, sports and neurological rehabilitation.', subjects: [
        ['Advanced Manual Therapy', 4, 'Joint mobilization;Manipulation;Soft tissue;Assessment;Clinical reasoning', 'Manual therapy restores movement;Clinical reasoning guides treatment;Assessment identifies restrictions', 'Maitland and Mulligan are common concepts;Red flags rule out serious disease', 'Written exam (50%) + Practical exam (50%)'],
        ['Sports Physiotherapy', 4, 'Injury prevention;Return to sport;Taping;Load management;Athlete assessment', 'Load management prevents injury;Progressive loading builds tolerance;Return to sport needs criteria', 'Strength tests guide return to sport;Eccentric exercise helps tendon recovery', 'Written exam (50%) + Practical case (50%)'],
        ['Neurological Rehabilitation', 4, 'Stroke;Parkinson disease;Balance;Gait;Neuroplasticity', 'Neuroplasticity supports recovery;Task practice drives learning;Balance training prevents falls', 'Berg balance scale assesses fall risk;Spasticity limits movement', 'Written exam (50%) + Case study (50%)']
      ]},
      { title: 'Clinical Reasoning and Research', description: 'Evidence based practice, research methods and rehabilitation technology.', subjects: [
        ['Evidence Based Practice and Research Methods', 4, 'Literature search;Critical appraisal;Study design;Statistics;Ethics', 'Evidence guides decisions;Appraisal checks quality;Good design makes results trustworthy', 'Systematic reviews summarize best evidence;Randomization reduces bias'],
        ['Cardiorespiratory Physiotherapy', 4, 'Cardiac rehab;Pulmonary rehab;Breathing exercises;Exercise testing;Monitoring', 'Exercise improves capacity;Breathing exercises clear airways;Monitoring ensures safety', 'Six minute walk test measures capacity;Cardiac rehab reduces mortality', 'Written exam (50%) + Practical exam (50%)'],
        ['Rehabilitation Technology and Orthotics', 3, 'Assistive devices;Orthoses;Prostheses;Technology;Assessment', 'Technology supports independence;Devices need correct fit;Assessment matches device to need', 'An ankle foot orthosis improves gait;Prosthetic training restores function']
      ]},
      { title: 'Specialization & Thesis', description: 'Clinical practice, advanced cases and the master thesis.', subjects: [
        ['Clinical Practice in Physiotherapy', 5, 'Patient assessment;Treatment;Documentation;Team work;Reflection', 'Practice builds clinical skills;Documentation tracks progress;Team work improves outcomes', 'SMART goals guide rehabilitation;Outcome measures track change', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Pain Management and Chronic Conditions', 3, 'Pain mechanisms;Chronic pain;Education;Graded activity;Self management', 'Pain is complex and personal;Education reduces fear;Graded activity rebuilds tolerance', 'Explain pain reduces threat perception;Pacing prevents flare ups', 'Written exam (60%) + Case analysis (40%)'],
        ['Master Thesis in Physiotherapy', 6, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'master-nursing', name: 'Master of Nursing', icon: '🩺', university: 'University of Sarajevo',
    color: '#d06080', group: 'master', ects: 120,
    description: 'Faculty of Health Studies — 2-year master programme (120 ECTS) in advanced nursing practice, leadership and clinical nursing.',
    prefix: 'mnurse',
    books: [
      ['Advanced Practice Nursing', 'Hamric et al.', 2019],
      ['Nursing Leadership and Management', 'Huber', 2018],
      ['Nursing Research', 'Polit and Beck', 2020],
      ['Clinical Nursing Skills', 'Perry and Potter', 2019]
    ],
    websites: [
      ['International Council of Nurses', 'https://www.icn.ch/', 'Global nursing standards'],
      ['Sigma Nursing', 'https://www.sigmanursing.org/', 'Nursing research and scholarship'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database']
    ],
    plan: [
      { title: 'Advanced Nursing', description: 'Advanced practice, physiology and pharmacology for nurses.', subjects: [
        ['Advanced Practice Nursing', 4, 'Roles;Assessment;Clinical decision making;Scope;Professional standards', 'Advanced practice expands nursing responsibility;Clinical decisions need evidence;Standards protect patients', 'Nurse practitioners assess diagnose and manage care;Scope of practice varies by country', 'Written exam (50%) + Case presentation (50%)'],
        ['Advanced Pathophysiology', 4, 'Cellular injury;Immune response;Organ failure;Shock;Oncology', 'Disease changes normal function;Compensation hides early decline;Organ failure needs urgent care', 'Sepsis causes widespread inflammation;Shock reduces tissue perfusion'],
        ['Advanced Pharmacology', 4, 'Drug classes;Prescribing;Interactions;Monitoring;Polypharmacy', 'Nurses monitor drug effects;Interactions change outcomes;Polypharmacy raises risk', 'Therapeutic index measures drug safety;Renal function affects dosing']
      ]},
      { title: 'Leadership and Research', description: 'Health policy, leadership and evidence based nursing.', subjects: [
        ['Nursing Leadership and Health Policy', 4, 'Leadership;Policy;Quality;Workforce;Innovation', 'Leadership shapes care quality;Policy sets the system;Workforce planning prevents shortages', 'Transformational leaders inspire teams;Policy analysis identifies stakeholders'],
        ['Evidence Based Nursing and Research', 4, 'Question formulation;Literature search;Appraisal;Implementation;Evaluation', 'Evidence improves outcomes;PICO guides questions;Implementation needs planning', 'PICO stands for population intervention comparison outcome;Guidelines summarize evidence'],
        ['Quality and Safety in Healthcare', 3, 'Patient safety;Quality improvement;Error reporting;Standards;Audit', 'Safety needs systems thinking;Reporting reveals errors;Audit checks standards', 'Human factors contribute to errors;Root cause analysis finds causes']
      ]},
      { title: 'Specialization & Thesis', description: 'Clinical practice, special populations and the master thesis.', subjects: [
        ['Advanced Clinical Nursing Practice', 5, 'Complex patients;Care planning;Coordination;Documentation;Interprofessional teams', 'Complex care needs coordination;Care plans set goals;Teams share responsibility', 'SBAR improves handover safety;Care plans are reviewed regularly', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Nursing in Special Populations', 3, 'Older adults;Chronic disease;Palliative care;Mental health;Community care', 'Older adults have specific needs;Palliative care focuses on comfort;Community care supports independence', 'Advance care planning records wishes;Falls are a major geriatric risk', 'Written exam (60%) + Case analysis (40%)'],
        ['Master Thesis in Nursing', 6, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'master-civil-engineering', name: 'Master of Civil Engineering', icon: '🌉', university: 'IBU • University of Sarajevo',
    color: '#e8a840', group: 'master', ects: 120,
    description: 'Faculty of Engineering — 2-year master programme (120 ECTS) in advanced structural design, geotechnics and infrastructure management.',
    prefix: 'mcivil',
    books: [
      ['Design of Concrete Structures', 'Nilson, Darwin and Dolan', 2019],
      ['Structural Analysis', 'Hibbeler', 2018],
      ['Geotechnical Engineering', 'Braja M. Das', 2021],
      ['Earthquake Engineering', 'Kramer', 2019]
    ],
    websites: [
      ['ASCE', 'https://www.asce.org/', 'Civil engineering resources'],
      ['Structville', 'https://structville.com/', 'Structural engineering articles'],
      ['European Commission Eurocodes', 'https://eurocodes.jrc.ec.europa.eu/', 'Structural design standards']
    ],
    plan: [
      { title: 'Advanced Structural Engineering', description: 'Advanced analysis, concrete and steel design and earthquake engineering.', subjects: [
        ['Advanced Structural Analysis', 4, 'Matrix methods;Finite elements;Dynamics;Nonlinear analysis;Computer models', 'Matrix methods solve complex structures;Finite elements approximate behavior;Dynamics predicts vibration and earthquake response', 'Stiffness matrix relates forces and displacements;Mode shapes show vibration patterns', 'Written exam (50%) + Project (50%)'],
        ['Advanced Concrete Design', 4, 'Prestressed concrete;Shear;Detailing;Ductility;Seismic design', 'Prestressing improves span and control;Ductility prevents collapse;Detailing transfers forces', 'Prestressed concrete resists tension;Capacity design controls failure mode', 'Written exam (50%) + Design project (50%)'],
        ['Steel and Composite Structures', 4, 'Stability;Connections;Composite beams;Plastic design;Fatigue', 'Composite action increases stiffness;Stability limits capacity;Fatigue causes progressive damage', 'Shear studs connect slab and beam;Buckling reduces compression capacity']
      ]},
      { title: 'Geotechnics, Infrastructure and Research', description: 'Geotechnics, water, transport and research methods.', subjects: [
        ['Advanced Geotechnical Engineering', 4, 'Deep foundations;Retaining walls;Slope stability;Soil dynamics;Seismic effects', 'Soil behavior depends on loading rate;Retaining walls resist lateral pressure;Seismic liquefaction damages foundations', 'Piles transfer load to deeper layers;Liquefaction occurs in saturated loose sand'],
        ['Infrastructure and Water Systems', 4, 'Hydrology;Urban drainage;Water supply;Transport networks;Asset management', 'Infrastructure serves society;Systems degrade over time;Asset management plans maintenance', 'Return period estimates flood size;Asset life cycle includes repair and renewal'],
        ['Research Methods and Numerical Modelling', 3, 'Research design;Experiments;Simulation;Validation;Scientific writing', 'Models need validation;Experiments test hypotheses;Writing shares findings', 'Calibration matches model to observations;Validation checks against independent data']
      ]},
      { title: 'Specialization & Thesis', description: 'Project management, practice and the master thesis.', subjects: [
        ['Construction Project Management', 3, 'Contracts;Risk;Cost control;Scheduling;Quality', 'Contracts allocate risk;Cost control protects budgets;Scheduling coordinates work', 'Critical path method finds the longest chain;Risk registers track threats'],
        ['Engineering Practice and Internship', 4, 'Site work;Design office;Codes;Reporting;Professional ethics', 'Practice connects theory to building;Codes protect the public;Ethics guide professional judgment', 'Site reports document quality and progress;Codes define minimum requirements', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Master Thesis in Civil Engineering', 6, 'Topic selection;Literature review;Analysis or design;Report;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
