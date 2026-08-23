// ═══════════════════════════════════════════════════════════════════════════════
// Reference Data — Disease Index, Glossary, Study Methodology
// ═══════════════════════════════════════════════════════════════════════════════

export const DISEASE_INDEX = [
  // Cardiovascular
  { name: "Hypertension", category: "Cardiovascular", years: [3,4], subjects: ["pathophysiology","internal-medicine"] },
  { name: "Heart Failure", category: "Cardiovascular", years: [3,4], subjects: ["pathophysiology","internal-medicine"] },
  { name: "Acute Coronary Syndrome (MI)", category: "Cardiovascular", years: [3,4], subjects: ["pathology","internal-medicine","emergency-medicine"] },
  { name: "Atrial Fibrillation", category: "Cardiovascular", years: [4], subjects: ["internal-medicine"] },
  { name: "Pulmonary Embolism", category: "Cardiovascular", years: [3,4], subjects: ["pathology","internal-medicine"] },
  { name: "Deep Vein Thrombosis", category: "Cardiovascular", years: [3,4], subjects: ["pathology","internal-medicine"] },
  { name: "Aortic Aneurysm", category: "Cardiovascular", years: [5], subjects: ["surgery-2"] },

  // Respiratory
  { name: "Pneumonia (Community-acquired)", category: "Respiratory", years: [4], subjects: ["internal-medicine","infectious-diseases"] },
  { name: "COPD", category: "Respiratory", years: [3,4], subjects: ["pathophysiology","internal-medicine"] },
  { name: "Asthma", category: "Respiratory", years: [3,4], subjects: ["pathophysiology","internal-medicine"] },
  { name: "Tuberculosis", category: "Respiratory", years: [4], subjects: ["microbiology","infectious-diseases"] },

  // Gastrointestinal
  { name: "Peptic Ulcer Disease", category: "Gastrointestinal", years: [4], subjects: ["internal-medicine"] },
  { name: "Inflammatory Bowel Disease", category: "Gastrointestinal", years: [4], subjects: ["internal-medicine"] },
  { name: "Cirrhosis", category: "Gastrointestinal", years: [3,4], subjects: ["pathology","internal-medicine"] },
  { name: "Acute Pancreatitis", category: "Gastrointestinal", years: [4,5], subjects: ["internal-medicine","surgery"] },
  { name: "Appendicitis", category: "Gastrointestinal", years: [4], subjects: ["surgery"] },
  { name: "Cholecystitis", category: "Gastrointestinal", years: [4,5], subjects: ["surgery","gynecology"] },

  // Renal
  { name: "Acute Kidney Injury", category: "Renal", years: [3,4], subjects: ["pathophysiology","internal-medicine"] },
  { name: "Chronic Kidney Disease", category: "Renal", years: [4], subjects: ["internal-medicine"] },
  { name: "Nephrotic Syndrome", category: "Renal", years: [5], subjects: ["pediatrics"] },

  // Endocrine
  { name: "Diabetes Mellitus Type 1", category: "Endocrine", years: [3,4,5], subjects: ["pathophysiology","internal-medicine","pediatrics"] },
  { name: "Diabetes Mellitus Type 2", category: "Endocrine", years: [3,4], subjects: ["pathophysiology","internal-medicine"] },
  { name: "Hypothyroidism", category: "Endocrine", years: [4], subjects: ["internal-medicine"] },
  { name: "Hyperthyroidism", category: "Endocrine", years: [4], subjects: ["internal-medicine"] },

  // Neurological
  { name: "Stroke (Ischemic)", category: "Neurological", years: [4,5], subjects: ["internal-medicine","neurology"] },
  { name: "Epilepsy", category: "Neurological", years: [5], subjects: ["neurology"] },
  { name: "Parkinson's Disease", category: "Neurological", years: [5], subjects: ["neurology"] },
  { name: "Alzheimer's Disease", category: "Neurological", years: [5], subjects: ["neurology"] },
  { name: "Multiple Sclerosis", category: "Neurological", years: [5], subjects: ["neurology"] },
  { name: "Migraine", category: "Neurological", years: [5], subjects: ["neurology"] },

  // Infectious
  { name: "HIV/AIDS", category: "Infectious", years: [4], subjects: ["microbiology","infectious-diseases"] },
  { name: "Sepsis", category: "Infectious", years: [3,4], subjects: ["pathophysiology","internal-medicine","emergency-medicine"] },
  { name: "Meningitis", category: "Infectious", years: [4], subjects: ["infectious-diseases"] },

  // Oncological
  { name: "Breast Cancer", category: "Oncological", years: [5], subjects: ["oncology"] },
  { name: "Lung Cancer", category: "Oncological", years: [5], subjects: ["oncology"] },
  { name: "Colorectal Cancer", category: "Oncological", years: [5], subjects: ["oncology"] },

  // Psychiatric
  { name: "Major Depressive Disorder", category: "Psychiatric", years: [4], subjects: ["psychiatry"] },
  { name: "Schizophrenia", category: "Psychiatric", years: [4], subjects: ["psychiatry"] },
  { name: "Bipolar Disorder", category: "Psychiatric", years: [4], subjects: ["psychiatry"] },
  { name: "Anxiety Disorders", category: "Psychiatric", years: [4], subjects: ["psychiatry"] },
];

