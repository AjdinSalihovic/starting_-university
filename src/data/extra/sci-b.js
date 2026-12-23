export default [
  {
    id: 'biotechnology', name: 'Biotechnology', icon: '🧬', university: 'IUS • IBU • SSST',
    color: '#5ab08a', group: 'sciences-design', ects: 240,
    description: 'Faculty of Engineering and Natural Sciences — 4-year programme (240 ECTS) in molecular biology, bioprocess engineering and applied biotechnology.',
    prefix: 'biotech',
    books: [
      ['Molecular Biology of the Cell', 'Alberts et al.', 2022],
      ['Principles of Gene Manipulation and Genomics', 'Primrose and Twyman', 2016],
      ['Bioprocess Engineering Principles', 'Pauline Doran', 2012],
      ['Biochemistry', 'Berg, Tymoczko and Stryer', 2019]
    ],
    websites: [
      ['NCBI', 'https://www.ncbi.nlm.nih.gov/', 'Genomic databases and literature'],
      ['Nature Biotechnology', 'https://www.nature.com/nbt/', 'Biotechnology research news'],
      ['European Molecular Biology Laboratory', 'https://www.embl.org/', 'Molecular biology research and training']
    ],
    plan: [
      { title: 'Life Science Foundations', description: 'Biology, chemistry and maths that underpin biotechnology.', subjects: [
        ['General Biology and Genetics', 3, 'Cell biology;Genetics;DNA;Evolution;Microorganisms', 'Cells are life units;Genes carry information;Microbes are tools and targets of biotech', 'DNA replicates semi conservatively;Plasmids carry extra genes in bacteria'],
        ['General and Organic Chemistry', 3, 'Bonding;Reactions;Functional groups;Biomolecules;Solutions', 'Molecules interact through bonds;Functional groups define reactivity;pH affects biomolecules', 'Carbohydrates provide energy;Proteins are chains of amino acids'],
        ['Calculus and Statistics for Biology', 3, 'Functions;Derivatives;Probability;Statistical tests;Data analysis', 'Maths models biological systems;Statistics measures evidence;Data needs careful interpretation', 'Standard deviation measures spread;The t test compares two means']
      ]},
      { title: 'Molecular Biosciences', description: 'Biochemistry, microbiology and molecular biology techniques.', subjects: [
        ['Biochemistry', 4, 'Enzymes;Metabolism;Proteins;Nucleic acids;Energy', 'Enzymes lower activation energy;Metabolism stores and uses energy;Structure determines function', 'ATP is the energy currency of cells;Michaelis Menten describes enzyme kinetics', 'Written exam (70%) + Lab work (30%)'],
        ['Molecular Biology and Genetic Engineering', 4, 'DNA replication;Transcription;Translation;PCR;Cloning', 'DNA flows to RNA to protein;PCR amplifies DNA;Cloning copies genes', 'Restriction enzymes cut specific sequences;CRISPR edits genes precisely', 'Written exam (60%) + Lab report (40%)'],
        ['Microbiology and Cell Culture', 4, 'Microbial growth;Sterilization;Fermentation;Cell cultures;Contamination', 'Microbes grow under specific conditions;Sterile technique prevents contamination;Culture conditions affect yield', 'Lag log and stationary are growth phases;Autoclaving sterilizes with steam heat', 'Written exam (50%) + Lab practical (50%)']
      ]},
      { title: 'Bioprocess and Applications', description: 'Bioprocess engineering, bioinformatics and medical applications.', subjects: [
        ['Bioprocess Engineering', 4, 'Fermenters;Mass transfer;Sterilization;Downstream processing;Scale up', 'Scale up changes mixing and oxygen supply;Downstream processing purifies product;Sterilization prevents contamination', 'Dissolved oxygen limits aerobic fermentation;Batch and fed batch differ in feeding', 'Written exam (50%) + Process design (50%)'],
        ['Bioinformatics', 4, 'Sequence databases;Alignment;Phylogenetics;Genome analysis;Programming basics', 'Sequence similarity suggests function;Alignment compares sequences;Databases store biological data', 'BLAST searches similar sequences;The genetic code maps codons to amino acids', 'Written exam (40%) + Computer project (60%)'],
        ['Biotechnology Applications and Ethics', 3, 'Pharmaceuticals;Agriculture;Diagnostics;GMO regulation;Bioethics', 'Biotech serves medicine and food;Regulation manages risk;Ethics guides application', 'Recombinant insulin is made in bacteria;GMO rules differ by country']
      ]},
      { title: 'Specialization & Thesis', description: 'Bio-entrepreneurship, lab project and the final thesis.', subjects: [
        ['Applied Immunology and Diagnostics', 3, 'Immune system;Antibodies;ELISA;PCR diagnostics;Vaccines', 'Antibodies recognize specific molecules;Diagnostics detect disease markers;Vaccines train immunity', 'ELISA uses antibodies to detect targets;mRNA vaccines teach cells to make antigen'],
        ['Biotechnology Project', 4, 'Project planning;Lab work;Data analysis;Reporting;Lab safety', 'Projects follow protocols;Lab safety protects people;Reporting shares findings', 'Lab notebooks record every step;Controls validate results', 'Project report (60%) + Practical evaluation (40%)'],
        ['Biotechnology Thesis', 4, 'Topic selection;Literature review;Lab work;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'fine-arts', name: 'Fine Arts', icon: '🎨', university: 'UNSA • University of Sarajevo',
    color: '#d87a5a', group: 'sciences-design', ects: 240,
    description: 'Academy of Fine Arts — 4-year programme (240 ECTS) in painting, sculpture, graphic design and visual arts practice.',
    prefix: 'finearts',
    books: [
      ['Art History', 'Marilyn Stokstad', 2020],
      ['The Story of Art', 'E. H. Gombrich', 1995],
      ['Perspective Drawing Handbook', 'Joseph D’Amelio', 2018],
      ['Color Theory and Practice', 'Josef Albers', 2013]
    ],
    websites: [
      ['Google Arts and Culture', 'https://artsandculture.google.com/', 'Museum collections and art history'],
      ['Tate', 'https://www.tate.org.uk/', 'Modern and contemporary art resources'],
      ['MoMA Learning', 'https://www.moma.org/learn/', 'Art terms and artist study guides']
    ],
    plan: [
      { title: 'Foundations', description: 'Drawing, design basics and art history.', subjects: [
        ['Drawing and Composition', 3, 'Line;Contrast;Proportion;Perspective;Composition', 'Drawing trains observation;Proportion builds realism;Composition guides the eye', 'One point perspective uses a single vanishing point;Negative space shapes the subject'],
        ['Art History I', 3, 'Prehistoric art;Classical art;Medieval art;Renaissance;Baroque', 'Art reflects its culture;Styles evolve over time;Historical context explains artworks', 'The Renaissance revived classical forms;Baroque art emphasizes movement and emotion'],
        ['Design Fundamentals', 3, 'Elements of design;Color;Balance;Rhythm;Typography', 'Design organizes visual information;Color affects mood;Balance creates stability', 'Primary colors mix to make secondary colors;Contrast creates visual hierarchy', 'Portfolio (70%) + Exam (30%)']
      ]},
      { title: 'Studio Practice', description: 'Painting, sculpture and digital tools.', subjects: [
        ['Painting Studio', 4, 'Media;Color mixing;Brushwork;Layers;Figure painting', 'Paint layers build depth;Values matter more than colors;Brushwork shows expression', 'Glazing applies thin transparent layers;Opaque paint covers underpainting', 'Portfolio (70%) + Critique (30%)'],
        ['Sculpture and Three-Dimensional Form', 4, 'Sculpting methods;Materials;Form;Space;Installation', 'Form occupies space;Material shapes possibilities;Light changes perception', 'Casting copies a form;Armature supports sculpture during building', 'Portfolio (70%) + Critique (30%)'],
        ['Digital Tools for Artists', 3, 'Digital painting;Image editing;Typography;3D basics;Portfolio websites', 'Digital tools extend studio work;Layers support revision;Websites show portfolios', 'Resolution affects print quality;Vector images scale without loss']
      ]},
      { title: 'Advanced Studio', description: 'Contemporary art, printmaking and professional practice.', subjects: [
        ['Contemporary Art and Theory', 4, 'Modernism;Postmodernism;Conceptual art;Curatorship;Critique', 'Contemporary art questions ideas;Context changes meaning;Critique develops work', 'Readymade art uses everyday objects;Installation art creates an environment', 'Written exam (50%) + Essay (50%)'],
        ['Printmaking and Mixed Media', 4, 'Etching;Screen printing;Linocut;Collage;Mixed media', 'Printmaking multiplies images;Process affects result;Mixed media combines materials', 'Etching uses acid on metal plates;Screen printing pushes ink through mesh', 'Portfolio (70%) + Practical assessment (30%)'],
        ['Portfolio and Professional Practice', 3, 'Portfolio;Exhibition;Artist statement;Pricing;Contracts', 'Portfolios present work clearly;Exhibitions reach audiences;Contracts protect artists', 'An artist statement explains the work;Documentation records exhibition work']
      ]},
      { title: 'Graduation Project', description: 'Studio project, thesis and final exhibition.', subjects: [
        ['Art Education and Gallery Practice', 3, 'Art teaching;Gallery education;Curating;Audience;Public engagement', 'Education brings art to people;Galleries connect artists and audiences;Curating shapes meaning', 'Gallery labels give context;Hands on workshops build engagement'],
        ['Graduation Studio Project', 4, 'Concept;Research;Production;Presentation;Exhibition', 'Projects combine concept and skill;Research supports concept;Presentation completes work', 'A series of works shows consistency;Exhibition planning includes layout and lighting', 'Project portfolio (70%) + Public presentation (30%)'],
        ['Fine Arts Thesis', 4, 'Topic selection;Research;Studio work;Written analysis;Defense', 'A thesis links practice and theory;Methods must be clear;Honest analysis improves work', 'Theses usually take 6 to 9 months;Critiques improve quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
