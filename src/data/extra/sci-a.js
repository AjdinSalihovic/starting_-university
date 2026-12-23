export default [
  {
    id: 'natural-sciences', name: 'Natural Sciences & Mathematics', icon: '🔭', university: 'UNSA • University of Sarajevo',
    color: '#6a9ed8', group: 'sciences-design', ects: 240,
    description: 'Faculty of Natural Sciences and Mathematics — 4-year programme (240 ECTS) in biology, chemistry, physics and mathematics.',
    prefix: 'natsci',
    books: [
      ['Campbell Biology', 'Urry et al.', 2020],
      ['Chemistry: The Central Science', 'Brown et al.', 2018],
      ['University Physics', 'Young and Freedman', 2019],
      ['Calculus', 'James Stewart', 2020]
    ],
    websites: [
      ['Khan Academy Science', 'https://www.khanacademy.org/science', 'Free lessons in science and maths'],
      ['PhET Simulations', 'https://phet.colorado.edu/', 'Interactive science simulations'],
      ['Nature', 'https://www.nature.com/', 'Research news and papers']
    ],
    plan: [
      { title: 'Foundations', description: 'Calculus, physics and chemistry that support all natural sciences.', subjects: [
        ['Calculus I', 4, 'Limits;Derivatives;Applications of derivatives;Integrals;Theorems', 'Calculus describes change;Derivatives measure rate of change;Integrals sum continuous quantities', 'The fundamental theorem links derivatives and integrals;A derivative is zero at local extremes', 'Written exam (80%) + Homeworks (20%)'],
        ['General Chemistry', 4, 'Atomic structure;Bonding;Stoichiometry;Solutions;Thermochemistry', 'Atoms bond to reach stable states;Moles count particles;Energy changes drive reactions', 'Avogadro number is 6.02 times 10 to the 23;Oxidation is loss of electrons'],
        ['General Physics I', 4, 'Kinematics;Dynamics;Energy;Momentum;Rotation', 'Forces change motion;Energy is conserved;Momentum is conserved in collisions', 'Newton second law states force equals mass times acceleration;Work equals force times distance']
      ]},
      { title: 'Core Sciences', description: 'Biology, organic chemistry and modern physics.', subjects: [
        ['Cell Biology and Genetics', 4, 'Cell structure;Mitosis;Meiosis;Mendelian genetics;DNA', 'Cells are the unit of life;DNA carries genetic information;Genes pass traits to offspring', 'Mitosis makes identical cells;Meiosis halves chromosome number', 'Written exam (70%) + Lab work (30%)'],
        ['Organic Chemistry', 4, 'Hydrocarbons;Functional groups;Reactions;Stereochemistry;Spectroscopy', 'Structure determines reactivity;Functional groups define reactions;Stereochemistry affects activity', 'Alkanes are saturated hydrocarbons;SP3 carbon is tetrahedral', 'Written exam (70%) + Lab work (30%)'],
        ['General Physics II', 4, 'Electricity;Magnetism;Circuits;Waves;Optics', 'Charge creates electric fields;Current creates magnetic fields;Waves transfer energy', 'Ohm law relates voltage current and resistance;Coulomb law gives force between charges']
      ]},
      { title: 'Advanced Studies', description: 'Evolution, ecology, physical chemistry and analysis.', subjects: [
        ['Evolution and Ecology', 4, 'Natural selection;Speciation;Ecosystems;Population dynamics;Biodiversity', 'Natural selection adapts populations;Ecosystems recycle energy and matter;Populations grow until limited', 'Fitness measures reproductive success;Energy flows and matter cycles in ecosystems', 'Written exam (60%) + Field or lab report (40%)'],
        ['Physical Chemistry', 4, 'Thermodynamics;Kinetics;Equilibrium;Electrochemistry;Quantum basics', 'Energy and entropy govern reactions;Kinetics measures speed;Equilibrium balances forward and reverse rates', 'Gibbs energy predicts spontaneity;Activation energy limits reaction rate'],
        ['Analytical Chemistry', 3, 'Titration;Spectroscopy;Chromatography;Error analysis;Lab techniques', 'Analysis identifies and measures substances;Precision and accuracy differ;Calibration is essential', 'pH is negative log of proton concentration;Chromatography separates by interactions']
      ]},
      { title: 'Specialization & Thesis', description: 'Mathematics, research methods and the final thesis.', subjects: [
        ['Linear Algebra and Statistics', 4, 'Matrices;Vector spaces;Eigenvalues;Probability;Hypothesis testing', 'Matrices represent linear maps;Eigenvalues reveal invariant directions;Statistics measures uncertainty', 'Determinant zero means no inverse;A p value estimates chance under the null hypothesis'],
        ['Research Methods and Scientific Writing', 3, 'Literature search;Experimental design;Data analysis;Writing;Ethics', 'Good design makes results trustworthy;Writing shares findings;Ethics protects science and people', 'Control groups isolate the effect of a treatment;Peer review checks quality'],
        ['Natural Sciences Thesis', 4, 'Topic selection;Literature review;Experiment;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'agriculture', name: 'Agriculture & Food Sciences', icon: '🌾', university: 'University of Sarajevo • University of Banja Luka',
    color: '#7aa84a', group: 'sciences-design', ects: 240,
    description: 'Faculty of Agriculture and Food Sciences — 4-year programme (240 ECTS) in crop production, animal science, food technology and rural development.',
    prefix: 'agri',
    books: [
      ['Principles of Crop Production', 'George Acquaah', 2018],
      ['Animal Science and Industry', 'Merck Veterinary Manual contributors', 2020],
      ['Food Science and Technology', 'Geoffrey Campbell-Platt', 2017],
      ['Soil Science and Management', 'Edward Plaster', 2018]
    ],
    websites: [
      ['FAO', 'https://www.fao.org/', 'Food and agriculture data and guidance'],
      ['European Food Safety Authority', 'https://www.efsa.europa.eu/', 'Food safety science and risk assessment'],
      ['CGIAR', 'https://www.cgiar.org/', 'Agricultural research for development']
    ],
    plan: [
      { title: 'Agricultural Foundations', description: 'Biology, soil and chemistry for agriculture and food production.', subjects: [
        ['Botany and Plant Biology', 3, 'Plant cells;Photosynthesis;Plant organs;Reproduction;Growth', 'Plants convert sunlight into food;Photosynthesis stores energy;Plant structure supports function', 'Chlorophyll absorbs red and blue light;Stomata control gas exchange'],
        ['Soil Science', 3, 'Soil texture;Soil structure;Soil pH;Nutrients;Soil water', 'Soil supports plant growth;Texture affects water and air;pH controls nutrient availability', 'Clay holds more water than sand;Humus improves soil structure'],
        ['Chemistry for Agriculture', 3, 'Elements and compounds;Solutions;Acids and bases;Fertilizers;Pesticides', 'Chemistry explains nutrient cycles;Fertilizers supply nutrients;Pesticides need safe use', 'Nitrogen phosphorus and potassium are key nutrients;pH affects nutrient solubility']
      ]},
      { title: 'Crop and Animal Science', description: 'Growing crops and raising farm animals in practice.', subjects: [
        ['Crop Production', 4, 'Cereal crops;Vegetables;Irrigation;Weed control;Harvest', 'Crops need water nutrients and light;Rotation protects soil health;Timely harvest preserves quality', 'Crop rotation breaks pest cycles;Cereals are the main staple food', 'Written exam (50%) + Field practical (50%)'],
        ['Animal Science and Husbandry', 4, 'Feeding;Breeding;Housing;Health;Welfare', 'Balanced feed supports growth;Breeding improves traits;Good housing prevents disease', 'Feed conversion ratio measures feed use;Ruminants digest forage with rumen microbes', 'Written exam (50%) + Practical report (50%)'],
        ['Plant Protection', 3, 'Pests;Diseases;Weeds;Integrated pest management;Biological control', 'Pests reduce yield;Integrated management combines methods;Biological control uses natural enemies', 'IPM prioritizes prevention and monitoring;Economic threshold guides spraying']
      ]},
      { title: 'Food and Agro-economics', description: 'Food processing, quality and farm business management.', subjects: [
        ['Food Technology and Processing', 4, 'Preservation;Thermal processing;Fermentation;Packaging;Quality control', 'Processing extends shelf life;Heat destroys microbes;Fermentation changes and preserves food', 'Pasteurization reduces pathogens;Water activity predicts microbial growth', 'Written exam (50%) + Lab practical (50%)'],
        ['Food Safety and Quality', 4, 'Hygiene;HACCP;Microbiology;Standards;Traceability', 'Safe food protects consumers;HACCP prevents hazards;Traceability enables recalls', 'HACCP stands for hazard analysis critical control points;Pathogens include Salmonella and Listeria'],
        ['Agricultural Economics and Management', 3, 'Farm budgeting;Costs;Markets;Subsidies;Rural development', 'Farm budgets guide decisions;Markets set prices;Support policies shape farming', 'Gross margin equals income minus variable costs;Elasticity helps predict demand changes']
      ]},
      { title: 'Practice & Thesis', description: 'Farm practice, entrepreneurship and the final thesis.', subjects: [
        ['Sustainable Agriculture', 3, 'Organic farming;Soil conservation;Water management;Agroecology;Biodiversity', 'Sustainability protects future production;Organic farming limits synthetic inputs;Agroecology uses ecological principles', 'Crop residues protect topsoil;Legumes fix nitrogen'],
        ['Agricultural Practical Training', 4, 'Farm practice;Field work;Machinery;Animal care;Record keeping', 'Practice builds farming skills;Records improve management;Machinery saves labor', 'Farm records track costs and yields;Calibration sets equipment for correct rates', 'Portfolio (60%) + Supervisor evaluation (40%)'],
        ['Agriculture Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Data needs honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
