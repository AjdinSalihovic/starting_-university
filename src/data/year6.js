// ═══════════════════════════════════════════════════════════════════════════════
// YEAR 6 — Integration & Preparation for Practice
// ═══════════════════════════════════════════════════════════════════════════════

export const YEAR_6 = {
  year: 6,
  title: "Sixth Year",
  subtitle: "Integration & Preparation for Practice",
  description: "The final year integrates all previous learning through advanced clinical rotations, elective placements, and preparation for the State Examination (Državni ispit). Students function as junior doctors under supervision.",
  credits: 60,
  survivalTips: [
    "This year is about integration — connecting everything you've learned into clinical practice",
    "Start studying for the State Exam early — you're reviewing 6 years of content",
    "Clinical electives are your chance to explore specialties you're interested in",
    "The research project is required — choose a topic you're passionate about",
    "Form a State Exam study group — the exam is comprehensive and challenging"
  ],
  milestones: [
    "Function as a supervised junior doctor in clinical settings",
    "Manage patients independently with appropriate oversight",
    "Work effectively in multidisciplinary teams",
    "Pass the State Examination (Državni ispit)",
    "Complete a research project and thesis"
  ],
  subjects: [
    {
      id: "family-medicine",
      name: "Family Medicine and Primary Care",
      nameLatin: "Medicina Familiae et Cura Primaria",
      semester: 1, credits: 8,
      hours: { lecture: 30, practice: 100 },
      difficulty: 3, weeklyStudyHours: 6,
      whyItMatters: "Family medicine is where most healthcare happens. 80-90% of patient encounters are managed in primary care. This subject teaches the biopsychosocial approach that makes primary care effective.",
      description: "Primary care medicine, preventive care, chronic disease management, and the biopsychosocial model of health.",
      topics: ["Principles of family medicine","Continuity of care","Preventive medicine and health screening","Cardiovascular risk assessment","Diabetes management in primary care","Chronic pain management","Mental health in primary care","Child health: immunization, development","Women's health: contraception, screening","Geriatric assessment and frailty","Palliative care in the community","Health promotion and lifestyle counseling","Communication skills: breaking bad news","Practice management","Home visits"],
      topicDetails: {},
      diseases: ["Hypertension — most common reason for primary care visit","Type 2 diabetes — management in primary care setting","Depression and anxiety — most common mental health conditions","COPD — smoking cessation and long-term management","Chronic low back pain","Obesity and metabolic syndrome","Heart failure — community management","Dementia — community support"],
      highYieldFacts: ["80% of healthcare delivery happens in primary care","Cardiovascular risk assessment: use SCORE or Framingham risk calculator","Smoking cessation: 5 A's — Ask, Advise, Assess, Assist, Arrange follow-up","HbA1c target for most Type 2 DM: <53 mmol/mol (<7%)","Preventive screening saves lives: cervical (Pap), breast (mammography), colorectal (colonoscopy)"],
      mnemonics: [{ term: "5 A's of smoking cessation", mnemonic: "Ask, Advise, Assess willingness, Assist (NRT/pharmacotherapy), Arrange follow-up" }],
      practicalSkills: ["Manage common primary care conditions","Perform preventive health assessments","Counsel on lifestyle modification","Manage chronic diseases","Conduct home visits","Break bad news to patients","Coordinate multidisciplinary care"],
      clinicalCorrelation: "Family medicine teaches you to treat the WHOLE person, not just the disease. Social determinants, mental health, family dynamics, and patient preferences all matter.",
      studyTips: ["Study the biopsychosocial model — it's the foundation of family medicine","Practice preventive screening guidelines","Focus on chronic disease management protocols","Learn motivational interviewing techniques","This rotation is about communication as much as medicine"],
      onlineResources: [
        { name: "Oxford Handbook of General Practice", description: "Comprehensive primary care reference" },
        { name: "UpToDate Primary Care", description: "Evidence-based primary care management" }
      ],
      keyTextbooks: ["Textbook of Family Medicine (McWhinney)","Oxford Handbook of General Practice","Bates' Guide (primary care chapters)"],
      prerequisites: ["internal-medicine","pediatrics","psychiatry"],
      relatedSubjects: ["public-health","forensic-medicine"],
      examFormat: "Written exam + clinical portfolio + case discussions",
      color: "#27AE60"
    },
    {
      id: "forensic-medicine",
      name: "Forensic Medicine and Medical Law",
      nameLatin: "Medicina Forensis et Ius Medicum",
      semester: 1, credits: 5,
      hours: { lecture: 30, practice: 30 },
      difficulty: 2, weeklyStudyHours: 4,
      whyItMatters: "Forensic medicine connects medicine to law. Every doctor may need to complete a death certificate, assess injuries in a legal context, or serve as an expert witness.",
      description: "Legal aspects of medicine, forensic pathology, death investigation, toxicology, and medical expert testimony.",
      topics: ["Introduction to forensic medicine","Death: definitions, certification, and reporting","Forensic pathology: causes and mechanisms of death","Autopsy: types and significance","Forensic toxicology","Sexual assault examination","Forensic identification: dental, DNA, fingerprints","Forensic age estimation","Medical malpractice and expert testimony","Medical liability in BiH law","Occupational medicine and disability","Insurance medicine","Road traffic accidents","Medical records as legal documents","Organ and tissue donation: legal framework"],
      topicDetails: {},
      diseases: [],
      highYieldFacts: ["Brain death = irreversible cessation of ALL brain functions (including brainstem)","Death certification: immediate cause → underlying cause → contributory factors","Forensic autopsy: ordered by prosecutor; clinical autopsy: family consent required","Toxicology: alcohol levels, drug screening, heavy metals, poisoning","Sexual assault: forensic evidence collection within 72 hours","Medical malpractice: duty of care → breach → causation → damages"],
      mnemonics: [{ term: "Brain death criteria", mnemonic: "No reflexes (pupillary, corneal, vestibular, cough), no spontaneous respiration, deep coma, confirmed by 2 clinical exams 6 hours apart + confirmatory test" }],
      practicalSkills: ["Complete death certificates correctly","Recognize signs of violence and abuse","Collect forensic evidence properly","Understand medical liability","Provide expert testimony"],
      clinicalCorrelation: "Forensic medicine appears in everyday practice: death certification, injury documentation, child abuse reporting, and understanding your legal obligations as a doctor.",
      studyTips: ["Study death certification — it's a skill you'll need immediately","Know the legal requirements for reporting in BiH","Focus on practical scenarios: how to document injuries, how to complete forms","Study toxicology basics — drug levels and interpretation"],
      onlineResources: [
        { name: "Knight's Forensic Medicine (online)", description: "Standard forensic medicine reference" }
      ],
      keyTextbooks: ["Knight's Forensic Medicine","DiMaio & DiMaio — Forensic Pathology","Oxford Handbook of Forensic Medicine"],
      prerequisites: ["pathology","medical-ethics"],
      relatedSubjects: ["medical-ethics","public-health"],
      examFormat: "Written exam + case-based assessment",
      color: "#34495E"
    },
    {
      id: "public-health",
      name: "Public Health and Preventive Medicine",
      nameLatin: "Sanitas Publica et Medicina Preventiva",
      semester: 1, credits: 5,
      hours: { lecture: 30, practice: 20 },
      difficulty: 2, weeklyStudyHours: 4,
      whyItMatters: "Public health shapes the health of entire populations. Understanding epidemiology, health policy, and prevention strategies is essential for evidence-based healthcare.",
      description: "Population health, epidemiology, health systems management, and public health interventions.",
      topics: ["Principles of public health","Social determinants of health","Health promotion and disease prevention","Nutrition and public health","Environmental and occupational health","Health systems: organization and financing","Health policy in BiH","Epidemiological methods in practice","Infection control and prevention","Vaccination programs","Screening programs","Mental health at population level","Global health challenges","Health economics basics","Quality improvement in healthcare"],
      topicDetails: {},
      diseases: [],
      highYieldFacts: ["Non-communicable diseases cause 71% of all deaths globally","Leading risk factors: high blood pressure, smoking, high blood sugar, high BMI, air pollution","BiH vaccination schedule: follow WHO/EC regional schedule","Screening programs: must satisfy Wilson & Jungner criteria (appropriate condition, acceptable test, clear treatment pathway)","Health economics: cost-effectiveness analysis (CEA), quality-adjusted life years (QALYs)"],
      mnemonics: [{ term: "Wilson & Jungner screening criteria", mnemonic: "10 criteria: important health problem, accepted treatment, facilities, recognizable early stage, suitable test, case finding, natural history understood, agreed policy, cost-effective, ongoing process" }],
      practicalSkills: ["Conduct epidemiological investigations","Design public health interventions","Analyze health data","Implement infection control measures","Evaluate health programs","Write health policy briefs"],
      clinicalCorrelation: "Every clinical decision has public health implications. Vaccination, screening, infection control, and health promotion are all public health activities that happen at the individual patient level.",
      studyTips: ["Focus on the Bosnian healthcare system — it's unique and will be tested","Study epidemiological study designs and their strengths/weaknesses","Learn screening criteria — they're always on exams","Connect population health to individual clinical practice"],
      onlineResources: [
        { name: "WHO Health Topics", description: "Comprehensive global health information" },
        { name: "ECDC", description: "European Centre for Disease Prevention and Control" }
      ],
      keyTextbooks: ["Gordis Epidemiology","Last — Maxcy-Rosenau-Last Public Health","Oxford Textbook of Public Health"],
      prerequisites: ["medical-statistics","medical-sociology"],
      relatedSubjects: ["family-medicine","forensic-medicine"],
      examFormat: "Written exam + public health project",
      color: "#16A085"
    },
    {
      id: "clinical-electives",
      name: "Clinical Electives and Clerkships",
      nameLatin: "Clerkships Electivi",
      semester: 1, credits: 12,
      hours: { lecture: 0, practice: 200 },
      difficulty: 4, weeklyStudyHours: 8,
      whyItMatters: "This is your transition from student to doctor. Clerkships let you experience different specialties firsthand and develop the clinical judgment that comes from seeing real patients daily.",
      description: "Supervised clinical practice in chosen specialties. Students function as junior doctors, managing patients under supervision.",
      topics: ["Internal Medicine clerkship","Surgery clerkship","Pediatrics clerkship","Obstetrics and Gynecology clerkship","Emergency Medicine clerkship","Psychiatry clerkship","General Practice clerkship","Elective placement (student choice)","Night shifts and on-call duties","Multidisciplinary team participation","Clinical audit","Research project supervision"],
      topicDetails: {},
      diseases: ["All common conditions across all specialties","Complex multi-system patients","Postoperative complications","Obstetric emergencies","Pediatric emergencies"],
      highYieldFacts: ["Clerkship is where everything comes together — study each patient's case thoroughly","Keep a detailed logbook — you'll need it for the state exam","Present patients on rounds systematically: complaint → history → examination → investigations → assessment → plan","Call shifts teach more than any textbook — embrace them","Your clinical portfolio is your professional record"],
      mnemonics: [{ term: "Clinical presentation format", mnemonic: "SBAR: Situation, Background, Assessment, Recommendation — standard handoff/communication tool" }],
      practicalSkills: ["Manage patients independently (supervised)","Perform procedures: venipuncture, IV cannulation, urinary catheterization, NG tube insertion","Write accurate clinical documentation","Present patients on ward rounds","Communicate with multidisciplinary teams","Manage on-call duties","Perform clinical audit"],
      clinicalCorrelation: "Clinical electives are the culmination of medical education. This is where you develop the clinical judgment that will define your practice as a doctor.",
      studyTips: ["Study each patient's case — read about their condition every night","Keep a logbook of procedures and clinical experiences","Present patients systematically — it's how residents assess you","Ask for feedback — it's the fastest way to improve","Start thinking about your future specialization"],
      onlineResources: [
        { name: "Oxford Handbook for the Foundation Programme", description: "Practical guide for junior doctors" },
        { name: "AMA Steps Forward", description: "Clinical skills and professional development" }
      ],
      keyTextbooks: ["Oxford Handbook for the Foundation Programme","MacLeod's Clinical Examination","The Junior Doctor's Survival Guide"],
      prerequisites: ["internal-medicine","surgery","pediatrics","gynecology","psychiatry"],
      relatedSubjects: ["state-exam"],
      examFormat: "Clinical assessment + portfolio + logbook + supervisor evaluations",
      color: "#E67E22"
    },
    {
      id: "research-methods",
      name: "Research Methods in Medicine",
      nameLatin: "Methodi Investigationis in Medicina",
      semester: 2, credits: 5,
      hours: { lecture: 20, practice: 30 },
      difficulty: 3, weeklyStudyHours: 5,
      whyItMatters: "Medical research drives progress. Understanding methodology lets you critically evaluate new treatments, design studies, and contribute to medical knowledge.",
      description: "Medical research methodology, scientific writing, and preparation of the final thesis.",
      topics: ["Research methodology in medicine","Literature search and database use","Critical appraisal of medical literature","Study design: observational and experimental","Biostatistics in research","Writing a research proposal","Scientific writing: IMRAD format","Ethics in medical research","Presentation skills","Final thesis preparation and defense"],
      topicDetails: {},
      diseases: [],
      highYieldFacts: ["IMRAD format: Introduction, Methods, Results, and Discussion","Critical appraisal: ask PICO (Population, Intervention, Comparison, Outcome)","Levels of evidence: systematic reviews > RCTs > cohort > case-control > case reports","CONSORT guidelines for RCTs, STROBE for observational studies","Your thesis must be a genuine contribution to medical knowledge"],
      mnemonics: [{ term: "PICO framework", mnemonic: "Population/Problem, Intervention, Comparison, Outcome — defines a focused clinical question" },{ term: "IMRAD", mnemonic: "Introduction, Methods, Results, And Discussion — standard scientific paper format" }],
      practicalSkills: ["Search PubMed and other databases effectively","Critically appraise medical literature","Write a research proposal","Conduct data collection and analysis","Write scientific papers","Defend your thesis publicly","Present at conferences"],
      clinicalCorrelation: "Evidence-based medicine requires the ability to read, understand, and critically evaluate research. Your thesis is your first contribution to medical science.",
      studyTips: ["Choose a thesis topic you're genuinely interested in — you'll spend months on it","Start your literature review early","Learn reference management software (Zotero, Mendeley)","Practice scientific writing — it's different from clinical writing","Present at student conferences for experience"],
      onlineResources: [
        { name: "PubMed Tutorial", description: "How to search and use PubMed effectively" },
        { name: "Cochrane Library", description: "Systematic reviews and meta-analyses" }
      ],
      keyTextbooks: ["How to Read a Paper (Greenhalgh)","Research Methods in Medicine","The Elements of Research in Medicine"],
      prerequisites: ["medical-statistics"],
      relatedSubjects: ["state-exam"],
      examFormat: "Research proposal + thesis defense",
      color: "#8E44AD"
    },
    {
      id: "state-exam",
      name: "State Examination Preparation",
      nameLatin: "Praeparatio Examinationis Nationalis",
      semester: 2, credits: 25,
      hours: { lecture: 100, practice: 100 },
      difficulty: 5, weeklyStudyHours: 20,
      whyItMatters: "The State Examination (Državni ispit) is the final hurdle. It covers all 6 years of medical education and determines your eligibility to practice medicine in Bosnia and Herzegovina.",
      description: "Comprehensive review of all medical subjects in preparation for the State Examination. Covers the entire 6-year curriculum.",
      topics: ["Anatomy comprehensive review","Physiology and biochemistry review","Pathology and pathophysiology review","Pharmacology comprehensive review","Microbiology and immunology review","Internal medicine comprehensive review","Surgery comprehensive review","Pediatrics comprehensive review","Gynecology and obstetrics review","Neurology and psychiatry review","Emergency medicine review","Public health and preventive medicine review","Medical ethics and law review","Clinical examination skills review","Practice questions and mock examinations"],
      topicDetails: {},
      diseases: [],
      highYieldFacts: ["The State Examination covers ALL subjects from all 6 years","Structure: written (MCQ + short answer) + oral + practical","Start reviewing in January — 5 months of systematic review","Use past examination papers — they reveal the exam style and emphasis","Focus on HIGH-YIELD topics: cardiology, pharmacology, pathology, internal medicine","The exam tests integration: connecting basic science to clinical practice"],
      mnemonics: [{ term: "State exam preparation", mnemonic: "Review subjects in reverse order: Year 6 → Year 1. This reinforces recent learning first, then builds back to foundations." }],
      practicalSkills: ["Comprehensive clinical examination","Present complex cases systematically","Integrate basic and clinical sciences","Manage time during examinations","Handle examination pressure"],
      clinicalCorrelation: "The State Examination tests whether you can safely practice medicine. It's designed to ensure you have the knowledge and clinical reasoning skills to be a competent doctor.",
      studyTips: ["Start early — don't wait until April","Make a study schedule and stick to it","Study in groups — teach each other (teaching is the best learning)","Use active recall: practice questions, not passive reading","Review your own notes from all years — they're your best resource","Take practice exams under timed conditions","Get enough sleep — fatigue destroys performance","Focus on weak areas, not just comfortable topics"],
      onlineResources: [
        { name: "Past exam papers (available from faculty)", description: "The most important study resource" },
        { name: "AMBOSS Study Plan", description: "Structured review for comprehensive exams" },
        { name: "USMLE Step 1 review books", description: "Supplementary review for basic sciences" }
      ],
      keyTextbooks: ["All textbooks from previous years","USMLE Step 1 and Step 2 CK review books (supplementary)","Past examination papers","Oxford Handbook Collection"],
      prerequisites: ["All previous subjects"],
      relatedSubjects: [],
      examFormat: "State Examination (Državni ispit) — Written (MCQ + short answer) + Oral examination + Practical clinical skills assessment",
      color: "#C0392B"
    }
  ]
};
