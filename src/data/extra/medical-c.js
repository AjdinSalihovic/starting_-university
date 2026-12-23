export default [
  {
    id: 'occupational-therapy', name: 'Occupational Therapy', icon: '🧩', university: 'University of Sarajevo', group: 'medical',
    color: '#3fa89b', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in occupational therapy, rehabilitation, daily living skills and patient-centered care.',
    prefix: 'ot',
    books: [
      ['Occupational Therapy for Physical Dysfunction', 'Diane Dirette', 2020],
      ['Willard and Spackman Occupational Therapy', 'Glen Gillen', 2019],
      ['Occupational Therapy with Children', 'Sylvia Rodger', 2018],
      ['Group Dynamics in Occupational Therapy', 'Marilyn Cole', 2018]
    ],
    websites: [
      ['World Federation of Occupational Therapists', 'https://www.wfot.org/', 'Global standards for occupational therapy'],
      ['PubMed Rehabilitation', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on rehabilitation and occupation']
    ],
    plan: [
      { title: 'Foundations of Occupation', description: 'Anatomy, physiology and the science of human occupation.', subjects: [
        ['Anatomy and Physiology for Rehabilitation', 3, 'Cells and tissues;Skeletal system;Muscle groups;Nervous system;Circulation', 'Structure supports movement;Organs work as systems;Nerves control movement', 'The hand has 27 bones;Red blood cells carry oxygen'],
        ['Introduction to Occupational Therapy', 3, 'History of the profession;Core values;Occupational roles;Ethics;Team work', 'Occupation gives life meaning;Client goals guide therapy;Ethics protect clients', 'Occupational therapy focuses on daily activities;Client-centered practice starts with listening'],
        ['Human Occupation and Activity Analysis', 3, 'Occupational science;Task analysis;Activity grading;Environment;Client factors', 'Tasks are broken into steps;Grading matches activity to ability;Environment shapes performance', 'Activity analysis identifies task demands;Adaptation changes the task not the person']
      ]},
      { title: 'Clinical Assessment', description: 'Assessment tools, kinesiology and developmental science.', subjects: [
        ['Kinesiology and Biomechanics', 4, 'Joint motion;Muscle function;Grip and reach;Posture;Wheelchair biomechanics', 'Joints roll and glide;Levers determine force;Posture affects function', 'The shoulder has the widest range of motion;Grip strength is measured with a dynamometer'],
        ['Occupational Performance Assessment', 4, 'Interviews;Standardized tests;Functional assessment;Documentation;Goal setting', 'Assessment guides treatment;Valid tools measure performance;Goals must be measurable', 'COPM measures client-perceived performance;Observation is the core assessment method'],
        ['Developmental Science and Pediatrics', 3, 'Milestones;Play development;Sensory processing;School participation;Family work', 'Children learn through play;Milestones follow a predictable order;Families shape development', 'Most children walk by 15 months;Play is the main occupation of childhood']
      ]},
      { title: 'Intervention and Rehabilitation', description: 'Physical, mental health and assistive technology interventions.', subjects: [
        ['Physical Rehabilitation Interventions', 4, 'Activities of daily living;Transfers;Falls prevention;Stroke rehabilitation;Orthopedics', 'Early activity supports recovery;Practice builds independence;Safety prevents falls', 'Many strokes affect one side of the body;Adaptive equipment supports daily independence', 'Practicum assessment (60%) + Written exam (40%)'],
        ['Mental Health and Psychosocial Practice', 3, 'Recovery model;Anxiety and depression;Cognitive strategies;Group work;Stigma', 'Routine supports mental health;Recovery focuses on strengths;Group work builds skills', 'Structured routine improves daily function;Therapeutic groups use shared activities'],
        ['Assistive Technology and Splinting', 3, 'Splint design;Wheelchairs;Communication devices;Home adaptation;Universal design', 'Assistive devices restore function;Splints must fit safely;Home adaptation reduces barriers', 'Splints must be checked for pressure areas;Ramps and rails reduce fall risk', 'Written exam (50%) + Practical project (50%)']
      ]},
      { title: 'Specialization and Practice', description: 'Evidence-based practice, clinical placement and professional development.', subjects: [
        ['Clinical Practice', 4, 'Case management;Treatment sessions;Progress notes;Interdisciplinary team;Reflection', 'Practice turns theory into skill;Feedback improves technique;Reflection builds reasoning', 'Each session starts with reassessment;Progress notes must be timely and objective', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Evidence-Based Practice and Research', 3, 'Study designs;Critical appraisal;Outcome measures;Guidelines;Research proposal', 'Evidence combines research and client values;Appraisal checks study quality;Guidelines summarize evidence', 'Randomized trials test effectiveness;Valid outcome measures track progress', 'Written exam (60%) + Literature review (40%)'],
        ['Professional Practice and Ethics', 3, 'Consent;Confidentiality;Record keeping;Boundaries;Advocacy', 'Consent protects client autonomy;Records are legal documents;Ethics guide hard choices', 'Confidentiality applies to all client data;Boundaries protect client and therapist']
      ]}
    ]
  },
  {
    id: 'medical-laboratory-diagnostics', name: 'Medical Laboratory Diagnostics', icon: '🧪', university: 'University of Sarajevo • University of Tuzla', group: 'medical',
    color: '#4a90d9', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in laboratory medicine, clinical biochemistry, hematology and microbiology.',
    prefix: 'lab',
    books: [
      ['Tietz Textbook of Clinical Chemistry and Molecular Diagnostics', 'Nader Rifai', 2022],
      ['Clinical Hematology Atlas', 'Bernadette Rodak', 2021],
      ['Bailey and Scott Diagnostic Microbiology', 'Patricia Tille', 2019],
      ['Clinical Immunology and Serology', 'Linda Stevens', 2020]
    ],
    websites: [
      ['IFCC Laboratory Medicine', 'https://www.ifcc.org/', 'International standards in clinical laboratory science'],
      ['PubMed Laboratory Medicine', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research database for diagnostics']
    ],
    plan: [
      { title: 'Basic Sciences', description: 'Chemistry, biology and anatomy that underpin laboratory diagnostics.', subjects: [
        ['General and Organic Chemistry', 3, 'Solutions;Acids and bases;Organic molecules;Reaction kinetics;Laboratory safety', 'pH controls reactions;Moles measure amount of substance;Safety rules prevent accidents', 'A pH below 7 is acidic;A mole contains Avogadro number of particles'],
        ['Human Anatomy and Physiology', 3, 'Cells and tissues;Blood;Kidneys;Liver;Endocrine system', 'Organs maintain homeostasis;Kidneys balance fluids;Liver metabolizes substances', 'Blood volume is about five liters;The kidney filters plasma to make urine'],
        ['Introduction to Laboratory Diagnostics', 3, 'Laboratory roles;Preanalytical phase;Sample types;Quality control;Bioethics', 'Most errors happen before testing;Correct sampling protects results;Quality control checks accuracy', 'Refrigerated samples slow degradation;Every sample needs two identifiers']
      ]},
      { title: 'Core Laboratory Methods', description: 'Analytical methods used in modern medical laboratories.', subjects: [
        ['Clinical Biochemistry', 4, 'Carbohydrates;Lipids;Proteins;Enzymes;Electrolytes', 'Enzyme levels show organ damage;Electrolytes control fluid balance;Reference ranges are age dependent', 'Elevated troponin points to heart injury;Glucose is measured in millimoles per liter', 'Written exam (60%) + Lab practical (40%)'],
        ['Hematology', 4, 'Blood cell formation;Red cell indices;White cell counting;Coagulation;Blood smear', 'Cell counts reflect health;Morphology helps diagnosis;Coagulation tests assess clotting', 'Hemoglobin carries oxygen in red cells;Normal platelet count is 150 to 450 times ten to the ninth per liter', 'Written exam (60%) + Microscopy exam (40%)'],
        ['Medical Microbiology', 4, 'Bacteria;Viruses;Fungi;Culture methods;Antimicrobial testing', 'Cultures identify pathogens;Antibiotic testing guides therapy;Asepsis prevents contamination', 'Gram stain divides bacteria by cell wall;Antibiograms show resistance patterns', 'Written exam (50%) + Lab practical (50%)']
      ]},
      { title: 'Advanced Diagnostics', description: 'Immunology, molecular diagnostics and quality management.', subjects: [
        ['Clinical Immunology and Serology', 4, 'Antigens and antibodies;Autoimmune tests;Allergy testing;ELISA;Immunofluorescence', 'Antibodies recognize specific antigens;Serology detects immune response;Titers show antibody levels', 'ELISA uses enzymes to create a color signal;Antinuclear antibodies appear in lupus', 'Written exam (60%) + Lab report (40%)'],
        ['Molecular Diagnostics', 3, 'DNA and RNA extraction;PCR;Sequencing;Genetic tests;Bioinformatics basics', 'PCR copies DNA in cycles;Primers define the target;Contamination ruins results', 'PCR doubles the target every cycle;Molecular tests detect low-level pathogens', 'Written exam (50%) + Practical project (50%)'],
        ['Quality Management in the Laboratory', 3, 'Quality control;Accreditation;Levey-Jennings charts;Audits;Equipment maintenance', 'Quality systems reduce errors;Control charts detect shifts;Accreditation proves standards', 'ISO 15189 sets standards for medical labs;Control rules detect analytical error']
      ]},
      { title: 'Clinical Practice and Thesis', description: 'Laboratory placement, transfusion medicine and research.', subjects: [
        ['Transfusion Medicine', 3, 'Blood groups;Cross matching;Blood components;Donor screening;Transfusion reactions', 'ABO and Rh define compatibility;Cross matching prevents reactions;Reactions need urgent response', 'Blood type O negative is the universal donor;Group and screen before transfusion'],
        ['Laboratory Practice and Research', 4, 'Work placement;Case interpretation;Research methods;Statistics;Scientific writing', 'Practice connects tests to patient care;Statistics validate findings;Ethics protect patients', 'Randomized designs test interventions;Reference intervals are set from healthy samples', 'Placement evaluation (60%) + Thesis (40%)'],
        ['Laboratory Management and Biobanking', 3, 'Sample storage;Biobank ethics;Inventory;Automation;Cost control', 'Biobanks preserve samples for research;Ethics guide sample use;Automation reduces errors', 'Rapid freezing preserves sample integrity;Consent defines sample use']
      ]}
    ]
  },
  {
    id: 'radiology-technology', name: 'Radiology Technology', icon: '🩻', university: 'University of Sarajevo • University of Tuzla', group: 'medical',
    color: '#5c6bc0', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in medical imaging, radiation safety, radiography and diagnostic technology.',
    prefix: 'rad',
    books: [
      ['Radiologic Science for Technologists', 'Stewart Bushong', 2021],
      ['Merrills Atlas of Radiographic Positioning', 'John Lampignano', 2020],
      ['MRI in Practice', 'Catherine Westbrook', 2018],
      ['Radiation Protection in Medical Radiography', 'Mary Alice Statkiewicz Sherer', 2017]
    ],
    websites: [
      ['International Society of Radiographers and Radiological Technologists', 'https://www.isrrt.org/', 'Global standards for radiology technology'],
      ['RadiologyInfo', 'https://www.radiologyinfo.org/', 'Patient and professional imaging information']
    ],
    plan: [
      { title: 'Science Foundations', description: 'Anatomy, physics and patient care basics.', subjects: [
        ['Anatomy and Physiology', 3, 'Skeletal system;Thoracic organs;Abdominal organs;Nervous system;Circulation', 'Anatomy guides positioning;Organs project over each other;Systems work together', 'The lungs sit in the thoracic cavity;The heart projects left of midline'],
        ['Physics of Medical Imaging', 3, 'X rays;Radiation units;Attenuation;Image receptors;Fluoroscopy', 'X rays penetrate tissue by density;Exposure depends on time and current;Collimation reduces dose', 'X rays are a form of electromagnetic radiation;Dose is measured in sieverts'],
        ['Patient Care and Communication', 3, 'Patient identification;Positioning comfort;Emergency care;Infection control;Consent', 'Trust improves imaging quality;Safety checks prevent mistakes;Clear instructions reduce motion', 'Two identifiers are required before every exam;Motion blurs the image']
      ]},
      { title: 'Core Imaging', description: 'Radiography, positioning and radiation safety.', subjects: [
        ['Radiographic Positioning I', 4, 'Chest radiography;Abdominal radiography;Extremities;Spine;Skull', 'Landmarks guide positioning;Beam alignment affects projection;Standard views answer specific questions', 'A chest X ray uses a PA view in adults;The ASIS is a key pelvic landmark', 'Written exam (50%) + Positioning practical (50%)'],
        ['Radiation Protection and Dosimetry', 4, 'Dose limits;ALARA principle;Shielding;Personnel monitoring;Regulations', 'ALARA keeps dose low;Shielding blocks radiation;Monitoring tracks exposure', 'Time distance and shielding reduce dose;Dosimeters record personal exposure', 'Written exam (60%) + Case study (40%)'],
        ['Digital Image Processing', 3, 'Resolution;Contrast;Window level;Artifacts;PACS', 'Windowing changes display contrast;Artifacts reduce diagnostic value;Proper processing preserves detail', 'High spatial resolution shows fine structures;PACS stores and shares images']
      ]},
      { title: 'Advanced Modalities', description: 'Computed tomography, magnetic resonance and ultrasound.', subjects: [
        ['Computed Tomography', 4, 'CTC physics;Contrast media;Helical scanning;Reconstruction;Dose optimization', 'CT measures attenuation;Reconstruction creates cross sections;Contrast boosts tissue differences', 'CT dose is higher than plain radiography;Hounsfield units measure tissue density', 'Written exam (60%) + Practical assessment (40%)'],
        ['Magnetic Resonance Imaging', 4, 'Magnetism;Pulse sequences;T1 and T2 contrast;Safety zones;Artifacts', 'Protons align in a strong field;Different sequences show different tissues;Metal is a safety risk', 'T1 shows anatomy brightly;T2 makes fluid bright', 'Written exam (60%) + Lab assessment (40%)'],
        ['Ultrasound and Nuclear Medicine', 3, 'Sound waves;Transducers;Doppler;Nuclear tracers;Gamma camera', 'Ultrasound needs contact and gel;Doppler measures blood flow;Tracers follow metabolic paths', 'Frequency trades depth for detail;Tracers emit gamma rays detected by cameras']
      ]},
      { title: 'Clinical Practice and Research', description: 'Hospital placement, patient safety and the final thesis.', subjects: [
        ['Clinical Placement', 4, 'Department rotation;Exam performance;Patient interaction;Documentation;Team work', 'Practice builds safe technique;Feedback improves image quality;Team work speeds care', 'Each exam starts with patient identification;Repeat exams must be justified', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Evidence-Based Practice', 3, 'Study designs;Critical appraisal;Imaging evidence;Guidelines;Audit', 'Evidence guides protocols;Audits improve quality;Guidelines reduce variation', 'Observational studies describe practice;Audits compare practice to standards', 'Written exam (60%) + Report (40%)'],
        ['Professional and Legal Issues', 3, 'Consent;Ethics;Radiation law;Confidentiality;Quality standards', 'Consent protects patient rights;Law sets radiation limits;Confidentiality protects records', 'Legal dose limits apply to the public;Records are legal documents']
      ]}
    ]
  },
  {
    id: 'optometry', name: 'Optometry', icon: '👁️', university: 'University of Sarajevo', group: 'medical',
    color: '#3f7fc1', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in eye care, vision science, refraction and contact lens practice.',
    prefix: 'opto',
    books: [
      ['Borish Clinical Refraction', 'William Benjamin', 2021],
      ['Clinical Optometry', 'Mark Rosenfield', 2019],
      ['Contact Lens Practice', 'Nathan Efron', 2018],
      ['Ocular Anatomy and Physiology', 'Al Lens', 2017]
    ],
    websites: [
      ['World Council of Optometry', 'https://worldcouncilofoptometry.info/', 'Global standards in eye and vision care'],
      ['PubMed Ophthalmology', 'https://pubmed.ncbi.nlm.nih.gov/', 'Research on vision science and eye disease']
    ],
    plan: [
      { title: 'Vision Science Foundations', description: 'Biology, optics and the anatomy of the eye.', subjects: [
        ['Ocular Anatomy and Physiology', 3, 'Cornea;Retina;Lens;Optic nerve;Tear film', 'The cornea bends light;The retina converts light to signals;Tear film protects the surface', 'The cornea provides most of the eye power;Rod cells work in dim light'],
        ['Geometrical Optics', 3, 'Lenses;Refraction;Mirrors;Prisms;Aberrations', 'Lenses converge or diverge light;Refraction follows Snell law;Prisms shift images', 'A convex lens converges light;Diopters measure lens power'],
        ['Introduction to Optometry', 3, 'Profession and roles;Eye care team;Ethics;Patient communication;Infection control', 'Optometry protects vision;Clear communication builds trust;Sterile work prevents infection', 'Optometrists detect both eye disease and refractive error;Regular eye exams detect glaucoma early']
      ]},
      { title: 'Refraction and Assessment', description: 'Clinical examination of the eye and vision.', subjects: [
        ['Clinical Refraction', 4, 'Subjective refraction;Objective refraction;Retinoscopy;Presbyopia;Binocular balance', 'Refraction finds the correcting lens;Retinoscopy estimates error;Binocular balance improves comfort', 'A retinoscope measures the red reflex;Presbyopia starts near age forty', 'Written exam (50%) + Practical exam (50%)'],
        ['Binocular Vision and Accommodation', 4, 'Accommodation;Convergence;Vergence;Strabismus;Amblyopia', 'The eyes move as a pair;Accommodation focuses near objects;Vergence keeps images fused', 'The near point of accommodation moves with age;Amblyopia needs early treatment', 'Written exam (60%) + Case report (40%)'],
        ['Ocular Pharmacology and Pathology', 4, 'Eye drops;Diagnostic drugs;Inflammation;Retinal disease;Glaucoma', 'Mydriatics dilate the pupil;Anti-inflammatory drugs reduce swelling;Early disease detection saves sight', 'Fluorescein stains corneal defects;Elevated pressure damages the optic nerve', 'Written exam (60%) + Lab report (40%)']
      ]},
      { title: 'Applied Optometry', description: 'Contact lenses, low vision and clinical specialties.', subjects: [
        ['Contact Lenses', 4, 'Lens materials;Fitting;Care systems;Complications;Orthokeratology', 'Lens fit affects comfort;Proper cleaning prevents infection;Oxygen supply protects the cornea', 'Soft lenses cover the whole cornea;Rigid lenses correct irregular astigmatism', 'Written exam (50%) + Practical exam (50%)'],
        ['Pediatric and Low Vision Care', 3, 'Child eye exams;Vision screening;Low vision aids;Rehabilitation;Cerebral visual impairment', 'Children need special tests;Aids restore daily function;Early support helps development', 'Vision screening is recommended before school age;Magnifiers support reading in low vision'],
        ['Ocular Disease and Imaging', 3, 'Slit lamp;Fundus examination;Optical coherence tomography;Visual fields;Referral', 'Imaging reveals hidden disease;Slit lamp shows anterior structures;Visual fields map sensitivity', 'OCT scans the retina in cross section;Visual field loss follows nerve damage']
      ]},
      { title: 'Practice and Thesis', description: 'Clinical training, evidence-based care and professional practice.', subjects: [
        ['Clinical Practice', 4, 'Eye examination;Refraction;Lens fitting;Patient education;Record keeping', 'Practice builds exam fluency;Records support follow up;Patient education improves compliance', 'Each exam starts with history and visual acuity;Clear notes support referrals', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Evidence-Based Practice', 3, 'Study designs;Critical appraisal;Clinical guidelines;Outcome measures;Audit', 'Evidence guides eye care;Appraisal checks study quality;Guidelines standardize care', 'Randomized trials test treatments;Audits measure compliance with standards', 'Written exam (60%) + Review (40%)'],
        ['Business and Ethics in Optometry', 3, 'Practice management;Pricing;Consent;Confidentiality;Professional law', 'Ethics protect patients;Clear consent defines care;Good management supports quality', 'Patient records are legal documents;Conflicts of interest must be disclosed']
      ]}
    ]
  },
  {
    id: 'midwifery', name: 'Midwifery', icon: '🤱', university: 'University of Sarajevo', group: 'medical',
    color: '#d06080', ects: 240,
    description: 'Faculty of Health Studies — 4-year programme (240 ECTS) in midwifery, pregnancy care, childbirth and newborn health.',
    prefix: 'midw',
    books: [
      ['Myles Textbook for Midwives', 'Jayne Marshall', 2020],
      ['Varneys Midwifery', 'Barbara Aucker', 2019],
      ['Physiology in Childbearing', 'Diane Fraser', 2019],
      ['The Midwife Guide to Key Conditions', 'Bridget Bradley', 2018]
    ],
    websites: [
      ['International Confederation of Midwives', 'https://www.internationalmidwives.org/', 'Global standards for midwifery education and practice'],
      ['WHO Maternal Health', 'https://www.who.int/health-topics/maternal-health', 'Guidance on safe pregnancy and childbirth']
    ],
    plan: [
      { title: 'Foundations of Midwifery', description: 'Anatomy, physiology and the midwife role.', subjects: [
        ['Anatomy and Physiology', 3, 'Cells and tissues;Reproductive system;Endocrine system;Circulation;Nervous system', 'Hormones control the cycle;Organs work as systems;Homeostasis maintains health', 'Ovulation follows a monthly cycle;The umbilical cord carries two arteries and one vein'],
        ['Introduction to Midwifery', 3, 'History of midwifery;Roles and scope;Ethics;Communication;Team work', 'Midwives support normal birth;Women are partners in care;Ethics protect mothers and babies', 'Midwifery is woman-centered care;Informed choice guides practice'],
        ['Health Communication and Ethics', 3, 'Active listening;Counseling;Informed consent;Confidentiality;Cultural care', 'Clear talk builds trust;Consent protects autonomy;Culture shapes care needs', 'Teach-back checks understanding;Records must be accurate and timely']
      ]},
      { title: 'Pregnancy and Antenatal Care', description: 'Care of the mother and baby during pregnancy.', subjects: [
        ['Antenatal Care', 4, 'Booking visit;Risk assessment;Routine screening;Nutrition;Birth planning', 'Early booking detects risk;Regular checks track growth;Education prepares parents', 'First visit confirms dates and risk;Folic acid prevents neural tube defects', 'Written exam (60%) + Case report (40%)'],
        ['Normal Labor and Birth', 4, 'Stages of labor;Fetal monitoring;Pain relief;Birth positions;Third stage', 'Labor has three stages;Monitoring detects distress;Active management reduces bleeding', 'Cervical dilation reaches ten centimeters;The third stage delivers the placenta', 'Written exam (50%) + Practical exam (50%)'],
        ['Neonatal Care', 4, 'Newborn adaptation;Thermal care;Breastfeeding;Jaundice;Newborn screening', 'Newborns adapt to air breathing;Warmth protects the baby;Early feeding supports health', 'Newborns lose weight in the first week;Jaundice needs monitoring', 'Written exam (60%) + Simulation assessment (40%)']
      ]},
      { title: 'Complex Care', description: 'Complications, high-risk pregnancy and obstetric emergencies.', subjects: [
        ['High-Risk Pregnancy', 4, 'Hypertension;Gestational diabetes;Preterm labor;Multiple pregnancy;Growth restriction', 'High-risk cases need close monitoring;Preterm labor needs early action;Diabetes affects growth', 'Preeclampsia shows high blood pressure and protein in urine;Preterm birth occurs before 37 weeks', 'Written exam (60%) + Case study (40%)'],
        ['Obstetric Emergencies', 4, 'Postpartum hemorrhage;Shoulder dystocia;Prolapsed cord;Eclampsia;Neonatal resuscitation', 'Rapid action saves lives;Team drills prepare responses;Clear protocols reduce errors', 'Cord prolapse needs urgent delivery;Magnesium sulfate treats eclampsia', 'Written exam (50%) + Simulation exam (50%)'],
        ['Perinatal Mental Health', 3, 'Postnatal depression;Anxiety;Birth trauma;Bonding;Counselling', 'Mental health affects bonding;Screening detects depression;Support reduces distress', 'Postnatal depression is common after birth;Direct questions encourage open talk']
      ]},
      { title: 'Practice and Research', description: 'Clinical placement, public health and the final thesis.', subjects: [
        ['Midwifery Clinical Practice', 4, 'Labor ward;Antenatal clinic;Postnatal ward;Community care;Documentation', 'Practice builds safe skills;Supervision supports learning;Reflection improves care', 'Handover shares key information;Each woman needs an individual plan', 'Supervisor evaluation (60%) + Portfolio (40%)'],
        ['Public Health and Family Planning', 3, 'Reproductive health;Contraception;Health promotion;Screening;Sexual health', 'Prevention protects families;Screening detects disease early;Education supports choice', 'Smoking and alcohol harm the fetus;Contraception counseling supports planning'],
        ['Evidence-Based Midwifery', 3, 'Study designs;Critical appraisal;Guidelines;Statistics;Research proposal', 'Evidence guides safe care;Appraisal checks study quality;Guidelines summarize research', 'Randomized trials test interventions;P values estimate chance of the result', 'Written exam (60%) + Thesis plan (40%)']
      ]}
    ]
  }
];
