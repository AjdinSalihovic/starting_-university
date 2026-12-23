export default [
  {
    id: 'phd-pharmacy', name: 'PhD in Pharmaceutical Sciences', icon: '💊', university: 'University of Sarajevo • University of Tuzla',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Doctoral programme in Pharmaceutical Sciences — 3-year programme (180 ECTS) with advanced research, seminars and doctoral dissertation.',
    prefix: 'phdpharm',
    books: [
      ['Remington: The Science and Practice of Pharmacy', 'Adeboye Adejare', 2020],
      ['Goodman and Gilman’s The Pharmacological Basis of Therapeutics', 'Brunton et al.', 2018],
      ['Pharmaceutical Research Methods', 'Various authors', 2020],
      ['Biopharmaceutics and Clinical Pharmacokinetics', 'Rowland and Tozer', 2019]
    ],
    websites: [
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database'],
      ['European Medicines Agency', 'https://www.ema.europa.eu/', 'Drug approvals and safety data'],
      ['Web of Science', 'https://www.webofscience.com/', 'Citation index for research']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Advanced methods, statistics and scientific writing for pharmaceutical research.', subjects: [
        ['Advanced Research Methods in Pharmaceutical Sciences', 5, 'Research design;Experiments;Analytical methods;Validation;Ethics', 'Good design makes findings reliable;Validation proves methods;Ethics protects participants', 'Controls isolate the studied effect;Replication confirms results', 'Written exam (60%) + Research proposal (40%)'],
        ['Advanced Biostatistics and Data Analysis', 5, 'Study design;Statistical models;Meta analysis;Software;Reporting', 'Statistics quantifies evidence;Models test hypotheses;Reporting needs transparency', 'Randomization reduces bias;Meta analysis pools studies'],
        ['Scientific Writing and Research Ethics', 4, 'Literature search;Paper structure;Citation;Peer review;Research integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Abstracts summarize aim method results and conclusion;Plagiarism violates research integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in drug discovery, delivery and clinical pharmacy.', subjects: [
        ['Drug Discovery and Development', 5, 'Target identification;Lead optimization;Preclinical testing;Clinical trials;Regulation', 'Discovery moves from target to patient;Preclinical safety guides trials;Regulation protects patients', 'Phase I studies safety in healthy volunteers;Bioavailability measures absorbed drug', 'Written exam (50%) + Seminar (50%)'],
        ['Advanced Drug Delivery and Nanomedicine', 5, 'Nanocarriers;Targeted delivery;Biomaterials;Formulation;Toxicology', 'Delivery systems control drug fate;Targeting improves therapy;Nanomaterials need safety testing', 'Liposomes encapsulate drugs;Extended release improves adherence'],
        ['Clinical Pharmacy and Pharmacotherapy Research', 4, 'Evidence based therapy;Pharmacovigilance;Medication safety;Outcomes research', 'Evidence guides therapy;Adverse events need monitoring;Outcomes research measures value', 'Pharmacovigilance detects rare adverse effects;Medication reviews prevent harm', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar and Research Methodology', 4, 'Research question;Literature review;Methodology;Data;Presentations', 'A clear question guides research;Reviews position the work;Presentations sharpen ideas', 'Seminars test arguments early;Feedback improves research design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Pharmaceutical Sciences', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  },
  {
    id: 'phd-dentistry', name: 'PhD in Dental Medicine', icon: '🦷', university: 'University of Sarajevo',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Doctoral programme in Dental Medicine — 3-year programme (180 ECTS) with specialized research and doctoral dissertation.',
    prefix: 'phddent',
    books: [
      ['Cohen’s Pathways of the Pulp', 'Hargreaves and Cohen', 2020],
      ['Clinical Periodontology', 'Newman et al.', 2019],
      ['Contemporary Fixed Prosthodontics', 'Rosenstiel, Land and Fujimoto', 2016],
      ['Evidence Based Dentistry', 'Various authors', 2020]
    ],
    websites: [
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database'],
      ['International Association for Dental Research', 'https://www.iadr.org/', 'Dental research news'],
      ['Cochrane Oral Health', 'https://oralhealth.cochrane.org/', 'Systematic reviews in dentistry']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, statistics and scientific writing in dentistry.', subjects: [
        ['Research Methods in Dental Medicine', 5, 'Study design;Clinical research;Lab research;Validity;Ethics', 'Good design makes results trustworthy;Clinical research needs careful sampling;Ethics protect patients', 'Randomized trials reduce bias;Controls isolate treatment effects', 'Written exam (60%) + Proposal (40%)'],
        ['Advanced Statistics for Dental Research', 5, 'Statistics;Regression;Survival;Sampling;Software', 'Statistics quantify evidence;Regression models relationships;Sampling affects validity', 'Survival analysis models time to event;Confidence intervals show precision'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in oral disease, biomaterials and clinical dentistry.', subjects: [
        ['Advanced Oral Pathology and Medicine', 5, 'Oral lesions;Head and neck disease;Diagnostics;Molecular markers;Treatment', 'Pathology explains disease;Diagnostics guide treatment;Markers predict behavior', 'Biopsy confirms diagnosis;Oral cancer risk factors include tobacco and alcohol', 'Written exam (50%) + Seminar (50%)'],
        ['Biomaterials and Regenerative Dentistry', 5, 'Materials;Biocompatibility;Implants;Tissue engineering;Bone regeneration', 'Materials must be compatible with tissue;Regeneration restores function;Implants need good bone support', 'Titanium is biocompatible;Osseointegration anchors implants'],
        ['Advanced Clinical Dentistry Research', 4, 'Clinical trials;Outcome measures;Evidence synthesis;Practice research', 'Evidence guides clinical choices;Outcome measures track treatment;Synthesis summarizes studies', 'Randomized controlled trials give strong evidence;Systematic reviews pool results', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Dental Medicine', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  },
  {
    id: 'phd-veterinary', name: 'PhD in Veterinary Sciences', icon: '🐾', university: 'University of Sarajevo',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Doctoral programme in Veterinary Sciences — 3-year programme (180 ECTS) with advanced research in animal health and doctoral dissertation.',
    prefix: 'phdvet',
    books: [
      ['Veterinary Medicine: Diseases of Cattle, Horses, Sheep, Pigs and Goats', 'Constable et al.', 2017],
      ['Veterinary Epidemiology', 'Michael Thrusfield', 2018],
      ['Veterinary Pathology', 'Zachary and McGavin', 2020],
      ['Animal Welfare', 'Various authors', 2019]
    ],
    websites: [
      ['World Organisation for Animal Health', 'https://www.woah.org/', 'Global animal health standards'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database'],
      ['VetFolio', 'https://www.vetfolio.com/', 'Veterinary education library']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, epidemiology and scientific writing in veterinary science.', subjects: [
        ['Veterinary Research Methods', 5, 'Study design;Clinical research;Lab methods;Validity;Ethics', 'Good design makes findings reliable;Lab standards ensure quality;Ethics protect animals and people', 'Control groups isolate effects;Replication confirms results', 'Written exam (60%) + Proposal (40%)'],
        ['Veterinary Epidemiology and Statistics', 5, 'Disease frequency;Outbreak investigation;Risk;Statistical analysis;Surveillance', 'Epidemiology studies disease in populations;Surveillance tracks outbreaks;Risk assessment quantifies threats', 'Incidence measures new cases;Prevalence measures existing cases'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in animal disease, public health and welfare.', subjects: [
        ['Advanced Infectious Diseases of Animals', 5, 'Zoonoses;Emerging diseases;Diagnostics;Vaccines;Control', 'Zoonoses link animal and human health;Diagnostics guide control;Vaccines prevent outbreaks', 'One Health links human animal and environment health;Ring vaccination controls outbreaks', 'Written exam (50%) + Seminar (50%)'],
        ['Veterinary Public Health and Food Safety', 5, 'Foodborne pathogens;Residues;Inspection;Risk analysis;Surveillance', 'Food safety protects consumers;Risk analysis guides policy;Inspection verifies hygiene', 'HACCP prevents food hazards;Withdrawal periods protect residues'],
        ['Animal Welfare and Behaviour Research', 4, 'Welfare assessment;Behaviour;Stress;Ethics;Legislation', 'Welfare science measures animal state;Behaviour indicates welfare;Legislation sets standards', 'Five freedoms define welfare needs;Stereotypic behaviour indicates poor welfare', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Veterinary Sciences', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  }
];