export const GLOSSARY = [
  { term: "Anastomosis", definition: "A connection between two structures, such as blood vessels or loops of bowel. Surgical anastomosis joins two ends of a divided structure." },
  { term: "Benign", definition: "Not cancerous. Benign tumors do not invade nearby tissue or spread to distant sites." },
  { term: "Biopsy", definition: "Removal of a small piece of tissue for microscopic examination to diagnose disease." },
  { term: "Brady-", definition: "Prefix meaning slow. Bradycardia = slow heart rate (<60 bpm). Bradypnea = slow breathing." },
  { term: "Chemotherapy", definition: "Treatment of disease (especially cancer) with chemical substances. In oncology, refers to cytotoxic drugs." },
  { term: "Comorbidity", definition: "The presence of one or more additional conditions co-occurring with a primary condition." },
  { term: "Degeneration", definition: "Deterioration of tissue or organ structure and function, often age-related." },
  { term: "Differential Diagnosis", definition: "The process of distinguishing a particular condition from others that present with similar symptoms." },
  { term: "Edema", definition: "Swelling caused by excess fluid in body tissues. Can be localized or generalized." },
  { term: "Embolism", definition: "A blockage of a blood vessel by a clot, fat, air, or other material that has traveled from elsewhere in the body." },
  { term: "Etiology", definition: "The cause or set of causes of a disease or condition." },
  { term: "Hemorrhage", definition: "Profuse bleeding. Can be arterial (bright red, pulsatile), venous (dark red, steady), or capillary (oozing)." },
  { term: "Hypertrophy", definition: "Enlargement of an organ or tissue due to increase in cell size (not number)." },
  { term: "Idiopathic", definition: "Arising from an unknown cause. Used when the etiology of a condition cannot be determined." },
  { term: "Ischemia", definition: "Inadequate blood supply to an organ or part of the body, usually due to blocked arteries." },
  { term: "Lesion", definition: "Any area of abnormal tissue damage. Can be caused by disease, trauma, or abnormal growth." },
  { term: "Metastasis", definition: "Spread of cancer cells from the primary tumor to distant sites via blood or lymphatics." },
  { term: "Necrosis", definition: "Death of cells or tissue. Types include coagulative, liquefactive, caseous, fat, and fibrinoid." },
  { term: "Pathognomonic", definition: "Specifically characteristic of a particular disease. A pathognomonic sign virtually confirms the diagnosis." },
  { term: "Prognosis", definition: "The predicted course and outcome of a disease." },
  { term: "Relapse", definition: "Return of a disease after a period of improvement or remission." },
  { term: "Remission", definition: "Decrease or disappearance of signs and symptoms of a disease." },
  { term: "Sepsis", definition: "Life-threatening organ dysfunction caused by a dysregulated host response to infection." },
  { term: "Syndrome", definition: "A group of signs and symptoms that occur together and characterize a particular abnormality or condition." },
  { term: "Systemic", definition: "Affecting the entire body, as opposed to localized or focal." },
  { term: "Tachy-", definition: "Prefix meaning fast. Tachycardia = fast heart rate (>100 bpm). Tachypnea = fast breathing." },
  { term: "Thrombosis", definition: "Formation of a blood clot (thrombus) inside a blood vessel, obstructing blood flow." },
  { term: "Vascular", definition: "Relating to blood vessels (arteries, veins, capillaries)." },
  { term: "Viable", definition: "Capable of living or developing. In medicine, refers to tissue that is alive and functional." },
  { term: "-ectomy", definition: "Surgical removal. Appendectomy = removal of appendix. Cholecystectomy = removal of gallbladder." },
  { term: "-itis", definition: "Inflammation. Arthritis = joint inflammation. Dermatitis = skin inflammation." },
  { term: "-ectomy", definition: "Surgical removal (e.g., appendectomy, cholecystectomy)." },
  { term: "-ostomy", definition: "Surgical creation of an opening. Colostomy = opening in colon to outside." },
  { term: "-plasty", definition: "Surgical repair or reconstruction. Rhinoplasty = nose repair." },
  { term: "-ectomy", definition: "Surgical removal (e.g., appendectomy, cholecystectomy)." },
  { term: "-emia", definition: "Relating to blood condition. Anemia = low blood cells. Bacteremia = bacteria in blood." },
  { term: "-uria", definition: "Relating to urine. Hematuria = blood in urine. Glycosuria = glucose in urine." },
  { term: "-algia", definition: "Pain. Neuralgia = nerve pain. Arthralgia = joint pain." },
  { term: "-megaly", definition: "Enlargement. Cardiomegaly = enlarged heart. Hepatomegaly = enlarged liver." },
  { term: "-penia", definition: "Deficiency or reduction. Leukopenia = low white blood cells. Thrombocytopenia = low platelets." },
  { term: "-rrhage", definition: "Bursting forth (of blood). Hemorrhage = bursting forth of blood." },
];

