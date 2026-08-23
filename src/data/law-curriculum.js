// ═══════════════════════════════════════════════════════════════════════════════
// Faculty of Law — Undergraduate Law Program
// Inspired by University of Tuzla, Faculty of Law
// 4-Year Bachelor Program (240 ECTS) — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const LAW_CURRICULUM = {
  1: {
    title: "Foundations of Legal Science",
    subtitle: "Year 1 — Building Blocks of Law",
    description: "Master the fundamental concepts of legal theory, constitutional principles, civil law, and legal methodology that form the backbone of every legal system.",
    credits: 60,
    survivalTips: [
      "Read cases actively — don't just memorize, understand the reasoning",
      "Start building a case brief collection from day one",
      "Join a moot court or legal discussion group early",
      "Learn to write legal arguments — clarity is everything in law",
      "Don't skip Roman Law — it's the root of civil law systems"
    ],
    subjects: [
      {
        id: "intro-legal-theory",
        name: "Introduction to Legal Theory",
        nameLatin: "Introductio ad Theoriam Iuris",
        semester: 1,
        credits: 7,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Fundamental concepts of law — what is law, legal positivism, natural law, legal systems, sources of law, and the relationship between law and morality.",
        whyItMatters: "Legal theory is the philosophical foundation of every legal argument. Understanding 'what is law' determines how you interpret and apply every statute.",
        examFormat: "Written exam (60%) + Essay (20%) + Case analysis (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and nature of law",
          "Legal positivism (Austin, Kelsen, Hart)",
          "Natural law theory (Aquinas, Finnis)",
          "Legal realism (Holmes, Llewellyn)",
          "Sources of law (constitution, statute, custom, precedent)",
          "Legal norms and their structure",
          "Interpretation of law (systematic, teleological, literal)",
          "Hierarchy of norms (Kelsen's pyramid)",
          "Relationship between law and morality",
          "Introduction to legal systems (civil law vs common law)"
        ],
        topicDetails: {
          "Concept and nature of law": "Explore competing definitions of law. Understand the difference between law as rules, law as commands, and law as principles. Engage with Hart's 'The Concept of Law'.",
          "Legal positivism (Austin, Kelsen, Hart)": "Austin: law as command backed by sanction. Kelsen: Pure Theory of Law with the Grundnorm. Hart: primary and secondary rules, the rule of recognition.",
          "Natural law theory (Aquinas, Finnis)": "Law derives from moral principles or human nature. Finnis's natural law theory: basic goods, practical reasonableness. 'Lex injusta non est lex' — an unjust law is no law.",
          "Legal realism (Holmes, Llewellyn)": "Law is what judges actually do, not what statutes say. The 'bad man' perspective — law as predictions of court decisions.",
          "Sources of law (constitution, statute, custom, precedent)": "Constitution as supreme law. Statutory legislation. Customary law. Judicial precedent (stare decisis). International law as a source.",
          "Legal norms and their structure": "The Ought-If-Then structure (Hypothetical imperative). Sanction as a necessary component. Norms vs rules vs principles.",
          "Interpretation of law (systematic, teleological, literal)": "Literal interpretation: plain meaning. Systematic: context within legal framework. Teleological: purpose behind the law. Historical: legislative intent.",
          "Hierarchy of norms (Kelsen's pyramid)": "Kelsen's Stufenbau theory — constitution at top, delegated legislation below, individual acts at bottom. Every norm derives validity from the norm above it."
        },
        keyConcepts: [
          "The difference between 'is' (facts) and 'ought' (norms) — Hume's guillotine",
          "Hart's concept of law: primary rules (duties) + secondary rules (recognition, change, adjudication)",
          "Kelsen's Grundnorm — the hypothetical basic norm that grounds all other norms",
          "Interpretation is unavoidable — no statute is self-applying",
          "Legal systems can be centralized or decentralized (Hart)"
        ],
        highYieldFacts: [
          "Hart's rule of recognition: the social rule that identifies valid sources of law in a legal system",
          "Kelsen's hierarchy: Constitution → Statutes → Regulations → Individual acts",
          "Natural law: 'lex injusta non est lex' — an unjust law is not law at all",
          "Legal positivism separates law from morality — law can be morally wrong and still be valid",
          "Dworkin criticized Hart: law includes principles, not just rules ('Law's Empire')"
        ],
        mnemonics: [
          { term: "Main Legal Theories", mnemonic: "Positivism = What is enacted. Natural Law = What is moral. Realism = What judges do. Remember: 'PRN for Law'" },
          { term: "Hart's Rules", mnemonic: "Primary = duties. Secondary = recognition, change, adjudication. Remember: 'PCR — People Can Recognize (change) Adjudicate'" },
          { term: "Interpretation Methods", mnemonic: "Literal, Systematic, Teleological, Historical — 'Let's Think Historically'" }
        ],
        practicalSkills: [
          "Analyze and brief legal cases using IRAC method",
          "Distinguish between legal rules and legal principles",
          "Apply different methods of statutory interpretation",
          "Write structured legal essays",
          "Identify the sources of law in a given legal problem"
        ],
        learningOutcomes: [
          "Explain major legal theories and their implications",
          "Identify and classify sources of law in civil law systems",
          "Apply methods of legal interpretation to statutory provisions",
          "Analyze the relationship between law, morality, and justice",
          "Write structured legal arguments using established methodology"
        ],
        clinicalCorrelation: "Legal theory is the 'anatomy' of law — without understanding the foundational structure, you cannot apply any legal rule correctly.",
        studyTips: [
          "Read Hart's 'The Concept of Law' — it's the most cited work in legal philosophy",
          "Practice IRAC (Issue, Rule, Application, Conclusion) for case analysis",
          "Write short essays on legal philosophy topics weekly",
          "Discuss theories with classmates — debate sharpens understanding",
          "Connect abstract theory to real cases you read in other courses"
        ],
        keyTextbooks: [
          "The Concept of Law (H.L.A. Hart)",
          "Pure Theory of Law (Hans Kelsen)",
          "Jurisprudence (G.L. Williams)",
          "An Introduction to Legal Theory (David Lyons)"
        ],
        prerequisites: [],
        relatedSubjects: ["constitutional-law-1", "roman-law"],
        onlineResources: [
          { name: "Stanford Encyclopedia of Philosophy — Philosophy of Law", description: "Comprehensive overview of legal philosophy" },
          { name: "Justice (Michael Sandel — Harvard/YouTube)", description: "Famous course on justice, law, and morality" },
          { name: "Oxford Handbook of Jurisprudence", description: "Advanced legal theory readings" },
          { name: "Legal Theory Blog", description: "Current debates in legal philosophy" }
        ]
      },
      {
        id: "constitutional-law-1",
        name: "Constitutional Law I",
        nameLatin: "Ius Constitutionale I",
        semester: 1,
        credits: 7,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 9,
        description: "The foundations of constitutional law — state structure, separation of powers, fundamental rights, constitutional review, and the constitutional framework of Bosnia & Herzegovina.",
        whyItMatters: "Constitutional law is the supreme law of any state. Every other law must conform to it. Understanding it is essential for every lawyer.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Oral exam (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and functions of a constitution",
          "Types of constitutions (rigid vs flexible, written vs unwritten)",
          "Constitutionalism and the rule of law",
          "Separation of powers (Montesquieu, modern doctrine)",
          "State structure (unitary vs federal, centralization)",
          "Constitution of Bosnia & Herzegovina — overview",
          "The Dayton Peace Agreement and constitutional framework",
          "Constitutional Court — role and jurisdiction",
          "Amendment of the constitution",
          "Comparative constitutional law (Germany, USA, UK)"
        ],
        topicDetails: {
          "Concept and functions of a constitution": "A constitution as supreme law: organizes state power, protects rights, establishes legitimacy. Functions: constitutive, legitimizing, limiting, integrating.",
          "Types of constitutions (rigid vs flexible, written vs unwritten)": "Rigid: special amendment procedure (USA, BiH). Flexible: ordinary legislative process (UK). Written vs unwritten: most states have written constitutions; only a few (UK, NZ) rely on conventions.",
          "Constitutionalism and the rule of law": "Government limited by law. Rule of law (Dicey): no punishment without law, equality before law, rights protected by courts.",
          "Separation of powers (Montesquieu, modern doctrine)": "Legislative, executive, judicial — each checks the other. Modern understanding: functional separation, not absolute isolation.",
          "The Dayton Peace Agreement and constitutional framework": "Dayton (1995): ended Bosnian War. Created two entities (FBiH, RS), complex power-sharing. The Constitution of BiH is Annex 4 of the Dayton Agreement."
        },
        keyConcepts: [
          "Constitution is supreme law — all other laws must conform",
          "Separation of powers prevents tyranny",
          "The rule of law means everyone is subject to the law, including government",
          "Fundamental rights can only be limited by law and proportionally",
          "Constitutional review ensures legislative conformity with the constitution"
        ],
        highYieldFacts: [
          "The Constitution of BiH was signed as Annex 4 of the Dayton Peace Agreement (1995)",
          "BiH has a bicameral Parliamentary Assembly (House of Representatives + House of Peoples)",
          "The Constitutional Court of BiH has 9 members (4 elected by the European Court of Human Rights)",
          "Germany's Basic Law (Grundgesetz) inspired modern constitutionalism with the eternity clause (Art. 79)",
          "Marbury v. Madison (1803) established judicial review in the USA"
        ],
        mnemonics: [
          { term: "Separation of Powers", mnemonic: "Legislative = Makes law. Executive = Enforces law. Judicial = Interprets law. Remember: 'LEJ — Laws Enforce Justice'" },
          { term: "Dayton Structure", mnemonic: "Two Entities (FBiH, RS) + Brčko District. Remember: '2+1 = Dayton'" },
          { term: "Constitutional Functions", mnemonic: "Organize, Legitimize, Limit, Integrate — 'OLLI the Constitution'" }
        ],
        practicalSkills: [
          "Analyze constitutional provisions and their application",
          "Write constitutional law essays using proper methodology",
          "Compare constitutional structures across countries",
          "Identify constitutional issues in legal problems",
          "Read and interpret constitutional court decisions"
        ],
        learningOutcomes: [
          "Explain the foundations of constitutionalism and the rule of law",
          "Describe the constitutional structure of Bosnia & Herzegovina",
          "Analyze separation of powers in different legal systems",
          "Apply constitutional principles to concrete legal problems",
          "Evaluate the role of constitutional courts in democratic societies"
        ],
        clinicalCorrelation: "Constitutional law is the 'cardiology' of law — it governs the heart of the state and the flow of power through every organ.",
        studyTips: [
          "Read the Constitution of BiH thoroughly — multiple times",
          "Compare BiH constitutional provisions with Germany's Basic Law",
          "Study landmark constitutional court decisions",
          "Practice constitutional essay writing — structure is crucial",
          "Understand the Dayton Agreement's political context"
        ],
        keyTextbooks: [
          "Constitutional Law (Ernest Corwin)",
          "The Spirit of the Laws (Montesquieu)",
          "Constitutional Law of Bosnia and Herzegovina (various authors)",
          "Lives of the Constitution (Stephen Elias)"
        ],
        prerequisites: [],
        relatedSubjects: ["intro-legal-theory", "constitutional-law-2"],
        onlineResources: [
          { name: "Constitution of BiH (Official)", description: "Full text of the Constitution as Annex 4 of Dayton" },
          { name: "Constitutional Court of BiH", description: "Decisions and jurisprudence of the Constitutional Court" },
          { name: "Oxford Constitutional Law", description: "Comparative constitutional law resources" },
          { name: "Freedom House — Nations in Transit", description: "Analysis of constitutional developments in BiH" }
        ]
      },
      {
        id: "roman-law",
        name: "Roman Law",
        nameLatin: "Ius Romanum",
        semester: 1,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "The foundations of Roman law — the Twelve Tables, Justinian's Corpus Iuris Civilis, legal persons, property, obligations, and the enduring legacy of Roman law in modern civil law systems.",
        whyItMatters: "Roman law is the mother of all civil law systems. Understanding it explains why modern legal concepts (contracts, property, torts) work the way they do.",
        examFormat: "Written exam (70%) + Essay on Roman legal institution (30%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "History of Roman law (archaic, classical, post-classical periods)",
          "The Twelve Tables (450 BC)",
          "Sources of Roman law (leges, senatus consulta, edicta, responsa)",
          "Corpus Iuris Civilis (Codex, Digesta, Institutiones, Novellae)",
          "Legal persons (persona, caput, status)",
          "Roman property law (dominium, possessio, servitutes)",
          "Roman law of obligations (contractus, delicta)",
          "Roman contract types (sale, hire, partnership, mandate)",
          "Roman inheritance law (testamentum, intestate succession)",
          "Influence of Roman law on modern legal systems"
        ],
        topicDetails: {
          "History of Roman law (archaic, classical, post-classical periods)": "Archaic period: customary law, Twelve Tables. Classical period (1st-3rd c.): golden age of jurisprudence (Gaius, Ulpian, Papinian). Post-classical: Justinian's codification (529-534 AD).",
          "The Twelve Tables (450 BC)": "First written Roman law. Created by a commission of ten men (decemviri). Covered procedure, property, family, tort, public law. Foundation of Roman legal tradition.",
          "Corpus Iuris Civilis (Codex, Digesta, Institutiones, Novellae)": "Justinian's codification: Codex (imperial constitutions), Digesta (writings of classical jurists), Institutiones (textbook), Novellae (new laws). Preserved Roman law for posterity.",
          "Legal persons (persona, caput, status)": "Caput = legal status. Three statuses: libertas (freedom), civitas (citizenship), familia (family position). Only free citizens had full legal capacity.",
          "Roman property law (dominium, possessio, servitutes)": "Dominium = full ownership. Possessio = factual control with intent. Servitutes = encumbrances on property (easements). Usucapio = acquisition by long possession."
        },
        keyConcepts: [
          "Roman law is the foundation of continental European legal systems",
          "Justinian's Digest preserved the wisdom of classical Roman jurists",
          "The distinction between ius civile (citizens) and ius gentium (all peoples)",
          "Roman contract law distinguished between specific contract types",
          "Ownership (dominium) was the broadest property right"
        ],
        highYieldFacts: [
          "The Twelve Tables (450 BC) were the foundation of written Roman law",
          "Justinian's Corpus Iuris Civilis was compiled 529-534 AD",
          "Gaius's Institutes divided law into persons, things, and actions",
          "Papinian was considered the greatest Roman jurist",
          "Roman law influenced the Napoleonic Code, German BGB, and most modern civil codes"
        ],
        mnemonics: [
          { term: "Justinian's Corpus", mnemonic: "Codex, Digesta, Institutiones, Novellae — 'CDIN' like 'CDs are IN'" },
          { term: "Three Statuses (Caput)", mnemonic: "Libertas (freedom), Civitas (citizenship), Familia (family) — 'LCF: Libertas Counts First'" },
          { term: "Roman Law Periods", mnemonic: "Archaic → Classical → Post-classical — 'ACP: Always Classify Properly'" }
        ],
        practicalSkills: [
          "Read and analyze passages from the Digesta in translation",
          "Identify Roman legal concepts in modern law",
          "Apply Roman property and contract principles to hypothetical cases",
          "Write about Roman legal institutions with proper terminology",
          "Compare Roman law with modern civil code provisions"
        ],
        learningOutcomes: [
          "Describe the historical development of Roman law",
          "Explain key Roman legal institutions (property, obligations, persons)",
          "Identify the influence of Roman law on modern legal systems",
          "Analyze Roman legal reasoning and methodology",
          "Apply Roman legal concepts to comparative legal analysis"
        ],
        clinicalCorrelation: "Roman law is the 'DNA' of civil law — every modern legal concept traces its genetic code back to Rome.",
        studyTips: [
          "Read Justinian's Institutes — it's structured like a modern textbook",
          "Focus on understanding concepts, not memorizing Latin terms",
          "Draw parallels between Roman institutions and modern law",
          "Learn basic Latin legal terminology — it appears everywhere",
          "Practice reconstructing Roman legal arguments"
        ],
        keyTextbooks: [
          "Roman Law (Alan Watson)",
          "Justinian's Institutes (Peter Birks & Grant McLeod)",
          "Roman Law and Common Law (F.H. Lawson)",
          "An Introduction to Roman Law (Ernst Levy)"
        ],
        prerequisites: [],
        relatedSubjects: ["intro-legal-theory", "civil-law-1"],
        onlineResources: [
          { name: "The Roman Law Library (Yale)", description: "Digitized Roman law texts and resources" },
          { name: "Digesta of Justinian (online)", description: "English translation of key selections" },
          { name: "Roman Law — Wikipedia (comprehensive)", description: "Good overview for beginners" },
          { name: "Clio — Ancient Law", description: "Comparative ancient legal systems" }
        ]
      },
      {
        id: "civil-law-1",
        name: "Civil Law I — General Part",
        nameLatin: "Ius Civile I — Pars Generalis",
        semester: 1,
        credits: 7,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 9,
        description: "The foundations of civil law — legal persons, natural persons, legal capacity, will, representation, objects of rights, time limits, and prescription.",
        whyItMatters: "Civil law governs everyday life — contracts, property, family, inheritance. The General Part is the framework upon which all civil law branches rest.",
        examFormat: "Written exam (60%) + Case analysis (40%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Structure of the civil law system",
          "Natural persons — legal capacity and capacity to act",
          "Legal persons (types, formation, dissolution)",
          "Will and declaration of intent (Willenserklärung)",
          "Defects of will (error, fraud, duress, simulation)",
          "代理 (Representation / Stellvertretung)",
          "Objects of rights (things, rights, services)",
          "Time in law (calculation, deadlines)",
          "Statute of limitations / prescription",
          "Exercise of civil rights and duties"
        ],
        topicDetails: {
          "Natural persons — legal capacity and capacity to act": "Legal capacity (Rechtsfähigkeit): begins at birth, ends at death. Capacity to act (Geschäftsfähigkeit): full at 18, limited for minors, none for incapacitated persons.",
          "Legal persons (types, formation, dissolution)": "Associations (Vereine), foundations (Stiftungen), corporations (Kapitalgesellschaften). Formation: registration, statutes. Dissolution: by resolution, court order, insolvency.",
          "Will and declaration of intent (Willenserklärung)": "The meeting of offer (Angebot) and acceptance (Annahme). Objective theory of will — what a reasonable person would understand. Rechtsgeschäft = legal transaction.",
          "Defects of will (error, fraud, duress, simulation)": "Error in substance (error in negotio, in corpore, in persona). Fraud (arglistige Täuschung). Duress (widerrechtliche Drohung). Simulation (Scheingeschäft) — void.",
          "Statute of limitations / prescription": "General limitation period: varies by jurisdiction (3-10 years). Interrupts and suspends. Debts become unenforceable, not extinguished (in most systems)."
        },
        keyConcepts: [
          "Legal capacity ≠ capacity to act — everyone has the former, not everyone has the latter",
          "The declaration of intent must match the objective understanding of the recipient",
          "Defects of will can void or voidable legal transactions",
          "Legal persons have rights and duties similar to natural persons",
          "Prescription protects legal certainty and stability"
        ],
        highYieldFacts: [
          "Legal capacity begins at birth (live birth required) and ends at death",
          "In BiH, full capacity to act is reached at age 18",
          "Simulation (Scheingeschäft) is always void — both the visible and hidden transactions",
          "Error in substance (Irrtum über den Geschäftsgrund) can make a contract voidable",
          "Prescription periods: general claim = 3 years, property claims = 10 years (BiH ZOO)"
        ],
        mnemonics: [
          { term: "Defects of Will", mnemonic: "Error, Fraud, Duress, Simulation — 'EFDS: Every Flaw Deserves Scrutiny'" },
          { term: "Capacity vs Capacity to Act", mnemonic: "Legal capacity = Born (Rechtsfähigkeit). Capacity to act = 18 (Geschäftsfähigkeit)" },
          { term: "Types of Error", mnemonic: "Negotio (wrong type of contract), Corpore (wrong object), Persona (wrong person) — 'NCP'" }
        ],
        practicalSkills: [
          "Analyze legal capacity issues in case problems",
          "Identify defects of will in hypothetical scenarios",
          "Apply prescription rules to legal claims",
          "Distinguish between natural and legal persons",
          "Draft basic legal declarations following proper form"
        ],
        learningOutcomes: [
          "Explain the distinction between legal capacity and capacity to act",
          "Identify and classify defects of will",
          "Apply rules on prescription to legal claims",
          "Describe the formation and dissolution of legal persons",
          "Analyze cases involving representation and agency"
        ],
        clinicalCorrelation: "Civil law General Part is the 'physiology' of law — understanding how the legal organism functions at the most basic level.",
        studyTips: [
          "Master the distinction between legal capacity and capacity to act",
          "Practice case analysis — apply rules to hypothetical facts",
          "Read the relevant civil code provisions alongside the textbook",
          "Create flowcharts for legal capacity and will defects",
          "Work through practice exams with time limits"
        ],
        keyTextbooks: [
          "Bürgerliches Recht (Dieter Medicus)",
          "Allgemeines Bürgerliches Recht (Peter Bydlinski)",
          "Zakon o obligacionim odnosima (BiH)",
          "Introduction to the Law of Obligations (Andrew Burrows)"
        ],
        prerequisites: [],
        relatedSubjects: ["civil-law-2", "roman-law"],
        onlineResources: [
          { name: "Gesamtes Recht (Austrian law portal)", description: "Full civil code with commentary" },
          { name: "Beck-online", description: "German civil law database" },
          { name: "Law Teacher Net", description: "Civil law exercises and case studies" },
          { name: "Legal Dictionary (jura.de)", description: "Legal terminology in German/English" }
        ]
      },
      {
        id: "legal-methodology",
        name: "Legal Methodology & Legal Writing",
        nameLatin: "Methodologia Iuris et Ars Scribendi Iuridice",
        semester: 2,
        credits: 5,
        color: "#d08040",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Methods of legal reasoning, argumentation, and writing — IRAC, CASEN, legal essays, case briefs, and the fundamentals of legal argumentation.",
        whyItMatters: "Legal writing is the lawyer's primary tool. Every legal document — from a contract to a court brief — requires precise, structured writing.",
        examFormat: "Written exam (40%) + Legal writing portfolio (40%) + Oral presentation (20%)",
        hours: { lecture: 2, practice: 3, lab: 0 },
        topics: [
          "IRAC method (Issue, Rule, Application, Conclusion)",
          "CASEN method (Case, Analysis, Synthesis, Evaluation, New rule)",
          "Structure of legal arguments",
          "Legal essay writing (Einleitung, Hauptteil, Schluss)",
          "Case briefs and case notes",
          "Statutory interpretation in practice",
          "Legal rhetoric and persuasion",
          "Citation conventions (footnotes, legal citations)",
          "Common legal writing mistakes",
          "Introduction to legal research methods"
        ],
        topicDetails: {
          "IRAC method (Issue, Rule, Application, Conclusion)": "The standard legal analysis framework. Issue: identify the legal question. Rule: state the applicable law. Application: apply law to facts. Conclusion: state the result.",
          "CASEN method (Case, Analysis, Synthesis, Evaluation, New rule)": "Extended version of IRAC. Case: summarize facts. Analysis: legal issues. Synthesis: compare with other cases. Evaluation: evaluate outcomes. New rule: propose improvements.",
          "Structure of legal arguments": "Thesis → supporting arguments → counterarguments → rebuttal → conclusion. Each argument must have: premise, evidence, and logical connection.",
          "Legal essay writing (Einleitung, Hauptteil, Schluss)": "Introduction: define the question, outline approach. Main body: systematic analysis. Conclusion: summarize and evaluate. German academic writing tradition.",
          "Citation conventions (footnotes, legal citations)": "Standard legal citation: case name, court, date, reference. Statute citation: law name, article, paragraph. Footnote style varies by jurisdiction."
        },
        keyConcepts: [
          "IRAC is the universal framework for legal analysis",
          "A legal argument needs: a clear thesis, supporting rules, and factual application",
          "Legal writing is precision writing — every word matters",
          "Citation is not optional — it establishes credibility and verifiability",
          "Legal writing improves only through practice and feedback"
        ],
        highYieldFacts: [
          "IRAC: Issue → Rule → Application → Conclusion — the four pillars of legal analysis",
          "A case brief should be no longer than one page",
          "Legal essays should have: thesis, systematic analysis, and evaluation",
          "Bad legal writing: vague, unsupported, rambling. Good legal writing: precise, cited, structured",
          "Common mistake: stating conclusions without applying the rule to the facts"
        ],
        mnemonics: [
          { term: "IRAC", mnemonic: "Issue, Rule, Application, Conclusion — 'I Really Always Conclude'" },
          { term: "Legal Essay Structure", mnemonic: "Einleitung, Hauptteil, Schluss — 'EHS: Einleitung Sets the stage, Hauptteil Handles analysis, Schluss Summarizes'" },
          { term: "Legal Writing Don'ts", mnemonic: "Don't: Assume, Ramble, Forget citations, Skip counterarguments — 'ARFS'" }
        ],
        practicalSkills: [
          "Write legal briefs using the IRAC method",
          "Structure legal essays following academic conventions",
          "Create proper case briefs from court decisions",
          "Use legal citation conventions correctly",
          "Conduct basic legal research using databases"
        ],
        learningOutcomes: [
          "Apply the IRAC method to legal problems",
          "Write structured legal essays and briefs",
          "Use proper citation conventions",
          "Conduct legal research using primary and secondary sources",
          "Identify and avoid common legal writing errors"
        ],
        clinicalCorrelation: "Legal methodology is the 'surgical technique' of law — the precise method by which you dissect legal problems and construct solutions.",
        studyTips: [
          "Write at least one legal essay per week using IRAC",
          "Read published court decisions and practice briefing them",
          "Get feedback on your writing from professors and peers",
          "Create a personal style guide for legal writing",
          "Study well-written legal opinions to learn structure"
        ],
        keyTextbooks: [
          "Legal Writing in Plain English (Bryan Garner)",
          "The Elements of Legal Style (Bryan Garner)",
          "Law in English (Maria Boyle)",
          "Academic Legal Writing (Eugene Volokh)"
        ],
        prerequisites: [],
        relatedSubjects: ["intro-legal-theory", "civil-procedural-law"],
        onlineResources: [
          { name: "Bluebook Online", description: "Standard US legal citation guide" },
          { name: "Legal Writing Center (CUNY)", description: "Free legal writing resources" },
          { name: "Oxford Legal Research Guide", description: "Legal research methodology" },
          { name: "Purdue OWL — Legal Writing", description: "Legal writing style and format" }
        ]
      },
      {
        id: "history-of-law",
        name: "History of Law",
        nameLatin: "Historia Iuris",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Evolution of legal systems from ancient civilizations through medieval law to modern codifications — Mesopotamia, Greece, Rome, medieval canon law, natural law, and the great codifications.",
        whyItMatters: "Understanding legal history explains WHY modern law looks the way it does. Legal traditions are deeply historical.",
        examFormat: "Written exam (60%) + Research paper (40%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "Law in ancient Mesopotamia (Code of Hammurabi)",
          "Law in ancient Greece (Solon, Athenian democracy)",
          "Roman legal development (Twelve Tables to Justinian)",
          "Germanic tribal law (leges barbarorum)",
          "Canon law and the medieval Church",
          "Medieval urban law and commercial law (Lex Mercatoria)",
          "Natural law in the Enlightenment (Locke, Rousseau, Montesquieu)",
          "The great codifications (French Civil Code, Austrian ABGB, German BGB)",
          "Law in Bosnia & Herzegovina — historical development",
          "Modern legal reforms and the Bologna Process in law"
        ],
        keyConcepts: [
          "Law evolves with society — it reflects the values of each era",
          "The Code of Hammurabi was one of the earliest written legal codes",
          "Roman law's rediscovery in medieval universities shaped modern law",
          "The French Civil Code (Napoleonic Code) influenced legal systems worldwide",
          "Bosnian legal history reflects Ottoman, Austro-Hungarian, Yugoslav, and modern influences"
        ],
        highYieldFacts: [
          "Code of Hammurabi (~1754 BC) contained 282 laws — 'eye for an eye' principle",
          "Justinian's Digest was rediscovered in Italy around 1100 AD",
          "The Napoleonic Code (1804) is the most influential civil code in history",
          "German BGB (1900) introduced the Pandectist systematic approach",
          "Bosnia's legal system was influenced by Ottoman law (1463-1878), Austro-Hungarian law (1878-1918), and Yugoslav law (1918-1992)"
        ],
        mnemonics: [
          { term: "Major Codifications", mnemonic: "French Code (1804), Austrian ABGB (1811), German BGB (1900) — '18-18-19'" },
          { term: "Legal History Timeline", mnemonic: "Hammurabi → Solon → Twelve Tables → Justinian → Medieval → Enlightenment → Codifications" },
          { term: "Bosnian Legal Influences", mnemonic: "Ottoman → Austro-Hungarian → Yugoslav → Modern — 'OAYM'" }
        ],
        practicalSkills: [
          "Analyze historical legal documents and codes",
          "Trace the development of legal concepts through history",
          "Write research papers on legal history topics",
          "Compare historical and modern legal institutions",
          "Identify historical influences on modern BiH law"
        ],
        learningOutcomes: [
          "Describe major legal developments from antiquity to modern times",
          "Explain the influence of Roman law on modern legal systems",
          "Analyze the significance of major codifications",
          "Describe the historical development of law in Bosnia & Herzegovina",
          "Evaluate the role of natural law in shaping modern rights"
        ],
        clinicalCorrelation: "Legal history is the 'medical history' of law — understanding past diagnoses (legal problems) helps you treat present patients (current cases).",
        studyTips: [
          "Create a timeline of major legal developments",
          "Read excerpts from historical legal codes",
          "Focus on understanding WHY changes happened, not just WHAT changed",
          "Connect historical developments to current legal concepts",
          "Write a research paper on an aspect of Bosnian legal history"
        ],
        keyTextbooks: [
          "A History of Western Law (Frederick Schlatter)",
          "Law: A Very Short Introduction (Raphael Pomfret)",
          "The Evolution of Law (Brian Bix)",
          "Pravna povijest BiH (various authors)"
        ],
        prerequisites: [],
        relatedSubjects: ["roman-law", "constitutional-law-1"],
        onlineResources: [
          { name: "The Avalon Project (Yale)", description: "Historical legal documents digitized" },
          { name: "Max Planck Institute for Legal History", description: "Leading research institution" },
          { name: "Roman Law Resources (University of Georgia)", description: "Roman law texts and commentaries" },
          { name: "JSTOR — Legal History", description: "Academic articles on legal history" }
        ]
      },
      {
        id: "political-science",
        name: "Political Science",
        nameLatin: "Scientia Politica",
        semester: 2,
        credits: 5,
        color: "#c42b3a",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Fundamentals of political science — theories of the state, forms of government, political institutions, political parties, elections, and international organizations.",
        whyItMatters: "Law and politics are inseparable. Every law is a political decision. Understanding political science helps you understand why laws are made and how power works.",
        examFormat: "Written exam (60%) + Case study analysis (40%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "Concept of politics and the state",
          "Theories of the state (social contract, sovereignty, federalism)",
          "Forms of government (democracy, authoritarianism, totalitarianism)",
          "Parliamentary vs presidential systems",
          "Political parties and party systems",
          "Electoral systems (FPTP, proportional representation, mixed)",
          "Civil society and political participation",
          "International organizations (UN, EU, Council of Europe)",
          "Comparative politics — key regions",
          "Political science and law: intersection"
        ],
        keyConcepts: [
          "The state has four elements: population, territory, government, sovereignty",
          "Democracy requires free elections, rule of law, and protection of rights",
          "Electoral systems shape political outcomes",
          "Civil society is the space between state and individual",
          "International law requires state consent for binding obligations"
        ],
        highYieldFacts: [
          "Weber defined the state as having a monopoly on legitimate violence",
          "BiH has a complex consociational democracy (Dayton framework)",
          "Proportional representation tends to produce multi-party systems",
          "The EU is a supranational organization — member states pool sovereignty",
          "Civil society organizations include NGOs, unions, media, and advocacy groups"
        ],
        mnemonics: [
          { term: "State Elements", mnemonic: "Population, Territory, Government, Sovereignty — 'PTGS'" },
          { term: "Forms of Government", mnemonic: "Democracy, Monarchy, Oligarchy, Autocracy — 'DMOA'" },
          { term: "Electoral Systems", mnemonic: "FPTP (majoritarian), PR (proportional), Mixed (both) — 'FPM'" }
        ],
        practicalSkills: [
          "Analyze political systems using comparative methods",
          "Evaluate electoral systems and their effects",
          "Write analytical essays on political institutions",
          "Understand the political context of lawmaking",
          "Analyze BiH's complex political structure"
        ],
        learningOutcomes: [
          "Explain major theories of the state",
          "Compare forms of government and political systems",
          "Analyze electoral systems and their consequences",
          "Describe the role of international organizations",
          "Understand the political context of legal institutions in BiH"
        ],
        clinicalCorrelation: "Political science is the 'pharmacology' of law — understanding how the political 'medicine' affects the legal 'patient'.",
        studyTips: [
          "Follow current political events in BiH and internationally",
          "Read comparative politics textbooks for global perspective",
          "Analyze BiH's political system in the context of consociationalism",
          "Debate political topics with classmates",
          "Write case studies comparing political systems"
        ],
        keyTextbooks: [
          "Comparative Politics (Charles Hauss)",
          "Politics (Andrew Heywood)",
          "Introduction to Political Science (various authors)",
          "Theories of International Relations (Stephan Walt)"
        ],
        prerequisites: [],
        relatedSubjects: ["constitutional-law-1", "constitutional-law-2"],
        onlineResources: [
          { name: "Freedom House — Freedom in the World", description: "Annual report on political freedom globally" },
          { name: "V-Dem Institute", description: "Comprehensive democracy data" },
          { name: "EU Council of Europe", description: "European political and legal standards" },
          { name: "OSCE BiH", description: "Political and electoral observation in BiH" }
        ]
      },
      {
        id: "legal-english-1",
        name: "Legal English I",
        nameLatin: "Anglicus Iuridicus I",
        semester: 2,
        credits: 4,
        color: "#40b0a0",
        difficulty: 1,
        weeklyStudyHours: 4,
        description: "English legal vocabulary, reading comprehension of legal texts, writing legal correspondence, and understanding common law concepts in English.",
        whyItMatters: "International law, EU law, and the global legal market all require English. Legal English is different from everyday English.",
        examFormat: "Written exam (50%) + Legal translation (30%) + Oral presentation (20%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Legal English vocabulary and terminology",
          "Reading and understanding English legal texts",
          "Common law vs civil law systems in English",
          "Legal correspondence (emails, letters, memos)",
          "Contract law terminology in English",
          "Court procedure terminology",
          "Legal translation techniques (BiH ↔ English)",
          "International legal documents in English",
          "Legal negotiation in English",
          "Legal English for academic purposes"
        ],
        keyConcepts: [
          "Legal English uses precise, archaic vocabulary with specific meanings",
          "Common law relies on precedent (stare decisis) — civil law relies on codes",
          "Legal translation requires understanding both legal systems",
          "Legal English writing is formal, passive-heavy, and precise",
          "International legal practice increasingly requires English proficiency"
        ],
        highYieldFacts: [
          "Legal English has many French-origin words: plaintiff, defendant, verdict, tort",
          "Common law systems: UK, USA, Canada, Australia, India",
          "Civil law systems: Germany, France, Japan, most of Latin America, BiH",
          "Key legal English terms: whereas, herein, notwithstanding, pursuant to",
          "Legal English is the working language of international courts (ICJ, ICC)"
        ],
        mnemonics: [
          { term: "Legal English Connectors", mnemonic: "Whereas, Herein, Notwithstanding, Pursuant to — 'WHNP'" },
          { term: "Common vs Civil Law", mnemonic: "Common = Case law, Judge-made. Civil = Codes, Legislature-made — 'CC for Common (Cases), CV for Civil (Codes)'" },
          { term: "Legal Correspondence", mnemonic: "Salutation → Subject → Body → Closing — 'SSBC'" }
        ],
        practicalSkills: [
          "Read and understand English legal texts",
          "Translate legal documents between BiH law and English",
          "Write formal legal correspondence in English",
          "Use legal English vocabulary accurately",
          "Present legal arguments in English"
        ],
        learningOutcomes: [
          "Use legal English vocabulary accurately",
          "Read and comprehend English legal texts",
          "Write formal legal documents in English",
          "Translate legal concepts between civil law and common law systems",
          "Communicate in English for legal purposes"
        ],
        clinicalCorrelation: "Legal English is the 'medical Latin' of the legal profession — the universal language for international legal practice.",
        studyTips: [
          "Read one English legal article per week",
          "Practice legal translation (BiH law → English)",
          "Learn 5 new legal English terms daily",
          "Watch legal dramas in English for listening practice",
          "Write legal memos in English weekly"
        ],
        keyTextbooks: [
          "International Legal English (Cambridge)",
          "Legal English: An Introduction (Alison Riley)",
          "English Legal System (Chris Beale)",
          "Skills for Law Students (Richard Neumann)"
        ],
        prerequisites: [],
        relatedSubjects: ["international-public-law"],
        onlineResources: [
          { name: "Cambridge Legal English", description: "Free exercises and vocabulary" },
          { name: "LexisNexis Practice Advisor", description: "Legal English resources" },
          { name: "Westlaw (Thomson Reuters)", description: "English and US legal texts" },
          { name: "Legal English Online (Law Teacher)", description: "Free legal English exercises" }
        ]
      }
    ]
  },

  2: {
    title: "Core Legal Sciences",
    subtitle: "Year 2 — Expanding Legal Knowledge",
    description: "Dive into constitutional law, civil law (obligations), criminal law, administrative law, family law, and international law — the core of every legal education.",
    credits: 60,
    survivalTips: [
      "Constitutional Law II and Criminal Law I are the most demanding — prioritize them",
      "Start reading actual court decisions alongside textbook learning",
      "Join a study group for case analysis — discussing cases with peers deepens understanding",
      "Begin building your legal vocabulary in English for international law courses",
      "Practice writing legal opinions — this skill will be tested in exams and career"
    ],
    subjects: [
      {
        id: "constitutional-law-2",
        name: "Constitutional Law II",
        nameLatin: "Ius Constitutionale II",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "Fundamental rights and freedoms — constitutional protection of human rights, freedom of expression, equality, right to privacy, and constitutional complaint procedures.",
        whyItMatters: "Fundamental rights are the core of constitutional law. They shape every area of law — from criminal procedure to labor law to data protection.",
        examFormat: "Written exam (50%) + Case analysis with constitutional court decisions (30%) + Essay (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and classification of fundamental rights",
          "Direct effect and horizontal effect of fundamental rights",
          "Proportionality principle and balancing test",
          "Freedom of expression and its limits",
          "Freedom of religion and conscience",
          "Right to privacy and data protection",
          "Equality and non-discrimination",
          "Freedom of assembly and association",
          "Right to property — constitutional protection",
          "Constitutional complaint procedure (Urgewaltverfahren)"
        ],
        topicDetails: {
          "Proportionality principle and balancing test": "Four steps: legitimate aim, suitability, necessity, proportionality stricto sensu (balancing). This is THE test for limiting fundamental rights.",
          "Freedom of expression and its limits": "Protected: opinions, facts, artistic expression. Limitations: defamation, incitement, hate speech. Balancing with other rights.",
          "Right to privacy and data protection": "Informational self-determination. GDPR in the EU context. Right to be forgotten. Surveillance vs privacy."
        },
        keyConcepts: [
          "Fundamental rights are directly applicable — they don't need implementing legislation",
          "Proportionality test is the standard tool for balancing rights against each other",
          "Freedom of expression has the broadest protection but is not absolute",
          "Equality means treating equals equally and unequals unequally (but justified)",
          "Constitutional complaint allows individuals to challenge state actions directly"
        ],
        highYieldFacts: [
          "Proportionality: Legitimate aim → Suitable → Necessary → Proportionate (L-SNP)",
          "Freedom of expression protects opinions absolutely, but facts can be restricted",
          "Horizontal effect: fundamental rights can apply between private parties",
          "GDPR: right to data protection is now a fundamental right in the EU (Art. 8 CFR)",
          "The ECHR (European Convention on Human Rights) is directly applicable in BiH"
        ],
        mnemonics: [
          { term: "Proportionality Test", mnemonic: "Legitimate aim, Suitability, Necessity, Proportionality — 'LSP: Let's Solve Problems'" },
          { term: "Types of Fundamental Rights", mnemonic: "Civil (freedoms), Political (voting), Social (welfare), Cultural (education) — 'CPS'" },
          { term: "Limits of Expression", mnemonic: "Defamation, Incitement, Hate speech — 'DIH: Don't Incite Hate'" }
        ],
        practicalSkills: [
          "Apply the proportionality test to concrete cases",
          "Analyze constitutional court decisions on fundamental rights",
          "Write legal opinions on freedom of expression cases",
          "Compare BiH fundamental rights with ECHR standards",
          "Identify constitutional issues in legal practice"
        ],
        learningOutcomes: [
          "Explain the classification and nature of fundamental rights",
          "Apply the proportionality test to rights-limitation cases",
          "Analyze constitutional court jurisprudence on specific rights",
          "Evaluate the balance between individual rights and public interests",
          "Connect BiH fundamental rights with international standards"
        ],
        clinicalCorrelation: "Fundamental rights are the 'immune system' of law — they protect individuals against the overreach of state power.",
        studyTips: [
          "Read actual Constitutional Court of BiH decisions on fundamental rights",
          "Practice applying the proportionality test to different scenarios",
          "Compare rights protections across BiH, ECHR, and EU standards",
          "Write briefs on landmark freedom of expression cases",
          "Study Strasbourg Court (ECHR) case law — it's binding on BiH"
        ],
        keyTextbooks: [
          "Grundrechte (Klaus Schwab)",
          "European Convention on Human Rights: Commentary (Harris et al.)",
          "Constitutional Law of Bosnia and Herzegovina",
          "Human Rights Law (Clare Ovey & Robin White)"
        ],
        prerequisites: ["constitutional-law-1"],
        relatedSubjects: ["administrative-law", "international-public-law"],
        onlineResources: [
          { name: "HUDOC (ECHR Database)", description: "Searchable database of all ECHR case law" },
          { name: "Constitutional Court of BiH — Decisions", description: "Official decisions database" },
          { name: "Venice Commission", description: "Council of Europe constitutional standards" },
          { name: "EU Charter of Fundamental Rights", description: "EU fundamental rights reference" }
        ]
      },
      {
        id: "civil-law-2",
        name: "Civil Law II — Law of Obligations",
        nameLatin: "Ius Civile II — Ius Obligationum",
        semester: 1,
        credits: 7,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "The law of obligations — formation of contracts, types of contracts (sale, service, lease, loan), breach of contracts, damages, and unjust enrichment.",
        whyItMatters: "Contract law is the backbone of commercial and civil life. Every transaction, every agreement, every deal is governed by the law of obligations.",
        examFormat: "Written exam (50%) + Case problems (50%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and sources of obligations",
          "Formation of contracts (offer, acceptance, consideration)",
          "Types of obligations (positive, negative, to give, to do)",
          "Sale contract (Kaufvertrag)",
          "Service/works contract (Werkvertrag)",
          "Lease contract (Mietvertrag)",
          "Loan contract (Darlehensvertrag)",
          "Mandate/commission (Auftrag)",
          "Breach of obligations and remedies",
          "Damages (compensatory, punitive)",
          "Unjust enrichment (Bereicherungsrecht)",
          "Assignment and transfer of obligations"
        ],
        topicDetails: {
          "Formation of contracts (offer, acceptance, consideration)": "Offer: specific proposal to enter a contract. Acceptance: unconditional agreement to all terms. Consideration: common law requirement (not needed in civil law). Meeting of minds (consensus ad idem).",
          "Breach of obligations and remedies": "Types: non-performance, delayed performance, defective performance. Remedies: specific performance, damages, reduction of price, rescission. Force majeure defense.",
          "Unjust enrichment (Bereicherungsrecht)": "When someone gains at another's expense without legal basis, they must return the enrichment. Three requirements: enrichment, at plaintiff's expense, without legal basis."
        },
        keyConcepts: [
          "A contract requires: offer, acceptance, capacity, legality, and intention",
          "Damages aim to put the innocent party in the position they would have been in",
          "Unjust enrichment is a separate legal basis from contract",
          "Good faith (Treu und Glauben) governs contractual relationships",
          "Standard terms (AGB) must not unreasonably disadvantage the other party"
        ],
        highYieldFacts: [
          "In civil law, consideration is not required for a valid contract (unlike common law)",
          "Statute of Frauds: some contracts must be in writing to be enforceable",
          "Damages: expectatory interest (loss of bargain), reliance interest, restitution interest",
          "BGB § 242: Good faith and fair dealing is a fundamental principle",
          "Unjust enrichment claim (Bereicherungsrecht): enricher must return what was received"
        ],
        mnemonics: [
          { term: "Contract Formation", mnemonic: "Offer + Acceptance + Capacity + Legality + Intention = Contract — 'OACLI'" },
          { term: "Remedies for Breach", mnemonic: "Specific Performance, Damages, Rescission, Price Reduction — 'SDRP'" },
          { term: "Unjust Enrichment Elements", mnemonic: "Enrichment + Plaintiff's expense + No legal basis — 'EPN'" }
        ],
        practicalSkills: [
          "Analyze contract formation issues in case problems",
          "Calculate damages in breach of contract scenarios",
          "Identify the correct type of contract in fact patterns",
          "Draft basic contractual clauses",
          "Apply unjust enrichment principles to restitution problems"
        ],
        learningOutcomes: [
          "Explain the formation and validity of contracts",
          "Identify and classify different types of contracts",
          "Analyze breach of contract scenarios and apply remedies",
          "Apply unjust enrichment principles",
          "Draft basic contractual provisions"
        ],
        clinicalCorrelation: "Contract law is the 'surgery' of civil law — precise, technical, and with clear procedures for when things go wrong.",
        studyTips: [
          "Work through at least 2 case problems per week",
          "Read actual contracts (rental agreements, purchase contracts)",
          "Create a comparison table of different contract types",
          "Practice calculating damages with numerical examples",
          "Study the relevant provisions of the BiH ZOO (Zakon o obligacionim odnosima)"
        ],
        keyTextbooks: [
          "Bürgerliches Recht: Allgemeiner Teil (Dieter Medicus)",
          "Zakon o obligacionim odnosima (BiH)",
          "Law of Contract (Treitel)",
          "An Introduction to the Law of Contract (Brown & Farber)"
        ],
        prerequisites: ["civil-law-1"],
        relatedSubjects: ["civil-law-3", "commercial-law"],
        onlineResources: [
          { name: "IUS-INFO", description: "Bosnian law portal with ZOO commentary" },
          { name: "Beck-online", description: "German civil law commentary" },
          { name: "Cornell Law — Contracts", description: "Contract law overview (US perspective)" },
          { name: "Practical Law (Thomson Reuters)", description: "Contract drafting resources" }
        ]
      },
      {
        id: "criminal-law-1",
        name: "Criminal Law I — General Part",
        nameLatin: "Ius Poenale I — Pars Generalis",
        semester: 1,
        credits: 6,
        color: "#c42b3a",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "General principles of criminal law — actus reus, mens rea, causation, attempt, complicity, defenses, justification, and the theory of punishment.",
        whyItMatters: "Criminal law protects society's most fundamental values. It's the most powerful tool of the state — it can deprive people of liberty.",
        examFormat: "Written exam (50%) + Case analysis (50%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and functions of criminal law",
          "Principle of legality (nullum crimen sine lege)",
          "Structure of criminal offenses (elements of the crime)",
          "Actus reus (Tatbestand — objective elements)",
          "Mens rea (Schuld — subjective elements: intent, negligence)",
          "Causation and imputation",
          "Attempt (Versuch)",
          "Complicity (Teilnahme — aiding and abetting)",
          "Justifications (Rechtfertigungsgründe: self-defense, necessity)",
          "Excuses (Entschuldigungsgründe: duress, insanity)",
          "Theory of punishment (retribution, deterrence, rehabilitation)",
          "Sentencing principles"
        ],
        topicDetails: {
          "Actus reus (Tatbestand — objective elements)": "The objective elements of a criminal offense: the prohibited act, the result, and the causal connection between them. Must prove: action, result, causation, and objective attribution.",
          "Mens rea (Schuld — subjective elements: intent, negligence)": "Dolus directus (direct intent), dolus eventualis (oblique intent), dolus generalis. Negligence: failure to exercise due care. Purpose (Vorsatz) vs fault (Schuld).",
          "Justifications (Rechtfertigungsgründe: self-defense, necessity)": "Self-defense (Notwehr): necessary and proportionate defense against unlawful attack. Necessity (Notstand): harm to legal interest to prevent greater harm."
        },
        keyConcepts: [
          "Nullum crimen sine lege — no crime without a pre-existing law",
          "Crime = Actus Reus + Mens Rea + Causation + Concurrence",
          "Dolus eventualis (oblique intent): 'I foresaw the risk but didn't care'",
          "Self-defense must be necessary AND proportionate",
          "Attempt is punishable but with reduced sentence"
        ],
        highYieldFacts: [
          "Principle of legality: no crime without law (nullum crimen sine lege), no punishment without law (nulla poena sine lege)",
          "Dolus directus = purpose. Dolus eventualis = conscious risk-taking",
          "Negligence has two forms: recklessness (dolus eventualis analog) and carelessness",
          "Complicity requires aiding or abetting with knowledge of the principal's plan",
          "Self-defense (Notwehr) in German law has NO proportionality requirement — only necessity"
        ],
        mnemonics: [
          { term: "Elements of Crime", mnemonic: "Actus Reus + Mens Rea + Causation + Concurrence — 'AMCC'" },
          { term: "Types of Mens Rea", mnemonic: "Direct Intent, Oblique Intent, Negligence, Recklessness — 'DINR: Don't Ignore Necessary Rules'" },
          { term: "Defenses", mnemonic: "Self-defense (Notwehr), Necessity (Notstand), Duress, Insanity — 'SNDI'" }
        ],
        practicalSkills: [
          "Analyze criminal case problems using the Tatbestand method",
          "Identify mens rea in fact patterns",
          "Apply justification and excuse defenses",
          "Distinguish between attempt and completed offense",
          "Write criminal law case briefs using proper methodology"
        ],
        learningOutcomes: [
          "Explain the principles of legality and culpability",
          "Identify the elements of criminal offenses",
          "Distinguish between types of mens rea",
          "Apply justifications and excuses to case problems",
          "Analyze criminal law cases using systematic methodology"
        ],
        clinicalCorrelation: "Criminal law is the 'emergency medicine' of law — dealing with the most serious situations where state power meets individual liberty.",
        studyTips: [
          "Master the Tatbestand method — it's the foundation of criminal law analysis",
          "Work through case problems daily — criminal law exams are case-based",
          "Read landmark criminal law decisions from the Federal Court of Justice (BGH)",
          "Create a flowchart for criminal law analysis (Step 1-5 Tatbestandsmäßigkeit)",
          "Study the BiH Criminal Code alongside the textbook"
        ],
        keyTextbooks: [
          "Strafrecht: Allgemeiner Teil (Roxin)",
          "Strafrecht AT (Wessels/Beulke)",
          "Krivični zakon Federacije BiH",
          "Criminal Law (Herring)"
        ],
        prerequisites: [],
        relatedSubjects: ["criminal-law-2", "criminal-procedural-law"],
        onlineResources: [
          { name: "LTO (Legal Tribune Online)", description: "German criminal law news and commentary" },
          { name: "Juraexamen.info — Strafrecht", description: "Criminal law case problems" },
          { name: "ECHR — Criminal Law Cases", description: "European criminal law standards" },
          { name: "Max Planck Institute for Criminal Law", description: "Research publications" }
        ]
      },
      {
        id: "administrative-law",
        name: "Administrative Law",
        nameLatin: "Ius Administrativum",
        semester: 1,
        credits: 6,
        color: "#e8a840",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Administrative law — organization of public administration, administrative acts, administrative procedures, judicial review of administrative decisions, and public services.",
        whyItMatters: "Administrative law governs the relationship between citizens and the state. Every permit, license, and government decision is an administrative act.",
        examFormat: "Written exam (60%) + Case analysis (40%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and principles of administrative law",
          "Organization of public administration",
          "Administrative acts (Verwaltungsakt)",
          "Requirements for lawful administrative acts",
          "Administrative procedure (Verwaltungsverfahren)",
          "Notification and enforcement of administrative acts",
          "Legal remedies against administrative acts",
          "Administrative courts and judicial review",
          "Public service law (Beamtenrecht)",
          "Liability of public administration"
        ],
        topicDetails: {
          "Administrative acts (Verwaltungsakt)": "A decision by a public authority that determines the rights and obligations of individuals. Characteristics: unilateral, public-law, externally effective, individual measure.",
          "Requirements for lawful administrative acts": "Competence (Zuständigkeit), proper procedure (Verfahren), form (Form), content (Inhalt), and purpose (Zweck). All five must be satisfied.",
          "Legal remedies against administrative acts": "Internal remedies: appeal (Widerspruch). External remedies: administrative action (Verwaltungsklage). Constitutional complaint as last resort."
        },
        keyConcepts: [
          "An administrative act must satisfy 5 requirements: competence, procedure, form, content, purpose",
          "Judicial review protects citizens against unlawful administrative decisions",
          "Public administration must act within the bounds of law (Gesetzmäßigkeit der Verwaltung)",
          "Good administration requires impartiality, proportionality, and timely decisions",
          "Administrative liability: the state is liable for unlawful administrative acts"
        ],
        highYieldFacts: [
          "Verwaltungsakt (administrative act): unilateral, public-law, externally effective, individual measure",
          "Nullity vs voidability: null acts are invalid from the start; voidable acts can be annulled",
          "Administrative appeal (Widerspruch) is usually a prerequisite for administrative court action",
          "Proportionality applies in administrative law as in constitutional law",
          "Administrative courts review legality, not merits (in principle)"
        ],
        mnemonics: [
          { term: "Requirements of Administrative Act", mnemonic: "Competence, Procedure, Form, Content, Purpose — 'CPFCP: Can Public Figures Cope with Procedure?'" },
          { term: "Legal Remedies", mnemonic: "Appeal → Administrative Court → Constitutional Court — 'AAC'" },
          { term: "Types of Administrative Acts", mnemonic: "Authorized, Obligatory, Permissive, Prohibitive — 'AOPP'" }
        ],
        practicalSkills: [
          "Analyze administrative acts for legal validity",
          "Draft administrative appeals and court petitions",
          "Identify procedural errors in administrative proceedings",
          "Advise clients on administrative law issues",
          "Apply proportionality in administrative decisions"
        ],
        learningOutcomes: [
          "Explain the structure of public administration",
          "Identify requirements for lawful administrative acts",
          "Analyze administrative procedures and legal remedies",
          "Apply judicial review principles to administrative decisions",
          "Draft basic administrative law documents"
        ],
        clinicalCorrelation: "Administrative law is the 'preventive medicine' of law — it keeps the state healthy by ensuring proper procedures before problems arise.",
        studyTips: [
          "Learn the structure of the administrative act requirements — they appear in every exam",
          "Work through administrative law case problems regularly",
          "Study the administrative procedure acts (VwVfG or BiH equivalents)",
          "Read administrative court decisions — they follow a clear structure",
          "Connect administrative law to constitutional law principles"
        ],
        keyTextbooks: [
          "Allgemeines Verwaltungsrecht (Ule/Laubhold)",
          "Verwaltungsrecht (Ernst/Benda/Maihofer/Hellermann)",
          "Zakon o upravnom postupku (BiH)",
          "Administrative Law (Craig & Assembly)"
        ],
        prerequisites: ["constitutional-law-1"],
        relatedSubjects: ["constitutional-law-2", "civil-law-1"],
        onlineResources: [
          { name: "Verwaltungsportal (Austrian)", description: "Administrative law resources" },
          { name: "EU Administrative Law", description: "European administrative law standards" },
          { name: "Venice Commission — Rule of Law", description: "Administrative law standards" },
          { name: "OSCE Rule of Law", description: "Administrative justice in BiH" }
        ]
      },
      {
        id: "family-law",
        name: "Family Law",
        nameLatin: "Ius Familiae",
        semester: 2,
        credits: 5,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Legal regulation of family relationships — marriage, divorce, child custody, adoption, alimony, property relations between spouses, and domestic partnerships.",
        whyItMatters: "Family law touches everyone — marriage, children, divorce, inheritance. It's deeply personal and legally complex.",
        examFormat: "Written exam (60%) + Case analysis (40%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "Concept and principles of family law",
          "Marriage — legal requirements and registration",
          "Matrimonial property regimes (community of property, separation of property)",
          "Divorce — grounds and procedure",
          "Child custody and visitation rights",
          "Child support and parental obligations",
          "Adoption — requirements and effects",
          "Alimony (maintenance) — between spouses and after divorce",
          "Domestic partnerships and same-sex unions",
          "Protection from domestic violence"
        ],
        keyConcepts: [
          "The best interests of the child is the paramount principle",
          "Marriage creates legal rights and obligations for both spouses",
          "Custody decisions are based on the child's welfare, not parental rights",
          "Alimony can be owed during marriage, after divorce, or for children",
          "Domestic violence laws protect family members from abuse"
        ],
        highYieldFacts: [
          "Best interests of the child: the paramount consideration in all custody decisions",
          "Matrimonial property: community of property (default) vs separation of property (prenuptial)",
          "Maintenance obligation exists during marriage and can continue after divorce",
          "Adoption creates the same legal relationship as biological parent-child",
          "BiH Family Law (Zakon o braku i porodičnim odnosima) governs family matters"
        ],
        mnemonics: [
          { term: "Family Law Topics", mnemonic: "Marriage, Divorce, Custody, Support, Adoption — 'MDCSA'" },
          { term: "Best Interests Factors", mnemonic: "Age, Health, Wishes, Stability, Attachment — 'AHWSA'" },
          { term: "Property Regimes", mnemonic: "Community (shared) vs Separation (separate) — 'CS'" }
        ],
        practicalSkills: [
          "Analyze family law disputes using relevant legal provisions",
          "Draft custody agreements and divorce petitions",
          "Calculate alimony and child support",
          "Advise clients on family law matters",
          "Identify domestic violence protection measures"
        ],
        learningOutcomes: [
          "Explain legal regulation of marriage and divorce",
          "Apply best interests of the child principle to custody cases",
          "Analyze matrimonial property disputes",
          "Calculate maintenance obligations",
          "Describe adoption procedures and requirements"
        ],
        clinicalCorrelation: "Family law is the 'pediatrics' of law — the welfare of the most vulnerable (children) is always the primary concern.",
        studyTips: [
          "Study the BiH Family Law carefully — it's the primary source",
          "Work through custody dispute scenarios",
          "Understand the economic aspects: property division, alimony calculations",
          "Read family court decisions for practical examples",
          "Consider the emotional and psychological aspects of family law cases"
        ],
        keyTextbooks: [
          "Familienrecht (Dieter Schwab)",
          "Zakon o braku i porodičnim odnosima (BiH)",
          "Family Law (Stephen Cretney)",
          "Modern Family Law (Reece)"
        ],
        prerequisites: ["civil-law-1"],
        relatedSubjects: ["civil-law-2", "civil-law-3"],
        onlineResources: [
          { name: "UNICEF — Child Rights", description: "International standards on children's rights" },
          { name: "Council of Europe — Family Law", description: "European family law standards" },
          { name: "US Family Law (Cornell)", description: "Comparative family law overview" },
          { name: "Women's Rights BiH", description: "Domestic violence and family law resources" }
        ]
      },
      {
        id: "international-public-law",
        name: "International Public Law",
        nameLatin: "Ius Publicum Internationale",
        semester: 2,
        credits: 6,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Public international law — sources, subjects (states, international organizations), jurisdiction, state responsibility, treaties, diplomatic law, and international dispute settlement.",
        whyItMatters: "In a globalized world, international law governs relations between states, protects human rights, and shapes global governance.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Essay (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept and nature of international law",
          "Sources of international law (treaties, custom, general principles)",
          "Subjects of international law (states, IOs, individuals)",
          "Treaty law (Vienna Convention 1969)",
          "State responsibility (ILC Articles)",
          "Jurisdiction (territorial, personal, protective, universal)",
          "Diplomatic and consular law",
          "International humanitarian law",
          "International dispute settlement (ICJ, ICC, arbitration)",
          "United Nations system and collective security"
        ],
        topicDetails: {
          "Sources of international law (treaties, custom, general principles)": "Article 38 ICJ Statute: treaties (conventions), international custom, general principles of law, scholarly writings. Treaties bind only parties; custom binds all states.",
          "Treaty law (Vienna Convention 1969)": "The 'constitution' of treaty law. Formation: consent to be bound. Interpretation: ordinary meaning, context, object and purpose. Reservations, amendments, termination.",
          "State responsibility (ILC Articles)": "Internationally wrongful act: attributable to state + breach of international obligation. Consequences: cessation, reparation (restitution, compensation, satisfaction)."
        },
        keyConcepts: [
          "International law is horizontal — there's no world government to enforce it",
          "States are the primary subjects of international law",
          "Treaties bind only states that consented to them (pacta tertiis principle)",
          "Customary international law requires state practice + opinio juris",
          "State consent is the foundation of international law"
        ],
        highYieldFacts: [
          "Vienna Convention on the Law of Treaties (1969): the 'constitution' of treaty law",
          "ICJ Statute Art. 38: treaties, custom, general principles, doctrine",
          "Pacta sunt servanda: treaties must be performed in good faith",
          "State responsibility: wrongful act → attribution → breach → consequences",
          "Universal jurisdiction: states can prosecute certain crimes regardless of where they occurred (piracy, genocide, war crimes)"
        ],
        mnemonics: [
          { term: "Sources of International Law", mnemonic: "Treaties, Custom, General principles — 'TCG: Treaties Come First, General principles back them up'" },
          { term: "Types of Jurisdiction", mnemonic: "Territorial, Personal, Protective, Universal — 'TPPU'" },
          { term: "State Responsibility Consequences", mnemonic: "Cessation, Restitution, Compensation, Satisfaction — 'CRCS'" }
        ],
        practicalSkills: [
          "Analyze international law problems using the ICJ Statute framework",
          "Interpret treaties using the Vienna Convention rules",
          "Identify sources of international law in legal arguments",
          "Analyze state responsibility scenarios",
          "Draft memorials for international court proceedings"
        ],
        learningOutcomes: [
          "Identify and apply sources of international law",
          "Interpret treaties using the Vienna Convention",
          "Analyze state jurisdiction and responsibility",
          "Describe international dispute settlement mechanisms",
          "Evaluate the effectiveness of international law in practice"
        ],
        clinicalCorrelation: "International law is the 'epidemiology' of law — studying how legal norms spread across borders and affect populations (states and individuals).",
        studyTips: [
          "Read the Vienna Convention thoroughly — it's concise and well-structured",
          "Study landmark ICJ cases (Nicaragua v. USA, Wall Advisory Opinion)",
          "Follow current international law developments (ICC cases, UN resolutions)",
          "Practice treaty interpretation exercises",
          "Debate the effectiveness of international law with classmates"
        ],
        keyTextbooks: [
          "International Law (Malcolm Shaw)",
          "Public International Law (Dominic McGoldrick)",
          "Brownlie's Principles of Public International Law",
          "The Law of Treaties (Villiger)"
        ],
        prerequisites: ["intro-legal-theory"],
        relatedSubjects: ["international-human-rights", "eu-law"],
        onlineResources: [
          { name: "ICJ Website", description: "International Court of Justice — cases and decisions" },
          { name: "ICC Website", description: "International Criminal Court — cases and resources" },
          { name: "UN Treaty Collection", description: "Database of all UN treaties" },
          { name: "EJIL (European Journal of International Law)", description: "Leading international law journal" }
        ]
      },
      {
        id: "legal-english-2",
        name: "Legal English II",
        nameLatin: "Anglicus Iuridicus II",
        semester: 2,
        credits: 4,
        color: "#40b0a0",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Advanced legal English — contract drafting in English, legal argumentation, court proceedings vocabulary, and legal research in English.",
        whyItMatters: "Building on Legal English I, this course prepares you for international legal practice — drafting contracts, arguing cases, and researching law in English.",
        examFormat: "Written exam (40%) + Contract drafting exercise (30%) + Oral moot (30%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Contract drafting in English",
          "Clauses and boilerplate provisions",
          "Legal argumentation in English",
          "Court proceedings vocabulary",
          "Legal opinion writing in English",
          "International arbitration terminology",
          "Legal research in English databases",
          "Mooting and oral advocacy in English",
          "Cross-examination terminology",
          "Legal ethics in English-speaking jurisdictions"
        ],
        keyConcepts: [
          "Contract drafting requires precision — every word has legal consequences",
          "Boilerplate clauses (force majeure, entire agreement, severability) are standard provisions",
          "Mooting develops oral advocacy skills essential for court practice",
          "Legal research in English opens up global legal resources",
          "Cross-examination requires specific questioning techniques"
        ],
        highYieldFacts: [
          "Key contract clauses: force majeure, indemnification, limitation of liability, governing law, arbitration",
          "Boilerplate = standardized contract provisions (not negotiated individually)",
          "Legal English has a high proportion of Latin phrases: inter alia, prima facie, de facto",
          "Mooting: structured legal debate simulating appellate court proceedings",
          "International arbitration is the preferred dispute resolution method for cross-border contracts"
        ],
        mnemonics: [
          { term: "Key Contract Clauses", mnemonic: "Force Majeure, Indemnification, Limitation of Liability, Governing Law, Arbitration — 'FILGA'" },
          { term: "Mooting Structure", mnemonic: "Problem, Rule, Analysis, Conclusion — 'PRAC'" },
          { term: "Latin Legal Phrases", mnemonic: "Inter alia (among others), Prima facie (on first appearance), De facto (in fact) — 'IPD'" }
        ],
        practicalSkills: [
          "Draft contractual clauses in English",
          "Conduct moot court proceedings in English",
          "Write legal opinions in English",
          "Research international law using English databases",
          "Cross-examine witnesses using proper English legal terminology"
        ],
        learningOutcomes: [
          "Draft basic contractual provisions in English",
          "Conduct legal argumentation in English",
          "Use legal research databases in English",
          "Prepare and present a moot court case",
          "Apply cross-examination techniques"
        ],
        clinicalCorrelation: "Legal English II is the 'advanced training' — moving from basic communication to specialized legal skills in the international arena.",
        studyTips: [
          "Practice contract drafting with sample agreements",
          "Join a moot court competition in English",
          "Read English legal opinions and practice case briefs",
          "Watch international arbitration hearings on YouTube",
          "Practice cross-examination techniques with classmates"
        ],
        keyTextbooks: [
          "International Legal English (Cambridge) — Book 4",
          "Mooting: A Practical Guide (Rowland)",
          "Drafting Commercial Contracts (Dale)",
          "English Legal System (Goff & Jones)"
        ],
        prerequisites: ["legal-english-1"],
        relatedSubjects: ["international-public-law", "commercial-law"],
        onlineResources: [
          { name: "Oxford Moot Court Guide", description: "Guide to mooting in English" },
          { name: "Westlaw UK", description: "English and Welsh legal research database" },
          { name: "ICCA (International Council for Commercial Arbitration)", description: "International arbitration resources" },
          { name: "Kluwer Arbitration Blog", description: "International arbitration news and commentary" }
        ]
      }
    ]
  },

  3: {
    title: "Advanced Legal Specialization",
    subtitle: "Year 3 — Deepening Expertise",
    description: "Advanced courses in criminal law, civil law, procedural law, commercial law, labor law, and European Union law — building the specialized knowledge needed for legal practice.",
    credits: 60,
    survivalTips: [
      "Procedural law courses are practice-oriented — focus on learning the actual process",
      "Commercial law opens career doors in business — take it seriously",
      "European Union law is complex but essential for BiH EU accession",
      "Start thinking about your career path: litigation, corporate, public, or international",
      "Clinical law courses give real experience — don't skip them"
    ],
    subjects: [
      {
        id: "criminal-law-2",
        name: "Criminal Law II — Specific Offenses",
        nameLatin: "Ius Poenale II — Delicta Specialia",
        semester: 1,
        credits: 6,
        color: "#c42b3a",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "Specific criminal offenses — crimes against persons (homicide, assault), property crimes (theft, fraud), public order crimes, and white-collar crime.",
        whyItMatters: "After mastering general criminal law principles, you must learn to apply them to specific types of offenses — this is where theory meets practice.",
        examFormat: "Written exam (50%) + Case analysis (50%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Crimes against life and health (homicide, bodily harm)",
          "Crimes against personal liberty (kidnapping, coercion)",
          "Crimes against sexual autonomy",
          "Crimes against property (theft, robbery, fraud)",
          "Economic crimes (embezzlement, bribery, money laundering)",
          "Crimes against public order",
          "Crimes against the environment",
          "Computer and cybercrime",
          "Organized crime and terrorism",
          "Corporate criminal liability"
        ],
        keyConcepts: [
          "Murder vs manslaughter: the distinction lies in mens rea",
          "Theft requires: taking + intent to permanently deprive + unlawfulness",
          "Fraud requires: deception + reliance + economic damage",
          "White-collar crimes are complex and often involve large-scale deception",
          "Cybercrime is one of the fastest-growing areas of criminal law"
        ],
        highYieldFacts: [
          "Murder (Mord) in German law: kills with specific intent (dolus directus) and aggravating circumstances",
          "Theft (Diebstahl): taking + carrying away + intent to permanently deprive",
          "Fraud (Betrug): deception → error → disposition of property → economic damage",
          "Money laundering: concealing the proceeds of criminal activity",
          "BiH Criminal Code distinguishes between criminal offenses (krivična djela) and misdemeanors (prekršaji)"
        ],
        mnemonics: [
          { term: "Property Crimes", mnemonic: "Theft, Robbery, Fraud, Embezzlement, Money Laundering — 'TRFEM'" },
          { term: "Elements of Theft", mnemonic: "Take + Carry away + Intent to permanently deprive + Unlawful — 'TCIU'" },
          { term: "Types of Homicide", mnemonic: "Murder, Manslaughter, Negligent homicide, Attempted murder — 'MMNA'" }
        ],
        practicalSkills: [
          "Analyze specific criminal offenses using the Tatbestand method",
          "Distinguish between different types of homicide",
          "Identify elements of white-collar crimes",
          "Apply criminal law to cybercrime scenarios",
          "Write prosecution and defense briefs"
        ],
        learningOutcomes: [
          "Identify and classify specific criminal offenses",
          "Apply general criminal law principles to specific crimes",
          "Analyze complex cases involving multiple offenses",
          "Evaluate criminal law responses to cybercrime and organized crime",
          "Draft criminal law documents for specific offenses"
        ],
        clinicalCorrelation: "Criminal Law II is the 'diagnostic specialty' — after learning the general principles, you learn to diagnose and treat specific types of legal illness.",
        studyTips: [
          "Memorize the elements of major offenses — they appear in every exam",
          "Read actual court decisions on criminal cases",
          "Work through complex case problems involving multiple offenses",
          "Study the BiH Criminal Code's specific offense provisions",
          "Discuss controversial cases with classmates"
        ],
        keyTextbooks: [
          "Strafrecht: Besonderer Teil (Roxin)",
          "Krivični zakon Federacije BiH",
          "Criminal Law: Cases and Materials (Smith & Hogan)",
          "White Collar Crime (Bohlander)"
        ],
        prerequisites: ["criminal-law-1"],
        relatedSubjects: ["criminal-procedural-law", "commercial-law"],
        onlineResources: [
          { name: "ECHR Criminal Law Cases", description: "European human rights standards in criminal law" },
          { name: "UNODC — Cybercrime", description: "International cybercrime resources" },
          { name: "Europol — Organized Crime", description: "European organized crime intelligence" },
          { name: "LawTeacher.net — Criminal Law", description: "Practice problems and essay questions" }
        ]
      },
      {
        id: "civil-law-3",
        name: "Civil Law III — Property Law",
        nameLatin: "Ius Civile III — Ius Rerum",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Property law — ownership, possession, easements, land registration, mortgages, and intellectual property fundamentals.",
        whyItMatters: "Property law governs the most valuable assets people own — land, buildings, intellectual creations. Understanding it is essential for real estate, business, and IP practice.",
        examFormat: "Written exam (50%) + Case analysis (50%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept of property and property rights",
          "Ownership (Eigentum) — types and acquisition",
          "Possession (Besitz) — types and protection",
          "Easements (Dienstbarkeiten)",
          "Land registration systems (Grundbuch)",
          "Mortgages and security interests (Sicherungsrechte)",
          "Acquisition of real property",
          "Intellectual property fundamentals (copyright, patents, trademarks)",
          "Transfer of property (delivery, registration)",
          "Protection of property rights (ownership claims, possessor protection)"
        ],
        keyConcepts: [
          "Ownership is the broadest property right — full control over a thing",
          "Possession is factual control, not a legal right (but it's protected)",
          "Land registration provides legal certainty — what's registered is presumed true",
          "Intellectual property protects creations of the mind, not physical things",
          "Property rights can be limited by law (e.g., zoning, environmental regulations)"
        ],
        highYieldFacts: [
          "Ownership: right to use, benefit from, and dispose of property",
          "Easement: a right to use another person's property for a specific purpose",
          "Grundbuch (land register): official record of property ownership and encumbrances",
          "Copyright: automatic protection from the moment of creation (no registration required)",
          "Patent: requires novelty, inventive step, and industrial applicability"
        ],
        mnemonics: [
          { term: "Property Rights", mnemonic: "Use, Enjoy, Dispose — 'UED'" },
          { term: "Types of Property", mnemonic: "Real (land), Personal (chattels), Intellectual (IP) — 'RPI'" },
          { term: "IP Types", mnemonic: "Copyright, Patent, Trademark — 'CPT'" }
        ],
        practicalSkills: [
          "Analyze property law issues in case problems",
          "Understand land registration and conveyancing procedures",
          "Draft property transfer documents",
          "Identify intellectual property issues",
          "Advise clients on property transactions"
        ],
        learningOutcomes: [
          "Explain property law concepts and institutions",
          "Analyze ownership and possession disputes",
          "Apply land registration rules to property transactions",
          "Identify intellectual property rights and infringement",
          "Draft basic property law documents"
        ],
        clinicalCorrelation: "Property law is the 'orthopedics' of law — dealing with the structural framework that supports economic life.",
        studyTips: [
          "Draw diagrams of property relationships (ownership, easements, mortgages)",
          "Work through conveyancing exercises",
          "Study the land registration system in your jurisdiction",
          "Read actual property dispute court decisions",
          "Connect property law with civil procedure for registration disputes"
        ],
        keyTextbooks: [
          "Sachenrecht (Baur/Stürner)",
          "Zakon o svojini (BiH property law)",
          "Property Law (Kevin Gray)",
          "Intellectual Property Law (Bainbridge)"
        ],
        prerequisites: ["civil-law-1", "civil-law-2"],
        relatedSubjects: ["commercial-law", "civil-procedural-law"],
        onlineResources: [
          { name: "German Property Law (gesetze-im-internet)", description: "BGB property provisions" },
          { name: "WIPO — Intellectual Property", description: "International IP standards" },
          { name: "Land Registry (UK)", description: "Model land registration system" },
          { name: "EUIPO — trademarks", description: "European trademark registration" }
        ]
      },
      {
        id: "civil-procedural-law",
        name: "Civil Procedural Law",
        nameLatin: "Ius Processuale Civile",
        semester: 1,
        credits: 6,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Civil procedure — jurisdiction, standing, stages of civil proceedings, evidence, trial, judgment, appeals, and enforcement of judgments.",
        whyItMatters: "Substantive law tells you what rights exist; procedural law tells you how to enforce them. Without procedure, rights are empty promises.",
        examFormat: "Written exam (40%) + Mock trial (40%) + Written submissions (20%)",
        hours: { lecture: 3, practice: 3, lab: 0 },
        topics: [
          "Concept and principles of civil procedure",
          "Jurisdiction and competence",
          "Standing to sue (Aktivlegitimation)",
          "Stages of civil proceedings (filing, response, evidence, trial, judgment)",
          "Pleadings (claim, defense, reply)",
          "Evidence law (burden of proof, types of evidence)",
          "Interim measures (einstweilige Verfügung)",
          "Default judgment",
          "Appeals (Berufung, Revision)",
          "Enforcement of judgments (Vollstreckung)"
        ],
        keyConcepts: [
          "Jurisdiction determines which court can hear a case",
          "The burden of proof lies on the party asserting a fact",
          "Procedural due process: both sides must be heard (audi alteram partem)",
          "Interim measures preserve the status quo pending a final decision",
          "Appeals can be factual (Berufung) or legal (Revision)"
        ],
        highYieldFacts: [
          "Burden of proof: 'actori incumbit probatio' — the burden lies on the claimant",
          "Jurisdiction: territorial (defendant's domicile) or special (subject matter)",
          "Interim measures require: claim on the merits, urgency, balancing of interests",
          "Default judgment: entered when defendant fails to respond",
          "Two-instance system: first instance (fact + law), appeal (law only in some systems)"
        ],
        mnemonics: [
          { term: "Stages of Civil Proceedings", mnemonic: "Filing, Service, Response, Evidence, Hearing, Judgment — 'FSREHJ'" },
          { term: "Types of Evidence", mnemonic: "Documents, Witnesses, Expert opinion, Inspection — 'DWEI'" },
          { term: "Appeal Types", mnemonic: "Berufung (fact + law), Revision (law only) — 'BFR: Both Facts and Rules, Revision Rules only'" }
        ],
        practicalSkills: [
          "Draft a statement of claim (Klage) following proper form",
          "Analyze jurisdiction and standing issues",
          "Conduct a mock trial with proper procedure",
          "Draft submissions for interim measures",
          "Understand enforcement proceedings"
        ],
        learningOutcomes: [
          "Explain the principles and structure of civil procedure",
          "Identify jurisdiction and standing issues",
          "Draft basic procedural documents",
          "Apply evidence rules to case problems",
          "Describe the appeals process"
        ],
        clinicalCorrelation: "Civil procedure is the 'clinical protocols' of law — the step-by-step procedures that ensure legal 'treatment' is proper and effective.",
        studyTips: [
          "Participate in mock trials — practice is essential",
          "Draft actual procedural documents (claims, defenses, appeals)",
          "Study the relevant procedural code (ZPO or BiH CPC)",
          "Time yourself on procedural exercises — speed matters in practice",
          "Observe actual court proceedings if possible"
        ],
        keyTextbooks: [
          "Zivilprozessordnung (ZPO) with commentary",
          "Zakon o parničnom postupku (BiH)",
          "Civil Procedure (Stephen Clegg)",
          "Evidence Law (David Epstein & Scott Shield)"
        ],
        prerequisites: ["civil-law-1", "civil-law-2"],
        relatedSubjects: ["criminal-procedural-law", "commercial-law"],
        onlineResources: [
          { name: "German Civil Procedure (ZPO)", description: "ZPO text with commentary" },
          { name: "Practical Law — Litigation", description: "Civil procedure resources" },
          { name: "European Judicial Training Network", description: "EU judicial training materials" },
          { name: "Court Practice Online", description: "Civil procedure practice guides" }
        ]
      },
      {
        id: "criminal-procedural-law",
        name: "Criminal Procedural Law",
        nameLatin: "Ius Processuale Criminale",
        semester: 2,
        credits: 5,
        color: "#c42b3a",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Criminal procedure — investigation, prosecution, trial, rights of the accused, evidence in criminal law, and sentencing procedure.",
        whyItMatters: "Criminal procedure protects individuals from arbitrary state power. Without proper procedure, criminal convictions can be unjust and unlawful.",
        examFormat: "Written exam (40%) + Mock trial (40%) + Case brief (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Principles of criminal procedure (legality, presumption of innocence)",
          "Investigation and prosecution (Staatsanwaltschaft)",
          "Rights of the accused (fair trial guarantees)",
          "Pre-trial detention (Untersuchungshaft)",
          "Evidence in criminal proceedings",
          "The criminal trial structure",
          "Sentencing procedure and principles",
          "Appeals in criminal cases",
          "Special procedures (settlements, plea bargaining)",
          "Extradition and mutual legal assistance"
        ],
        keyConcepts: [
          "Presumption of innocence: accused is innocent until proven guilty",
          "Fair trial: right to counsel, right to silence, right to confront witnesses",
          "Exclusionary rule: illegally obtained evidence may be inadmissible",
          "Proportionality applies to pre-trial detention",
          "The prosecutor has a duty to investigate both incriminating and exonerating evidence"
        ],
        highYieldFacts: [
          "Presumption of innocence: Article 6 ECHR — absolute right",
          "Right to silence: accused cannot be compelled to testify against themselves",
          "Pre-trial detention: must be necessary and proportionate (not punitive)",
          "Exclusionary rule: evidence obtained through torture is ALWAYS inadmissible",
          "Plea bargaining (Verständigung): agreement between court and accused on charges/sentence"
        ],
        mnemonics: [
          { term: "Rights of the Accused", mnemonic: "Right to counsel, Right to silence, Right to confrontation, Right to appeal — 'RCCR'" },
          { term: "Stages of Criminal Process", mnemonic: "Investigation → Prosecution → Trial → Judgment → Appeal — 'IPTJA'" },
          { term: "Evidence Rule", mnemonic: "Legally obtained, Relevant, Reliable — 'LRR'" }
        ],
        practicalSkills: [
          "Draft criminal complaints and indictments",
          "Conduct mock criminal trials",
          "Analyze evidence admissibility issues",
          "Advise clients on their rights during investigation",
          "Write submissions for pre-trial detention hearings"
        ],
        learningOutcomes: [
          "Explain the principles of criminal procedure",
          "Identify and protect the rights of the accused",
          "Apply evidence rules to criminal proceedings",
          "Describe the structure of criminal trials",
          "Draft basic criminal procedural documents"
        ],
        clinicalCorrelation: "Criminal procedure is the 'emergency protocols' of law — ensuring that even in the most serious situations, fundamental rights are protected.",
        studyTips: [
          "Participate in mock criminal trials",
          "Study the ECHR case law on fair trial rights",
          "Read the criminal procedure code systematically",
          "Observe actual criminal court proceedings",
          "Practice drafting criminal complaints and defenses"
        ],
        keyTextbooks: [
          "Strafprozessordnung (StPO) with commentary",
          "Zakon o krivičnom postupku (BiH)",
          "Criminal Procedure (Jim Mantle)",
          "Evidence in Criminal Cases (Murphy)"
        ],
        prerequisites: ["criminal-law-1", "criminal-law-2"],
        relatedSubjects: ["civil-procedural-law", "commercial-law"],
        onlineResources: [
          { name: "ECHR — Fair Trial Cases", description: "ECHR case law on Article 6 ECHR" },
          { name: "UNODC — Criminal Justice Standards", description: "International criminal procedure standards" },
          { name: "Practical Law — Criminal Litigation", description: "Criminal procedure resources" },
          { name: "ICJ — International Criminal Law", description: "International criminal procedure standards" }
        ]
      },
      {
        id: "commercial-law",
        name: "Commercial & Business Law",
        nameLatin: "Ius Commercialium et Negotiorum",
        semester: 1,
        credits: 6,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Commercial law — business entities (partnerships, corporations), corporate governance, securities, competition law, and commercial transactions.",
        whyItMatters: "Every business operates within the framework of commercial law. Corporate lawyers, in-house counsel, and business advisors all need this knowledge.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Business law memo (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "Concept of commercial law",
          "Business entities: partnerships (OHG, KG) and corporations (GmbH, AG)",
          "Formation of business entities",
          "Corporate governance and management",
          "Shareholder rights and minority protection",
          "Securities law (stocks, bonds, disclosure)",
          "Competition law (antitrust)",
          "Unfair competition practices",
          "Commercial transactions (B2B)",
          "Insolvency and restructuring"
        ],
        keyConcepts: [
          "Corporations have legal personality separate from their owners",
          "Limited liability protects shareholders from personal liability",
          "Corporate governance: relationship between management, supervisory board, and shareholders",
          "Competition law prevents monopolies and unfair business practices",
          "Insolvency law balances creditor interests with debtor rehabilitation"
        ],
        highYieldFacts: [
          "GmbH: limited liability company (minimum 1 partner, share capital required)",
          "AG: public limited company (requires supervisory board above 500 employees)",
          "Competition law prohibits: price-fixing, market division, abuse of dominant position",
          "Insolvency: filing is mandatory when insolvency is imminent (not just when it occurs)",
          "Piercing the corporate veil: shareholders can be personally liable in exceptional cases"
        ],
        mnemonics: [
          { term: "Business Entity Types", mnemonic: "Partnership (OHG, KG) vs Corporation (GmbH, AG) — 'PKGA'" },
          { term: "Competition Law Violations", mnemonic: "Price-fixing, Market division, Abuse of dominance — 'PMA'" },
          { term: "Corporate Governance", mnemonic: "Management, Supervisory Board, Shareholders — 'MSS'" }
        ],
        practicalSkills: [
          "Analyze corporate governance structures",
          "Draft basic corporate documents (articles of association)",
          "Identify competition law violations",
          "Advise on business entity selection",
          "Understand insolvency proceedings"
        ],
        learningOutcomes: [
          "Explain types of business entities and their characteristics",
          "Analyze corporate governance issues",
          "Identify competition law violations",
          "Apply commercial law to business transactions",
          "Describe insolvency procedures"
        ],
        clinicalCorrelation: "Commercial law is the 'internal medicine' of business law — comprehensive knowledge needed to diagnose and treat complex business issues.",
        studyTips: [
          "Study real corporate governance failures (Enron, Wirecard)",
          "Draft actual corporate documents (articles of association, shareholder agreements)",
          "Follow competition law cases (EU Commission decisions)",
          "Work through insolvency case problems",
          "Connect commercial law with tax law and accounting"
        ],
        keyTextbooks: [
          "Handelsrecht (Kremer)",
          "Company Law (Hannigan)",
          "Competition Law (Whish & Bailey)",
          "Insolvency Law (Fletcher)"
        ],
        prerequisites: ["civil-law-2"],
        relatedSubjects: ["civil-law-3", "labor-law"],
        onlineResources: [
          { name: "EU Competition Law", description: "European Commission competition decisions" },
          { name: "EU Company Law", description: "European company law directives" },
          { name: "SEC (US)", description: "Securities and Exchange Commission — public company regulation" },
          { name: "International Comparative Legal Guides — Corporate", description: "Global corporate law overview" }
        ]
      },
      {
        id: "labor-law",
        name: "Labor Law & Social Security",
        nameLatin: "Ius Laboris et Securitas Socialis",
        semester: 2,
        credits: 5,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Labor law — employment contracts, working conditions, wages, dismissal protection, trade unions, collective bargaining, and social security systems.",
        whyItMatters: "Every person will be an employee at some point. Labor law protects workers' rights and governs the employment relationship.",
        examFormat: "Written exam (60%) + Case analysis (40%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "Concept and sources of labor law",
          "Employment contract (Arbeitsvertrag)",
          "Working time and rest periods",
          "Wages and equal pay",
          "Dismissal protection (Kündigungsschutz)",
          "Collective labor law (trade unions, works councils)",
          "Collective bargaining agreements (Tarifverträge)",
          "Workplace safety and health",
          "Social security systems (pension, health, unemployment)",
          "Discrimination in employment"
        ],
        keyConcepts: [
          "Labor law protects the weaker party (employee) against the stronger party (employer)",
          "Dismissal must be justified (social justification required in many systems)",
          "Equal pay for equal work — regardless of gender or other characteristics",
          "Trade unions negotiate collectively for better working conditions",
          "Social security provides a safety net for workers"
        ],
        highYieldFacts: [
          "Employment contract can be oral or written — but written is recommended",
          "Dismissal protection: employer must have a social justification (personal, conduct, operational reasons)",
          "Working time: maximum 48 hours/week average (EU Working Time Directive)",
          "Equal pay: gender pay gap is illegal in most jurisdictions",
          "Social security: pension, health insurance, unemployment insurance, long-term care"
        ],
        mnemonics: [
          { term: "Types of Dismissal", mnemonic: "Personal, Conduct, Operational — 'PCO'" },
          { term: "Social Security Branches", mnemonic: "Pension, Health, Unemployment, Long-term care — 'PHUL'" },
          { term: "Labor Law Principles", mnemonic: "Protection, Equal treatment, Collective bargaining — 'PEC'" }
        ],
        practicalSkills: [
          "Analyze employment contract disputes",
          "Advise on dismissal protection issues",
          "Draft employment contracts",
          "Understand social security obligations",
          "Identify workplace discrimination"
        ],
        learningOutcomes: [
          "Explain labor law principles and employment contract formation",
          "Analyze dismissal protection issues",
          "Describe collective labor law and bargaining processes",
          "Identify workplace discrimination and harassment",
          "Explain social security systems"
        ],
        clinicalCorrelation: "Labor law is the 'occupational health' of law — ensuring the workplace (legal relationship) is safe and fair for everyone.",
        studyTips: [
          "Study actual employment contracts and identify issues",
          "Read labor court decisions on dismissal cases",
          "Follow current debates on gig economy and worker classification",
          "Understand social security calculations",
          "Connect labor law with anti-discrimination law"
        ],
        keyTextbooks: [
          "Arbeitsrecht (Däubler/Klebe)",
          "Zakon o radu (BiH)",
          "Labour Law (Deakin & Morris)",
          "International Labour Law (Hepple"
        ],
        prerequisites: ["civil-law-1"],
        relatedSubjects: ["commercial-law", "administrative-law"],
        onlineResources: [
          { name: "EU Labour Law", description: "European labour law directives and standards" },
          { name: "ILO (International Labour Organization)", description: "International labour standards" },
          { name: "European Court of Justice — Labour Cases", description: "EU labour law case law" },
          { name: "OSCE — Labour Rights", description: "Labour rights in BiH and SE Europe" }
        ]
      },
      {
        id: "eu-law",
        name: "European Union Law",
        nameLatin: "Ius Unionis Europaeae",
        semester: 2,
        credits: 6,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "EU law foundations — institutional framework, primary law (treaties), secondary law (regulations, directives), EU citizenship, fundamental rights, and EU accession process for BiH.",
        whyItMatters: "As BiH pursues EU membership, EU law knowledge is essential. Even today, EU law shapes legislation and policy throughout Europe.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Essay on EU law topic (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "History and development of the EU",
          "EU institutions (Commission, Parliament, Council, Court of Justice)",
          "Primary law (TEU, TFEU)",
          "Secondary law (regulations, directives, decisions)",
          "EU citizenship and free movement",
          "Fundamental rights in the EU (Charter)",
          "Competition law in the EU",
          "EU enlargement and accession criteria (Copenhagen criteria)",
          "Relationship between EU law and national law (primacy, direct effect)",
          "BiH and the EU: Stabilisation and Association Process"
        ],
        topicDetails: {
          "Relationship between EU law and national law (primacy, direct effect)": "Primacy: EU law prevails over conflicting national law. Direct effect: EU law can be invoked directly by individuals in national courts. Vertical (against state) and horizontal (between private parties) direct effect.",
          "EU enlargement and accession criteria (Copenhagen criteria)": "Political: stable democratic institutions, rule of law, human rights. Economic: functioning market economy. Acquis: ability to implement EU law. BiH: candidate status 2022."
        },
        keyConcepts: [
          "EU law has primacy over national law in areas of EU competence",
          "Direct effect: individuals can invoke EU law before national courts",
          "The EU is based on treaties — constitutional documents of the EU",
          "Copenhagen criteria define conditions for EU membership",
          "The Court of Justice ensures uniform interpretation of EU law"
        ],
        highYieldFacts: [
          "Van Gend en Loos (1963): established direct effect of EU law",
          "Costa v ENEL (1964): established primacy of EU law over national law",
          "Four freedoms: free movement of goods, services, capital, and persons",
          "Copenhagen criteria (1993): political, economic, acquis criteria",
          "BiH signed the Stabilisation and Association Agreement (SAA) in 2008"
        ],
        mnemonics: [
          { term: "EU Institutions", mnemonic: "Commission (executive), Parliament (legislative), Council (member states), Court (judiciary) — 'CPLC'" },
          { term: "Four Freedoms", mnemonic: "Goods, Services, Capital, Persons — 'GSCP'" },
          { term: "Copenhagen Criteria", mnemonic: "Political, Economic, Acquis — 'PEA: Political, Economic, Acquis criteria'" }
        ],
        practicalSkills: [
          "Analyze EU law problems using the case law methodology",
          "Identify direct effect and primacy issues",
          "Apply EU directives to national legal contexts",
          "Understand EU accession processes for candidate countries",
          "Write EU law case briefs following ECJ methodology"
        ],
        learningOutcomes: [
          "Explain the EU institutional framework and law-making process",
          "Apply direct effect and primacy principles",
          "Analyze EU law problems using ECJ case law",
          "Describe EU citizenship and fundamental rights",
          "Evaluate BiH's EU accession perspective"
        ],
        clinicalCorrelation: "EU law is the 'genetic engineering' of law — rewriting the DNA of national legal systems to conform to European standards.",
        studyTips: [
          "Read landmark ECJ cases (Van Gend, Costa, Cassis de Dijon)",
          "Study the EU Treaties (TEU, TFEU) — at least the key articles",
          "Follow current EU law developments (EU regulatory agenda)",
          "Connect EU law with BiH's EU accession process",
          "Practice case analysis using the ECJ's reasoning methodology"
        ],
        keyTextbooks: [
          "EU Law (Arnull et al.)",
          "European Union Law (Micklitz et al.)",
          "Law of the European Union (Craig & De Búrca)",
          "EU Law: Text, Cases, and Materials (Craig & De Búrca)"
        ],
        prerequisites: ["constitutional-law-1"],
        relatedSubjects: ["constitutional-law-2", "international-public-law"],
        onlineResources: [
          { name: "EUR-Lex", description: "Official EU law database" },
          { name: "Court of Justice of the EU", description: "ECJ case law database" },
          { name: "EU Accession Process (European Commission)", description: "BiH progress reports and accession criteria" },
          { name: "EU Law Live", description: "Current EU law news and commentary" }
        ]
      }
    ]
  },

  4: {
    title: "Professional Practice & Specialization",
    subtitle: "Year 4 — Preparing for Legal Practice",
    description: "Advanced specialization courses, clinical law, thesis preparation, and professional practice — bridging the gap between academic study and legal career.",
    credits: 60,
    survivalTips: [
      "Start your thesis early — don't leave it to the last semester",
      "Clinical law courses provide real-world experience — prioritize them",
      "Build relationships with law firms during internships",
      "Specialize in an area that matches your career interests",
      "Prepare for the bar exam throughout the year — it's comprehensive"
    ],
    subjects: [
      {
        id: "international-human-rights",
        name: "International Human Rights Law",
        nameLatin: "Ius Internationalis Articulorum Hominum",
        semester: 1,
        credits: 6,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "International human rights — universal declaration, UN treaty system, ECHR, national implementation, and the interaction between international and domestic human rights law.",
        whyItMatters: "Human rights are the moral foundation of modern law. Understanding international human rights standards is essential for every lawyer.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Essay (20%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: [
          "History and philosophy of human rights",
          "Universal Declaration of Human Rights (1948)",
          "UN treaty system (ICCPR, ICESCR, CEDAW, CRC)",
          "European Convention on Human Rights (ECHR)",
          "European Court of Human Rights (Strasbourg)",
          "Civil and political rights (life, liberty, fair trial)",
          "Economic, social, and cultural rights (education, health, work)",
          "Rights of minorities and vulnerable groups",
          "National implementation of human rights",
          "Limitations on human rights and proportionality"
        ],
        keyConcepts: [
          "Human rights are universal, inalienable, and indivisible",
          "The ECHR system: individual complaint to Strasbourg Court",
          "Civil/political rights: negative obligations (don't interfere)",
          "Economic/social rights: positive obligations (provide services)",
          "Human rights limitations must be prescribed by law, necessary, and proportionate"
        ],
        highYieldFacts: [
          "UDHR (1948): first universal human rights document — not legally binding but customary international law",
          "ECHR: legally binding treaty with individual complaint mechanism",
          "ICCPR: civil and political rights treaty — BiH party since 1993",
          "ICESCR: economic, social, cultural rights treaty — BiH party since 1993",
          "BiH Constitutional Court has jurisdiction over human rights complaints"
        ],
        mnemonics: [
          { term: "Universal Rights", mnemonic: "Life, Liberty, Security, Fair trial, Expression, Assembly — 'LLSFEA'" },
          { term: "UN Treaty Bodies", mnemonic: "ICCPR, ICESCR, CEDAW, CRC, CAT, CERD — 'ICCPR, ICESCR, CEDAW, CRC, CAT, CERD: International Conventions Protect Rights, Especially Children, Women, Against Torture, and Racial Discrimination'" },
          { term: "Limitation Test", mnemonic: "Prescribed by law + Necessary + Proportionate — 'PNP'" }
        ],
        practicalSkills: [
          "Analyze human rights complaints using ECHR methodology",
          "Draft human rights petitions to national and international bodies",
          "Apply human rights standards to domestic law",
          "Evaluate state compliance with human rights obligations",
          "Write human rights case briefs"
        ],
        learningOutcomes: [
          "Explain the international human rights framework",
          "Apply ECHR standards to concrete cases",
          "Analyze the relationship between international and domestic human rights law",
          "Describe the UN human rights treaty system",
          "Evaluate BiH's compliance with international human rights standards"
        ],
        clinicalCorrelation: "International human rights law is the 'public health' of law — protecting the fundamental well-being of all people against violations by states.",
        studyTips: [
          "Read the UDHR, ECHR, and BiH Constitution's human rights provisions",
          "Study landmark ECHR cases from BiH and the region",
          "Follow current human rights issues globally and in BiH",
          "Practice drafting human rights complaints",
          "Debate controversial human rights topics"
        ],
        keyTextbooks: [
          "International Human Rights Law (Buergenthal et al.)",
          "The European Convention on Human Rights (Harris et al.)",
          "Human Rights Law (Clare Ovey & Robin White)",
          "International Human Rights: Law and Practice (Smith & Van der Anwaer)"
        ],
        prerequisites: ["constitutional-law-2", "international-public-law"],
        relatedSubjects: ["constitutional-law-2", "criminal-law-2"],
        onlineResources: [
          { name: "HUDOC (ECHR)", description: "Complete ECHR case law database" },
          { name: "UN OHCHR", description: "UN human rights bodies and mechanisms" },
          { name: "Amnesty International", description: "Human rights reports and campaigns" },
          { name: "Human Rights Watch", description: "Global human rights monitoring" }
        ]
      },
      {
        id: "environmental-law",
        name: "Environmental Law",
        nameLatin: "Ius Ambientale",
        semester: 1,
        credits: 5,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Environmental law — environmental protection principles, pollution control, climate change law, biodiversity protection, environmental impact assessment, and international environmental agreements.",
        whyItMatters: "Climate change and environmental degradation are the greatest challenges of our time. Environmental lawyers will be in high demand.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Policy paper (20%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "Principles of environmental law (precautionary, polluter pays)",
          "Environmental impact assessment (EIA)",
          "Air and water pollution control",
          "Waste management and circular economy",
          "Biodiversity and nature protection",
          "Climate change law (Paris Agreement)",
          "Environmental liability and remediation",
          "Environmental permitting and compliance",
          "International environmental agreements",
          "Environmental justice and access to information"
        ],
        keyConcepts: [
          "Precautionary principle: lack of scientific certainty shouldn't delay environmental protection",
          "Polluter pays principle: those who cause pollution bear the cost",
          "Environmental impact assessment: mandatory before major projects",
          "Climate change law: nationally determined contributions (NDCs) under Paris Agreement",
          "Environmental justice: fair distribution of environmental burdens and benefits"
        ],
        highYieldFacts: [
          "Precautionary principle: even without scientific certainty, preventive measures can be taken",
          "Polluter pays: the cost of pollution prevention and control should be borne by polluter",
          "Paris Agreement (2015): limit global warming to well below 2°C",
          "EIA: mandatory for projects with significant environmental impact",
          "Aarhus Convention: public participation in environmental decision-making"
        ],
        mnemonics: [
          { term: "Environmental Principles", mnemonic: "Precautionary, Polluter pays, Prevention, Public participation — '4P'" },
          { term: "Climate Agreements", mnemonic: "Kyoto (1997) → Paris (2015) → Enhanced — 'KPE'" },
          { term: "Environmental Law Topics", mnemonic: "Air, Water, Waste, Biodiversity, Climate — 'AWBBC'" }
        ],
        practicalSkills: [
          "Analyze environmental law compliance issues",
          "Draft environmental impact assessment reports",
          "Apply environmental principles to case problems",
          "Advise clients on environmental permitting",
          "Write policy papers on environmental issues"
        ],
        learningOutcomes: [
          "Explain environmental law principles and their application",
          "Analyze environmental impact assessment processes",
          "Describe international environmental agreements",
          "Evaluate environmental liability and remediation",
          "Apply environmental law to concrete cases"
        ],
        clinicalCorrelation: "Environmental law is the 'preventive medicine' of society — protecting public health and the environment before irreversible damage occurs.",
        studyTips: [
          "Follow current climate change negotiations and policies",
          "Study environmental court cases (pollution, permitting disputes)",
          "Read the Paris Agreement and EU environmental directives",
          "Analyze environmental impact assessments for local projects",
          "Connect environmental law with constitutional right to a healthy environment"
        ],
        keyTextbooks: [
          "Environmental Law (Michael Mayo)",
          "EU Environmental Law (Lazarus)",
          "International Environmental Law (Shelton)",
          "Climate Change Law (Fisher et al.)"
        ],
        prerequisites: ["constitutional-law-2"],
        relatedSubjects: ["constitutional-law-2", "eu-law"],
        onlineResources: [
          { name: "UN Environment Programme", description: "International environmental law and agreements" },
          { name: "EU Environmental Law", description: "European environmental directives and regulations" },
          { name: "Climate Action Tracker", description: "Monitor country climate action" },
          { name: "CIEL (Center for International Environmental Law)", description: "Environmental law resources" }
        ]
      },
      {
        id: "legal-clinics",
        name: "Legal Clinics & Professional Practice",
        nameLatin: "Clinica Iuridica et Praxis Professionale",
        semester: 1,
        credits: 7,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 12,
        description: "Hands-on legal practice — client interviews, legal advice, case preparation, court observation, and clinical legal education under faculty supervision.",
        whyItMatters: "Clinical legal education bridges the gap between theory and practice. You'll work with real clients and real cases.",
        examFormat: "Clinical portfolio (40%) + Court observation report (20%) + Client simulation (40%)",
        hours: { lecture: 1, practice: 4, lab: 3 },
        topics: [
          "Client interviewing techniques",
          "Legal counseling and advice",
          "Case file management",
          "Court observation and analysis",
          "Legal aid and pro bono practice",
          "Ethics of legal practice",
          "Negotiation and mediation",
          "Alternative dispute resolution (ADR)",
          "Legal technology and practice management",
          "Professional responsibility"
        ],
        keyConcepts: [
          "Confidentiality is the cornerstone of the attorney-client relationship",
          "Client interviewing requires active listening and empathy",
          "Legal advice must be honest, competent, and in the client's interest",
          "Court observation develops practical understanding of legal proceedings",
          "Ethical obligations: confidentiality, conflict of interest, competence"
        ],
        highYieldFacts: [
          "Attorney-client privilege: communications are confidential and cannot be disclosed",
          "Duty of competence: lawyers must provide competent representation",
          "Conflict of interest: lawyers cannot represent clients with adverse interests",
          "Pro bono: lawyers have an ethical obligation to provide free legal services",
          "Mediation is faster and cheaper than litigation for many disputes"
        ],
        mnemonics: [
          { term: "Client Interview Steps", mnemonic: "Rapport, Questions, Facts, Analysis, Advice — 'RQFAA'" },
          { term: "Legal Ethics", mnemonic: "Confidentiality, Competence, Conflict avoidance, Communication — '4C'" },
          { term: "ADR Methods", mnemonic: "Negotiation, Mediation, Arbitration — 'NMA'" }
        ],
        practicalSkills: [
          "Conduct client interviews following ethical guidelines",
          "Draft legal advice memos for real clients",
          "Manage case files and deadlines",
          "Observe court proceedings and write reports",
          "Practice negotiation and mediation techniques"
        ],
        learningOutcomes: [
          "Conduct effective client interviews",
          "Provide basic legal advice under supervision",
          "Apply ethical rules to practice scenarios",
          "Observe and analyze court proceedings",
          "Demonstrate professional legal communication"
        ],
        clinicalCorrelation: "Legal clinics are the 'clinical rotations' of law — supervised hands-on experience with real patients (clients) and real conditions (cases).",
        studyTips: [
          "Take every clinical opportunity seriously — this is your training ground",
          "Record and reflect on your client interviews",
          "Observe as many court proceedings as possible",
          "Build a portfolio of your clinical work",
          "Seek feedback from supervising attorneys"
        ],
        keyTextbooks: [
          "Clinical Legal Education (Burns)",
          "Lawyering: Practice and Planning (Shaffer)",
          "Professional Responsibility (Luban)",
          "Legal Ethics (Freedman)"
        ],
        prerequisites: ["civil-procedural-law", "criminal-procedural-law"],
        relatedSubjects: ["thesis-research", "legal-practice"],
        onlineResources: [
          { name: "CLEO (Clinical Legal Education Organization)", description: "Clinical legal education resources" },
          { name: "OSCE — Legal Aid", description: "Legal aid standards in BiH" },
          { name: "IBA Ethics Guide", description: "International bar association ethics standards" },
          { name: "ADR Institute", description: "Alternative dispute resolution resources" }
        ]
      },
      {
        id: "international-economic-law",
        name: "International Economic Law",
        nameLatin: "Ius Economicum Internationale",
        semester: 2,
        credits: 5,
        color: "#d08040",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "International economic law — WTO law, international trade, investment law, international financial law, and economic sanctions.",
        whyItMatters: "Global trade and investment are governed by international economic law. Understanding it is essential for international business law careers.",
        examFormat: "Written exam (50%) + Case analysis (30%) + Essay (20%)",
        hours: { lecture: 3, practice: 1, lab: 0 },
        topics: [
          "WTO law and the multilateral trading system",
          "WTO dispute settlement",
          "International trade agreements (bilateral, regional, multilateral)",
          "Tariff and non-tariff barriers",
          "International investment law (BITs, ICSID)",
          "Investor-state dispute settlement (ISDS)",
          "International financial law (IMF, World Bank)",
          "Economic sanctions and their legal framework",
          "International tax law fundamentals",
          "Sustainable trade and environmental standards"
        ],
        keyConcepts: [
          "WTO: rules-based system for international trade with binding dispute settlement",
          "Most-Favored-Nation (MFN): treat all WTO members equally",
          "National Treatment: treat foreign goods equally to domestic goods",
          "Investment arbitration: investors can sue states under BITs",
          "Sanctions: economic measures to enforce international law"
        ],
        highYieldFacts: [
          "WTO has 164 members — most countries in the world",
          "MFN principle: if you give one WTO member a trade advantage, give it to all",
          "ICSID: International Centre for Settlement of Investment Disputes",
          "NAFTA Chapter 11 (now USMCA): investor-state dispute settlement mechanism",
          "BiH is not yet a WTO member but is in the accession process"
        ],
        mnemonics: [
          { term: "WTO Principles", mnemonic: "MFN, National Treatment, Transparency — 'MNT'" },
          { term: "Trade Barriers", mnemonic: "Tariffs (taxes), Quotas (limits), Standards (regulations) — 'TQS'" },
          { term: "International Economic Law", mnemonic: "Trade (WTO), Investment (BITs), Finance (IMF), Sanctions — 'TIFS'" }
        ],
        practicalSkills: [
          "Analyze WTO dispute settlement cases",
          "Identify trade barriers and their legality",
          "Understand investment treaty arbitration",
          "Apply trade law principles to policy analysis",
          "Write legal essays on international economic law topics"
        ],
        learningOutcomes: [
          "Explain the WTO system and its principles",
          "Analyze international investment arbitration cases",
          "Describe the legal framework of international trade agreements",
          "Evaluate the effectiveness of economic sanctions",
          "Apply international economic law principles to policy questions"
        ],
        clinicalCorrelation: "International economic law is the 'pharmacoeconomics' of law — understanding the economic forces that shape legal rules and their impact.",
        studyTips: [
          "Study landmark WTO cases (EC — Banana Measures, US — Steel)",
          "Follow current trade disputes (US-China, EU trade policy)",
          "Read investment arbitration awards (ICSID database)",
          "Understand BiH's WTO accession process",
          "Connect international economic law with EU law"
        ],
        keyTextbooks: [
          "International Trade Law (Schaffer et al.)",
          "International Economic Law (Jackson)",
          "International Investment Law (Dolzer & Schreuer)",
          "World Trade Law (Mitchell & Ming)"
        ],
        prerequisites: ["international-public-law", "eu-law"],
        relatedSubjects: ["international-public-law", "commercial-law"],
        onlineResources: [
          { name: "WTO Website", description: "WTO agreements, cases, and resources" },
          { name: "ICSID Cases", description: "Investment arbitration case database" },
          { name: "UNCTAD — Investment", description: "International investment statistics and law" },
          { name: "EU Trade Policy", description: "EU trade agreements and policy" }
        ]
      },
      {
        id: "thesis-research",
        name: "Thesis Research & Methodology",
        nameLatin: "Methodologia Thesis Research",
        semester: 1,
        credits: 4,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Research methodology for legal theses — choosing a topic, literature review, research methods, thesis structure, academic writing standards, and thesis defense preparation.",
        whyItMatters: "The thesis is the culmination of your legal education. It demonstrates your ability to conduct independent legal research.",
        examFormat: "Thesis proposal (30%) + Literature review (30%) + Methodology presentation (40%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "Choosing a thesis topic",
          "Legal research methodology",
          "Literature review and source analysis",
          "Thesis structure and outline",
          "Academic writing standards (citation, style)",
          "Empirical legal research methods",
          "Comparative legal research",
          "Presenting and defending a thesis",
          "Time management for thesis writing",
          "Academic integrity and plagiarism"
        ],
        keyConcepts: [
          "A good thesis topic is specific, researchable, and relevant",
          "Legal research can be doctrinal, comparative, empirical, or historical",
          "The literature review must be comprehensive and critical",
          "Academic integrity: always cite your sources",
          "The thesis defense tests your understanding of your research"
        ],
        highYieldFacts: [
          "Thesis structure: Introduction → Literature Review → Methodology → Analysis → Conclusion",
          "A thesis should demonstrate: mastery of the topic, original analysis, and proper methodology",
          "Citation is mandatory — failing to cite is plagiarism",
          "Typical thesis length: 30-50 pages (varies by institution)",
          "The thesis defense is a public presentation of your research findings"
        ],
        mnemonics: [
          { term: "Thesis Structure", mnemonic: "Introduction, Literature Review, Methodology, Analysis, Conclusion — 'ILMAC'" },
          { term: "Research Types", mnemonic: "Doctrinal, Comparative, Empirical, Historical — 'DCEH'" },
          { term: "Academic Integrity", mnemonic: "Cite, Paraphrase, Quote properly, Reference — 'CPQR'" }
        ],
        practicalSkills: [
          "Select and refine a thesis topic",
          "Conduct comprehensive legal research",
          "Write a thesis proposal and literature review",
          "Use academic citation tools",
          "Prepare and present a thesis defense"
        ],
        learningOutcomes: [
          "Select a viable thesis topic and develop a research question",
          "Conduct systematic legal research using primary and secondary sources",
          "Write a thesis proposal with proper methodology",
          "Apply academic writing and citation standards",
          "Present and defend research findings"
        ],
        clinicalCorrelation: "Thesis research is the 'residency' of law — independent, supervised practice that prepares you for independent professional work.",
        studyTips: [
          "Start early — don't leave the thesis to the last semester",
          "Meet regularly with your thesis supervisor",
          "Read extensively on your chosen topic before writing",
          "Use reference management software (Zotero, Mendeley)",
          "Practice your thesis defense presentation multiple times"
        ],
        keyTextbooks: [
          "Legal Research Methods (Eva Steiner)",
          "Writing Law Dissertations (Michael Salter & Julie Mason)",
          "How to Write a Law Essay (Wayne Booth et al.)",
          "The Law Dissertation Handbook (Carla Spence)"
        ],
        prerequisites: [],
        relatedSubjects: ["legal-clinics", "legal-practice"],
        onlineResources: [
          { name: "SSRN (Social Science Research Network)", description: "Legal research papers and preprints" },
          { name: "JSTOR", description: "Academic journals and research articles" },
          { name: "Google Scholar", description: "Search for legal academic literature" },
          { name: "Zotero", description: "Free reference management software" }
        ]
      },
      {
        id: "legal-practice",
        name: "Legal Practice & Ethics",
        nameLatin: "Praxis Iuridica et Ethica",
        semester: 2,
        credits: 6,
        color: "#c42b3a",
        difficulty: 3,
        weeklyStudyHours: 8,
        description: "Professional legal practice — law firm management, client relations, billing, legal marketing, bar exam preparation, and professional ethics in practice.",
        whyItMatters: "Law school prepares you for the bar exam and legal career. This course bridges the gap between academic knowledge and professional practice.",
        examFormat: "Bar exam simulation (40%) + Ethics case study (30%) + Business plan for law firm (30%)",
        hours: { lecture: 2, practice: 2, lab: 0 },
        topics: [
          "The legal profession and its role in society",
          "Bar admission requirements (BiH)",
          "Law firm structures and management",
          "Client development and legal marketing",
          "Legal billing and fee structures",
          "Professional ethics and disciplinary proceedings",
          "Conflict of interest management",
          "Legal technology (practice management software)",
          "Pro bono and access to justice",
          "Career paths: litigation, corporate, public, academic"
        ],
        keyConcepts: [
          "Professional ethics: confidentiality, competence, loyalty, and candor",
          "The bar exam tests comprehensive legal knowledge and practical skills",
          "Law firm management requires both legal and business skills",
          "Access to justice: everyone deserves legal representation",
          "Legal technology is transforming how lawyers work"
        ],
        highYieldFacts: [
          "Bar exam in BiH: written and oral components covering all areas of law",
          "Professional ethics violations can result in disbarment",
          "Legal billing: hourly, fixed fee, contingency, or retainer",
          "Pro bono: voluntary free legal work — ethical obligation for lawyers",
          "Legal technology: AI tools, e-discovery, contract automation"
        ],
        mnemonics: [
          { term: "Professional Ethics", mnemonic: "Confidentiality, Competence, Loyalty, Candor — 'CCLC'" },
          { term: "Career Paths", mnemonic: "Litigation, Corporate, Public, Academic — 'LCPA'" },
          { term: "Fee Structures", mnemonic: "Hourly, Fixed, Contingency, Retainer — 'HFCR'" }
        ],
        practicalSkills: [
          "Prepare for the bar exam using past exam questions",
          "Write a business plan for a law firm",
          "Analyze ethics scenarios using professional rules",
          "Use legal practice management software",
          "Develop client development strategies"
        ],
        learningOutcomes: [
          "Explain bar admission requirements and process",
          "Apply professional ethics rules to practice scenarios",
          "Describe law firm management principles",
          "Develop a career plan in law",
          "Demonstrate readiness for bar examination"
        ],
        clinicalCorrelation: "Legal practice and ethics is the 'board certification' — the final preparation before independent professional practice.",
        studyTips: [
          "Start bar exam preparation early — review all subjects systematically",
          "Study professional ethics codes for your jurisdiction",
          "Visit law firms and observe how they operate",
          "Create a personal career development plan",
          "Practice bar exam questions under timed conditions"
        ],
        keyTextbooks: [
          "Professional Responsibility (Luban)",
          "Law Firm Practice Management (Baron)",
          "How to Pass the Bar Exam (Beck)",
          "Ethics in Practice (Parker & Evans)"
        ],
        prerequisites: [],
        relatedSubjects: ["legal-clinics", "thesis-research"],
        onlineResources: [
          { name: "Bar Exam Practice (Adaptibar)", description: "Bar exam practice questions" },
          { name: "ABA Center for Professional Responsibility", description: "American Bar Association ethics standards" },
          { name: "Law Practice Today", description: "Law practice management resources" },
          { name: "Legal.io", description: "Legal career resources and job listings" }
        ]
      }
    ]
  }
};
