// ═══════════════════════════════════════════════════════════════════════════════
// Faculty of Dentistry — Educational Guides per Subject
// ═══════════════════════════════════════════════════════════════════════════════

export const DENTISTRY_EDUCATION = {
  // ─── YEAR 1 ─────────────────────────────────────────────────────────────
  'general-anatomy': {
    overview: 'Comprehensive study of human body structure, essential for understanding dental anatomy and oral function.',
    keyConcepts: [
      'Gross anatomy of head, neck, and oral cavity',
      'Musculoskeletal system with focus on masticatory muscles',
      'Cardiovascular and lymphatic systems of the head and neck',
      'Nervous system — cranial nerves and their dental relevance',
      'Embryology of the oral and maxillofacial region'
    ],
    studyTips: [
      'Use 3D anatomy apps (Complete Anatomy, Visible Body) for spatial understanding',
      'Create labeled diagrams of head and neck cross-sections',
      'Study in groups using anatomical models and cadaver prosections',
      'Focus on clinical correlations — anatomy of anesthesia injection sites',
      'Use Mnemonics for cranial nerve functions (Some Say Marry Money…)',
      'Practice palpation on yourself to understand muscle and bone landmarks'
    ],
    commonMistakes: [
      'Confusing the innervation of different facial muscles',
      'Mixing up the branches of the external carotid artery in the head/neck',
      'Neglecting lymphatic drainage patterns relevant to oral infections',
      'Not correlating anatomy with clinical procedures (nerve blocks, landmarks)'
    ],
    examTips: 'Practical exams are critical — use every lab session. Theory exams love asking about clinical correlations. Label every structure on diagrams from memory.'
  },

  'general-chemistry': {
    overview: 'Foundational chemistry principles necessary for understanding dental materials, pharmacology, and oral biochemistry.',
    keyConcepts: [
      'Atomic structure and chemical bonding',
      'Acid-base chemistry and buffer systems (saliva pH)',
      'Thermodynamics and chemical equilibrium',
      'Kinetics and reaction rates',
      'Solutions, electrolytes, and colligative properties'
    ],
    studyTips: [
      'Practice stoichiometry problems daily — they compound quickly',
      'Relate every concept to dentistry: acid-base → dental erosion, buffers → saliva',
      'Use molecular model kits for 3D visualization of bonding',
      'Create a formula sheet and practice using it, not just memorizing',
      'Work through practice problems before looking at solutions'
    ],
    commonMistakes: [
      'Confusing intermolecular forces and their effects on properties',
      'Calculation errors in pH and buffer capacity problems',
      'Not understanding the clinical relevance of acid-base balance in oral health'
    ],
    examTips: 'Calculations are always tested. Show all work. Relate theoretical concepts to dental applications — examiners reward clinical context.'
  },

  'mathematics-pharmacy': {
    overview: 'Essential mathematical skills for pharmacokinetics, statistical analysis, and pharmaceutical calculations.',
    keyConcepts: [
      'Calculus (derivatives, integrals) for pharmacokinetic modeling',
      'Statistics and probability for clinical trial analysis',
      'Differential equations for drug concentration modeling',
      'Logarithmic and exponential functions',
      'Matrix algebra for multi-variable analysis'
    ],
    studyTips: [
      'Practice calculations daily — mathematics is cumulative',
      'Relate math concepts to pharmacy: calculus → drug levels over time',
      'Use online tools (Wolfram Alpha, Desmos) to visualize functions',
      'Create a formula reference card and test yourself regularly',
      'Work through pharmacy-specific word problems'
    ],
    commonMistakes: [
      'Unit conversion errors in pharmaceutical calculations',
      'Misapplying logarithmic functions in pharmacokinetic equations',
      'Forgetting to apply dimensional analysis as a check'
    ],
    examTips: 'Always show your work and include units in every calculation. Pharmacy math questions reward systematic approaches.'
  },

  'physics-pharmacy': {
    overview: 'Physical principles underlying dental equipment, imaging technologies, and material properties.',
    keyConcepts: [
      'Optics — light, lasers in dental surgery, fiber optics',
      'Radiology physics — X-ray production and image formation',
      'Electromagnetism — electrosurgery, magnetic attachments',
      'Acoustics — ultrasonic scalers',
      'Thermodynamics — sterilization and material behavior'
    ],
    studyTips: [
      'Focus on clinical applications of each physics principle',
      'Practice calculating radiation doses and exposure parameters',
      'Use visual aids for wave behavior and electromagnetic spectrum',
      'Connect laser physics to clinical laser dentistry applications',
      'Relate ultrasonic principles to periodontal debridement'
    ],
    commonMistakes: [
      'Confusing X-ray physics concepts (kVp, mA, exposure time)',
      'Misunderstanding laser classification and safety parameters',
      'Not connecting physics principles to clinical equipment operation'
    ],
    examTips: 'Clinical application questions are common. Always relate physics to dental practice scenarios. Know your radiation safety calculations cold.'
  },

  'organic-chemistry-i': {
    overview: 'Carbon chemistry fundamentals essential for understanding dental materials, biomaterials, and drug design.',
    keyConcepts: [
      'Functional groups and nomenclature',
      'Stereochemistry and chirality',
      'Reaction mechanisms (SN1, SN2, E1, E2)',
      'Aromatic chemistry relevant to resin monomers',
      'Spectroscopy basics for structural identification'
    ],
    studyTips: [
      'Draw mechanisms repeatedly until they become second nature',
      'Use molecular model kits for stereochemistry visualization',
      'Create reaction maps linking functional groups to dental applications (BPA in resins, methacrylates)',
      'Practice retrosynthesis problems regularly',
      'Study with a group to discuss different reaction mechanisms'
    ],
    commonMistakes: [
      'Confusing SN1 vs SN2 mechanisms and their stereochemical outcomes',
      'Misidentifying chirality centers',
      'Not understanding the relationship between structure and reactivity'
    ],
    examTips: 'Mechanism questions require arrow-pushing. Practice naming compounds — nomenclature is always tested. Relate organic chemistry to dental biomaterials.'
  },

  'latin-greek-pharmacy': {
    overview: 'Medical terminology foundations for understanding pharmaceutical nomenclature, prescriptions, and anatomical terms.',
    keyConcepts: [
      'Latin and Greek roots for anatomical and pharmaceutical terms',
      'Prescription abbreviations and Latin phrases',
      'Drug nomenclature: generic, trade, and chemical names',
      'Medical terminology construction and deconstruction',
      'International Nonproprietary Names (INN) system'
    ],
    studyTips: [
      'Create flashcards for Latin/Greek roots and their English meanings',
      'Practice reading and writing prescriptions using correct abbreviations',
      'Build medical vocabulary by combining root words systematically',
      'Study prescription labels from actual pharmacies',
      'Group related terms by body system or drug class'
    ],
    commonMistakes: [
      'Confusing similar-looking abbreviations (e.g., OD vs OU)',
      'Incorrectly combining prefixes, roots, and suffixes',
      'Using outdated Latin terminology in modern prescriptions'
    ],
    examTips: 'Terminology exams are straightforward with preparation. Build vocabulary incrementally. Practice writing prescriptions — it appears on clinical exams.'
  },

  // ─── YEAR 2 ─────────────────────────────────────────────────────────────
  'human-anatomy-head-neck': {
    overview: 'Detailed anatomy of the head and neck region with direct clinical applications in dentistry and oral surgery.',
    keyConcepts: [
      'Infratemporal fossa and pterygopalatine fossa anatomy',
      'Temporomandibular joint structure and function',
      'Oral cavity floor, tongue, and pharyngeal anatomy',
      'Blood supply: external carotid branches in the face',
      'Innervation: trigeminal nerve branches and dental anesthesia'
    ],
    studyTips: [
      'Study with cadaver specimens or high-quality prosections if available',
      'Create detailed cross-sectional drawings at different levels of the head/neck',
      'Practice nerve block injection landmarks on anatomical models',
      'Review imaging (CT, MRI) to correlate anatomy with radiological appearance',
      'Focus intensely on the trigeminal nerve pathways'
    ],
    commonMistakes: [
      'Confusing the courses of maxillary and mandibular arteries',
      'Not understanding the 3D relationships within the pterygopalatine fossa',
      'Misidentifying nerve block injection landmarks'
    ],
    examTips: 'Practical identification exams require preparation with actual specimens. Clinical anesthesia questions are high-yield. Know every branch of the trigeminal nerve.'
  },

  'biochemistry': {
    overview: 'Molecular basis of life processes relevant to dental caries, periodontal disease, and oral metabolism.',
    keyConcepts: [
      'Carbohydrate metabolism and glycolysis (plaque biofilm energy)',
      'Lipid metabolism and cell membrane structure',
      'Protein structure and enzyme kinetics',
      'Vitamin and mineral metabolism (calcium, fluoride)',
      'DNA replication, transcription, and translation',
      'Metabolic regulation and hormonal control'
    ],
    studyTips: [
      'Draw metabolic pathways from memory repeatedly',
      'Focus on clinical correlations: vitamin deficiencies → oral manifestations',
      'Create mnemonics for enzyme names and pathways (citric acid cycle)',
      'Study the biochemistry of caries: sucrose metabolism, lactic acid production',
      'Review mineral metabolism — calcium, phosphorus, and fluoride biology'
    ],
    commonMistakes: [
      'Confusing similar metabolic pathways (glycogenesis vs gluconeogenesis)',
      'Not understanding the clinical significance of enzyme deficiencies',
      'Mixing up vitamin deficiency symptoms and oral manifestations'
    ],
    examTips: 'Metabolic pathways are always tested — draw them from memory. Clinical correlations are high-yield. Know the biochemistry of fluoride action and remineralization.'
  },

  'pharmaceutical-chemistry-i': {
    overview: 'Chemical foundations of drug design, structure-activity relationships, and pharmaceutical analysis.',
    keyConcepts: [
      'Drug classification and chemical naming',
      'Structure-activity relationships (SAR)',
      'Physicochemical properties affecting drug action',
      'Drug stability and degradation pathways',
      'Quality control methods in pharmaceutical analysis'
    ],
    studyTips: [
      'Learn drug classes by chemical structure, not just brand names',
      'Create SAR diagrams for major drug classes used in dentistry',
      'Practice quality control calculations and assays',
      'Study degradation pathways to understand storage requirements',
      'Use color-coded charts to organize drug classes by mechanism and structure'
    ],
    commonMistakes: [
      'Confusing generic and trade names',
      'Not understanding how chemical structure relates to pharmacological activity',
      'Misinterpreting stability data for storage conditions'
    ],
    examTips: 'SAR questions require understanding, not just memorization. Drug classification by chemical structure is always tested. Know stability concepts for practical pharmacy.'
  },

  'human-physiology': {
    overview: 'Body system functions essential for understanding how oral health integrates with systemic health.',
    keyConcepts: [
      'Cardiovascular physiology — blood pressure, circulation',
      'Renal physiology — fluid balance, drug excretion',
      'Nervous system physiology — pain pathways, autonomic control',
      'Endocrine system — hormonal regulation relevant to periodontal disease',
      'Gastrointestinal physiology — nutrient absorption, oral-gut axis',
      'Respiratory physiology — airway management during dental procedures'
    ],
    studyTips: [
      'Draw feedback loops and regulatory mechanisms for each system',
      'Create clinical correlations for each system: CVD and periodontal disease, diabetes and wound healing',
      'Study pharmacology of local anesthetics alongside nerve physiology',
      'Use flow diagrams for homeostatic mechanisms',
      'Practice explaining physiological concepts aloud to solidify understanding'
    ],
    commonMistakes: [
      'Confusing sympathetic vs parasympathetic effects on oral structures',
      'Not understanding how systemic diseases affect oral health',
      'Mixing up feedback mechanisms (positive vs negative)'
    ],
    examTips: 'Integration questions are common — how does the cardiovascular system affect wound healing after extraction? Know autonomic innervation of oral structures cold.'
  },

  'pharmaceutics-i': {
    overview: 'Principles of drug formulation, dosage form design, and pharmaceutical technology.',
    keyConcepts: [
      'Dosage forms: tablets, capsules, solutions, suspensions',
      'Pharmaceutical calculations (dilutions, concentrations)',
      'Flow properties of powders and granulation',
      'Tablet compression and coating technology',
      'Sterile products and aseptic technique',
      'Bioavailability and dissolution testing'
    ],
    studyTips: [
      'Practice pharmaceutical calculations until they are automatic',
      'Visit a pharmaceutical manufacturing facility if possible',
      'Create process flow charts for tablet and capsule manufacturing',
      'Study dissolution profiles and understand bioequivalence',
      'Practice compounding in the pharmacy laboratory'
    ],
    commonMistakes: [
      'Calculation errors in dilution and concentration problems',
      'Not understanding the impact of particle size on dissolution',
      'Confusing different tablet coating techniques and their purposes'
    ],
    examTips: 'Practical lab exams test compounding skills. Pharmaceutical calculations are always assessed. Know the advantages and disadvantages of each dosage form.'
  },

  // ─── YEAR 3 ─────────────────────────────────────────────────────────────
  'pharmacology-i': {
    overview: 'Fundamentals of drug action, pharmacokinetics, and autonomic pharmacology with dental applications.',
    keyConcepts: [
      'Pharmacokinetics: ADME (absorption, distribution, metabolism, excretion)',
      'Pharmacodynamics: dose-response relationships, receptors',
      'Autonomic nervous system pharmacology',
      'Local anesthetics — mechanisms and clinical use in dentistry',
      'Analgesics and anti-inflammatory drugs in dental pain management',
      'Drug interactions and contraindications in dental patients'
    ],
    studyTips: [
      'Learn drug mechanisms first, then classify by clinical use',
      'Create comparison tables for drug classes (NSAIDs, antibiotics, local anesthetics)',
      'Focus on dental pharmacology: lidocaine, articaine, ibuprofen, amoxicillin',
      'Study drug interactions common in dental practice (anticoagulants + NSAIDs)',
      'Use flashcards for drug names, mechanisms, and side effects'
    ],
    commonMistakes: [
      'Confusing local anesthetic agents and their onset/duration',
      'Not knowing contraindications for vasoconstrictors in dental anesthesia',
      'Mixing up drug metabolism pathways (CYP450 interactions)'
    ],
    examTips: 'Local anesthetics and analgesics are always heavily tested. Know drug interactions for dental patients on anticoagulants, bisphosphonates, and immunosuppressants.'
  },

  'microbiology-immunology': {
    overview: 'Microbial pathogens and immune responses relevant to oral infections, periodontal disease, and infection control.',
    keyConcepts: [
      'Oral microbiome: commensal vs pathogenic bacteria',
      'Dental caries microbiology (S. mutans, lactobacilli)',
      'Periodontal pathogen biofilms (P. gingivalis, T. denticola)',
      'Innate and adaptive immune responses in oral tissues',
      'HIV/AIDS and oral manifestations — infection control protocols',
      'Antibiotic resistance and stewardship in dental practice'
    ],
    studyTips: [
      'Create microbial profiles for oral diseases (caries, periodontitis, candidiasis)',
      'Study infection control protocols in detail — this is heavily tested',
      'Understand biofilm formation and disruption strategies',
      'Learn antibiotic mechanisms and resistance patterns',
      'Correlate immune responses with oral disease progression'
    ],
    commonMistakes: [
      'Confusing the microbiology of caries vs periodontitis',
      'Not understanding biofilm vs planktonic bacterial behavior',
      'Misapplying antibiotic prophylaxis guidelines'
    ],
    examTips: 'Infection control is always on the exam. Antibiotic prophylaxis protocols are critical for dental practice. Know the oral microbiome shift from health to disease.'
  },

  'medicinal-chemistry': {
    overview: 'Chemical design and optimization of therapeutic agents, with emphasis on dental pharmacology.',
    keyConcepts: [
      'Drug design principles and lead optimization',
      'Pharmacophore identification and SAR analysis',
      'Local anesthetic chemistry (ester vs amide structures)',
      'Analgesic and anti-inflammatory drug design',
      'Antimicrobial agent design and resistance',
      'Prodrug design and bioreversible groups'
    ],
    studyTips: [
      'Focus on structural classes used in dentistry: local anesthetics, NSAIDs, antibiotics',
      'Draw SAR diagrams for major drug classes and annotate activity changes',
      'Understand prodrug concepts — codeine → morphine, enalapril → enalaprilat',
      'Create comparison charts of drug classes by chemical structure',
      'Practice identifying pharmacophoric groups in drug molecules'
    ],
    commonMistakes: [
      'Not connecting chemical structure to pharmacological activity',
      'Confusing ester and amide local anesthetic structures and properties',
      'Overlooking the importance of stereochemistry in drug activity'
    ],
    examTips: 'SAR questions are always tested. Focus on local anesthetic and analgesic structures. Know the differences between ester and amide local anesthetics structurally and clinically.'
  },

  'pharmaceutical-analysis': {
    overview: 'Analytical methods for drug identification, purity testing, and quality assurance in pharmaceuticals.',
    keyConcepts: [
      'Spectrophotometry (UV-Vis) for drug quantification',
      'Chromatography (TLC, HPLC, GC) for drug separation and analysis',
      'Titration methods for pharmaceutical assays',
      'Dissolution testing and bioavailability assessment',
      'Stability testing and shelf-life determination',
      'Pharmacopoeial standards and quality control'
    ],
    studyTips: [
      'Practice lab techniques hands-on whenever possible',
      'Create a decision tree for selecting analytical methods based on drug properties',
      'Master chromatography principles — retention factor, resolution, efficiency',
      'Practice calculation problems for assay results',
      'Study pharmacopoeial monographs to understand quality standards'
    ],
    commonMistakes: [
      'Choosing the wrong analytical technique for a given drug',
      'Calculation errors in chromatography problems (Rf, retention time)',
      'Not understanding method validation parameters'
    ],
    examTips: 'Practical lab technique is always assessed. Know when to use each analytical method. Chromatography calculations are common — practice them thoroughly.'
  },

  'pharmaceutics-ii': {
    overview: 'Advanced drug delivery systems, biopharmaceutics, and formulation science.',
    keyConcepts: [
      'Biopharmaceutics: drug absorption and bioavailability',
      'Controlled and sustained release drug delivery',
      'Transdermal and mucosal drug delivery systems',
      'Nanoparticle-based drug delivery',
      'Liposomes and lipid-based delivery systems',
      'In vitro-in vivo correlation (IVIVC)'
    ],
    studyTips: [
      'Compare traditional vs novel drug delivery systems systematically',
      'Study dental applications of advanced delivery systems (periodontal gels, local antibiotic delivery)',
      'Create comparison charts for drug delivery technologies',
      'Understand pharmacokinetic profiles of different delivery systems',
      'Review FDA guidelines for bioequivalence studies'
    ],
    commonMistakes: [
      'Confusing different controlled-release mechanisms',
      'Not understanding the clinical advantages of advanced delivery systems',
      'Misinterpreting dissolution and bioavailability data'
    ],
    examTips: 'Comparison questions between drug delivery systems are common. Know clinical applications of novel delivery systems in dentistry (e.g., minocycline microspheres for periodontitis).'
  },

  'pharmacognosy': {
    overview: 'Natural product chemistry — medicinal plants and natural sources of pharmaceuticals.',
    keyConcepts: [
      'Classification of natural products (terpenoids, alkaloids, glycosides)',
      'Extraction and isolation techniques',
      'Quality control of herbal medicines',
      'Natural products with oral health applications',
      'Traditional medicine and evidence-based validation',
      'Drug interactions between herbal and conventional medicines'
    ],
    studyTips: [
      'Create plant-drug-source-action tables for major natural products',
      'Study extraction techniques and their applications',
      'Focus on natural products used in oral care (tea tree oil, aloe vera, propolis)',
      'Learn to evaluate the evidence for herbal medicine claims',
      'Understand regulatory frameworks for herbal products'
    ],
    commonMistakes: [
      'Overgeneralizing the safety of natural products',
      'Not recognizing important drug-herb interactions',
      'Confusing different extraction methods and their suitable compounds'
    ],
    examTips: 'Know major natural product drug sources and their therapeutic uses. Herbal drug interactions with conventional medicines are frequently tested. Focus on oral health applications.'
  },

  // ─── YEAR 4 ─────────────────────────────────────────────────────────────
  'pharmacology-ii': {
    overview: 'Advanced systemic pharmacology focusing on drugs used in medical conditions relevant to dental patients.',
    keyConcepts: [
      'Cardiovascular pharmacology — antihypertensives, anticoagulants',
      'CNS pharmacology — anxiolytics, analgesics for dental anxiety',
      'Antimicrobial chemotherapy — empiric therapy for odontogenic infections',
      'Endocrine pharmacology — diabetes management in dental patients',
      'Immunosuppressants and biologics — oral implications',
      'Emergency drugs — management of medical emergencies in dental office'
    ],
    studyTips: [
      'Focus on drugs that directly affect dental practice decisions',
      'Create a dental relevance index for each drug class',
      'Study medical emergency protocols and associated drug treatments',
      'Understand how systemic diseases and their medications affect dental management',
      'Practice case-based learning: which drugs to modify before dental surgery'
    ],
    commonMistakes: [
      'Not knowing when to defer dental treatment for patients on anticoagulants',
      'Mismanaging medical emergencies in the dental office',
      'Forgetting to consider drug interactions when prescribing dental medications'
    ],
    examTips: 'Clinical case questions are the primary exam format. Know which medications require treatment modification. Emergency drug protocols are always tested.'
  },

  'pharmaceutical-technology': {
    overview: 'Advanced manufacturing processes, quality assurance, and industrial pharmaceutical production.',
    keyConcepts: [
      'Industrial tablet manufacturing and quality control',
      'Aseptic manufacturing and sterility assurance',
      'Process validation and GMP compliance',
      'Analytical method validation',
      'Packaging and stability studies',
      'Scale-up and technology transfer'
    ],
    studyTips: [
      'Study GMP guidelines in detail — this is the foundation of pharmaceutical manufacturing',
      'Create process flow diagrams for major dosage form manufacturing',
      'Understand statistical quality control methods',
      'Review ICH guidelines for stability testing',
      'Visit pharmaceutical manufacturing facilities if possible'
    ],
    commonMistakes: [
      'Not understanding the regulatory requirements for GMP compliance',
      'Confusing different validation protocols (process, cleaning, analytical)',
      'Overlooking the importance of documentation in pharmaceutical manufacturing'
    ],
    examTips: 'GMP compliance questions are always tested. Process validation knowledge is critical for industry careers. Know the difference between quality control and quality assurance.'
  },

  'toxicology': {
    overview: 'Adverse effects of drugs and chemicals, with focus on dental materials, occupational hazards, and poisoning management.',
    keyConcepts: [
      'Acute vs chronic toxicity and dose-response relationships',
      'Dental material toxicology (mercury, bisphenol A, acrylic monomers)',
      'Occupational toxicology in dental practice (anesthetic gases, latex)',
      'Drug overdose management relevant to dental emergency care',
      'Carcinogenicity and mutagenicity testing',
      'Environmental toxicology and oral health'
    ],
    studyTips: [
      'Focus on dental material safety — mercury, BPA in composite resins, acrylics',
      'Study occupational safety protocols for dental practice environments',
      'Know emergency management for common poisonings encountered in dental settings',
      'Understand regulatory safety thresholds for dental materials',
      'Review Material Safety Data Sheets (SDS) for common dental materials'
    ],
    commonMistakes: [
      'Underestimating the toxicity of dental materials (mercury, formaldehyde)',
      'Not following proper occupational safety measures in the dental clinic',
      'Confusing acute vs chronic exposure effects'
    ],
    examTips: 'Dental material toxicology is unique to this program and heavily tested. Occupational safety protocols are essential for clinical practice. Know emergency management procedures.'
  },

  'clinical-pharmacy-patient-care': {
    overview: 'Patient-centered pharmacy practice including medication therapy management and clinical communication.',
    keyConcepts: [
      'Patient assessment and medication history taking',
      'Medication therapy management (MTM)',
      'Clinical communication and patient counseling',
      'Chronic disease management from pharmacy perspective',
      'Adverse drug reaction reporting and pharmacovigilance',
      'Interprofessional collaboration in healthcare'
    ],
    studyTips: [
      'Practice patient counseling sessions with standardized patients',
      'Create counseling templates for common dental medications',
      'Study motivational interviewing techniques',
      'Role-play difficult patient conversations',
      'Review real case studies of medication-related problems'
    ],
    commonMistakes: [
      'Using technical language instead of patient-friendly explanations',
      'Not conducting thorough medication reconciliation',
      'Failing to document patient counseling adequately'
    ],
    examTips: 'Practical counseling exams require clear, patient-friendly communication. Case-based questions test your ability to identify and resolve medication-related problems.'
  },

  'pharmacotherapy': {
    overview: 'Evidence-based drug therapy for diseases relevant to dental patients across body systems.',
    keyConcepts: [
      'Cardiovascular disease management — antiplatelets, anticoagulants',
      'Diabetes management — implications for dental surgery and healing',
      'Immunocompromised patients — infection risk and prophylaxis',
      'Pain management protocols — WHO pain ladder, dental-specific guidelines',
      'Antibiotic stewardship in odontogenic infections',
      'Geriatric pharmacotherapy — polypharmacy concerns'
    ],
    studyTips: [
      'Study treatment guidelines for major systemic diseases',
      'Create decision algorithms for drug therapy in dental patients',
      'Focus on drug modifications needed before dental procedures',
      'Practice case-based analysis of complex patients',
      'Review current clinical guidelines regularly'
    ],
    commonMistakes: [
      'Not knowing which medications require dose adjustment before dental procedures',
      'Mismanaging antibiotic therapy for odontogenic infections',
      'Forgetting to consider polypharmacy in elderly dental patients'
    ],
    examTips: 'Case-based questions dominate these exams. Know which medications affect dental management. Antibiotic prophylaxis and pain management are always high-yield.'
  },

  // ─── YEAR 5 ─────────────────────────────────────────────────────────────
  'hospital-community-pharmacy': {
    overview: 'Practical pharmacy experience in hospital and community settings, including dispensing, compounding, and patient care.',
    keyConcepts: [
      'Hospital pharmacy operations and clinical services',
      'Community pharmacy dispensing and patient counseling',
      'Compounding and sterile preparation',
      'Drug distribution systems (unit dose, automated dispensing)',
      'Pharmacy information systems and electronic prescribing',
      'Interprofessional practice and collaboration'
    ],
    studyTips: [
      'Maximize every clinical rotation — observe and participate actively',
      'Keep a log of all clinical experiences and reflections',
      'Practice compounding techniques until proficient',
      'Study hospital formulary systems and therapeutic committees',
      'Network with pharmacists across different practice settings'
    ],
    commonMistakes: [
      'Rushing through dispensing without proper accuracy checks',
      'Not utilizing clinical pharmacy services effectively',
      'Failing to communicate with other healthcare professionals'
    ],
    examTips: 'Practical exams test dispensing accuracy and compounding skills. Case-based clinical assessments are common. Reflective practice logs demonstrate professional growth.'
  },

  'pharmacovigilance-drug-safety': {
    overview: 'Monitoring, detecting, and managing adverse drug reactions and ensuring medication safety.',
    keyConcepts: [
      'Adverse drug reaction (ADR) classification and causality assessment',
      'Pharmacovigilance reporting systems (Yellow Card, FDA MedWatch)',
      'Risk-benefit analysis of medications',
      'Drug safety monitoring in special populations',
      'Medication error prevention and reporting',
      'Risk management plans and REMS programs'
    ],
    studyTips: [
      'Learn to use ADR causality assessment tools (WHO-UMC, Naranjo scale)',
      'Practice filling out ADR reporting forms',
      'Study real-world examples of drug safety actions (withdrawals, black box warnings)',
      'Understand post-marketing surveillance requirements',
      'Review recent drug safety alerts and their implications for practice'
    ],
    commonMistakes: [
      'Not reporting adverse drug reactions when encountered',
      'Confusing ADR causality categories',
      'Underestimating the importance of pharmacovigilance in dental practice'
    ],
    examTips: 'ADR reporting procedures are always tested. Know the causality assessment tools. Recent drug safety actions make excellent exam case studies.'
  },

  'pharmacy-ethics-law': {
    overview: 'Professional ethics, legal frameworks, and regulatory standards governing pharmacy practice.',
    keyConcepts: [
      'Pharmaceutical legislation and regulatory frameworks',
      'Professional ethics codes and ethical decision-making',
      'Controlled substance regulations and prescriptions',
      'Pharmacy licensure and scope of practice',
      'Patient confidentiality and data protection',
      'Liability and malpractice in pharmacy'
    ],
    studyTips: [
      'Study local and international pharmaceutical legislation',
      'Practice ethical case analysis using established frameworks',
      'Learn controlled substance scheduling and prescription requirements',
      'Review professional liability cases in pharmacy',
      'Stay updated on regulatory changes affecting pharmacy practice'
    ],
    commonMistakes: [
      'Not knowing controlled substance prescription requirements',
      'Confusing different ethical frameworks for decision-making',
      'Underestimating the legal requirements for pharmacy record-keeping'
    ],
    examTips: 'Controlled substance regulations are always heavily tested. Ethical dilemma scenarios require structured analysis. Know your local pharmaceutical legislation thoroughly.'
  },

  'bachelor-thesis-dentistry': {
    overview: 'Independent research project in dentistry involving literature review, methodology design, data collection, and thesis writing.',
    keyConcepts: [
      'Research methodology and study design',
      'Literature review and critical appraisal',
      'Data collection and statistical analysis',
      'Academic writing and referencing',
      'Ethics approval for research involving patients',
      'Thesis defense and presentation skills'
    ],
    studyTips: [
      'Choose a topic you are passionate about — you will spend months on it',
      'Meet with your supervisor regularly and follow their guidance',
      'Start your literature review early and organize references systematically',
      'Learn statistical software (SPSS, R) for data analysis',
      'Practice your thesis defense presentation multiple times'
    ],
    commonMistakes: [
      'Leaving the literature review until too late',
      'Poor time management during the research process',
      'Inadequate methodology section — unclear how data was collected'
    ],
    examTips: 'The thesis defense tests your understanding of your research and its clinical significance. Be prepared for methodological questions. Practice explaining your findings to non-specialists.'
  },

  'pharmacy-management-economics': {
    overview: 'Pharmacy business management, health economics, and pharmaceutical policy.',
    keyConcepts: [
      'Pharmacy business planning and financial management',
      'Health economics and pharmacoeconomics',
      'Insurance and reimbursement systems',
      'Pharmaceutical supply chain management',
      'Health technology assessment (HTA)',
      'Pharmaceutical policy and public health'
    ],
    studyTips: [
      'Study real pharmacy business plans and financial models',
      'Understand pharmacoeconomic evaluation methods (cost-benefit, cost-effectiveness)',
      'Review insurance reimbursement systems relevant to your practice setting',
      'Analyze pharmaceutical supply chain case studies',
      'Explore health policy documents and their impact on pharmacy practice'
    ],
    commonMistakes: [
      'Not understanding basic financial management for pharmacy operations',
      'Confusing different pharmacoeconomic evaluation methods',
      'Overlooking supply chain management in pharmaceutical distribution'
    ],
    examTips: 'Financial calculations and pharmacoeconomic comparisons are commonly tested. Case-based questions about pharmacy management scenarios are standard. Know the basics of health technology assessment.'
  }
};
