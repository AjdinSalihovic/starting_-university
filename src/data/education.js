// ═══════════════════════════════════════════════════════════════════════════════
// Educational Guides — What to learn per subject, priorities, and approach
// ═══════════════════════════════════════════════════════════════════════════════

export const EDUCATIONAL_GUIDE = {

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 1
  // ═══════════════════════════════════════════════════════════════════════════

  "anatomy-1": {
    overview: "Anatomy is the language of medicine. You MUST master it — every clinical skill, every surgery, every imaging study starts with knowing where structures are. This is the most time-consuming Year 1 subject but also the most important foundation.",
    priorities: [
      { topic: "Musculoskeletal system (bones, joints, muscles)", why: "90% of clinical anatomy questions. Orthopedics, trauma, and physical examination depend on this.", level: "Critical" },
      { topic: "Abdominal anatomy (regions, muscles, layers)", why: "Inguinal hernias, appendicitis, surgical approaches — tested heavily in surgery rotations.", level: "Critical" },
      { topic: "Thoracic anatomy (ribs, intercostals, heart position)", why: "Chest tube insertion, cardiac examination, thoracentesis — essential clinical procedures.", level: "Critical" },
      { topic: "Back muscles and vertebral column", why: "Disc herniation, spinal anesthesia, back pain — extremely common clinical presentations.", level: "High" },
      { topic: "Anatomical terminology and body planes", why: "Foundation for all medical communication. IMAGING depends on knowing planes.", level: "High" },
      { topic: "Pelvic floor and perineum", why: "Obstetric tears, pelvic floor dysfunction, pudendal nerve block.", level: "Medium" },
      { topic: "Integumentary system", why: "Skin anatomy basics — less tested but good foundation.", level: "Medium" },
    ],
    keyConcepts: [
      "Spatial relationships between structures — WHERE things are relative to each other",
      "Surface anatomy — landmarks you can palpate on a living person",
      "Clinical correlations — what happens when anatomy goes wrong (hernias, fractures)",
      "Blood supply and nerve supply of each region",
      "Muscle origins, insertions, actions — the functional anatomy"
    ],
    examFocus: "Practical exam is king — you MUST be able to identify structures on cadaver/models. Written exam tests spatial understanding and clinical correlations. The brachial plexus, carpal bones, and inguinal canal are ALWAYS tested.",
    clinicalRelevance: "A doctor who doesn't know anatomy cannot perform physical examination, interpret imaging, plan surgery, or safely perform procedures. This subject determines your competence for the rest of your career.",
    commonMistakes: [
      "Not spending enough time in the cadaver lab — it's the best learning resource",
      "Memorizing without understanding spatial relationships",
      "Ignoring clinical correlations — exams test these heavily",
      "Studying from textbooks alone without 3D visualization"
    ],
    studyApproach: "Study anatomy DAILY in short sessions (45-60 min) rather than weekly marathons. Use 3D apps (Complete Anatomy, Visible Body) alongside your atlas. Label diagrams repeatedly. Draw structures from memory. Attend every cadaver session and NAME structures aloud."
  },

  "histology": {
    overview: "Histology teaches you to recognize normal tissue under the microscope — the prerequisite for recognizing disease (pathology). It's visually demanding and requires practice with actual slides.",
    priorities: [
      { topic: "Four basic tissue types (epithelial, connective, muscle, nervous)", why: "Foundation of everything. You must distinguish these instantly.", level: "Critical" },
      { topic: "Epithelial classification (simple, stratified, special types)", why: "Most tested histology topic. Every organ is classified by its epithelium.", level: "Critical" },
      { topic: "Organ histology (GI, kidney, liver, lung)", why: "Organ identification under the microscope is a major exam component.", level: "Critical" },
      { topic: "Cardiovascular histology (arteries vs veins vs capillaries)", why: "Atherosclerosis, hypertension — understanding normal structure explains disease.", level: "High" },
      { topic: "Embryonic period and germ layers", why: "Birth defects, organogenesis — connected to genetics and pediatrics.", level: "High" },
      { topic: "Blood and hemopoiesis", why: "Anemia, leukemia — understanding blood cell development is essential.", level: "Medium" },
    ],
    keyConcepts: [
      "Tissue identification under light microscopy — this IS the skill",
      "Structure-function relationship — WHY tissues look the way they do",
      "Epithelial classification by shape and layers",
      "Organ architecture — how tissues combine to form functional organs",
      "Germ layer derivatives — ectoderm, mesoderm, endoderm"
    ],
    examFocus: "Microscopy practical is the hardest part — you must identify tissues from unlabeled slides. Study with practice slides, not just textbook images. The written exam tests tissue classification and functional relationships.",
    clinicalRelevance: "Every biopsy, every pathology slide, every Pap smear requires histological knowledge. Pathologists use exactly these skills to diagnose cancer, inflammation, and degeneration.",
    commonMistakes: [
      "Not practicing with actual microscope slides",
      "Memorizing descriptions without visual recognition",
      "Skipping embryology — it's connected to genetics and birth defects",
      "Confusing similar tissue types (smooth muscle vs dense connective tissue)"
    ],
    studyApproach: "Study histology VISUALLY — descriptions alone are useless. Use the Leeds virtual microscopy site. Make comparison tables for similar tissues. Practice identifying tissues from unlabeled images — this is exactly what the exam tests."
  },

  "medical-chemistry": {
    overview: "Medical chemistry provides the chemical foundation for understanding drug mechanisms (pharmacology), metabolic diseases (biochemistry), and acid-base balance (pathophysiology).",
    priorities: [
      { topic: "Acid-base chemistry and buffer systems", why: "Directly applicable to clinical acid-base disorders. Tested in every clinical year.", level: "Critical" },
      { topic: "Biomolecules (carbs, lipids, proteins, nucleic acids)", why: "Foundation for biochemistry and understanding metabolic diseases.", level: "Critical" },
      { topic: "Enzyme kinetics and regulation", why: "Drug mechanisms, diagnostic enzymes, metabolic regulation.", level: "High" },
      { topic: "Chemical bonding and molecular interactions", why: "Understanding drug-receptor interactions and protein structure.", level: "High" },
      { topic: "Solutions and osmolarity", why: "IV fluid therapy, dehydration, electrolyte management.", level: "Medium" },
      { topic: "Organic chemistry functional groups", why: "Drug nomenclature and structure-activity relationships.", level: "Medium" },
    ],
    keyConcepts: [
      "Henderson-Hasselbalch equation — calculate acid-base status",
      "Buffer systems in blood — bicarbonate, phosphate, protein",
      "Enzyme kinetics — competitive vs non-competitive inhibition",
      "Biomolecule structure determines function",
      "Clinical chemistry reference values and their meaning"
    ],
    examFocus: "Calculations (pH, buffers, molarity) are always on exams. Practice them until automatic. Understanding buffer systems directly applies to clinical acid-base disorders.",
    clinicalRelevance: "Every blood test result comes from clinical chemistry. Understanding pH and electrolytes means understanding your patient's physiology. Drug design relies on chemistry — knowing functional groups helps predict drug interactions.",
    commonMistakes: [
      "Not practicing buffer calculations",
      "Memorizing without understanding WHY buffers work",
      "Ignoring clinical chemistry reference values",
      "Skipping organic chemistry — it explains drug nomenclature"
    ],
    studyApproach: "Focus on the MEDICAL application of every concept. Practice Henderson-Hasselbalch calculations until automatic. Make flashcards for normal lab values. Link every chemistry concept to a clinical condition."
  },

  "medical-biology": {
    overview: "Cell biology and genetics form the foundation for understanding cancer, genetic diseases, and modern precision medicine. The cell cycle is key to understanding cancer biology.",
    priorities: [
      { topic: "Cell cycle regulation and cancer", why: "Cancer is uncontrolled cell cycle — this explains oncology at the molecular level.", level: "Critical" },
      { topic: "DNA replication, repair, and mutations", why: "Genetic diseases, cancer, pharmacogenomics — all start at the DNA level.", level: "Critical" },
      { topic: "Mendelian genetics and pedigree analysis", why: "Genetic counseling, predicting disease risk — always on exams.", level: "High" },
      { topic: "Cell membrane transport and signaling", why: "Drug mechanisms, channelopathies, diabetes — membrane biology is clinical.", level: "High" },
      { topic: "Chromosomal abnormalities", why: "Down syndrome, Turner syndrome, leukemia — cytogenetics is essential.", level: "Medium" },
      { topic: "Mitosis vs meiosis", why: "Cell division errors cause cancer and birth defects.", level: "Medium" },
    ],
    keyConcepts: [
      "Cell cycle checkpoints and cancer",
      "Central dogma: DNA → RNA → Protein",
      "Inheritance patterns (AD, AR, XR) — draw pedigrees",
      "Mutation types and their consequences",
      "Hardy-Weinberg equilibrium calculations"
    ],
    examFocus: "Genetics problems (pedigrees, Hardy-Weinberg) are calculation-based and always tested. Cell cycle and cancer biology connect to pathology and pharmacology in later years.",
    clinicalRelevance: "Genetics underpins rare diseases, cancer predisposition, pharmacogenomics, and prenatal diagnosis. Every doctor needs genetic literacy for counseling patients.",
    commonMistakes: [
      "Not practicing pedigree analysis problems",
      "Confusing autosomal dominant with autosomal recessive",
      "Skipping Hardy-Weinberg calculations",
      "Not understanding the connection between cell cycle and cancer"
    ],
    studyApproach: "Draw Punnett squares and pedigrees for EVERY genetics problem. Make disease → gene → inheritance pattern flashcards. Focus on the clinical significance of every mechanism. Link cell biology concepts to diseases."
  },

  "medical-physics": {
    overview: "Physics underpins every medical imaging modality and many clinical measurements. It's the most conceptual Year 1 subject — less memorization, more understanding.",
    priorities: [
      { topic: "Physics of medical imaging (X-ray, CT, MRI, ultrasound)", why: "Directly explains how imaging works — essential for ordering and interpreting tests.", level: "Critical" },
      { topic: "Fluid dynamics (Poiseuille's law)", why: "Blood pressure, atherosclerosis, IV flow — hemodynamics explained.", level: "Critical" },
      { topic: "Electricity and bioelectricity (ECG basics)", why: "ECG interpretation starts with understanding electrical activity.", level: "High" },
      { topic: "Radiation physics and dosimetry", why: "Radiation safety, CT dose, cancer risk from radiation.", level: "High" },
      { topic: "Optics and the eye", why: "Refractive errors, eye examination, ophthalmoscope use.", level: "Medium" },
      { topic: "Thermodynamics and body temperature", why: "Fever, hypothermia, heat stroke — clinical temperature management.", level: "Medium" },
    ],
    keyConcepts: [
      "Poiseuille's law: flow ∝ r⁴ — small changes in radius = huge changes in flow",
      "MRI uses no ionizing radiation — advantage over CT",
      "X-ray image densities: air=black, bone=white",
      "ALARA principle for radiation safety",
      "ECG measures electrical activity, not mechanical contraction"
    ],
    examFocus: "Problem-solving calculations (dose, lens equation, Ohm's law) appear on exams. Understanding imaging physics connects to radiology in clinical years.",
    clinicalRelevance: "Every time you order an X-ray, CT, or MRI, you're applying medical physics. Understanding radiation dosimetry keeps your patients safe.",
    commonMistakes: [
      "Trying to memorize formulas instead of understanding concepts",
      "Not connecting physics to clinical applications",
      "Ignoring radiation safety — it protects you and patients"
    ],
    studyApproach: "Focus on conceptual understanding, not mathematical derivation. Draw diagrams for every concept. Link each physics concept to a clinical application immediately. This is the lowest-difficulty Year 1 subject — use it to build confidence."
  },

  "medical-latin": {
    overview: "Medical Latin gives you the decoder ring for all medical language. Every drug name, disease name, and procedure uses Latin/Greek roots.",
    priorities: [
      { topic: "Medical terminology construction (prefix + root + suffix)", why: "Decode ANY medical term you encounter — this is the skill that lasts.", level: "Critical" },
      { topic: "Prescription abbreviations (p.o., i.v., b.i.d., etc.)", why: "You'll write prescriptions from Year 4 onward. Must be second nature.", level: "Critical" },
      { topic: "Disease naming conventions (-itis, -osis, -emia)", why: "Instantly understand what a disease means from its name.", level: "High" },
      { topic: "Drug class suffixes (-statin, -pril, -olol, -mab)", why: "Predict drug mechanism from the name — essential for pharmacology.", level: "High" },
      { topic: "Anatomical terminology", why: "Latin names for muscles, bones, structures — used in every clinical setting.", level: "Medium" },
    ],
    keyConcepts: [
      "Break any term into prefix + root + suffix",
      "Drug suffixes predict drug class",
      "Prescription abbreviations are Latin",
      "Disease suffixes reveal the pathology"
    ],
    examFocus: "Oral exams test Latin translation and term construction. Written exams test prescription abbreviations and terminology. This is one of the easier Year 1 subjects — use it to build exam confidence.",
    clinicalRelevance: "When you write a prescription, you write in Latin. When you read international medical papers, terms are in Latin. Misunderstanding terminology can cause medication errors.",
    commonMistakes: [
      "Not building a root word dictionary from Day 1",
      "Ignoring prescription abbreviations — they're essential",
      "Thinking this subject is unimportant — it's the foundation of medical language"
    ],
    studyApproach: "Build a root word dictionary and add new roots daily. Practice writing prescriptions from Week 1. Decompose every new medical term into its roots. Use flashcards for Latin abbreviations."
  },

  "intro-medicine": {
    overview: "This subject teaches you how to be a doctor, not just know medicine. Communication skills, ethics, and professional identity are what separate good doctors from great ones.",
    priorities: [
      { topic: "Patient communication and history taking", why: "80% of diagnosis comes from history alone. This skill is used every single day.", level: "Critical" },
      { topic: "Medical ethics principles (autonomy, beneficence, non-maleficence, justice)", why: "Every patient encounter has an ethical dimension.", level: "Critical" },
      { topic: "SOAP note writing", why: "Standard clinical documentation format — used in every rotation.", level: "High" },
      { topic: "Bosnian healthcare system structure", why: "Understanding the system you'll work in.", level: "Medium" },
    ],
    keyConcepts: [
      "The medical interview is the most important clinical skill",
      "Four ethical principles guide every clinical decision",
      "SOAP: Subjective → Objective → Assessment → Plan",
      "Breaking bad news (SPIKES protocol)"
    ],
    examFocus: "Communication skills assessment (standardized patient) tests your ability to take a history and communicate effectively. Ethics questions test application of principles to real scenarios.",
    clinicalRelevance: "Studies show that 80% of diagnostic information comes from the history alone — before any examination or test. Poor communication leads to misdiagnosis and patient dissatisfaction.",
    commonMistakes: [
      "Not practicing patient interviews with classmates",
      "Treating this as an easy subject — communication is the hardest clinical skill",
      "Skipping practice sessions"
    ],
    studyApproach: "Practice patient interviews with classmates — role-play different scenarios. Watch videos of doctor-patient interactions. Read case studies and practice forming SOAP notes. Reflect on your own experiences as a patient."
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 2
  // ═══════════════════════════════════════════════════════════════════════════

  "anatomy-2": {
    overview: "Head, neck, and neuroanatomy are the hardest anatomy — and the most clinically critical. Neurological examination, cranial nerve testing, and surgical approaches all depend on this knowledge.",
    priorities: [
      { topic: "Cranial nerves (anatomy, function, clinical testing)", why: "Every neurological exam tests cranial nerves. Lesion localization depends on knowing these.", level: "Critical" },
      { topic: "Brain and spinal cord (gross anatomy + tracts)", why: "Stroke syndromes, spinal cord injuries — clinical localization starts here.", level: "Critical" },
      { topic: "Blood supply of the brain (Circle of Willis)", why: "Stroke is the #1 neurological emergency. Knowing artery territories = knowing stroke syndromes.", level: "Critical" },
      { topic: "Head and neck surgical anatomy", why: "Surgical approaches, neck dissections, thyroid surgery.", level: "High" },
      { topic: "Thoracic and abdominal viscera", why: "Organ anatomy for surgery and internal medicine rotations.", level: "High" },
      { topic: "Meninges, ventricles, CSF", why: "Lumbar puncture, hydrocephalus, meningitis.", level: "Medium" },
    ],
    keyConcepts: [
      "Cranial nerve examination — test all 12 systematically",
      "Lesion localization from clinical findings",
      "Stroke syndromes by artery territory",
      "Spinal cord tract lesions (Brown-Séquard, anterior cord syndrome)"
    ],
    examFocus: "Neuroanatomy practical is separate and heavily weighted. Know cranial nerve pathways and testing techniques by heart. Stroke syndromes are always tested.",
    clinicalRelevance: "Every neurological patient requires cranial nerve testing. Knowing neuroanatomy tells you WHERE the lesion is based on which nerves are affected.",
    commonMistakes: [
      "Not practicing cranial nerve examination on real people",
      "Memorizing without understanding lesion localization",
      "Ignoring the blood supply of the brain"
    ],
    studyApproach: "Use 3D brain apps (Brain Explorer, Visible Body). Draw the Circle of Willis from memory repeatedly. Make cranial nerve flashcards with examination technique. Study stroke syndromes by artery territory."
  },

  "physiology": {
    overview: "Physiology IS clinical medicine in disguise. Every disease is a disruption of normal physiology. Master this and pathology/pharmacology become easy.",
    priorities: [
      { topic: "Cardiovascular physiology (cardiac cycle, blood pressure)", why: "Heart failure, hypertension, valve disease — all explained by cardiac physiology.", level: "Critical" },
      { topic: "Renal physiology (GFR, tubular function, acid-base)", why: "AKI, CKD, electrolyte disorders, diuretics — nephrology depends on this.", level: "Critical" },
      { topic: "Respiratory physiology (ventilation, gas exchange, O₂ dissociation curve)", why: "COPD, asthma, respiratory failure — pulmonology foundation.", level: "Critical" },
      { topic: "Endocrine physiology (hormonal regulation)", why: "Diabetes, thyroid disease, adrenal disorders — endocrinology foundation.", level: "High" },
      { topic: "Neurophysiology (membrane potential, action potentials)", why: "Neurology, anesthesiology, ECG interpretation.", level: "High" },
      { topic: "Acid-base balance", why: "Every ICU patient has acid-base disturbances. This saves lives.", level: "High" },
    ],
    keyConcepts: [
      "Cardiac output = HR × Stroke volume",
      "Blood pressure = CO × TPR",
      "GFR = 125 mL/min = 180 L/day (99% reabsorbed!)",
      "O₂-hemoglobin dissociation curve and Bohr effect",
      "RAAS pathway for blood pressure regulation"
    ],
    examFocus: "Two-part written exam + lab practicals (ECG, spirometry, acid-base). Practice calculations (GFR, cardiac output, acid-base). Diagrams and flowcharts are tested.",
    clinicalRelevance: "Every clinical specialty is applied physiology. Cardiology = cardiac physiology. Nephrology = renal physiology. Understanding WHY the body does what it does lets you predict what happens when it fails.",
    commonMistakes: [
      "Not drawing diagrams for every mechanism",
      "Memorizing without understanding WHY",
      "Skipping acid-base calculations",
      "Not connecting physiology to disease"
    ],
    studyApproach: "Draw diagrams for every mechanism. Make comparison tables (systolic vs diastolic failure). Practice acid-base calculations until automatic. Study physiology in the context of disease. Use Guyton diagrams."
  },

  "biochemistry": {
    overview: "Every metabolic disease, enzyme deficiency, and drug target comes from biochemistry. Understanding metabolism explains diabetes, obesity, and how drugs like statins work.",
    priorities: [
      { topic: "Integration of metabolism (fed vs fasted state)", why: "THE most tested concept — understanding how the body switches between fuel sources.", level: "Critical" },
      { topic: "Glycolysis, Krebs cycle, oxidative phosphorylation", why: "Energy metabolism, metabolic diseases, mitochondrial disorders.", level: "Critical" },
      { topic: "Cholesterol and lipoproteins", why: "Statins, cardiovascular risk, familial hypercholesterolemia.", level: "Critical" },
      { topic: "Enzyme kinetics (Vmax, Km, inhibition)", why: "Drug mechanisms — competitive vs non-competitive inhibition.", level: "High" },
      { topic: "Amino acid metabolism and urea cycle", why: "Inborn errors of metabolism, liver failure, hyperammonemia.", level: "High" },
      { topic: "Clinical biochemistry (lab values)", why: "Every blood test interpretation requires biochemistry knowledge.", level: "High" },
    ],
    keyConcepts: [
      "Metabolic pathway integration — trace carbon atoms through pathways",
      "Fed state = insulin (anabolic); Fasted state = glucagon (catabolic)",
      "HMG-CoA reductase = target of statins",
      "Enzyme inhibition types and clinical applications",
      "Normal lab values and their clinical significance"
    ],
    examFocus: "Two-part written exam + lab practicals. Focus on pathway regulation, clinical biochemistry, and enzyme kinetics. Practice tracing metabolic pathways and predicting effects of enzyme deficiencies.",
    clinicalRelevance: "Every blood test is clinical biochemistry. Troponin for heart attack, HbA1c for diabetes, creatinine for kidney function. Drug design targets enzymes.",
    commonMistakes: [
      "Not drawing metabolic pathway maps",
      "Memorizing pathways without understanding regulation",
      "Skipping enzyme kinetics problems",
      "Not learning normal lab values"
    ],
    studyApproach: "Draw metabolic pathway maps on large paper. Focus on REGULATION — what activates/inhibits each pathway. Study the integration of metabolism (fed vs fasted). Make enzyme deficiency → disease flashcards."
  },

  "microbiology": {
    overview: "Infectious diseases remain a leading cause of death worldwide. This subject teaches you to identify pathogens, understand disease mechanisms, and select antimicrobial therapy.",
    priorities: [
      { topic: "Gram-positive and Gram-negative bacteria (identification, diseases)", why: "Most infections are bacterial — knowing organisms = knowing treatment.", level: "Critical" },
      { topic: "Antibiotic classes and mechanisms", why: "Choosing the right antibiotic saves lives and prevents resistance.", level: "Critical" },
      { topic: "DNA viruses (herpes, hepatitis B, HPV)", why: "Herpes is lifelong, HPV causes cancer, hepatitis causes cirrhosis.", level: "Critical" },
      { topic: "HIV/AIDS pathogenesis and treatment", why: "Global pandemic, lifelong treatment, opportunistic infections.", level: "High" },
      { topic: "Tuberculosis", why: "Endemic in BiH, reactivation disease, treatment compliance.", level: "High" },
      { topic: "Bacterial resistance mechanisms", why: "Antibiotic stewardship is a global health priority.", level: "Medium" },
    ],
    keyConcepts: [
      "Gram stain: G+ = purple, G- = pink",
      "S. aureus = catalase+, coagulase+ = pathogenic",
      "Antibiotic classes: cell wall, protein synthesis, DNA/RNA synthesis",
      "Viral structure determines treatment (DNA vs RNA, enveloped vs naked)",
      "TB treatment: 2HRZE/4HR regimen"
    ],
    examFocus: "Lab practical (Gram stain identification) is heavily weighted. Written exam tests organism → disease → treatment pairings. Make organism cards.",
    clinicalRelevance: "Every fever, every wound infection, every pneumonia requires microbiological thinking. Choosing the right antibiotic saves lives and prevents resistance.",
    commonMistakes: [
      "Not grouping organisms by Gram stain and shape",
      "Memorizing every organism — focus on the MOST common ones",
      "Not connecting organisms to their diseases and treatments"
    ],
    studyApproach: "Group organisms: Gram stain → shape → key features → diseases → treatment. Make organism cards. Use the 'bug-drug' approach. Focus on the TOP 20 most common pathogens."
  },

  "immunology": {
    overview: "Immunology connects to virtually every disease — autoimmune diseases, allergies, transplant rejection, cancer immunology, and infectious disease responses.",
    priorities: [
      { topic: "Hypersensitivity reactions (Types I-IV)", why: "All four types are tested in every immunology exam. Knowing mechanisms = knowing treatment.", level: "Critical" },
      { topic: "MHC and antigen presentation", why: "Transplant rejection, autoimmune diseases, vaccine design — MHC is the key concept.", level: "Critical" },
      { topic: "B cell and T cell biology", why: "Antibody production, cell-mediated immunity, immunodeficiency.", level: "High" },
      { topic: "Immunodeficiency (primary and secondary)", why: "HIV/AIDS, SCID, recognizing when immune system fails.", level: "High" },
      { topic: "Autoimmune disease mechanisms", why: "RA, SLE, Type 1 DM — loss of self-tolerance.", level: "Medium" },
    ],
    keyConcepts: [
      "4 Types of hypersensitivity: I=IgE, II=IgG/IgM on cells, III=immune complexes, IV=T cells",
      "MHC I → CD8+ T cells; MHC II → CD4+ T cells",
      "IgG is the only antibody to cross the placenta",
      "Vaccines create immunological memory without disease"
    ],
    examFocus: "Written exam (MCQ + short answer). Comparison tables for hypersensitivity types are heavily tested. MHC presentation is the key concept.",
    clinicalRelevance: "Modern cancer immunotherapy (checkpoint inhibitors, CAR-T) is pure immunology. Allergies, autoimmune diseases, transplant rejection — all immunology.",
    commonMistakes: [
      "Confusing the four types of hypersensitivity",
      "Not understanding MHC presentation",
      "Memorizing without understanding clinical applications"
    ],
    studyApproach: "Draw the immune response cascade. Make comparison tables for hypersensitivity types. Understand MHC presentation — it's the key linking concept. Study clinical cases of immune diseases."
  },

  "medical-psychology": {
    overview: "Psychological factors affect every disease. Up to 30% of patients in primary care have psychological components to their symptoms.",
    priorities: [
      { topic: "Stress, coping, and adaptation", why: "Stress worsens every disease. Understanding coping helps you treat patients holistically.", level: "Critical" },
      { topic: "Psychosomatic medicine", why: "Real physical symptoms caused by psychological factors — commonly missed.", level: "High" },
      { topic: "Pain perception and management", why: "Chronic pain is complex — psychological factors amplify pain.", level: "High" },
      { topic: "Doctor-patient psychological interaction", why: "Therapeutic relationship is the foundation of care.", level: "Medium" },
    ],
    keyConcepts: [
      "Biopsychosocial model: disease = biological + psychological + social",
      "General Adaptation Syndrome (alarm → resistance → exhaustion)",
      "Problem-focused vs emotion-focused coping",
      "Placebo effect: up to 30% response rate"
    ],
    examFocus: "Written exam + case analysis. Focus on clinical scenarios showing psychological factors in disease.",
    clinicalRelevance: "Psychological factors affect every disease: stress worsens hypertension, depression worsens post-surgical recovery, anxiety amplifies pain.",
    commonMistakes: [
      "Neglecting this subject — it's easier but clinically important",
      "Not connecting psychology to clinical practice"
    ],
    studyApproach: "Read case studies of psychosomatic conditions. Practice using screening questionnaires (PHQ-9, GAD-7). Connect psychological concepts to clinical scenarios."
  },

  "medical-sociology": {
    overview: "Social determinants of health (poverty, education, housing) have a greater impact on health outcomes than medical treatment.",
    priorities: [
      { topic: "Social determinants of health", why: "Poverty is the single greatest predictor of poor health.", level: "Critical" },
      { topic: "Bosnian healthcare system", why: "Understanding the system you'll work in — exam favorite.", level: "High" },
      { topic: "Health inequalities", why: "Disparities in health outcomes between populations.", level: "Medium" },
    ],
    keyConcepts: [
      "Social determinants account for ~60% of health outcomes",
      "The 'sick role' (Parsons): legitimate exemption from social roles",
      "Medicalization: treating normal variation as disease",
      "Health literacy affects compliance and outcomes"
    ],
    examFocus: "Written exam + essay. Focus on Bosnian healthcare system specifics.",
    clinicalRelevance: "A doctor who doesn't understand social factors will prescribe expensive medications to patients who can't afford them.",
    commonMistakes: [
      "Neglecting this subject — it's the easiest Year 2 subject",
      "Not learning the Bosnian healthcare system structure"
    ],
    studyApproach: "Focus on the Bosnian healthcare system specifics. Read about health inequality studies from BiH. This is an easy subject for exam marks."
  },

  "genetics": {
    overview: "Genetics underpins rare diseases, cancer predisposition, pharmacogenomics, and prenatal diagnosis. As genetic testing becomes routine, every doctor needs genetic literacy.",
    priorities: [
      { topic: "Mendelian disorders and pedigree analysis", why: "Genetic counseling requires understanding inheritance patterns.", level: "Critical" },
      { topic: "Pharmacogenomics", why: "Personalized medicine — drug dosing based on genetic profile.", level: "Critical" },
      { topic: "Cancer genetics (BRCA, tumor suppressors, oncogenes)", why: "Cancer screening, targeted therapy, genetic counseling.", level: "High" },
      { topic: "Chromosomal disorders (trisomies, deletions)", why: "Prenatal diagnosis, Down syndrome, Turner syndrome.", level: "High" },
      { topic: "Epigenetics", why: "Heritable changes without DNA change — environment-gene interaction.", level: "Medium" },
    ],
    keyConcepts: [
      "Pedigree analysis: autosomal dominant, autosomal recessive, X-linked",
      "Hardy-Weinberg equilibrium calculations",
      "Pharmacogenomics: CYP450 polymorphisms affect drug metabolism",
      "Tumor suppressors (Rb, p53) vs oncogenes"
    ],
    examFocus: "Written exam + pedigree analysis + case studies. Practice pedigree drawing and analysis — exam favorite.",
    clinicalRelevance: "Genetic counseling is now routine prenatal care. Cancer genetics determines screening strategies. Pharmacogenomics is personalized medicine.",
    commonMistakes: [
      "Not practicing pedigree analysis problems",
      "Confusing inheritance patterns",
      "Not connecting genetics to clinical practice"
    ],
    studyApproach: "Practice pedigree analysis extensively. Make disease → gene → inheritance pattern flashcards. Focus on the most common conditions (Down, CF, sickle cell, Huntington)."
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 3
  // ═══════════════════════════════════════════════════════════════════════════

  "pathology": {
    overview: "Pathology is THE subject that connects basic science to clinical medicine. Every disease you'll ever diagnose is explained by pathology. This is the language of disease.",
    priorities: [
      { topic: "Inflammation (acute and chronic)", why: "Infection, autoimmune disease, wound healing — inflammation is involved in almost everything.", level: "Critical" },
      { topic: "Neoplasia (tumor biology, grading, staging)", why: "Cancer diagnosis, prognosis, and treatment selection depend on pathology.", level: "Critical" },
      { topic: "Cell injury and cell death (necrosis vs apoptosis)", why: "Understanding HOW cells die explains disease mechanisms.", level: "Critical" },
      { topic: "Thrombosis, embolism, infarction", why: "Heart attack, stroke, pulmonary embolism — Virchow's triad.", level: "High" },
      { topic: "Tissue repair and wound healing", why: "Surgical complications, chronic wounds, scarring.", level: "High" },
      { topic: "Genetic and developmental disorders", why: "Birth defects, inborn errors of metabolism.", level: "Medium" },
    ],
    keyConcepts: [
      "Necrosis = accidental death (bad); Apoptosis = programmed death (can be good)",
      "Virchow's triad: Endothelial injury + Stasis + Hypercoagulability = Thrombosis",
      "Granulomas = chronic inflammation (TB, sarcoidosis)",
      "Cancer grading (differentiation) vs staging (TNM) — different things!",
      "Inflammation = neutrophils (acute) vs lymphocytes/macrophages (chronic)"
    ],
    examFocus: "Written exam (MCQ + short answer) + histopathology practical (identify ~30 slides). Robbins Review of Pathology is the best exam prep resource.",
    clinicalRelevance: "Pathology IS the diagnosis. Every biopsy result, every lab value interpretation uses pathological concepts. Understanding neoplasia is essential for cancer care.",
    commonMistakes: [
      "Not practicing slide identification",
      "Confusing inflammation types",
      "Skipping the histopathology practical prep",
      "Not understanding the difference between grading and staging"
    ],
    studyApproach: "Use Robbins Review of Pathology for exam prep. Make flow charts for disease mechanisms. Study one organ system at a time, integrating with clinical medicine. Practice identifying pathology under the microscope."
  },

  "pathophysiology": {
    overview: "Pathophysiology bridges 'what should happen' (physiology) and 'what does happen in disease.' It explains WHY patients have the symptoms they have.",
    priorities: [
      { topic: "Shock (types, pathophysiology, stages)", why: "Life-threatening emergency — recognizing and managing shock saves lives.", level: "Critical" },
      { topic: "Heart failure (systolic vs diastolic)", why: "Most common cardiac presentation — knowing pathophysiology guides treatment.", level: "Critical" },
      { topic: "Acid-base disorders", why: "Systematic approach is a must — tested in every clinical year.", level: "Critical" },
      { topic: "Diabetes mellitus (DKA, HHS)", why: "Endocrine emergency — knowing mechanisms guides management.", level: "High" },
      { topic: "Acute kidney injury", why: "Pre-renal, renal, post-renal classification guides treatment.", level: "High" },
      { topic: "Respiratory failure", why: "COPD, pneumonia, ARDS — understanding V/Q mismatch.", level: "Medium" },
    ],
    keyConcepts: [
      "Shock = inadequate tissue perfusion → organ failure",
      "Heart failure: HFrEF (reduced EF) vs HFpEF (preserved EF)",
      "Acid-base approach: pH → CO2 → HCO3- → compensation",
      "DKA: glucose >250 + ketones + acidosis = Type 1 DM",
      "Acidosis shifts K+ OUT → hyperkalemia → arrhythmia risk"
    ],
    examFocus: "Written exam (2 parts, case-based). Focus on systematic approaches to acid-base and shock classification.",
    clinicalRelevance: "Pathophysiology explains WHY patients present with certain symptoms. Understanding mechanisms lets you predict complications and choose targeted treatments.",
    commonMistakes: [
      "Not using systematic approaches for acid-base and shock",
      "Memorizing without understanding mechanisms",
      "Not connecting pathophysiology to clinical presentations"
    ],
    studyApproach: "Use the systematic approach for every disease: cause → mechanism → manifestations → complications → treatment. Draw pathophysiology flowcharts. Practice acid-base calculations until automatic."
  },

  "pharmacology": {
    overview: "Pharmacology is what you'll use every single day as a doctor. Every treatment decision involves choosing the right drug, at the right dose, for the right patient.",
    priorities: [
      { topic: "Antimicrobial agents (selection, resistance)", why: "Choosing antibiotics correctly saves lives and prevents resistance.", level: "Critical" },
      { topic: "Cardiovascular pharmacology (antiarrhythmics, antihypertensives, anticoagulants)", why: "Most prescribed drugs in medicine.", level: "Critical" },
      { topic: "Drug kinetics (ADME, dosing)", why: "Loading dose, maintenance dose, renal dose adjustment — practical prescribing.", level: "Critical" },
      { topic: "CNS pharmacology (analgesics, antidepressants, antipsychotics)", why: "Mental health treatment, pain management — commonly prescribed.", level: "High" },
      { topic: "Endocrine pharmacology (insulin, thyroid, corticosteroids)", why: "Diabetes management, thyroid disease — daily prescriptions.", level: "High" },
      { topic: "Adverse drug reactions and interactions", why: "Drug safety — preventing harm to patients.", level: "High" },
    ],
    keyConcepts: [
      "Therapeutic index = LD50/ED50 — wider = safer",
      "Drug classes predict mechanism: -statin, -pril, -olol, -mab, -azole",
      "Renally cleared drugs need dose adjustment in kidney disease",
      "Loading dose = Vd × target; Maintenance dose = CL × target",
      "QT prolongation risk with certain drugs"
    ],
    examFocus: "Written exam (2 parts) + prescription writing. Group drugs by CLASS, not by disease. Learn the mechanism once, apply everywhere.",
    clinicalRelevance: "Every patient you treat will receive medications. Pharmacology knowledge prevents errors and saves lives.",
    commonMistakes: [
      "Learning drugs individually instead of by class",
      "Not practicing prescription writing",
      "Ignoring drug interactions and adverse effects",
      "Not adjusting doses for kidney function"
    ],
    studyApproach: "Group drugs by class, not by disease. Make drug cards: mechanism, indication, side effects, contraindications. Practice prescription writing. Focus on the TOP 20 most-used drug classes."
  },

  "propedeutics-internal": {
    overview: "This is where you become a clinician. History-taking and physical examination are the FOUNDATION of clinical practice.",
    priorities: [
      { topic: "Cardiovascular examination (auscultation, murmurs)", why: "Heart disease is the #1 killer — cardiovascular exam is essential.", level: "Critical" },
      { topic: "ECG interpretation (rhythm, intervals, ST changes)", why: "MI, arrhythmias, heart blocks — ECG saves lives.", level: "Critical" },
      { topic: "Chest X-ray interpretation (systematic approach)", why: "Pneumonia, pneumothorax, heart failure — CXR is the most ordered test.", level: "Critical" },
      { topic: "Abdominal examination (palpation, percussion)", why: "Acute abdomen, organomegaly, ascites — clinical detection.", level: "High" },
      { topic: "Medical history taking (structured interview)", why: "80% of diagnosis comes from history alone.", level: "High" },
      { topic: "SOAP note writing", why: "Standard clinical documentation.", level: "Medium" },
    ],
    keyConcepts: [
      "80% of diagnosis comes from history alone",
      "CXR: ABCDE systematic approach",
      "ECG: Rate → Rhythm → Axis → Intervals → Morphology",
      "Heart murmurs: timing, location, radiation, character, grade",
      "JVP = right atrial pressure"
    ],
    examFocus: "OSCE (Objective Structured Clinical Examination) — 8-10 stations testing examination skills. Practice examination techniques until they're automatic.",
    clinicalRelevance: "These skills are exactly what you'll do on every ward round, in every clinic, for the rest of your career.",
    commonMistakes: [
      "Not practicing physical examination on everyone",
      "Not practicing ECG interpretation daily",
      "Skipping the OSCE practice sessions"
    ],
    studyApproach: "Practice physical examination on EVERYONE — family, friends, classmates. Make systematic checklists. Practice ECG interpretation daily. Study with standardized patient scenarios."
  },

  "surgical-propedeutics": {
    overview: "Surgical emergencies kill quickly if unrecognized. This subject teaches you to assess surgical patients and manage perioperative care.",
    priorities: [
      { topic: "Preoperative assessment and risk evaluation", why: "ASA classification, cardiac/pulmonary risk — determines surgical fitness.", level: "Critical" },
      { topic: "Wound classification and management", why: "Infection prevention, wound healing, surgical site infections.", level: "Critical" },
      { topic: "Acute abdomen recognition", why: "Surgical emergency — perforation, obstruction, bleeding.", level: "Critical" },
      { topic: "Fluid and electrolyte management in surgical patients", why: "Postoperative care depends on this.", level: "High" },
      { topic: "Anesthesia basics", why: "Understanding what happens during surgery.", level: "Medium" },
    ],
    keyConcepts: [
      "ASA classification: I (healthy) → VI (brain dead)",
      "Wound classes: Clean → Clean-contaminated → Contaminated → Dirty",
      "Post-op fever timing: Wind (1-2d), Water (3-5d), Walking (5-7d), Wound (5-7d)",
      "Prophylactic antibiotics: within 1 hour of incision"
    ],
    examFocus: "Written exam + practical skills (suture, wound management). Focus on recognizing acute abdomen and preoperative assessment.",
    clinicalRelevance: "Every emergency department visit for abdominal pain requires surgical thinking. Recognizing the surgical abdomen saves lives.",
    commonMistakes: [
      "Not practicing wound closure techniques",
      "Ignoring the acute abdomen — it's the most clinically important topic",
      "Not understanding ASA classification"
    ],
    studyApproach: "Focus on recognizing acute abdomen — it's the most clinically important. Practice wound closure on simulation models. Study ASA classification and preoperative assessment thoroughly."
  },

  "medical-ethics": {
    overview: "Ethics and law protect patients AND doctors. Knowing your legal obligations prevents malpractice.",
    priorities: [
      { topic: "Four ethical principles (autonomy, beneficence, non-maleficence, justice)", why: "Framework for every ethical decision.", level: "Critical" },
      { topic: "Informed consent", why: "Legal requirement for every procedure — breaks down if not obtained.", level: "Critical" },
      { topic: "Confidentiality and its limits", why: "Infectious disease reporting, court orders, danger to self/others.", level: "High" },
      { topic: "End-of-life decisions", why: "Euthanasia, DNR, palliative care — difficult but essential.", level: "High" },
    ],
    keyConcepts: [
      "ABNJ: Autonomy, Beneficence, Non-maleficence, Justice",
      "Informed consent requires: information, understanding, voluntariness, capacity",
      "Confidentiality can be broken: reporting, court order, danger to self/others"
    ],
    examFocus: "Written exam + ethics case analysis. Application-based, not memorization.",
    clinicalRelevance: "Every patient encounter has an ethical dimension. Euthanasia decisions, resource allocation, confidentiality breaches all require ethical reasoning.",
    commonMistakes: [
      "Not studying case-based scenarios",
      "Not knowing the Bosnian legal framework",
      "Treating ethics as unimportant"
    ],
    studyApproach: "Study case-based scenarios. Know the Bosnian legal framework for patient rights. Practice arguing both sides of ethical dilemmas."
  },

  "medical-statistics": {
    overview: "Biostatistics lets you critically evaluate research, design studies, and make evidence-based clinical decisions.",
    priorities: [
      { topic: "Sensitivity, specificity, predictive values", why: "Screening test interpretation — tested in every clinical year.", level: "Critical" },
      { topic: "Study designs (RCT, cohort, case-control)", why: "Evidence-based medicine hierarchy — understanding levels of evidence.", level: "Critical" },
      { topic: "Hypothesis testing (p-value, confidence intervals)", why: "Reading and interpreting medical research.", level: "High" },
      { topic: "Epidemiological measures (incidence, prevalence, RR, OR)", why: "Public health, disease surveillance, risk assessment.", level: "High" },
    ],
    keyConcepts: [
      "Sensitivity = deal with positives (true detection rate)",
      "Specificity = deal with negatives (true exclusion rate)",
      "PPV depends on disease prevalence",
      "RCTs are the gold standard for treatment evidence",
      "NNT = 1/ARR — practical clinical measure"
    ],
    examFocus: "Written exam + calculation problems. Practice sensitivity/specificity calculations — always on exams.",
    clinicalRelevance: "When a screening test comes back, you need to understand what it means in context of disease prevalence. When reading a drug study, you need to know if results are clinically meaningful.",
    commonMistakes: [
      "Not practicing calculations",
      "Confusing sensitivity with specificity",
      "Not understanding what p-value actually means"
    ],
    studyApproach: "Practice calculations — sensitivity/specificity problems are always on exams. Work through real medical study examples. Understand the concepts, not just the formulas."
  },
};

// ─── Subjects without detailed guides — provide minimal guidance ────────────

const DEFAULT_GUIDE = {
  overview: "This subject builds on foundational knowledge from Years 1-3 and applies it to clinical practice. Focus on understanding mechanisms and clinical applications.",
  priorities: [
    { topic: "Core clinical concepts", why: "The foundation for your clinical reasoning.", level: "Critical" },
    { topic: "Disease mechanisms and management", why: "Understanding WHY and HOW to treat.", level: "High" },
    { topic: "Clinical skills and procedures", why: "Hands-on competence for patient care.", level: "High" },
  ],
  keyConcepts: [
    "Understand the mechanisms behind clinical conditions",
    "Connect basic science to clinical practice",
    "Apply evidence-based guidelines"
  ],
  examFocus: "Focus on clinical correlations and management principles. Practice with clinical cases.",
  clinicalRelevance: "This subject directly prepares you for patient care in your chosen specialty.",
  commonMistakes: [
    "Not connecting basic science to clinical application",
    "Memorizing without understanding",
    "Not practicing clinical skills"
  ],
  studyApproach: "Use case-based learning. Study clinical guidelines. Practice with clinical scenarios. Connect every concept to patient care."
};

// Fill in subjects without specific guides
export function getEducationalGuide(subjectId) {
  return EDUCATIONAL_GUIDE[subjectId] || DEFAULT_GUIDE;
}
