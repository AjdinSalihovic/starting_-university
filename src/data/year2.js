// ═══════════════════════════════════════════════════════════════════════════════
// YEAR 2 — Basic Medical Sciences
// ═══════════════════════════════════════════════════════════════════════════════

export const YEAR_2 = {
  year: 2,
  title: "Second Year",
  subtitle: "Basic Medical Sciences",
  description: "Deepens understanding of how the human body functions. Physiology and biochemistry bridge basic sciences to clinical medicine.",
  credits: 60,
  survivalTips: [
    "Physiology is the backbone of clinical medicine — study it as if you'll explain disease to a patient",
    "Biochemistry pathways are overwhelming — draw them on big paper and trace daily",
    "Microbiology is memorization-heavy — use mnemonics and group study",
    "Immunology connects to almost every disease — invest extra time here"
  ],
  milestones: [
    "Explain the cardiac cycle and blood pressure regulation from memory",
    "Draw all major metabolic pathways from memory",
    "Identify bacteria by Gram stain morphology",
    "Explain how immune responses protect against infection"
  ],
  careerRelevance: "Year 2 connects structure (anatomy) to function (physiology) and dysfunction (pathology). This year directly prepares you for pharmacology and pathology in Year 3.",
  subjects: [
    {
      id: "anatomy-2",
      name: "Human Anatomy II",
      nameLatin: "Anatomia Humana II",
      semester: 1, credits: 7,
      hours: { lecture: 50, practice: 70, lab: 20 },
      difficulty: 5, weeklyStudyHours: 10,
      whyItMatters: "Head, neck, and neuroanatomy are the hardest anatomy — and the most clinically critical. Cranial nerve testing and surgical approaches depend on this.",
      description: "Head and neck, neuroanatomy, and visceral organs. Advanced topographic and clinical anatomy.",
      topics: ["Head and neck: superficial and deep structures","Cranial nerves: anatomy, function, and clinical testing","Brain and spinal cord: gross anatomy","Meninges, ventricles, and cerebrospinal fluid","Blood supply of the brain","Eye and ear anatomy","Oral cavity and pharynx","Neck triangles and contents","Autonomic nervous system","Thoracic viscera: heart and lungs in detail","Abdominal viscera: GI tract, liver, pancreas, spleen","Kidneys and urinary tract","Male and female reproductive organs","Clinical correlations and surgical anatomy"],
      topicDetails: {
        "Cranial nerves: anatomy, function, and clinical testing": "12 cranial nerves: I Olfactory (smell), II Optic (vision), III Oculomotor (eye movement + pupil constriction), IV Trochlear (superior oblique), V Trigeminal (face sensation + mastication), VI Abducens (lateral rectus), VII Facial (face expression + taste anterior 2/3 tongue), VIII Vestibulocochlear (hearing + balance), IX Glossopharyngeal (taste posterior 1/3 + pharynx), X Vagus (parasympathetic to thoracic/abdominal organs + larynx), XI Accessory (SCM + trapezius), XII Hypoglossal (tongue movement).",
        "Brain and spinal cord: gross anatomy": "Cerebrum lobes, cerebellum (vermis + hemispheres), brainstem (midbrain, pons, medulla). Spinal tracts: ascending (dorsal column proprioception, spinothalamic pain/temp) and descending (corticospinal motor). Internal capsule. Basal ganglia circuitry.",
        "Blood supply of the brain": "Internal carotid (70%) + vertebral arteries (30%) → Circle of Willis. ACA (medial), MCA (lateral — most common stroke), PCA (occipital). Stroke syndromes correlate to artery territories.",
        "Meninges, ventricles, and cerebrospinal fluid": "Dura → arachnoid → pia. Subarachnoid space contains CSF. Ventricular system: lateral → 3rd → 4th → subarachnoid → arachnoid granulations → superior sagittal sinus. CSF: ~500mL/day, 150mL total volume, produced by choroid plexus."
      },
      diseases: ["Stroke (MCA territory most common)","Cranial nerve palsies: Bell's palsy (CN VII), trigeminal neuralgia (CN V)","Meningitis: bacterial vs viral","Subdural vs epidural hematoma","Cervical disc herniation","Cavernous sinus thrombosis"],
      highYieldFacts: ["MCA supplies lateral hemisphere — most strokes affect MCA territory","Bell's palsy = CN VII → entire ipsilateral face paralysis (UMN vs LMN distinction critical)","Epidural hematoma: middle meningeal artery → 'lucid interval'","Subdural hematoma: bridging veins → elderly/alcoholics, slow bleed","CSF normal: clear, colorless, protein 0.15-0.45 g/L, glucose 2.2-3.9 mmol/L"],
      mnemonics: [{ term: "Cranial nerves", mnemonic: "Oh Oh Oh To Touch And Feel Very Good Velvet — Heaven (I-XII: Olfactory, Optic, Oculomotor, Trochlear, Trigeminal, Abducens, Facial, Vestibulocochlear, Glossopharyngeal, Vagus, Accessory, Hypoglossal)" },{ term: "MCA branches", mnemonic: "MCA = 'Motor, Cortex, Aphasia' (motor cortex + Broca's/Wernicke's areas)" },{ term: "Spinal tracts", mnemonic: "DCML = Dorsal Column (fine touch, proprioception), ST = SpinoThermal (pain, temp), CorticoSPinal = motor (lateral = crossed, anterior = uncrossed)" }],
      practicalSkills: ["Test all 12 cranial nerves systematically","Perform neurological examination","Identify brain structures on cadaver/models","Read brain CT/MRI scans","Perform lumbar puncture on simulation models"],
      clinicalCorrelation: "Every neurological patient requires cranial nerve testing. Knowing neuroanatomy tells you WHERE the lesion is based on which nerves are affected.",
      studyTips: ["Use 3D brain apps (Brain Explorer, Visible Body) — neuroanatomy is spatial","Draw the Circle of Willis from memory repeatedly","Make cranial nerve flashcards with examination technique","Study stroke syndromes by artery territory — heavily tested"],
      onlineResources: [
        { name: "Neuroanatomy (Yale),", description: "Free Open Yale course" },
        { name: "Ninja Nerd Neurology", description: "Detailed neuroanatomy videos" }
      ],
      keyTextbooks: ["Gray's Anatomy (42nd Ed.)","Snell's Clinical Neuroanatomy","Rhoton's Cranial Anatomy"],
      prerequisites: ["anatomy-1"], relatedSubjects: ["neurology", "physiology"],
      examFormat: "Written exam + cadaver practical + neuroanatomy practical",
      color: "#E74C3C"
    },

    {
      id: "physiology",
      name: "Human Physiology",
      nameLatin: "Physiologia Humana",
      semester: 1, credits: 8,
      hours: { lecture: 60, practice: 40, lab: 30 },
      difficulty: 5, weeklyStudyHours: 10,
      whyItMatters: "Physiology IS clinical medicine in disguise. Every disease is a disruption of normal physiology. Heart failure = failed cardiac physiology. Diabetes = failed endocrine physiology. Master this and pathology/pharmacology become easy.",
      description: "Functions of the human body at organ system level. Membrane potentials, electrophysiology, and regulation of each organ system.",
      topics: ["Cell physiology: membrane potential, ion channels","Nerve and muscle physiology","Synaptic transmission","Cardiovascular physiology: cardiac cycle, hemodynamics","Blood pressure regulation","Respiratory physiology: ventilation, gas exchange","Renal physiology: glomerular filtration, tubular function","Acid-base balance","Gastrointestinal physiology: secretion, motility, absorption","Endocrine physiology: hormonal regulation","Reproductive physiology","Nervous system physiology: sensory, motor, autonomic","Thermoregulation","Exercise physiology"],
      topicDetails: {
        "Cell physiology: membrane potential, ion channels": "Resting membrane potential: -70mV (mainly K+ equilibrium). Goldman equation. Voltage-gated Na+, K+, Ca2+ channels. Graded potentials vs action potentials. Refractory periods.",
        "Cardiovascular physiology: cardiac cycle, hemodynamics": "Cardiac cycle: isovolumetric contraction → ejection → isovolumetric relaxation → filling. S1 (AV valves), S2 (semilunar valves). Frank-Starling mechanism. Cardiac output = HR × stroke volume. Fick principle.",
        "Blood pressure regulation": "BP = CO × TPR. Short-term: baroreceptor reflex. Long-term: RAAS (renin-angiotensin-aldosterone system), ADH, ANP. MAP = DBP + 1/3(SBP-DBP). Normal: 120/80 mmHg.",
        "Respiratory physiology: ventilation, gas exchange": "Boyle's law (ventilation mechanics). Tidal volume, vital capacity, FEV1. Compliance and surfactant. Alveolar gas equation. V/Q matching. Oxygen-hemoglobin dissociation curve (Bohr effect).",
        "Renal physiology: glomerular filtration, tubular function": "GFR ~125 mL/min = 180 L/day filtered. Tubular reabsorption: PCT (65%), Loop of Henle (countercurrent multiplier), DCT, collecting duct. ADH → water reabsorption (aquaporins). Aldosterone → Na+ reabsorption, K+ secretion. Juxtaglomerular apparatus.",
        "Acid-base balance": "Normal pH 7.35-7.45. Bicarbonate buffer: CO2 + H2O ⇌ H2CO3 ⇌ H+ + HCO3-. Respiratory compensation (minutes), renal compensation (days). Metabolic acidosis: Kussmaul breathing, diarrhea. Metabolic alkalosis: vomiting. Respiratory acidosis: COPD. Respiratory alkalosis: hyperventilation."
      },
      diseases: ["Heart failure (systolic vs diastolic)","Hypertension: primary (essential) vs secondary","COPD: air trapping, V/Q mismatch","Acute kidney injury vs chronic kidney disease","Diabetes insipidus (ADH deficiency/resistance)","SIADH (syndrome of inappropriate ADH)","Acid-base disorders: DKA, metabolic alkalosis from vomiting","Sickle cell crisis — vaso-occlusion from HbS polymerization"],
      highYieldFacts: ["CO = HR × SV (normal ~5 L/min)","Blood pressure = CO × TPR","GFR = 125 mL/min = 180 L/day (99% reabsorbed!)","O2-hemoglobin dissociation curve shifts RIGHT with: acidosis, high CO2, high temp, high 2,3-DPG (Bohr effect)","Frank-Starling: increased venous return → increased stroke volume","Normal ECG: P wave (atrial depolarization), QRS (ventricular depolarization), T wave (ventricular repolarization)"],
      mnemonics: [{ term: "SA node location", mnemonic: "SA node = 'Sinoatrial' = right atrium near SVC opening — the heart's pacemaker (60-100 bpm)" },{ term: "RAAS pathway", mnemonic: "Renin (from JG cells) → Angiotensinogen → Angiotensin I → (ACE in lungs) → Angiotensin II → vasoconstriction + aldosterone release" },{ term: "Renal tubule reabsorption", mnemonic: "PCT reabsorbs EVERYTHING (65%); Loop of Henle creates concentration gradient; DCT fine-tunes; Collecting duct responds to ADH/aldosterone" },{ term: "Acid-base interpretation", mnemonic: "ROME: Respiratory Opposite, Metabolic Equal (pH and CO2 opposite in respiratory; pH and HCO3 same direction in metabolic)" }],
      practicalSkills: ["Measure and interpret blood pressure","Perform and interpret ECG","Calculate GFR and renal clearance","Interpret acid-base blood gas results","Perform spirometry and interpret lung volumes"],
      clinicalCorrelation: "Every clinical specialty is applied physiology. Cardiology = cardiac physiology. Nephrology = renal physiology. Pulmonology = respiratory physiology. If you understand WHY the body does what it does, you can predict what happens when it fails.",
      studyTips: ["Draw diagrams for every mechanism — physiology is visual","Make comparison tables (systolic vs diastolic failure, Type 1 vs Type 2 diabetes)","Practice calculations (GFR, cardiac output, acid-base) until automatic","Study physiology in the context of disease — it makes the abstract concrete","Use Guyton diagrams — they're the gold standard"],
      onlineResources: [
        { name: "Osmosis Physiology", description: "Clear video explanations with great diagrams" },
        { name: "Ninja Nerd Physiology", description: "Detailed, free YouTube lectures" },
        { name: "Physeo", description: "Visual physiology education" }
      ],
      keyTextbooks: ["Guyton and Hall — Textbook of Medical Physiology","Ganong's Review of Medical Physiology","Boron & Boulpaep — Medical Physiology"],
      prerequisites: ["anatomy-1","medical-physics"],
      relatedSubjects: ["pathophysiology","pharmacology","internal-medicine"],
      examFormat: "Written exam (2 parts) + lab practicals (ECG, spirometry, acid-base)",
      color: "#3498DB"
    },

    {
      id: "biochemistry",
      name: "Medical Biochemistry",
      nameLatin: "Biochemia Medica",
      semester: 1, credits: 7,
      hours: { lecture: 50, practice: 40, lab: 30 },
      difficulty: 4, weeklyStudyHours: 8,
      whyItMatters: "Every metabolic disease, every enzyme deficiency, every drug target comes from biochemistry. Understanding metabolism explains diabetes, obesity, genetic diseases, and how drugs like statins work.",
      description: "Molecular basis of life processes. Metabolism of carbohydrates, lipids, proteins, and nucleic acids. Enzymes, bioenergetics, and molecular pathology.",
      topics: ["Water, proteins, and enzymes","Enzyme kinetics and regulation","Bioenergetics: ATP, thermodynamics","Glycolysis and gluconeogenesis","Citric acid cycle and oxidative phosphorylation","Pentose phosphate pathway","Glycogen metabolism","Lipid metabolism: fatty acid oxidation, synthesis","Ketone body metabolism","Cholesterol and lipoproteins","Amino acid catabolism and urea cycle","Nucleotide metabolism","Integration of metabolism","Molecular diagnostics basics","Clinical biochemistry: liver and kidney function tests"],
      topicDetails: {
        "Glycolysis and gluconeogenesis": "Glycolysis: glucose → 2 pyruvate, net 2 ATP + 2 NADH. Rate-limiting: PFK-1. Occurs in cytoplasm. Anaerobic = lactate. Gluconeogenesis: reverse pathway (not exact reverse!) in liver. Key bypass enzymes: pyruvate carboxylase, PEPCK, fructose-1,6-bisphosphatase, glucose-6-phosphatase.",
        "Citric acid cycle and oxidative phosphorylation": "Krebs cycle: acetyl-CoA → 2 CO2 + 3 NADH + FADH2 + GTP. Mitochondrial matrix. Rate-limiting: isocitrate dehydrogenase. ETC: Complex I-IV pump H+ → ATP synthase (Complex V) makes ATP. ~30-32 ATP per glucose. Uncouplers (DNP) = heat production.",
        "Lipid metabolism: fatty acid oxidation, synthesis": "β-oxidation: even-chain FAs → acetyl-CoA (mitochondria). Odd-chain produces propionyl-CoA → succinyl-CoA. Fatty acid synthesis: cytoplasm, uses malonyl-CoA, NADPH. Hormone-sensitive lipase (catecholamines activate, insulin inhibits).",
        "Cholesterol and lipoproteins": "HMG-CoA reductase = rate-limiting enzyme (statin target!). Lipoproteins: chylomicrons (dietary triglycerides), VLDL (endogenous TG), LDL ('bad' — delivers cholesterol to tissues), HDL ('good' — reverse cholesterol transport). Familial hypercholesterolemia.",
        "Integration of metabolism": "Fed state: insulin dominant, glucose oxidation, glycogen/fat synthesis. Fasted state: glucagon dominant, glycogenolysis → gluconeogenesis → ketogenesis. Starvation: ketone bodies become brain fuel. This integration is THE most tested biochemistry concept."
      },
      diseases: ["Diabetes mellitus: Type 1 (autoimmune β-cell destruction) vs Type 2 (insulin resistance)","Glycogen storage diseases (Von Gierke, Pompe, McArdle)","Phenylketonuria (PKU)","Galactosemia","Familial hypercholesterolemia (LDL receptor defect)","Maple syrup urine disease","Lactate acidosis","Obesity and metabolic syndrome"],
      highYieldFacts: ["Glycolysis net yield: 2 ATP + 2 NADH per glucose","Krebs cycle produces: 3 NADH + 1 FADH2 + 1 GTP per turn","Total ATP per glucose: ~30-32 (aerobic)","HMG-CoA reductase = target of statins (cholesterol synthesis)","Insulin: anabolic (builds glycogen, fat, protein); Glucagon: catabolic (breaks down)","The liver is the metabolic hub — gluconeogenesis, ketogenesis, urea cycle, cholesterol synthesis"],
      mnemonics: [{ term: "Glycolysis irreversible steps", mnemonic: "Hexokinase → PFK-1 → Pyruvate kinase (the 3 regulated enzymes)" },{ term: "Essential fatty acids", mnemonic: "Omega-3 and Omega-6 (Linoleic + Linolenic) — cannot be synthesized" },{ term: "Krebs cycle intermediates", mnemonic: "Citrate, Isocitrate, α-Ketoglutarate, Succinyl-CoA, Succinate, Fumarate, Malate, Oxaloacetate (CISko SFMO)" },{ term: "Lipoproteins by size", mnemonic: "Chylomicrons > VLDL > LDL > HDL (size decreases, protein % increases)" }],
      practicalSkills: ["Calculate enzyme kinetics (Vmax, Km)","Interpret clinical biochemistry lab panels","Perform spectrophotometry assays","Trace metabolic pathways and predict effects of enzyme deficiencies","Interpret liver and kidney function tests"],
      clinicalCorrelation: "Every blood test is clinical biochemistry. Troponin for heart attack, liver enzymes for hepatitis, HbA1c for diabetes control, creatinine for kidney function. Drug design targets enzymes — understanding kinetics explains drug mechanisms.",
      studyTips: ["Draw metabolic pathway maps on large paper — trace carbon atoms","Focus on regulation: what activates/inhibits each pathway","Practice clinical biochemistry problems","Study the integration of metabolism — fed vs fasted state","Make enzyme deficiency → disease flashcards"],
      onlineResources: [
        { name: "Khan Academy Biochemistry", description: "Comprehensive free biochemistry course" },
        { name: "Ninja Nerd Biochemistry", description: "Detailed YouTube lectures with diagrams" },
        { name: "Lehninger Companion Site", description: "Animations and practice problems" }
      ],
      keyTextbooks: ["Lehninger Principles of Biochemistry","Stryer Biochemistry","Marks' Basic Medical Biochemistry"],
      prerequisites: ["medical-chemistry","medical-biology"],
      relatedSubjects: ["pathophysiology","pharmacology","genetics"],
      examFormat: "Written exam (2 parts) + lab practicals",
      color: "#E67E22"
    },

    {
      id: "microbiology",
      name: "Microbiology and Parasitology",
      nameLatin: "Microbiologia et Parasitologia",
      semester: 2, credits: 6,
      hours: { lecture: 40, practice: 30, lab: 30 },
      difficulty: 4, weeklyStudyHours: 7,
      whyItMatters: "Infectious diseases remain a leading cause of death worldwide. This subject teaches you to identify pathogens, understand how they cause disease, and select appropriate antimicrobial therapy — skills you'll use daily.",
      description: "Medical microbiology: bacteria, viruses, fungi, and parasites that cause human disease. Immune responses, diagnostic methods, and antimicrobial therapy.",
      topics: ["Bacterial structure and classification","Bacterial genetics and resistance mechanisms","Bacterial pathogenesis and virulence factors","Gram-positive cocci","Gram-negative bacteria","Anaerobic bacteria","Mycobacteria","Chlamydiae, Rickettsiae, Mycoplasma","Viral structure and replication","DNA viruses: herpes, hepatitis B, HPV","RNA viruses: influenza, HIV, SARS-CoV-2","Medical mycology","Medical parasitology: protozoa and helminths","Immunology: innate and adaptive immunity","Vaccination principles","Antibiotic therapy and stewardship","Diagnostic microbiology"],
      topicDetails: {
        "Gram-positive cocci": "Staphylococcus (catalase+, coagulase+ = S. aureus; coagulase- = S. epidermidis). Streptococcus (catalase-, hemolysis: α=viridans, β=Group A pyogenes, β=Group B agalactiae). Pneumococcus (optochin-sensitive, bile-soluble). Key toxins: TSST-1, exfoliatin, hemolysins.",
        "Gram-negative bacteria": "Outer membrane with LPS (endotoxin). E. coli (UTI, traveler's diarrhea), Klebsiella (pneumonia in alcoholics), Pseudomonas (burns, CF patients), Neisseria (meningitis, gonorrhea), Salmonella, Shigella, Helicobacter pylori.",
        "DNA viruses: herpes, hepatitis B, HPV": "Herpes: VZV (chickenpox/shingles), HSV-1 (oral), HSV-2 (genital), EBV (mono, Burkitt's), CMV (transplant, congenital). Hepatitis B: DNA virus, hepatocellular carcinoma risk. HPV: cervical cancer (types 16,18), genital warts (types 6,11).",
        "RNA viruses: influenza, HIV, SARS-CoV-2": "Influenza: segmented RNA, antigenic drift (point mutations) vs shift (reassortment). HIV: retrovirus, CD4+ T cell destruction, HAART therapy. SARS-CoV-2: spike protein, ACE2 receptor, mRNA vaccines.",
        "Antibiotic therapy and stewardship": "Empiric vs targeted therapy. Cell wall inhibitors (β-lactams, vancomycin), protein synthesis inhibitors (macrolides, tetracyclines, aminoglycosides), DNA/RNA synthesis inhibitors (fluoroquinolones, rifampin). Resistance mechanisms: β-lactamases, altered targets, efflux pumps."
      },
      diseases: ["Pneumonia: community-acquired vs hospital-acquired","Tuberculosis: primary vs reactivation (upper lobes)","Meningitis: bacterial (Neisseria, Strep pneumo, Listeria in neonates)","HIV/AIDS: progression from acute to AIDS-defining illness","Hepatitis: A (fecal-oral), B (blood/body fluids), C (blood, chronic 70%)","Food poisoning: S. aureus toxin, C. perfringens, norovirus","Sexually transmitted infections: chlamydia, gonorrhea, syphilis","Malaria (Plasmodium falciparum most dangerous)"],
      highYieldFacts: ["Gram stain differentiates by cell wall: G+ = thick peptidoglycan (purple), G- = thin + outer membrane (pink)","S. aureus coagulase+ = pathogenic; coagulase- (Staph epi) = usually contamination","TB diagnosis: acid-fast bacilli (AFB) stain, Mantoux test, IGRA","HIV: CD4 count <200 = AIDS; viral load + CD4 to monitor treatment","MRSA = methicillin-resistant S. aureus (use vancomycin or linezolid)","Penicillin kills growing bacteria by inhibiting cell wall synthesis"],
      mnemonics: [{ term: "Gram-positive cocci", mnemonic: "Staph (clusters), Strep (chains). Staph = catalase+, Strep = catalase-" },{ term: "Beta-lactam antibiotics", mnemonic: "Penicillins, Cephalosporins, Carbapenems, Monobactams (all end in -penem or -cillin or -cillin)" },{ term: "HIV progression", mnemonic: "Acute (flu-like, high viral load) → Clinical latency (years, declining CD4) → AIDS (CD4 <200, opportunistic infections)" }],
      practicalSkills: ["Perform Gram stain and acid-fast stain","Set up antibiotic sensitivity testing (Kirby-Bauer)","Identify bacteria by colony morphology","Read and interpret serological test results","Perform basic parasitological examination"],
      clinicalCorrelation: "Every fever, every wound infection, every pneumonia requires microbiological thinking. Choosing the right antibiotic saves lives and prevents resistance. Understanding viral pathogenesis explains vaccine design.",
      studyTips: ["Group organisms by: Gram stain → shape → key features → diseases","Make organism cards: Gram stain, morphology, key toxins, diseases, treatment","Focus on the MOST common pathogens — don't try to memorize everything","Use the 'bug-drug' approach: pair each pathogen with its treatment","Practice Gram stain interpretation in the lab"],
      onlineResources: [
        { name: "Sketchy Microbiology", description: "Visual memory palace for microbiology (paid)" },
        { name: "Ninja Nerd Microbiology", description: "Free detailed lectures" },
        { name: "Microbe Online", description: "Quick reference for clinical microbiology" }
      ],
      keyTextbooks: ["Murray's Medical Microbiology","Jawetz Medical Microbiology","Robbins Basic Pathology (micro sections)"],
      prerequisites: ["medical-biology","immunology"],
      relatedSubjects: ["infectious-diseases","pharmacology"],
      examFormat: "Written exam + lab practical (Gram stain identification)",
      color: "#2ECC71"
    },

    {
      id: "immunology",
      name: "Immunology",
      nameLatin: "Immunologia",
      semester: 2, credits: 5,
      hours: { lecture: 35, practice: 25, lab: 20 },
      difficulty: 4, weeklyStudyHours: 6,
      whyItMatters: "Immunology connects to virtually every disease — autoimmune diseases, allergies, transplant rejection, cancer immunology, and infectious disease responses. Modern immunotherapy is revolutionizing cancer treatment.",
      description: "The immune system in health and disease. Innate and adaptive immunity, hypersensitivity reactions, autoimmune diseases, and transplantation immunology.",
      topics: ["Innate immunity: barriers, cells, complement","Antigens and antibodies","B cell biology and antibody production","T cell biology and cell-mediated immunity","Major histocompatibility complex (MHC)","Cytokines and immune regulation","Hypersensitivity reactions (Types I-IV)","Autoimmune diseases: mechanisms","Immunodeficiency: primary and secondary","Transplantation immunology","Tumor immunology","Immune responses to infection","Clinical immunology: allergy testing","Immunotherapy: monoclonal antibodies, CAR-T"],
      topicDetails: {
        "Hypersensitivity reactions (Types I-IV)": "Type I (immediate): IgE + mast cells → anaphylaxis, asthma, hay fever. Type II (cytotoxic): IgG/IgM against cell surface → hemolytic disease, Goodpasture's. Type III (immune complex): antigen-antibody deposits → SLE, serum sickness. Type IV (delayed/cell-mediated): T cell mediated → contact dermatitis, TB skin test, graft rejection.",
        "Antigens and antibodies": "Antigen: any molecule that triggers immune response. Epitope: smallest antigenic determinant. Antibody structure: 2 heavy + 2 light chains. IgG (most abundant, crosses placenta), IgM (first response, pentamer), IgA (mucosal surfaces, dimer), IgE (allergies, parasites), IgD (B cell signaling).",
        "MHC": "MHC I (all nucleated cells): presents endogenous antigens to CD8+ T cells. MHC II (APCs only): presents exogenous antigens to CD4+ T cells. MHC polymorphism = transplant incompatibility. HLA typing for organ matching."
      },
      diseases: ["Allergic diseases: asthma, hay fever, anaphylaxis (Type I)","Autoimmune diseases: RA (Type III), SLE, Type 1 DM, MS","HIV/AIDS: CD4+ T cell destruction → immunodeficiency","Severe combined immunodeficiency (SCID) — no T or B cells","Common variable immunodeficiency (CVID)","Graft rejection: hyperacute, acute, chronic"],
      highYieldFacts: ["4 Types of hypersensitivity: I=IgE, II=IgG/IgM on cells, III=immune complexes, IV=T cells","IgG is the only antibody to cross the placenta","MHC I → CD8+ T cells (cytotoxic); MHC II → CD4+ T cells (helper)","CD4 count <200/μL = AIDS definition","Autoimmune = loss of self-tolerance","Vaccines work by creating immunological memory without disease"],
      mnemonics: [{ term: "Hypersensitivity types", mnemonic: "I = Immediate (IgE), II = Cellular (antibodies on cells), III = immune Complexes (deposited), IV = T-cell mediated (Delayed)" },{ term: "Immunoglobulin classes", mnemonic: "GAMED: IgG (most, crosses placenta), IgA (mucosa), IgM (first response, pentamer), IgE (allergy), IgD (B cell receptor)" }],
      practicalSkills: ["Perform ELISA testing","Interpret antibody titers","Perform skin prick testing for allergies","Identify immunodeficiency patterns in lab results","Set up flow cytometry for lymphocyte subsets"],
      clinicalCorrelation: "Immunology explains allergies, autoimmune diseases, transplant rejection, and why some people get infections more easily. Modern cancer immunotherapy (checkpoint inhibitors, CAR-T) is pure immunology.",
      studyTips: ["Draw the immune response cascade from antigen encounter to memory","Make comparison tables for hypersensitivity types — heavily tested","Understand MHC presentation — it's the key concept linking innate to adaptive","Study clinical cases of immune diseases to see theory in action"],
      onlineResources: [
        { name: "Janeway's Immunobiology (free online)", description: "The gold standard immunology textbook" },
        { name: "Ninja Nerd Immunology", description: "Detailed free YouTube lectures" }
      ],
      keyTextbooks: ["Janeway's Immunobiology","Abbas Cellular and Molecular Immunology","Roitt's Essential Immunology"],
      prerequisites: ["medical-biology"],
      relatedSubjects: ["pathology","microbiology","allergy/immunology rotations"],
      examFormat: "Written exam (MCQ + short answer)",
      color: "#9B59B6"
    },

    {
      id: "medical-psychology",
      name: "Medical Psychology",
      nameLatin: "Psychologia Medica",
      semester: 2, credits: 4,
      hours: { lecture: 30, practice: 20 },
      difficulty: 2, weeklyStudyHours: 3,
      whyItMatters: "Up to 30% of patients in primary care have psychological components to their symptoms. Understanding psychology helps you treat the whole patient, not just the disease.",
      description: "Psychological principles relevant to medical practice. Personality, motivation, stress, psychosomatic disorders, and psychological aspects of illness.",
      topics: ["Introduction to psychology for medical students","Perception, attention, memory, and learning","Emotion and motivation","Personality theories","Stress, coping, and adaptation","Psychosomatic medicine","Psychological aspects of chronic illness","Pain perception and management","Psychological assessment methods","Doctor-patient psychological interaction","Behavioral medicine","Health behavior change"],
      topicDetails: {
        "Stress, coping, and adaptation": "General Adaptation Syndrome (Selye): alarm → resistance → exhaustion. Lazarus transactional model: primary appraisal (threat?) → secondary appraisal (resources?) → coping. Problem-focused vs emotion-focused coping. Burnout syndrome in healthcare professionals."
      },
      diseases: ["Psychosomatic disorders: IBS, tension headache, fibromyalgia","Chronic pain syndrome","Adjustment disorders","Burnout syndrome","Somatoform disorders","Factitious disorder"],
      highYieldFacts: ["Psychosomatic = real physical symptoms caused by psychological factors","Stress activates HPA axis → cortisol → immune suppression","Chronic pain is subjective and doesn't always correlate with tissue damage","The biopsychosocial model (Engel): disease = biological + psychological + social factors","Placebo effect: up to 30% response rate in some conditions"],
      mnemonics: [{ term: "Coping mechanisms", mnemonic: "Problem-focused = change the situation; Emotion-focused = change how you feel about it" }],
      practicalSkills: ["Conduct psychological screening interviews","Use validated assessment tools (PHQ-9, GAD-7)","Apply stress management techniques","Recognize psychological red flags in clinical practice"],
      clinicalCorrelation: "Psychological factors affect every disease: stress worsens hypertension, depression worsens post-surgical recovery, anxiety amplifies pain. The doctor who understands psychology treats patients more effectively.",
      studyTips: ["This is one of the easier Year 2 subjects — don't neglect it, easy exam marks","Read case studies of psychosomatic conditions","Practice using screening questionnaires","Connect psychological concepts to clinical scenarios"],
      onlineResources: [
        { name: "Crash Course Psychology (YouTube)", description: "Engaging overview of psychology basics" }
      ],
      keyTextbooks: ["Introduction to Medical Psychology (Straub)","Psychology and Medicine (Sobel)"],
      prerequisites: [],
      relatedSubjects: ["psychiatry","medical-ethics"],
      examFormat: "Written exam + case analysis",
      color: "#E91E63"
    },

    {
      id: "medical-sociology",
      name: "Medical Sociology",
      nameLatin: "Sociologia Medica",
      semester: 2, credits: 3,
      hours: { lecture: 25, practice: 15 },
      difficulty: 1, weeklyStudyHours: 2,
      whyItMatters: "Social determinants of health (poverty, education, housing) have a greater impact on health outcomes than medical treatment. Understanding this makes you a more effective advocate for your patients.",
      description: "Social determinants of health, healthcare systems, medicalization of society, and the sociological perspective on health and illness.",
      topics: ["Sociology of health and illness","Social determinants of health","Socioeconomic status and health outcomes","Health inequalities in Bosnia and Herzegovina","The sick role and patient identity","Medicalization and social control","Healthcare systems: comparative analysis","Bosnian healthcare system structure","Health policy and public health","Cultural aspects of health and illness","Social epidemiology basics"],
      topicDetails: {
        "Health inequalities in Bosnia and Herzegovina": "Post-war healthcare challenges. Uneven access between urban (Tuzla, Sarajevo) and rural areas. Ethnic disparities in health outcomes. Brain drain of medical professionals. Aging population and chronic disease burden."
      },
      diseases: [],
      highYieldFacts: ["Social determinants account for ~60% of health outcomes","Poverty is the single greatest predictor of poor health","The 'sick role' (Parsons): legitimate exemption from social roles + obligation to seek treatment","Medicalization: treating normal human variation as disease (e.g., ADHD, menopause)","Health literacy affects patient compliance and outcomes"],
      mnemonics: [{ term: "Social determinants", mnemonic: "INTERSECT: Income, Neighborhood, Transportation, Education, Social support, Employment, Culture, Transportation" }],
      practicalSkills: ["Analyze social determinants in clinical cases","Navigate the Bosnian healthcare system","Counsel patients on lifestyle modification considering social factors"],
      clinicalCorrelation: "A doctor who doesn't understand social factors will prescribe expensive medications to patients who can't afford them, or recommend lifestyle changes impossible in their living situation.",
      studyTips: ["This is the easiest Year 2 subject — use it to build exam confidence","Focus on the Bosnian healthcare system specifics — they're exam favorites","Read about health inequality studies from BiH"],
      onlineResources: [
        { name: "WHO Social Determinants of Health", description: "Comprehensive WHO resource" }
      ],
      keyTextbooks: ["Medical Sociology (Cockerham)","The Social Medicine Reader"],
      prerequisites: [],
      relatedSubjects: ["public-health","medical-ethics"],
      examFormat: "Written exam + essay",
      color: "#795548"
    },

    {
      id: "genetics",
      name: "Medical Genetics",
      nameLatin: "Genetica Medica",
      semester: 2, credits: 5,
      hours: { lecture: 35, practice: 25, lab: 15 },
      difficulty: 3, weeklyStudyHours: 5,
      whyItMatters: "Genetics underpins rare diseases, cancer predisposition, pharmacogenomics, and prenatal diagnosis. As genetic testing becomes routine, every doctor needs genetic literacy.",
      description: "Human genetics applied to medicine. Genetic diseases, cytogenetics, molecular genetics, genetic counseling, and pharmacogenomics.",
      topics: ["Chromosomes and cytogenetics","Molecular genetics techniques (PCR, sequencing)","Mendelian disorders: autosomal dominant/recessive","X-linked disorders","Multifactorial diseases","Chromosomal disorders: trisomies, deletions","Genetic counseling and risk assessment","Prenatal diagnosis and screening","Cancer genetics","Pharmacogenomics","Gene therapy: principles and applications","Epigenetics and disease","Genetic databases and bioinformatics"],
      topicDetails: {
        "Cancer genetics": "Tumor suppressor genes (Rb, p53 — Knudson's two-hit hypothesis), oncogenes (gain-of-function, one hit sufficient), DNA repair genes (BRCA1/2, Lynch syndrome). Hallmarks of cancer from genetic perspective.",
        "Pharmacogenomics": "CYP450 enzyme polymorphisms (CYP2D6, CYP2C19) affect drug metabolism. Poor vs ultra-rapid metabolizers. Warfarin dosing based on VKORC1 genotype. Thiopurine methyltransferase (TPMT) and azathioprine toxicity."
      },
      diseases: ["Down syndrome (T21), Edwards (T18), Patau (T13)","Cystic fibrosis (CFTR mutation, AR)","Sickle cell disease (HBB gene, AR)","Huntington disease (HTT, AD, trinucleotide repeat)","Familial breast/ovarian cancer (BRCA1/2)","Marfan syndrome (FBN1, AD)","Hemophilia A (F8, XR)","Phenylketonuria (PAH gene, AR)"],
      highYieldFacts: ["Autosomal recessive: parents are carriers, 25% affected per pregnancy","X-linked: mainly males, no father-to-son transmission","Trinucleotide repeat expansion: anticipation (worsening in subsequent generations)","Pharmacogenomics: CYP2D6 poor metabolizers need lower doses","BRCA1/2 mutations: 60-80% lifetime breast cancer risk","Epigenetics: heritable changes WITHOUT DNA sequence change (methylation, histone modification)"],
      mnemonics: [{ term: "Trisomy syndromes", mnemonic: "T13 = Patau (palatal cleft), T18 = Edwards (clenched hands), T21 = Down (intellectual disability, flat facies)" },{ term: "X-linked recessive pattern", mnemonic: "No male-to-male transmission, carrier mothers, affected sons, affected grandfather through carrier daughter" }],
      practicalSkills: ["Read and interpret karyotypes","Perform pedigree analysis and genetic risk calculation","Use online genetic databases (OMIM, ClinVar)","Interpret genetic test results","Counsel families about genetic conditions"],
      clinicalCorrelation: "Genetic counseling is now part of routine prenatal care. Cancer genetics determines screening and prevention strategies. Pharmacogenomics is moving toward personalized medicine.",
      studyTips: ["Practice pedigree drawing and analysis — exam favorite","Work through Hardy-Weinberg calculation problems","Make disease → gene → inheritance pattern flashcards","Focus on the most common genetic conditions (Down, CF, sickle cell, Huntington)"],
      onlineResources: [
        { name: "OMIM (Online Mendelian Inheritance in Man)", description: "Complete genetic disease database" },
        { name: "Genetics Home Reference (NIH)", description: "Patient-friendly genetic information" }
      ],
      keyTextbooks: ["Thompson & Thompson Genetics in Medicine","Emery's Elements of Medical Genetics","Klug & Cummings — Concepts of Genetics"],
      prerequisites: ["medical-biology"],
      relatedSubjects: ["pathology","oncology","pediatrics"],
      examFormat: "Written exam + pedigree analysis + case studies",
      color: "#00BCD4"
    }
  ]
};
