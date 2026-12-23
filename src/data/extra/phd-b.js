export default [
  {
    id: 'phd-agriculture-food', name: 'PhD in Agriculture & Food Sciences', icon: '🌾', university: 'University of Sarajevo • University of Banja Luka',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Doctoral programme in Agriculture and Food Sciences — 3-year programme (180 ECTS) with advanced research and doctoral dissertation.',
    prefix: 'phdagri',
    books: [
      ['Plant Pathology', 'Agrios', 2020],
      ['Food Chemistry', 'Belitz, Grosch and Schieberle', 2019],
      ['Principles of Animal Nutrition', 'Guoyao Wu', 2020],
      ['Research Methods in Agriculture', 'Various authors', 2020]
    ],
    websites: [
      ['FAO', 'https://www.fao.org/', 'Food and agriculture data and guidance'],
      ['CGIAR', 'https://www.cgiar.org/', 'Agricultural research for development'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, statistics and scientific writing in agriculture and food.', subjects: [
        ['Research Methods in Agriculture and Food Science', 5, 'Study design;Field trials;Lab methods;Validation;Ethics', 'Good design makes findings reliable;Field trials test practice;Lab methods ensure quality', 'Randomization reduces bias;Controls isolate effects', 'Written exam (60%) + Proposal (40%)'],
        ['Biostatistics and Data Analysis', 5, 'Statistics;Experimental design;Regression;Software;Reporting', 'Statistics quantify evidence;Design controls variation;Reporting needs transparency', 'Randomized blocks reduce field variation;P values estimate chance results'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in crop science, food safety and sustainability.', subjects: [
        ['Advanced Crop Science and Plant Protection', 5, 'Plant physiology;Breeding;Pests;Diseases;Integrated management', 'Plant science improves yield;Integrated management protects crops;Resistance needs monitoring', 'Resistance genes defend plants;Integrated pest management combines methods', 'Written exam (50%) + Seminar (50%)'],
        ['Advanced Food Safety and Quality', 5, 'Pathogens;Toxins;Analysis;HACCP;Risk assessment', 'Food safety protects consumers;Analysis detects hazards;Risk assessment guides limits', 'HACCP prevents hazards;Mycotoxins contaminate grains'],
        ['Sustainable Food Systems and Climate', 4, 'Food systems;Sustainability;Climate impact;Value chains;Policy', 'Food systems link farm to table;Climate affects production;Policy shapes sustainability', 'Life cycle assessment measures environmental impact;Food loss reduces availability', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Agriculture and Food Sciences', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  },
  {
    id: 'phd-forestry', name: 'PhD in Forestry Sciences', icon: '🌲', university: 'University of Sarajevo • University of Banja Luka',
    color: '#3d7a4a', group: 'phd', ects: 180,
    description: 'Faculty of Forestry — 3-year doctoral programme (180 ECTS) in forest ecology, management, wood science and conservation.',
    prefix: 'phdforest',
    books: [
      ['Forest Management', 'Various authors', 2020],
      ['Forest Ecology', 'Kimmins', 2019],
      ['Wood Science and Technology', 'Various authors', 2019],
      ['Silviculture', 'Various authors', 2020]
    ],
    websites: [
      ['FAO Forestry', 'https://www.fao.org/forestry/', 'Global forest data and policy'],
      ['European Forest Institute', 'https://efi.int/', 'Forest research and policy'],
      ['IUCN', 'https://www.iucn.org/', 'Conservation science and standards']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, forest ecology and scientific writing.', subjects: [
        ['Methods in Forest Research', 5, 'Sampling;Inventory;Remote sensing;Experiments;Ethics', 'Forest research needs careful sampling;Inventory measures forest resources;Remote sensing covers large areas', 'Plots estimate stand volume;Random sampling reduces bias', 'Written exam (60%) + Proposal (40%)'],
        ['Forest Ecology and Climate', 5, 'Forest ecosystems;Carbon;Disturbance;Biodiversity;Climate change', 'Forests cycle carbon and water;Disturbance shapes structure;Climate shifts species ranges', 'Forests are carbon sinks;Natural regeneration depends on seed sources', 'Written exam (50%) + Seminar (50%)'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in forest management, wood science and conservation.', subjects: [
        ['Advanced Silviculture and Forest Management', 5, 'Regeneration;Thinning;Harvest planning;Growth models;Certification', 'Silviculture shapes future forests;Thinning controls growth;Certification proves sustainable management', 'Shelterwood leaves seed trees;Sustained yield balances harvest and growth', 'Written exam (50%) + Seminar (50%)'],
        ['Wood Science and Technology', 5, 'Wood anatomy;Properties;Drying;Treatment;Products', 'Wood structure determines properties;Drying prevents defects;Treatment improves durability', 'Heartwood is more durable than sapwood;Moisture content affects strength', 'Written exam (50%) + Lab work (50%)'],
        ['Forest Protection and Biodiversity Conservation', 4, 'Insects;Diseases;Fire;Protected areas;Monitoring', 'Pests and fire damage forests;Protected areas conserve biodiversity;Monitoring detects change', 'Bark beetles attack stressed trees;Firebreaks slow fire spread', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Forestry', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  }
];