export const STUDY_METHODOLOGY = {
  title: "Evidence-Based Study Techniques for Medical Students",
  description: "Research-backed study methods that maximize learning and retention in medical school.",
  techniques: [
    {
      name: "Active Recall",
      description: "Test yourself instead of re-reading notes. Close the book and try to recall key facts, mechanisms, and clinical correlations. Research shows active recall improves long-term retention by 50% compared to passive review.",
      howTo: "After reading a topic, close your book and write down everything you remember. Then check what you missed. Use flashcards for fact-heavy subjects.",
      bestFor: "Pharmacology drug names, microbiology organisms, anatomy structures"
    },
    {
      name: "Spaced Repetition",
      description: "Review material at increasing intervals: after 1 day, then 3 days, then 7 days, then 14 days, then 30 days. This exploits the spacing effect — your brain retains information better when review is spaced out.",
      howTo: "Use Anki flashcards with the built-in spaced repetition algorithm. Create cards as you study each topic.",
      bestFor: "All subjects — especially microbiology, pharmacology, and terminology"
    },
    {
      name: "Elaborative Interrogation",
      description: "Ask 'why' and 'how' questions about every concept. Instead of memorizing that ACE inhibitors cause cough, understand WHY (bradykinin accumulation in lungs). Understanding the mechanism makes facts stick.",
      howTo: "For every fact, ask: Why does this happen? How does this work? What would happen if this didn't work?",
      bestFor: "Pathophysiology, pharmacology mechanisms, biochemistry pathways"
    },
    {
      name: "Interleaving",
      description: "Mix different topics in a single study session instead of studying one topic exhaustively. Interleaving forces your brain to discriminate between concepts, improving your ability to apply knowledge in exams.",
      howTo: "Study 45 minutes of pharmacology, then 45 minutes of pathology, then 45 minutes of anatomy in a single session.",
      bestFor: "Exam preparation, clinical reasoning"
    },
    {
      name: "Teaching Others",
      description: "Explain concepts to classmates or even to yourself out loud. The 'protégé effect' shows that teaching improves the teacher's understanding more than the learner's.",
      howTo: "Form study groups where each person teaches one topic to the group. If alone, explain concepts out loud as if teaching.",
      bestFor: "All subjects — especially complex mechanisms"
    },
    {
      name: "Visual Learning",
      description: "Draw diagrams, flowcharts, and concept maps. Medical knowledge is inherently visual — anatomy, histology, pathology, and clinical signs all benefit from visual representation.",
      howTo: "Draw pathway maps for biochemistry. Sketch anatomical structures. Make flowcharts for disease management algorithms.",
      bestFor: "Anatomy, biochemistry pathways, clinical algorithms"
    },
    {
      name: "Practice Testing",
      description: "Take practice exams under timed conditions. This is the single most effective study technique for exam performance. It reduces test anxiety and identifies knowledge gaps.",
      howTo: "Find past exam papers. Set a timer. Take the exam without notes. Grade yourself. Study your weak areas.",
      bestFor: "All exams — especially the State Examination"
    },
    {
      name: "Clinical Reasoning",
      description: "Work through clinical cases from start to finish: presentation → differential → investigation → diagnosis → management. This integrates basic science with clinical practice.",
      howTo: "Use case-based learning resources (Amboss, Osmosis cases, clinical case books). Start with simple cases and progress to complex ones.",
      bestFor: "Clinical years, OSCE preparation, State Examination"
    }
  ],
  dailySchedule: {
    description: "Suggested daily study schedule for maximum effectiveness",
    weekday: [
      "06:30 — Wake up, exercise (30 min — improves memory consolidation)",
      "07:30 — Review flashcards from previous days (30 min — spaced repetition)",
      "08:00 — Attend lectures/practicals",
      "12:00 — Lunch break (15 min — don't skip meals!)",
      "12:15 — Light review of morning's material (30 min — immediate consolidation)",
      "13:00 — Deep study session: active recall + elaboration (2 hours)",
      "15:00 — Break (15 min)",
      "15:15 — Practice problems/cases (1.5 hours)",
      "16:45 — Clinical skills practice (if clinical year) or review (30 min)",
      "17:15 — Free time / exercise / social",
      "20:00 — Evening review: teach-back or concept mapping (1 hour)",
      "21:00 — Review tomorrow's material (preview — 30 min)",
      "21:30 — Prepare for bed",
      "22:00 — Sleep (7-8 hours is NON-NEGOTIABLE for memory consolidation)"
    ],
    weekend: [
      "Use weekends for: weekly review of ALL material (spaced repetition catch-up)",
      "Practice exams under timed conditions",
      "Clinical skills practice with classmates",
      "Research project work",
      "Social activities and rest (burnout prevention!)"
    ]
  },
  examStrategies: [
    "Read the entire question before answering — don't jump to conclusions",
    "Eliminate obviously wrong answers first — improve your odds",
    "For clinical vignettes: identify the KEY finding that changes the diagnosis",
    "Manage time: allocate time per question, flag difficult ones, return later",
    "For OSCEs: think aloud, examine systematically, communicate with the patient",
    "For oral exams: structure your answer (definition → mechanism → clinical features → treatment)",
    "Day before exam: light review only, NO cramming. Sleep well."
  ]
};

