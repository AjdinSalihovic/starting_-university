export default [
  {
    id: 'physiotherapy', name: 'Physiotherapy', icon: '🦵', university: 'University of Sarajevo • University of Tuzla',
    color: '#4caf7c', group: 'medical', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in physiotherapy, rehabilitation, movement science and patient care.',
    prefix: 'physio',
    books: [
      ['Physical Examination of the Spine and Extremities', 'Stanley Hoppenfeld', 2016],
      ['Kinesiology of the Musculoskeletal System', 'Donald Neumann', 2017],
      ['Guide to Physical Therapist Practice', 'APTA', 2020],
      ['Therapeutic Exercise: Foundations and Techniques', 'Kisner and Colby', 2018]
    ],
    websites: [
      ['World Physiotherapy', 'https://world.physio/', 'Global standards for physiotherapy education'],
      ['PubMed Physiotherapy', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research database for rehabilitation science']
    ],
    plan: [
      { subjects: [
        ['Functional Anatomy', 3, 'Bones and joints;Muscle actions;Palpation;Gait anatomy;Joint biomechanics', 'Joints move through specific planes;Muscles act in functional groups;Surface anatomy guides palpation', 'The knee is mostly a hinge joint;The rotator cuff stabilizes the shoulder'],
        ['Physiology of Movement', 3, 'Muscle contraction;Energy systems;Cardiovascular response;Exercise adaptation;Fatigue', 'Muscle contraction needs ATP;Exercise produces specific adaptations;Fatigue limits performance', 'Slow fibers resist fatigue;Warm muscles contract faster'],
        ['Introduction to Physiotherapy', 3, 'Profession and roles;Ethics;Patient communication;Infection control;Rehabilitation team', 'Patient-centered care guides practice;Ethical rules protect patients;Team work improves outcomes', 'Physiotherapy focuses on function not only pain;Hand hygiene prevents infection spread']
      ]},
      { subjects: [
        ['Kinesiology', 4, 'Osteokinematics;Arthrokinematics;Lever systems;Muscle length tension;Posture', 'Bones roll and glide at joints;Levers determine force output;Posture reflects muscle balance', 'Third class levers favor speed;Scapular motion supports arm elevation'],
        ['Physical Examination', 4, 'History taking;Inspection;Range of motion;Muscle testing;Special tests', 'Inspection starts every exam;Valid tests confirm hypotheses;Document baseline findings', 'Goniometry measures joint angles;Strength is graded from 0 to 5'],
        ['Therapeutic Exercise', 4, 'Strength training;Stretching;Motor control;Progressive overload;Home exercise', 'Exercises target specific impairments;Progression follows tissue healing;Patients must understand the plan', 'Isometric exercises are safe in early healing;Strength gains need progressive overload']
      ]},
      { subjects: [
        ['Manual Therapy', 4, 'Joint mobilization;Soft tissue techniques;Neurodynamic testing;Clinical reasoning;Safety', 'Manual techniques complement exercise;Gentle forces guide joint motion;Red flags need medical referral', 'Maitland grades range from I to IV;Nerve tension tests assess neural tissue'],
        ['Neurological Rehabilitation', 4, 'Stroke rehabilitation;Parkinson disease;Balance training;Gait re-education;Spasticity', 'Neuroplasticity supports recovery;Task practice drives motor learning;Falls prevention is essential', 'Body weight support helps gait training;Constraint therapy improves arm use'],
        ['Cardiorespiratory Physiotherapy', 3, 'Breathing exercises;Airway clearance;Chest physiotherapy;Exercise capacity;Cardiac rehabilitation', 'Breathing control reduces work of breath;Early mobilization prevents complications;Programs improve aerobic capacity', 'Pursed lip breathing helps COPD patients;Cough techniques clear secretions']
      ]},
      { subjects: [
        ['Clinical Practice', 4, 'Patient assessment;Treatment delivery;Progress notes;Interprofessional work;Reflective practice', 'Practice turns theory into skill;Feedback improves technique;Reflection develops clinical reasoning', 'Each session starts with reassessment;Patient goals steer treatment plans', 'Supervisor evaluation (50%) + Portfolio (50%)'],
        ['Evidence-Based Practice', 4, 'Study designs;Critical appraisal;Outcome measures;Guidelines;Research question', 'Evidence combines research and patient values;Reliable outcome measures track progress;Guidelines summarize research', 'Randomized trials test effectiveness;Valid outcome measures must be reliable'],
        ['Professional Practice and Ethics', 3, 'Patient consent;Confidentiality;Record keeping;Ethical dilemmas;Professional conduct', 'Consent protects patient autonomy;Records are legal documents;Ethics guide difficult choices', 'Confidentiality applies to all patient data;Boundaries protect both patient and therapist']
      ]}
    ]
  },
  {
    id: 'nursing', name: 'Nursing', icon: '🩺', university: 'University of Sarajevo • University of Tuzla',
    color: '#d06080', group: 'medical', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in nursing science, patient care, public health and clinical practice.',
    prefix: 'nurse',
    books: [
      ['Fundamentals of Nursing', 'Potter and Perry', 2021],
      ['Medical-Surgical Nursing', 'Lewis et al.', 2020],
      ['Nursing Diagnosis Handbook', 'Ackley and Ladwig', 2020],
      ['Community and Public Health Nursing', 'Stanhope and Lancaster', 2019]
    ],
    websites: [
      ['International Council of Nurses', 'https://www.icn.ch/', 'Global nursing standards and policy'],
      ['World Health Organization Nursing', 'https://www.who.int/health-topics/nursing', 'Reports and guidance on nursing']
    ],
    plan: [
      { subjects: [
        ['Anatomy and Physiology', 3, 'Cells and tissues;Skeletal system;Circulation;Respiration;Nervous system', 'Structure supports function;Organs work as systems;Homeostasis maintains health', 'The heart pumps about five liters per minute;Red blood cells carry oxygen'],
        ['Fundamentals of Nursing', 3, 'Nursing process;Hygiene care;Vital signs;Safety;Documentation', 'Assessment comes first in care;Vital signs reveal deterioration;Documentation protects patients', 'Normal adult pulse is 60 to 100 beats;Nursing process has five steps'],
        ['Health Communication', 3, 'Active listening;Patient education;Empathy;Team communication;Handover', 'Clear communication improves safety;Patients need plain language;Handover must be structured', 'SBAR organizes clinical handover;Teach-back checks patient understanding']
      ]},
      { subjects: [
        ['Medical-Surgical Nursing', 4, 'Cardiac care;Respiratory care;Diabetes care;Postoperative care;Wound care', 'Nurses monitor early warning signs;Chronic disease needs self-care support;Asepsis prevents wound infection', 'Early ambulation reduces complications;Insulin timing affects blood sugar control'],
        ['Pharmacology for Nurses', 4, 'Drug administration;Routes;Drug classes;Side effects;Medication safety', 'Five rights guide safe medication;Side effects need monitoring;Patients need drug education', 'Intravenous drugs start acting fastest;Check allergies before every dose'],
        ['Pathophysiology', 3, 'Inflammation;Infection;Fluid balance;Immune response;Shock', 'Disease changes normal physiology;Fluid balance affects every system;Shock needs urgent care', 'Edema follows fluid imbalance;Fever is part of the immune response']
      ]},
      { subjects: [
        ['Maternal and Child Nursing', 4, 'Pregnancy care;Labor and birth;Newborn care;Child development;Childhood illness', 'Pregnancy monitoring prevents complications;Newborn care focuses on warmth feeding and hygiene;Children need age-appropriate communication', 'Newborns lose weight in the first week;Vaccinations follow a fixed schedule'],
        ['Mental Health Nursing', 3, 'Therapeutic communication;Anxiety and depression;Crisis intervention;Stigma;Recovery model', 'Therapeutic communication builds trust;Recovery focuses on goals and strengths;Respect reduces stigma', 'Open questions encourage patients to talk;Suicide risk needs direct assessment', 'Written exam (60%) + Practical exam (40%)']
      ]},
      { subjects: [
        ['Community Health Nursing', 3, 'Health promotion;Home visits;Epidemiology;Vaccination;Chronic care', 'Prevention protects population health;Home care suits chronic illness;Community data guide planning', 'Herd immunity needs high vaccine coverage;Screening finds disease early', 'Written exam (70%) + Project (30%)'],
        ['Clinical Practice', 4, 'Ward placement;Patient care;Documentation;Teamwork;Reflection', 'Practice builds safe clinical skills;Supervision supports learning;Documentation protects patients and staff', 'Handover shares essential patient information;Reflection turns experience into learning', 'Practical assessment (70%) + Portfolio (30%)'],
        ['Research and Evidence', 3, 'Study designs;Evidence levels;Critical appraisal;Statistics;Ethics', 'Evidence guides safe practice;Appraisal checks study quality;Ethics protect patients', 'Randomized trials give strong evidence;P values estimate chance of the result', 'Written exam (60%) + Literature review (40%)'],
        ['Nursing Leadership', 3, 'Leadership styles;Delegation;Quality improvement;Health policy;Teamwork', 'Leadership shapes team performance;Delegation matches task to skill;Quality improvement needs data', 'Servant leaders put staff and patients first;Quality improvement uses cycles of change', 'Written exam (60%) + Project (40%)']
      ]}
    ]
  }
];
