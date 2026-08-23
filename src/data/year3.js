// ═══════════════════════════════════════════════════════════════════════════════
// YEAR 3 — Pathological Sciences & Propedeutics
// ═══════════════════════════════════════════════════════════════════════════════

export const YEAR_3 = {
  year: 3,
  title: "Third Year",
  subtitle: "Pathological Sciences & Propedeutics",
  description: "The pivotal year bridging basic sciences and clinical medicine. Students learn how diseases develop (pathology), how the body responds (pathophysiology), how drugs work (pharmacology), and how to examine patients (propedeutics).",
  credits: 60,
  survivalTips: [
    "Pathology is the biggest subject — start Robbins from Week 1, don't wait until exam time",
    "Pharmacology is a marathon, not a sprint — review drug classes weekly",
    "Propedeutics practicals ARE the exam — practice history-taking and examination on everyone you know",
    "This is the year medical school gets hard — form strong study groups and support each other",
    "The OSCE exam in propedeutics requires muscle memory — practice physical examination daily"
  ],
  milestones: [
    "Perform a complete history and physical examination",
    "Identify pathological changes on tissue slides",
    "Prescribe correct drugs for common conditions",
    "Calculate drug doses and infusions",
    "Interpret ECG and basic lab results",
    "Formulate differential diagnoses from clinical scenarios"
  ],
  careerRelevance: "Year 3 is the gateway to clinical medicine. Everything from this year forward builds on pathology (disease), pharmacology (treatment), and propedeutics (clinical skills). This is where you transition from scientist to clinician.",
  subjects: [
    {
      id: "pathology",
      name: "General Pathology",
      nameLatin: "Pathologia Generalis",
      semester: 1, credits: 8,
      hours: { lecture: 60, practice: 60, lab: 20 },
      difficulty: 5, weeklyStudyHours: 10,
      whyItMatters: "Pathology is THE subject that connects basic science to clinical medicine. Every disease you'll ever diagnose is explained by pathology. This is the language of disease.",
      description: "Fundamental mechanisms of disease. Cell injury, inflammation, tissue repair, neoplasia, and disorders of growth.",
      topics: ["Cellular adaptation to injury","Cell injury and cell death (necrosis, apoptosis)","Inflammation: acute and chronic","Immune-mediated tissue injury","Tissue repair and wound healing","Hemodynamic disorders: edema, thrombosis, embolism","Pathology of neoplasia: benign vs malignant","Carcinogenesis and tumor biology","Grading and staging of tumors","Genetic and developmental disorders","Infectious disease pathology","Disorders of metabolism","Laboratory diagnostics in pathology","Gross and microscopic pathology"],
      topicDetails: {
        "Cellular adaptation to injury": "Atrophy (decreased cell size), hypertrophy (increased size), hyperplasia (increased number), metaplasia (cell type change). Reversible vs irreversible injury. Morphological hallmarks: nuclear pyknosis → karyorrhexis → karyolysis.",
        "Inflammation: acute and chronic": "Acute: vascular dilation → neutrophil recruitment → edema. Cardinal signs: rubor (redness), calor (heat), tumor (swelling), dolor (pain), functio laesa (loss of function). Chronic: macrophages, lymphocytes, fibrosis, granuloma formation.",
        "Pathology of neoplasia: benign vs malignant": "Benign: well-differentiated, encapsulated, slow growth, no metastasis. Malignant: anaplasia, invasion, metastasis, neovascularization. Grading (differentiation) and staging (TNM system). Dysplasia as precursor.",
        "Thrombosis, embolism, infarction": "Virchow's triad: endothelial injury, stasis, hypercoagulability. Thrombus formation and propagation. Embolism types: pulmonary embolism (DVT → lung), arterial embolism (heart → brain). Infarction: red (venous, lung) vs white (arterial, heart, kidney)."
      },
      diseases: ["Myocardial infarction — coagulative necrosis of cardiac tissue","Stroke — ischemic (80%) vs hemorrhagic (20%)","Pulmonary embolism — leading preventable hospital death","Deep vein thrombosis (DVT)","Cancer — uncontrolled cell growth","Cirrhosis — end-stage liver fibrosis","Pneumonia — acute inflammation of lung tissue","Tuberculosis — granulomatous inflammation"],
      highYieldFacts: ["Necrosis = accidental cell death (bad); Apoptosis = programmed cell death (can be good)","Virchow's triad: Endothelial injury + Stasis + Hypercoagulability = Thrombosis","Granulomas = chronic inflammation (TB, sarcoidosis, foreign body)","Cancer grading: well-differentiated (G1) → poorly differentiated (G3-4)","TNM staging: Tumor size, Nodes involved, Metastasis — determines prognosis","Acute inflammation = neutrophils; Chronic inflammation = lymphocytes/macrophages"],
      mnemonics: [{ term: "Cardinal signs of inflammation", mnemonic: "Red Hot Swollen Painful and Useless (Rubor, Calor, Tumor, Dolor, Functio laesa)" },{ term: "Virchow's triad", mnemonic: "VEIN: Vascular injury, Endothelial dysfunction, Increased coagulability (stasis)" },{ term: "Necrosis types", mnemonic: "Coagulative (MI, kidney), Liquefactive (brain, abscess), Caseous (TB), Fat necrosis (pancreatitis), Fibrinoid (vasculitis), Gangrenous (dry=wet)" }],
      practicalSkills: ["Identify pathological changes on H&E stained slides","Gross examination of pathology specimens","Correlate clinical findings with pathological diagnosis","Staging and grading tumors","Perform basic autopsy examination"],
      clinicalCorrelation: "Pathology IS the diagnosis. Every biopsy result, every autopsy report, every lab value interpretation uses pathological concepts. Understanding neoplasia is essential for cancer care. Understanding thrombosis explains anticoagulation therapy.",
      studyTips: ["Use Robbins Review of Pathology — perfect for exam prep","Make flow charts for each disease mechanism","Focus on the BIG concepts: inflammation, neoplasia, thrombosis","Practice identifying tissue pathology under the microscope","Study one organ system at a time, integrating with clinical medicine"],
      onlineResources: [
        { name: "Pathoma (Dr. Sattar)", description: "The best pathology review resource" },
        { name: "Ninja Nerd Pathology", description: "Detailed free YouTube lectures" },
        { name: "Robbins Pathology Images", description: "Companion image database" }
      ],
      keyTextbooks: ["Robbins & Cotran — Pathologic Basis of Disease","Robbins Basic Pathology","Kumar — Basic Pathology"],
      prerequisites: ["histology","physiology"],
      relatedSubjects: ["pathophysiology","internal-medicine","surgery"],
      examFormat: "Written exam (MCQ + short answer) + histopathology practical (identify ~30 slides)",
      color: "#C0392B"
    },
    {
      id: "pathophysiology",
      name: "Pathophysiology",
      nameLatin: "Pathophysiologia",
      semester: 1, credits: 7,
      hours: { lecture: 50, practice: 40, lab: 20 },
      difficulty: 5, weeklyStudyHours: 8,
      whyItMatters: "Pathophysiology bridges the gap between 'what should happen' (physiology) and 'what does happen in disease.' It explains WHY patients have the symptoms they have.",
      description: "Functional changes in disease. How pathology disrupts normal physiology, organ system pathophysiology, and mechanisms of clinical signs and symptoms.",
      topics: ["Fever and thermoregulation disorders","Fluid and electrolyte imbalance","Acid-base disorders","Shock: types, pathophysiology, stages","Heart failure: systolic and diastolic","Hypertension pathophysiology","Arrhythmias: mechanisms","Respiratory failure","Acute respiratory distress syndrome","Acute and chronic kidney failure","Liver failure and jaundice","GI bleeding and acute abdomen pathophysiology","Anemia pathophysiology","Diabetes mellitus: types and mechanisms","Thyroid disorders","Autoimmune disease mechanisms","Sepsis pathophysiology","Cancer pathophysiology"],
      topicDetails: {
        "Shock: types, pathophysiology, stages": "Distributive (septic, anaphylactic), cardiogenic, hypovolemic, obstructive. Common pathway: inadequate tissue perfusion → cellular hypoxia → lactic acidosis → organ failure. Stages: compensated → decompensated → irreversible.",
        "Heart failure: systolic and diastolic": "Systolic (HFrEF): weakened contraction, reduced EF, dilated chambers. Diastolic (HFpEF): stiff ventricle, preserved EF, impaired filling. Compensatory mechanisms: RAAS activation, sympathetic activation, ventricular remodeling.",
        "Acid-base disorders": "Systematic approach: look at pH → CO2 → HCO3-. Compensation: respiratory (minutes) vs renal (days). Mixed disorders. Clinical examples: DKA (metabolic acidosis), COPD (respiratory acidosis), vomiting (metabolic alkalosis)."
      },
      diseases: ["Sepsis and septic shock","Heart failure (CHF)","Acute kidney injury (AKI)","Diabetic ketoacidosis (DKA)","COPD exacerbation","Hepatic encephalopathy","Diabetic ketoacidosis","Hyperosmolar hyperglycemic state (HHS)","Myxedema coma","Thyrotoxicosis"],
      highYieldFacts: ["Shock = inadequate tissue perfusion → organ failure","Heart failure: HFrEF = reduced ejection fraction (<40%), HFpEF = preserved (≥50%)","AKI: oliguric (<400mL/day) or non-oliguric; common causes: pre-renal, renal, post-renal","DKA: glucose >250 mg/dL + ketones + acidosis (pH <7.3) — Type 1 DM","Acidosis shifts K+ OUT of cells → hyperkalemia → cardiac arrhythmia risk","Jaundice: pre-hepatic (hemolysis), hepatic (liver disease), post-hepatic (bile duct obstruction)"],
      mnemonics: [{ term: "Shock types", mnemonic: "CHOD: Cardiogenic (heart failure), Hypovolemic (bleeding), Obstructive (PE, tamponade), Distributive (sepsis, anaphylaxis)" },{ term: "Acid-base approach", mnemonic: "WINTER's rule: Expected CO2 = 1.5 × HCO3 + 8 (±2)" },{ term: "Heart failure symptoms", mnemonic: "PULMONARY edema = left heart failure; PERIPHERAL edema = right heart failure" }],
      practicalSkills: ["Interpret arterial blood gases","Calculate anion gap","Identify acid-base disorders systematically","Manage fluid and electrolyte therapy","Recognize and manage shock patients"],
      clinicalCorrelation: "Pathophysiology explains WHY patients present with certain symptoms and signs. Understanding the mechanism lets you predict complications and choose targeted treatments.",
      studyTips: ["Use the systematic approach for every disease: cause → mechanism → manifestations → complications → treatment","Draw pathophysiology flowcharts","Practice acid-base calculations until automatic","Link every pathophysiology concept to a real clinical scenario"],
      onlineResources: [
        { name: "Pathoma", description: "Gold standard for pathophysiology review" },
        { name: "Ninja Nerd", description: "Detailed free lectures" }
      ],
      keyTextbooks: ["Ganong's Review (pathophysiology chapters)","Costanzo — Pathophysiology","Porth — Pathophysiology"],
      prerequisites: ["physiology","pathology"],
      relatedSubjects: ["pharmacology","internal-medicine","surgery"],
      examFormat: "Written exam (2 parts, case-based questions)",
      color: "#D35400"
    },
    {
      id: "pharmacology",
      name: "Pharmacology",
      nameLatin: "Pharmacologia",
      semester: 1, credits: 7,
      hours: { lecture: 50, practice: 40, lab: 20 },
      difficulty: 5, weeklyStudyHours: 8,
      whyItMatters: "Pharmacology is what you'll use every single day as a doctor. Every treatment decision involves choosing the right drug, at the right dose, for the right patient.",
      description: "Principles of drug action and rational drug therapy. Pharmacokinetics, pharmacodynamics, and major drug classes used in clinical medicine.",
      topics: ["General principles: drug nomenclature, routes of administration","Pharmacokinetics: absorption, distribution, metabolism, excretion","Pharmacodynamics: dose-response, receptors, signal transduction","Adverse drug reactions and drug interactions","Autonomic pharmacology: cholinergic and adrenergic drugs","Cardiovascular pharmacology: antiarrhythmics, antihypertensives","Diuretics","Drugs for heart failure","Antithrombotic therapy","CNS pharmacology: analgesics, sedatives, antipsychotics","Antidepressants and anxiolytics","Antiepileptic drugs","Antimicrobial agents","Anticancer drugs","Endocrine pharmacology: insulin, thyroid, corticosteroids","NSAIDs and anti-inflammatory drugs","Drug therapy in special populations"],
      topicDetails: {
        "Pharmacokinetics: absorption, distribution, metabolism, excretion": "ADME. Bioavailability (F). Volume of distribution (Vd). Half-life (t1/2). Clearance (CL). Loading dose vs maintenance dose. First-pass metabolism. Protein binding. Renal vs hepatic elimination.",
        "Pharmacodynamics: dose-response, receptors, signal transduction": "Dose-response curves. EC50, ED50, TD50, LD50. Therapeutic index (TD50/ED50) — wider = safer. Agonists (full, partial), antagonists (competitive, non-competitive). Receptor theory. Signal transduction cascades.",
        "Antimicrobial agents": "Empiric vs targeted therapy. Cell wall inhibitors (β-lactams, vancomycin), protein synthesis inhibitors (macrolides, aminoglycosides), DNA/RNA inhibitors (fluoroquinolones, rifampin). Spectrum: narrow vs broad. Resistance mechanisms."
      },
      diseases: [],
      highYieldFacts: ["Therapeutic index = LD50/ED50 — wider = safer drug","Bioavailability: IV = 100%, oral varies (first-pass metabolism)","Loading dose = Vd × target concentration; maintenance dose = CL × target concentration","ACE inhibitors end in '-pril', β-blockers end in '-olol', statins end in '-statin'","Renally cleared drugs need dose adjustment in kidney disease","QT prolongation risk: certain antibiotics, antipsychotics, antiarrhythmics"],
      mnemonics: [{ term: "Beta-blocker selectivity", mnemonic: "Metoprolol and Atenolol are β1-selective (heart); Propranolol is non-selective (blocks β1 + β2)" },{ term: "Antibiotic classes", mnemonic: "Cell Wall (β-lactams, vancomycin), Protein Synthesis (macrolides, tetracyclines, aminoglycosides), DNA (fluoroquinolones, metronidazole)" },{ term: "ACE inhibitor side effects", mnemonic: "HyperKalemia, cough (bradykinin), angioedema, teratogenic (renal agenesis)" },{ term: "NSAID side effects", mnemonic: "Peptic ulcer, renal failure, platelet dysfunction, bronchospasm in asthmatics" }],
      practicalSkills: ["Calculate drug doses and infusion rates","Perform prescription writing","Interpret drug interaction tables","Assess renal function for dose adjustment","Counsel patients on medication use"],
      clinicalCorrelation: "Every patient you treat will receive medications. Pharmacology knowledge prevents errors and saves lives. Understanding mechanisms lets you predict side effects and drug interactions.",
      studyTips: ["Group drugs by class, not by disease — learn the mechanism once, apply everywhere","Make drug cards: mechanism, indication, side effects, contraindications","Practice prescription writing — it's a clinical skill","Use flashcards for drug names and side effects","Focus on the TOP 20 most-used drug classes"],
      onlineResources: [
        { name: "Sketchy Pharmacology", description: "Visual memory palace for pharmacology (paid)" },
        { name: "Ninja Nerd Pharmacology", description: "Free detailed lectures" },
        { name: "Lecturio Pharmacology", description: "Structured video course" }
      ],
      keyTextbooks: ["Goodman & Gilman's","Katzung — Basic & Clinical Pharmacology","Rang & Dale's Pharmacology"],
      prerequisites: ["biochemistry","physiology"],
      relatedSubjects: ["internal-medicine","surgery","propedeutics-internal"],
      examFormat: "Written exam (2 parts) + prescription writing assessment",
      color: "#27AE60"
    },
    {
      id: "propedeutics-internal",
      name: "Propedeutics of Internal Medicine",
      nameLatin: "Propedeutica Medicinae Internae",
      semester: 2, credits: 6,
      hours: { lecture: 40, practice: 60 },
      difficulty: 4, weeklyStudyHours: 7,
      whyItMatters: "This is where you become a clinician. History-taking and physical examination are the FOUNDATION of clinical practice — before any test, before any imaging, the clinical assessment comes first.",
      description: "Introduction to clinical medicine. Patient history taking, physical examination techniques, clinical reasoning, and interpretation of basic investigations.",
      topics: ["The medical interview: structure and technique","Patient history taking: complete and focused","General physical examination","Examination of the cardiovascular system","Examination of the respiratory system","Examination of the abdomen","Examination of the nervous system","Examination of the musculoskeletal system","Examination of the skin","Examination of the eyes, ears, nose, throat","Vital signs and their clinical significance","Interpretation of ECG","Interpretation of chest X-ray","Common laboratory tests and their interpretation","Clinical reasoning and differential diagnosis","Medical documentation: admission notes, discharge summaries"],
      topicDetails: {
        "Examination of the cardiovascular system": "Inspection (JVP, apex beat, scars), palpation (apex beat location, thrills), percussion (not routine), auscultation (S1, S2, murmurs — timing, location, radiation, character, grade). Heart murmurs: systolic (AS, MR), diastolic (AR, MS). Murmur grading 1-6.",
        "Examination of the abdomen": "Inspection (scars, distension, visible peristalsis), auscultation (bowel sounds — listen FIRST!), percussion (liver span, shifting dullness for ascites), palpation (light then deep, liver, spleen, kidneys, aorta). Special signs: Murphy's, McBurney's, rebound tenderness.",
        "Interpretation of ECG": "Rate (300/no. large boxes), rhythm (regular? P waves before every QRS?), axis, intervals (PR 0.12-0.20s, QRS <0.12s, QTc <440ms), ST segment changes, T wave changes. Common abnormalities: AF, heart block, ST elevation/depression, bundle branch blocks."
      },
      diseases: ["All common internal medicine conditions diagnosed through clinical examination","ECG abnormalities: atrial fibrillation, MI, heart blocks, bundle branch blocks","Chest X-ray findings: pneumonia, pleural effusion, pneumothorax, heart failure","Abdominal examination findings in acute abdomen"],
      highYieldFacts: ["80% of diagnosis comes from history alone — before any examination","JVP height reflects right atrial pressure — elevated in heart failure, fluid overload","Apex beat displaced laterally = cardiomegaly (heart failure)","Murphy's sign (RUQ pain on inspiration) = acute cholecystitis","S3 gallop = heart failure; S4 gallop = stiff ventricle (hypertension)","Echocardiography is the gold standard for cardiac structure/function assessment"],
      mnemonics: [{ term: "Heart murmur timing", mnemonic: "Systolic between S1-S2 (AR flows back in diastole, MR flows back in systole — MR is systolic!)" },{ term: "ECG interpretation", mnemonic: "RATE RHYTHM AXIS INTERVALS MORPHOLOGY (RRAIM)" }],
      practicalSkills: ["Perform complete medical history taking","Perform systematic physical examination of all body systems","Interpret 12-lead ECG","Interpret chest X-ray","Write clinical notes (admission, progress, discharge)","Formulate differential diagnoses","Use clinical reasoning frameworks"],
      clinicalCorrelation: "This subject IS clinical medicine in miniature. The skills you learn here are exactly what you'll do on every ward round, in every clinic, for the rest of your career. The OSCE exam tests skills you'll use daily.",
      studyTips: ["Practice physical examination on EVERYONE — family, friends, classmates","Record yourself taking histories and review","Make systematic checklists for each examination","Practice ECG interpretation daily — start with normal, then add pathology","Study with standardized patient scenarios"],
      onlineResources: [
        { name: "Stanford Medicine 25", description: "Clinical skills video demonstrations" },
        { name: "Oxford Medical Education", description: "Examination technique guides" },
        { name: "ECG Library (Life in the Fast Lane)", description: "ECG interpretation practice" }
      ],
      keyTextbooks: ["Bates' Guide to Physical Examination","MacLeod's Clinical Examination","DeGowin's Diagnostic Examination"],
      prerequisites: ["anatomy-2","physiology","medical-latin"],
      relatedSubjects: ["internal-medicine","surgery"],
      examFormat: "Written exam + OSCE (Objective Structured Clinical Examination — 8-10 stations)",
      color: "#2980B9"
    },
    {
      id: "surgical-propedeutics",
      name: "Propedeutics of Surgery",
      nameLatin: "Propedeutica Chirurgiae",
      semester: 2, credits: 6,
      hours: { lecture: 40, practice: 50 },
      difficulty: 4, weeklyStudyHours: 6,
      whyItMatters: "Surgical emergencies kill quickly if unrecognized. This subject teaches you to assess surgical patients, recognize acute abdomen, and manage perioperative care.",
      description: "Introduction to surgical sciences. Surgical pathology, wound management, asepsis, anesthesia basics, and surgical examination skills.",
      topics: ["Principles of surgery: wound healing","Surgical infections and antibiotics","Fluid and electrolyte management in surgical patients","Surgical nutrition","Anesthesia: general and regional","Pain management in surgery","Preoperative assessment and risk evaluation","Postoperative care and complications","Wound classification and management","Hemorrhage, shock, and resuscitation","Sutures, staples, and wound closure","Surgical instruments and basic techniques","Emergency surgery: acute abdomen","Introduction to operative surgery"],
      topicDetails: {
        "Wound classification and management": "Clean (1-2% infection), Clean-contaminated (3-11%), Contaminated (10-17%), Dirty (>27%). Prophylactic antibiotics for clean-contaminated and above. Wound closure timing: primary, secondary, delayed primary.",
        "Preoperative assessment and risk evaluation": "ASA classification (I-VI). Cardiac risk: recent MI, unstable angina, decompensated heart failure = major risk. Pulmonary risk: COPD, smoking. Metabolic: diabetes, malnutrition. Medication review: anticoagulants, steroids, diabetes medications."
      },
      diseases: ["Acute abdomen: appendicitis, cholecystitis, bowel obstruction, perforated ulcer","Wound infections and surgical site infections","Postoperative complications: ileus, DVT/PE, pneumonia, wound dehiscence","Surgical shock: hemorrhagic, septic","Peritonitis: generalized vs localized"],
      highYieldFacts: ["Clean wounds: 1-2% infection rate; Dirty wounds: >27%","ASA classification: I (healthy) → VI (brain dead organ donor)","Most common cause of postoperative fever: atelectasis (day 1-2), UTI (day 3-5), wound infection (day 5-7)","Classify wounds: Clean, Clean-contaminated, Contaminated, Dirty","Prophylactic antibiotics: give within 1 hour before incision, stop within 24 hours post-op"],
      mnemonics: [{ term: "Post-op fever timing", mnemonic: "Wind (day 1-2: atelectasis), Water (day 3-5: UTI), Walking (day 5-7: DVT), Wound (day 5-7: infection), Wonder drugs (day 7+: drug fever)" }],
      practicalSkills: ["Perform surgical patient assessment","Suture and staple wounds (simulation)","Assess and manage wound infections","Evaluate surgical fitness (ASA classification)","Basic operating room skills: scrubbing, gowning, instrument handling"],
      clinicalCorrelation: "Every emergency department visit for abdominal pain requires surgical thinking. Recognizing the surgical abdomen saves lives. Even non-surgeons need to understand surgical principles for referral decisions.",
      studyTips: ["Focus on recognizing acute abdomen — it's the most clinically important topic","Practice wound closure techniques on simulation models","Study ASA classification and preoperative assessment thoroughly","Know when to refer to surgery — don't try to manage everything yourself"],
      onlineResources: [
        { name: "Surgical Recall", description: "Quick-reference surgical review book" },
        { name: "Oxford Handbook of Clinical Surgery", description: "Portable clinical reference" }
      ],
      keyTextbooks: ["Bailey & Love's Short Practice of Surgery","Schwartz's Principles of Surgery","Oxford Handbook of Clinical Surgery"],
      prerequisites: ["anatomy-1","anatomy-2"],
      relatedSubjects: ["surgery","internal-medicine"],
      examFormat: "Written exam + practical skills assessment (suture, wound management)",
      color: "#E67E22"
    },
    {
      id: "medical-ethics",
      name: "Medical Ethics and Law",
      nameLatin: "Ethica et Ius Medicum",
      semester: 2, credits: 4,
      hours: { lecture: 30, practice: 20 },
      difficulty: 2, weeklyStudyHours: 3,
      whyItMatters: "Ethics and law protect patients AND doctors. Knowing your legal obligations prevents malpractice. Understanding ethics helps you navigate impossible decisions.",
      description: "Ethical principles in medical practice, bioethics, medical law, patient rights, and professional conduct.",
      topics: ["Principles of medical ethics: autonomy, beneficence, non-maleficence, justice","Informed consent","Confidentiality and patient privacy","End-of-life decisions and euthanasia","Organ transplantation ethics","Reproductive ethics","Research ethics and clinical trials","Medical malpractice and liability","Patient rights legislation in BiH","Medical professional organizations","Ethics committees and consultation","Conflict of interest in medicine","Ethical dilemmas in clinical practice"],
      topicDetails: {},
      diseases: [],
      highYieldFacts: ["Four principles (Beauchamp & Childress): autonomy, beneficence, non-maleficence, justice","Informed consent requires: information, understanding, voluntariness, capacity","Confidentiality can be broken: infectious disease reporting, court order, imminent danger to self/others","In BiH: patient rights are regulated by entity-level laws (FBiH and RS have separate legislation)","Research ethics: Declaration of Helsinki, informed consent for research participation"],
      mnemonics: [{ term: "Four ethical principles", mnemonic: "ABNJ: Autonomy (patient choice), Beneficence (do good), Non-maleficence (do no harm), Justice (fairness)" }],
      practicalSkills: ["Navigate ethical dilemmas using structured frameworks","Obtain valid informed consent","Recognize and report ethical violations","Write ethical justification for clinical decisions"],
      clinicalCorrelation: "Every patient encounter has an ethical dimension. Euthanasia decisions, resource allocation, confidentiality breaches, and research participation all require ethical reasoning.",
      studyTips: ["Study case-based scenarios — ethics exams are application-based, not memorization","Know the Bosnian legal framework for patient rights","Practice arguing both sides of ethical dilemmas"],
      onlineResources: [
        { name: "Stanford Encyclopedia of Philosophy: Medical Ethics", description: "Comprehensive ethical analysis" }
      ],
      keyTextbooks: ["Beauchamp & Childress — Principles of Biomedical Ethics","Medical Ethics (Macer)"],
      prerequisites: [],
      relatedSubjects: ["forensic-medicine","psychiatry","medical-psychology"],
      examFormat: "Written exam + ethics case analysis",
      color: "#8E44AD"
    },
    {
      id: "medical-statistics",
      name: "Biostatistics and Epidemiology",
      nameLatin: "Biostatistica et Epidemiologia",
      semester: 2, credits: 4,
      hours: { lecture: 30, practice: 20, lab: 10 },
      difficulty: 3, weeklyStudyHours: 4,
      whyItMatters: "Every medical study uses statistics. Understanding biostatistics lets you critically evaluate research, design studies, and make evidence-based clinical decisions.",
      description: "Statistical methods in medicine, study design, epidemiological measures, and evidence-based medicine principles.",
      topics: ["Descriptive statistics","Probability distributions","Hypothesis testing: t-test, chi-square, ANOVA","Correlation and regression","Study design: cohort, case-control, cross-sectional","Clinical trials: RCTs","Epidemiological measures: incidence, prevalence, risk ratios","Screening tests: sensitivity, specificity, predictive values","Confounding and bias","Meta-analysis and systematic reviews","Evidence-based medicine: levels of evidence","Statistical software introduction"],
      topicDetails: {
        "Screening tests: sensitivity, specificity, predictive values": "Sensitivity = TP/(TP+FN) — ability to detect disease. Specificity = TN/(TN+FP) — ability to exclude disease. PPV = TP/(TP+FP) — probability disease is real if test positive. NPV = TN/(TN+FN) — probability healthy if test negative. ROC curve analysis."
      },
      diseases: [],
      highYieldFacts: ["Sensitivity = 'how many sick people does the test catch?' Specificity = 'how many healthy people does it correctly exclude?'","PPV increases with disease prevalence — same test performs differently in different populations","RCTs are the gold standard for treatment evidence","Relative risk (RR) > 1 = risk factor; RR < 1 = protective factor","NNT (number needed to treat) = 1/ARR (absolute risk reduction) — practical clinical measure"],
      mnemonics: [{ term: "Sensitivity/Specificity", mnemonic: "SensitiVe = deal with the V (true positives); Sufficient = deal with the specific (true negatives)" },{ term: "Study designs hierarchy", mnemonic: "RCT > Cohort > Case-control > Cross-sectional > Case reports (evidence decreases down)" }],
      practicalSkills: ["Calculate sensitivity, specificity, PPV, NPV","Interpret p-values and confidence intervals","Read and critically appraise medical literature","Design a basic clinical study","Use statistical software for data analysis"],
      clinicalCorrelation: "When a screening test result comes back, you need to understand what it means in the context of disease prevalence. When reading a drug study, you need to know if the results are clinically meaningful.",
      studyTips: ["Practice calculations — sensitivity/specificity problems are always on exams","Work through real medical study examples","Understand the concepts, not just the formulas","This subject has practical applications from Day 1 of clinical work"],
      onlineResources: [
        { name: "Khan Academy Statistics", description: "Clear explanations of all statistical concepts" },
        { name: "Seeing Theory (Brown University)", description: "Visual interactive statistics" }
      ],
      keyTextbooks: ["Rosner — Fundamentals of Biostatistics","Gordis — Epidemiology","Evidence-Based Medicine (Sackett)"],
      prerequisites: [],
      relatedSubjects: ["research-methods","public-health"],
      examFormat: "Written exam + statistical software exercise + calculation problems",
      color: "#16A085"
    }
  ]
};
