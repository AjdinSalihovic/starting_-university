// ═══════════════════════════════════════════════════════════════════════════════
// Genetics and Bioengineering — Educational Guide for All Subjects
// ═══════════════════════════════════════════════════════════════════════════════

export const BIOENG_EDUCATIONAL_GUIDE = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "general-biology": {
    overview: "General Biology is your entry point into the biological sciences. You must master cell structure, the central dogma, and basic genetics — these concepts appear in every subsequent course.",
    priorities: [
      { topic: "Cell organelles and their functions", level: "Critical", why: "Every advanced topic assumes you know what mitochondria, ribosomes, and the ER do" },
      { topic: "DNA → RNA → Protein (central dogma)", level: "Critical", why: "This is the single most important concept in modern biology and the foundation of genetic engineering" },
      { topic: "Mitosis and meiosis differences", level: "High", why: "Confusion here cascades into genetics and molecular biology errors" },
      { topic: "Mendelian genetics basics", level: "High", why: "Punnett squares and inheritance patterns are prerequisites for the entire genetics track" },
      { topic: "Evolution by natural selection", level: "Medium", why: "Provides the conceptual framework for understanding genetic variation and population genetics" }
    ],
    keyConcepts: [
      "Cell theory — all living organisms are made of cells",
      "Central dogma: DNA is transcribed to RNA, translated to protein",
      "Enzymes are biological catalysts that speed up reactions",
      "Homeostasis maintains stable internal conditions",
      "Evolution by natural selection explains biodiversity"
    ],
    examFocus: "Cell structure identification, central dogma steps, Mendelian crosses (monohybrid and dihybrid), and basic ecology concepts.",
    commonMistakes: [
      "Confusing mitosis (somatic) with meiosis (reproductive)",
      "Forgetting that RNA is single-stranded while DNA is double-stranded",
      "Mixing up dominant and recessive in Punnett square problems",
      "Not understanding that enzymes are proteins (not DNA or RNA)"
    ],
    studyApproach: "Start with cell biology as your anchor — everything else connects to it. Draw diagrams from memory, practice Punnett squares daily, and connect concepts to real-world examples."
  },

  "general-chemistry": {
    overview: "General Chemistry provides the chemical vocabulary and conceptual tools needed for biochemistry, pharmacology, and molecular biology.",
    priorities: [
      { topic: "Stoichiometry and mole concept", level: "Critical", why: "Calculations in every chemistry and biochemistry course depend on mastering the mole" },
      { topic: "Chemical bonding types and properties", level: "Critical", why: "Understanding ionic vs covalent bonds explains molecular behavior in biological systems" },
      { topic: "pH and buffer systems", level: "High", why: "Buffers maintain blood pH and enzyme function — essential for biochemistry" },
      { topic: "Thermodynamics (enthalpy, entropy, Gibbs energy)", level: "High", why: "Energy changes drive all biological reactions and protein folding" },
      { topic: "Electron configuration and periodic trends", level: "Medium", why: "Chemical reactivity is determined by electron arrangement" }
    ],
    keyConcepts: [
      "Conservation of mass governs stoichiometric calculations",
      "Electron configuration determines chemical properties",
      "pH = -log[H⁺] — each unit is a 10-fold change",
      "ΔG < 0 for spontaneous reactions (thermodynamic favorability)",
      "Intermolecular forces determine boiling points and solubility"
    ],
    examFocus: "Stoichiometry problems, pH/buffer calculations, Lewis structures, VSEPR geometry predictions, and thermochemistry calculations.",
    commonMistakes: [
      "Confusing molarity with molality",
      "Forgetting to balance equations before stoichiometric calculations",
      "Not converting units consistently (mL to L, mg to g)",
      "Mistaking exothermic (ΔH < 0) for endothermic (ΔH > 0)"
    ],
    studyApproach: "Practice calculations every day — chemistry is learned by doing, not reading. Master the mole concept first; everything else builds on it."
  },

  "math-biologists": {
    overview: "Mathematics for Biologists equips you with quantitative tools for population modeling, experimental analysis, and bioinformatics.",
    priorities: [
      { topic: "Derivatives and rate of change", level: "Critical", why: "Enzyme kinetics and population growth models rely on differential calculus" },
      { topic: "Probability and distributions", level: "Critical", why: "Genetics and biostatistics are fundamentally probabilistic" },
      { topic: "Statistical hypothesis testing", level: "High", why: "Every experiment requires statistical validation of results" },
      { topic: "Differential equations for growth models", level: "High", why: "Population genetics and metabolic modeling use ODEs" },
      { topic: "Linear algebra basics", level: "Medium", why: "Bioinformatics and genomics rely on matrix operations" }
    ],
    keyConcepts: [
      "Derivatives measure instantaneous rate of change",
      "The normal distribution describes many biological measurements",
      "p-values quantify evidence against the null hypothesis",
      "Logistic growth models include carrying capacity limitations",
      "Matrix operations underpin principal component analysis in genomics"
    ],
    examFocus: "Differentiation/integration problems, probability calculations, statistical test selection and interpretation, and population modeling.",
    commonMistakes: [
      "Confusing correlation with causation in statistics",
      "Applying parametric tests to non-normal data without checking assumptions",
      "Forgetting that derivatives require limit definitions, not just rules",
      "Not interpreting p-values correctly (they don't prove the null hypothesis is false)"
    ],
    studyApproach: "Work through practice problems daily. Connect every mathematical concept to a biological application — this makes abstract math tangible and memorable."
  },

  "physics-life-sciences": {
    overview: "Physics for Life Sciences connects physical principles to biological systems and medical imaging technologies.",
    priorities: [
      { topic: "Fluid mechanics and blood flow", level: "Critical", why: "Understanding circulation requires Poiseuille's law and pressure-flow relationships" },
      { topic: "Optics and microscopy", level: "High", why: "Microscopy is the primary tool for observing cells and tissues" },
      { topic: "Nuclear physics and radiation", level: "High", why: "MRI, CT, and PET imaging all rely on nuclear and electromagnetic physics" },
      { topic: "Thermodynamics in biology", level: "High", why: "Protein folding and molecular interactions are governed by thermodynamic principles" },
      { topic: "Biophysics of molecular motors", level: "Medium", why: "Understanding how cells move cargo provides insight into cellular engineering" }
    ],
    keyConcepts: [
      "Energy conservation applies universally to biological processes",
      "Blood flow follows Poiseuille's law (resistance ∝ 1/r⁴)",
      "MRI uses hydrogen proton relaxation in magnetic fields",
      "Diffusion is the dominant transport mechanism at cellular scales",
      "X-ray imaging depends on differential tissue absorption"
    ],
    examFocus: "Fluid dynamics calculations, optics problems (lens equation), radiation dose calculations, and energy conversion in biological systems.",
    commonMistakes: [
      "Confusing mass with weight in force calculations",
      "Forgetting that MRI uses non-ionizing radiation (unlike CT/X-ray)",
      "Not understanding the relationship between frequency and energy in electromagnetic radiation",
      "Confusing velocity with speed in vector problems"
    ],
    studyApproach: "Always ask 'what is the biological application?' when learning a new physics concept. Use PhET simulations for interactive visualization."
  },

  "intro-bioengineering": {
    overview: "Introduction to Bioengineering provides the big picture of how biology, engineering, and technology intersect.",
    priorities: [
      { topic: "CRISPR revolution and applications", level: "Critical", why: "CRISPR is the defining technology of modern genetics and bioengineering" },
      { topic: "Genetic engineering overview", level: "Critical", why: "Understanding the toolbox of genetic engineering motivates all advanced courses" },
      { topic: "Bioethics and regulation", level: "High", why: "Every biotechnologist must understand the ethical and legal landscape" },
      { topic: "Bioprocessing and fermentation", level: "High", why: "Industrial applications of biology require bioprocess engineering knowledge" },
      { topic: "Career paths in bioengineering", level: "Medium", why: "Knowing career options helps you plan your specialization early" }
    ],
    keyConcepts: [
      "Bioengineering bridges biology with engineering principles",
      "CRISPR was adapted from a bacterial immune system",
      "Synthetic biology designs new biological systems from scratch",
      "Tissue engineering combines cells, scaffolds, and growth factors",
      "Biotechnology market exceeds $1.5 trillion globally"
    ],
    examFocus: "Understanding of major biotechnologies, their applications, and ethical implications. Project-based assessment is common.",
    commonMistakes: [
      "Confusing genetic engineering with synthetic biology (they overlap but differ)",
      "Thinking CRISPR is the only genome editing tool (TALENs, ZFNs also exist)",
      "Underestimating the importance of bioethics in career planning",
      "Not recognizing the economic impact of biotechnology"
    ],
    studyApproach: "Follow biotech news (Nature Biotechnology, STAT News). Watch documentaries on CRISPR and the Human Genome Project. Start a concept map linking all bioengineering subfields."
  },

  "academic-writing": {
    overview: "Scientific Writing & Communication develops essential skills for presenting research clearly and professionally.",
    priorities: [
      { topic: "IMRAD paper structure", level: "Critical", why: "Every scientific paper follows this format — you must master it early" },
      { topic: "Literature review methodology", level: "High", why: "Your thesis and every research project require comprehensive literature analysis" },
      { topic: "Data visualization principles", level: "High", why: "Figures and tables communicate results more effectively than text" },
      { topic: "Oral presentation skills", level: "Medium", why: "Conference presentations and thesis defense require confident public speaking" },
      { topic: "Peer review process", level: "Medium", why: "Understanding peer review improves your own writing and critical evaluation" }
    ],
    keyConcepts: [
      "IMRAD: Introduction, Methods, Results, and Discussion",
      "Scientific writing values clarity, precision, and objectivity",
      "Proper citation prevents plagiarism and enables verification",
      "Figures must be self-explanatory with clear captions",
      "The peer review process improves scientific quality"
    ],
    examFocus: "Portfolio of written work (lab reports, abstracts, reviews) and oral presentations evaluated for clarity and scientific accuracy.",
    commonMistakes: [
      "Writing in first person excessively in scientific papers",
      "Not citing sources properly — always attribute ideas",
      "Making figures too complex or not labeling axes properly",
      "Using jargon without defining it for the audience"
    ],
    studyApproach: "Read 5 published papers per week. Write regularly — even short summaries. Practice presenting to friends and learn LaTeX for professional formatting."
  },

  "english-science": {
    overview: "English for Science builds language proficiency for reading papers, writing abstracts, and presenting research internationally.",
    priorities: [
      { topic: "Scientific vocabulary acquisition", level: "Critical", why: "Understanding terminology is essential for reading papers and communicating" },
      { topic: "Reading research papers efficiently", level: "Critical", why: "Paper reading is a daily activity in research careers" },
      { topic: "Writing scientific abstracts", level: "High", why: "Abstracts are the most-read part of any paper" },
      { topic: "Oral presentation in English", level: "High", why: "International conferences require English presentations" },
      { topic: "Academic email correspondence", level: "Medium", why: "Professional communication is crucial for networking and collaboration" }
    ],
    keyConcepts: [
      "Scientific English has specific conventions different from everyday language",
      "Abstracts follow a strict structure (background, methods, results, conclusion)",
      "Active reading strategies improve comprehension and retention",
      "Professional emails require clear subject lines and structured content",
      "Translation requires understanding both languages' scientific conventions"
    ],
    examFocus: "Paper presentations, abstract writing, and comprehension of scientific texts in English.",
    commonMistakes: [
      "Using informal language in scientific writing",
      "Not proofreading for grammar errors in abstracts",
      "Failing to structure oral presentations logically",
      "Not practicing pronunciation of scientific terms"
    ],
    studyApproach: "Read one English paper per day (even just the abstract). Listen to Nature Podcast and Science Weekly. Keep a glossary of scientific terms."
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "cell-biology": {
    overview: "Cell Biology dives deep into eukaryotic cell structure, signaling, and cell death pathways — essential for understanding genetic engineering targets.",
    priorities: [
      { topic: "Cell cycle regulation and checkpoints", level: "Critical", why: "Checkpoint failure leads to cancer — understanding this is crucial for genetics" },
      { topic: "Signal transduction pathways", level: "Critical", why: "Signaling pathways are targets for drug development and genetic engineering" },
      { topic: "Apoptosis mechanisms", level: "High", why: "Programmed cell death is essential for development and is a target for cancer therapy" },
      { topic: "Cytoskeleton components and functions", level: "High", why: "Cell structure and movement depend on the cytoskeleton" },
      { topic: "Stem cell biology introduction", level: "Medium", why: "Foundation for the Year 4 stem cell specialization course" }
    ],
    keyConcepts: [
      "Cell cycle checkpoints (G1/S, G2/M, spindle) prevent uncontrolled division",
      "Signal transduction amplifies extracellular signals into cellular responses",
      "p53 is the guardian of the genome — most commonly mutated gene in cancer",
      "Apoptosis is orderly (caspase cascade) while necrosis causes inflammation",
      "Stem cells have self-renewal capacity and can differentiate into multiple lineages"
    ],
    examFocus: "Identifying organelles, explaining signaling cascades, comparing apoptosis pathways, and analyzing cell cycle disorders.",
    commonMistakes: [
      "Confusing intrinsic (mitochondrial) and extrinsic (death receptor) apoptosis pathways",
      "Not understanding that kinases phosphorylate and phosphatases dephosphorylate",
      "Forgetting that Ras is a GTPase (active when bound to GTP, inactive with GDP)",
      "Mixing up cyclin-CDK functions in different cell cycle phases"
    ],
    studyApproach: "Draw signaling pathways from memory. Use Cell Signaling Technology website for pathway diagrams. Connect every pathway to disease (cancer, neurodegeneration)."
  },

  "molecular-biology": {
    overview: "Molecular Biology is the core of your degree — DNA replication, gene expression, and recombinant DNA technology are the tools of genetic engineering.",
    priorities: [
      { topic: "DNA replication mechanism", level: "Critical", why: "Understanding replication is essential for PCR, sequencing, and cloning" },
      { topic: "Transcription and gene regulation", level: "Critical", why: "Controlling gene expression is the goal of genetic engineering" },
      { topic: "Recombinant DNA technology", level: "Critical", why: "This is the practical toolkit for every genetic engineering application" },
      { topic: "PCR and gel electrophoresis", level: "High", why: "These are the most-used techniques in molecular biology labs" },
      { topic: "Epigenetics", level: "High", why: "Epigenetic modifications regulate gene expression without changing DNA sequence" }
    ],
    keyConcepts: [
      "DNA replication is semi-conservative and bidirectional",
      "Promoters, enhancers, and transcription factors control gene expression",
      "Alternative splicing creates protein diversity from limited genes",
      "PCR amplifies specific DNA sequences exponentially",
      "Epigenetic marks (methylation, acetylation) regulate chromatin accessibility"
    ],
    examFocus: "Replication fork mechanisms, PCR calculations, gene regulation diagrams, cloning strategy design, and electrophoresis interpretation.",
    commonMistakes: [
      "Confusing leading and lagging strand synthesis",
      "Forgetting that DNA polymerase needs a primer to start",
      "Not understanding the difference between transcription and translation",
      "Miscounting PCR cycles — each cycle doubles the target (2^n)"
    ],
    studyApproach: "Draw replication forks and gene expression pathways from memory repeatedly. Practice PCR calculations. Read original CRISPR papers."
  },

  "genetics-i": {
    overview: "Genetics I builds the foundation of inheritance analysis — from Mendel's peas to population genetics and genetic disease.",
    priorities: [
      { topic: "Mendelian inheritance patterns", level: "Critical", why: "All genetic analysis starts with understanding dominant/recessive inheritance" },
      { topic: "Linkage and recombination mapping", level: "Critical", why: "Gene mapping was historically crucial and remains important for GWAS interpretation" },
      { topic: "Pedigree analysis", level: "High", why: "Clinical genetics relies heavily on family history interpretation" },
      { topic: "Hardy-Weinberg equilibrium", level: "High", why: "Population genetics is the basis for understanding genetic variation and disease frequency" },
      { topic: "Chromosomal abnormalities", level: "High", why: "Aneuploidy and translocations cause genetic disorders and cancer" }
    ],
    keyConcepts: [
      "Mendel's law of segregation: alleles separate during gamete formation",
      "Recombination frequency maps gene distance on chromosomes",
      "Hardy-Weinberg: p² + 2pq + q² = 1 (genotype frequencies in equilibrium)",
      "Pedigree analysis determines inheritance mode from family history",
      "Genetic variation arises from mutation, recombination, and independent assortment"
    ],
    examFocus: "Punnett square calculations, pedigree interpretation, Hardy-Weinberg problems, linkage mapping, and genetic risk assessment.",
    commonMistakes: [
      "Assuming all traits follow simple Mendelian inheritance (most don't)",
      "Confusing incomplete dominance with codominance",
      "Not accounting for sex-linkage in pedigree analysis",
      "Forgetting that Hardy-Weinberg assumes no evolutionary forces"
    ],
    studyApproach: "Solve pedigree problems daily. Practice Punnett squares until they're automatic. Work through Hardy-Weinberg population problems. Use Utah's Learn.Genetics interactive tools."
  },

  "biochemistry-i": {
    overview: "Biochemistry I connects chemistry to biology through protein structure, enzyme kinetics, and metabolic pathways.",
    priorities: [
      { topic: "Michaelis-Menten enzyme kinetics", level: "Critical", why: "Enzyme kinetics quantifies drug targets and metabolic enzymes" },
      { topic: "Glycolysis and TCA cycle", level: "Critical", why: "Energy metabolism is fundamental to all cellular processes" },
      { topic: "Protein structure levels", level: "High", why: "Structure determines function — essential for protein engineering" },
      { topic: "Oxidative phosphorylation", level: "High", why: "ATP production is the primary energy source for cells" },
      { topic: "Membrane structure and transport", level: "High", why: "Drug delivery and gene therapy vectors must cross membranes" }
    ],
    keyConcepts: [
      "Km measures substrate affinity (low Km = high affinity)",
      "Protein structure: primary (sequence) → secondary (α-helix, β-sheet) → tertiary (3D) → quaternary (multi-subunit)",
      "Glycolysis: glucose → 2 pyruvate + 2 ATP + 2 NADH (anaerobic)",
      "TCA cycle: complete oxidation of acetyl-CoA to CO₂ with NADH/FADH₂ production",
      "Chemiosmosis: proton gradient drives ATP synthase (Peter Mitchell, Nobel 1978)"
    ],
    examFocus: "Michaelis-Menten calculations, metabolic pathway diagrams, protein structure identification, and enzyme inhibition analysis.",
    commonMistakes: [
      "Confusing competitive (increases Km) with non-competitive inhibition (decreases Vmax)",
      "Forgetting that glycolysis is anaerobic (doesn't need oxygen)",
      "Mixing up the order of metabolic pathways",
      "Not understanding that protein denaturation destroys structure and function"
    ],
    studyApproach: "Draw metabolic pathways with all intermediates and enzymes from memory. Practice Michaelis-Menten calculations. Use PyMOL to visualize protein structures."
  },

  "organic-chemistry": {
    overview: "Organic Chemistry provides the chemical foundation for understanding biomolecules and designing drugs and molecular tools.",
    priorities: [
      { topic: "Reaction mechanisms (SN1, SN2, E1, E2)", level: "Critical", why: "Mechanisms explain how reactions occur and predict products" },
      { topic: "Stereochemistry and chirality", level: "Critical", why: "Biological molecules are stereospecific — chirality determines activity" },
      { topic: "Functional group chemistry", level: "High", why: "Biomolecules are built from functional groups you learn here" },
      { topic: "Amino acid and peptide chemistry", level: "High", why: "Directly relevant to protein structure and engineering" },
      { topic: "Spectroscopy (NMR, IR, Mass Spec)", level: "High", why: "Essential tools for identifying molecules in the lab" }
    ],
    keyConcepts: [
      "Carbon's tetravalence enables immense molecular diversity",
      "SN2 proceeds with inversion of configuration (backside attack)",
      "L-amino acids are used in proteins; D-sugars in nucleic acids",
      "Peptide bonds have partial double bond character (planar)",
      "NMR chemical shifts identify proton environments in molecules"
    ],
    examFocus: "Reaction mechanism arrows, stereochemistry assignments (R/S), spectroscopy interpretation, and multi-step synthesis problems.",
    commonMistakes: [
      "Drawing mechanism arrows in the wrong direction (from nucleophile to electrophile)",
      "Confusing R and S configurations",
      "Not recognizing when a reaction is stereospecific vs stereoselective",
      "Misinterpreting NMR splitting patterns"
    ],
    studyApproach: "Build molecular models for stereochemistry. Practice reaction mechanisms with curly arrows daily. Make a reaction summary chart organized by functional group."
  },

  "biostatistics": {
    overview: "Biostatistics provides the statistical toolkit for analyzing biological data and validating experimental results.",
    priorities: [
      { topic: "Hypothesis testing (t-tests, ANOVA)", level: "Critical", why: "Every experiment requires statistical validation of results" },
      { topic: "Regression analysis", level: "Critical", why: "Modeling relationships between variables is fundamental to data analysis" },
      { topic: "R programming", level: "High", why: "R is the standard tool for biological data analysis and publication" },
      { topic: "Power analysis and sample size", level: "High", why: "Proper experimental design requires adequate statistical power" },
      { topic: "Multiple testing correction", level: "High", why: "Genomic studies test thousands of hypotheses simultaneously" }
    ],
    keyConcepts: [
      "p < 0.05 means < 5% probability the result occurred by chance",
      "Type I error = false positive; Type II error = false negative",
      "R² measures the proportion of variance explained by a model",
      "ANOVA extends the t-test to 3+ groups",
      "Multiple testing correction (Bonferroni, FDR) is essential for omics data"
    ],
    examFocus: "Selecting appropriate statistical tests, interpreting p-values and confidence intervals, writing R code for analysis, and interpreting regression output.",
    commonMistakes: [
      "Using p-values as the only measure of evidence (ignore effect sizes)",
      "Not checking statistical assumptions before applying parametric tests",
      "Forgetting to correct for multiple comparisons in genomic studies",
      "Confusing statistical significance with practical significance"
    ],
    studyApproach: "Install R/RStudio on day one. Work through real biological datasets. Practice interpreting p-values, confidence intervals, and effect sizes from published papers."
  },

  "microbiology": {
    overview: "Microbiology covers the microorganisms that serve as tools for genetic engineering and biotechnology production.",
    priorities: [
      { topic: "Bacterial genetics — plasmids, conjugation", level: "Critical", why: "Plasmids are the vectors of genetic engineering" },
      { topic: "Viral biology and replication cycles", level: "Critical", why: "Viral vectors are essential for gene therapy" },
      { topic: "Aseptic technique and lab skills", level: "High", why: "All molecular biology work requires contamination-free conditions" },
      { topic: "Fermentation and bioprocessing", level: "High", why: "Industrial biotechnology depends on microbial fermentation" },
      { topic: "Antibiotic resistance mechanisms", level: "High", why: "Selection markers in genetic engineering use antibiotic resistance genes" }
    ],
    keyConcepts: [
      "E. coli is the workhorse of molecular biology (well-characterized, fast-growing)",
      "Plasmids carry selectable markers (antibiotic resistance) for genetic engineering",
      "Lytic cycle destroys host; lysogenic cycle integrates into genome",
      "Biofilms are 1000x more resistant to antibiotics than planktonic cells",
      "Bacterial shapes: coccus (sphere), bacillus (rod), spirillum (spiral)"
    ],
    examFocus: "Bacterial identification, plasmid mapping, viral replication cycle comparison, and aseptic technique procedures.",
    commonMistakes: [
      "Confusing lytic and lysogenic viral cycles",
      "Not understanding how selection markers work in cloning",
      "Forgetting that E. coli grows optimally at 37°C",
      "Mixing up bacterial shapes and their taxonomic significance"
    ],
    studyApproach: "Practice aseptic technique in every lab session. Make comparison tables for bacterial vs viral vs eukaryotic features. Study plasmid map interpretation."
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "genetics-ii-molecular": {
    overview: "Genetics II advances to complex inheritance, cancer genetics, and the genomic tools that drive precision medicine.",
    priorities: [
      { topic: "Cancer genetics — oncogenes and tumor suppressors", level: "Critical", why: "Cancer is fundamentally a genetic disease — understanding it is essential for bioengineering" },
      { topic: "GWAS methodology and interpretation", level: "Critical", why: "GWAS identifies disease-associated variants for drug target discovery" },
      { topic: "Epigenetics and gene imprinting", level: "High", why: "Epigenetics is a major frontier in genetics and drug development" },
      { topic: "Pharmacogenomics", level: "High", why: "Personalized medicine depends on genetic variation in drug response" },
      { topic: "Polygenic risk scores", level: "Medium", why: "PRS is the emerging tool for disease risk prediction" }
    ],
    keyConcepts: [
      "Oncogenes: gain-of-function mutations in proto-oncogenes (Ras, Myc)",
      "Tumor suppressors: loss-of-function mutations (p53, Rb, BRCA1/2)",
      "Knudson's two-hit hypothesis: both alleles must be inactivated for tumor suppressors",
      "GWAS tests millions of SNPs for association with traits/diseases",
      "Pharmacogenomics: CYP450 polymorphisms determine drug metabolism rates"
    ],
    examFocus: "Cancer genetics analysis, GWAS interpretation, pedigree analysis for complex traits, and pharmacogenomic case studies.",
    commonMistakes: [
      "Confusing oncogenes (gain-of-function) with tumor suppressors (loss-of-function)",
      "Thinking GWAS proves causation (it identifies associations only)",
      "Not understanding that common variants have small effect sizes individually",
      "Forgetting that epigenetic changes can be inherited across cell divisions"
    ],
    studyApproach: "Read clinical cancer genetics case studies. Analyze real GWAS results from the GWAS Catalog. Practice calculating genetic risk from allele frequencies."
  },

  "bioinformatics": {
    overview: "Bioinformatics turns raw sequence data into biological knowledge — the computational backbone of modern genetics.",
    priorities: [
      { topic: "Sequence alignment (BLAST, dynamic programming)", level: "Critical", why: "Sequence comparison is the most fundamental bioinformatics operation" },
      { topic: "NGS data analysis", level: "Critical", why: "Next-generation sequencing produces the data that drives genomics" },
      { topic: "Python and R programming", level: "Critical", why: "Programming is the essential skill for bioinformatics" },
      { topic: "Phylogenetic analysis", level: "High", why: "Evolutionary analysis is important for understanding gene function" },
      { topic: "Machine learning in biology", level: "Medium", why: "ML is increasingly used for prediction in genomics and drug discovery" }
    ],
    keyConcepts: [
      "BLAST uses heuristic alignment for fast sequence searching",
      "BLOSUM62 is the standard substitution matrix for protein comparison",
      "RNA-seq counts aligned reads to quantify gene expression",
      "AlphaFold revolutionized protein structure prediction",
      "Phylogenetic trees can be built using distance, parsimony, or likelihood"
    ],
    examFocus: "Writing bioinformatics scripts, interpreting alignment results, analyzing NGS data, and constructing phylogenetic trees.",
    commonMistakes: [
      "Not checking alignment quality before interpreting results",
      "Confusing homology with similarity (homology implies common ancestry)",
      "Using the wrong substitution matrix for nucleotide vs protein comparison",
      "Ignoring batch effects in RNA-seq data analysis"
    ],
    studyApproach: "Install Python and R immediately. Complete the Coursera Bioinformatics Specialization (UCSD). Use NCBI databases for real data analysis. Practice command-line tools."
  },

  "immunology": {
    overview: "Immunology covers the immune system's defense mechanisms and their applications in gene therapy, vaccine development, and immunotherapy.",
    priorities: [
      { topic: "Adaptive immunity — B cells and T cells", level: "Critical", why: "Understanding immune responses is essential for vaccine and immunotherapy development" },
      { topic: "MHC and antigen presentation", level: "Critical", why: "MHC genetics is the most polymorphic region in the human genome" },
      { topic: "Antibody structure and engineering", level: "High", why: "Antibody engineering is a major application of genetic engineering" },
      { topic: "CAR-T cell therapy", level: "High", why: "Combines genetic engineering with immunology for cancer treatment" },
      { topic: "Immune tolerance and autoimmunity", level: "Medium", why: "Understanding autoimmunity guides development of immunomodulatory therapies" }
    ],
    keyConcepts: [
      "Innate immunity: fast, non-specific. Adaptive: specific, has memory",
      "MHC Class I → CD8+ (cytotoxic). MHC Class II → CD4+ (helper)",
      "V(D)J recombination generates 10^11+ possible antibody specificities",
      "CAR-T cells combine antibody recognition with T cell killing power",
      "Vaccines create immunological memory without causing disease"
    ],
    examFocus: "Immune response pathways, MHC genetics, antibody structure/function, hypersensitivity types, and immunotherapy mechanisms.",
    commonMistakes: [
      "Confusing humoral (antibody) with cell-mediated (T cell) immunity",
      "Not understanding the difference between MHC Class I and II presentation",
      "Forgetting that IgG is the most abundant and crosses the placenta",
      "Mixing up primary and secondary immune responses"
    ],
    studyApproach: "Draw immune response pathways step by step. Read about COVID-19 vaccine development for real-world applications. Review MHC genetics — it's highly polymorphic."
  },

  "biotechnology": {
    overview: "Biotechnology connects laboratory discoveries to industrial applications — protein production, fermentation, and biopharmaceutical manufacturing.",
    priorities: [
      { topic: "Expression systems comparison", level: "Critical", why: "Choosing the right expression system determines protein quality and yield" },
      { topic: "Fermentation technology", level: "Critical", why: "Industrial biotechnology relies on large-scale microbial cultivation" },
      { topic: "Downstream processing", level: "High", why: "Protein purification can account for 80% of production costs" },
      { topic: "Biopharmaceutical production", level: "High", why: "Monoclonal antibodies and therapeutic proteins are the largest drug class" },
      { topic: "GMO applications and regulation", level: "Medium", why: "Agricultural biotechnology requires understanding regulatory frameworks" }
    ],
    keyConcepts: [
      "E. coli produces ~40% of recombinant proteins; CHO cells produce most mAbs",
      "Fed-batch fermentation achieves highest cell densities",
      "GMP compliance is mandatory for pharmaceutical production",
      "Downstream processing includes chromatography, filtration, and formulation",
      "Bt corn produces its own insecticidal protein from Bacillus thuringiensis"
    ],
    examFocus: "Expression system selection rationale, fermentation calculations, purification strategy design, and GMP requirements.",
    commonMistakes: [
      "Choosing E. coli for glycosylated proteins (it can't do human-like glycosylation)",
      "Not considering downstream processing when designing upstream processes",
      "Forgetting that scale-up introduces oxygen transfer and mixing challenges",
      "Underestimating the cost of quality control in biopharmaceutical production"
    ],
    studyApproach: "Watch virtual bioreactor tours. Read FDA guidance for biopharmaceuticals. Study successful biotech companies (Genentech, Moderna, BioNTech)."
  },

  "pharmacology": {
    overview: "Pharmacology bridges genetics and medicine through drug action mechanisms and pharmacogenomics.",
    priorities: [
      { topic: "Pharmacokinetics (ADME)", level: "Critical", why: "Drug absorption, distribution, metabolism, and excretion determine dosing" },
      { topic: "Pharmacogenomics — CYP450 polymorphisms", level: "Critical", why: "Genetic variation in drug metabolism affects treatment efficacy and safety" },
      { topic: "Drug-receptor interactions", level: "High", why: "Understanding receptor theory is essential for drug design" },
      { topic: "Biopharmaceuticals (mAbs, gene therapy)", level: "High", why: "The fastest-growing drug class requires genetic engineering knowledge" },
      { topic: "Clinical trial design", level: "Medium", why: "Understanding trial phases helps evaluate drug development progress" }
    ],
    keyConcepts: [
      "ADME: Absorption, Distribution, Metabolism, Excretion",
      "CYP2D6 metabolizes ~25% of all drugs — polymorphisms create poor/ultra-rapid metabolizers",
      "Therapeutic index = TD50/ED50 (wider = safer)",
      "Warfarin dosing depends on CYP2C9 and VKORC1 genotypes",
      "Monoclonal antibodies are the largest biopharmaceutical class"
    ],
    examFocus: "Drug mechanism analysis, pharmacokinetic calculations, pharmacogenomic interpretation, and drug interaction predictions.",
    commonMistakes: [
      "Confusing potency (EC50) with efficacy (Emax)",
      "Not accounting for drug-drug interactions via CYP450 inhibition",
      "Forgetting that phase I reactions activate while phase II conjugate and inactivate",
      "Assuming all drugs follow first-order kinetics"
    ],
    studyApproach: "Create drug summary cards. Study PharmGKB for pharmacogenomic guidelines. Draw dose-response curves and interpret them. Read FDA pharmacogenomic labels."
  },

  "gene-technology": {
    overview: "Gene Technology is the flagship course — CRISPR, gene therapy vectors, and genome editing are revolutionizing medicine and agriculture.",
    priorities: [
      { topic: "CRISPR-Cas9 mechanism and design", level: "Critical", why: "CRISPR is the most important tool in modern genetic engineering" },
      { topic: "Gene therapy vectors (AAV, lentivirus)", level: "Critical", why: "Delivery remains the biggest challenge in gene therapy" },
      { topic: "Base editing and prime editing", level: "High", why: "Next-generation editing tools expand what's possible without double-strand breaks" },
      { topic: "Transgenic animal models", level: "High", why: "Animal models are essential for studying gene function and disease" },
      { topic: "Ethics of genome editing", level: "High", why: "Responsible innovation requires understanding ethical boundaries" }
    ],
    keyConcepts: [
      "CRISPR guide RNA directs Cas9 to any DNA target adjacent to a PAM sequence",
      "NHEJ creates knockouts; HDR enables precise gene knock-ins",
      "AAV is the most clinically validated gene therapy vector (~4.7 kb cargo limit)",
      "Prime editing can make all 12 types of point mutations without double-strand breaks",
      "Germline editing is currently prohibited in most countries"
    ],
    examFocus: "Designing CRISPR experiments, comparing gene therapy vectors, analyzing clinical trial data, and debating ethics of genome editing.",
    commonMistakes: [
      "Forgetting that CRISPR requires a PAM sequence (NGG for SpCas9)",
      "Not considering off-target effects in CRISPR experiments",
      "Confusing AAV (non-integrating) with lentivirus (integrating)",
      "Underestimating the immune response to viral vectors"
    ],
    studyApproach: "Design CRISPR experiments using Benchling or CRISPOR tools. Read Nobel lectures by Doudna and Charpentier. Analyze clinical trial results on ClinicalTrials.gov."
  },

  // ═══ YEAR 4 ═════════════════════════════════════════════════════════════════
  "genetic-engineering": {
    overview: "Genetic Engineering is the practical culmination of your molecular biology training — vector construction, protein expression, and genome-wide screening.",
    priorities: [
      { topic: "Vector design principles", level: "Critical", why: "The right vector determines whether your experiment succeeds or fails" },
      { topic: "Cloning strategies (Gibson, Golden Gate)", level: "Critical", why: "Modern cloning is faster and more flexible than traditional restriction-based methods" },
      { topic: "Codon optimization", level: "High", why: "Codon usage bias can increase expression 10-100 fold" },
      { topic: "CRISPR screen design", level: "High", why: "Genome-wide screens identify gene function systematically" },
      { topic: "Troubleshooting experiments", level: "High", why: "Debugging failed experiments is an essential research skill" }
    ],
    keyConcepts: [
      "Vector components: origin of replication, selectable marker, multiple cloning site, promoter",
      "Gibson Assembly uses exonic overlaps for single-reaction multi-fragment assembly",
      "Codon optimization adjusts codon usage to match host organism preferences",
      "Genome-wide CRISPR screens test every gene for a phenotype",
      "Synthetic biology applies engineering principles to design genetic circuits"
    ],
    examFocus: "Designing complete cloning strategies, troubleshooting hypothetical failures, optimizing protein expression, and analyzing screen results.",
    commonMistakes: [
      "Not checking reading frame when designing cloning junctions",
      "Using the wrong antibiotic for selection",
      "Forgetting to verify constructs by sequencing before proceeding",
      "Not including proper controls in CRISPR screen experiments"
    ],
    studyApproach: "Design complete cloning strategies on paper before touching a pipette. Read Addgene protocols. Practice troubleshooting hypothetical failures with classmates."
  },

  "stem-cell-biology": {
    overview: "Stem Cell Biology explores iPSC technology, directed differentiation, and regenerative medicine applications.",
    priorities: [
      { topic: "iPSC reprogramming technology", level: "Critical", why: "iPSCs are the foundation of modern regenerative medicine" },
      { topic: "Directed differentiation protocols", level: "Critical", why: "Converting stem cells to specific cell types is the core challenge" },
      { topic: "CRISPR-based gene correction in iPSCs", level: "High", why: "Combining gene editing with stem cells enables personalized cell therapies" },
      { topic: "Organoid culture and applications", level: "High", why: "Organoids recapitulate organ structure for disease modeling and drug testing" },
      { topic: "Clinical translation challenges", level: "Medium", why: "Moving from lab to clinic requires understanding safety and regulatory requirements" }
    ],
    keyConcepts: [
      "Yamanaka factors (Oct4, Sox2, Klf4, c-Myc) reprogram somatic cells to iPSCs",
      "Directed differentiation uses growth factors and small molecules step by step",
      "Organoids self-organize into 3D structures that recapitulate organ architecture",
      "iPSC-derived cell therapies avoid immune rejection using patient's own cells",
      "Casgevy (CRISPR for sickle cell) uses patient HSCs edited ex vivo"
    ],
    examFocus: "Designing reprogramming and differentiation protocols, analyzing iPSC quality markers, and discussing clinical translation barriers.",
    commonMistakes: [
      "Confusing totipotent, pluripotent, and multipotent stem cells",
      "Not verifying iPSC pluripotency markers before differentiation",
      "Forgetting that directed differentiation requires sequential growth factor treatment",
      "Underestimating the variability between iPSC lines"
    ],
    studyApproach: "Read Yamanaka's 2006 Nobel Prize-winning paper. Review clinical trials on ClinicalTrials.gov. Practice designing differentiation protocols for specific cell types."
  },

  "protein-engineering": {
    overview: "Protein Engineering creates better enzymes and therapeutic proteins through rational design and directed evolution.",
    priorities: [
      { topic: "Directed evolution methodology", level: "Critical", why: "Frances Arnold's Nobel Prize-winning approach improves proteins without structural knowledge" },
      { topic: "Rational protein design", level: "Critical", why: "Structure-based design creates proteins with precise modifications" },
      { topic: "Phage display and library screening", level: "High", why: "Library screening identifies optimal variants from millions of candidates" },
      { topic: "Antibody engineering", level: "High", why: "Therapeutic antibodies are the largest class of biopharmaceuticals" },
      { topic: "Computational protein design", level: "Medium", why: "AI-based design (AlphaFold, Rosetta) is transforming the field" }
    ],
    keyConcepts: [
      "Directed evolution: diversify → select → amplify → repeat",
      "Rational design uses structural knowledge for targeted mutations",
      "Phage display links genotype to phenotype for high-throughput screening",
      "Antibody humanization reduces immunogenicity while preserving binding",
      "AlphaFold enables computational protein structure prediction"
    ],
    examFocus: "Designing directed evolution experiments, analyzing phage display results, and comparing protein engineering strategies.",
    commonMistakes: [
      "Not creating sufficient library diversity in directed evolution",
      "Assuming rational design always works (proteins are complex)",
      "Forgetting that phage display selects for binding, not function",
      "Not verifying engineered proteins by multiple characterization methods"
    ],
    studyApproach: "Use PyMOL or ChimeraX to visualize protein structures. Read Frances Arnold's Nobel lecture. Work through Rosetta tutorials for computational design."
  },

  "industrial-biotechnology": {
    overview: "Industrial Biotechnology covers scale-up, regulatory compliance, and commercialization of biotech products.",
    priorities: [
      { topic: "Bioreactor design and operation", level: "Critical", why: "Bioreactor conditions directly determine product quality and yield" },
      { topic: "Regulatory affairs (EMA, FDA)", level: "Critical", why: "No biotech product reaches market without regulatory approval" },
      { topic: "Scale-up challenges", level: "High", why: "What works in the lab often fails at industrial scale" },
      { topic: "GMP and quality management", level: "High", why: "GMP compliance is mandatory and non-negotiable for pharmaceuticals" },
      { topic: "Biotech business models", level: "Medium", why: "Understanding commercial aspects helps with career planning" }
    ],
    keyConcepts: [
      "Key bioreactor parameters: DOT, pH, temperature, agitation, feed strategy",
      "Scale-up introduces oxygen transfer and heat dissipation challenges",
      "FDA drug approval costs ~$2.6 billion and takes 10-15 years",
      "Single-use bioreactors reduce contamination risk and turnaround time",
      "Quality by Design (QbD) reduces development risk"
    ],
    examFocus: "Bioreactor parameter optimization, scale-up calculations, regulatory pathway design, and business plan development.",
    commonMistakes: [
      "Assuming lab-scale conditions translate directly to industrial scale",
      "Not planning for regulatory requirements early in product development",
      "Underestimating downstream processing costs",
      "Ignoring intellectual property protection for biotech innovations"
    ],
    studyApproach: "Watch virtual bioreactor tours. Read FDA/EMA guidelines. Study successful biotech startups. Practice bioprocess calculations."
  },

  "clinical-genetics": {
    overview: "Clinical Genetics applies genomic tools to patient diagnosis and personalized treatment.",
    priorities: [
      { topic: "Genetic testing methods comparison", level: "Critical", why: "Choosing the right test is essential for accurate diagnosis" },
      { topic: "Whole exome/genome sequencing analysis", level: "Critical", why: "WES/WGS is the most powerful tool for rare disease diagnosis" },
      { topic: "Pharmacogenomic testing", level: "High", why: "Genetic testing guides drug selection and dosing" },
      { topic: "Genetic counseling principles", level: "High", why: "Communication of genetic risks requires specialized skills" },
      { topic: "Ethical issues in genetic testing", level: "High", why: "Incidental findings and genetic discrimination raise important concerns" }
    ],
    keyConcepts: [
      "Testing hierarchy: karyotype → FISH → MLPA → NGS → WGS",
      "WES diagnoses ~30% of rare disease cases",
      "NIPT analyzes fetal DNA from maternal blood",
      "Tumor mutational burden predicts immunotherapy response",
      "Genetic testing costs dropped from $3B to ~$200 per genome"
    ],
    examFocus: "Selecting appropriate genetic tests for clinical scenarios, interpreting test reports, and discussing ethical dilemmas.",
    commonMistakes: [
      "Ordering WGS when a targeted test would suffice",
      "Not considering variants of uncertain significance (VUS) in test interpretation",
      "Forgetting that negative results don't rule out genetic causes",
      "Not addressing psychological impact of genetic diagnosis"
    ],
    studyApproach: "Review OMIM for genetic diseases. Practice interpreting genetic test reports. Read case studies from Undiagnosed Diseases Programs."
  },

  "thesis-research": {
    overview: "Your Bachelor Thesis is the capstone — demonstrating independent research capability and mastery of your field.",
    priorities: [
      { topic: "Research question formulation", level: "Critical", why: "A clear, answerable question is the foundation of good research" },
      { topic: "Experimental design and controls", level: "Critical", why: "Poor experimental design wastes time and produces unreliable results" },
      { topic: "Data analysis and interpretation", level: "High", why: "Objectivity in data interpretation is essential for scientific integrity" },
      { topic: "Thesis writing (IMRAD)", level: "High", why: "Clear scientific writing is as important as the research itself" },
      { topic: "Oral defense preparation", level: "Medium", why: "Presenting and defending your work demonstrates mastery" }
    ],
    keyConcepts: [
      "Good research starts with a clear, specific, and testable hypothesis",
      "Appropriate controls are essential for validating experimental results",
      "Literature review identifies gaps that justify your research",
      "Statistical analysis must be appropriate for your data type",
      "A well-structured thesis tells a compelling scientific story"
    ],
    examFocus: "Thesis document evaluation (scientific rigor, writing quality, analysis) and oral defense (communication, knowledge depth, ability to handle questions).",
    commonMistakes: [
      "Choosing a topic too broad or too narrow",
      "Not consulting with supervisor regularly enough",
      "Starting to write the thesis too late",
      "Including irrelevant data that doesn't support the hypothesis",
      "Not practicing the thesis defense presentation"
    ],
    studyApproach: "Choose a supervisor whose research excites you. Start the literature review immediately. Write methods while doing experiments. Practice defense with peers."
  },

  "ethics-law-biotech": {
    overview: "Ethics & Law in Biotechnology provides the framework for responsible innovation and protects intellectual property.",
    priorities: [
      { topic: "Ethics of genome editing", level: "Critical", why: "The He Jiankui case defines the ethical boundaries of genetic engineering" },
      { topic: "Patent law for biotechnology", level: "Critical", why: "Patents protect biotech innovations — understanding IP is essential for commercialization" },
      { topic: "Research ethics and IRB", level: "High", why: "All human and animal research requires ethical approval" },
      { topic: "Genetic data privacy (GDPR)", level: "High", why: "Genetic data is special category data with strict privacy requirements" },
      { topic: "Biosafety regulations", level: "High", why: "Lab safety and biosafety levels are legally mandated" }
    ],
    keyConcepts: [
      "Bioethical frameworks: utilitarianism, deontology, virtue ethics",
      "The 3Rs: Replace, Reduce, Refine animal experimentation",
      "Patent requirements: novelty, non-obviousness, utility",
      "GDPR classifies genetic data as 'special category' requiring explicit consent",
      "Dual-use research of concern (DURC) requires special oversight"
    ],
    examFocus: "Ethical case analysis, patent application components, regulatory compliance scenarios, and bioethics debate participation.",
    commonMistakes: [
      "Assuming utilitarianism is the only ethical framework",
      "Not understanding the difference between patent and copyright",
      "Forgetting that germline editing is currently prohibited in most countries",
      "Underestimating the importance of informed consent in research"
    ],
    studyApproach: "Read the Belmont Report and Declaration of Helsinki. Follow the CRISPR babies case. Practice analyzing ethical dilemmas using multiple frameworks."
  }
};

// Helper function to get educational guide for a bioengineering subject
export function getBioengEducationalGuide(subjectId) {
  return BIOENG_EDUCATIONAL_GUIDE[subjectId] || null;
}
