// ═══════════════════════════════════════════════════════════════════════════════
// Medical University of Tuzla — Faculty of Medicine
// Complete 6-Year Curriculum (Bologna Process)
// ═══════════════════════════════════════════════════════════════════════════════

export const CURRICULUM = {

  // ─── YEAR 1 — Foundations ──────────────────────────────────────────────────
  1: {
    year: 1,
    title: "First Year",
    subtitle: "Medical Foundations",
    description: "The first year establishes the fundamental sciences underlying medicine. Students build a strong foundation in anatomy, biology, and basic sciences that will support all future clinical learning.",
    credits: 60,
    subjects: [
      {
        id: "anatomy-1",
        name: "Human Anatomy I",
        nameLatin: "Anatomia Humana I",
        semester: 1,
        credits: 8,
        hours: { lecture: 60, practice: 80, lab: 20 },
        professor: "",
        description: "Systematic study of the human body structure from gross to microscopic level. Covers the locomotor system, integumentary system, and topographic anatomy of the trunk.",
        topics: [
          "Basic anatomical terminology and body planes",
          "Skeletal system: bones, joints, and biomechanics",
          "Muscular system: origins, insertions, actions, innervation",
          "Integumentary system: skin, hair, nails, glands",
          "Back muscles and vertebral column",
          "Thoracic wall and thoracic cavity",
          "Abdominal wall and abdominal cavity",
          "Pelvic floor and perineum",
          "Introduction to medical imaging anatomy"
        ],
        learningOutcomes: [
          "Identify and name all major bones, muscles, and joints",
          "Describe spatial relationships between anatomical structures",
          "Apply anatomical knowledge to clinical examination",
          "Interpret basic medical imaging (X-ray, CT) of the musculoskeletal system"
        ],
        keyTextbooks: [
          "Gray's Anatomy (42nd Edition)",
          "Moore's Clinically Oriented Anatomy",
          "Sobotta Atlas of Human Anatomy",
          "Netter's Atlas of Human Anatomy"
        ],
        examFormat: "Written exam + practical (cadaver/模型 identification)",
        color: "#E74C3C"
      },
      {
        id: "histology",
        name: "Histology and Embryology",
        nameLatin: "Histologia et Embryologia",
        semester: 1,
        credits: 6,
        hours: { lecture: 40, practice: 40, lab: 40 },
        professor: "",
        description: "Microscopic anatomy of tissues and organs. Study of cell structure, four basic tissue types, organ architecture, and human embryological development from fertilization to birth.",
        topics: [
          "Cell structure and organelles",
          "Epithelial tissue: classification and functions",
          "Connective tissue: proper, specialized, supporting",
          "Muscle tissue: skeletal, cardiac, smooth",
          "Nervous tissue: neurons, glia, synapses",
          "Blood and hemopoiesis",
          "Cardiovascular system histology",
          "Respiratory system histology",
          "Digestive system histology",
          "Urinary system histology",
          "Reproductive system histology",
          "Endocrine glands histology",
          "Fertilization and implantation",
          "Embryonic period: germ layers, organogenesis",
          "Fetal period and fetal membranes"
        ],
        learningOutcomes: [
          "Identify tissue types under light and electron microscopy",
          "Relate tissue structure to function",
          "Describe major stages of human embryological development",
          "Recognize histological abnormalities in disease states"
        ],
        keyTextbooks: [
          "Ross & Pawlina — Histology: A Text and Atlas",
          "Junqueira's Basic Histology",
          "Langman's Medical Embryology"
        ],
        examFormat: "Written exam + microscopy practical",
        color: "#E67E22"
      },
      {
        id: "medical-chemistry",
        name: "Medical Chemistry",
        nameLatin: "Chemia Medica",
        semester: 1,
        credits: 6,
        hours: { lecture: 40, practice: 30, lab: 30 },
        professor: "",
        description: "Fundamental chemistry concepts applied to medicine. Inorganic and organic chemistry, chemical bonding, acid-base chemistry, and introduction to biological molecules.",
        topics: [
          "Atomic structure and periodic table",
          "Chemical bonding: ionic, covalent, hydrogen bonds",
          "Water chemistry and solutions",
          "Acids, bases, and buffer systems",
          "Chemical kinetics and thermodynamics",
          "Introduction to organic chemistry",
          "Hydrocarbons and functional groups",
          "Carbohydrates: structure and classification",
          "Lipids: structure and classification",
          "Amino acids and proteins",
          "Nucleic acids: DNA and RNA basics",
          "Enzymes: structure and kinetics",
          "Clinical chemistry: reference values"
        ],
        learningOutcomes: [
          "Apply chemical principles to biological systems",
          "Understand acid-base balance in human physiology",
          "Describe structure-function relationships of biomolecules",
          "Perform basic laboratory chemical analyses"
        ],
        keyTextbooks: [
          "Chang's Chemistry",
          "Lehninger Principles of Biochemistry (introductory chapters)",
          "Marks' Basic Medical Biochemistry"
        ],
        examFormat: "Written exam + lab reports",
        color: "#F1C40F"
      },
      {
        id: "medical-biology",
        name: "Medical Biology",
        nameLatin: "Biologia Medica",
        semester: 1,
        credits: 5,
        hours: { lecture: 30, practice: 30, lab: 20 },
        professor: "",
        description: "Fundamentals of cell biology, genetics, and evolution as applied to human health. Cell cycle, gene expression, and molecular basis of inheritance.",
        topics: [
          "Cell structure and function",
          "Cell membrane: transport and signaling",
          "Cell division: mitosis and meiosis",
          "Cell cycle regulation and cancer",
          "DNA structure, replication, and repair",
          "Gene expression: transcription and translation",
          "Mendelian genetics",
          "Multifactorial inheritance",
          "Chromosomal abnormalities",
          "Population genetics and Hardy-Weinberg principle",
          "Introduction to genomics and proteomics",
          "Evolution and human genetic diversity"
        ],
        learningOutcomes: [
          "Explain molecular mechanisms of heredity",
          "Analyze inheritance patterns in genetic diseases",
          "Understand the role of mutations in disease",
          "Apply genetic principles to genetic counseling"
        ],
        keyTextbooks: [
          "Molecular Biology of the Cell (Alberts)",
          "Thompson & Thompson Genetics in Medicine",
          "Lodish Molecular Cell Biology"
        ],
        examFormat: "Written exam",
        color: "#2ECC71"
      },
      {
        id: "medical-physics",
        name: "Medical Physics",
        nameLatin: "Physica Medica",
        semester: 1,
        credits: 4,
        hours: { lecture: 30, practice: 20, lab: 10 },
        professor: "",
        description: "Physics principles relevant to medicine: mechanics, fluid dynamics, thermodynamics, optics, and introduction to radiation physics and medical imaging.",
        topics: [
          "Mechanics: force, motion, equilibrium",
          "Biomechanics: lever systems in the body",
          "Fluid dynamics: blood flow, pressure",
          "Thermodynamics: heat transfer, body temperature regulation",
          "Waves and sound: ultrasound physics",
          "Optics: light, lenses, the eye",
          "Electricity and circuits: bioelectricity",
          "Electromagnetic radiation",
          "Introduction to radiation and dosimetry",
          "Physics of medical imaging (X-ray, CT, MRI basics)"
        ],
        learningOutcomes: [
          "Apply physics principles to physiological processes",
          "Understand the physics behind medical imaging modalities",
          "Calculate doses and exposures in radiology",
          "Explain biophysical mechanisms in clinical practice"
        ],
        keyTextbooks: [
          "Bushberg — The Essential Physics of Medical Imaging",
          "Hall & Giaccia — Radiobiology for the Radiologist"
        ],
        examFormat: "Written exam + lab exercises",
        color: "#3498DB"
      },
      {
        id: "medical-latin",
        name: "Medical Latin and Terminology",
        nameLatin: "Latina Medica et Terminologia",
        semester: 1,
        credits: 3,
        hours: { lecture: 30, practice: 20 },
        professor: "",
        description: "Latin language fundamentals for medical terminology. Grammar, vocabulary, and construction of medical terms used in clinical practice.",
        topics: [
          "Latin grammar basics: nouns, adjectives, verbs",
          "Medical nomenclature systems",
          "Anatomical terminology in Latin",
          "Pharmacological nomenclature",
          "Disease naming conventions",
          "Latin in prescriptions and medical records",
          "Medical abbreviations and eponyms",
          "Etymology of common medical terms"
        ],
        learningOutcomes: [
          "Construct and deconstruct medical terms from Latin roots",
          "Read and understand Latin medical texts",
          "Use correct Latin terminology in clinical settings",
          "Understand international nomenclature standards"
        ],
        keyTextbooks: [
          "Medically Speaking (Latin for Medical Terminology)",
          "Dorland's Illustrated Medical Dictionary"
        ],
        examFormat: "Written exam + oral examination",
        color: "#9B59B6"
      },
      {
        id: "intro-medicine",
        name: "Introduction to Medicine and Communication",
        nameLatin: "Introductio in Medicinam",
        semester: 2,
        credits: 4,
        hours: { lecture: 30, practice: 20 },
        professor: "",
        description: "Overview of the medical profession, history of medicine, medical ethics introduction, and development of professional communication skills.",
        topics: [
          "History of medicine: ancient to modern",
          "The medical profession and society",
          "Physician-patient relationship",
          "Communication skills: history taking basics",
          "Medical ethics: introduction and principles",
          "Bosnian healthcare system overview",
          "Medical documentation basics",
          "Evidence-based medicine: introduction",
          "Professional development and lifelong learning"
        ],
        learningOutcomes: [
          "Describe the evolution of medical practice",
          "Demonstrate basic patient communication skills",
          "Understand ethical principles in medicine",
          "Navigate the healthcare system in Bosnia and Herzegovina"
        ],
        keyTextbooks: [
          "Maciocia — The Foundations of Chinese Medicine (for holistic perspective)",
          "Medical Ethics (Beauchamp & Childress)"
        ],
        examFormat: "Written exam + communication skills assessment",
        color: "#1ABC9C"
      }
    ]
  },

  // ─── YEAR 2 — Basic Medical Sciences ──────────────────────────────────────
  2: {
    year: 2,
    title: "Second Year",
    subtitle: "Basic Medical Sciences",
    description: "The second year deepens understanding of how the human body functions at the molecular, cellular, and organ system level. Physiology and biochemistry form the bridge between basic sciences and clinical medicine.",
    credits: 60,
    subjects: [
      {
        id: "anatomy-2",
        name: "Human Anatomy II",
        nameLatin: "Anatomia Humana II",
        semester: 1,
        credits: 7,
        hours: { lecture: 50, practice: 70, lab: 20 },
        professor: "",
        description: "Continuation of systematic anatomy covering the head and neck, neuroanatomy, and visceral organs. Advanced topographic and clinical anatomy.",
        topics: [
          "Head and neck: superficial and deep structures",
          "Cranial nerves: anatomy, function, and clinical testing",
          "Brain and spinal cord: gross anatomy",
          "Meninges, ventricles, and cerebrospinal fluid",
          "Blood supply of the brain",
          "Eye and ear anatomy",
          "Oral cavity and pharynx",
          "Neck triangles and contents",
          "Autonomic nervous system",
          "Thoracic viscera: heart and lungs in detail",
          "Abdominal viscera: GI tract, liver, pancreas, spleen",
          "Kidneys and urinary tract",
          "Male and female reproductive organs",
          "Clinical correlations and surgical anatomy"
        ],
        learningOutcomes: [
          "Identify all structures of the head, neck, and neurocranium",
          "Describe the course and branches of all cranial nerves",
          "Relate neuroanatomy to neurological examination",
          "Apply anatomical knowledge to surgical planning"
        ],
        keyTextbooks: [
          "Gray's Anatomy (42nd Edition)",
          "Snell's Clinical Neuroanatomy",
          "Rhoton's Cranial Anatomy and Surgical Approaches"
        ],
        examFormat: "Written exam + cadaver practical + neuroanatomy practical",
        color: "#E74C3C"
      },
      {
        id: "physiology",
        name: "Human Physiology",
        nameLatin: "Physiologia Humana",
        semester: 1,
        credits: 8,
        hours: { lecture: 60, practice: 40, lab: 30 },
        professor: "",
        description: "Functions of the human body at organ system level. Membrane potentials, electrophysiology, and regulation of each organ system.",
        topics: [
          "Cell physiology: membrane potential, ion channels",
          "Nerve and muscle physiology",
          "Synaptic transmission",
          "Cardiovascular physiology: cardiac cycle, hemodynamics",
          "Blood pressure regulation",
          "Respiratory physiology: ventilation, gas exchange",
          "Renal physiology: glomerular filtration, tubular function",
          "Acid-base balance",
          "Gastrointestinal physiology: secretion, motility, absorption",
          "Endocrine physiology: hormonal regulation",
          "Reproductive physiology",
          "Nervous system physiology: sensory, motor, autonomic",
          "Thermoregulation",
          "Exercise physiology"
        ],
        learningOutcomes: [
          "Explain mechanisms of organ system function",
          "Interpret physiological measurements (ECG, spirometry)",
          "Predict effects of disease on organ function",
          "Apply physiological principles to pharmacotherapy"
        ],
        keyTextbooks: [
          "Guyton and Hall — Textbook of Medical Physiology",
          "Ganong's Review of Medical Physiology",
          "Boron & Boulpaep — Medical Physiology"
        ],
        examFormat: "Written exam (2 parts) + lab practicals",
        color: "#3498DB"
      },
      {
        id: "biochemistry",
        name: "Medical Biochemistry",
        nameLatin: "Biochemia Medica",
        semester: 1,
        credits: 7,
        hours: { lecture: 50, practice: 40, lab: 30 },
        professor: "",
        description: "Molecular basis of life processes. Metabolism of carbohydrates, lipids, proteins, and nucleic acids. Enzymes, bioenergetics, and molecular pathology.",
        topics: [
          "Water, proteins, and enzymes",
          "Enzyme kinetics and regulation",
          "Bioenergetics: ATP, thermodynamics",
          "Glycolysis and gluconeogenesis",
          "Citric acid cycle and oxidative phosphorylation",
          "Pentose phosphate pathway",
          "Glycogen metabolism",
          "Lipid metabolism: fatty acid oxidation, synthesis",
          "Ketone body metabolism",
          "Cholesterol and lipoproteins",
          "Amino acid catabolism and urea cycle",
          "Nucleotide metabolism",
          "Integration of metabolism",
          "Molecular diagnostics basics",
          "Clinical biochemistry: liver and kidney function tests"
        ],
        learningOutcomes: [
          "Describe all major metabolic pathways",
          "Explain regulation of metabolism at molecular level",
          "Interpret clinical biochemistry laboratory results",
          "Understand molecular basis of metabolic diseases"
        ],
        keyTextbooks: [
          "Lehninger Principles of Biochemistry",
          "Stryer Biochemistry",
          "Marks' Basic Medical Biochemistry"
        ],
        examFormat: "Written exam (2 parts) + lab practicals",
        color: "#E67E22"
      },
      {
        id: "microbiology",
        name: "Microbiology and Parasitology",
        nameLatin: "Microbiologia et Parasitologia",
        semester: 2,
        credits: 6,
        hours: { lecture: 40, practice: 30, lab: 30 },
        professor: "",
        description: "Medical microbiology: bacteria, viruses, fungi, and parasites that cause human disease. Immune responses, diagnostic methods, and antimicrobial therapy.",
        topics: [
          "Bacterial structure and classification",
          "Bacterial genetics and resistance mechanisms",
          "Bacterial pathogenesis and virulence factors",
          "Gram-positive cocci and their diseases",
          "Gram-negative bacteria and their diseases",
          "Anaerobic bacteria",
          "Mycobacteria and Nocardia",
          "Chlamydiae, Rickettsiae, Mycoplasma",
          "Viral structure and replication",
          "DNA viruses: herpes, hepatitis B, HPV",
          "RNA viruses: influenza, HIV, SARS-CoV-2",
          "Medical mycology: superficial and systemic fungi",
          "Medical parasitology: protozoa and helminths",
          "Immunology: innate and adaptive immunity",
          "Vaccination principles",
          "Antibiotic therapy and stewardship",
          "Diagnostic microbiology: culture, PCR, serology"
        ],
        learningOutcomes: [
          "Identify pathogens causing specific clinical syndromes",
          "Interpret microbiological laboratory results",
          "Select appropriate antimicrobial therapy",
          "Apply infection control measures"
        ],
        keyTextbooks: [
          "Murray's Medical Microbiology",
          "Jawetz Medical Microbiology",
          "Robbins Basic Pathology (microbiology sections)"
        ],
        examFormat: "Written exam + lab practical (microscopy)",
        color: "#2ECC71"
      },
      {
        id: "immunology",
        name: "Immunology",
        nameLatin: "Immunologia",
        semester: 2,
        credits: 5,
        hours: { lecture: 35, practice: 25, lab: 20 },
        professor: "",
        description: "The immune system in health and disease. Innate and adaptive immunity, hypersensitivity reactions, autoimmune diseases, and transplantation immunology.",
        topics: [
          "Innate immunity: barriers, cells, complement",
          "Antigens and antibodies",
          "B cell biology and antibody production",
          "T cell biology and cell-mediated immunity",
          "Major histocompatibility complex (MHC)",
          "Cytokines and immune regulation",
          "Hypersensitivity reactions (Types I-IV)",
          "Autoimmune diseases: mechanisms",
          "Immunodeficiency: primary and secondary",
          "Transplantation immunology",
          "Tumor immunology",
          "Immune responses to infection",
          "Clinical immunology: allergy testing, autoimmune diagnostics",
          "Immunotherapy: monoclonal antibodies, CAR-T"
        ],
        learningOutcomes: [
          "Explain mechanisms of immune responses",
          "Classify and diagnose hypersensitivity reactions",
          "Understand pathogenesis of autoimmune diseases",
          "Apply immunological principles to clinical practice"
        ],
        keyTextbooks: [
          "Janeway's Immunobiology",
          "Abbas Cellular and Molecular Immunology",
          "Roitt's Essential Immunology"
        ],
        examFormat: "Written exam",
        color: "#9B59B6"
      },
      {
        id: "medical-psychology",
        name: "Medical Psychology",
        nameLatin: "Psychologia Medica",
        semester: 2,
        credits: 4,
        hours: { lecture: 30, practice: 20 },
        professor: "",
        description: "Psychological principles relevant to medical practice. Personality, motivation, stress, psychosomatic disorders, and psychological aspects of illness.",
        topics: [
          "Introduction to psychology for medical students",
          "Perception, attention, memory, and learning",
          "Emotion and motivation",
          "Personality theories",
          "Stress, coping, and adaptation",
          "Psychosomatic medicine",
          "Psychological aspects of chronic illness",
          "Pain perception and management",
          "Psychological assessment methods",
          "Doctor-patient psychological interaction",
          "Behavioral medicine",
          "Health behavior change"
        ],
        learningOutcomes: [
          "Recognize psychological factors in disease",
          "Apply psychological principles to patient care",
          "Understand stress and coping mechanisms",
          "Communicate effectively with patients about psychological issues"
        ],
        keyTextbooks: [
          "Introduction to Medical Psychology (Straub)",
          "Psychology and Medicine (Sobel)",
          "Mind-Body Medicine (Changstrom)"
        ],
        examFormat: "Written exam + case analysis",
        color: "#E91E63"
      },
      {
        id: "medical-sociology",
        name: "Medical Sociology",
        nameLatin: "Sociologia Medica",
        semester: 2,
        credits: 3,
        hours: { lecture: 25, practice: 15 },
        professor: "",
        description: "Social determinants of health, healthcare systems, medicalization of society, and the sociological perspective on health and illness.",
        topics: [
          "Sociology of health and illness",
          "Social determinants of health",
          "Socioeconomic status and health outcomes",
          "Health inequalities in Bosnia and Herzegovina",
          "The sick role and patient identity",
          "Medicalization and social control",
          "Healthcare systems: comparative analysis",
          "Bosnian healthcare system structure",
          "Health policy and public health",
          "Cultural aspects of health and illness",
          "Social epidemiology basics"
        ],
        learningOutcomes: [
          "Analyze social determinants of health",
          "Compare healthcare systems internationally",
          "Understand social context of disease in BiH",
          "Apply sociological perspectives to clinical practice"
        ],
        keyTextbooks: [
          "Medical Sociology (Cockerham)",
          "The Social Medicine Reader",
          "Health and Social Justice (Benatar)"
        ],
        examFormat: "Written exam + essay",
        color: "#795548"
      },
      {
        id: "genetics",
        name: "Medical Genetics",
        nameLatin: "Genetica Medica",
        semester: 2,
        credits: 5,
        hours: { lecture: 35, practice: 25, lab: 15 },
        professor: "",
        description: "Human genetics applied to medicine. Genetic diseases, cytogenetics, molecular genetics, genetic counseling, and pharmacogenomics.",
        topics: [
          "Chromosomes and cytogenetics",
          "Molecular genetics techniques (PCR, sequencing)",
          "Mendelian disorders: autosomal dominant/recessive",
          "X-linked disorders",
          "Multifactorial diseases",
          "Chromosomal disorders: trisomies, deletions",
          "Genetic counseling and risk assessment",
          "Prenatal diagnosis and screening",
          "Cancer genetics",
          "Pharmacogenomics",
          "Gene therapy: principles and applications",
          "Epigenetics and disease",
          "Genetic databases and bioinformatics"
        ],
        learningOutcomes: [
          "Analyze pedigrees and calculate genetic risks",
          "Interpret cytogenetic and molecular test results",
          "Counsel families with genetic disorders",
          "Apply pharmacogenomic principles to prescribing"
        ],
        keyTextbooks: [
          "Thompson & Thompson Genetics in Medicine",
          "Emery's Elements of Medical Genetics",
          "Klug & Cummings — Concepts of Genetics"
        ],
        examFormat: "Written exam + case analysis",
        color: "#00BCD4"
      }
    ]
  },

  // ─── YEAR 3 — Pathological Sciences ───────────────────────────────────────
  3: {
    year: 3,
    title: "Third Year",
    subtitle: "Pathological Sciences & Propedeutics",
    description: "The pivotal year bridging basic sciences and clinical medicine. Students learn how diseases develop (pathology), how the body responds (pathophysiology), and how drugs work (pharmacology). Clinical propedeutics introduces bedside examination skills.",
    credits: 60,
    subjects: [
      {
        id: "pathology",
        name: "General Pathology",
        nameLatin: "Pathologia Generalis",
        semester: 1,
        credits: 8,
        hours: { lecture: 60, practice: 60, lab: 20 },
        professor: "",
        description: "Fundamental mechanisms of disease. Cell injury, inflammation, tissue repair, neoplasia, and disorders of growth. The language of pathology.",
        topics: [
          "Cellular adaptation to injury",
          "Cell injury and cell death (necrosis, apoptosis)",
          "Inflammation: acute and chronic",
          "Immune-mediated tissue injury",
          "Tissue repair and wound healing",
          "Hemodynamic disorders: edema, thrombosis, embolism",
          "Pathology of neoplasia: benign vs malignant",
          "Carcinogenesis and tumor biology",
          "Grading and staging of tumors",
          "Genetic and developmental disorders",
          "Infectious disease pathology",
          "Disorders of metabolism",
          "Laboratory diagnostics in pathology",
          "Gross and microscopic pathology"
        ],
        learningOutcomes: [
          "Identify pathological changes in tissues (gross and microscopic)",
          "Explain mechanisms of disease development",
          "Correlate pathological findings with clinical presentation",
          "Perform basic pathological tissue analysis"
        ],
        keyTextbooks: [
          "Robbins & Cotran — Pathologic Basis of Disease",
          "Robbins Basic Pathology",
          "Kumar — Basic Pathology"
        ],
        examFormat: "Written exam + histopathology practical",
        color: "#C0392B"
      },
      {
        id: "pathophysiology",
        name: "Pathophysiology",
        nameLatin: "Pathophysiologia",
        semester: 1,
        credits: 7,
        hours: { lecture: 50, practice: 40, lab: 20 },
        professor: "",
        description: "Functional changes in disease. How pathology disrupts normal physiology, organ system pathophysiology, and mechanisms of clinical signs and symptoms.",
        topics: [
          "Fever and thermoregulation disorders",
          "Fluid and electrolyte imbalance",
          "Acid-base disorders",
          "Shock: types, pathophysiology, stages",
          "Heart failure: systolic and diastolic",
          "Hypertension pathophysiology",
          "Arrhythmias: mechanisms",
          "Respiratory failure",
          "Acute respiratory distress syndrome",
          "Acute and chronic kidney failure",
          "Liver failure and jaundice",
          "GI bleeding and acute abdomen pathophysiology",
          "Anemia pathophysiology",
          "Diabetes mellitus: types and mechanisms",
          "Thyroid disorders",
          "Autoimmune disease mechanisms",
          "Sepsis pathophysiology",
          "Cancer pathophysiology"
        ],
        learningOutcomes: [
          "Explain functional consequences of pathological processes",
          "Predict clinical manifestations from pathophysiology",
          "Correlate laboratory findings with disease states",
          "Apply pathophysiological reasoning to clinical cases"
        ],
        keyTextbooks: [
          "Ganong's Review of Medical Physiology (pathophysiology chapters)",
          "Costanzo — Pathophysiology",
          "Porth — Pathophysiology: Concepts of Altered Health States"
        ],
        examFormat: "Written exam (2 parts)",
        color: "#D35400"
      },
      {
        id: "pharmacology",
        name: "Pharmacology",
        nameLatin: "Pharmacologia",
        semester: 1,
        credits: 7,
        hours: { lecture: 50, practice: 40, lab: 20 },
        professor: "",
        description: "Principles of drug action and rational drug therapy. Pharmacokinetics, pharmacodynamics, and major drug classes used in clinical medicine.",
        topics: [
          "General principles: drug nomenclature, routes of administration",
          "Pharmacokinetics: absorption, distribution, metabolism, excretion",
          "Pharmacodynamics: dose-response, receptors, signal transduction",
          "Adverse drug reactions and drug interactions",
          "Autonomic pharmacology: cholinergic and adrenergic drugs",
          "Cardiovascular pharmacology: antiarrhythmics, antihypertensives",
          "Diuretics",
          "Drugs for heart failure",
          "Antithrombotic therapy",
          "CNS pharmacology: analgesics, sedatives, antipsychotics",
          "Antidepressants and anxiolytics",
          "Antiepileptic drugs",
          "Antimicrobial agents: antibacterials, antivirals, antifungals",
          "Anticancer drugs: chemotherapy principles",
          "Endocrine pharmacology: insulin, thyroid, corticosteroids",
          "NSAIDs and anti-inflammatory drugs",
          "Drug therapy in special populations"
        ],
        learningOutcomes: [
          "Apply pharmacokinetic principles to dosing",
          "Select appropriate drug therapy for common conditions",
          "Identify and manage adverse drug reactions",
          "Calculate drug doses and infusions"
        ],
        keyTextbooks: [
          "Goodman & Gilman's — The Pharmacological Basis of Therapeutics",
          "Katzung — Basic & Clinical Pharmacology",
          "Rang & Dale's Pharmacology"
        ],
        examFormat: "Written exam (2 parts) + prescription writing",
        color: "#27AE60"
      },
      {
        id: "propedeutics-internal",
        name: "Propedeutics of Internal Medicine",
        nameLatin: "Propedeutica Medicinae Internae",
        semester: 2,
        credits: 6,
        hours: { lecture: 40, practice: 60 },
        professor: "",
        description: "Introduction to clinical medicine. Patient history taking, physical examination techniques, clinical reasoning, and interpretation of basic investigations.",
        topics: [
          "The medical interview: structure and technique",
          "Patient history taking: complete and focused",
          "General physical examination",
          "Examination of the cardiovascular system",
          "Examination of the respiratory system",
          "Examination of the abdomen",
          "Examination of the nervous system",
          "Examination of the musculoskeletal system",
          "Examination of the skin",
          "Examination of the eyes, ears, nose, throat",
          "Vital signs and their clinical significance",
          "Interpretation of ECG",
          "Interpretation of chest X-ray",
          "Common laboratory tests and their interpretation",
          "Clinical reasoning and differential diagnosis",
          "Medical documentation: admission notes, discharge summaries"
        ],
        learningOutcomes: [
          "Perform a comprehensive patient interview",
          "Conduct systematic physical examination",
          "Interpret basic ECG and chest X-ray",
          "Formulate differential diagnoses"
        ],
        keyTextbooks: [
          "Bates' Guide to Physical Examination",
          "MacLeod's Clinical Examination",
          "DeGowin's Diagnostic Examination"
        ],
        examFormat: "Written exam + OSCE (Objective Structured Clinical Exam)",
        color: "#2980B9"
      },
      {
        id: "surgical-propedeutics",
        name: "Propedeutics of Surgery",
        nameLatin: "Propedeutica Chirurgiae",
        semester: 2,
        credits: 6,
        hours: { lecture: 40, practice: 50 },
        professor: "",
        description: "Introduction to surgical sciences. Surgical pathology, wound management, asepsis, anesthesia basics, and surgical examination skills.",
        topics: [
          "Principles of surgery: wound healing",
          "Surgical infections and antibiotics",
          "Fluid and electrolyte management in surgical patients",
          "Surgical nutrition",
          "Anesthesia: general and regional",
          "Pain management in surgery",
          "Preoperative assessment and risk evaluation",
          "Postoperative care and complications",
          "Wound classification and management",
          "Hemorrhage, shock, and resuscitation",
          "Sutures, staples, and wound closure",
          "Surgical instruments and basic techniques",
          "Emergency surgery: acute abdomen",
          "Introduction to operative surgery"
        ],
        learningOutcomes: [
          "Assess surgical patients preoperatively",
          "Manage postoperative patients",
          "Recognize and manage surgical complications",
          "Apply basic surgical skills in simulation"
        ],
        keyTextbooks: [
          "Bailey & Love's Short Practice of Surgery",
          "Schwartz's Principles of Surgery",
          "Oxford Handbook of Clinical Surgery"
        ],
        examFormat: "Written exam + practical skills assessment",
        color: "#E67E22"
      },
      {
        id: "medical-ethics",
        name: "Medical Ethics and Law",
        nameLatin: "Ethica et Ius Medicum",
        semester: 2,
        credits: 4,
        hours: { lecture: 30, practice: 20 },
        professor: "",
        description: "Ethical principles in medical practice, bioethics, medical law, patient rights, and professional conduct.",
        topics: [
          "Principles of medical ethics: autonomy, beneficence, non-maleficence, justice",
          "Informed consent",
          "Confidentiality and patient privacy",
          "End-of-life decisions and euthanasia",
          "Organ transplantation ethics",
          "Reproductive ethics",
          "Research ethics and clinical trials",
          "Medical malpractice and liability",
          "Patient rights legislation in BiH",
          "Medical professional organizations",
          "Ethics committees and consultation",
          "Conflict of interest in medicine",
          "Ethical dilemmas in clinical practice"
        ],
        learningOutcomes: [
          "Apply ethical principles to clinical dilemmas",
          "Understand legal framework of medical practice in BiH",
          "Obtain valid informed consent",
          "Navigate ethical consultation processes"
        ],
        keyTextbooks: [
          "Beauchamp & Childress — Principles of Biomedical Ethics",
          "Medical Ethics (Macer)",
          "Ethics in Medicine (Pellegrino)"
        ],
        examFormat: "Written exam + ethics case analysis",
        color: "#8E44AD"
      },
      {
        id: "medical-statistics",
        name: "Biostatistics and Epidemiology",
        nameLatin: "Biostatistica et Epidemiologia",
        semester: 2,
        credits: 4,
        hours: { lecture: 30, practice: 20, lab: 10 },
        professor: "",
        description: "Statistical methods in medicine, study design, epidemiological measures, and evidence-based medicine principles.",
        topics: [
          "Descriptive statistics: measures of central tendency and dispersion",
          "Probability distributions",
          "Hypothesis testing: t-test, chi-square, ANOVA",
          "Correlation and regression",
          "Study design: cohort, case-control, cross-sectional",
          "Clinical trials: randomized controlled trials",
          "Epidemiological measures: incidence, prevalence, risk ratios",
          "Screening tests: sensitivity, specificity, predictive values",
          "Confounding and bias",
          "Meta-analysis and systematic reviews",
          "Evidence-based medicine: levels of evidence",
          "Statistical software introduction"
        ],
        learningOutcomes: [
          "Calculate and interpret epidemiological measures",
          "Evaluate medical literature critically",
          "Design basic clinical studies",
          "Apply evidence-based medicine to clinical practice"
        ],
        keyTextbooks: [
          "Rosner — Fundamentals of Biostatistics",
          " Gordis — Epidemiology",
          "Evidence-Based Medicine (Sackett)"
        ],
        examFormat: "Written exam + statistical software exercise",
        color: "#16A085"
      }
    ]
  },

  // ─── YEAR 4 — Clinical Sciences I ────────────────────────────────────────
  4: {
    year: 4,
    title: "Fourth Year",
    subtitle: "Clinical Sciences I",
    description: "The fourth year marks the beginning of clinical rotations. Students encounter real patients and learn to apply basic science knowledge to diagnose and treat common medical conditions.",
    credits: 60,
    subjects: [
      {
        id: "internal-medicine",
        name: "Internal Medicine",
        nameLatin: "Medicina Interna",
        semester: 1,
        credits: 10,
        hours: { lecture: 60, practice: 120 },
        professor: "",
        description: "Diagnosis and non-surgical treatment of adult diseases. Cardiovascular, respiratory, gastrointestinal, endocrine, renal, and hematological diseases.",
        topics: [
          "History and physical examination in internal medicine",
          "Cardiovascular diseases: ischemic heart disease, heart failure",
          "Hypertension: diagnosis and management",
          "Valvular heart disease",
          "Cardiac arrhythmias: diagnosis and treatment",
          "Atherosclerosis and peripheral vascular disease",
          "Respiratory diseases: pneumonia, COPD, asthma",
          "Pulmonary embolism and deep vein thrombosis",
          "Gastrointestinal diseases: GERD, peptic ulcer, IBD",
          "Liver diseases: hepatitis, cirrhosis",
          "Pancreatic diseases: acute and chronic pancreatitis",
          "Acute and chronic kidney disease",
          "Glomerulonephritis",
          "Electrolyte disorders",
          "Diabetes mellitus: management",
          "Thyroid disorders: hypo- and hyperthyroidism",
          "Anemia: classification and treatment",
          "Leukemias and lymphomas: overview",
          "Autoimmune and rheumatic diseases",
          "Infectious diseases in internal medicine",
          "Geriatric medicine basics",
          "Intensive care medicine introduction"
        ],
        learningOutcomes: [
          "Diagnose and manage common internal medicine conditions",
          "Interpret investigations: ECG, imaging, laboratory",
          "Develop treatment plans based on current guidelines",
          "Manage medical emergencies"
        ],
        keyTextbooks: [
          "Harrison's Principles of Internal Medicine",
          "Davidson's Principles and Practice of Medicine",
          "Oxford Handbook of Clinical Medicine"
        ],
        examFormat: "Written exam + clinical examination + case presentation",
        color: "#2980B9"
      },
      {
        id: "surgery",
        name: "Surgery",
        nameLatin: "Chirurgia",
        semester: 1,
        credits: 8,
        hours: { lecture: 50, practice: 100 },
        professor: "",
        description: "Surgical diseases and operative management. General surgery, trauma, and surgical subspecialties.",
        topics: [
          "Surgical assessment and decision-making",
          "Trauma: initial assessment, ATLS principles",
          "Abdominal emergencies: obstruction, perforation, bleeding",
          "Hernias: inguinal, femoral, incisional",
          "Gallbladder and biliary tract disease",
          "Acute appendicitis",
          "Diverticular disease",
          "Colorectal cancer: surgical management",
          "Thyroid and parathyroid surgery",
          "Breast diseases and surgery",
          "Vascular surgery: aortic aneurysm, peripheral disease",
          "Urological emergencies",
          "Pediatric surgery basics",
          "Transplantation: kidney, liver",
          "Laparoscopic and minimally invasive surgery",
          "Surgical oncology principles",
          "Perioperative management"
        ],
        learningOutcomes: [
          "Assess surgical patients and determine operative indications",
          "Manage common surgical emergencies",
          "Perform basic surgical skills in simulation/operating room",
          "Provide pre- and post-operative care"
        ],
        keyTextbooks: [
          "Bailey & Love's Short Practice of Surgery",
          "Sabiston Textbook of Surgery",
          "Schwartz's Principles of Surgery"
        ],
        examFormat: "Written exam + surgical skills assessment + case discussion",
        color: "#E67E22"
      },
      {
        id: "radiology",
        name: "Radiology and Diagnostic Imaging",
        nameLatin: "Radiologia et Imaginatio Diagnostica",
        semester: 1,
        credits: 5,
        hours: { lecture: 30, practice: 40, lab: 10 },
        professor: "",
        description: "Principles and interpretation of medical imaging: X-ray, CT, MRI, ultrasound, and nuclear medicine.",
        topics: [
          "Radiation safety and protection",
          "Chest X-ray interpretation: systematic approach",
          "Abdominal X-ray interpretation",
          "Musculoskeletal X-ray interpretation",
          "CT scanning: principles and indications",
          "CT interpretation: chest, abdomen, head",
          "MRI: principles, sequences, and interpretation",
          "Ultrasound: physics and clinical applications",
          "Abdominal ultrasound",
          "Doppler ultrasound",
          "Nuclear medicine: scintigraphy, PET",
          "Interventional radiology: basics",
          "Contrast agents: types and reactions",
          "Image-guided procedures"
        ],
        learningOutcomes: [
          "Systematically interpret chest and abdominal X-rays",
          "Identify findings on CT and MRI",
          "Order appropriate imaging studies",
          "Understand radiation safety principles"
        ],
        keyTextbooks: [
          "Fundamentals of Diagnostic Radiology (Brant)",
          "Grainger & Allison's Diagnostic Radiology",
          "Defined: Learning Radiology (Herring)"
        ],
        examFormat: "Written exam + imaging interpretation exam",
        color: "#8E44AD"
      },
      {
        id: "emergency-medicine",
        name: "Emergency Medicine",
        nameLatin: "Medicina Urgentiae",
        semester: 2,
        credits: 5,
        hours: { lecture: 30, practice: 50 },
        professor: "",
        description: "Recognition and management of acute life-threatening conditions. Emergency department procedures and triage.",
        topics: [
          "Triage and patient prioritization",
          "Cardiopulmonary resuscitation (BLS, ACLS)",
          "Acute coronary syndromes management",
          "Stroke: recognition and acute management",
          "Anaphylaxis management",
          "Acute respiratory failure and intubation",
          "Poisoning and drug overdose",
          "Acute abdomen",
          "Trauma: primary and secondary survey",
          "Pediatric emergencies",
          "Obstetric emergencies",
          "Burns: assessment and management",
          "Drowning and near-drowning",
          "Environmental emergencies (hypothermia, heat stroke)",
          "Emergency department procedures: lumbar puncture, chest drain"
        ],
        learningOutcomes: [
          "Recognize and manage life-threatening emergencies",
          "Perform BLS and ACLS protocols",
          "Manage acute trauma patients",
          "Perform emergency procedures"
        ],
        keyTextbooks: [
          "Tintinalli's Emergency Medicine",
          "Rosen's Emergency Medicine",
          "ATLS Manual"
        ],
        examFormat: "Written exam + practical skills + simulation scenarios",
        color: "#C0392B"
      },
      {
        id: "infectious-diseases",
        name: "Infectious Diseases",
        nameLatin: "Morbi Infectiosi",
        semester: 2,
        credits: 5,
        hours: { lecture: 35, practice: 30 },
        professor: "",
        description: "Clinical aspects of infectious diseases. Diagnosis, treatment, and prevention of bacterial, viral, fungal, and parasitic infections.",
        topics: [
          "Approach to the febrile patient",
          "Respiratory tract infections: community-acquired pneumonia, TB",
          "Urinary tract infections",
          "Intra-abdominal infections",
          "Skin and soft tissue infections",
          "Bone and joint infections",
          "Meningitis and encephalitis",
          "Endocarditis",
          "HIV/AIDS: clinical management",
          "Hepatitis B and C: diagnosis and treatment",
          "Sexually transmitted infections",
          "Tuberculosis: diagnosis and treatment",
          "Sepsis and septic shock management",
          "Travel and tropical medicine",
          "Hospital-acquired infections",
          "Antibiotic stewardship",
          "Vaccination schedules and immunoprophylaxis"
        ],
        learningOutcomes: [
          "Diagnose and treat common infections",
          "Apply antibiotic stewardship principles",
          "Manage immunocompromised patients with infections",
          "Implement infection control measures"
        ],
        keyTextbooks: [
          "Mandell, Douglas, and Bennett's — Principles and Practice of Infectious Diseases",
          "Harrison's (infectious disease chapters)",
          "Oxford Handbook of Infectious Diseases"
        ],
        examFormat: "Written exam + case-based assessment",
        color: "#27AE60"
      },
      {
        id: "dermatology",
        name: "Dermatology and Venereology",
        nameLatin: "Dermatologia et Venereologia",
        semester: 2,
        credits: 4,
        hours: { lecture: 25, practice: 25 },
        professor: "",
        description: "Diseases of the skin, hair, nails, and sexually transmitted infections. Dermatological examination and common dermatoses.",
        topics: [
          "Skin anatomy and physiology",
          "Dermatological examination and morphology",
          "Eczema and dermatitis",
          "Psoriasis",
          "Acne vulgaris",
          "Fungal infections of the skin",
          "Bacterial skin infections",
          "Viral skin infections (herpes, warts)",
          "Urticaria and drug eruptions",
          "Blistering diseases: pemphigus, bullous pemphigoid",
          "Skin tumors: benign and malignant",
          "Melanoma: diagnosis and staging",
          "Sexually transmitted infections",
          "Hair and nail disorders",
          "Pediatric dermatology basics",
          "Dermoscopy introduction"
        ],
        learningOutcomes: [
          "Describe and classify common dermatological conditions",
          "Perform skin lesion examination and dermoscopy",
          "Distinguish between benign and malignant skin lesions",
          "Manage common dermatological emergencies"
        ],
        keyTextbooks: [
          "Fitzpatrick's Dermatology",
          "Rook's Textbook of Dermatology",
          "Dermatology (Bolognia)"
        ],
        examFormat: "Written exam + clinical image assessment",
        color: "#E74C3C"
      },
      {
        id: "psychiatry",
        name: "Psychiatry",
        nameLatin: "Psychiatria",
        semester: 2,
        credits: 5,
        hours: { lecture: 30, practice: 30 },
        professor: "",
        description: "Diagnosis and treatment of mental disorders. Psychiatric assessment, classification systems, and psychopharmacology.",
        topics: [
          "Psychiatric interview and mental status examination",
          "Classification of mental disorders (ICD-11, DSM-5)",
          "Depressive disorders",
          "Bipolar disorder",
          "Schizophrenia and psychotic disorders",
          "Anxiety disorders: GAD, panic, phobias",
          "Obsessive-compulsive disorder",
          "Post-traumatic stress disorder",
          "Personality disorders",
          "Substance use disorders",
          "Eating disorders: anorexia, bulimia",
          "Dementia and cognitive disorders",
          "Delirium",
          "Child and adolescent psychiatry",
          "Psychopharmacology: antidepressants, antipsychotics, mood stabilizers",
          "Psychotherapy: CBT, psychodynamic, supportive",
          "Suicide prevention and risk assessment",
          "Forensic psychiatry"
        ],
        learningOutcomes: [
          "Perform comprehensive psychiatric assessment",
          "Diagnose common mental disorders",
          "Prescribe psychiatric medications appropriately",
          "Assess suicide risk and manage psychiatric emergencies"
        ],
        keyTextbooks: [
          "Kaplan & Sadock's Synopsis of Psychiatry",
          "Kaufman's Clinical Neurology for Psychiatrists",
          "Oxford Handbook of Psychiatry"
        ],
        examFormat: "Written exam + clinical case analysis",
        color: "#9B59B6"
      }
    ]
  },

  // ─── YEAR 5 — Clinical Sciences II ───────────────────────────────────────
  5: {
    year: 5,
    title: "Fifth Year",
    subtitle: "Clinical Sciences II",
    description: "Specialized clinical rotations covering surgery subspecialties, women's and children's health, neurology, and organ-specific medicine. Students develop advanced clinical reasoning skills.",
    credits: 60,
    subjects: [
      {
        id: "internal-medicine-2",
        name: "Internal Medicine — Advanced",
        nameLatin: "Medicina Interna — Advanced",
        semester: 1,
        credits: 8,
        hours: { lecture: 40, practice: 120 },
        professor: "",
        description: "Advanced topics in internal medicine: subspecialty areas, complex cases, and intensive care.",
        topics: [
          "Advanced cardiology: heart failure management, devices",
          "Interventional cardiology: PCI, structural heart disease",
          "Advanced pulmonology: ILD, pulmonary hypertension",
          "Hepatology: liver failure, portal hypertension",
          "Nephrology: dialysis, transplantation",
          "Endocrinology: adrenal, pituitary, parathyroid disorders",
          "Gastroenterology: endoscopic procedures, IBD management",
          "Hematology: coagulation disorders, bone marrow failure",
          "Rheumatology: RA, SLE, vasculitis",
          "Medical oncology: chemotherapy, immunotherapy, palliative care",
          "Geriatric syndromes",
          "Nutritional support in medicine",
          "Critical care medicine",
          "Palliative medicine and end-of-life care"
        ],
        learningOutcomes: [
          "Manage complex medical cases",
          "Recognize and manage critical illness",
          "Apply subspecialty knowledge to patient care",
          "Provide palliative and end-of-life care"
        ],
        keyTextbooks: [
          "Harrison's Principles of Internal Medicine",
          "Oxford Textbook of Medicine",
          "MKSAP (Internal Medicine)"
        ],
        examFormat: "Written exam + clinical case presentations",
        color: "#2980B9"
      },
      {
        id: "surgery-2",
        name: "Surgery — Subspecialties",
        nameLatin: "Chirurgia — Subspecialitates",
        semester: 1,
        credits: 8,
        hours: { lecture: 40, practice: 120 },
        professor: "",
        description: "Surgical subspecialties: orthopedics, neurosurgery, cardiothoracic surgery, and urology.",
        topics: [
          "Orthopedic surgery: fractures, joint replacement",
          "Spine surgery: disc herniation, spinal stenosis",
          "Neurosurgery: brain tumors, intracranial hemorrhage",
          "Cardiothoracic surgery: CABG, valve replacement, lung surgery",
          "Vascular surgery: endovascular techniques",
          "Urological surgery: kidney stones, prostate disease",
          "ENT surgery: tonsillectomy, sinus surgery",
          "Plastic and reconstructive surgery",
          "Burn surgery and management",
          "Pediatric surgery: congenital anomalies",
          "Transplantation surgery",
          "Oncological surgery",
          "Robotic surgery introduction",
          "Surgical quality improvement"
        ],
        learningOutcomes: [
          "Indications for surgical subspecialty referral",
          "Pre- and post-operative management of complex surgical patients",
          "Assess trauma patients with polytrauma",
          "Understand surgical innovation and technology"
        ],
        keyTextbooks: [
          "Schwartz's Principles of Surgery",
          "Orthopaedics (Bohler)",
          "Neurological Surgery (Youmans)"
        ],
        examFormat: "Written exam + case discussion",
        color: "#E67E22"
      },
      {
        id: "pediatrics",
        name: "Pediatrics",
        nameLatin: "Pediatrica",
        semester: 1,
        credits: 7,
        hours: { lecture: 40, practice: 80 },
        professor: "",
        description: "Health and disease in children from newborn to adolescent. Growth, development, common pediatric conditions, and vaccination.",
        topics: [
          "Growth and development: milestones",
          "Newborn examination and neonatal care",
          "Pediatric history taking and physical examination",
          "Nutrition: breastfeeding, formula, complementary feeding",
          "Vaccination schedules",
          "Pediatric respiratory diseases: bronchiolitis, croup, pneumonia",
          "Pediatric gastroenterology: diarrhea, dehydration, failure to thrive",
          "Pediatric cardiology: congenital heart disease",
          "Pediatric neurology: febrile seizures, epilepsy",
          "Pediatric infectious diseases",
          "Pediatric endocrinology: diabetes, growth disorders",
          "Pediatric nephrology: nephrotic syndrome, UTI",
          "Pediatric hematology: anemia, leukemia",
          "Pediatric emergencies",
          "Adolescent medicine",
          "Child abuse and safeguarding",
          "Chronic disease management in children"
        ],
        learningOutcomes: [
          "Perform age-appropriate physical examinations",
          "Manage common pediatric emergencies",
          "Counsel parents on child development and nutrition",
          "Recognize signs of child abuse"
        ],
        keyTextbooks: [
          "Nelson Textbook of Pediatrics",
          "Kliegman Nelson Textbook of Pediatrics",
          "Oxford Handbook of Paediatrics"
        ],
        examFormat: "Written exam + clinical examination + case discussion",
        color: "#3498DB"
      },
      {
        id: "gynecology",
        name: "Gynecology and Obstetrics",
        nameLatin: "Gynecologia et Obstetricia",
        semester: 2,
        credits: 8,
        hours: { lecture: 50, practice: 80 },
        professor: "",
        description: "Women's health: reproductive physiology, pregnancy, labor, delivery, and gynecological diseases.",
        topics: [
          "Female reproductive anatomy and physiology",
          "Menstrual cycle and hormonal regulation",
          "Contraception: methods and counseling",
          "Sexually transmitted infections in women",
          "Vulvar and vaginal diseases",
          "Cervical pathology and screening",
          "Uterine fibroids, endometriosis",
          "Ovarian tumors",
          "Infertility: evaluation and treatment",
          "Normal pregnancy: antenatal care",
          "Pregnancy complications: preeclampsia, gestational diabetes",
          "Ectopic pregnancy",
          "Normal labor and delivery",
          "Operative delivery: vacuum, forceps, cesarean section",
          "Postpartum care and complications",
          "Gynecological oncology basics",
          "Urogynecology: pelvic floor disorders",
          "Reproductive endocrinology"
        ],
        learningOutcomes: [
          "Provide antenatal care and monitor normal pregnancy",
          "Manage common gynecological conditions",
          "Counsel on contraception and family planning",
          "Manage obstetric emergencies"
        ],
        keyTextbooks: [
          "Williams Obstetrics",
          "Berek & Novak's Gynecology",
          "Oxford Handbook of Obstetrics and Gynaecology"
        ],
        examFormat: "Written exam + clinical skills + case discussion",
        color: "#E91E63"
      },
      {
        id: "neurology",
        name: "Neurology",
        nameLatin: "Neurologia",
        semester: 2,
        credits: 7,
        hours: { lecture: 40, practice: 60 },
        professor: "",
        description: "Diseases of the nervous system: diagnosis, investigation, and management of neurological conditions.",
        topics: [
          "Neurological examination: advanced techniques",
          "Stroke: types, diagnosis, acute management",
          "Epilepsy: classification, diagnosis, treatment",
          "Headache disorders: migraine, tension-type, cluster",
          "Movement disorders: Parkinson's, tremor, dystonia",
          "Multiple sclerosis: diagnosis and management",
          "Neuromuscular diseases: myasthenia gravis, muscular dystrophies",
          "Peripheral neuropathy",
          "Dementia: Alzheimer's, vascular, frontotemporal",
          "Brain tumors: clinical features and management",
          "Infections of the nervous system: meningitis, encephalitis",
          "Spinal cord diseases",
          "Neurodegenerative diseases: ALS, MSA",
          "Neuroimaging interpretation",
          "Neurophysiology: EEG, EMG, nerve conduction",
          "Neurological rehabilitation basics"
        ],
        learningOutcomes: [
          "Perform detailed neurological examination",
          "Diagnose common neurological conditions",
          "Interpret EEG, EMG, and neuroimaging",
          "Manage stroke and epilepsy emergencies"
        ],
        keyTextbooks: [
          "Bradley's Neurology in Clinical Practice",
          "Oxford Textbook of Neurology",
          "DeJong's The Neurologic Examination"
        ],
        examFormat: "Written exam + neurological examination assessment",
        color: "#8E44AD"
      },
      {
        id: "ophthalmology",
        name: "Ophthalmology",
        nameLatin: "Ophthalmologia",
        semester: 2,
        credits: 4,
        hours: { lecture: 25, practice: 25 },
        professor: "",
        description: "Diseases of the eye and visual system. Common ophthalmological conditions, examination techniques, and emergency eye care.",
        topics: [
          "Eye anatomy and physiology",
          "Ophthalmological examination: visual acuity, fundoscopy",
          "Refractive errors: myopia, hyperopia, astigmatism",
          "Cataract: diagnosis and surgical management",
          "Glaucoma: types, diagnosis, treatment",
          "Diabetic retinopathy",
          "Age-related macular degeneration",
          "Retinal detachment",
          "Conjunctivitis and corneal diseases",
          "Strabismus and amblyopia",
          "Uveitis",
          "Ocular trauma",
          "Glaucoma: pharmacology and surgery",
          "Emergency ophthalmology"
        ],
        learningOutcomes: [
          "Perform basic eye examination including fundoscopy",
          "Recognize common ophthalmological emergencies",
          "Identify referral indications",
          "Manage common eye conditions"
        ],
        keyTextbooks: [
          "Kanski's Clinical Ophthalmology",
          "AAO Basic and Clinical Science Course",
          "Oxford Handbook of Ophthalmology"
        ],
        examFormat: "Written exam + practical examination",
        color: "#1ABC9C"
      },
      {
        id: "ent",
        name: "Otorhinolaryngology (ENT)",
        nameLatin: "Otorhinolaryngologia",
        semester: 2,
        credits: 4,
        hours: { lecture: 25, practice: 25 },
        professor: "",
        description: "Diseases of the ear, nose, and throat. Common ENT conditions, hearing assessment, and head and neck surgery basics.",
        topics: [
          "Ear anatomy and physiology: hearing and balance",
          "External and middle ear diseases",
          "Sensorineural hearing loss",
          "Otitis media: acute and chronic",
          "Vertigo and balance disorders",
          "Nose and paranasal sinuses: anatomy",
          "Rhinitis and sinusitis",
          "Nasal polyps and deviated septum",
          "Pharynx and tonsils: tonsillitis, sleep apnea",
          "Larynx: voice disorders, laryngitis",
          "Head and neck cancer: overview",
          "Salivary gland diseases",
          "ENT emergencies: epistaxis, foreign bodies, airway obstruction",
          "Hearing assessment and audiometry"
        ],
        learningOutcomes: [
          "Perform otoscopic and nasoscopic examination",
          "Assess hearing and balance disorders",
          "Manage common ENT emergencies",
          "Recognize indications for ENT referral"
        ],
        keyTextbooks: [
          "Scott-Brown's Otorhinolaryngology",
          "Kraus' Otolaryngology",
          "Oxford Handbook of ENT"
        ],
        examFormat: "Written exam + practical skills",
        color: "#F39C12"
      },
      {
        id: "oncology",
        name: "Oncology",
        nameLatin: "Oncologia",
        semester: 2,
        credits: 4,
        hours: { lecture: 25, practice: 25 },
        professor: "",
        description: "Principles of cancer diagnosis, staging, and treatment. Chemotherapy, radiation therapy, immunotherapy, and palliative care in cancer.",
        topics: [
          "Cancer biology: carcinogenesis, hallmarks of cancer",
          "Cancer epidemiology and prevention",
          "Cancer screening and early detection",
          "Tumor staging and grading systems",
          "Surgical oncology principles",
          "Radiation therapy: principles and indications",
          "Chemotherapy: agents, protocols, side effects",
          "Targeted therapy and immunotherapy",
          "Palliative care in oncology",
          "Common cancers: breast, lung, colorectal, prostate",
          "Hematological malignancies: leukemia, lymphoma",
          "Pediatric oncology overview",
          "Cancer survivorship and follow-up",
          "Clinical trials in oncology"
        ],
        learningOutcomes: [
          "Understand cancer biology and staging",
          "Manage side effects of cancer treatment",
          "Apply screening guidelines",
          "Provide supportive and palliative care"
        ],
        keyTextbooks: [
          "DeVita, Hellman, and Rosenberg's Cancer",
          "Oxford Handbook of Oncology",
          "Sakamoto — Medical Oncology"
        ],
        examFormat: "Written exam + case-based assessment",
        color: "#E74C3C"
      }
    ]
  },

  // ─── YEAR 6 — Integration and Preparation for Practice ────────────────────
  6: {
    year: 6,
    title: "Sixth Year",
    subtitle: "Integration & Preparation for Practice",
    description: "The final year integrates all previous learning through advanced clinical rotations, elective placements, and preparation for the State Examination. Students function as junior doctors under supervision.",
    credits: 60,
    subjects: [
      {
        id: "family-medicine",
        name: "Family Medicine and Primary Care",
        nameLatin: "Medicina Familiae et Cura Primaria",
        semester: 1,
        credits: 8,
        hours: { lecture: 30, practice: 100 },
        professor: "",
        description: "Primary care medicine, preventive care, chronic disease management in the community, and the biopsychosocial model of health.",
        topics: [
          "Principles of family medicine",
          "Continuity of care and the patient-centered medical home",
          "Preventive medicine and health screening",
          "Cardiovascular risk assessment and prevention",
          "Diabetes management in primary care",
          "Chronic pain management",
          "Mental health in primary care",
          "Child health: immunization, developmental surveillance",
          "Women's health: contraception, cervical screening",
          "Geriatric assessment and frailty",
          "Palliative care in the community",
          "Health promotion and lifestyle counseling",
          "Communication skills: breaking bad news",
          "Practice management and medical records",
          "Home visits and domiciliary care"
        ],
        learningOutcomes: [
          "Manage common conditions in primary care",
          "Provide preventive health counseling",
          "Coordinate multidisciplinary care",
          "Apply the biopsychosocial model to patient care"
        ],
        keyTextbooks: [
          "Bates' Guide to Physical Examination (primary care chapters)",
          "Textbook of Family Medicine (McWhinney)",
          "Oxford Handbook of General Practice"
        ],
        examFormat: "Written exam + clinical portfolio + case discussions",
        color: "#27AE60"
      },
      {
        id: "forensic-medicine",
        name: "Forensic Medicine and Medical Law",
        nameLatin: "Medicina Forensis et Ius Medicum",
        semester: 1,
        credits: 5,
        hours: { lecture: 30, practice: 30 },
        professor: "",
        description: "Legal aspects of medicine, forensic pathology, death investigation, toxicology, and medical expert testimony.",
        topics: [
          "Introduction to forensic medicine",
          "Death: definitions, certification, and reporting",
          "Forensic pathology: causes and mechanisms of death",
          "Autopsy: types, techniques, and legal significance",
          "Forensic toxicology: drugs, alcohol, poisoning",
          "Sexual assault examination",
          "Forensic identification: dental, DNA, fingerprints",
          "Forensic age estimation",
          "Medical malpractice and expert testimony",
          "Medical liability in BiH law",
          "Occupational medicine and disability assessment",
          "Insurance medicine",
          "Road traffic accidents and medical aspects",
          "Medical records as legal documents",
          "Organ and tissue donation: legal framework"
        ],
        learningOutcomes: [
          "Complete death certificates correctly",
          "Recognize signs of violence and abuse",
          "Understand role of medical expert in court",
          "Apply forensic knowledge to clinical practice"
        ],
        keyTextbooks: [
          "Knight's Forensic Medicine",
          "DiMaio & DiMaio — Forensic Pathology",
          "Oxford Handbook of Forensic Medicine"
        ],
        examFormat: "Written exam + case-based assessment",
        color: "#34495E"
      },
      {
        id: "public-health",
        name: "Public Health and Preventive Medicine",
        nameLatin: "Sanitas Publica et Medicina Preventiva",
        semester: 1,
        credits: 5,
        hours: { lecture: 30, practice: 20 },
        professor: "",
        description: "Population health, epidemiology, health systems management, and public health interventions.",
        topics: [
          "Principles of public health",
          "Social determinants of health",
          "Health promotion and disease prevention",
          "Nutrition and public health",
          "Environmental and occupational health",
          "Health systems: organization and financing",
          "Health policy in Bosnia and Herzegovina",
          "Epidemiological methods in practice",
          "Infection control and prevention",
          "Vaccination programs",
          "Screening programs",
          "Mental health at population level",
          "Global health challenges",
          "Health economics basics",
          "Quality improvement in healthcare"
        ],
        learningOutcomes: [
          "Assess community health needs",
          "Design public health interventions",
          "Understand health policy and financing",
          "Apply epidemiological methods to disease surveillance"
        ],
        keyTextbooks: [
          "Gordis Epidemiology",
          "Last — Maxcy-Rosenau-Last Public Health",
          "Oxford Textbook of Public Health"
        ],
        examFormat: "Written exam + public health project",
        color: "#16A085"
      },
      {
        id: "clinical-electives",
        name: "Clinical Electives and Clerkships",
        nameLatin: "Clerkships Electivi",
        semester: 1,
        credits: 12,
        hours: { lecture: 0, practice: 200 },
        professor: "",
        description: "Supervised clinical practice in chosen specialties. Students function as junior doctors, managing patients under supervision.",
        topics: [
          "Internal Medicine clerkship",
          "Surgery clerkship",
          "Pediatrics clerkship",
          "Obstetrics and Gynecology clerkship",
          "Emergency Medicine clerkship",
          "Psychiatry clerkship",
          "General Practice / Family Medicine clerkship",
          "Elective placement (student choice)",
          "Night shifts and on-call duties",
          "Multidisciplinary team participation",
          "Clinical audit and quality improvement",
          "Research project supervision"
        ],
        learningOutcomes: [
          "Function as a supervised junior doctor",
          "Manage patients independently with appropriate oversight",
          "Work effectively in multidisciplinary teams",
          "Apply all previous learning to clinical practice"
        ],
        keyTextbooks: [
          "Oxford Handbook for the Foundation Programme",
          "MacLeod's Clinical Examination",
          "The Junior Doctor's Survival Guide"
        ],
        examFormat: "Clinical assessment + portfolio + logbook",
        color: "#E67E22"
      },
      {
        id: "research-methods",
        name: "Research Methods in Medicine",
        nameLatin: "Methodi Investigationis in Medicina",
        semester: 2,
        credits: 5,
        hours: { lecture: 20, practice: 30 },
        professor: "",
        description: "Medical research methodology, scientific writing, and preparation of the final thesis. Critical appraisal of literature.",
        topics: [
          "Research methodology in medicine",
          "Literature search and database use",
          "Critical appraisal of medical literature",
          "Study design: observational and experimental",
          "Biostatistics in research",
          "Writing a research proposal",
          "Scientific writing: IMRAD format",
          "Ethics in medical research",
          "Presentation skills",
          "Final thesis preparation and defense"
        ],
        learningOutcomes: [
          "Design and conduct a research study",
          "Critically appraise medical literature",
          "Write scientific papers and theses",
          "Present research findings"
        ],
        keyTextbooks: [
          "How to Read a Paper (Greenhalgh)",
          "Research Methods in Medicine (Anthony & Hollingworth)",
          "The-elements-of-research-in-medicine"
        ],
        examFormat: "Research proposal + thesis defense",
        color: "#8E44AD"
      },
      {
        id: "state-exam",
        name: "State Examination Preparation",
        nameLatin: "Praeparatio Examinationis Nationalis",
        semester: 2,
        credits: 25,
        hours: { lecture: 100, practice: 100 },
        professor: "",
        description: "Comprehensive review of all medical subjects in preparation for the State Examination (Državni ispit). Covers all six years of medical education.",
        topics: [
          "Anatomy comprehensive review",
          "Physiology and biochemistry review",
          "Pathology and pathophysiology review",
          "Pharmacology comprehensive review",
          "Microbiology and immunology review",
          "Internal medicine comprehensive review",
          "Surgery comprehensive review",
          "Pediatrics comprehensive review",
          "Gynecology and obstetrics review",
          "Neurology and psychiatry review",
          "Emergency medicine review",
          "Public health and preventive medicine review",
          "Medical ethics and law review",
          "Clinical examination skills review",
          "Practice questions and mock examinations"
        ],
        learningOutcomes: [
          "Demonstrate comprehensive knowledge across all medical subjects",
          "Pass the State Examination",
          "Function safely as an independent medical doctor",
          "Continue lifelong learning in medicine"
        ],
        keyTextbooks: [
          "All textbooks from previous years",
          "USMLE Step 1 and Step 2 CK review books (supplementary)",
          "Past examination papers"
        ],
        examFormat: "State Examination (Državni ispit) — written + oral + practical",
        color: "#C0392B"
      }
    ]
  }
};
