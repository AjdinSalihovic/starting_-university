// ═══════════════════════════════════════════════════════════════════════════════
// YEAR 4 — Clinical Sciences I
// ═══════════════════════════════════════════════════════════════════════════════

export const YEAR_4 = {
  year: 4,
  title: "Fourth Year",
  subtitle: "Clinical Sciences I",
  description: "The fourth year marks the beginning of clinical rotations. Students encounter real patients and learn to apply basic science knowledge to diagnose and treat common medical conditions. This is where theory becomes practice.",
  credits: 60,
  survivalTips: [
    "Clinical rotations start NOW — be eager, be early, be prepared",
    "Read about your ward's patients the night before rounds",
    "Carry a small reference book (Oxford Handbook) in your pocket",
    "Ask questions during rounds — residents remember the enthusiastic students",
    "Start studying for clinical exams early — the volume of clinical knowledge is enormous"
  ],
  milestones: [
    "Independently take a full patient history and present it on rounds",
    "Formulate differential diagnoses from clinical presentations",
    "Interpret chest X-rays, ECGs, and basic lab results independently",
    "Recognize and initiate management for medical emergencies",
    "Perform basic procedural skills (venipuncture, urinary catheterization)"
  ],
  careerRelevance: "Year 4 is where you discover what kind of doctor you want to be. Internal medicine rotations give you the broadest clinical foundation. Surgery teaches you procedural thinking. Emergency medicine teaches rapid assessment.",
  subjects: [
    {
      id: "internal-medicine",
      name: "Internal Medicine",
      nameLatin: "Medicina Interna",
      semester: 1, credits: 10,
      hours: { lecture: 60, practice: 120 },
      difficulty: 5, weeklyStudyHours: 12,
      whyItMatters: "Internal medicine is the foundation of all clinical medicine. It covers the broadest range of diseases and teaches the systematic approach to diagnosis and treatment that you'll use in every specialty.",
      description: "Diagnosis and non-surgical treatment of adult diseases. Cardiovascular, respiratory, gastrointestinal, endocrine, renal, and hematological diseases.",
      topics: ["Cardiovascular diseases: ischemic heart disease, heart failure","Hypertension: diagnosis and management","Valvular heart disease","Cardiac arrhythmias","Atherosclerosis and peripheral vascular disease","Respiratory diseases: pneumonia, COPD, asthma","Pulmonary embolism and DVT","Gastrointestinal diseases: GERD, peptic ulcer, IBD","Liver diseases: hepatitis, cirrhosis","Pancreatic diseases","Acute and chronic kidney disease","Glomerulonephritis","Electrolyte disorders","Diabetes mellitus: management","Thyroid disorders","Anemia classification and treatment","Leukemias and lymphomas","Autoimmune and rheumatic diseases","Infectious diseases in internal medicine","Geriatric medicine basics","Intensive care medicine introduction"],
      topicDetails: {
        "Cardiovascular diseases: ischemic heart disease, heart failure": "Stable angina: chest pain with exertion, relieved by rest/nitrates. Unstable angina/NSTEMI: troponin positive (NSTEMI) or negative (unstable angina), ST depression. STEMI: ST elevation, emergent PCI or thrombolysis. Heart failure: HFrEF (ACE-I, beta-blocker, MRA, SGLT2i), HFpEF (diuretics, control risk factors).",
        "Hypertension: diagnosis and management": "Primary (essential, 90-95%) vs secondary (5-10%: renal artery stenosis, pheochromocytoma, Cushing's, coarctation). Target <130/80 mmHg (2018 ESC). First-line: ACE-I/ARB + CCB or thiazide. Complications: LVH, stroke, CKD, retinopathy, heart failure.",
        "Diabetes mellitus: management": "Type 1: insulin-dependent. Type 2: lifestyle + metformin + escalation. HbA1c target <7% (<53 mmol/mol). Complications: retinopathy, nephropathy (microalbuminuria), neuropathy, cardiovascular disease. Acute: DKA and HHS."
      },
      diseases: ["Acute coronary syndrome (STEMI, NSTEMI, unstable angina)","Heart failure (HFrEF and HFpysEF)","Community-acquired pneumonia","COPD exacerbation","Acute asthma","Pulmonary embolism","Peptic ulcer disease","Inflammatory bowel disease (Crohn's, UC)","Cirrhosis and portal hypertension","Acute and chronic kidney disease","Diabetic ketoacidosis","Hypothyroidism and hyperthyroidism","Iron deficiency anemia","Systemic lupus erythematosus","Rheumatoid arthritis","Sepsis"],
      highYieldFacts: ["COPD: FEV1/FVC <0.70 confirms diagnosis; GOLD staging by FEV1","Heart failure: BNP >400 pg/mL strongly suggests heart failure","STEMI: ST elevation in contiguous leads → emergent PCI within 90 minutes or thrombolysis within 30 minutes","DKA: glucose >250, pH <7.3, HCO3 <18, positive ketones, anion gap >12","CKD staging: GFR-based (G1-G5), GFR <15 = stage 5 (dialysis)","Thyroid storm: fever + tachycardia + altered mental status = emergency"],
      mnemonics: [{ term: "Heart failure treatment", mnemonic: "COLD SNAP: ACEi/ARB, Loop diuretic, Digoxin (now less used), Spironolactone (MRA), Nebivolol/bisoprolol (beta-blocker), Aspirin, Pfizer's SGLT2i (dapagliflozin)" },{ term: "MI complications", mnemonic: "DRESS: Day 1-2 Death (arrhythmia), Day 2-3 Dressler syndrome, Day 3-5 Rupture (free wall/VSD/papillary muscle), Day 5-7 Embolism (LV thrombus), Week 2-3 Shock (cardiogenic)" },{ term: "Anemia causes", mnemonic: "TAILS: Thalassemia, Anemia of chronic disease, Iron deficiency, Lead poisoning, Sickle cell" }],
      practicalSkills: ["Take complete patient histories independently","Perform systematic clinical examination","Interpret ECG, CXR, and lab results","Initiate management for common medical emergencies","Write clinical notes (admission, progress, discharge)","Calculate drug doses for common medications"],
      clinicalCorrelation: "Internal medicine is the bread and butter of clinical practice. Whether you become a cardiologist, nephrologist, or general practitioner, internal medicine knowledge is your foundation.",
      studyTips: ["Study each disease systematically: definition → epidemiology → pathophysiology → clinical features → investigations → treatment → complications","Use clinical case books for practice","Read clinical guidelines (ESC, ERS, KDIGO)","On ward rounds, think about the patient's likely diagnosis BEFORE the team discusses it"],
      onlineResources: [
        { name: "MKSAP (ACP)", description: "Comprehensive internal medicine review" },
        { name: "UpToDate", description: "Evidence-based clinical decision support (if available)" },
        { name: "Amboss", description: "Medical knowledge platform with clinical cases" }
      ],
      keyTextbooks: ["Harrison's Principles of Internal Medicine","Davidson's Principles and Practice of Medicine","Oxford Handbook of Clinical Medicine"],
      prerequisites: ["pathology","pathophysiology","pharmacology","propedeutics-internal"],
      relatedSubjects: ["surgery","emergency-medicine","infectious-diseases"],
      examFormat: "Written exam + clinical examination + case presentation + OSCE",
      color: "#2980B9"
    },
    {
      id: "surgery",
      name: "Surgery",
      nameLatin: "Chirurgia",
      semester: 1, credits: 8,
      hours: { lecture: 50, practice: 100 },
      difficulty: 4, weeklyStudyHours: 10,
      whyItMatters: "Surgery saves lives in emergencies. Every doctor needs to recognize surgical conditions, understand operative principles, and provide excellent perioperative care.",
      description: "Surgical diseases and operative management. General surgery, trauma, and surgical subspecialties.",
      topics: ["Surgical assessment and decision-making","Trauma: initial assessment, ATLS principles","Abdominal emergencies: obstruction, perforation, bleeding","Hernias: inguinal, femoral, incisional","Gallbladder and biliary tract disease","Acute appendicitis","Diverticular disease","Colorectal cancer","Thyroid and parathyroid surgery","Breast diseases","Vascular surgery","Urological emergencies","Pediatric surgery basics","Transplantation","Laparoscopic surgery","Surgical oncology principles","Perioperative management"],
      topicDetails: {
        "Trauma: initial assessment, ATLS principles": "ABCDE approach: Airway (c-spine), Breathing, Circulation (hemorrhage control), Disability (neurological), Exposure (full examination). Primary survey → secondary survey. Massive transfusion protocol. Damage control surgery.",
        "Abdominal emergencies: obstruction, perforation, bleeding": "Bowel obstruction: mechanical (adhesions, hernia, tumor) vs functional (ileus). Perforation: peritonitis signs (rigid abdomen, rebound). Upper GI bleeding: peptic ulcer (most common), varices. Lower GI bleeding: diverticular (most common)."
      },
      diseases: ["Acute appendicitis — most common surgical emergency","Bowel obstruction — adhesions (most common cause)","Perforated peptic ulcer","Acute cholecystitis","Acute pancreatitis","Traumatic hemorrhage","Inguinal hernia","Colorectal cancer","Thyroid cancer","Breast cancer"],
      highYieldFacts: ["Appendicitis: pain migrates from periumbilical to RLQ (McBurney's point)","Bowel obstruction: 'tinkling' bowel sounds, distension, vomiting, absolute constipation","Peritonitis: rigid abdomen, rebound tenderness, guarding — surgical emergency","Massive transfusion: give pRBC:FFP:platelets in 1:1:1 ratio","Damage control surgery: temporary packing, ICU resuscitation, planned re-operation","Gallstones: 4 Fs — Female, Fat, Forty, Fertile"],
      mnemonics: [{ term: "ATLS approach", mnemonic: "ABCDE: Airway (c-spine), Breathing, Circulation, Disability, Exposure" },{ term: "Causes of bowel obstruction", mnemonic: "4 H's: Hernia, Hard stool (fecal impaction), Helpings (adhesions), Hard mass (cancer)" },{ term: "Gallstone risk factors", mnemonic: "5 F's: Female, Fat, Forty, Fertile (multiparity), Fair (Caucasian)" }],
      practicalSkills: ["Perform ATLS primary survey","Suture wounds (simulation and real)","Insert chest drain (supervised)","Perform basic laparoscopic skills","Assess surgical patients preoperatively","Manage postoperative patients"],
      clinicalCorrelation: "Surgical thinking teaches rapid assessment and decisive action. Even as a non-surgeon, you need to recognize when a patient needs surgical consultation.",
      studyTips: ["Learn ATLS systematically — it's algorithmic and testable","Focus on recognizing surgical emergencies, not operative technique","Study surgical pathology by organ system","Practice suturing on simulation models","On surgical ward rounds, understand WHY each patient is having surgery"],
      onlineResources: [
        { name: "Surgical Recall", description: "Quick-reference surgical review" },
        { name: "Oxford Handbook of Clinical Surgery", description: "Portable surgical reference" }
      ],
      keyTextbooks: ["Bailey & Love's Short Practice of Surgery","Sabiston Textbook of Surgery","Schwartz's Principles of Surgery"],
      prerequisites: ["surgical-propedeutics","pathology","anatomy-2"],
      relatedSubjects: ["internal-medicine","emergency-medicine"],
      examFormat: "Written exam + surgical skills assessment + case discussion",
      color: "#E67E22"
    },
    {
      id: "radiology",
      name: "Radiology and Diagnostic Imaging",
      nameLatin: "Radiologia et Imaginatio Diagnostica",
      semester: 1, credits: 5,
      hours: { lecture: 30, practice: 40, lab: 10 },
      difficulty: 3, weeklyStudyHours: 5,
      whyItMatters: "Imaging is the doctor's eye into the body. Mastering radiology interpretation is essential for every clinical specialty.",
      description: "Principles and interpretation of medical imaging: X-ray, CT, MRI, ultrasound, and nuclear medicine.",
      topics: ["Radiation safety and protection","Chest X-ray interpretation: systematic approach","Abdominal X-ray interpretation","Musculoskeletal X-ray interpretation","CT scanning: principles and indications","CT interpretation: chest, abdomen, head","MRI: principles, sequences, and interpretation","Ultrasound: physics and clinical applications","Abdominal ultrasound","Doppler ultrasound","Nuclear medicine: scintigraphy, PET","Interventional radiology basics","Contrast agents: types and reactions"],
      topicDetails: {
        "Chest X-ray interpretation: systematic approach": "ABCDE: Airway (trachea position), Bones (ribs, spine), Cardiac silhouette (cardiothoracic ratio <50%), Diaphragm (costophrenic angles), Everything else (lung fields, hila, mediastinum). Systematic approach prevents missing findings."
      },
      diseases: ["Pneumonia — airspace opacity","Pleural effusion — blunted costophrenic angle","Pneumothorax — absent lung markings","Lung cancer — mass/nodule","Pulmonary edema — Kerley B lines, bat-wing pattern","Fractures — cortical disruption","Bowel obstruction — air-fluid levels, dilated loops","Free air under diaphragm (pneumoperitoneum) — perforated viscus"],
      highYieldFacts: ["CXR: cardiothoracic ratio >50% = cardiomegaly","Pneumothorax: absent lung markings peripherally, deep sulcus sign on supine film","Pleural effusion: meniscus sign, blunted costophrenic angles","Free air under diaphragm on CXR = perforated hollow viscus (surgical emergency)","CT head: blood = white (hyperdense), old stroke = dark (hypodense)","MRI T1: anatomy (fat is bright); T2: pathology (water/edema is bright)"],
      mnemonics: [{ term: "CXR interpretation", mnemonic: "ABCDE: Airway, Bones, Cardiac, Diaphragm, Everything else" },{ term: "CT densities", mnemonic: "Air < Fat < Water/Soft tissue < Bone < Metal (from black to white)" }],
      practicalSkills: ["Systematically interpret chest X-rays","Interpret abdominal X-rays","Identify common CT findings","Understand when to order which imaging modality","Recognize radiation exposure and apply ALARA principle"],
      clinicalCorrelation: "Imaging interpretation is a daily clinical skill. A chest X-ray read incorrectly can miss a pneumothorax or lung cancer. Systematic interpretation prevents errors.",
      studyTips: ["Practice CXR interpretation daily — start with normal, then add pathology","Use the ABCDE systematic approach for every chest X-ray","Study common emergency findings: pneumothorax, PE, free air, fracture","Learn CT slice anatomy for chest, abdomen, and head"],
      onlineResources: [
        { name: "Radiopaedia.org", description: "Comprehensive radiology education" },
        { name: "Radiology Assistant", description: "Systematic imaging interpretation guides" }
      ],
      keyTextbooks: ["Fundamentals of Diagnostic Radiology (Brant)","Defined: Learning Radiology (Herring)","Grainger & Allison's Diagnostic Radiology"],
      prerequisites: ["medical-physics","anatomy-2"],
      relatedSubjects: ["internal-medicine","surgery","emergency-medicine"],
      examFormat: "Written exam + imaging interpretation exam (identify findings on real images)",
      color: "#8E44AD"
    },
    {
      id: "emergency-medicine",
      name: "Emergency Medicine",
      nameLatin: "Medicina Urgentiae",
      semester: 2, credits: 5,
      hours: { lecture: 30, practice: 50 },
      difficulty: 4, weeklyStudyHours: 6,
      whyItMatters: "Every doctor, regardless of specialty, will face a medical emergency. BLS and ACLS save lives. Recognizing and initiating treatment for life-threatening conditions is non-negotiable.",
      description: "Recognition and management of acute life-threatening conditions. Emergency department procedures and triage.",
      topics: ["Triage and patient prioritization","Cardiopulmonary resuscitation (BLS, ACLS)","Acute coronary syndromes management","Stroke: recognition and acute management","Anaphylaxis management","Acute respiratory failure and intubation","Poisoning and drug overdose","Acute abdomen","Trauma: primary and secondary survey","Pediatric emergencies","Obstetric emergencies","Burns: assessment and management","Drowning and near-drowning","Environmental emergencies","Emergency department procedures: LP, chest drain"],
      topicDetails: {
        "Cardiopulmonary resuscitation (BLS, ACLS)": "BLS: 30:2 compressions:ventilations, 100-120/min, depth 5-6cm, full recoil. ACLS: rhythm recognition (VF/VT → defibrillation; PEA/asystole → CPR + epinephrine). Post-arrest care: target temperature management, coronary angiography."
      },
      diseases: ["Cardiac arrest (VF/VT, PEA, asystole)","Acute MI","Acute stroke (ischemic vs hemorrhagic)","Anaphylaxis","Status epilepticus","Acute respiratory failure","Sepsis and septic shock","Acute poisoning","Major trauma"],
      highYieldFacts: ["BLS: 30:2 ratio, 100-120/min, depth 5-6cm, minimize interruptions","Defibrillation: VF/pulseless VT — biphasic 120-200J first shock","Anaphylaxis: IM adrenaline 0.5mg (1:1000) into anterolateral thigh","Stroke: door-to-needle <60 min (thrombolysis), door-to-CT <25 min","Acute MI: aspirin 300mg loading, clopidogrel, heparin, emergent PCI","Status epilepticus: lorazepam 0.1mg/kg IV → if fails, phenytoin/fosphenytoin"],
      mnemonics: [{ term: "BLS sequence", mnemonic: "DRS ABCD: Danger, Response, Send for help, Airway, Breathing, CPR, Defibrillation" },{ term: "Anaphylaxis management", mnemonic: "Adrenaline, Airway, Breathing, Circulation, Drugs (antihistamines, steroids), Everything else (monitor, fluids)" }],
      practicalSkills: ["Perform BLS and use AED","Perform ACLS algorithms","Intubate (supervised)","Perform lumbar puncture","Insert chest drain","Manage acute trauma","Recognize and treat shock","Manage acute poisoning"],
      clinicalCorrelation: "Emergency medicine is about rapid recognition and action. The first 60 minutes ('golden hour') determine outcomes in trauma, stroke, and MI. This subject teaches you to act decisively.",
      studyTips: ["Practice BLS/ACLS until it's automatic — it must be second nature","Study the ACLS algorithms — they're protocol-driven and testable","Practice trauma scenarios","Learn drug doses for emergencies by heart","Simulate emergency scenarios with classmates"],
      onlineResources: [
        { name: "ACLS algorithms (AHA)", description: "Official American Heart Association protocols" },
        { name: "Life in the Fast Lane", description: "Emergency medicine education and cases" }
      ],
      keyTextbooks: ["Tintinalli's Emergency Medicine","Rosen's Emergency Medicine","ATLS Manual"],
      prerequisites: ["propedeutics-internal","internal-medicine","surgical-propedeutics"],
      relatedSubjects: ["internal-medicine","surgery"],
      examFormat: "Written exam + practical skills (BLS/ACLS certification) + simulation scenarios",
      color: "#C0392B"
    },
    {
      id: "infectious-diseases",
      name: "Infectious Diseases",
      nameLatin: "Morbi Infectiosi",
      semester: 2, credits: 5,
      hours: { lecture: 35, practice: 30 },
      difficulty: 3, weeklyStudyHours: 5,
      whyItMatters: "Infectious diseases remain a leading cause of death globally. The COVID-19 pandemic proved that infectious disease expertise is essential for every healthcare system.",
      description: "Clinical aspects of infectious diseases. Diagnosis, treatment, and prevention of bacterial, viral, fungal, and parasitic infections.",
      topics: ["Approach to the febrile patient","Respiratory tract infections","Urinary tract infections","Intra-abdominal infections","Skin and soft tissue infections","Bone and joint infections","Meningitis and encephalitis","Endocarditis","HIV/AIDS management","Hepatitis B and C","Sexually transmitted infections","Tuberculosis","Sepsis management","Travel and tropical medicine","Hospital-acquired infections","Antibiotic stewardship","Vaccination schedules"],
      topicDetails: {
        "Approach to the febrile patient": "Fever = temp >38°C or >38.3°C single measurement. History: travel, contacts, exposures. Examination: systemic approach. Investigations: blood cultures (before antibiotics!), CBC, CRP, procalcitonin, urinalysis, chest X-ray. Source-oriented approach."
      },
      diseases: ["Community-acquired pneumonia","Urinary tract infection / pyelonephritis","Meningitis (bacterial vs viral)","Endocarditis (acute vs subacute)","Sepsis and septic shock","Tuberculosis (pulmonary and extrapulmonary)","HIV/AIDS","Hepatitis B and C","Cellulitis and abscess","C. difficile infection","Surgical site infections"],
      highYieldFacts: ["Always draw blood cultures BEFORE starting antibiotics","Community-acquired pneumonia: most common pathogen = S. pneumoniae","Meningitis: do lumbar puncture but don't delay antibiotics for imaging","Endocarditis: Duke criteria (2 major OR 1 major + 3 minor OR 5 minor)","TB: 6-month regimen (2HRZE/4HR), directly observed therapy","Sepsis: qSOFA = altered mentation + RR ≥22 + SBP ≤100 (screening tool)"],
      mnemonics: [{ term: "Endocarditis Duke criteria", mnemonic: "Major: positive blood cultures + endocardial involvement (vegetation/abscess). Minor: predisposition, fever, vascular phenomena, immune phenomena, microbiological evidence." },{ term: "TB treatment", mnemonic: "2 months of HRZE (isoniazid, rifampicin, pyrazinamide, ethambutol) → 4 months of HR" }],
      practicalSkills: ["Perform diagnostic lumbar puncture","Interpret blood cultures and sensitivity results","Initiate empiric antibiotic therapy","Recognize and manage sepsis","Counsel patients on TB treatment compliance"],
      clinicalCorrelation: "Infectious disease thinking applies to every patient. Fever in a cancer patient, wound infection post-surgery, pneumonia in the elderly — all require infectious disease reasoning.",
      studyTips: ["Focus on the MOST common infections — don't try to learn every tropical disease","Study antibiotic selection by site of infection","Make organism → drug → dose flashcards","Practice interpreting microbiology reports","Use case-based learning for complex infections"],
      onlineResources: [
        { name: "CDC Yellow Book", description: "Travel health and tropical medicine reference" },
        { name: "UpToDate Infectious Disease", description: "Evidence-based ID management" }
      ],
      keyTextbooks: ["Mandell, Douglas, and Bennett's","Harrison's (ID chapters)","Oxford Handbook of Infectious Diseases"],
      prerequisites: ["microbiology","pharmacology"],
      relatedSubjects: ["internal-medicine","surgery"],
      examFormat: "Written exam + case-based assessment",
      color: "#27AE60"
    },
    {
      id: "dermatology",
      name: "Dermatology and Venereology",
      nameLatin: "Dermatologia et Venereologia",
      semester: 2, credits: 4,
      hours: { lecture: 25, practice: 25 },
      difficulty: 2, weeklyStudyHours: 4,
      whyItMatters: "Skin diseases are often the first visible sign of systemic disease. Dermatology teaches pattern recognition — a skill that transfers to every clinical specialty.",
      description: "Diseases of the skin, hair, nails, and sexually transmitted infections.",
      topics: ["Skin anatomy and physiology","Dermatological examination and morphology","Eczema and dermatitis","Psoriasis","Acne vulgaris","Fungal infections","Bacterial skin infections","Viral skin infections","Urticaria and drug eruptions","Blistering diseases","Skin tumors: benign and malignant","Melanoma: diagnosis and staging","Sexually transmitted infections","Hair and nail disorders","Pediatric dermatology basics","Dermoscopy introduction"],
      topicDetails: {},
      diseases: ["Atopic dermatitis (eczema)","Psoriasis","Acne vulgaris","Tinea (ringworm) — corporis, pedis, cruris","Herpes simplex and zoster","Melanoma and non-melanoma skin cancer","Contact dermatitis","Impetigo","Cellulitis","Syphilis (primary chancre, secondary rash, tertiary gummas)","Scabies and pediculosis"],
      highYieldFacts: ["ABCDE of melanoma: Asymmetry, Border irregularity, Color variation, Diameter >6mm, Evolution","Psoriasis: Auspitz sign (pinpoint bleeding on scale removal), Koebner phenomenon","Atopic dermatitis: itch-scratch cycle, association with asthma and allergic rhinitis","Melanoma staging: Breslow thickness is the most important prognostic factor","Syphilis: dark-field microscopy, FTA-ABS test, penicillin G remains first-line"],
      mnemonics: [{ term: "Melanoma ABCDE", mnemonic: "Asymmetry, Border, Color, Diameter >6mm, Evolution" },{ term: "Skin layers", mnemonic: "SCALP: Skin, Connective tissue, Aponeurosis, Loose areolar, Pericranium" }],
      practicalSkills: ["Perform systematic skin examination","Perform dermoscopy","Distinguish common dermatological conditions","Biopsy skin lesions","Manage sexually transmitted infections"],
      clinicalCorrelation: "Skin findings often reveal internal disease: jaundice (liver), cyanosis (cardiac), petechiae (meningococcemia), butterfly rash (SLE). Dermatology teaches visual diagnosis.",
      studyTips: ["Study dermatology visually — descriptions alone are insufficient","Learn to describe lesions using correct terminology (macule, papule, vesicle, etc.)","Use dermoscopy atlases","Focus on the most common conditions: eczema, psoriasis, acne, fungal infections"],
      onlineResources: [
        { name: "DermNet NZ", description: "Comprehensive free dermatology resource with images" },
        { name: "VisualDx", description: "Dermatology image database" }
      ],
      keyTextbooks: ["Fitzpatrick's Dermatology","Rook's Textbook of Dermatology"],
      prerequisites: ["microbiology","pathology"],
      relatedSubjects: ["internal-medicine","infectious-diseases"],
      examFormat: "Written exam + clinical image identification",
      color: "#E74C3C"
    },
    {
      id: "psychiatry",
      name: "Psychiatry",
      nameLatin: "Psychiatria",
      semester: 2, credits: 5,
      hours: { lecture: 30, practice: 30 },
      difficulty: 3, weeklyStudyHours: 5,
      whyItMatters: "Mental health disorders are among the most common conditions you'll encounter. Suicide is a leading cause of death. Every doctor needs basic psychiatric competence.",
      description: "Diagnosis and treatment of mental disorders. Psychiatric assessment, classification systems, and psychopharmacology.",
      topics: ["Psychiatric interview and mental status examination","Classification of mental disorders (ICD-11, DSM-5)","Depressive disorders","Bipolar disorder","Schizophrenia and psychotic disorders","Anxiety disorders","OCD","PTSD","Personality disorders","Substance use disorders","Eating disorders","Dementia and cognitive disorders","Delirium","Child and adolescent psychiatry","Psychopharmacology","Psychotherapy basics","Suicide prevention","Forensic psychiatry"],
      topicDetails: {},
      diseases: ["Major depressive disorder","Bipolar I and II disorder","Schizophrenia","Generalized anxiety disorder","Panic disorder","PTSD","Borderline personality disorder","Alcohol use disorder","Anorexia nervosa","Alzheimer's disease","Delirium"],
      highYieldFacts: ["Depression: PHQ-9 screening; treat with SSRI first-line, psychotherapy","Suicide risk: ALWAYS ask about suicidal ideation — it doesn't increase risk","Schizophrenia: positive symptoms (hallucinations, delusions) vs negative (flat affect, avolition)","Delirium = acute confusion (reversible) vs Dementia = chronic (irreversible)","Bipolar: treat with mood stabilizers (lithium, valproate) — NEVER antidepressants alone","Lithium: narrow therapeutic index, monitor levels, watch for toxicity"],
      mnemonics: [{ term: "Depression symptoms", mnemonic: "SIG E CAPS: Sleep changes, Interest loss, Guilt, Energy loss, Concentration poor, Appetite changes, Psychomotor changes, Suicidal ideation" },{ term: "Schizophrenia symptoms", mnemonic: "Positive = ADD (hallucinations, delusions, disorganized thinking); Negative = ABSENT (flat affect, avolition, social withdrawal)" }],
      practicalSkills: ["Perform mental status examination","Assess suicide risk","Prescribe psychiatric medications safely","Recognize psychiatric emergencies","Manage acute agitation"],
      clinicalCorrelation: "Depression is more common than diabetes. Suicidal patients present to the emergency department. Delirium affects 30% of hospitalized elderly. Psychiatric literacy is essential for ALL doctors.",
      studyTips: ["Practice mental status examination with classmates","Learn psychiatric medications by class (SSRI, SNRI, atypical antipsychotics, mood stabilizers)","Always ask about suicide — it's the most tested clinical skill","Study the difference between delirium and dementia — common exam topic","Focus on the most common conditions: depression, anxiety, schizophrenia"],
      onlineResources: [
        { name: "Maudsley Prescribing Guidelines", description: "Psychiatric medication reference" },
        { name: "Psychiatry Online", description: "DSM-5 and clinical resources" }
      ],
      keyTextbooks: ["Kaplan & Sadock's Synopsis of Psychiatry","Oxford Handbook of Psychiatry","Kaufman's Clinical Neurology for Psychiatrists"],
      prerequisites: ["medical-psychology","neurology"],
      relatedSubjects: ["neurology","internal-medicine"],
      examFormat: "Written exam + clinical case analysis",
      color: "#9B59B6"
    }
  ]
};
