// ═══════════════════════════════════════════════════════════════════════════════
// Genetics and Bioengineering — 4-Year Bachelor Program
// Inspired by International Burch University, Sarajevo
// 240 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const BIOENG_CURRICULUM = {
  1: {
    title: "Foundation Sciences",
    subtitle: "Year 1 — Building Blocks of Biology & Chemistry",
    description: "Master the fundamental principles of biology, chemistry, mathematics, and physics that form the scientific foundation for genetics and bioengineering.",
    credits: 60,
    survivalTips: [
      "Biology and chemistry are cumulative — don't fall behind in the first semester",
      "Master molecular-level thinking early — everything builds on it",
      "Lab skills matter as much as theory — practice technique and safety",
      "Start reading scientific papers in Year 1 — it's a skill you'll need constantly",
      "Math and physics seem disconnected but they underpin everything in bioengineering"
    ],
    subjects: [
      {
        id: "general-biology",
        name: "General Biology",
        nameLatin: "Biologia Generalis",
        semester: 1,
        credits: 7,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 8,
        description: "Comprehensive introduction to biological sciences — cell structure, metabolism, genetics fundamentals, evolution, ecology, and diversity of life.",
        whyItMatters: "General biology provides the conceptual framework for understanding every other subject in this program. Without a solid grasp of cell biology and genetics basics, advanced topics become impossible.",
        examFormat: "Written exam (50%) + Lab reports (25%) + Oral exam (25%)",
        hours: { lecture: 4, practice: 2, lab: 2 },
        topics: [
          "Cell structure and organelles",
          "Cell membrane and transport",
          "Enzymes and metabolism basics",
          "DNA, RNA, and protein synthesis",
          "Cell division — mitosis and meiosis",
          "Mendelian genetics basics",
          "Evolution and natural selection",
          "Biodiversity and classification",
          "Ecology fundamentals",
          "Scientific method in biology"
        ],
        topicDetails: {
          "Cell structure and organelles": "Prokaryotic vs eukaryotic cells. Key organelles: nucleus, mitochondria, ER, Golgi apparatus, ribosomes, lysosomes, chloroplasts. Cytoskeleton components.",
          "Cell membrane and transport": "Fluid mosaic model. Phospholipid bilayer. Passive transport (diffusion, osmosis, facilitated). Active transport. Endocytosis and exocytosis.",
          "DNA, RNA, and protein synthesis": "Central dogma: DNA → RNA → Protein. Replication, transcription, translation. Codon table. Post-transcriptional modifications.",
          "Cell division — mitosis and meiosis": "Cell cycle phases (G1, S, G2, M). Mitosis stages. Meiosis I and II. Chromosomal crossover. Significance of each for growth vs reproduction."
        },
        keyConcepts: [
          "Cell theory — all living things are made of cells",
          "Central dogma of molecular biology: DNA → RNA → Protein",
          "Evolution by natural selection drives biodiversity",
          "Homeostasis maintains internal stability",
          "Energy flow through ecosystems follows thermodynamic laws"
        ],
        highYieldFacts: [
          "Mitochondria have their own DNA (maternal inheritance) — basis of mitochondrial genetics",
          "Ribosomes translate mRNA into proteins — 80S in eukaryotes, 70S in prokaryotes",
          "Meiosis creates genetic diversity through crossing over and independent assortment",
          "The human genome contains ~20,000-25,000 protein-coding genes",
          "Enzyme activity depends on temperature, pH, and substrate concentration"
        ],
        mnemonics: [
          { term: "Organelle Functions", mnemonic: "Nucleus = brain (DNA). Mitochondria = power plant (ATP). ER = factory. Golgi = post office. Lysosome = garbage disposal. Ribosome = protein assembler" },
          { term: "Mitosis Phases", mnemonic: "PMAT — Prophase (chromosomes condense), Metaphase (align middle), Anaphase (pull apart), Telophase (new nuclei)" },
          { term: "Central Dogma", mnemonic: "DNA → RNA → Protein — 'Do Right, Produce'" }
        ],
        practicalSkills: [
          "Microscope use and slide preparation",
          "Aseptic technique in the lab",
          "Measuring pH, temperature, and concentration",
          "Basic biological drawing and documentation",
          "Reading and interpreting biological data"
        ],
        learningOutcomes: [
          "Describe cell structure and function of major organelles",
          "Explain the processes of DNA replication, transcription, and translation",
          "Apply Mendelian principles to predict inheritance patterns",
          "Understand evolutionary mechanisms and biodiversity",
          "Practice safe laboratory techniques"
        ],
        clinicalCorrelation: "Understanding cell biology is essential for genetic engineering — knowing how cells work lets you manipulate them for therapeutic and industrial purposes.",
        studyTips: [
          "Use 3D models or animations for cell structures — visual learning works best",
          "Draw out the central dogma from memory repeatedly until it's automatic",
          "Label diagrams of cell organelles — test yourself regularly",
          "Connect each topic to real-world applications in biotechnology",
          "Form study groups to discuss complex metabolic pathways"
        ],
        keyTextbooks: [
          "Campbell Biology (Urry, Cain, Wasserman)",
          "Biology: A Global Approach (Campbell, Reece)",
          "Molecular Biology of the Cell (Alberts et al.)"
        ],
        onlineResources: [
          { name: "Khan Academy Biology", url: "https://www.khanacademy.org/science/biology", description: "Comprehensive free biology video lessons" },
          { name: "Biology LibreTexts", url: "https://bio.libretexts.org/", description: "Open-access biology textbook and resources" }
        ],
        prerequisites: [],
        relatedSubjects: ["cell-biology", "genetics-i"]
      },
      {
        id: "general-chemistry",
        name: "General Chemistry I",
        nameLatin: "Chimia Generalis I",
        semester: 1,
        credits: 6,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Atomic structure, periodic trends, chemical bonding, stoichiometry, thermochemistry, and gas laws — the chemical foundation for biochemistry and molecular biology.",
        whyItMatters: "Chemistry is the language of molecular biology. Understanding bonds, reactions, and thermodynamics is essential for biochemistry, pharmacology, and genetic engineering.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Atomic structure and electron configuration",
          "Periodic table and periodic trends",
          "Chemical bonding — ionic, covalent, metallic",
          "Molecular geometry and VSEPR theory",
          "Stoichiometry and chemical equations",
          "Thermochemistry and enthalpy",
          "Gas laws (ideal gas, partial pressures)",
          "Solutions and concentration units",
          "Introduction to chemical equilibrium",
          "Acids and bases — pH calculations"
        ],
        topicDetails: {
          "Atomic structure and electron configuration": "Quantum numbers (n, l, ml, ms). Aufbau principle. Hund's rule. Pauli exclusion. Electron configuration determines chemical behavior.",
          "Chemical bonding — ionic, covalent, metallic": "Ionic = electron transfer. Covalent = electron sharing (polar vs nonpolar). Metallic = electron sea. Electronegativity determines bond character."
        },
        keyConcepts: [
          "Electron configuration determines chemical reactivity",
          "Bonding determines molecular properties and biological function",
          "Conservation of mass governs stoichiometric calculations",
          "Energy is conserved — enthalpy, entropy, and Gibbs free energy",
          "pH and buffer systems are critical for biological systems"
        ],
        highYieldFacts: [
          "ATP hydrolysis releases ~30.5 kJ/mol — the energy currency of cells",
          "Water's hydrogen bonding creates unique properties essential for life",
          "Enzyme-substrate interactions depend on precise molecular geometry",
          "Buffer systems maintain blood pH at 7.35-7.45",
          "Carbon can form 4 covalent bonds — basis of organic chemistry"
        ],
        mnemonics: [
          { term: "Atomic Orbitals", mnemonic: "s = sphere, p = dumbbell, d = clover, f = complex — 'Some People Don't Fancy'" },
          { term: "VSEPR Shapes", mnemonic: "2 pairs = linear, 3 = trigonal planar, 4 = tetrahedral — 'LT3T4'" },
          { term: "pH Scale", mnemonic: "7 is neutral. Below = acidic (vinegar, lemon). Above = basic (soap, bleach). Remember: 'Acidic Ate (ate=7?)" }
        ],
        practicalSkills: [
          "Perform titrations accurately",
          "Calculate molarity and dilutions",
          "Use pH meters and indicators",
          "Operate a analytical balance",
          "Record and analyze experimental data"
        ],
        learningOutcomes: [
          "Predict molecular geometry using VSEPR theory",
          "Balance chemical equations and perform stoichiometric calculations",
          "Calculate pH of solutions and buffer systems",
          "Explain thermochemical concepts and their biological relevance",
          "Demonstrate safe laboratory practices"
        ],
        studyTips: [
          "Practice stoichiometry problems daily — they're the backbone of chemistry",
          "Use molecular model kits for VSEPR visualization",
          "Master the mole concept early — it connects everything",
          "Flash cards for periodic trends are effective",
          "Work through practice problems before exams, not just reading"
        ],
        keyTextbooks: [
          "Chemistry: The Central Science (Brown, LeMay)",
          "General Chemistry (Ebbing, Gammon)",
          "Chemistry (Zumdahl, Zumdahl)"
        ],
        onlineResources: [
          { name: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry", description: "Free video lessons covering all general chemistry topics" },
          { name: "ChemLibreTexts", url: "https://chem.libretexts.org/", description: "Open-access chemistry textbook library" }
        ],
        prerequisites: [],
        relatedSubjects: ["organic-chemistry", "biochemistry-i"]
      },
      {
        id: "math-biologists",
        name: "Mathematics for Biologists",
        nameLatin: "Mathematica pro Biologistis",
        semester: 1,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Calculus, linear algebra, probability, and statistics applied to biological problems — population modeling, growth curves, and experimental design.",
        whyItMatters: "Quantitative skills are essential for bioinformatics, biostatistics, population genetics, and modeling biological systems. Mathematics is the tool that makes biology precise.",
        examFormat: "Written exam (70%) + Problem sets (30%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Differential calculus — limits, derivatives, applications",
          "Integral calculus — integrals, areas, applications",
          "Differential equations for population growth",
          "Linear algebra basics — matrices and vectors",
          "Probability fundamentals",
          "Descriptive statistics",
          "Normal distribution and standard deviation",
          "Regression and correlation",
          "Introduction to statistical testing",
          "Modeling biological systems"
        ],
        keyConcepts: [
          "Derivatives represent rates of change — critical for enzyme kinetics",
          "Integrals accumulate quantities — useful for population growth models",
          "Linear algebra underpins bioinformatics and genomics",
          "Probability underlies genetics and biostatistics",
          "Statistical methods validate experimental results"
        ],
        highYieldFacts: [
          "Michaelis-Menten enzyme kinetics uses a hyperbolic function (derivative-based)",
          "Hardy-Weinberg equilibrium uses probability: p² + 2pq + q² = 1",
          "Logistic growth: dN/dt = rN(1-N/K) — carrying capacity limits populations",
          "PCA (Principal Component Analysis) uses linear algebra for genomics data",
          "p-value < 0.05 is the conventional threshold for statistical significance"
        ],
        mnemonics: [
          { term: "Calculus Applications in Biology", mnemonic: "Derivative = rate of change (enzyme kinetics). Integral = total amount (biomass accumulation)" },
          { term: "Hardy-Weinberg", mnemonic: "p² (AA) + 2pq (Aa) + q² (aa) = 1 — 'Pure Always, Two are Around, Quiet Always'" }
        ],
        studyTips: [
          "Practice calculations — math is learned by doing, not reading",
          "Connect every formula to a biological example",
          "Use graphing tools (Desmos, R) to visualize functions",
          "Work through population genetics problems repeatedly",
          "Form study groups for problem-solving sessions"
        ],
        keyTextbooks: [
          "Calculus for the Life Sciences (Blitzer)",
          "Mathematical Models in Biology (Edelstein-Keshet)",
          "Biostatistics: A Foundation for Analysis (Daniel)"
        ],
        onlineResources: [
          { name: "Khan Academy Calculus", url: "https://www.khanacademy.org/math/calculus-1", description: "Free calculus video lessons with practice exercises" },
          { name: "MIT OpenCourseWare Math", url: "https://ocw.mit.edu/courses/mathematics/", description: "University-level math courses for free" }
        ],
        prerequisites: [],
        relatedSubjects: ["biostatistics", "bioinformatics"]
      },
      {
        id: "physics-life-sciences",
        name: "Physics for Life Sciences",
        nameLatin: "Physica pro Scientiis Vitae",
        semester: 1,
        credits: 4,
        color: "#e8a840",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Mechanics, thermodynamics, electricity, optics, and nuclear physics applied to biological systems and medical imaging technologies.",
        whyItMatters: "Physics underpins medical imaging (MRI, CT, X-ray), biophysics, and nanotechnology. Understanding forces and energy at molecular scales is crucial for bioengineering.",
        examFormat: "Written exam (60%) + Lab reports (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Kinematics and dynamics",
          "Energy, work, and power",
          "Fluid mechanics and blood flow",
          "Heat and thermodynamics in biology",
          "Wave mechanics and sound",
          "Optics — lenses and microscopy",
          "Electricity and circuits",
          "Nuclear physics and radiation",
          "MRI and CT physics basics",
          "Biophysics of molecular motors"
        ],
        keyConcepts: [
          "Energy conservation applies to all biological processes",
          "Fluid dynamics explains blood circulation and respiration",
          "Optical principles enable microscopy and diagnostic imaging",
          "Nuclear radiation enables both imaging and therapy",
          "Thermodynamics governs protein folding and molecular interactions"
        ],
        highYieldFacts: [
          "MRI uses magnetic fields and radio waves to image hydrogen atoms in water",
          "Blood viscosity follows Poiseuille's law — resistance ∝ 1/r⁴",
          "X-rays are ionizing radiation — CT scans use ~100x more than a single X-ray",
          "Protein folding is driven by thermodynamics (ΔG < 0 for spontaneous folding)",
          "Diffusion is the primary transport mechanism at cellular scales"
        ],
        mnemonics: [
          { term: "Physics Topics in Medicine", mnemonic: "Mechanics = blood flow. Optics = microscopy/imaging. Nuclear = CT/MRI/PET. Electricity = neural signals" },
          { term: "MRI Principle", mnemonic: "Magnetic field aligns H atoms → Radio pulse excites → Relaxation signal detected → Image reconstructed" }
        ],
        studyTips: [
          "Visualize physical processes with diagrams and animations",
          "Connect physics concepts to their medical/biological applications",
          "Practice numerical problems — physics requires calculation fluency",
          "Understand units and dimensional analysis deeply",
          "Lab work reinforces theoretical concepts — attend all labs"
        ],
        keyTextbooks: [
          "Physics for the Life Sciences (Zottola)",
          "College Physics (Giancoli)",
          "Biological Physics (Nelson)"
        ],
        onlineResources: [
          { name: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics", description: "Free physics video lessons" },
          { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations for hands-on learning" }
        ],
        prerequisites: [],
        relatedSubjects: ["biophysics", "medical-imaging"]
      },
      {
        id: "intro-bioengineering",
        name: "Introduction to Bioengineering",
        nameLatin: "Introductio ad Bioengineering",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Overview of the bioengineering field — genetic engineering, bioprocessing, biomaterials, medical devices, synthetic biology, and career paths.",
        whyItMatters: "This course provides the big picture of where genetics and bioengineering intersect with medicine, industry, and agriculture. It motivates the technical courses that follow.",
        examFormat: "Written exam (40%) + Project (40%) + Presentation (20%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "What is bioengineering? History and scope",
          "Genetic engineering overview",
          "Bioprocessing and fermentation",
          "Biomaterials and tissue engineering",
          "Medical devices and diagnostics",
          "Synthetic biology concepts",
          "Bioethics and regulation",
          "Careers in bioengineering",
          "CRISPR revolution — an introduction",
          "Bioengineering in agriculture"
        ],
        keyConcepts: [
          "Bioengineering bridges biology with engineering principles",
          "Genetic engineering allows direct modification of organisms",
          "Synthetic biology designs new biological systems",
          "Bioethics must guide all biotechnological advances",
          "Industry, academia, and healthcare are the main career sectors"
        ],
        highYieldFacts: [
          "CRISPR-Cas9 was adapted from a bacterial immune system",
          "Insulin was the first recombinant protein produced in bacteria (1978)",
          "Golden Rice is a GM crop engineered to produce vitamin A",
          "Tissue engineering uses scaffolds + cells + growth factors",
          "The global biotech market exceeds $1.5 trillion"
        ],
        mnemonics: [
          { term: "Bioengineering Branches", mnemonic: "GEnetic, TIssue, BiOprocess, SynThetic — 'GET OBS' for the 4 main areas" }
        ],
        studyTips: [
          "Watch documentary videos on biotechnology breakthroughs",
          "Follow biotech news (Nature Biotechnology, STAT News)",
          "Start thinking about which area interests you most",
          "Read Nobel Prize lectures in Chemistry/Medicine for inspiration",
          "Begin a concept map linking all bioengineering subfields"
        ],
        keyTextbooks: [
          "Introduction to Bioengineering (Owens)",
          "Bioengineering: An Introduction (Wong, Low)",
          "Synthetic Biology: A Guide (Brenner et al.)"
        ],
        onlineResources: [
          { name: "MIT OCW Bioengineering", url: "https://ocw.mit.edu/courses/biological-engineering/", description: "Free MIT bioengineering course materials" },
          { name: "iGEM Resources", url: "https://www.igem.org/", description: "International Genetically Engineered Machine competition — learn synthetic biology" }
        ],
        prerequisites: [],
        relatedSubjects: ["genetic-engineering", "biotechnology"]
      },
      {
        id: "academic-writing",
        name: "Scientific Writing & Communication",
        nameLatin: "Scriptura et Communicatio Scientifica",
        semester: 1,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Skills for writing scientific papers, lab reports, grant proposals, and presenting research. Includes literature review methods and citation practices.",
        whyItMatters: "Communication is the most undervalued skill in science. The ability to clearly present research findings determines career success more than any technical skill.",
        examFormat: "Portfolio (60%) + Oral presentation (25%) + Peer review (15%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Structure of a scientific paper (IMRAD)",
          "Writing effective abstracts",
          "Literature review methodology",
          "Reference management (Zotero, Mendeley)",
          "Scientific argumentation and evidence",
          "Data visualization and figure design",
          "Poster presentations",
          "Oral presentation skills",
          "Grant proposal writing basics",
          "Peer review process and ethics"
        ],
        keyConcepts: [
          "IMRAD structure: Introduction, Methods, Results, and Discussion",
          "Scientific writing values clarity, precision, and objectivity",
          "Proper citation avoids plagiarism and gives credit",
          "Visual data presentation must be accurate and clear",
          "Peer review improves science through critical evaluation"
        ],
        studyTips: [
          "Write regularly — even short summaries of papers you read",
          "Read 5 published papers per week in your field",
          "Practice presenting to friends and family",
          "Learn LaTeX for professional scientific formatting",
          "Keep a reading notebook with key findings and critiques"
        ],
        keyTextbooks: [
          "How to Write and Publish a Scientific Paper (Day & Gastel)",
          "The Elements of Style (Strunk & White)",
          "Writing Science (Schimel)"
        ],
        onlineResources: [
          { name: "Coursera Academic Writing", url: "https://www.coursera.org/skills/academic-writing", description: "Free academic writing courses" },
          { name: "Writing Guide (UNC)", url: "https://writingcenter.unc.edu/tips-and-tools/", description: "Comprehensive writing resources from UNC Chapel Hill" }
        ],
        prerequisites: [],
        relatedSubjects: []
      },
      {
        id: "english-science",
        name: "English for Science",
        nameLatin: "Anglicus pro Scientia",
        semester: 2,
        credits: 3,
        color: "#8a6cc8",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "English language skills specific to scientific communication — reading papers, writing abstracts, presenting research, and scientific vocabulary.",
        whyItMatters: "Over 95% of scientific literature is published in English. Fluency in scientific English is non-negotiable for a career in genetics or bioengineering.",
        examFormat: "Written exam (40%) + Oral exam (30%) + Paper presentation (30%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Scientific vocabulary — genetics and bioengineering terms",
          "Reading and understanding English research papers",
          "Writing scientific abstracts in English",
          "Oral presentation in English",
          "Scientific discussion and debate in English",
          "Email and correspondence in academia",
          "Grammar for scientific writing",
          "Translation techniques for scientific texts"
        ],
        keyConcepts: [
          "Scientific English has specific conventions different from everyday language",
          "Abstract writing follows a strict structure",
          "Reading papers efficiently requires strategy",
          "Professional email writing is a career essential"
        ],
        studyTips: [
          "Read one English paper per day — even just the abstract and conclusion",
          "Listen to scientific podcasts (Nature Podcast, Science Weekly)",
          "Keep a glossary of scientific terms you encounter",
          "Practice writing abstracts in English weekly",
          "Join an English discussion group for science topics"
        ],
        keyTextbooks: [
          "English for Academic Study (Garnet Education)",
          "Scientific English (Barry, Redman)",
          "Writing Scientific Research Articles (Cargill & O'Connor)"
        ],
        onlineResources: [
          { name: "Coursera English for Research", url: "https://www.coursera.org/courses?query=english+science", description: "English for scientific purposes courses" },
          { name: "PubMed Central", url: "https://www.ncbi.nlm.nih.gov/pmc/", description: "Free full-text scientific papers to practice reading" }
        ],
        prerequisites: [],
        relatedSubjects: []
      }
    ]
  },

  2: {
    title: "Core Molecular Sciences",
    subtitle: "Year 2 — Cells, Molecules, and Genes",
    description: "Dive deep into cell biology, molecular biology, genetics, and biochemistry — the core disciplines that define modern genetics and bioengineering.",
    credits: 60,
    survivalTips: [
      "This is the hardest year — molecular biology and genetics are intensely detailed",
      "Master the molecular biology central dogma before moving to advanced topics",
      "Lab work becomes crucial — practice protein and DNA techniques",
      "Biochemistry builds on general chemistry — review if needed",
      "Start learning bioinformatics tools (BLAST, sequence alignment)"
    ],
    subjects: [
      {
        id: "cell-biology",
        name: "Cell Biology",
        nameLatin: "Biologia Cellularis",
        semester: 1,
        credits: 6,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Detailed study of eukaryotic cell structure and function — cell cycle, signaling, cytoskeleton, membrane trafficking, organelle biogenesis, and cell death pathways.",
        whyItMatters: "Every genetic modification ultimately affects cells. Understanding cell biology is essential for designing bioengineering interventions that work at the cellular level.",
        examFormat: "Written exam (50%) + Lab practical (30%) + Literature analysis (20%)",
        hours: { lecture: 3, practice: 1, lab: 3 },
        topics: [
          "Eukaryotic cell ultrastructure",
          "Cell cycle regulation and checkpoints",
          "Signal transduction pathways",
          "Cytoskeleton — actin, microtubules, intermediate filaments",
          "Endomembrane system and vesicular transport",
          "Mitochondrial biology and oxidative phosphorylation",
          "Cell adhesion and junctions",
          "Apoptosis and programmed cell death",
          "Autophagy and cell survival",
          "Stem cell biology introduction"
        ],
        topicDetails: {
          "Cell cycle regulation and checkpoints": "Cyclin-CDK complexes drive cell cycle transitions. G1/S checkpoint (Rb, p53), G2/M checkpoint (DNA damage), spindle checkpoint. Cancer results from checkpoint failure.",
          "Signal transduction pathways": "Receptor-ligand binding → intracellular signal cascade → cellular response. Examples: RTK/Ras/MAPK, JAK/STAT, Wnt, Notch, Hedgehog pathways.",
          "Apoptosis and programmed cell death": "Intrinsic pathway (mitochondrial, cytochrome c, caspase-9). Extrinsic pathway (death receptors, caspase-8). Executioner caspases (3, 6, 7) cleave cellular substrates."
        },
        keyConcepts: [
          "Cell cycle checkpoints prevent uncontrolled division",
          "Signal transduction amplifies and directs cellular responses",
          "The cytoskeleton provides structure, movement, and intracellular transport",
          "Programmed cell death is essential for development and homeostasis",
          "Stem cells have self-renewal and differentiation capacity"
        ],
        highYieldFacts: [
          "p53 is the 'guardian of the genome' — mutated in >50% of cancers",
          "Telomeres shorten with each division — telomerase maintains them in stem cells",
          "Ras mutations are found in ~30% of human cancers",
          "Apoptosis is orderly (no inflammation) vs necrosis (inflammatory)",
          "CRISPR works in eukaryotic cells because of conserved DNA repair mechanisms"
        ],
        mnemonics: [
          { term: "Cell Cycle Checkpoints", mnemonic: "G1 = 'Can I divide? (Rb/p53)'. G2 = 'Is DNA ready?'. M = 'Are chromosomes attached?'" },
          { term: "Apoptosis Pathways", mnemonic: "Intrinsic = Internal damage → Mitochondria → Cytochrome c → Caspase-9. Extrinsic = External death signal → Caspase-8" }
        ],
        studyTips: [
          "Draw signaling pathways from memory — test yourself repeatedly",
          "Use fluorescence microscopy images to visualize cell structures",
          "Connect every pathway to disease (cancer, neurodegeneration)",
          "Make comparison tables: apoptosis vs necrosis, mitosis vs meiosis",
          "Read reviews on Cell Signaling Technology website for pathway diagrams"
        ],
        keyTextbooks: [
          "Molecular Biology of the Cell (Alberts et al.)",
          "The Cell: A Molecular Approach (Cooper)",
          "Essential Cell Biology (Alberts et al.)"
        ],
        onlineResources: [
          { name: "Khan Academy Cell Biology", url: "https://www.khanacademy.org/science/biology/cells", description: "Free cell biology video lessons" },
          { name: "Cell Signaling Pathways", url: "https://www.cellsignal.com/", description: "Pathway diagrams and references from CST" }
        ],
        prerequisites: ["general-biology"],
        relatedSubjects: ["molecular-biology", "genetics-i"]
      },
      {
        id: "molecular-biology",
        name: "Molecular Biology",
        nameLatin: "Biologia Molecularis",
        semester: 1,
        credits: 7,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "In-depth study of DNA replication, transcription, translation, gene regulation, DNA repair mechanisms, and recombinant DNA technology.",
        whyItMatters: "Molecular biology is the heart of this entire degree. Every technique in genetic engineering — PCR, cloning, CRISPR — is built on the principles taught in this course.",
        examFormat: "Written exam (55%) + Lab practical (30%) + Case studies (15%)",
        hours: { lecture: 4, practice: 1, lab: 3 },
        topics: [
          "DNA replication — prokaryotic and eukaryotic",
          "DNA damage and repair mechanisms",
          "Transcription — initiation, elongation, termination",
          "RNA processing and splicing",
          "Translation — ribosomes, tRNA, and aminoacylation",
          "Gene regulation — operons, enhancers, silencers",
          "Epigenetics — methylation, histone modification",
          "Recombinant DNA technology",
          "PCR and DNA amplification",
          "Gel electrophoresis and molecular cloning"
        ],
        topicDetails: {
          "DNA replication — prokaryotic and eukaryotic": "Semi-conservative replication. Okazaki fragments on lagging strand. DNA polymerase III (prokaryotes) vs Pol δ/ε (eukaryotes). Replication origins, helicase, primase, ligase.",
          "Gene regulation — operons, enhancers, silencers": "Lac operon (inducible), Trp operon (repressible). Eukaryotic regulation: enhancers, silencers, mediator complex, transcription factors, chromatin remodeling.",
          "Epigenetics — methylation, histone modification": "CpG methylation silences genes. Histone acetylation opens chromatin. Methylation of H3K4 vs H3K27. Epigenetic inheritance across cell divisions."
        },
        keyConcepts: [
          "DNA replication is semi-conservative and bidirectional",
          "The central dogma involves extensive post-transcriptional regulation",
          "Gene expression is controlled at multiple levels",
          "Epigenetics provides heritable changes without DNA sequence changes",
          "Recombinant DNA technology enables genetic manipulation"
        ],
        highYieldFacts: [
          "PCR involves 3 cycles: denaturation (95°C), annealing (55-65°C), extension (72°C)",
          "Spliceosome removes introns — alternative splicing creates protein diversity",
          "CRISPR-Cas9 creates double-strand breaks repaired by NHEJ or HDR",
          "DNA methylation at CpG islands typically silences gene expression",
          "Lac operon: lactose induces by binding repressor, removing it from operator"
        ],
        mnemonics: [
          { term: "PCR Steps", mnemonic: "Denature (95°C) → Anneal (55°C) → Extend (72°C) — 'DAnE' like a dancer!" },
          { term: "DNA Repair Mechanisms", mnemonic: "BER = base errors. NER = bulky damage. MMR = replication errors. HR = double-strand breaks. NHEJ = fast double-strand repair" },
          { term: "Epigenetic Marks", mnemonic: "Acetyl = active (opens). Methyl = usually silent. Phospho = activating. Remember: 'AMP'" }
        ],
        studyTips: [
          "Draw replication forks from memory — label every enzyme",
          "Make a flowchart of gene expression from DNA to protein",
          "Practice PCR calculations (copies after n cycles = 2^n)",
          "Read original papers describing CRISPR, PCR, and cloning",
          "Use molecular biology databases (NCBI, UniProt) regularly"
        ],
        keyTextbooks: [
          "Molecular Biology of the Gene (Watson et al.)",
          "Molecular Biology: Principles and Practice (Cox et al.)",
          "Lewin's GENES (Krebs et al.)"
        ],
        onlineResources: [
          { name: "NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/", description: "Free molecular biology textbooks from NCBI" },
          { name: "MIT OCW Molecular Biology", url: "https://ocw.mit.edu/", description: "MIT OpenCourseWare molecular biology lectures" }
        ],
        prerequisites: ["general-biology", "general-chemistry"],
        relatedSubjects: ["genetics-i", "genetics-ii-molecular"]
      },
      {
        id: "genetics-i",
        name: "Genetics I — Classical & Molecular",
        nameLatin: "Genetica I — Classica et Molecularis",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Mendelian and post-Mendelian genetics, chromosome biology, population genetics, and the molecular basis of heredity and genetic disease.",
        whyItMatters: "Genetics is the foundation of this entire degree. Understanding inheritance patterns, linkage, and genetic variation is essential for genetic engineering, genomics, and clinical genetics.",
        examFormat: "Written exam (55%) + Problem sets (25%) + Genetic analysis project (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Mendelian inheritance — monohybrid and dihybrid crosses",
          "Extensions of Mendelian genetics — dominance, epistasis, lethal alleles",
          "Sex-linked and sex-influenced inheritance",
          "Linkage and recombination mapping",
          "Chromosome structure and behavior",
          "Population genetics — Hardy-Weinberg equilibrium",
          "Quantitative genetics — polygenic traits, heritability",
          "Genetic disorders — single gene and chromosomal",
          "Mutations — types, causes, and consequences",
          "Genetic counseling basics"
        ],
        topicDetails: {
          "Linkage and recombination mapping": "Linked genes are on the same chromosome and don't assort independently. Recombination frequency (RF) maps gene distance. 1% RF = 1 map unit (centiMorgan). Three-point crosses for fine mapping.",
          "Population genetics — Hardy-Weinberg equilibrium": "Allele and genotype frequencies remain constant in the absence of evolution. Conditions: no mutation, no selection, random mating, infinite population, no migration. Violations drive evolution."
        },
        keyConcepts: [
          "Mendel's laws: segregation and independent assortment",
          "Recombination breaks linkage between genes",
          "Hardy-Weinberg equilibrium models allele frequency in populations",
          "Genetic variation arises from mutation and recombination",
          "Many human diseases have genetic components"
        ],
        highYieldFacts: [
          "Human genome: 23 pairs of chromosomes, ~3.2 billion base pairs, ~20,000 genes",
          "Recombination frequency maxes at 50% (unlinked genes on different chromosomes)",
          "Autosomal dominant diseases appear in every generation; recessive can skip generations",
          "Trisomy 21 (Down syndrome) is the most common viable chromosomal aneuploidy",
          "Hardy-Weinberg: if p+q=1, then genotype frequencies are p², 2pq, q²"
        ],
        mnemonics: [
          { term: "Mendel's Laws", mnemonic: "Segregation = alleles separate during meiosis. Independent Assortment = genes on different chromosomes sort independently" },
          { term: "Pedigree Analysis", mnemonic: "Dominant: doesn't skip generations. Recessive: skips. X-linked: more males affected. Mitochondrial: maternal only" },
          { term: "Hardy-Weinberg", mnemonic: "p² + 2pq + q² = 1 — 'Pure Always, Two Around, Quiet Always'" }
        ],
        studyTips: [
          "Practice Punnett squares — make them second nature",
          "Solve pedigree analysis problems daily",
          "Work through Hardy-Weinberg population problems",
          "Connect genetic concepts to real diseases and case studies",
          "Use genetics software (Pedigree Viewer) for visualization"
        ],
        keyTextbooks: [
          "Genetics: From Genes to Genomes (Hartwell et al.)",
          "Introduction to Genetic Analysis (Griffiths et al.)",
          "Principles of Genetics (Snustad & Simmons)"
        ],
        onlineResources: [
          { name: "Learn.Genetics (Utah)", url: "https://learn.genetics.utah.edu/", description: "Interactive genetics learning resources" },
          { name: "Khan Academy Genetics", url: "https://www.khanacademy.org/science/biology/classical-genetics", description: "Free genetics video lessons" }
        ],
        prerequisites: ["general-biology"],
        relatedSubjects: ["genetics-ii-molecular", "biostatistics"]
      },
      {
        id: "biochemistry-i",
        name: "Biochemistry I",
        nameLatin: "Biochemia I",
        semester: 2,
        credits: 6,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "Protein structure and function, enzyme kinetics, carbohydrate metabolism, lipid metabolism, and membrane biochemistry.",
        whyItMatters: "Biochemistry connects chemistry to biology at the molecular level. Enzyme kinetics, metabolic pathways, and protein structure are essential for metabolic engineering and drug design.",
        examFormat: "Written exam (60%) + Problem sets (20%) + Lab work (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Amino acid properties and classification",
          "Protein structure — primary to quaternary",
          "Enzyme kinetics — Michaelis-Menten",
          "Enzyme regulation and inhibition",
          "Carbohydrate structure and classification",
          "Glycolysis and gluconeogenesis",
          "TCA cycle and oxidative phosphorylation",
          "Lipid structure and classification",
          "Fatty acid oxidation and synthesis",
          "Membrane structure and function"
        ],
        topicDetails: {
          "Enzyme kinetics — Michaelis-Menten": "V = Vmax[S] / (Km + [S]). Km = substrate concentration at half Vmax (measure of affinity). Vmax = maximum rate. Lineweaver-Burk plot for Km and Vmax determination.",
          "Glycolysis and gluconeogenesis": "Glycolysis: glucose → 2 pyruvate + 2 ATP + 2 NADH (10 steps). Gluconeogenesis: reverse with bypass reactions (pyruvate carboxylase, PEPCK, fructose-1,6-bisphosphatase, glucose-6-phosphatase)."
        },
        keyConcepts: [
          "Protein structure determines function",
          "Enzyme kinetics quantifies catalytic efficiency",
          "Metabolic pathways are regulated at multiple levels",
          "Energy metabolism converts nutrients to ATP",
          "Membranes are dynamic, functional barriers"
        ],
        highYieldFacts: [
          "Km is inversely proportional to substrate affinity — low Km = high affinity",
          "Glycolysis yields 2 net ATP per glucose (anaerobic)",
          "Complete glucose oxidation yields ~30-32 ATP per molecule",
          "Competitive inhibition increases apparent Km; non-competitive decreases Vmax",
          "Membrane fluidity depends on fatty acid saturation and cholesterol"
        ],
        mnemonics: [
          { term: "Glycolysis", mnemonic: "Glucose-6-P → Fructose-6-P → Fructose-1,6-BP → ... → Pyruvate. 10 steps, net 2 ATP. Remember: 'Good Students Never Pass'" },
          { term: "TCA Cycle Intermediates", mnemonic: "Citrate, Isocitrate, α-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate — 'Can I Keep Selling Succinate For Money, Officer?'" },
          { term: "Michaelis-Menten", mnemonic: "V = Vmax[S]/(Km+[S]). Vmax = when enzyme is saturated. Km = [S] at half Vmax" }
        ],
        studyTips: [
          "Draw metabolic pathways with all intermediates and enzymes from memory",
          "Practice Michaelis-Menten calculations — they're always tested",
          "Make summary sheets for each metabolic pathway",
          "Connect pathway disruptions to metabolic diseases",
          "Use biochemistry visualization tools (PDB, PyMOL)"
        ],
        keyTextbooks: [
          "Biochemistry (Voet & Voet)",
          "Lehninger Principles of Biochemistry (Nelson & Cox)",
          "Stryer Biochemistry (Berg et al.)"
        ],
        onlineResources: [
          { name: "Khan Academy Biochemistry", url: "https://www.khanacademy.org/science/biology/chemistry--of-life", description: "Biochemistry video lessons" },
          { name: "RCSB Protein Data Bank", url: "https://www.rcsb.org/", description: "Free 3D protein structures for study" }
        ],
        prerequisites: ["general-chemistry", "general-biology"],
        relatedSubjects: ["biochemistry-ii", "molecular-biology"]
      },
      {
        id: "organic-chemistry",
        name: "Organic Chemistry",
        nameLatin: "Chimia Organica",
        semester: 2,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Carbon chemistry — functional groups, reaction mechanisms, stereochemistry, spectroscopy, and organic synthesis relevant to biological molecules.",
        whyItMatters: "Organic chemistry is essential for understanding biomolecules (proteins, nucleic acids, lipids, carbohydrates) and for designing drugs and molecular tools used in bioengineering.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Functional groups and nomenclature",
          "Reaction mechanisms — SN1, SN2, E1, E2",
          "Stereochemistry — chirality, enantiomers, diastereomers",
          "Aromatic chemistry",
          "Aldehydes, ketones, and carboxylic acids",
          "Amines and amides",
          "Carbohydrate chemistry",
          "Amino acid and peptide chemistry",
          "Nucleic acid chemistry basics",
          "Spectroscopy — IR, NMR, Mass Spec"
        ],
        keyConcepts: [
          "Carbon's tetravalence enables molecular diversity",
          "Reaction mechanisms explain how and why reactions occur",
          "Stereochemistry is critical for biological activity",
          "Functional group transformations are the basis of synthesis",
          "Spectroscopy identifies molecular structures"
        ],
        highYieldFacts: [
          "SN2 reactions proceed with inversion of configuration (Walden inversion)",
          "Chirality matters — L-amino acids vs D-amino acids in biology",
          "Peptide bonds have partial double bond character (planar, rigid)",
          "All natural amino acids (except glycine) are L-configured",
          "NMR chemical shifts identify proton environments in molecules"
        ],
        mnemonics: [
          { term: "SN1 vs SN2", mnemonic: "SN1 = stepwise, tertiary carbocation, racemization. SN2 = concerted, backside attack, inversion. Tertiary→SN1. Primary→SN2" },
          { term: "Stereochemistry", mnemonic: "S = sinister (left, counterclockwise). R = rectus (right, clockwise). Use Cahn-Ingold-Prelog priority rules" }
        ],
        studyTips: [
          "Practice reaction mechanisms — draw curly arrows for every step",
          "Build molecular models to understand stereochemistry",
          "Make a reaction summary chart organized by functional group",
          "Practice spectroscopy problems — they're essential for lab work",
          "Connect organic reactions to enzyme-catalyzed equivalents"
        ],
        keyTextbooks: [
          "Organic Chemistry (Clayden, Greeves, Warren)",
          "Organic Chemistry (McMurry)",
          "Organic Chemistry (Vollhardt & Schore)"
        ],
        onlineResources: [
          { name: "Organic Chemistry Portal", url: "https://www.organic-chemistry.org/", description: "Named reactions and mechanisms database" },
          { name: "MIT OCW Organic Chemistry", url: "https://ocw.mit.edu/courses/chemistry/", description: "Free MIT organic chemistry lectures" }
        ],
        prerequisites: ["general-chemistry"],
        relatedSubjects: ["biochemistry-i", "pharmacology"]
      },
      {
        id: "biostatistics",
        name: "Biostatistics",
        nameLatin: "Biostatistica",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Statistical methods applied to biological and medical data — hypothesis testing, ANOVA, regression, survival analysis, and R programming for data analysis.",
        whyItMatters: "Every experiment produces data that requires statistical analysis. Biostatistics ensures your results are valid, reproducible, and publishable.",
        examFormat: "Written exam (40%) + R programming assignments (40%) + Data analysis project (20%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: [
          "Probability distributions in biology",
          "Confidence intervals and point estimation",
          "Hypothesis testing — t-tests, chi-square",
          "ANOVA — one-way and two-way",
          "Correlation and linear regression",
          "Multiple regression and model selection",
          "Non-parametric tests",
          "Survival analysis basics",
          "R programming for statistics",
          "Power analysis and sample size calculation"
        ],
        keyConcepts: [
          "Statistical significance ≠ practical significance",
          "p-value measures evidence against the null hypothesis",
          "Confidence intervals provide more information than p-values alone",
          "Regression models relationships between variables",
          "R is the standard tool for biological data analysis"
        ],
        highYieldFacts: [
          "p < 0.05 means < 5% probability the result occurred by chance (under H₀)",
          "Type I error = false positive. Type II error = false negative.",
          "ANOVA tests means of 3+ groups — extends the t-test",
          "R² measures how much variance the model explains",
          "Power = 1 - β (probability of detecting a true effect)"
        ],
        mnemonics: [
          { term: "Statistical Tests", mnemonic: "t-test = 2 groups. ANOVA = 3+ groups. Chi-square = categorical data. Regression = continuous relationships" },
          { term: "Errors", mnemonic: "Type I = 'I cried wolf' (false alarm). Type II = 'I missed the wolf' (missed detection)" }
        ],
        studyTips: [
          "Install R and RStudio on day one — practice coding daily",
          "Work through real biological datasets, not just textbook examples",
          "Understand assumptions behind each test before applying it",
          "Read papers and identify which statistical tests were used",
          "Practice interpreting p-values, confidence intervals, and effect sizes"
        ],
        keyTextbooks: [
          "Biostatistics: A Foundation for Analysis (Daniel)",
          "Statistical Methods in Biology (Parkhurst)",
          "R for Data Science (Wickham & Grolemund)"
        ],
        onlineResources: [
          { name: "DataCamp R Courses", url: "https://www.datacamp.com/courses/r-programming", description: "Interactive R programming courses" },
          { name: "R Tutorial (Stat Trek)", url: "https://stattrek.com/tutorials/r-tutorial", description: "Free R programming tutorial" }
        ],
        prerequisites: ["math-biologists"],
        relatedSubjects: ["bioinformatics", "genetics-i"]
      },
      {
        id: "microbiology",
        name: "Microbiology",
        nameLatin: "Microbiologia",
        semester: 2,
        credits: 4,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Bacteria, viruses, fungi, and archaea — cell biology, genetics, metabolism, pathogenesis, and biotechnological applications of microorganisms.",
        whyItMatters: "Microorganisms are the workhorses of biotechnology — used for protein production, metabolic engineering, gene therapy vectors, and industrial fermentation.",
        examFormat: "Written exam (50%) + Lab practical (30%) + Case study (20%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Bacterial cell structure and growth",
          "Bacterial genetics — plasmids, conjugation, transformation",
          "Viral biology — structure, replication, classification",
          "Fungal biology — yeast and filamentous fungi",
          "Microbial metabolism — fermentation and biotransformation",
          "Host-microbe interactions",
          "Antibiotics and antimicrobial resistance",
          "Microbial genomics",
          "Industrial microbiology and fermentation",
          "PCR-based microbial identification"
        ],
        keyConcepts: [
          "Bacteria are the primary tools for recombinant protein production",
          "Plasmids are the vectors of genetic engineering",
          "Viral vectors enable gene therapy and vaccine development",
          "Antibiotic resistance is a growing global health crisis",
          "Fermentation technology underpins biopharmaceutical production"
        ],
        highYieldFacts: [
          "E. coli is the most used organism in molecular biology (well-characterized, fast-growing)",
          "Bacterial generation time can be as short as 20 minutes",
          "Plasmids carry antibiotic resistance genes as selectable markers",
          "Lytic cycle destroys host cell; lysogenic cycle integrates into genome",
          "Biofilms are 1000x more resistant to antibiotics than planktonic cells"
        ],
        mnemonics: [
          { term: "Bacterial Shapes", mnemonic: "Coccus = sphere. Bacillus = rod. Spirillum = spiral. 'CBS' for the 3 main shapes" },
          { term: "Viral Replication", mnemonic: "Attachment → Penetration → Uncoating → Biosynthesis → Assembly → Release — 'PAUBAR'" }
        ],
        studyTips: [
          "Learn bacterial morphology through microscope work",
          "Make comparison tables: bacteria vs archaea vs eukaryotes",
          "Practice aseptic technique — it's fundamental for all lab work",
          "Connect microbiology to genetic engineering applications",
          "Study antibiotic mechanisms of action systematically"
        ],
        keyTextbooks: [
          "Brock Biology of Microbiology (Madigan et al.)",
          "Microbiology: An Introduction (Tortora, Funke, Case)",
          "Molecular Biology of the Cell (Alberts — microbiology chapters)"
        ],
        onlineResources: [
          { name: "ASM MicrobeLibrary", url: "https://www.microbelibrary.org/", description: "Free microbiology teaching resources" },
          { name: "Khan Academy Microbiology", url: "https://www.khanacademy.org/science/biology/human-biology/immunology/v/innate-immunity", description: "Microbiology and immunology videos" }
        ],
        prerequisites: ["general-biology", "general-chemistry"],
        relatedSubjects: ["immunology", "genetic-engineering"]
      }
    ]
  },

  3: {
    title: "Advanced Specialization",
    subtitle: "Year 3 — Genetics, Genomics & Biotechnology",
    description: "Advanced courses in molecular genetics, genomics, immunology, bioinformatics, and biotechnology that define the cutting edge of modern biology.",
    credits: 60,
    survivalTips: [
      "Bioinformatics requires computer skills — start learning Python/R early",
      "This year connects everything you've learned to real applications",
      "Research projects begin — choose topics you're passionate about",
      "Attend seminars and journal clubs — they prepare you for research",
      "Start building your professional network through conferences"
    ],
    subjects: [
      {
        id: "genetics-ii-molecular",
        name: "Genetics II — Molecular & Human",
        nameLatin: "Genetica II — Molecularis et Humana",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "Advanced genetics — complex inheritance, human genetic diseases, cancer genetics, pharmacogenomics, and genome-wide association studies (GWAS).",
        whyItMatters: "This course bridges classical genetics with modern genomic medicine. Understanding complex disease genetics is essential for personalized medicine and genetic counseling.",
        examFormat: "Written exam (50%) + Case studies (30%) + Research paper analysis (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Complex inheritance patterns",
          "Mitochondrial and maternal inheritance",
          "Cancer genetics — oncogenes and tumor suppressors",
          "Chromosomal abnormalities — aneuploidy, translocations",
          "Epigenetics and gene imprinting",
          "Pharmacogenomics",
          "Genome-wide association studies (GWAS)",
          "Polygenic risk scores",
          "Human genetic diversity and evolution",
          "Genetic basis of common diseases"
        ],
        topicDetails: {
          "Cancer genetics — oncogenes and tumor suppressors": "Oncogenes: gain-of-function mutations in proto-oncogenes (Ras, Myc, HER2). Tumor suppressors: loss-of-function (p53, Rb, BRCA1/2). Knudson's two-hit hypothesis for tumor suppressors.",
          "Epigenetics and gene imprinting": "DNA methylation, histone modifications, non-coding RNAs. Genomic imprinting: IGF2 (paternal) and H19 (maternal). Beckwith-Wiedemann and Prader-Willi syndromes."
        },
        keyConcepts: [
          "Most human traits are polygenic and multifactorial",
          "Cancer is fundamentally a genetic disease",
          "GWAS identifies common variants associated with disease",
          "Pharmacogenomics tailors drug treatment to genetic profile",
          "Epigenetic changes can be inherited across generations"
        ],
        highYieldFacts: [
          "BRCA1/2 mutations increase breast cancer risk to 60-80%",
          "Over 90% of human genetic variants are common (MAF > 5%) and have small effects",
          "Warburg effect: cancer cells favor glycolysis even in oxygen presence",
          "CYP450 polymorphisms determine drug metabolism rates",
          "Epigenetic clocks can predict biological age from DNA methylation"
        ],
        mnemonics: [
          { term: "Oncogenes vs Tumor Suppressors", mnemonic: "Oncogene = accelerator stuck (gain-of-function). Tumor Suppressor = brakes failed (loss-of-function). Cancer needs both!" },
          { term: "Knudson's Two-Hit Hypothesis", mnemonic: "Familial: one hit inherited + one hit acquired = early cancer. Sporadic: both hits acquired = later cancer" }
        ],
        studyTips: [
          "Read clinical case studies for every genetic disease",
          "Practice calculating genetic risk using population data",
          "Analyze real GWAS results from published papers",
          "Understand the difference between common variants (GWAS) and rare variants (sequencing)",
          "Connect genetics to pharmacology and personalized medicine"
        ],
        keyTextbooks: [
          "Human Genetics: Concepts and Applications (Ricklefs)",
          "Genetics and Genomics in Medicine (Thompson & Thompson)",
          "The Biology of Cancer (Weinberg)"
        ],
        onlineResources: [
          { name: "ClinVar (NCBI)", url: "https://www.ncbi.nlm.nih.gov/clinvar/", description: "Database of human genetic variants and disease relationships" },
          { name: "GWAS Catalog", url: "https://www.ebi.ac.uk/gwas/", description: "Curated catalog of all published GWAS studies" }
        ],
        prerequisites: ["genetics-i", "molecular-biology"],
        relatedSubjects: ["bioinformatics", "clinical-genetics"]
      },
      {
        id: "bioinformatics",
        name: "Bioinformatics",
        nameLatin: "Bioinformatica",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Computational analysis of biological data — sequence alignment, genome annotation, phylogenetics, structural bioinformatics, and next-generation sequencing analysis.",
        whyItMatters: "Bioinformatics is the tool that turns raw DNA/protein sequences into biological knowledge. Every genomics lab needs bioinformaticians.",
        examFormat: "Written exam (30%) + Programming assignments (50%) + Project (20%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: [
          "Sequence alignment — BLAST, FASTA, dynamic programming",
          "Hidden Markov Models for sequence analysis",
          "Genome assembly and annotation",
          "Phylogenetic analysis",
          "Structural bioinformatics — protein structure prediction",
          "Next-generation sequencing data analysis",
          "RNA-seq and differential expression",
          "Python and R for bioinformatics",
          "Databases — GenBank, UniProt, PDB, Ensembl",
          "Machine learning in biology introduction"
        ],
        keyConcepts: [
          "Sequence similarity implies functional similarity",
          "Dynamic programming is the foundation of alignment algorithms",
          "Phylogenetics reconstructs evolutionary relationships from sequences",
          "NGS produces millions of short reads requiring computational assembly",
          "Machine learning is increasingly applied to biological data"
        ],
        highYieldFacts: [
          "BLAST uses heuristic alignment — faster but less sensitive than full dynamic programming",
          "BLOSUM62 matrix is standard for protein sequence comparison",
          "Phylogenetic trees can be built using distance, parsimony, or likelihood methods",
          "RNA-seq quantifies gene expression by counting aligned reads",
          "AlphaFold achieved near-experimental accuracy for protein structure prediction"
        ],
        mnemonics: [
          { term: "Sequence Alignment Types", mnemonic: "Global (Needleman-Wunsch) = end-to-end. Local (Smith-Waterman) = best sub-region. BLAST = fast heuristic search" },
          { term: "Bioinformatics Tools", mnemonic: "BLAST = sequence search. ClustalW = multiple alignment. RAxML = phylogeny. GATK = variant calling. DESeq2 = RNA-seq" }
        ],
        studyTips: [
          "Install Python and R on day one — practice coding daily",
          "Work through Bioinformatics Specialization on Coursera (UCSD)",
          "Use NCBI databases for real data analysis projects",
          "Practice command-line tools — most bioinformatics runs on Linux",
          "Read bioinformatics papers to understand algorithms"
        ],
        keyTextbooks: [
          "Bioinformatics and Functional Genomics (Pevzner)",
          "Biological Sequence Analysis (Durbin et al.)",
          "Introduction to Bioinformatics (Attwood & Parry-Smith)"
        ],
        onlineResources: [
          { name: "Coursera Bioinformatics Specialization", url: "https://www.coursera.org/specializations/bioinformatics", description: "UCSD bioinformatics specialization — free to audit" },
          { name: "Galaxy Training", url: "https://training.galaxyproject.org/", description: "Free web-based bioinformatics training" }
        ],
        prerequisites: ["molecular-biology", "biostatistics"],
        relatedSubjects: ["genetics-ii-molecular", "genomic-technologies"]
      },
      {
        id: "immunology",
        name: "Immunology",
        nameLatin: "Immunologia",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Innate and adaptive immune systems, antibody structure and function, T cell biology, immune disorders, autoimmune diseases, and immunotherapy.",
        whyItMatters: "Immunology intersects genetics through immunogenetics, antibody engineering, CAR-T cell therapy, and vaccine development — all major applications of bioengineering.",
        examFormat: "Written exam (55%) + Lab practical (25%) + Presentation (20%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Innate immunity — barriers, complement, NK cells",
          "Adaptive immunity — B cells and T cells",
          "Antibody structure and classes (IgG, IgM, IgA, IgE, IgD)",
          "Major histocompatibility complex (MHC)",
          "T cell receptor signaling",
          "B cell activation and class switching",
          "Immune tolerance and autoimmunity",
          "Hypersensitivity reactions",
          "Transplantation immunology",
          "Immunotherapy and vaccine design"
        ],
        keyConcepts: [
          "Innate immunity is fast but non-specific; adaptive is specific and has memory",
          "Antibodies are Y-shaped proteins with variable and constant regions",
          "MHC molecules present antigens to T cells",
          "Immune tolerance prevents self-reactivity",
          "Immunotherapy harnesses the immune system to fight disease"
        ],
        highYieldFacts: [
          "IgG is the most abundant antibody and crosses the placenta",
          "MHC Class I presents to CD8+ T cells; Class II presents to CD4+ T cells",
          "Somatic recombination (V(D)J) generates antibody diversity — 10^11 possible antibodies",
          "CAR-T cells combine antibody recognition with T cell killing power",
          "Vaccines create immunological memory without causing disease"
        ],
        mnemonics: [
          { term: "Antibody Classes", mnemonic: "GAMED — IgG (main), IgA (mucosa), IgM (first), IgE (allergy), IgD (B cell receptor)" },
          { term: "MHC Presentation", mnemonic: "Class I → CD8+ (cytotoxic). Class II → CD4+ (helper). Remember: 1→8, 2→4 (both even or both odd)" }
        ],
        studyTips: [
          "Draw immune response pathways step by step",
          "Make comparison tables: innate vs adaptive, cell-mediated vs humoral",
          "Connect immunology to genetic engineering (antibody engineering, CAR-T)",
          "Review MHC genetics — it's the most polymorphic region in the human genome",
          "Read about COVID-19 vaccine development for real-world applications"
        ],
        keyTextbooks: [
          "Janeway's Immunobiography (Murphy & Weaver)",
          "Kuby Immunology (Owen et al.)",
          "Cellular and Molecular Immunology (Abbas)"
        ],
        onlineResources: [
          { name: "Khan Academy Immunology", url: "https://www.khanacademy.org/science/biology/human-biology/immunology", description: "Free immunology video lessons" },
          { name: "iBiology Immunology", url: "https://www.ibiology.org/immunology/", description: "Research-level immunology talks and lectures" }
        ],
        prerequisites: ["cell-biology", "molecular-biology"],
        relatedSubjects: ["genetic-engineering", "clinical-genetics"]
      },
      {
        id: "biotechnology",
        name: "Biotechnology",
        nameLatin: "Biotechnologia",
        semester: 2,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Principles and applications of biotechnology — genetic engineering, fermentation technology, bioprocessing, downstream processing, and industrial applications.",
        whyItMatters: "Biotechnology is where genetics and bioengineering meet industry. This course covers how laboratory discoveries become products: drugs, enzymes, biofuels, and agricultural improvements.",
        examFormat: "Written exam (40%) + Lab project (40%) + Industrial case study (20%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Recombinant protein production in bacteria, yeast, and mammalian cells",
          "Expression vectors and promoters",
          "Fermentation technology — batch, fed-batch, continuous",
          "Downstream processing — purification strategies",
          "Enzyme technology and immobilization",
          "Biofuels and bioenergy",
          "Bioremediation",
          "Agricultural biotechnology — GMOs",
          "Biopharmaceutical production",
          "Quality control and GMP"
        ],
        keyConcepts: [
          "Expression systems determine protein yield and quality",
          "Fermentation conditions control microbial productivity",
          "Downstream processing can be 50-80% of production cost",
          "GMOs require rigorous safety assessment",
          "GMP compliance is mandatory for pharmaceutical production"
        ],
        highYieldFacts: [
          "E. coli produces ~40% of recombinant therapeutic proteins",
          "CHO (Chinese Hamster Ovary) cells produce most monoclonal antibodies",
          "Fed-batch fermentation achieves highest cell densities for biopharmaceuticals",
          "Insulin was the first recombinant drug (1982, Eli Lilly)",
          "Bt corn produces its own insecticidal protein from Bacillus thuringiensis"
        ],
        mnemonics: [
          { term: "Expression Systems", mnemonic: "E. coli = fast, cheap, no glycosylation. Yeast = eukaryotic, some glycosylation. CHO = full human-like glycosylation. Insect = high yield, baculovirus" },
          { term: "Fermentation Modes", mnemonic: "Batch = everything at start. Fed-batch = add nutrients over time. Continuous = input = output" }
        ],
        studyTips: [
          "Visit a biotech facility or watch virtual tours online",
          "Read case studies on biopharmaceutical development",
          "Practice fermentation calculations (yield, productivity, titer)",
          "Understand scale-up challenges from lab to industrial scale",
          "Follow biotech industry news (BioPharma Dive, FierceBiotech)"
        ],
        keyTextbooks: [
          "Biotechnology: Concepts and Applications (Ledoux)",
          "Industrial Microbiology (Prescott et al.)",
          "Fundamentals of Enzyme Engineering (Choi et al.)"
        ],
        onlineResources: [
          { name: "Coursera Biotechnology Specialization", url: "https://www.coursera.org/specializations/biotechnology", description: "Biotechnology courses from top universities" },
          { name: "EMBL-EBI Training", url: "https://www.ebi.ac.uk/training/", description: "Free bioinformatics and biotechnology training" }
        ],
        prerequisites: ["molecular-biology", "biochemistry-i", "microbiology"],
        relatedSubjects: ["genetic-engineering", "protein-engineering"]
      },
      {
        id: "pharmacology",
        name: "Pharmacology",
        nameLatin: "Pharmacologia",
        semester: 2,
        credits: 4,
        color: "#e8a840",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Drug action mechanisms — pharmacokinetics, pharmacodynamics, drug-receptor interactions, drug metabolism, and genetic basis of drug response.",
        whyItMatters: "Pharmacology connects genetics to medicine through pharmacogenomics. Understanding how genes affect drug response is crucial for personalized medicine and drug development.",
        examFormat: "Written exam (60%) + Case studies (25%) + Research analysis (15%)",
        hours: { lecture: 3, practice: 1, lab: 1 },
        topics: [
          "Drug-receptor interactions",
          "Pharmacokinetics — absorption, distribution, metabolism, excretion",
          "Pharmacodynamics — dose-response relationships",
          "Drug metabolism — Phase I and Phase II reactions",
          "CYP450 enzymes and genetic polymorphisms",
          "Pharmacogenomics — genetic basis of drug response",
          "Drug design principles",
          "Biopharmaceuticals — monoclonal antibodies, gene therapy",
          "Drug safety and toxicology",
          "Clinical trials overview"
        ],
        keyConcepts: [
          "Drug action depends on pharmacokinetics (what the body does to the drug) and pharmacodynamics (what the drug does to the body)",
          "Genetic polymorphisms in drug-metabolizing enzymes cause variable drug response",
          "Receptor theory explains drug potency and efficacy",
          "Biopharmaceuticals are the fastest-growing class of drugs",
          "Clinical trials follow strict phases (I-IV)"
        ],
        highYieldFacts: [
          "CYP2D6 metabolizes ~25% of all drugs — polymorphisms create poor/ultra-rapid metabolizers",
          "Warfarin dosing depends on CYP2C9 and VKORC1 genotypes",
          "Monoclonal antibodies (mAbs) are the largest class of biopharmaceuticals",
          "Therapeutic index = TD50/ED50 — wider = safer drug",
          "Half-life determines dosing frequency"
        ],
        mnemonics: [
          { term: "ADME", mnemonic: "Absorption (how it enters). Distribution (where it goes). Metabolism (how it's broken down). Excretion (how it leaves)" },
          { term: "Drug-Receptor Theory", mnemonic: "Potency = dose needed (EC50). Efficacy = maximum effect (Emax). Affinity = binding strength. Inverse agonists reduce constitutive activity" }
        ],
        studyTips: [
          "Create drug summary cards: mechanism, indication, side effects",
          "Connect pharmacogenomics to clinical cases",
          "Draw dose-response curves and interpret them",
          "Study CYP450 interactions — they explain most drug interactions",
          "Read FDA pharmacogenomic guidelines for specific drugs"
        ],
        keyTextbooks: [
          "Rang & Dale's Pharmacology (Rang et al.)",
          "Goodman & Gilman's The Pharmacological Basis of Therapeutics",
          "Lehninger Principles of Biochemistry (pharmacology chapters)"
        ],
        onlineResources: [
          { name: "PharmGKB", url: "https://www.pharmgkb.org/", description: "Pharmacogenomics knowledge base with clinical guidelines" },
          { name: "Khan Academy Pharmacology", url: "https://www.khanacademy.org/science/biology/human-biology/pharmacology", description: "Free pharmacology video lessons" }
        ],
        prerequisites: ["biochemistry-i", "organic-chemistry"],
        relatedSubjects: ["genetics-ii-molecular", "biotechnology"]
      },
      {
        id: "gene-technology",
        name: "Gene Technology",
        nameLatin: "Technologia Genetica",
        semester: 2,
        credits: 5,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Advanced genetic engineering techniques — CRISPR-Cas9, gene therapy vectors, transgenic organisms, genome editing, and ethical frameworks for gene technology.",
        whyItMatters: "Gene technology is the flagship course of this program. CRISPR, gene therapy, and genome editing are revolutionizing medicine, agriculture, and our understanding of life itself.",
        examFormat: "Written exam (35%) + Lab project (45%) + Ethics debate (20%)",
        hours: { lecture: 2, practice: 2, lab: 4 },
        topics: [
          "CRISPR-Cas9 mechanism and applications",
          "Base editing and prime editing",
          "Gene therapy — viral and non-viral vectors",
          "AAV vectors for gene delivery",
          "Lentiviral and retroviral vectors",
          "Transgenic and knock-out animal models",
          "Gene drives and ecological implications",
          "Ethics of genome editing",
          "Regulatory frameworks — EMA, FDA",
          "CRISPR in diagnostics (SHERLOCK, DETECTR)"
        ],
        topicDetails: {
          "CRISPR-Cas9 mechanism and applications": "Guide RNA directs Cas9 to target DNA. PAM sequence required. Double-strand break repaired by NHEJ (disruption) or HDR (knock-in). Applications: gene knockout, knock-in, screening, diagnostics.",
          "Gene therapy — viral and non-viral vectors": "Viral vectors: AAV (low immunogenicity, limited cargo), Lentivirus (integrating, larger cargo), Adenovirus (high expression, immunogenic). Non-viral: lipid nanoparticles, electroporation, CRISPR ribonucleoprotein."
        },
        keyConcepts: [
          "CRISPR is programmable — any DNA sequence can be targeted",
          "NHEJ creates knockouts; HDR enables precise edits",
          "Gene therapy delivers functional genes to treat genetic diseases",
          "Delivery is the biggest challenge in gene therapy",
          "Ethical oversight is essential for germline editing"
        ],
        highYieldFacts: [
          "CRISPR was adapted from bacterial adaptive immunity against phages",
          "Sickle cell disease was the first disease treated with CRISPR therapy (Casgevy, 2023)",
          "AAV can package up to ~4.7 kb of DNA",
          "Off-target effects remain a concern for clinical CRISPR applications",
          "Prime editing can make all 12 types of point mutations without double-strand breaks"
        ],
        mnemonics: [
          { term: "CRISPR Mechanism", mnemonic: "Guide RNA + Cas9 → Target DNA (PAM) → Cut (DSB) → NHEJ (knockout) or HDR (knock-in)" },
          { term: "Gene Therapy Vectors", mnemonic: "AAV = safe, small cargo, no integration. Lentivirus = integrating, bigger cargo. Adenovirus = high expression, triggers immunity" }
        ],
        studyTips: [
          "Design CRISPR experiments for real genes — practice guide RNA design",
          "Read Nobel Prize lectures by Doudna and Charpentier",
          "Analyze clinical trial results on ClinicalTrials.gov",
          "Practice the ethics of genome editing — debate with classmates",
          "Use Benchling or CRISPOR tools for guide RNA design"
        ],
        keyTextbooks: [
          "CRISPR: A Guide to the Future of Genetic Engineering (Sherkow)",
          "Molecular Cloning: A Laboratory Manual (Sambrook & Russell)",
          "Gene Therapy (Friedmann & Roblin)"
        ],
        onlineResources: [
          { name: "Addgene CRISPR Guide", url: "https://www.addgene.org/crispr/guide/", description: "Comprehensive CRISPR resource from Addgene" },
          { name: "Benchling", url: "https://www.benchling.com/", description: "Free molecular biology notebook and CRISPR design tool" }
        ],
        prerequisites: ["molecular-biology", "genetics-i"],
        relatedSubjects: ["genetic-engineering", "stem-cell-biology"]
      }
    ]
  },

  4: {
    title: "Applied Research & Professional Practice",
    subtitle: "Year 4 — Research, Innovation & Career",
    description: "Apply all knowledge to advanced research projects, specialized electives, industrial biotechnology, and thesis preparation for a career in genetics and bioengineering.",
    credits: 60,
    survivalTips: [
      "Thesis research is the capstone — choose a mentor and topic you love",
      "Start writing early — the thesis is a marathon, not a sprint",
      "Industrial placements give invaluable real-world experience",
      "Network at conferences — your first job often comes through connections",
      "Specialize now — becoming an expert in one area is more valuable than knowing everything"
    ],
    subjects: [
      {
        id: "genetic-engineering",
        name: "Genetic Engineering",
        nameLatin: "Engineering Genetica",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 10,
        description: "Advanced genetic engineering techniques — vector construction, gene cloning strategies, protein expression optimization, genome-wide screens, and synthetic biology circuits.",
        whyItMatters: "This is the practical application course where you design and execute genetic engineering experiments. It's the culmination of all your molecular biology training.",
        examFormat: "Lab project (60%) + Written exam (25%) + Presentation (15%)",
        hours: { lecture: 2, practice: 2, lab: 5 },
        topics: [
          "Vector design — promoters, MCS, selection markers",
          "Gene cloning strategies — restriction, Gibson, Golden Gate",
          "Protein expression systems — bacterial, yeast, mammalian",
          "Codon optimization for heterologous expression",
          "Genome-wide CRISPR screens",
          "Synthetic biology — genetic circuits",
          "Metabolic engineering",
          "Protein secretion and folding in expression systems",
          "High-throughput screening methods",
          "Troubleshooting genetic engineering experiments"
        ],
        keyConcepts: [
          "Vector design determines expression success",
          "Multiple cloning strategies exist — choose based on application",
          "Codon usage bias affects expression levels significantly",
          "Genome-wide screens identify gene function systematically",
          "Synthetic biology applies engineering principles to biology"
        ],
        highYieldFacts: [
          "Gibson Assembly joins multiple fragments in a single reaction using exonic overlapping sequences",
          "Codon optimization can increase expression 10-100 fold",
          "IPTG-inducible promoters (lac) allow controlled gene expression",
          "CRISPR screens can test every gene in the genome for a phenotype",
          "Synthetic toggle switches and oscillators have been built in E. coli"
        ],
        mnemonics: [
          { term: "Cloning Strategies", mnemonic: "Restriction cloning = old reliable. Gibson = fast, seamless. Golden Gate = modular, combinatorial. Gateway = recombination-based" },
          { term: "Expression Troubleshooting", mnemonic: "No protein? Check: promoter, codon usage, toxicity, folding. Low yield? Try: different strain, temperature, inducer concentration" }
        ],
        studyTips: [
          "Design a complete cloning strategy from start to finish for practice",
          "Read lab protocols on Addgene — they're written by real researchers",
          "Troubleshoot hypothetical experimental failures",
          "Keep a detailed lab notebook — it's your most valuable asset",
          "Present your work regularly to get feedback"
        ],
        keyTextbooks: [
          "Molecular Cloning: A Laboratory Manual (Sambrook & Russell)",
          "DNA Cloning and Analysis (Channappanavar)",
          "Synthetic Biology: A Guide (Brenner et al.)"
        ],
        onlineResources: [
          { name: "Addgene Protocols", url: "https://www.addgene.org/protocols/", description: "Free, peer-reviewed molecular biology protocols" },
          { name: "iGEM Parts Registry", url: "https://parts.igem.org/", description: "Collection of standardized genetic parts for synthetic biology" }
        ],
        prerequisites: ["molecular-biology", "gene-technology"],
        relatedSubjects: ["protein-engineering", "biotechnology"]
      },
      {
        id: "stem-cell-biology",
        name: "Stem Cell Biology & Regenerative Medicine",
        nameLatin: "Biologia Cellularum Stem et Medicina Regenerativa",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Stem cell biology — pluripotency, differentiation, iPSC technology, tissue engineering, organoids, and clinical applications of regenerative medicine.",
        whyItMatters: "Stem cell biology and iPSC technology are transforming medicine. Gene editing of patient-derived iPSCs enables personalized cell therapies for genetic diseases.",
        examFormat: "Written exam (40%) + Research project (40%) + Literature review (20%)",
        hours: { lecture: 3, practice: 1, lab: 3 },
        topics: [
          "Stem cell types — embryonic, adult, induced pluripotent (iPSC)",
          "Pluripotency factors — Oct4, Sox2, Nanog, Klf4",
          "Directed differentiation protocols",
          "3D culture — organoids and spheroids",
          "Tissue engineering scaffolds",
          "iPSC reprogramming technology",
          "iPSC disease modeling",
          "CRISPR-based gene correction in iPSCs",
          "Clinical trials with stem cell therapies",
          "Ethical considerations in stem cell research"
        ],
        keyConcepts: [
          "iPSCs can be generated from any adult cell by reprogramming factors",
          "Directed differentiation guides stem cells to specific cell types",
          "Organoids recapitulate organ structure and function in vitro",
          "iPSCs enable patient-specific disease modeling",
          "Gene correction in iPSCs can create cell therapies for genetic diseases"
        ],
        highYieldFacts: [
          "Yamanaka factors (Oct4, Sox2, Klf4, c-Myc) reprogram somatic cells to iPSCs (Nobel Prize 2012)",
          "Brain organoids can develop rudimentary neural circuits",
          "Casgevy (CRISPR therapy for sickle cell) uses patient HSCs edited ex vivo",
          "Embryonic stem cells are totipotent; adult stem cells are usually multipotent",
          "iPSC technology avoids ethical concerns of embryonic stem cells"
        ],
        mnemonics: [
          { term: "Stem Cell Potency Hierarchy", mnemonic: "Totipotent (1 cell → whole organism). Pluripotent (→ all cell types). Multipotent (→ limited types). Unipotent (→ one type)" },
          { term: "Yamanaka Factors", mnemonic: "OSKM — Oct4, Sox2, Klf4, c-Myc — 'Oh So Kind, Man'" }
        ],
        studyTips: [
          "Read landmark papers: Yamanaka 2006, Thomson 1998, Takahashi 2006",
          "Practice iPSC culture protocols theoretically — understand each step",
          "Connect stem cell biology to CRISPR gene correction applications",
          "Review clinical trials on ClinicalTrials.gov for stem cell therapies",
          "Discuss ethical issues surrounding embryonic vs iPSC research"
        ],
        keyTextbooks: [
          "Stem Cells (Lanza et al.)",
          "Regenerative Medicine (Mao & Vunjak-Novakovic)",
          "Lewin's GENES (stem cell chapters)"
        ],
        onlineResources: [
          { name: "ISSCR Guidelines", url: "https://www.isscr.org/", description: "International Society for Stem Cell Research — guidelines and resources" },
          { name: "StemBook", url: "https://www.stembook.org/", description: "Open-access stem cell biology resource" }
        ],
        prerequisites: ["cell-biology", "gene-technology"],
        relatedSubjects: ["genetic-engineering", "clinical-genetics"]
      },
      {
        id: "protein-engineering",
        name: "Protein Engineering",
        nameLatin: "Engineering Proteinarum",
        semester: 1,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Protein design and engineering — directed evolution, rational design, computational protein design, antibody engineering, and enzyme engineering for industrial applications.",
        whyItMatters: "Protein engineering creates better enzymes, therapeutic antibodies, and novel biomolecules. It combines biochemistry, genetics, and computational methods.",
        examFormat: "Written exam (35%) + Project (50%) + Presentation (15%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: [
          "Protein structure-function relationships",
          "Rational protein design",
          "Directed evolution — error-prone PCR, DNA shuffling",
          "Phage display and library screening",
          "Antibody engineering — humanization, bispecifics",
          "Enzyme engineering for industrial catalysis",
          "Computational protein design (Rosetta, AlphaFold)",
          "Protein stability and folding optimization",
          "Directed evolution Nobel Prize (Frances Arnold 2018)",
          "Applications in diagnostics and therapeutics"
        ],
        keyConcepts: [
          "Structure determines function — engineering structure engineers function",
          "Directed evolution mimics natural selection in the laboratory",
          "Rational design uses structural knowledge to make targeted mutations",
          "Phage display links genotype to phenotype for selection",
          "Computational design can create proteins that don't exist in nature"
        ],
        highYieldFacts: [
          "Directed evolution won the Nobel Prize in Chemistry 2018 (Frances Arnold)",
          "Phage display can screen 10^9+ variants in a single experiment",
          "Antibody humanization reduces immunogenicity while preserving binding",
          "Rosetta and AlphaFold enable de novo protein design",
          "Directed evolution of enzymes can improve activity 1000-fold"
        ],
        mnemonics: [
          { term: "Protein Engineering Strategies", mnemonic: "Rational = know the structure, design mutations. Directed Evolution = random mutation + selection. Computational = AI-designed proteins" },
          { term: "Directed Evolution Cycle", mnemonic: "Diversify (mutagenesis) → Select (screening) → Amplify (grow winners) → Repeat" }
        ],
        studyTips: [
          "Use PyMOL or ChimeraX to visualize protein structures",
          "Practice designing mutagenesis experiments",
          "Read Frances Arnold's Nobel lecture on directed evolution",
          "Work through Rosetta tutorials for computational design",
          "Connect protein engineering to therapeutic antibody development"
        ],
        keyTextbooks: [
          "Protein Engineering and Design (Chen et al.)",
          "Principles of Protein Structure (Schulz & Schirmer)",
          "Molecular Biology of the Cell (Alberts — protein chapters)"
        ],
        onlineResources: [
          { name: "PyMOL Wiki", url: "https://pymol.org/dokuwiki/", description: "Free molecular visualization software documentation" },
          { name: "AlphaFold DB", url: "https://alphafold.ebi.ac.uk/", description: "AI-predicted protein structures for nearly every known protein" }
        ],
        prerequisites: ["biochemistry-i", "molecular-biology"],
        relatedSubjects: ["genetic-engineering", "biotechnology"]
      },
      {
        id: "industrial-biotechnology",
        name: "Industrial Biotechnology",
        nameLatin: "Biotechnologia Industrialis",
        semester: 2,
        credits: 5,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Bioprocess engineering, large-scale fermentation, downstream processing, quality management, regulatory compliance, and commercialization of biotech products.",
        whyItMatters: "Turning a laboratory discovery into a commercial product requires understanding scale-up, regulatory affairs, and quality systems — skills that bridge science and industry.",
        examFormat: "Written exam (40%) + Case studies (35%) + Business plan project (25%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Bioreactor design and operation",
          "Scale-up from lab to industrial scale",
          "Downstream processing — chromatography, filtration",
          "Quality management systems (ISO, GMP)",
          "Regulatory affairs — EMA, FDA approval processes",
          "Biotech product lifecycle",
          "Technology transfer",
          "Biotech business models and startups",
          "Intellectual property in biotechnology",
          "Sustainability in bioprocessing"
        ],
        keyConcepts: [
          "Bioreactor conditions directly determine product quality and yield",
          "Scale-up introduces new challenges (oxygen transfer, mixing, heat dissipation)",
          "Regulatory compliance is mandatory and expensive",
          "Quality by Design (QbD) approaches reduce development risk",
          "IP protection is critical for biotech commercialization"
        ],
        highYieldFacts: [
          "Antibody production requires CHO cells in 10,000+ liter bioreactors",
          "Downstream processing can account for 50-80% of total production costs",
          "FDA approval of a new drug costs ~$2.6 billion and takes 10-15 years",
          "Single-use bioreactors reduce contamination risk and turnaround time",
          "GMP requires complete documentation of every manufacturing step"
        ],
        mnemonics: [
          { term: "Bioreactor Parameters", mnemonic: "DOT (dissolved oxygen), pH, temperature, agitation, feed strategy — the 5 key parameters to optimize" },
          { term: "Drug Approval Phases", mnemonic: "Phase I (safety, 20-80 people). Phase II (efficacy, 100-300). Phase III (large-scale, 1000+). Phase IV (post-market surveillance)" }
        ],
        studyTips: [
          "Watch virtual bioreactor tours from major companies",
          "Read FDA and EMA guidelines for biopharmaceuticals",
          "Practice bioprocess calculations (volumetric productivity, yield)",
          "Study successful biotech startup case studies (Genentech, Moderna)",
          "Learn about single-use technology and continuous manufacturing"
        ],
        keyTextbooks: [
          "Biochemical Engineering (Bailey & Ollis)",
          "Bioprocess Engineering (Shuler & Kargi)",
          "Biotechnology: Products of Downstream Processing (Gemeiner)"
        ],
        onlineResources: [
          { name: "ISPE Guidelines", url: "https://ispe.org/", description: "International Society for Pharmaceutical Engineering" },
          { name: "FDA Guidance Documents", url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents", description: "FDA regulatory guidance for biotech products" }
        ],
        prerequisites: ["biotechnology", "biochemistry-i"],
        relatedSubjects: ["genetic-engineering", "protein-engineering"]
      },
      {
        id: "clinical-genetics",
        name: "Clinical Genetics & Genomic Medicine",
        nameLatin: "Genetica Clinica et Medicina Genomica",
        semester: 2,
        credits: 4,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Genetic testing methods, clinical genomics, rare disease diagnosis, genetic counseling principles, and the implementation of genomics in clinical practice.",
        whyItMatters: "Clinical genetics applies everything you've learned to real patients. Understanding genetic testing and genomic medicine prepares you for careers in diagnostics and personalized healthcare.",
        examFormat: "Written exam (45%) + Case studies (35%) + Clinical observation report (20%)",
        hours: { lecture: 3, practice: 1, lab: 1 },
        topics: [
          "Genetic testing methods — karyotyping, FISH, MLPA, sequencing",
          "Whole genome and whole exome sequencing analysis",
          "Rare disease diagnosis — the diagnostic odyssey",
          "Newborn screening programs",
          "Carrier testing and prenatal diagnosis",
          "Genetic counseling principles",
          "Pharmacogenomic testing in clinical practice",
          "Tumor genomics and precision oncology",
          "Ethical issues in genetic testing",
          "Health economics of genomic medicine"
        ],
        keyConcepts: [
          "Genetic testing ranges from targeted to genome-wide analysis",
          "Whole exome sequencing diagnoses ~30% of rare disease cases",
          "Genetic counseling is essential before and after genetic testing",
          "Precision oncology matches cancer treatment to tumor mutations",
          "Incidental findings in genomic testing create ethical dilemmas"
        ],
        highYieldFacts: [
          "Over 7,000 rare diseases affect ~300 million people globally",
          "Average time to diagnose a rare disease: 5-7 years",
          "NIPT (Non-Invasive Prenatal Testing) analyzes fetal DNA from maternal blood",
          "Tumor mutational burden (TMB) predicts immunotherapy response",
          "Genetic testing costs have dropped from $3B (Human Genome Project) to ~$200"
        ],
        mnemonics: [
          { term: "Genetic Testing Hierarchy", mnemonic: "Karyotype (chromosomes) → FISH (specific regions) → MLPA (copy number) → NGS (genes/exome) → WGS (whole genome)" },
          { term: "Rare Disease Diagnosis", mnemonic: "Phenotype → OMIM search → Candidate genes → Genetic testing → Diagnosis. The 'diagnostic odyssey' averages 5-7 years" }
        ],
        studyTips: [
          "Review OMIM database for genetic disease descriptions",
          "Practice interpreting genetic test reports",
          "Read case studies from Undiagnosed Diseases Programs",
          "Understand the difference between diagnostic, predictive, and carrier testing",
          "Discuss ethical dilemmas in genetic testing with classmates"
        ],
        keyTextbooks: [
          "Thompson & Thompson Genetics in Medicine (Nussbaum et al.)",
          "Principles of Clinical Genetics (Read & Donnai)",
          "Emery's Elements of Medical Genetics (Turnpenny & Ellard)"
        ],
        onlineResources: [
          { name: "OMIM", url: "https://omim.org/", description: "Online Mendelian Inheritance in Man — comprehensive genetic disease database" },
          { name: "GeneReviews (NCBI)", url: "https://www.ncbi.nlm.nih.gov/books/NBK1116/", description: "Expert-authored disease descriptions for clinical use" }
        ],
        prerequisites: ["genetics-ii-molecular", "bioinformatics"],
        relatedSubjects: ["pharmacology", "stem-cell-biology"]
      },
      {
        id: "thesis-research",
        name: "Bachelor Thesis Research",
        nameLatin: "Thesis Triennialis Baccalaureatus",
        semester: 2,
        credits: 8,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 12,
        description: "Independent research project under faculty supervision — literature review, experimental design, data collection, analysis, and thesis writing.",
        whyItMatters: "The thesis is the capstone of your degree. It demonstrates your ability to conduct independent research and prepares you for graduate studies or industrial R&D careers.",
        examFormat: "Thesis document (60%) + Defense presentation (25%) + Supervisor evaluation (15%)",
        hours: { lecture: 0, practice: 0, lab: 10 },
        topics: [
          "Research methodology and experimental design",
          "Literature review and critical analysis",
          "Data collection and experimental execution",
          "Statistical analysis and interpretation",
          "Thesis writing — IMRAD format",
          "Academic integrity and plagiarism avoidance",
          "Oral defense preparation",
          "Scientific poster creation",
          "Research ethics and IRB approval",
          "Publishing scientific results"
        ],
        keyConcepts: [
          "Good research starts with a clear, answerable question",
          "Literature review identifies gaps that justify your research",
          "Experimental design must include appropriate controls",
          "Data analysis must be objective and reproducible",
          "A thesis demonstrates mastery of the entire research process"
        ],
        studyTips: [
          "Choose a supervisor whose research genuinely interests you",
          "Start the literature review in semester 1 — don't wait",
          "Write a detailed timeline with milestones",
          "Meet with your supervisor regularly (weekly if possible)",
          "Start writing the methods section while doing experiments",
          "Practice your thesis defense with friends and family"
        ],
        keyTextbooks: [
          "How to Write and Publish a Scientific Paper (Day & Gastel)",
          "The Craft of Research (Booth, Colomb, Williams)",
          "Research Design in Political Science (Geddes)"
        ],
        onlineResources: [
          { name: "Google Scholar", url: "https://scholar.google.com/", description: "Search for academic papers and theses" },
          { name: "ResearchGate", url: "https://www.researchgate.net/", description: "Academic social network for sharing research" }
        ],
        prerequisites: [],
        relatedSubjects: []
      },
      {
        id: "ethics-law-biotech",
        name: "Ethics & Law in Biotechnology",
        nameLatin: "Ethica et Lex in Biotechnologia",
        semester: 2,
        credits: 4,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Ethical frameworks, bioethics, intellectual property law, patent law, biosafety regulations, and societal implications of genetic engineering and biotechnology.",
        whyItMatters: "Every genetic engineer must understand the ethical and legal landscape. Patent law protects your innovations; bioethics guides responsible research and applications.",
        examFormat: "Written exam (40%) + Ethics case analysis (35%) + Debate participation (25%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "Bioethical frameworks — utilitarianism, deontology, virtue ethics",
          "Ethics of genetic engineering and genome editing",
          "Animal experimentation ethics — 3Rs principle",
          "Informed consent and research ethics",
          "Patent law for biotechnology inventions",
          "Genetic data privacy — GDPR and genetic discrimination",
          "Biosafety levels and regulations",
          "Environmental release of GMOs",
          "Equity and access in genomic medicine",
          "Biosecurity and dual-use research"
        ],
        keyConcepts: [
          "Bioethics provides frameworks for responsible innovation",
          "Patent law protects biotechnology inventions (20-year monopoly)",
          "The 3Rs principle: Replace, Reduce, Refine animal experimentation",
          "Genetic privacy is a fundamental right in many jurisdictions",
          "Dual-use research requires special oversight (beneficial vs harmful applications)"
        ],
        highYieldFacts: [
          "Myriad Genetics held the BRCA1/2 patent until 2013 (Association for Molecular Pathology v. Myriad)",
          "The 3Rs principle: Replace, Reduce, Refine animal experiments",
          "GDPR classifies genetic data as 'special category' requiring explicit consent",
          "The Asilomar Conference (1975) established voluntary guidelines for recombinant DNA research",
          "He Jiankui was sentenced to 3 years in prison for illegal germline editing in China (2019)"
        ],
        mnemonics: [
          { term: "Bioethics Frameworks", mnemonic: "Utilitarianism = greatest good for greatest number. Deontology = duty-based rules. Virtue Ethics = character of the moral agent" },
          { term: "3Rs of Animal Experimentation", mnemonic: "Replace (use alternatives). Reduce (fewer animals). Refine (minimize suffering)" }
        ],
        studyTips: [
          "Read the Belmont Report and Declaration of Helsinki",
          "Follow CRISPR babies case — it's the defining ethics case of our time",
          "Practice analyzing ethical dilemmas using multiple frameworks",
          "Learn patent basics — freedom to operate, novelty, non-obviousness",
          "Debate controversial topics: germline editing, gene drives, GMO labeling"
        ],
        keyTextbooks: [
          "Bioethics: An Introduction (Mappes & DeGrazia)",
          "Ethics of Biotechnology (Baird)",
          "Biotechnology Law (Krattiger)"
        ],
        onlineResources: [
          { name: "WHO Ethics & Governance of AI", url: "https://www.who.int/health-topics/ethics", description: "WHO guidance on ethical frameworks for health technologies" },
          { name: "USPTO Patent Basics", url: "https://www.uspto.gov/learning-and-resources", description: "US Patent and Trademark Office educational resources" }
        ],
        prerequisites: [],
        relatedSubjects: ["gene-technology", "genetic-engineering"]
      }
    ]
  }
};
