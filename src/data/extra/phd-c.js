export default [
  {
    id: 'phd-chemistry-biology', name: 'PhD in Chemistry & Biology', icon: '🧪', university: 'University of Sarajevo • University of Tuzla',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Doctoral programme in Chemistry and Biology — 3-year programme (180 ECTS) with advanced research and doctoral dissertation.',
    prefix: 'phdchembio',
    books: [
      ['Chemistry: The Central Science', 'Brown et al.', 2018],
      ['Molecular Biology of the Cell', 'Alberts et al.', 2022],
      ['Advanced Organic Chemistry', 'Carey and Sundberg', 2019],
      ['Biochemistry', 'Berg, Tymoczko and Stryer', 2019]
    ],
    websites: [
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database'],
      ['Nature Chemistry', 'https://www.nature.com/nchem/', 'Chemistry research news'],
      ['NCBI', 'https://www.ncbi.nlm.nih.gov/', 'Genomic databases and literature']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, advanced analysis and scientific writing.', subjects: [
        ['Advanced Research Methods in Chemistry and Biology', 5, 'Experimental design;Analytical techniques;Validation;Data integrity;Ethics', 'Good design makes findings reliable;Validation proves methods;Integrity sustains trust', 'Controls isolate effects;Replication confirms results', 'Written exam (60%) + Proposal (40%)'],
        ['Advanced Analytical and Spectroscopic Methods', 5, 'NMR;Mass spectrometry;Chromatography;Spectroscopy;Structural analysis', 'Spectroscopy reveals molecular structure;Chromatography separates mixtures;Mass spectrometry identifies molecules', 'NMR measures nuclear environments;Mass to charge ratio identifies ions', 'Written exam (50%) + Lab work (50%)'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in molecular science, biochemistry and genetics.', subjects: [
        ['Advanced Molecular Biology and Genetics', 5, 'Gene expression;Genomics;Gene editing;Epigenetics;Model organisms', 'Genes control cell function;Editing changes genomes;Epigenetics regulates expression', 'CRISPR edits specific DNA sequences;Epigenetic marks affect gene activity', 'Written exam (50%) + Seminar (50%)'],
        ['Advanced Biochemistry and Enzymology', 5, 'Enzyme kinetics;Metabolic regulation;Protein structure;Signaling;Inhibition', 'Enzymes speed reactions;Regulation controls pathways;Structure determines function', 'Michaelis constant measures affinity;Competitive inhibitors raise apparent Km', 'Written exam (50%) + Seminar (50%)'],
        ['Synthetic and Materials Chemistry', 4, 'Synthesis;Functional materials;Polymers;Catalysis;Characterization', 'Synthesis builds new molecules;Materials have structure related properties;Catalysts speed reactions', 'Polymers are long chain molecules;Catalysts lower activation energy', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Chemistry and Biology', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  },
  {
    id: 'phd-architecture', name: 'PhD in Architecture', icon: '🏛️', university: 'UNSA • University of Sarajevo',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Faculty of Architecture — 3-year doctoral programme (180 ECTS) in architectural theory, urbanism, heritage and sustainable design.',
    prefix: 'phdarch',
    books: [
      ['Architecture: Form, Space, and Order', 'Francis D. K. Ching', 2020],
      ['The Architecture of the City', 'Aldo Rossi', 2018],
      ['Sustainable Design', 'Various authors', 2020],
      ['History of Architecture', 'Various authors', 2019]
    ],
    websites: [
      ['ArchDaily', 'https://www.archdaily.com/', 'Architecture projects and news'],
      ['UNESCO World Heritage', 'https://whc.unesco.org/', 'Heritage sites and standards'],
      ['Dezeen', 'https://www.dezeen.com/', 'Design and architecture magazine']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Research methods, architectural theory and scientific writing.', subjects: [
        ['Research Methods in Architecture and Urbanism', 5, 'Design research;Case studies;Surveys;Mapping;Ethics', 'Design research links theory and practice;Case studies explain projects;Mapping reveals urban patterns', 'Case study protocols improve rigor;Triangulation increases confidence in results', 'Written exam (60%) + Proposal (40%)'],
        ['Architectural Theory and Criticism', 5, 'Modernism;Postmodernism;Critical theory;Phenomenology;Contemporary debates', 'Theory frames design thinking;Criticism interprets works;Context shapes architecture', 'Modernism favored function and form;Phenomenology studies experience of space', 'Written exam (50%) + Seminar (50%)'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in urbanism, heritage and sustainable design.', subjects: [
        ['Urbanism and Sustainable Cities', 5, 'Urban morphology;Density;Mobility;Public space;Climate', 'Cities shape daily life;Density affects sustainability;Public space builds community', 'Compact cities reduce car dependence;Urban heat islands raise temperatures', 'Written exam (50%) + Seminar (50%)'],
        ['Architectural Heritage and Conservation', 5, 'Heritage values;Conservation principles;Reconstruction;Adaptive reuse;Legislation', 'Heritage carries cultural value;Conservation preserves fabric;Adaptive reuse gives new life', 'Authenticity guides conservation;Minimum intervention is a core principle', 'Written exam (50%) + Seminar (50%)'],
        ['Digital Design and Building Performance', 4, 'Parametric design;BIM;Simulation;Energy performance;Digital fabrication', 'Digital tools test designs;Simulation predicts performance;Fabrication connects model and build', 'BIM coordinates design data;Energy simulation estimates consumption', 'Written exam (50%) + Project (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Architecture', 12, 'Independent research;Design or analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  }
];
