// ═══════════════════════════════════════════════════════════════════════════════
// Pharmacy — 5-Year Integrated Master Program
// Inspired by University of Sarajevo, Faculty of Pharmacy
// 300 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const PHARMACY_CURRICULUM = {
  1: {
    title: "Foundational Sciences",
    subtitle: "Year 1 — Chemistry, Biology & Mathematics",
    description: "Master the fundamental sciences underlying pharmaceutical practice — organic chemistry, general biology, mathematics, and physics that form the backbone of pharmacy.",
    credits: 60,
    survivalTips: [
      "Chemistry is the language of pharmacy — master it early or struggle later",
      "Biology and anatomy are cumulative — attend every lecture",
      "Start building Latin/Greek vocabulary for drug names from day one",
      "Form study groups of 4-5 people — pharmacy is a team effort",
      "Buy or borrow good atlases for anatomy and histology"
    ],
    subjects: [
      {
        id: "general-chemistry-pharm",
        name: "General Chemistry",
        nameLatin: "Chimia Generalis",
        semester: 1,
        credits: 6,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Atomic structure, chemical bonding, stoichiometry, thermochemistry, solutions, and chemical equilibrium — the chemical foundation for pharmacy.",
        whyItMatters: "Every drug is a chemical. Understanding bonding, reactions, and equilibrium is essential for pharmacology, pharmaceutical chemistry, and drug formulation.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Atomic structure and electron configuration",
          "Chemical bonding — ionic, covalent, hydrogen bonds",
          "Stoichiometry and concentration calculations",
          "Thermochemistry and enthalpy",
          "Solutions — molarity, molality, osmolarity",
          "Chemical equilibrium — Le Chatelier's principle",
          "Acids, bases, and buffer systems",
          "pH calculations and buffer preparation",
          "Kinetics — reaction rates and orders",
          "Electrochemistry basics"
        ],
        keyConcepts: [
          "Buffer systems maintain pH — critical for drug stability and body fluids",
          "pH affects drug ionization, solubility, and absorption",
          "Stoichiometry enables accurate drug formulation calculations",
          "Chemical kinetics determines drug degradation rates",
          "Hydrogen bonding governs drug-receptor interactions"
        ],
        highYieldFacts: [
          "Blood pH = 7.35-7.45 — buffered by bicarbonate system",
          "Henderson-Hasselbalch: pH = pKa + log([A⁻]/[HA])",
          "Drug ionization: unionized = membrane-permeable, ionized = water-soluble",
          "Buffer capacity = amount of acid/base a buffer can absorb",
          "Temperature increases reaction rate by ~2× for every 10°C rise"
        ],
        mnemonics: [
          { term: "Henderson-Hasselbalch", mnemonic: "pH = pKa + log(base/acid). For acids: more base → higher pH. For bases: more acid → lower pH" },
          { term: "Buffer Components", mnemonic: "Buffer = Weak acid + Conjugate base (or Weak base + Conjugate acid). Must be within ±1 pH of pKa" }
        ],
        studyTips: [
          "Practice pH and buffer calculations daily",
          "Master mole concept — it connects everything",
          "Use molecular models for bonding visualization",
          "Connect chemistry concepts to pharmaceutical applications"
        ],
        keyTextbooks: [
          "Chemistry: The Central Science (Brown, LeMay)",
          "General Chemistry (Ebbing, Gammon)",
          "Pharmaceutical Chemistry (Aulton)"
        ],
        onlineResources: [
          { name: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry", description: "Free chemistry video lessons" },
          { name: "ChemLibreTexts", url: "https://chem.libretexts.org/", description: "Open-access chemistry textbooks" }
        ],
        prerequisites: [],
        relatedSubjects: ["organic-chemistry-pharm", "pharmaceutical-chemistry"]
      },
      {
        id: "general-biology-pharm",
        name: "General Biology",
        nameLatin: "Biologia Generalis",
        semester: 1,
        credits: 5,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Cell structure, metabolism, genetics fundamentals, microbiology basics, and biological diversity — the biological foundation for pharmacy.",
        whyItMatters: "Understanding how cells work is essential for pharmacology — drugs target cellular processes. Biology provides the framework for understanding drug mechanisms.",
        examFormat: "Written exam (50%) + Lab reports (25%) + Oral exam (25%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Cell structure and organelles",
          "Cell membrane and transport mechanisms",
          "Enzymes and enzyme inhibition",
          "DNA, RNA, and protein synthesis",
          "Cell division — mitosis and meiosis",
          "Metabolism overview",
          "Microbiology basics — bacteria and viruses",
          "Immune system introduction",
          "Evolution and pharmacogenomics",
          "Biological diversity and natural products"
        ],
        keyConcepts: [
          "Cell membrane permeability determines drug absorption",
          "Enzymes are drug targets — inhibitors block enzyme function",
          "DNA replication is the target of antiviral and anticancer drugs",
          "Microbiology is essential for antimicrobial therapy",
          "Pharmacogenomics: genetic variation affects drug response"
        ],
        highYieldFacts: [
          "Cell membrane: phospholipid bilayer — hydrophobic core, hydrophilic surfaces",
          "Enzyme inhibition: competitive (binds active site), non-competitive (binds allosteric)",
          "Bacteria: Gram-positive (thick peptidoglycan) vs Gram-negative (thin peptidoglycan + outer membrane)",
          "Viral replication cycle: attachment → entry → replication → assembly → release",
          "Human genome has ~20,000 protein-coding genes"
        ],
        mnemonics: [
          { term: "Cell Organelles", mnemonic: "Nucleus = DNA storage. Mitochondria = ATP factory. Ribosome = protein maker. ER = protein/lipid factory. Golgi = packaging center" },
          { term: "Enzyme Inhibition", mnemonic: "Competitive: binds active site, overcome by substrate. Non-competitive: binds elsewhere, cannot be overcome" }
        ],
        studyTips: [
          "Draw cell diagrams from memory — test yourself",
          "Connect biology to drug mechanisms",
          "Use microscopy for cell identification practice",
          "Study enzyme kinetics graphs — they appear in pharmacology"
        ],
        keyTextbooks: [
          "Campbell Biology (Urry, Cain)",
          "Biology: A Global Approach (Campbell, Reece)",
          "Molecular Biology of the Cell (Alberts et al.)"
        ],
        onlineResources: [
          { name: "Khan Academy Biology", url: "https://www.khanacademy.org/science/biology", description: "Free biology video lessons" },
          { name: "Biology LibreTexts", url: "https://bio.libretexts.org/", description: "Open-access biology textbook" }
        ],
        prerequisites: [],
        relatedSubjects: ["anatomy-pharm", "microbiology-pharm", "pharmacology-1"]
      },
      {
        id: "math-pharm",
        name: "Mathematics for Pharmacy",
        nameLatin: "Mathematica pro Pharmacistis",
        semester: 1,
        credits: 4,
        color: "#8a6cc8",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Biostatistics, pharmaceutical calculations, dosage calculations, dilution/concentration, and statistical methods for pharmacy.",
        whyItMatters: "Pharmacy requires precise calculations — dosing, compounding, dilutions, and clinical statistics. Errors in calculation can be fatal.",
        examFormat: "Written exam (70%) + Practical calculations (30%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Descriptive statistics",
          "Normal distribution and standard deviation",
          "Confidence intervals",
          "Dosage calculations — adult and pediatric",
          "Dilution and concentration problems",
          "Isotonicity calculations",
          "IV drip rate calculations",
          "Alligation and allegation",
          "Ratio and proportion in pharmacy",
          "Introduction to clinical trial statistics"
        ],
        keyConcepts: [
          "Dosage calculations save lives — precision is non-negotiable",
          "Isotonicity ensures comfort and safety of injections and eye drops",
          "Statistical methods validate drug efficacy in clinical trials",
          "Dilution calculations are essential for compounding",
          "Alligation method quickly determines mixture concentrations"
        ],
        highYieldFacts: [
          "Pediatric dose = (child's weight / 70 kg) × adult dose",
          "Isotonic NaCl = 0.9% w/v, glucose = 5% w/v",
          "IV drip: drops/min = (volume × drop factor) / time",
          "Alligation medial: weighted average of mixture concentrations",
          "p-value < 0.05 = statistically significant in clinical trials"
        ],
        mnemonics: [
          { term: "IV Drip Formula", mnemonic: "DROP = Volume × Drop Factor ÷ Time. Drop factor: macro = 10, micro = 60" },
          { term: "Isotonicity", mnemonic: "NaCl 0.9%, glucose 5%, NaHCO3 1.3% — these are isotonic with body fluids" }
        ],
        studyTips: [
          "Practice 10+ calculation problems daily",
          "Master unit conversions — they're the most common source of errors",
          "Use dimensional analysis for every calculation",
          "Practice with real prescription scenarios",
          "Check every answer — in pharmacy, wrong = danger"
        ],
        keyTextbooks: [
          "Pharmaceutical Calculations (Ansel)",
          "Remington: The Science and Practice of Pharmacy",
          "Biostatistics for Pharmacy (Bowman)"
        ],
        onlineResources: [
          { name: "RxCalc", url: "https://www.rncalculator.com/", description: "Pharmacy calculation practice tools" },
          { name: "Khan Academy Statistics", url: "https://www.khanacademy.org/math/statistics-probability", description: "Statistics fundamentals for pharmacy" }
        ],
        apps: [
          { name: "Pharmacy Tech", platform: "Android/iOS", price: "Free", description: "Drug reference and calculation app" }
        ],
        prerequisites: [],
        relatedSubjects: ["pharmaceutical-technology", "biopharmaceutics"]
      },
      {
        id: "physics-pharm",
        name: "Physics for Pharmacy",
        nameLatin: "Physica pro Pharmacistis",
        semester: 2,
        credits: 4,
        color: "#e8a840",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Mechanics, thermodynamics, optics, radioactivity, and biophysics applied to pharmaceutical sciences and medical imaging.",
        whyItMatters: "Physics underpins drug delivery systems, medical imaging, sterilization technologies, and biopharmaceutical manufacturing processes.",
        examFormat: "Written exam (60%) + Lab reports (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Mechanics — forces, energy, motion",
          "Thermodynamics and heat transfer",
          "Fluid dynamics — viscosity and flow",
          "Optics — light, lenses, spectroscopy",
          "Radioactivity and radiation",
          "Nuclear pharmacy basics",
          "Acoustics and ultrasound",
          "Electrochemistry and membrane potentials",
          "Surface tension and colloids",
          "Biophysics of drug delivery"
        ],
        keyConcepts: [
          "Viscosity affects drug flow and formulation",
          "Spectroscopy identifies drug compounds",
          "Radioactivity is used in nuclear pharmacy and imaging",
          "Surface tension governs emulsion and suspension stability",
          "Thermodynamics determines drug solubility and stability"
        ],
        highYieldFacts: [
          "Viscosity: η = F/A ÷ (dv/dx) — Poiseuille's law for capillary flow",
          "Beer-Lambert: A = εlc — absorbance proportional to concentration",
          "Half-life of radioactive decay: t½ = 0.693/λ",
          "Surface tension: σ = F/L — governs emulsion droplet size",
          "Sterilization by radiation: minimum 25 kGy for medical devices"
        ],
        mnemonics: [
          { term: "Spectroscopy Types", mnemonic: "UV-Vis: electronic transitions. IR: molecular vibrations. NMR: nuclear spin. Mass Spec: molecular weight and fragments" }
        ],
        studyTips: [
          "Connect every physics concept to a pharmaceutical application",
          "Practice calculation problems with pharmaceutical scenarios",
          "Use lab instruments — spectrophotometers, pH meters",
          "Review radioactivity calculations for nuclear pharmacy"
        ],
        keyTextbooks: [
          "Physics for the Life Sciences (Zottola)",
          "Pharmaceutical Physics (Springer)",
          "College Physics (Giancoli)"
        ],
        onlineResources: [
          { name: "Khan Academy Physics", url: "https://www.khanacademy.org/science/physics", description: "Free physics video lessons" },
          { name: "PhET Simulations", url: "https://phet.colorado.edu/", description: "Interactive physics simulations" }
        ],
        apps: [],
        prerequisites: [],
        relatedSubjects: ["pharmaceutical-technology", "biopharmaceutics"]
      },
      {
        id: "organic-chemistry-pharm",
        name: "Organic Chemistry I",
        nameLatin: "Chimia Organica I",
        semester: 2,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Carbon chemistry — functional groups, reaction mechanisms, stereochemistry, and the organic chemistry of drug molecules.",
        whyItMatters: "Every drug is an organic molecule. Understanding structure-activity relationships, metabolism, and synthesis requires organic chemistry mastery.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Functional groups and nomenclature",
          "Reaction mechanisms — nucleophilic substitution",
          "Stereochemistry — chirality and drug activity",
          "Alcohols, ethers, and epoxides",
          "Aldehydes, ketones, and carboxylic acids",
          "Amines and amides",
          "Aromatic chemistry",
          "Spectroscopy — IR, NMR basics",
          "Introduction to drug structure-activity relationships",
          "Organic chemistry of natural products"
        ],
        keyConcepts: [
          "Chirality matters — enantiomers can have different drug effects",
          "Functional groups determine drug reactivity and metabolism",
          "Spectroscopy identifies unknown drug compounds",
          "Structure-activity relationships (SAR) guide drug design",
          "Many drugs are derived from natural organic products"
        ],
        highYieldFacts: [
          "Thalidomide: R-enantiomer is sedative, S-enantiomer is teratogenic",
          "Aspirin: acetylsalicylic acid — inhibits COX enzymes",
          "Paracetamol (acetaminophen): para-acetylaminophenol",
          "Morphine: alkaloid from opium poppy — prototype opioid analgesic",
          "Penicillin: β-lactam ring is essential for antibacterial activity"
        ],
        mnemonics: [
          { term: "Functional Group Priority", mnemonic: "Carboxylic acid > Ester > Amide > Aldehyde > Ketone > Alcohol > Amine — 'Can Every Accountant Always Keep Accurate Accounts?'" },
          { term: "Chirality in Pharmacy", mnemonic: "L-isomers bind to L-amino acid receptors. D-isomers bind to D-sugar transporters. Most drugs: only one enantiomer is active" }
        ],
        studyTips: [
          "Draw mechanisms for every reaction — don't just memorize",
          "Practice stereochemistry problems — R/S naming, Fischer projections",
          "Connect every reaction to a drug molecule or metabolism",
          "Build molecular models for chirality visualization",
          "Practice spectroscopy interpretation — IR and NMR"
        ],
        keyTextbooks: [
          "Organic Chemistry (Clayden, Greeves, Warren)",
          "Organic Chemistry (McMurry)",
          "Organic Chemistry of Drug Design and Drug Action (Silverman)"
        ],
        onlineResources: [
          { name: "Organic Chemistry Portal", url: "https://www.organic-chemistry.org/", description: "Named reactions and mechanisms database" },
          { name: "Khan Academy Organic", url: "https://www.khanacademy.org/science/organic-chemistry", description: "Organic chemistry video course" }
        ],
        apps: [
          { name: "Organic Chemistry Flashcards", platform: "Android/iOS", price: "Free", description: "Functional groups and reaction flashcards" }
        ],
        prerequisites: ["general-chemistry-pharm"],
        relatedSubjects: ["pharmaceutical-chemistry", "medicinal-chemistry"]
      },
      {
        id: "latin-greek-pharm",
        name: "Latin & Greek for Pharmacy",
        nameLatin: "Latina et Graeca pro Pharmacistis",
        semester: 2,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Latin and Greek roots, medical terminology, drug nomenclature, prescription writing, and pharmaceutical compounding terminology.",
        whyItMatters: "Every drug name, disease name, and medical instruction uses Latin/Greek roots. Fluency enables accurate prescription reading and pharmaceutical communication.",
        examFormat: "Written exam (60%) + Oral exam (25%) + Prescription exercises (15%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Latin grammar for prescriptions",
          "Greek and Latin roots in medicine",
          "Drug nomenclature — INN, brand names",
          "Prescription abbreviations (Sig codes)",
          "Pharmaceutical compounding terms",
          "Anatomical terminology in Latin",
          "Disease names — Latin origins",
          "Medical instruction writing",
          "International Nonproprietary Names (INN)",
          "Pharmacopoeia terminology"
        ],
        keyConcepts: [
          "Latin abbreviations are used in prescriptions worldwide",
          "Drug names follow systematic nomenclature rules",
          "INN (International Nonproprietary Names) ensure global drug identification",
          "Prescription errors from misunderstanding terminology can be fatal",
          "Pharmacopoeia contains official drug standards"
        ],
        highYieldFacts: [
          "Sig codes: qd = daily, bid = twice daily, tid = three times daily, qid = four times daily",
          "PRN = pro re nata (as needed), AC = ante cibum (before meals), PC = post cibum (after meals)",
          "PO = per os (by mouth), IV = intravenously, IM = intramuscularly, SC = subcutaneously",
          "INN example: paracetamol (INN) = acetaminophen (USAN) = Tylenol (brand)",
          "Ph. Eur. = European Pharmacopoeia, USP = United States Pharmacopeia"
        ],
        mnemonics: [
          { term: "Prescription Abbreviations", mnemonic: "AC before meals, PC after meals, HS at bedtime, QAM every morning, QPM every evening" },
          { term: "Route Abbreviations", mnemonic: "PO by mouth, IV intravenous, IM intramuscular, SC subcutaneous, SL sublingual, TOP topical, PR rectal" }
        ],
        studyTips: [
          "Create flashcards for every abbreviation — test daily",
          "Practice writing prescriptions in Latin",
          "Study drug names by their INN roots",
          "Read actual prescriptions to practice interpretation",
          "Learn Greek/Latin prefixes and suffixes systematically"
        ],
        keyTextbooks: [
          "Latin for Pharmacists (Grodensky)",
          "Medical Terminology for Health Professions (Ehrlich)",
          "Pharmaceutical Latin (Sonnedecker)"
        ],
        onlineResources: [
          { name: "Medical Terminology", url: "https://www.medterms.com/", description: "Medical terminology reference" },
          { name: "Pharmacy Abbreviations", url: "https://www.rxlist.com/", description: "Drug and pharmacy reference" }
        ],
        apps: [
          { name: "Medical Terminology Flashcards", platform: "Android/iOS", price: "Free", description: "Medical and pharmaceutical terminology" }
        ],
        prerequisites: [],
        relatedSubjects: ["pharmaceutical-technology"]
      }
    ]
  },

  2: {
    title: "Pharmaceutical Sciences Core",
    subtitle: "Year 2 — Anatomy, Biochemistry & Pharmaceutical Chemistry",
    description: "Dive deep into human anatomy, biochemistry, pharmaceutical chemistry, and pharmaceutics — the core disciplines that define pharmaceutical sciences.",
    credits: 60,
    survivalTips: [
      "Anatomy is the most time-consuming subject — start early and use visual aids",
      "Biochemistry connects chemistry to drug mechanisms — master metabolic pathways",
      "Pharmaceutical chemistry is where organic chemistry meets drug design",
      "Lab work becomes crucial — practice compounding and formulation techniques",
      "Start building a drug reference collection from day one"
    ],
    subjects: [
      {
        id: "anatomy-pharm",
        name: "Human Anatomy",
        nameLatin: "Anatomia Humana",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "Systematic study of human body structure — locomotor system, nervous system, cardiovascular, respiratory, digestive, urinary, and reproductive systems.",
        whyItMatters: "Knowing where drugs act in the body is essential for pharmacology, toxicology, and clinical pharmacy. Anatomy is the foundation of drug distribution and targeting.",
        examFormat: "Written exam (50%) + Practical exam (40%) + Oral exam (10%)",
        hours: { lecture: 3, practice: 2, lab: 4 },
        topics: [
          "Skeletal system and joints",
          "Muscular system — origins, insertions, actions",
          "Nervous system — central and peripheral",
          "Cardiovascular system — heart and vessels",
          "Respiratory system — lungs and airways",
          "Digestive system — GI tract and organs",
          "Urinary system — kidneys and bladder",
          "Reproductive system",
          "Endocrine glands and hormones",
          "Surface anatomy and clinical landmarks"
        ],
        keyConcepts: [
          "Drug absorption depends on GI anatomy and blood supply",
          "The blood-brain barrier limits drug access to the CNS",
          "Liver anatomy determines drug metabolism (first-pass effect)",
          "Kidney structure governs drug excretion",
          "Surface anatomy enables proper injection site selection"
        ],
        highYieldFacts: [
          "Heart: 4 chambers, right side pumps to lungs, left side to body",
          "Kidney: ~1 million nephrons per kidney, glomerular filtration rate ~125 mL/min",
          "Liver: receives dual blood supply (hepatic artery + portal vein)",
          "Blood-brain barrier: tight junctions between endothelial cells",
          "GI tract length: ~9 meters, primary absorption site: small intestine"
        ],
        mnemonics: [
          { term: "Heart Valves", mnemonic: "Tricuspid (right), Mitral/Bicuspid (left) — 'Try To Prevent Backflow'. Remember: right = tricuspid, left = mitral" },
          { term: "Cranial Nerves", mnemonic: "On Old Olympus Towering Tops, A Finn And German Viewed Some Hops (I-XII: Olfactory, Optic, Oculomotor, Trochlear, Trigeminal, Abducens, Facial, Vestibulocochlear, Glossopharyngeal, Vagus, Accessory, Hypoglossal)" }
        ],
        studyTips: [
          "Use 3D anatomy apps (Complete Anatomy, Visible Body)",
          "Label diagrams repeatedly — spatial memory builds with repetition",
          "Study in the anatomy lab with models and cadavers",
          "Draw the body from memory — if you can draw it, you know it",
          "Connect anatomy to drug targets and distribution"
        ],
        keyTextbooks: [
          "Gray's Anatomy for Students (Drake)",
          "Moore's Clinically Oriented Anatomy",
          "Netter's Atlas of Human Anatomy"
        ],
        onlineResources: [
          { name: "Kenhub", url: "https://www.kenhub.com/", description: "Anatomy articles, quizzes, and video tutorials" },
          { name: "Anatomy Zone", url: "https://www.youtube.com/@AnatomyZone", description: "3D anatomy video tutorials" }
        ],
        apps: [
          { name: "Complete Anatomy", platform: "Android/iOS", price: "Paid", description: "3D interactive anatomy atlas" },
          { name: "Visible Body", platform: "Android/iOS", price: "Paid", description: "3D anatomy and physiology reference" }
        ],
        prerequisites: ["general-biology-pharm"],
        relatedSubjects: ["physiology-pharm", "pharmacology-1", "pathology-pharm"]
      },
      {
        id: "biochemistry-pharm",
        name: "Biochemistry",
        nameLatin: "Biochemia",
        semester: 1,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Protein structure, enzyme kinetics, carbohydrate metabolism, lipid metabolism, nucleic acid metabolism, and clinical biochemistry.",
        whyItMatters: "Biochemistry explains how drugs interact with biological molecules. Enzyme kinetics, receptor binding, and metabolic pathways are fundamental to pharmacology.",
        examFormat: "Written exam (60%) + Lab work (20%) + Problem sets (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Amino acid properties and classification",
          "Protein structure — primary to quaternary",
          "Enzyme kinetics — Michaelis-Menten",
          "Enzyme inhibition — competitive, non-competitive",
          "Carbohydrate metabolism — glycolysis, TCA cycle",
          "Lipid metabolism — β-oxidation, fatty acid synthesis",
          "Nucleic acid metabolism",
          "Vitamins and coenzymes",
          "Clinical biochemistry — liver and kidney function tests",
          "Inborn errors of metabolism"
        ],
        keyConcepts: [
          "Enzyme kinetics quantifies drug-enzyme interactions",
          "Metabolic pathways are drug targets (statins, ACE inhibitors)",
          "Protein structure determines receptor specificity",
          "Clinical biochemistry values diagnose disease and monitor therapy",
          "Vitamin deficiencies affect drug metabolism"
        ],
        highYieldFacts: [
          "Michaelis-Menten: V = Vmax[S]/(Km+[S])",
          "Km = substrate concentration at ½Vmax — measure of affinity",
          "Competitive inhibition: increases Km, Vmax unchanged",
          "Non-competitive inhibition: decreases Vmax, Km unchanged",
          "Normal blood glucose: 3.9-5.6 mmol/L (fasting)"
        ],
        mnemonics: [
          { term: "TCA Cycle", mnemonic: "Citrate, Isocitrate, α-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate — 'Can I Keep Selling Succinate For Money, Officer?'" },
          { term: "Enzyme Inhibition", mnemonic: "Competitive = binds active site (increases Km). Non-competitive = binds elsewhere (decreases Vmax)" }
        ],
        studyTips: [
          "Draw metabolic pathways from memory — test yourself",
          "Practice Michaelis-Menten calculations",
          "Connect pathways to drug mechanisms (statins = HMG-CoA reductase inhibitors)",
          "Study clinical lab values — they appear in every pharmacology course",
          "Make comparison tables for inhibition types"
        ],
        keyTextbooks: [
          "Lehninger Principles of Biochemistry (Nelson, Cox)",
          "Biochemistry (Voet & Voet)",
          "Harper's Illustrated Biochemistry (Rodwell)"
        ],
        onlineResources: [
          { name: "Khan Academy Biochemistry", url: "https://www.khanacademy.org/science/biology/chemistry--of-life", description: "Biochemistry video lessons" },
          { name: "RCSB PDB", url: "https://www.rcsb.org/", description: "Protein Data Bank — 3D protein structures" }
        ],
        apps: [
          { name: "Metabolic Pathways", platform: "Android/iOS", price: "Free", description: "Interactive metabolic pathway reference" }
        ],
        prerequisites: ["general-chemistry-pharm", "general-biology-pharm"],
        relatedSubjects: ["pharmacology-1", "pharmaceutical-chemistry", "medicinal-chemistry"]
      },
      {
        id: "pharmaceutical-chemistry",
        name: "Pharmaceutical Chemistry I",
        nameLatin: "Chimia Pharmaceutica I",
        semester: 2,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Drug chemistry — classification, chemical properties, synthesis, quality control, and analysis of inorganic and organic pharmaceutical compounds.",
        whyItMatters: "Pharmaceutical chemistry bridges drug design and manufacturing. Understanding drug chemistry is essential for quality control, formulation, and generic drug development.",
        examFormat: "Written exam (55%) + Lab work (30%) + Quality control exercises (15%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Classification of drugs by chemical structure",
          "Inorganic pharmaceuticals — antacids, laxatives, antiseptics",
          "Organic pharmaceuticals — analgesics, antibiotics, vitamins",
          "Drug synthesis routes",
          "Quality control methods — titration, chromatography",
          "Pharmacopoeia standards (Ph. Eur., USP, BP)",
          "Stability testing and shelf life",
          "Impurity profiling",
          "Drug naming systems — INN, USAN, BAN",
          "Structure-activity relationships (SAR)"
        ],
        keyConcepts: [
          "Drug purity is regulated by pharmacopoeia standards",
          "Synthetic routes determine drug cost and availability",
          "Quality control ensures drug safety and efficacy",
          "SAR guides the design of improved drug molecules",
          "Stability testing determines storage conditions and shelf life"
        ],
        highYieldFacts: [
          "ICH guidelines: Q1A-Q1F for stability testing",
          "Aspirin synthesis: salicylic acid + acetic anhydride → acetylsalicylic acid",
          "Paracetamol: p-aminophenol + acetic anhydride → acetaminophen",
          "Impurity limits: typically <0.1% for known impurities, <0.05% for genotoxic",
          "Accelerated stability: 40°C/75% RH for 6 months"
        ],
        mnemonics: [
          { term: "Inorganic Drugs", mnemonic: "ANTACIDS = Al/Mg compounds (neutralize acid). LAXATIVES = Mg citrate, Na phosphate. ANTISEPTICS = Iodine, H2O2, KMnO4" },
          { term: "Quality Control Tests", mnemonic: "IDENTITY (IR, melting point), PURITY (titration, HPLC), POTENCY (assay), STABILITY (forced degradation)" }
        ],
        studyTips: [
          "Practice synthesis routes for common drugs",
          "Use HPLC and IR for drug identification in the lab",
          "Study pharmacopoeia monographs for quality standards",
          "Connect drug chemistry to pharmacology and formulation",
          "Practice calculating drug purity from titration data"
        ],
        keyTextbooks: [
          "Pharmaceutical Chemistry: Drug Synthesis (Wells)",
          "Pharmaceutical Analysis (Sethi)",
          "Remington: The Science and Practice of Pharmacy"
        ],
        onlineResources: [
          { name: "Pharmacopoeia Online", url: "https://www.edqm.eu/", description: "European Pharmacopoeia online" },
          { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Chemical and pharmaceutical compound database" }
        ],
        apps: [],
        prerequisites: ["organic-chemistry-pharm", "general-chemistry-pharm"],
        relatedSubjects: ["medicinal-chemistry", "pharmaceutical-technology"]
      },
      {
        id: "physiology-pharm",
        name: "Human Physiology",
        nameLatin: "Physiologia Humana",
        semester: 2,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "How the body works — cardiovascular, respiratory, renal, GI, endocrine, and nervous system physiology with emphasis on drug-relevant functions.",
        whyItMatters: "Physiology explains how the body responds to drugs. Understanding normal function is essential for recognizing drug effects, side effects, and therapeutic targets.",
        examFormat: "Written exam (60%) + Practical exam (25%) + Oral exam (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Cardiac physiology — heart cycle, ECG, blood pressure",
          "Respiratory physiology — gas exchange, ventilation",
          "Renal physiology — filtration, reabsorption, secretion",
          "GI physiology — secretion, motility, absorption",
          "Endocrine physiology — hormones and feedback",
          "Neural physiology — action potentials, neurotransmitters",
          "Muscle physiology",
          "Immune system function",
          "Hematology — blood cells, clotting",
          "Homeostasis and acid-base balance"
        ],
        keyConcepts: [
          "Drug absorption depends on GI motility and blood flow",
          "Renal clearance determines drug excretion rate",
          "Cardiac output affects drug distribution",
          "Hormonal feedback loops are drug targets (insulin, thyroid)",
          "Neurotransmitter systems are targets for CNS drugs"
        ],
        highYieldFacts: [
          "Normal cardiac output: ~5 L/min",
          "GFR: ~125 mL/min (180 L/day filtered, 1-2 L urine produced)",
          "Blood pressure: systolic 120, diastolic 80 mmHg (normal)",
          "Neurotransmitters: ACh (parasympathetic), NE (sympathetic), GABA (inhibitory CNS), Glutamate (excitatory CNS)",
          "Normal blood pH: 7.35-7.45"
        ],
        mnemonics: [
          { term: "Autonomic Nervous System", mnemonic: "PSNS: Rest and Digest — Slows heart, stimulates digestion. SNS: Fight or Flight — Speeds heart, dilates bronchi" },
          { term: "Kidney Processes", mnemonic: "FILTER (glomerulus), REABSORB (tubules), SECRETE (tubules), EXCRETE (urine). Most drugs are secreted in proximal tubule" }
        ],
        studyTips: [
          "Draw physiological processes as flow diagrams",
          "Connect every organ system to drug action and side effects",
          "Practice ECG interpretation — cardiology drugs require it",
          "Study clinical lab values for organ function",
          "Use Physiology by Guyton or Boron as primary texts"
        ],
        keyTextbooks: [
          "Guyton and Hall Textbook of Medical Physiology",
          "Medical Physiology (Boron, Boulpaep)",
          "Physiology (Costanzo)"
        ],
        onlineResources: [
          { name: "Khan Academy Physiology", url: "https://www.khanacademy.org/science/human-biology", description: "Human biology and physiology video lessons" },
          { name: "Osmosis", url: "https://www.osmosis.org/", description: "Medical and physiology video tutorials" }
        ],
        apps: [
          { name: "Physiology Flashcards", platform: "Android/iOS", price: "Free", description: "Physiology concepts and clinical correlations" }
        ],
        prerequisites: ["anatomy-pharm", "general-biology-pharm"],
        relatedSubjects: ["pharmacology-1", "pathophysiology"]
      },
      {
        id: "pharmaceutics-1",
        name: "Pharmaceutics I — Dosage Forms",
        nameLatin: "Pharmaceutica I — Formae Dosales",
        semester: 2,
        credits: 5,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Pharmaceutical dosage forms — tablets, capsules, solutions, suspensions, emulsions, creams, ointments, suppositories, and parenteral preparations.",
        whyItMatters: "Pharmaceutics is the art and science of turning drugs into usable medicines. Every drug must be formulated into a safe, stable, effective dosage form.",
        examFormat: "Written exam (50%) + Lab compounding (40%) + Project (10%)",
        hours: { lecture: 3, practice: 2, lab: 4 },
        topics: [
          "Solid dosage forms — tablets and capsules",
          "Tablet excipients and manufacturing",
          "Liquid dosage forms — solutions, syrups",
          "Suspensions and emulsions",
          "Semisolid dosage forms — creams, ointments, gels",
          "Suppositories and pessaries",
          "Parenteral preparations — injectables",
          "Sterilization methods",
          "Ophthalmic preparations",
          "Powders and granules"
        ],
        keyConcepts: [
          "Tablets are the most common dosage form worldwide",
          "Excipients are inactive ingredients that enable drug delivery",
          "Emulsions require emulsifiers to maintain stability",
          "Parenteral preparations must be sterile and isotonic",
          "Bioavailability depends on the dosage form"
        ],
        highYieldFacts: [
          "Tablet compression: 50-100 kN force, 10-30 mm diameter",
          "USP dissolution: ≥80% drug dissolved in 30 minutes for immediate release",
          "Emulsion types: O/W (oil in water, e.g., milk) and W/O (water in oil, e.g., butter)",
          "Sterilization: autoclaving (121°C, 15 min), filtration (0.22 μm), gamma radiation",
          "Isotonicity: NaCl 0.9%, glucose 5% — essential for injections"
        ],
        mnemonics: [
          { term: "Dosage Forms", mnemonic: "SOLID = tablet, capsule, powder. LIQUID = solution, suspension, emulsion. SEMISOLID = cream, ointment, gel. OTHER = suppository, injection, patch" },
          { term: "Tablet Excipients", mnemonic: "DILUENT (bulks up), BINDER (holds together), DISINTEGRANT (breaks apart), LUBRICANT (prevents sticking), GLIDANT (improves flow)" }
        ],
        studyTips: [
          "Practice compounding in the pharmacy lab — it's hands-on learning",
          "Prepare tablets, suspensions, and creams from scratch",
          "Study USP/Ph. Eur. monographs for official standards",
          "Learn to calculate formulations and adjust pH",
          "Understand the relationship between dosage form and bioavailability"
        ],
        keyTextbooks: [
          "Pharmaceutics: The Science of Dosage Form Design (Aulton)",
          "Remington: The Science and Practice of Pharmacy",
          "Martin's Physical Pharmacy and Pharmaceutical Sciences"
        ],
        onlineResources: [
          { name: "USP-NF", url: "https://www.uspnf.com/", description: "United States Pharmacopeia — official standards" },
          { name: "Pharmaceutical Technology", url: "https://www.pharmaceutical-technology.com/", description: "Industry news and formulation resources" }
        ],
        apps: [],
        prerequisites: ["general-chemistry-pharm", "physics-pharm"],
        relatedSubjects: ["pharmaceutical-technology", "biopharmaceutics"]
      }
    ]
  },

  3: {
    title: "Pharmaceutical Sciences Advanced",
    subtitle: "Year 3 — Pharmacology, Microbiology & Medicinal Chemistry",
    description: "Master pharmacology, microbiology, medicinal chemistry, and pharmaceutical analysis — the advanced sciences that define pharmaceutical expertise.",
    credits: 60,
    survivalTips: [
      "Pharmacology is the heart of pharmacy — study it intensively",
      "Microbiology connects to antimicrobial therapy — focus on clinical applications",
      "Medicinal chemistry explains WHY drugs work — structure-activity relationships",
      "Pharmaceutical analysis is practical — master HPLC and titration techniques",
      "Start reviewing for national licensing exams"
    ],
    subjects: [
      {
        id: "pharmacology-1",
        name: "Pharmacology I — General & Autonomic",
        nameLatin: "Pharmacologia I — Generalis et Autonomica",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "General pharmacology — pharmacokinetics, pharmacodynamics, autonomic nervous system drugs, cholinergic and adrenergic drugs, and neuromuscular blockers.",
        whyItMatters: "Pharmacology is the core science of pharmacy — understanding how drugs work, how they're metabolized, and how they interact is what pharmacists do.",
        examFormat: "Written exam (60%) + Case studies (25%) + Oral exam (15%)",
        hours: { lecture: 4, practice: 2, lab: 2 },
        topics: [
          "Pharmacokinetics — ADME (absorption, distribution, metabolism, excretion)",
          "Pharmacodynamics — dose-response relationships",
          "Drug-receptor interactions",
          "Pharmacogenomics — genetic variation in drug response",
          "Cholinergic drugs — muscarinic and nicotinic agonists/antagonists",
          "Adrenergic drugs — α and β agonists/antagonists",
          "Neuromuscular blockers",
          "Drugs affecting the autonomic nervous system",
          "Drug interactions",
          "Adverse drug reactions and toxicity"
        ],
        keyConcepts: [
          "ADME determines drug concentration at the site of action",
          "Dose-response curves define potency and efficacy",
          "Receptor binding determines drug selectivity and side effects",
          "Pharmacogenomics enables personalized medicine",
          "Drug interactions can be therapeutic or harmful"
        ],
        highYieldFacts: [
          "Bioavailability (F) = fraction of drug reaching systemic circulation",
          "Half-life (t½) = 0.693 × Vd/CL",
          "Loading dose = Css × Vd / F",
          "Maintenance dose = Css × CL × τ / F",
          "First-pass metabolism reduces oral bioavailability of many drugs"
        ],
        mnemonics: [
          { term: "Pharmacokinetic Parameters", mnemonic: "ADME — Absorption (how it enters), Distribution (where it goes), Metabolism (how it's broken down), Excretion (how it leaves)" },
          { term: "Cholinergic Drugs", mnemonic: "AGONISTS: Pilocarpine, Bethanechol, Neostigmine. ANTAGONISTS: Atropine, Scopolamine, Tubocurarine" }
        ],
        studyTips: [
          "Draw dose-response curves and interpret them",
          "Calculate dosing regimens using pharmacokinetic equations",
          "Make drug classification tables by receptor type",
          "Connect pharmacology to physiology and anatomy",
          "Study drug interactions systematically"
        ],
        keyTextbooks: [
          "Rang & Dale's Pharmacology (Rang et al.)",
          "Goodman & Gilman's The Pharmacological Basis of Therapeutics",
          "Basic & Clinical Pharmacology (Katzung)"
        ],
        onlineResources: [
          { name: "PharmGKB", url: "https://www.pharmgkb.org/", description: "Pharmacogenomics knowledge base" },
          { name: "Khan Academy Pharmacology", url: "https://www.khanacademy.org/science/biology/human-biology/pharmacology", description: "Free pharmacology video lessons" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference and interaction checker" }
        ],
        prerequisites: ["physiology-pharm", "biochemistry-pharm"],
        relatedSubjects: ["pharmacology-2", "clinical-pharmacy"]
      },
      {
        id: "microbiology-pharm",
        name: "Microbiology & Immunology",
        nameLatin: "Microbiologia et Immunologia",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Bacteria, viruses, fungi, parasites — structure, metabolism, pathogenesis, antimicrobial susceptibility testing, and immune system function.",
        whyItMatters: "Infectious diseases require antimicrobial therapy. Understanding microbiology is essential for antibiotic selection, resistance patterns, and infection control.",
        examFormat: "Written exam (55%) + Lab practical (30%) + Case studies (15%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Bacterial structure and growth",
          "Bacterial genetics — resistance mechanisms",
          "Viral structure and replication",
          "Fungal infections and antifungal therapy",
          "Parasitic infections",
          "Antimicrobial susceptibility testing",
          "Immunology — innate and adaptive immunity",
          "Vaccines and immunization",
          "Hospital-acquired infections",
          "Laboratory diagnosis of infections"
        ],
        keyConcepts: [
          "Antibiotic resistance is a global health crisis",
          "MIC (Minimum Inhibitory Concentration) guides antibiotic dosing",
          "Gram stain classification determines empiric antibiotic choice",
          "Vaccines prevent infectious diseases through immunological memory",
          "Hospital infections often involve multi-drug resistant organisms"
        ],
        highYieldFacts: [
          "MRSA: methicillin-resistant Staphylococcus aureus — treat with vancomycin",
          "ESBL: extended-spectrum β-lactamases — resist cephalosporins",
          "Gram-positive: crystal violet positive (thick peptidoglycan)",
          "Gram-negative: crystal violet negative (thin peptidoglycan + outer membrane)",
          "Minimum bactericidal concentration (MBC) ≥ MIC"
        ],
        mnemonics: [
          { term: "Antibiotic Classes", mnemonic: "Beta-lactams (cell wall). Aminoglycosides (ribosome 30S). Tetracyclines (ribosome 30S). Macrolides (ribosome 50S). Fluoroquinolones (DNA gyrase). Rifampin (RNA polymerase)" },
          { term: "Vaccine Schedule", mnemonic: "DTP, MMR, Hep B, Polio, Hib, PCV13, Rotavirus — follow national immunization guidelines" }
        ],
        studyTips: [
          "Practice Gram staining and colony identification in the lab",
          "Study antibiotic spectra — which drugs cover which organisms",
          "Make antibiotic classification charts",
          "Connect microbiology to clinical infection cases",
          "Learn to interpret culture and sensitivity results"
        ],
        keyTextbooks: [
          "Brock Biology of Microorganisms (Madigan et al.)",
          "Jawetz, Melnick & Adelberg's Medical Microbiology",
          "Janeway's Immunobiography (Murphy, Weaver)"
        ],
        onlineResources: [
          { name: "ASM MicrobeLibrary", url: "https://www.microbelibrary.org/", description: "Microbiology teaching resources" },
          { name: "CDC Antibiotic Resistance", url: "https://www.cdc.gov/antibiotic-use/", description: "CDC antibiotic stewardship resources" }
        ],
        apps: [
          { name: "Antibiotic Guide", platform: "Android/iOS", price: "Free", description: "Antibiotic classification and dosing reference" }
        ],
        prerequisites: ["general-biology-pharm"],
        relatedSubjects: ["pharmacology-2", "clinical-pharmacy"]
      },
      {
        id: "medicinal-chemistry",
        name: "Medicinal Chemistry",
        nameLatin: "Chimia Medicinalis",
        semester: 1,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Drug design principles, structure-activity relationships (SAR), pharmacophore concepts, lead optimization, and computational drug design.",
        whyItMatters: "Medicinal chemistry explains WHY drugs work at the molecular level. It's the science behind drug discovery and the foundation for developing new medicines.",
        examFormat: "Written exam (60%) + Design project (25%) + Presentation (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Drug design principles",
          "Structure-activity relationships (SAR)",
          "Pharmacophore concept",
          "Lead identification and optimization",
          "Bioisosterism",
          "Drug metabolism and prodrugs",
          "Computer-aided drug design (CADD)",
          "QSAR (Quantitative SAR)",
          "Molecular docking basics",
          "Case studies: development of major drug classes"
        ],
        keyConcepts: [
          "SAR reveals which molecular features are essential for activity",
          "Bioisosteres replace functional groups while maintaining activity",
          "Prodrugs are inactive until metabolized to the active form",
          "CADD accelerates drug discovery by predicting binding",
          "Lipinski's Rule of Five predicts oral bioavailability"
        ],
        highYieldFacts: [
          "Lipinski's Rule: MW <500, LogP <5, HBD ≤5, HBA ≤10 for oral drugs",
          "Bioisosteres: F↔H, CH3↔Cl, COOH↔tetrazole",
          "Prodrugs: Enalapril → Enalaprilat (active), Codeine → Morphine (active)",
          "Pharmacophore: minimum structural features required for biological activity",
          "Molecular weight affects absorption, distribution, and elimination"
        ],
        mnemonics: [
          { term: "Lipinski's Rule", mnemonic: "Rule of 5: MW<500, LogP<5, HBD≤5, HBA≤10. If violated, oral absorption likely poor. Remember: 'More than 5 is not alive'" },
          { term: "SAR Analysis", mnemonic: "MODYFIY — Modify functional groups, Observe activity changes, Design new analogs, Yield better drugs, Find optimal structure, Identify pharmacophore, Yield lead compound" }
        ],
        studyTips: [
          "Study SAR for each major drug class",
          "Practice molecular docking using free software",
          "Analyze Lipinski's rules for real drug molecules",
          "Read drug development case studies (celecoxib, sildenafil)",
          "Use ChemDraw and PubChem for molecular visualization"
        ],
        keyTextbooks: [
          "Medicinal Chemistry: The Drug Designer's Approach (Wermuth)",
          "The Organic Chemistry of Drug Design and Drug Action (Silverman)",
          "Foye's Principles of Medicinal Chemistry (Lemke)"
        ],
        onlineResources: [
          { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov/", description: "Chemical compound database" },
          { name: "ChEMBL", url: "https://www.ebi.ac.uk/chembl/", description: "Bioactivity database for drug discovery" }
        ],
        apps: [
          { name: "Chembuddy", platform: "Android/iOS", price: "Free", description: "Chemistry calculator and reference" }
        ],
        prerequisites: ["organic-chemistry-pharm", "biochemistry-pharm"],
        relatedSubjects: ["pharmaceutical-chemistry", "pharmacology-1"]
      },
      {
        id: "pharmaceutical-analysis",
        name: "Pharmaceutical Analysis",
        nameLatin: "Analytica Pharmaceutica",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Analytical methods for drug testing — titration, spectrophotometry, HPLC, GC, TLC, dissolution testing, and stability-indicating methods.",
        whyItMatters: "Every drug must be tested for identity, purity, potency, and stability. Analytical chemistry ensures the medicines patients receive are safe and effective.",
        examFormat: "Written exam (40%) + Lab work (50%) + Report (10%)",
        hours: { lecture: 2, practice: 2, lab: 5 },
        topics: [
          "Volumetric analysis — acid-base, redox, complexometric",
          "UV-Vis spectrophotometry",
          "Infrared spectroscopy",
          "High-Performance Liquid Chromatography (HPLC)",
          "Gas Chromatography (GC)",
          "Thin-Layer Chromatography (TLC)",
          "Dissolution testing",
          "Stability-indicating methods",
          "Validation of analytical methods",
          "Pharmacopoeial methods and standards"
        ],
        keyConcepts: [
          "HPLC is the gold standard for drug purity testing",
          "Method validation ensures analytical results are reliable",
          "Dissolution testing predicts in vivo drug release",
          "Stability-indicating methods detect degradation products",
          "Pharmacopoeial methods are legally mandated for quality control"
        ],
        highYieldFacts: [
          "HPLC: separation based on polarity (reversed-phase: C18 column, water/acetonitrile mobile phase)",
          "UV-Vis: λmax for paracetamol = 243 nm, aspirin = 237 nm",
          "Dissolution: Q = 80% in 30 min for immediate-release tablets (USP)",
          "LOD (Limit of Detection) = 3.3 × σ/S, LOQ (Limit of Quantitation) = 10 × σ/S",
          "ICH Q2(R1): validation parameters — specificity, linearity, accuracy, precision, range"
        ],
        mnemonics: [
          { term: "HPLC Parameters", mnemonic: "MOBILE phase carries sample. STATIONARY phase separates. DETECTOR identifies. COLUMN separates. INJECTOR introduces sample" },
          { term: "Validation Parameters", mnemonic: "SLAP-R — Specificity, Linearity, Accuracy, Precision, Range (+Robustness, LOD, LOQ)" }
        ],
        studyTips: [
          "Practice HPLC operation — sample preparation, running, interpretation",
          "Master titration calculations — they appear in every exam",
          "Learn to read and interpret UV, IR, and HPLC spectra",
          "Practice method validation calculations",
          "Study real pharmacopoeial monographs"
        ],
        keyTextbooks: [
          "Pharmaceutical Analysis (Sethi)",
          "Principles of Instrumental Analysis (Skoog)",
          "Remington: The Science and Practice of Pharmacy"
        ],
        onlineResources: [
          { name: "Agilent Education", url: "https://www.agilent.com/en-us/education", description: "HPLC and analytical chemistry resources" },
          { name: "Pharmacopoeia Online", url: "https://www.edqm.eu/", description: "European Pharmacopoeia online reference" }
        ],
        apps: [],
        prerequisites: ["pharmaceutical-chemistry", "organic-chemistry-pharm"],
        relatedSubjects: ["pharmaceutical-technology", "quality-control"]
      },
      {
        id: "pharmaceutics-2",
        name: "Pharmaceutics II — Biopharmaceutics",
        nameLatin: "Pharmaceutica II — Biopharmaceutica",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Biopharmaceutics, drug delivery systems, controlled release, transdermal systems, nanoparticles, and pharmacokinetics modeling.",
        whyItMatters: "Biopharmaceutics determines how dosage forms affect drug absorption and therapeutic outcomes. It's essential for formulation development and generic drug approval.",
        examFormat: "Written exam (55%) + Lab work (30%) + Design project (15%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Biopharmaceutics classification system (BCS)",
          "Drug absorption mechanisms",
          "Bioavailability and bioequivalence",
          "Controlled-release dosage forms",
          "Transdermal drug delivery",
          "Parenteral drug delivery — liposomes, nanoparticles",
          "Pulmonary drug delivery",
          "Mucoadhesive systems",
          "Pharmacokinetic modeling",
          "Biowaivers and generic drug approval"
        ],
        keyConcepts: [
          "BCS Class I: high solubility, high permeability — best absorption",
          "Bioequivalence: AUC and Cmax within 80-125% of reference",
          "Controlled release maintains steady plasma concentration",
          "Nanoparticles can target drugs to specific tissues",
          "Bioavailability depends on dosage form, route, and patient factors"
        ],
        highYieldFacts: [
          "BCS Classes: I (high sol/perm), II (low sol/high perm), III (high sol/low perm), IV (low sol/perm)",
          "Bioequivalence: 90% CI of T/R ratio for AUC and Cmax within 80-125%",
          "Zero-order release: constant rate (e.g., nitroglycerin patch)",
          "First-order release: proportional to remaining drug",
          "Liposomes: phospholipid vesicles that encapsulate drugs"
        ],
        mnemonics: [
          { term: "BCS Classification", mnemonic: "I = Best absorption (high sol/perm). II = Dissolution limited. III = Permeability limited. IV = Worst (low both). Remember: 'Best Dissolve Permeate Worst'" },
          { term: "Controlled Release Types", mnemonic: "MATRIX = drug dispersed in polymer. RESERVOIR = drug core with membrane. TRANSDERMAL = skin patch. OSMOTIC = osmotic pressure pushes drug out" }
        ],
        studyTips: [
          "Calculate bioavailability parameters from plasma concentration data",
          "Design controlled-release formulations for different scenarios",
          "Study BCS classification for common drugs",
          "Understand dissolution testing methods and specifications",
          "Practice pharmacokinetic modeling with software"
        ],
        keyTextbooks: [
          "Biopharmaceutics and Clinical Pharmacokinetics (Shargel)",
          "Pharmaceutical Dosage Forms: Parenteral Medications (Avis)",
          "Controlled Drug Delivery (Kwon)"
        ],
        onlineResources: [
          { name: "FDA Bioequivalence", url: "https://www.fda.gov/drugs/development-approval-process-drugs/bioequivalence-guidances", description: "FDA bioequivalence study guidelines" },
          { name: "Dissolution Technologies", url: "https://www.dissolutiontech.com/", description: "Dissolution testing resources and articles" }
        ],
        apps: [],
        prerequisites: ["pharmaceutics-1", "pharmacology-1"],
        relatedSubjects: ["pharmaceutical-technology", "clinical-pharmacy"]
      },
      {
        id: "pharmacognosy",
        name: "Pharmacognosy",
        nameLatin: "Pharmacognosia",
        semester: 2,
        credits: 4,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Natural product drugs — plant-derived medicines, alkaloids, glycosides, terpenes, extraction methods, quality control of herbal drugs.",
        whyItMatters: "Over 50% of modern drugs are derived from natural products. Pharmacognosy connects traditional medicine with modern pharmaceutical science.",
        examFormat: "Written exam (50%) + Lab work (30%) + Plant identification (20%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "History of pharmacognosy and traditional medicine",
          "Classification of natural drugs",
          "Alkaloids — morphine, quinine, caffeine, vincristine",
          "Glycosides — digitalis, senna, ginsenosides",
          "Terpenes — menthol, camphor, taxol",
          "Phenolic compounds — salicylic acid, curcumin",
          "Extraction methods — maceration, percolation, Soxhlet",
          "Quality control of herbal drugs",
          "Standardization of herbal extracts",
          "Drug interactions with herbal products"
        ],
        keyConcepts: [
          "Many blockbuster drugs originated from plants",
          "Extraction method affects yield and purity of active compounds",
          "Quality control of herbal drugs requires standardization",
          "Herbal-drug interactions can be dangerous",
          "Biotechnology enables production of plant-derived drugs"
        ],
        highYieldFacts: [
          "Morphine: from Papaver somniferum — prototype opioid analgesic",
          "Quinine: from Cinchona bark — antimalarial",
          "Digitalis: from Digitalis purpurea — cardiac glycoside",
          "Taxol: from Taxus brevifolia — anticancer",
          "Vincristine: from Catharanthus roseus — anticancer alkaloid"
        ],
        mnemonics: [
          { term: "Major Alkaloid Sources", mnemonic: "Morphine = Opium poppy. Quinine = Cinchona bark. Caffeine = Coffee/Tea. Vincristine = Periwinkle. Atropine = Belladonna" }
        ],
        studyTips: [
          "Study plant identification — know common drug plants",
          "Practice extraction techniques in the lab",
          "Learn alkaloid and glycoside classification",
          "Study herbal-drug interactions for common supplements",
          "Connect pharmacognosy to modern drug discovery"
        ],
        keyTextbooks: [
          "Pharmacognosy and Phytochemistry (Evans)",
          "Trease and Evans' Pharmacognosy",
          "Natural Products Chemistry (Dewick)"
        ],
        onlineResources: [
          { name: "WHO Herbal Monographs", url: "https://www.who.int/publications/i/item/9789241549899", description: "WHO monographs on selected medicinal plants" },
          { name: "NAPRALERT", url: "http://srvwww.cs.illinois.edu/napralert/", description: "Natural product database" }
        ],
        apps: [],
        prerequisites: ["organic-chemistry-pharm", "general-biology-pharm"],
        relatedSubjects: ["pharmaceutical-chemistry", "clinical-pharmacy"]
      }
    ]
  },

  4: {
    title: "Clinical & Advanced Pharmaceutical Sciences",
    subtitle: "Year 4 — Clinical Pharmacy, Toxicology & Pharmacotherapy",
    description: "Apply pharmaceutical knowledge to clinical practice — pharmacotherapy, toxicology, pharmaceutical technology, and patient care skills.",
    credits: 60,
    survivalTips: [
      "Clinical pharmacy is where everything comes together — stay current",
      "Toxicology requires strong pharmacology foundation — review regularly",
      "Pharmaceutical technology focuses on manufacturing — visit production facilities",
      "Start preparing for clinical rotations and residency applications",
      "Build your drug knowledge systematically by therapeutic area"
    ],
    subjects: [
      {
        id: "pharmacology-2",
        name: "Pharmacology II — Systemic Drugs",
        nameLatin: "Pharmacologia II — Systemica",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "Cardiovascular, CNS, respiratory, GI, endocrine, and anti-infective pharmacology — drug mechanisms, therapeutic uses, adverse effects, and dosing.",
        whyItMatters: "This is the pharmacology that pharmacists use daily — knowing which drug to recommend, how to dose it, and what interactions to watch for.",
        examFormat: "Written exam (55%) + Case studies (35%) + Oral exam (10%)",
        hours: { lecture: 4, practice: 2, lab: 2 },
        topics: [
          "Cardiovascular drugs — antihypertensives, antiarrhythmics, statins",
          "CNS drugs — antidepressants, antipsychotics, anxiolytics",
          "Analgesics — opioids, NSAIDs, non-opioid analgesics",
          "Antimicrobial agents — antibiotics, antivirals, antifungals",
          "Anticancer drugs — chemotherapy, targeted therapy, immunotherapy",
          "Endocrine drugs — insulin, thyroid, corticosteroids",
          "Respiratory drugs — bronchodilators, corticosteroids",
          "GI drugs — PPIs, H2 blockers, prokinetics",
          "Immunosuppressants",
          "Drug interactions and polypharmacy"
        ],
        keyConcepts: [
          "Antihypertensives: ACE inhibitors, ARBs, CCBs, diuretics, beta-blockers",
          "Antidepressants: SSRIs, SNRIs, TCAs, MAOIs — each with unique side effects",
          "Antibiotics: choose based on organism, site, resistance patterns",
          "Anticancer drugs target rapidly dividing cells — cause myelosuppression",
          "Polypharmacy in elderly increases adverse drug reaction risk"
        ],
        highYieldFacts: [
          "ACE inhibitors end in -pril (lisinopril, ramipril) — dry cough is common side effect",
          "ARBs end in -sartan (losartan, valsartan) — no cough",
          "Statins end in -statin (atorvastatin, rosuvastatin) — hepatotoxicity risk",
          "SSRIs: fluoxetine, sertraline, paroxetine — sexual dysfunction common",
          "Metformin is first-line for type 2 diabetes"
        ],
        mnemonics: [
          { term: "ACE Inhibitor Side Effects", mnemonic: "Cough, Angioedema, hyperKalemia, Reduced renal function, Hypotension — 'Cough, Ate my Kidneys, Reduced Everything'" },
          { term: "Antibiotic Spectrum", mnemonic: "NARROW = specific organisms. BROAD = many organisms. Use narrow when possible to reduce resistance" }
        ],
        studyTips: [
          "Organize drugs by therapeutic class and mechanism",
          "Make comparison tables for similar drug classes",
          "Study drug interactions systematically",
          "Practice clinical case scenarios",
          "Use Epocrates or Micromedex for drug information"
        ],
        keyTextbooks: [
          "Rang & Dale's Pharmacology (Rang et al.)",
          "Goodman & Gilman's",
          "Katzung's Basic & Clinical Pharmacology"
        ],
        onlineResources: [
          { name: "Micromedex", url: "https://www.micromedexsolutions.com/", description: "Clinical drug information database" },
          { name: "UpToDate", url: "https://www.uptodate.com/", description: "Evidence-based clinical decision support" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference, interactions, dosing" },
          { name: "Medscape", platform: "Android/iOS", price: "Free", description: "Drug reference and clinical information" }
        ],
        prerequisites: ["pharmacology-1", "physiology-pharm"],
        relatedSubjects: ["clinical-pharmacy", "toxicology"]
      },
      {
        id: "pharmaceutical-technology",
        name: "Pharmaceutical Technology",
        nameLatin: "Technologia Pharmaceutica",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Industrial pharmacy — large-scale manufacturing, GMP, process validation, scale-up, packaging, and regulatory compliance.",
        whyItMatters: "Pharmaceutical technology ensures drugs are manufactured consistently, safely, and in compliance with regulations — the bridge between lab and market.",
        examFormat: "Written exam (45%) + Lab work (35%) + Project (20%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "GMP (Good Manufacturing Practice)",
          "Tablet manufacturing — direct compression, wet granulation",
          "Capsule filling and manufacturing",
          "Sterile product manufacturing",
          "Lyophilization (freeze-drying)",
          "Process validation and scale-up",
          "Packaging materials and stability",
          "Aseptic technique and clean rooms",
          "Quality assurance systems",
          "Regulatory affairs — FDA, EMA submission process"
        ],
        keyConcepts: [
          "GMP ensures consistent quality in pharmaceutical manufacturing",
          "Process validation demonstrates the manufacturing process is reproducible",
          "Aseptic technique prevents microbial contamination of sterile products",
          "Scale-up requires process optimization for large batches",
          "Regulatory approval requires comprehensive documentation"
        ],
        highYieldFacts: [
          "GMP requires: documented procedures, trained personnel, validated processes, quality control",
          "Tablet coating: film coating (1-3% weight gain) vs sugar coating (50% weight gain)",
          "Aseptic filling: laminar airflow, HEPA filtration, gowning protocols",
          "Process validation: 3 consecutive successful batches",
          "Shelf life: time for drug to degrade to 90% of labeled potency (t90)"
        ],
        mnemonics: [
          { term: "GMP Essentials", mnemonic: "GMP = People (trained), Processes (validated), Premises (clean), Products (tested), Paperwork (documented)" }
        ],
        studyTips: [
          "Study real GMP regulations (EU GMP Annex 1, FDA 21 CFR 211)",
          "Visit a pharmaceutical manufacturing facility if possible",
          "Practice aseptic technique in the lab",
          "Study scale-up parameters for tablet manufacturing",
          "Understand the regulatory submission process"
        ],
        keyTextbooks: [
          "Pharmaceutical Technology: Drug Development and Production (Bennett)",
          "Remington: The Science and Practice of Pharmacy",
          "Pharmaceutical Manufacturing (Gad)"
        ],
        onlineResources: [
          { name: "FDA GMP", url: "https://www.fda.gov/drugs/manufacturing-processes-and-controls-pharmaceutical-products/good-manufacturing-practices-gmps", description: "FDA GMP regulations and guidance" },
          { name: "ISPE", url: "https://ispe.org/", description: "International Society for Pharmaceutical Engineering" }
        ],
        apps: [],
        prerequisites: ["pharmaceutics-1", "pharmaceutics-2"],
        relatedSubjects: ["clinical-pharmacy", "quality-control"]
      },
      {
        id: "toxicology",
        name: "Toxicology",
        nameLatin: "Toxicologia",
        semester: 1,
        credits: 4,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 6,
        description: "Mechanisms of toxicity, poison management, drug overdose treatment, environmental toxicology, and forensic toxicology.",
        whyItMatters: "Pharmacists are often the first healthcare professionals consulted about poisoning. Understanding toxicology enables life-saving intervention.",
        examFormat: "Written exam (55%) + Case studies (35%) + Oral exam (10%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Principles of toxicology — dose-response, thresholds",
          "Acute vs chronic toxicity",
          "Organ-specific toxicity — liver, kidney, CNS",
          "Drug overdose management",
          "Antidotes — specific and non-specific",
          "Environmental toxicology — pollutants, pesticides",
          "Food toxicology — mycotoxins, food additives",
          "Carcinogenesis and mutagenesis",
          "Reproductive toxicity",
          "Clinical toxicology — emergency management"
        ],
        keyConcepts: [
          "Paracelsus: 'The dose makes the poison' — toxicity depends on dose",
          "Liver is the primary organ of drug metabolism and toxicity",
          "Antidotes can reverse specific toxic effects",
          "LD50 = dose lethal to 50% of test animals — measures acute toxicity",
          "Chronic exposure can cause cumulative damage even at low doses"
        ],
        highYieldFacts: [
          "Acetaminophen overdose: N-acetylcysteine (NAC) is the antidote",
          "Opioid overdose: naloxone is the antidote",
          "Warfarin overdose: vitamin K and FFP are antidotes",
          "Organophosphate poisoning: atropine + pralidoxime",
          "Paracetamol hepatotoxicity: exceeds glutathione stores → liver necrosis"
        ],
        mnemonics: [
          { term: "Common Antidotes", mnemonic: "Acetaminophen → NAC. Opioid → Naloxone. Warfarin → Vitamin K. Organophosphate → Atropine + Pralidoxime. Iron → Deferoxamine. Lead → EDTA/DMSA" },
          { term: "Toxicity Types", mnemonic: "ACUTE = single large dose. CHRONIC = repeated low doses. SUBACUTE = weeks to months. IDIOSYNCRATIC = genetic predisposition" }
        ],
        studyTips: [
          "Memorize antidotes for common poisonings — they save lives",
          "Study poison control case reports",
          "Understand dose-response relationships",
          "Practice clinical toxicology scenarios",
          "Know the emergency management algorithms"
        ],
        keyTextbooks: [
          "Casarett and Doull's Toxicology (Klaassen)",
          "Guldmann's Medical Toxicology",
          "Poisoning and Drug Overdose (Olson)"
        ],
        onlineResources: [
          { name: "Poison Control", url: "https://www.poison.org/", description: "Poison Control Center — emergency toxicology resources" },
          { name: "TOXNET", url: "https://toxnet.nlm.nih.gov/", description: "Toxicology data network from NIH" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug overdose information and antidote reference" }
        ],
        prerequisites: ["pharmacology-1", "pharmacology-2"],
        relatedSubjects: ["clinical-pharmacy", "pharmacovigilance"]
      },
      {
        id: "clinical-pharmacy",
        name: "Clinical Pharmacy & Patient Care",
        nameLatin: "Pharmacia Clinica et Cura Patientium",
        semester: 2,
        credits: 6,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Pharmaceutical care, patient counseling, medication therapy management, clinical assessment, drug information services, and interdisciplinary healthcare.",
        whyItMatters: "Clinical pharmacy is the heart of modern pharmacy practice — directly improving patient outcomes through medication management and patient education.",
        examFormat: "Written exam (40%) + Clinical cases (40%) + Patient counseling (20%)",
        hours: { lecture: 3, practice: 2, lab: 4 },
        topics: [
          "Pharmaceutical care concept",
          "Patient assessment — medical history, medication review",
          "Medication therapy management (MTM)",
          "Drug information services",
          "Patient counseling and health literacy",
          "Medication reconciliation",
          "Chronic disease management — diabetes, hypertension, asthma",
          "Geriatric pharmacy — polypharmacy",
          "Pediatric dosing considerations",
          "Interdisciplinary healthcare team roles"
        ],
        keyConcepts: [
          "Pharmaceutical care: responsible provision of drug therapy outcomes",
          "Medication reconciliation prevents errors during care transitions",
          "Patient counseling improves adherence and outcomes",
          "Drug interactions are a leading cause of adverse events",
          "Pharmacists optimize drug therapy — not just dispense drugs"
        ],
        highYieldFacts: [
          "Medication errors cause ~7,000 deaths/year in the US alone",
          "Medication adherence: ~50% of patients don't take medications as prescribed",
          "Beers Criteria: list of potentially inappropriate medications for elderly",
          "MTM improves outcomes and reduces costs in chronic disease management",
          "Pharmacist-led clinics reduce hospital readmissions by 30%"
        ],
        mnemonics: [
          { term: "Patient Assessment", mnemonic: "HEALTH — History (medical), Everything (current meds), Allergies, Labs (recent), Goals (patient), Treatment plan" },
          { term: "Counseling Points", mnemonic: "WHAT (drug name, purpose), HOW (dose, route, timing), WATCH (side effects, interactions), WHEN (stop/seek help)" }
        ],
        studyTips: [
          "Practice patient counseling with standardized patients",
          "Study drug interactions using clinical databases",
          "Complete medication therapy management case studies",
          "Observe clinical pharmacists in hospital settings",
          "Learn to communicate drug information clearly to patients"
        ],
        keyTextbooks: [
          "Clinical Pharmacy and Therapeutics (Walker, Whittlesea)",
          "Applied Therapeutics: The Clinical Use of Drugs (Koda-Kimble)",
          "Pharmacotherapy: A Pathophysiologic Approach (DiPiro)"
        ],
        onlineResources: [
          { name: "UpToDate", url: "https://www.uptodate.com/", description: "Evidence-based clinical decision support" },
          { name: "Clinical Pharmacology", url: "https://www.clinicalpharmacology.com/", description: "Clinical drug information database" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug interactions and clinical reference" },
          { name: "Medscape", platform: "Android/iOS", price: "Free", description: "Drug information and clinical reference" }
        ],
        prerequisites: ["pharmacology-1", "pharmacology-2"],
        relatedSubjects: ["pharmacotherapy", "pharmacy-practice"]
      },
      {
        id: "pharmacotherapy",
        name: "Pharmacotherapy",
        nameLatin: "Pharmacotherapia",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Evidence-based drug therapy for major disease states — cardiovascular, infectious, endocrine, respiratory, neurological, and oncological diseases.",
        whyItMatters: "Pharmacotherapy is the application of pharmacology to patient care — choosing the right drug, dose, and duration for each disease and patient.",
        examFormat: "Written exam (50%) + Case studies (40%) + Presentation (10%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Hypertension management — JNC guidelines",
          "Dyslipidemia — statins and alternatives",
          "Diabetes mellitus — insulin and oral agents",
          "Heart failure therapy",
          "Atrial fibrillation — anticoagulation",
          "Pneumonia and UTI — empiric antibiotic selection",
          "Asthma and COPD — stepwise therapy",
          "Depression and anxiety — first-line agents",
          "Pain management — WHO pain ladder",
          "Oncology supportive care — antiemetics, growth factors"
        ],
        keyConcepts: [
          "Evidence-based medicine guides drug therapy decisions",
          "Treatment guidelines evolve with new clinical evidence",
          "Patient-specific factors modify standard therapy",
          "Drug selection considers efficacy, safety, cost, and patient preference",
          "Monitoring parameters ensure therapeutic effectiveness"
        ],
        highYieldFacts: [
          "BP target: <130/80 mmHg (most patients), <140/90 for elderly",
          "LDL target: <1.8 mmol/L for high-risk patients",
          "HbA1c target: <7% for most diabetic patients",
          "Asthma step 1: SABA PRN → Step 2: low-dose ICS → Step 3: ICS/LABA",
          "WHO pain ladder: mild (NSAIDs) → moderate (weak opioid) → severe (strong opioid)"
        ],
        mnemonics: [
          { term: "Diabetes Drug Classes", mnemonic: "Metformin (first-line). Sulfonylureas (stimulate insulin). DPP4 inhibitors. GLP-1 agonists. SGLT2 inhibitors. Insulin (advanced disease)" },
          { term: "WHO Pain Ladder", mnemonic: "Mild → NSAIDs/Paracetamol. Moderate → Weak opioid + NSAIDs. Severe → Strong opioid + NSAIDs + Adjuvants" }
        ],
        studyTips: [
          "Study current treatment guidelines for major diseases",
          "Practice case-based pharmacotherapy problems",
          "Learn to select drugs based on patient comorbidities",
          "Know first-line and second-line drug choices",
          "Understand monitoring parameters for each drug class"
        ],
        keyTextbooks: [
          "Pharmacotherapy: A Pathophysiologic Approach (DiPiro)",
          "Applied Therapeutics (Koda-Kimble)",
          "Therapeutic Choices (Compendium of Therapeutics)"
        ],
        onlineResources: [
          { name: "NICE Guidelines", url: "https://www.nice.org.uk/guidance", description: "UK national clinical practice guidelines" },
          { name: "ADA Standards", url: "https://diabetes.org/clinical-practice", description: "American Diabetes Association guidelines" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference and clinical guidelines" }
        ],
        prerequisites: ["pharmacology-2", "clinical-pharmacy"],
        relatedSubjects: ["pharmacy-practice", "pharmacovigilance"]
      }
    ]
  },

  5: {
    title: "Professional Practice & Specialization",
    subtitle: "Year 5 — Internship, Research & Specialized Topics",
    description: "Complete the transition from student to practitioner through clinical internship, thesis research, and specialized elective courses.",
    credits: 60,
    survivalTips: [
      "Your internship defines your career direction — choose settings that interest you",
      "Start your thesis research early — it's a marathon, not a sprint",
      "Network with pharmacists, physicians, and researchers",
      "Prepare for the national licensing examination",
      "Build a portfolio of clinical cases and research work"
    ],
    subjects: [
      {
        id: "pharmacy-practice",
        name: "Hospital & Community Pharmacy Practice",
        nameLatin: "Praxis Pharmaceutica Hospitalis et Communis",
        semester: 1,
        credits: 8,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 10,
        description: "Clinical rotations in hospital and community pharmacy — prescription dispensing, compounding, patient counseling, IV admixture, and clinical services.",
        whyItMatters: "This is where you become a pharmacist — applying all your knowledge in real clinical settings under supervision of experienced practitioners.",
        examFormat: "Clinical portfolio (50%) + Supervisor evaluation (30%) + Reflective report (20%)",
        hours: { lecture: 0, practice: 0, lab: 30 },
        topics: [
          "Prescription dispensing and verification",
          "Pharmaceutical compounding in practice",
          "IV admixture preparation and safety",
          "Patient counseling in real clinical settings",
          "Medication therapy management in practice",
          "Hospital pharmacy operations and workflow",
          "Community pharmacy management",
          "Medication safety and error prevention",
          "Pharmacy information systems",
          "Interprofessional collaboration"
        ],
        keyConcepts: [
          "Dispensing accuracy is non-negotiable — every error can harm",
          "Patient counseling improves medication adherence",
          "Hospital pharmacists optimize drug therapy in acute care",
          "Community pharmacists are the most accessible healthcare professionals",
          "Medication reconciliation prevents adverse drug events"
        ],
        studyTips: [
          "Observe experienced pharmacists and ask questions",
          "Practice prescription verification systematically",
          "Develop a systematic approach to patient counseling",
          "Document all clinical experiences for your portfolio",
          "Reflect on challenges and learning after each rotation"
        ],
        keyTextbooks: [
          "Remington: The Science and Practice of Pharmacy",
          "Pharmacy Practice (Rawlins, Sheridan)",
          "Community Pharmacy Practice (Dixon)"
        ],
        onlineResources: [
          { name: "ASHP", url: "https://www.ashp.org/", description: "American Society of Health-System Pharmacists" },
          { name: "FIP", url: "https://www.fip.org/", description: "International Pharmaceutical Federation" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Essential drug reference for practice" }
        ],
        prerequisites: ["pharmacology-2", "clinical-pharmacy"],
        relatedSubjects: ["pharmacotherapy", "pharmacy-ethics"]
      },
      {
        id: "pharmacovigilance",
        name: "Pharmacovigilance & Drug Safety",
        nameLatin: "Pharmacovigilantia et Securitas Medicamentorum",
        semester: 1,
        credits: 4,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 5,
        description: "Adverse drug reaction monitoring, spontaneous reporting systems, risk management, post-marketing surveillance, and drug safety regulation.",
        whyItMatters: "Pharmacovigilance protects patients from drug safety issues after market approval. Pharmacists play a key role in detecting and reporting adverse events.",
        examFormat: "Written exam (50%) + Case analysis (40%) + Reporting exercise (10%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Classification of adverse drug reactions (ADR)",
          "Spontaneous reporting systems (Yellow Card, FDA MedWatch)",
          "Signal detection and assessment",
          "Risk management and risk minimization",
          "Post-marketing surveillance studies",
          "Drug safety regulations — EMA, FDA",
          "Pharmacogenomics and ADR prediction",
          "Benefit-risk assessment",
          "Drug recalls and safety alerts",
          "Pharmacoepidemiology methods"
        ],
        keyConcepts: [
          "ADRs are classified by type (A: augmented, B: bizarre, C: chronic)",
          "Spontaneous reporting detects rare ADRs not found in clinical trials",
          "Signal detection requires statistical methods and clinical judgment",
          "Risk management plans balance efficacy with safety",
          "Pharmacogenomics can predict individual ADR risk"
        ],
        highYieldFacts: [
          "Type A ADRs: dose-dependent, predictable (e.g., metformin GI effects)",
          "Type B ADRs: dose-independent, unpredictable (e.g., anaphylaxis)",
          "Thalidomide disaster (1961) led to modern drug safety regulations",
          "Yellow Card Scheme (UK): healthcare professionals report suspected ADRs",
          "MedWatch (US): FDA's safety reporting system"
        ],
        studyTips: [
          "Study landmark drug safety cases (thalidomide, Vioxx, VIOXX)",
          "Practice writing adverse drug reaction reports",
          "Learn to use MedWatch and Yellow Card systems",
          "Understand pharmacovigilance databases (FAERS, EudraVigilance)"
        ],
        keyTextbooks: [
          "Meyler's Side Effects of Drugs (Aronson)",
          "Pharmacovigilance (Mann, Andrews)",
          "Strom's Pharmacoepidemiology"
        ],
        onlineResources: [
          { name: "WHO Uppsala", url: "https://www.who-umc.org/", description: "WHO Collaborating Centre for International Drug Monitoring" },
          { name: "FDA MedWatch", url: "https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program", description: "FDA safety reporting system" }
        ],
        apps: [],
        prerequisites: ["pharmacology-2", "clinical-pharmacy"],
        relatedSubjects: ["pharmacy-practice", "pharmacy-ethics"]
      },
      {
        id: "pharmacy-ethics",
        name: "Pharmacy Ethics & Law",
        nameLatin: "Ethica et Lex Pharmaceutica",
        semester: 2,
        credits: 3,
        color: "#4a90d9",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Pharmacy ethics, pharmaceutical legislation, drug regulation, controlled substances, professional responsibility, and patient confidentiality.",
        whyItMatters: "Pharmacists have legal and ethical obligations to patients, the public, and the profession. Understanding these obligations is essential for responsible practice.",
        examFormat: "Written exam (50%) + Case analysis (40%) + Ethics essay (10%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Pharmacy code of ethics",
          "Patient confidentiality (GDPR, HIPAA)",
          "Controlled substance scheduling and prescription requirements",
          "Drug regulation — EMA, FDA, national agencies",
          "Pharmaceutical legislation and licensing",
          "Professional responsibility and liability",
          "Ethical dilemmas in pharmacy practice",
          "Intellectual property and drug patents",
          "Drug pricing and access to medicines",
          "Research ethics in pharmaceutical sciences"
        ],
        keyConcepts: [
          "Patient welfare is the pharmacist's primary responsibility",
          "Confidentiality protects patient trust in pharmacy",
          "Controlled substances are regulated to prevent abuse and diversion",
          "Drug regulation ensures safety, efficacy, and quality",
          "Ethical decision-making requires balancing competing interests"
        ],
        studyTips: [
          "Study your country's pharmaceutical legislation",
          "Read real cases of pharmacy ethics violations",
          "Discuss ethical dilemmas in practice scenarios",
          "Learn controlled substance schedules and requirements"
        ],
        keyTextbooks: [
          "Pharmaceutical Ethics (Hawkins, Koberstein)",
          "Pharmacy Law and Ethics (Ferrill)",
          "Remington: The Science and Practice of Pharmacy"
        ],
        onlineResources: [
          { name: "FIP Ethics", url: "https://www.fip.org/pharmacy-education", description: "FIP pharmacy education and ethics resources" },
          { name: "EMA", url: "https://www.ema.europa.eu/", description: "European Medicines Agency — drug regulation" }
        ],
        apps: [],
        prerequisites: ["clinical-pharmacy"],
        relatedSubjects: ["pharmacy-practice", "pharmacovigilance"]
      },
      {
        id: "thesis-pharm",
        name: "Bachelor Thesis Research",
        nameLatin: "Thesis Triennalis Baccalaureatus",
        semester: 2,
        credits: 8,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 12,
        description: "Independent research project in pharmaceutical sciences under faculty supervision — literature review, experimental work, and thesis writing.",
        whyItMatters: "The thesis demonstrates your ability to conduct pharmaceutical research — essential for graduate studies, industry positions, and academic careers.",
        examFormat: "Thesis document (60%) + Defense presentation (25%) + Supervisor evaluation (15%)",
        hours: { lecture: 0, practice: 0, lab: 10 },
        topics: [
          "Research methodology in pharmaceutical sciences",
          "Literature review and critical analysis",
          "Experimental design and protocol development",
          "Data collection and statistical analysis",
          "Thesis writing — IMRAD format",
          "Oral defense preparation",
          "Scientific poster creation",
          "Publication ethics",
          "Patent awareness in pharmaceutical research",
          "Research ethics and IRB approval"
        ],
        keyConcepts: [
          "Good research starts with a clear, specific question",
          "Literature review identifies knowledge gaps",
          "Experimental design must include proper controls",
          "Results must be validated through statistical analysis",
          "A thesis demonstrates mastery of pharmaceutical research"
        ],
        studyTips: [
          "Choose a supervisor whose research excites you",
          "Start the literature review in semester 1",
          "Write a detailed project plan with milestones",
          "Keep a detailed lab notebook",
          "Practice your defense with peers"
        ],
        keyTextbooks: [
          "How to Write and Publish a Scientific Paper (Day, Gastel)",
          "The Craft of Research (Booth, Colomb, Williams)",
          "Pharmaceutical Research (Chien)"
        ],
        onlineResources: [
          { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", description: "Biomedical literature database" },
          { name: "ResearchGate", url: "https://www.researchgate.net/", description: "Academic social network" }
        ],
        apps: [
          { name: "Zotero", platform: "Desktop", price: "Free", description: "Reference manager for research papers" }
        ],
        prerequisites: [],
        relatedSubjects: []
      },
      {
        id: "pharmacy-management",
        name: "Pharmacy Management & Economics",
        nameLatin: "Gestio et Oeconomia Pharmaceutica",
        semester: 2,
        credits: 3,
        color: "#e8a840",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Pharmacy business management, healthcare economics, pharmaceutical policy, inventory management, and leadership in pharmacy practice.",
        whyItMatters: "Whether managing a community pharmacy or leading a hospital pharmacy department, business and management skills are essential for pharmacy careers.",
        examFormat: "Written exam (40%) + Business plan (50%) + Presentation (10%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Pharmacy business models",
          "Financial management and budgeting",
          "Inventory management and supply chain",
          "Healthcare economics and reimbursement",
          "Pharmaceutical policy and pricing",
          "Leadership and team management",
          "Quality management systems",
          "Marketing and patient services",
          "Pharmacy information systems",
          "Strategic planning for pharmacies"
        ],
        keyConcepts: [
          "Pharmacy profitability depends on efficient inventory management",
          "Healthcare economics influences drug pricing and access",
          "Leadership skills are essential for pharmacy management",
          "Quality management ensures consistent patient care",
          "Strategic planning positions pharmacies for future growth"
        ],
        studyTips: [
          "Study real pharmacy business models",
          "Analyze pharmaceutical pricing and reimbursement",
          "Practice inventory management calculations",
          "Create a business plan for a pharmacy service",
          "Learn pharmacy information systems"
        ],
        keyTextbooks: [
          "Pharmacy Management (Hostetler)",
          "Health Economics and Policy (Folland)",
          "Essentials of Health Care Finance (Nowicki)"
        ],
        onlineResources: [
          { name: "FIP Pharmacy Practice", url: "https://www.fip.org/pharmacy-practice", description: "FIP pharmacy practice resources" },
          { name: "WHO Pharmacy", url: "https://www.who.int/health-topics/pharmaceutical-products", description: "WHO pharmaceutical resources" }
        ],
        apps: [],
        prerequisites: ["pharmacy-practice"],
        relatedSubjects: ["pharmacy-ethics"]
      }
    ]
  }
};