export const ONLINE_RESOURCES = [
  { name: "Osmosis", url: "https://www.osmosis.org", category: "Video Lectures", description: "High-quality medical education videos with great visuals" },
  { name: "Ninja Nerd", url: "https://www.youtube.com/c/NinjaNerdLectures", category: "Video Lectures", description: "Free, detailed YouTube lectures on all medical subjects" },
  { name: "Amboss", url: "https://www.amboss.com", category: "Study Platform", description: "Comprehensive medical knowledge platform with clinical cases" },
  { name: "Sketchy Medical", url: "https://www.sketchy.com", category: "Visual Learning", description: "Memory palace technique for microbiology, pharmacology, pathology" },
  { name: "Anki", url: "https://apps.ankiweb.net", category: "Flashcards", description: "Free flashcard app with spaced repetition algorithm" },
  { name: "Khan Academy", url: "https://www.khanacademy.org", category: "Video Lectures", description: "Free courses on basic sciences (chemistry, biology, physics, statistics)" },
  { name: "UpToDate", url: "https://www.uptodate.com", category: "Clinical Reference", description: "Evidence-based clinical decision support (may be available through faculty)" },
  { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov", category: "Research", description: "Free access to biomedical literature database" },
  { name: "Radiopaedia", url: "https://radiopaedia.org", category: "Radiology", description: "Comprehensive radiology education with case studies" },
  { name: "ECG Library", url: "https://litfl.com/ecg-library", category: "Clinical Skills", description: "Life in the Fast Lane — ECG interpretation education" },
  { name: "Pathoma", url: "https://www.pathoma.com", category: "Pathology", description: "Dr. Sattar's pathology review — gold standard" },
  { name: "Physeo", url: "https://physeo.com", category: "Visual Learning", description: "Visual physiology and biochemistry education" },
];
