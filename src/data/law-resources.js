// ═══════════════════════════════════════════════════════════════════════════════
// Faculty of Law — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const LAW_SUBJECT_RESOURCES = {
  // ─── YEAR 1 ──────────────────────────────────────────────────────────────
  "intro-legal-theory": {
    freeCourses: [
      { name: "Justice (Michael Sandel)", platform: "Harvard/edX", level: "Beginner", url: "https://www.edx.org/course/justice", description: "Famous course on justice, law, and morality. Free." },
      { name: "Moral Foundations of Politics", platform: "Coursera (Yale)", level: "Intermediate", url: "https://www.coursera.org/learn/moral-politics", description: "Shelly Kagan on moral philosophy and law." },
      { name: "Introduction to Legal Philosophy", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/legal-philosophy", description: "Overview of major legal theories." }
    ],
    youtube: [
      { name: "Crash Course Philosophy", url: "https://www.youtube.com/@CrashCourse", description: "Engaging philosophy videos including law and ethics." },
      { name: "Legal Theory Blog", url: "https://www.youtube.com/@LegalTheoryBlog", description: "Lectures on legal philosophy and jurisprudence." },
      { name: "Oxford Public Philosophy", url: "https://www.youtube.com/@OxfordPublicPhilosophy", description: "Public lectures on legal philosophy from Oxford." }
    ],
    websites: [
      { name: "Stanford Encyclopedia of Philosophy — Phil of Law", url: "https://plato.stanford.edu/entries/legal-positivism/", description: "Comprehensive articles on all legal theories." },
      { name: "Jurisprudence Encyclopedia", url: "https://www.jurisprudence.org", description: "Legal philosophy resources and articles." }
    ],
    books: [
      { title: "The Concept of Law", author: "H.L.A. Hart", year: "2nd Ed", description: "The most influential work in legal philosophy.", sciHub: `${SCIHUB}/hart+concept+law`, free: "" },
      { title: "Pure Theory of Law", author: "Hans Kelsen", year: "Reprint", description: "Foundation of legal positivism and the hierarchy of norms.", sciHub: `${SCIHUB}/kelsen+pure+theory+law`, free: "" },
      { title: "Introduction to Legal Theory", author: "David Lyons", year: "6th Ed", description: "Clear introduction to major legal theories.", sciHub: `${SCIHUB}/lyons+introduction+legal+theory`, free: "" },
      { title: "Jurisprudence", author: "G.L. Williams", year: "5th Ed", description: "Comprehensive jurisprudence textbook.", sciHub: `${SCIHUB}/williams+jurisprudence`, free: "" }
    ],
    apps: [
      { name: "JSTOR", platform: "iOS/Android", price: "Free (limited)", description: "Access to academic articles on legal philosophy." }
    ]
  },
  "constitutional-law-1": {
    freeCourses: [
      { name: "Constitutional Law", platform: "Khan Academy", level: "Beginner", url: "https://www.khanacademy.org/test-prep/lsat/lsat-lessons/x2e80b013513bffa2:lsat-lessons/lsat-lessons/x2e80b013513bffa2:constitutional-law", description: "Basic constitutional law concepts." },
      { name: "Comparative Constitutional Law", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/comparative-constitutional-law", description: "Comparative constitutional systems." }
    ],
    youtube: [
      { name: "Constitutional Encounters", url: "https://www.youtube.com/@ConstitutionalEncounters", description: "BiH constitutional law discussions." },
      { name: "ECHR Video lectures", url: "https://www.youtube.com/@ECHRmedia", description: "European human rights law lectures." },
      { name: "Khan Academy LSAT", url: "https://www.youtube.com/@khanacademylsatprep", description: "Constitutional law video lessons." }
    ],
    websites: [
      { name: "Constitution of BiH", url: "https://www.ustavnisud.ba", description: "Full text of the Constitution of Bosnia and Herzegovina." },
      { name: "Venice Commission", url: "https://www.venice.coe.int", description: "Council of Europe constitutional standards." },
      { name: "Constitutionnet (IDEA)", url: "https://www.constitutionnet.org", description: "Comparative constitutional law database." }
    ],
    books: [
      { title: "Spirit of the Laws", author: "Montesquieu", year: "Reprint", description: "Foundational text on separation of powers.", sciHub: `${SCIHUB}/montesquieu+spirit+laws`, free: "https://www.constitution.org/m/spirit.htm" },
      { title: "Constitutional Law", author: "Ernest Corwin", year: "16th Ed", description: "Standard US constitutional law textbook.", sciHub: `${SCIHUB}/corwin+constitutional+law`, free: "" },
      { title: "Law of the Constitution", author: "A.V. Dicey", year: "10th Ed", description: "Classic work on the rule of law.", sciHub: `${SCIHUB}/dicey+law+constitution`, free: "" }
    ],
    apps: []
  },
  "roman-law": {
    freeCourses: [
      { name: "Roman Law", platform: "Yale Open Courses", level: "Intermediate", url: "https://oyc.yale.edu", description: "Open courses on Roman law and history." },
      { name: "Roman Law (Lectures)", platform: "YouTube/Oxford", level: "Intermediate", url: "https://www.youtube.com/results?search_query=roman+law+lecture+university", description: "University lectures on Roman law." }
    ],
    youtube: [
      { name: "Oxford Roman Law", url: "https://www.youtube.com/results?search_query=roman+law+oxford", description: "Lectures on Roman law from Oxford." },
      { name: "History with Cy", url: "https://www.youtube.com/@HistorywithCy", description: "Roman history and law explained." }
    ],
    websites: [
      { name: "The Roman Law Library", url: "http://www.hs-augsburg.de/~harsch/Chronologia/RomanEmperors/lavInstit.html", description: "Digitized Roman law texts." },
      { name: "Bill Thayer's Web", url: "https://penelope.uchicago.edu/Thayer/E/Roman/home.html", description: "Roman law resources from UChicago." }
    ],
    books: [
      { title: "Roman Law", author: "Alan Watson", year: "Reprint", description: "Clear introduction to Roman law.", sciHub: `${SCIHUB}/watson+roman+law`, free: "" },
      { title: "Justinian's Institutes", author: "Peter Birks", year: "Trans.", description: "Translation with commentary of Justinian's textbook.", sciHub: `${SCIHUB}/birks+justinians+institutes`, free: "" },
      { title: "Roman Law and Common Law", author: "F.H. Lawson", year: "2nd Ed", description: "Comparative study of Roman and common law.", sciHub: `${SCIHUB}/lawson+roman+common+law`, free: "" }
    ],
    apps: []
  },
  "civil-law-1": {
    freeCourses: [
      { name: "Introduction to Civil Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/introduction-civil-law", description: "Overview of civil law systems." },
      { name: "Common Law vs Civil Law", platform: "Yale/YouTube", level: "Beginner", url: "https://www.youtube.com/results?search_query=civil+law+vs+common+law", description: "Comparative law lectures." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Civil law lectures and tutorials." },
      { name: "Law Explained", url: "https://www.youtube.com/@LawExplained", description: "Civil law concepts explained clearly." }
    ],
    websites: [
      { name: "IUS-INFO", url: "https://www.iusinfo.info", description: "Bosnian legal information portal." },
      { name: "German Civil Code (BGB)", url: "https://www.gesetze-im-internet.de/bgb/", description: "Full BGB text with commentary." }
    ],
    books: [
      { title: "Bürgerliches Recht: Allgemeiner Teil", author: "Dieter Medicus", year: "37th Ed", description: "Standard German civil law textbook.", sciHub: `${SCIHUB}/medicus+buergerliches+recht`, free: "" },
      { title: "Introduction to the Law of Contract", author: "Andrew Burrows", year: "3rd Ed", description: "Clear introduction to contract law.", sciHub: `${SCIHUB}/burrows+introduction+law+contract`, free: "" },
      { title: "Law of Contract", author: "Treitel", year: "14th Ed", description: "Comprehensive contract law treatise.", sciHub: `${SCIHUB}/treitel+law+contract`, free: "" }
    ],
    apps: [
      { name: "Gesetze im Internet", platform: "Web", price: "Free", description: "German federal law database (BGB, HGB, etc.)." }
    ]
  },
  "legal-methodology": {
    freeCourses: [
      { name: "Legal Research and Writing", platform: "edX", level: "Beginner", url: "https://www.edx.org/learn/legal", description: "Introduction to legal research methods." },
      { name: "Introduction to American Law", platform: "Coursera (UPenn)", level: "Beginner", url: "https://www.coursera.org/learn/american-law", description: "Covers legal method and IRAC." }
    ],
    youtube: [
      { name: "Law School toolbox", url: "https://www.youtube.com/@LawSchoolToolbox", description: "Legal writing tips and IRAC method." },
      { name: "Leviathan Law", url: "https://www.youtube.com/@LeviathanLaw", description: "Legal essay writing tutorials." }
    ],
    websites: [
      { name: "Purdue OWL — Legal Writing", url: "https://owl.purdue.edu/owl/general_writing/academic_writing/legal_writing.html", description: "Legal writing style and format guide." },
      { name: "Bluebook Online", url: "https://www.legalbluebook.com", description: "US legal citation guide." }
    ],
    books: [
      { title: "Legal Writing in Plain English", author: "Bryan Garner", year: "2nd Ed", description: "Clear legal writing techniques.", sciHub: `${SCIHUB}/garner+legal+writing+plain+english`, free: "" },
      { title: "Elements of Legal Style", author: "Bryan Garner", year: "1st Ed", description: "Style guide for legal writing.", sciHub: `${SCIHUB}/garner+elements+legal+style`, free: "" }
    ],
    apps: []
  },
  "history-of-law": {
    freeCourses: [
      { name: "History of Law", platform: "YouTube/Oxford", level: "Intermediate", url: "https://www.youtube.com/results?search_query=history+of+law+lecture", description: "University lectures on legal history." },
      { name: "A History of Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/legal-history", description: "Overview of legal history from antiquity to modern times." }
    ],
    youtube: [
      { name: "Crash Course World History", url: "https://www.youtube.com/@CrashCourse", description: "Engaging history videos including legal developments." },
      { name: "Toldinstone", url: "https://www.youtube.com/@toldinstone", description: "Ancient Roman history and law." }
    ],
    websites: [
      { name: "Avalon Project (Yale)", url: "https://avalon.law.yale.edu", description: "Historical legal documents digitized." },
      { name: "Max Planck Institute", url: "https://www.mpg.de/6558890/rechtsgeschichte", description: "Legal history research." }
    ],
    books: [
      { title: "History of Western Law", author: "Frederick Schlatter", year: "Reprint", description: "Comprehensive history of Western legal traditions.", sciHub: `${SCIHUB}/schlatter+history+western+law`, free: "" },
      { title: "Law: A Very Short Introduction", author: "Raphael Pomfret", year: "1st Ed", description: "Concise introduction to law and its history.", sciHub: `${SCIHUB}/pomfret+law+very+short`, free: "" }
    ],
    apps: []
  },
  "political-science": {
    freeCourses: [
      { name: "Introduction to Political Science", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/introduction-political-science", description: "Overview of political science concepts." },
      { name: "Comparative Politics", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/political-science", description: "Comparative political systems." }
    ],
    youtube: [
      { name: "Crash Course Government", url: "https://www.youtube.com/@CrashCourse", description: "Engaging government and politics videos." },
      { name: "PolyMatter", url: "https://www.youtube.com/@PolyMatter", description: "Political systems and geopolitics explained." }
    ],
    websites: [
      { name: "Freedom House", url: "https://freedomhouse.org", description: "Annual report on political freedom globally." },
      { name: "OSCE BiH", url: "https://www.osce.org/bih", description: "Political and electoral observation in BiH." }
    ],
    books: [
      { title: "Comparative Politics", author: "Charles Hauss", year: "12th Ed", description: "Standard comparative politics textbook.", sciHub: `${SCIHUB}/hauss+comparative+politics`, free: "" },
      { title: "Politics", author: "Andrew Heywood", year: "5th Ed", description: "Introduction to political concepts.", sciHub: `${SCIHUB}/heywood+politics`, free: "" }
    ],
    apps: []
  },
  "legal-english-1": {
    freeCourses: [
      { name: "Legal English Vocabulary", platform: "Cambridge", level: "Beginner", url: "https://www.cambridgeenglish.org/learn-english/learn-online/legal-english", description: "Free legal English exercises." },
      { name: "English for Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/english-for-law", description: "Legal English basics." }
    ],
    youtube: [
      { name: "Learn Legal English", url: "https://www.youtube.com/@LearnLegalEnglish", description: "Legal English vocabulary and phrases." },
      { name: "BBC Learning English", url: "https://www.youtube.com/@bbclearningenglish", description: "General English improvement." }
    ],
    websites: [
      { name: "Cambridge Legal English", url: "https://www.cambridge.org/legal-english", description: "Legal English resources and exercises." },
      { name: "Law Teacher Net", url: "https://www.lawteacher.net", description: "Free legal English exercises." }
    ],
    books: [
      { title: "International Legal English", author: "Cambridge", year: "4th Ed", description: "Standard legal English textbook.", sciHub: `${SCIHUB}/cambridge+international+legal+english`, free: "" },
      { title: "Legal English: An Introduction", author: "Alison Riley", year: "1st Ed", description: "Clear introduction to legal English.", sciHub: `${SCIHUB}/riley+legal+english+introduction`, free: "" }
    ],
    apps: [
      { name: "Duolingo", platform: "iOS/Android", price: "Free", description: "General English improvement for legal studies." }
    ]
  },
  // ─── YEAR 2 ──────────────────────────────────────────────────────────────
  "constitutional-law-2": {
    freeCourses: [
      { name: "Human Rights Law", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/human-rights-law", description: "International human rights law course." },
      { name: "ECHR Case Law", platform: "Council of Europe", level: "Intermediate", url: "https://www.echr.coe.int/Pages/home.aspx?p=caselaw", description: "ECHR case law database with educational materials." }
    ],
    youtube: [
      { name: "ECHRmedia", url: "https://www.youtube.com/@ECHRmedia", description: "European human rights law lectures." },
      { name: "Human Rights Law Lectures", url: "https://www.youtube.com/results?search_query=fundamental+rights+constitutional+law", description: "University lectures on fundamental rights." }
    ],
    websites: [
      { name: "HUDOC", url: "https://hudoc.echr.coe.int", description: "ECHR case law database." },
      { name: "Venice Commission — Rule of Law", url: "https://www.venice.coe.int/webforms/documents/default.aspx?pdffile=CDL-INF(2016)004-e", description: "Rule of law standards." },
      { name: "EU Charter of Fundamental Rights", url: "https://www.europarl.europa.eu/charter", description: "EU fundamental rights reference." }
    ],
    books: [
      { title: "Grundrechte", author: "Klaus Schwab", year: "7th Ed", description: "Standard German constitutional law textbook.", sciHub: `${SCIHUB}/schwab+grundrechte`, free: "" },
      { title: "European Convention on Human Rights: Commentary", author: "Harris et al.", year: "4th Ed", description: "Article-by-article commentary on the ECHR.", sciHub: `${SCIHUB}/harris+echr+commentary`, free: "" },
      { title: "Human Rights Law", author: "Clare Ovey & Robin White", year: "3rd Ed", description: "Clear introduction to human rights law.", sciHub: `${SCIHUB}/ovey+white+human+rights`, free: "" }
    ],
    apps: []
  },
  "civil-law-2": {
    freeCourses: [
      { name: "Contract Law Basics", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/contract-law", description: "Introduction to contract law principles." },
      { name: "Obligation Law", platform: "YouTube/University", level: "Intermediate", url: "https://www.youtube.com/results?search_query=law+of+obligations+lecture", description: "University lectures on law of obligations." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Contract law and obligations lectures." },
      { name: "Law Explained", url: "https://www.youtube.com/@LawExplained", description: "Contract law concepts explained." }
    ],
    websites: [
      { name: "IUS-INFO", url: "https://www.iusinfo.info", description: "Bosnian ZOO (Zakon o obligacionim odnosima) commentary." },
      { name: "Cornell Law — Contracts", url: "https://www.law.cornell.edu/wex/contract", description: "US contract law overview for comparison." }
    ],
    books: [
      { title: "Bürgerliches Recht: Allgemeiner Teil", author: "Dieter Medicus", year: "37th Ed", description: "Standard German civil law textbook.", sciHub: `${SCIHUB}/medicus+buergerliches+recht`, free: "" },
      { title: "Law of Contract", author: "Treitel", year: "14th Ed", description: "Comprehensive contract law treatise.", sciHub: `${SCIHUB}/treitel+law+contract`, free: "" },
      { title: "Zakon o obligacionim odnosima", author: "BiH Federal Parliament", year: "Current", description: "BiH law of obligations — primary source.", sciHub: "", free: "https://www.iusinfo.info" }
    ],
    apps: []
  },
  "criminal-law-1": {
    freeCourses: [
      { name: "Introduction to Criminal Law", platform: "Coursera (UPenn)", level: "Beginner", url: "https://www.coursera.org/learn/criminal-law", description: "Overview of criminal law principles." },
      { name: "Criminal Law Lectures", platform: "YouTube/Oxford", level: "Intermediate", url: "https://www.youtube.com/results?search_query=criminal+law+general+part+lecture", description: "University lectures on criminal law." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Criminal law lectures and tutorials." },
      { name: "Case Briefs", url: "https://www.youtube.com/@CaseBriefs", description: "Criminal law case analysis." }
    ],
    websites: [
      { name: "Juraexamen.info", url: "https://www.juraexamen.info", description: "German criminal law case problems." },
      { name: "LTO (Legal Tribune Online)", url: "https://www.lto.de", description: "German legal news including criminal law." }
    ],
    books: [
      { title: "Strafrecht: Allgemeiner Teil", author: "Claus Roxin", year: "48th Ed", description: "The most important German criminal law textbook.", sciHub: `${SCIHUB}/roxin+strafrecht+allgemeiner+teil`, free: "" },
      { title: "Strafrecht AT", author: "Wessels/Beulke", year: "53rd Ed", description: "Clear introduction to German criminal law.", sciHub: `${SCIHUB}/wessels+strafrecht+at`, free: "" },
      { title: "Criminal Law", author: "Peter Hungerford-Welch", year: "2nd Ed", description: "Introduction to criminal law (English law perspective).", sciHub: `${SCIHUB}/hungerford-welch+criminal+law`, free: "" }
    ],
    apps: []
  },
  "administrative-law": {
    freeCourses: [
      { name: "Administrative Law", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/administrative-law", description: "Overview of administrative law principles." },
      { name: "EU Administrative Law", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/administrative-law", description: "European administrative law course." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Administrative law lectures." },
      { name: "Law Explained", url: "https://www.youtube.com/@LawExplained", description: "Administrative law concepts explained." }
    ],
    websites: [
      { name: "EU Administrative Law", url: "https://op.europa.eu/en/web/who-we-are/policies/policies-we-develop/administrative-law", description: "European administrative law resources." },
      { name: "Verwaltungsportal", url: "https://www.verwaltung.bund.de", description: "German administrative law portal." }
    ],
    books: [
      { title: "Allgemeines Verwaltungsrecht", author: "Ule/Laubhold", year: "16th Ed", description: "Standard German administrative law textbook.", sciHub: `${SCIHUB}/ule+allgemeines+verwaltungsrecht`, free: "" },
      { title: "Verwaltungsrecht", author: "Ernst et al.", year: "7th Ed", description: "Comprehensive administrative law treatise.", sciHub: `${SCIHUB}/ernst+verwaltungsrecht`, free: "" }
    ],
    apps: []
  },
  "family-law": {
    freeCourses: [
      { name: "Family Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/family-law", description: "Overview of family law principles." },
      { name: "Child Rights", platform: "UNICEF", level: "Beginner", url: "https://www.unicef.org/child-rights-convention", description: "International standards on children's rights." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Family law lectures." },
      { name: "UNICEF", url: "https://www.youtube.com/@UNICEF", description: "Child rights and family law videos." }
    ],
    websites: [
      { name: "Council of Europe — Family Law", url: "https://www.coe.int/en/web/family-law", description: "European family law standards." },
      { name: "UNICEF — Child Rights", url: "https://www.unicef.org/child-rights-convention", description: "Convention on the Rights of the Child." }
    ],
    books: [
      { title: "Familienrecht", author: "Dieter Schwab", year: "8th Ed", description: "Standard German family law textbook.", sciHub: `${SCIHUB}/schwab+familienrecht`, free: "" },
      { title: "Family Law", author: "Stephen Cretney", year: "7th Ed", description: "Comprehensive family law treatise.", sciHub: `${SCIHUB}/cretney+family+law`, free: "" }
    ],
    apps: []
  },
  "international-public-law": {
    freeCourses: [
      { name: "Introduction to Public International Law", platform: "Coursera (Leiden)", level: "Beginner", url: "https://www.coursera.org/learn/international-law", description: "Comprehensive international law course." },
      { name: "International Law", platform: "edX (Louvain)", level: "Intermediate", url: "https://www.edx.org/learn/international-law", description: "International law course from Belgian university." }
    ],
    youtube: [
      { name: "EJIL Talk!", url: "https://www.youtube.com/@EJILTalk", description: "European Journal of International Law videos." },
      { name: "ICJ Media", url: "https://www.youtube.com/@ICJmedia", description: "International Court of Justice lectures and cases." }
    ],
    websites: [
      { name: "ICJ Website", url: "https://www.icj-cij.org", description: "International Court of Justice — cases and decisions." },
      { name: "UN Treaty Collection", url: "https://treaties.un.org", description: "Database of all UN treaties." },
      { name: "EJIL", url: "https://www.ejil.org", description: "European Journal of International Law — leading journal." }
    ],
    books: [
      { title: "International Law", author: "Malcolm Shaw", year: "9th Ed", description: "Standard international law textbook.", sciHub: `${SCIHUB}/shaw+international+law`, free: "" },
      { title: "Brownlie's Principles of Public International Law", author: "James Crawford", year: "9th Ed", description: "Comprehensive international law treatise.", sciHub: `${SCIHUB}/crawford+brownlie+public+international+law`, free: "" },
      { title: "The Law of Treaties", author: "M. Villiger", year: "3rd Ed", description: "Commentary on the Vienna Convention.", sciHub: `${SCIHUB}/villiger+law+treaties`, free: "" }
    ],
    apps: []
  },
  "legal-english-2": {
    freeCourses: [
      { name: "Contract Drafting in English", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/legal-english-contracts", description: "Contract drafting in legal English." },
      { name: "International Arbitration", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/international-arbitration", description: "Introduction to international arbitration." }
    ],
    youtube: [
      { name: "Learn Legal English", url: "https://www.youtube.com/@LearnLegalEnglish", description: "Advanced legal English videos." },
      { name: "ICC", url: "https://www.youtube.com/@ICC", description: "International Chamber of Commerce — arbitration videos." }
    ],
    websites: [
      { name: "ICC Arbitration", url: "https://iccwbo.org/dispute-resolution/arbitration/", description: "International arbitration resources." },
      { name: "Kluwer Arbitration Blog", url: "https://kluwerarbitration.com/blog/", description: "International arbitration news and commentary." }
    ],
    books: [
      { title: "International Legal English", author: "Cambridge", year: "4th Ed", description: "Standard legal English textbook.", sciHub: `${SCIHUB}/cambridge+international+legal+english`, free: "" },
      { title: "Drafting Commercial Contracts", author: "Dale", year: "2nd Ed", description: "How to draft contracts in English.", sciHub: `${SCIHUB}/dale+drafting+commercial+contracts`, free: "" }
    ],
    apps: []
  },
  // ─── YEAR 3 ──────────────────────────────────────────────────────────────
  "criminal-law-2": {
    freeCourses: [
      { name: "Criminal Law: General Part", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/criminal-law-general", description: "Deeper dive into criminal law principles." },
      { name: "Cybercrime Law", platform: "UNODC", level: "Intermediate", url: "https://www.unodc.org/unodc/en/cybercrime/capacity-building/cyber-legal-cybercrime.html", description: "International cybercrime law resources." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Criminal law lectures on specific offenses." },
      { name: "Europol", url: "https://www.youtube.com/@Europol", description: "European organized crime intelligence." }
    ],
    websites: [
      { name: "UNODC — Cybercrime", url: "https://www.unodc.org/unodc/en/cybercrime/", description: "International cybercrime resources." },
      { name: "Europol", url: "https://www.europol.europa.eu", description: "European organized crime intelligence." }
    ],
    books: [
      { title: "Strafrecht: Besonderer Teil", author: "Claus Roxin", year: "48th Ed", description: "German criminal law special part.", sciHub: `${SCIHUB}/roxin+strafrecht+besonderer+teil`, free: "" },
      { title: "Criminal Law: Cases and Materials", author: "Smith & Hogan", year: "14th Ed", description: "English criminal law cases.", sciHub: `${SCIHUB}/smith+hogan+criminal+law+cases`, free: "" },
      { title: "White Collar Crime", author: "Bohlander", year: "2nd Ed", description: "White collar crime law.", sciHub: `${SCIHUB}/bohlander+white+collar+crime`, free: "" }
    ],
    apps: []
  },
  "civil-law-3": {
    freeCourses: [
      { name: "Property Law", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/property-law", description: "Overview of property law principles." },
      { name: "Intellectual Property Law", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/intellectual-property", description: "Introduction to intellectual property law." }
    ],
    youtube: [
      { name: "WIPO", url: "https://www.youtube.com/@WIPO", description: "World Intellectual Property Organization videos." },
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Property law lectures." }
    ],
    websites: [
      { name: "WIPO", url: "https://www.wipo.int", description: "International intellectual property standards." },
      { name: "EUIPO", url: "https://www.euipo.europa.eu", description: "European trademark and design registration." },
      { name: "UK Land Registry", url: "https://www.gov.uk/government/organisations/land-registry", description: "Model land registration system." }
    ],
    books: [
      { title: "Sachenrecht", author: "Baur/Stürner", year: "15th Ed", description: "Standard German property law textbook.", sciHub: `${SCIHUB}/baur+sturner+sachenrecht`, free: "" },
      { title: "Property Law", author: "Kevin Gray", year: "5th Ed", description: "Clear introduction to property law.", sciHub: `${SCIHUB}/gray+property+law`, free: "" },
      { title: "Intellectual Property Law", author: "Bainbridge", year: "10th Ed", description: "Introduction to IP law.", sciHub: `${SCIHUB}/bainbridge+intellectual+property+law`, free: "" }
    ],
    apps: []
  },
  "civil-procedural-law": {
    freeCourses: [
      { name: "Civil Procedure", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/civil-procedure", description: "Overview of civil procedure principles." },
      { name: "EU Civil Procedure", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/civil-procedure", description: "European civil procedure course." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Civil procedure lectures." },
      { name: "Moot Court", url: "https://www.youtube.com/results?search_query=moot+court+civil+procedure", description: "Moot court demonstrations." }
    ],
    websites: [
      { name: "German ZPO", url: "https://www.gesetze-im-internet.de/zpo/", description: "German Civil Procedure Code." },
      { name: "European Judicial Training Network", url: "https://www.ejtn.eu", description: "EU judicial training materials." }
    ],
    books: [
      { title: "Zivilprozessordnung mit Nebengesetzen", author: "Baumbach/Lauterbach", year: "81st Ed", description: "Standard ZPO commentary.", sciHub: `${SCIHUB}/baumbach+lauterbach+zpo`, free: "" },
      { title: "Civil Procedure", author: "Stephen Clegg", year: "12th Ed", description: "English civil procedure textbook.", sciHub: `${SCIHUB}/clegg+civil+procedure`, free: "" }
    ],
    apps: []
  },
  "criminal-procedural-law": {
    freeCourses: [
      { name: "Criminal Procedure", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/criminal-procedure", description: "Overview of criminal procedure principles." },
      { name: "Fair Trial Rights", platform: "Council of Europe", level: "Intermediate", url: "https://www.coe.int/en/web/fair-trial", description: "ECHR fair trial standards." }
    ],
    youtube: [
      { name: "ECHRmedia", url: "https://www.youtube.com/@ECHRmedia", description: "European criminal procedure lectures." },
      { name: "UNODC", url: "https://www.youtube.com/@UNODC", description: "International criminal justice standards." }
    ],
    websites: [
      { name: "ECHR — Fair Trial", url: "https://www.echr.coe.int/Documents/Convention_In English.pd", description: "Article 6 ECHR — right to a fair trial." },
      { name: "UNODC — Criminal Justice", url: "https://www.unodc.org/unodc/en/justice-institutions-and-crime-prevention/criminal-justice.html", description: "International criminal procedure standards." }
    ],
    books: [
      { title: "Strafprozessordnung mit Nebengesetzen", author: "Meyer-Goßner/Schmitt", year: "66th Ed", description: "Standard StPO commentary.", sciHub: `${SCIHUB}/meyer-gossner+schmitt+stpo`, free: "" },
      { title: "Criminal Procedure", author: "Jim Mantle", year: "13th Ed", description: "English criminal procedure textbook.", sciHub: `${SCIHUB}/mantle+criminal+procedure`, free: "" }
    ],
    apps: []
  },
  "commercial-law": {
    freeCourses: [
      { name: "Business Law", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/business-law", description: "Overview of business law principles." },
      { name: "Corporate Governance", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/corporate-governance", description: "Corporate governance course." }
    ],
    youtube: [
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Commercial law lectures." },
      { name: "European Commission", url: "https://www.youtube.com/@EuropeanCommission", description: "EU competition law decisions and policy." }
    ],
    websites: [
      { name: "EU Competition Law", url: "https://competition-policy.ec.europa.eu", description: "European Commission competition decisions." },
      { name: "SEC (US)", url: "https://www.sec.gov", description: "Securities and Exchange Commission — public company regulation." }
    ],
    books: [
      { title: "Handelsrecht", author: "Kremer", year: "10th Ed", description: "Standard German commercial law textbook.", sciHub: `${SCIHUB}/kremer+handelsrecht`, free: "" },
      { title: "Company Law", author: "Hannigan", year: "12th Ed", description: "Comprehensive company law textbook.", sciHub: `${SCIHUB}/hannigan+company+law`, free: "" },
      { title: "Competition Law", author: "Whish & Bailey", year: "8th Ed", description: "Standard competition law textbook.", sciHub: `${SCIHUB}/whish+bailey+competition+law`, free: "" }
    ],
    apps: []
  },
  "labor-law": {
    freeCourses: [
      { name: "Labour Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/labour-law", description: "Introduction to labour law principles." },
      { name: "ILO Courses", platform: "ILO", level: "Intermediate", url: "https://www.ilo.org/global/training", description: "International Labour Organization training materials." }
    ],
    youtube: [
      { name: "ILO", url: "https://www.youtube.com/@ILO", description: "International Labour Organization videos." },
      { name: "Studysphere", url: "https://www.youtube.com/@studysphere", description: "Labour law lectures." }
    ],
    websites: [
      { name: "ILO", url: "https://www.ilo.org", description: "International labour standards." },
      { name: "EU Labour Law", url: "https://www.ec.europa.eu/social/main.jsp?catId=159", description: "European labour law directives." }
    ],
    books: [
      { title: "Arbeitsrecht", author: "Däubler/Klebe", year: "17th Ed", description: "Standard German labour law textbook.", sciHub: `${SCIHUB}/daubler+klebe+arbeitsrecht`, free: "" },
      { title: "Labour Law", author: "Deakin & Morris", year: "7th Ed", description: "Comprehensive labour law textbook.", sciHub: `${SCIHUB}/deakin+morris+labour+law`, free: "" }
    ],
    apps: []
  },
  "eu-law": {
    freeCourses: [
      { name: "Introduction to EU Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/eu-law", description: "Overview of EU law and institutions." },
      { name: "EU Law (Advanced)", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/european-union-law", description: "Advanced EU law course." }
    ],
    youtube: [
      { name: "EJIL Talk!", url: "https://www.youtube.com/@EJILTalk", description: "EU and international law videos." },
      { name: "European Commission", url: "https://www.youtube.com/@EuropeanCommission", description: "EU policy and law videos." }
    ],
    websites: [
      { name: "EUR-Lex", url: "https://eur-lex.europa.eu", description: "Official EU law database." },
      { name: "Court of Justice of the EU", url: "https://curia.europa.eu", description: "ECJ case law database." },
      { name: "EU Accession Process", url: "https://neighbourhood-enlargement.ec.europa.eu/enlargement-countries/bosnia-and-herzegovina_en", description: "BiH EU accession information." }
    ],
    books: [
      { title: "EU Law", author: "Arnull et al.", year: "8th Ed", description: "Standard EU law textbook.", sciHub: `${SCIHUB}/arnull+eu+law`, free: "" },
      { title: "Law of the European Union", author: "Craig & De Búrca", year: "8th Ed", description: "Comprehensive EU law treatise.", sciHub: `${SCIHUB}/craig+de+burca+law+european+union`, free: "" }
    ],
    apps: []
  },
  // ─── YEAR 4 ──────────────────────────────────────────────────────────────
  "international-human-rights": {
    freeCourses: [
      { name: "International Human Rights Law", platform: "Coursera (Louvain)", level: "Intermediate", url: "https://www.coursera.org/learn/human-rights", description: "Comprehensive human rights law course." },
      { name: "Human Rights", platform: "edX", level: "Beginner", url: "https://www.edx.org/learn/human-rights", description: "Introduction to human rights." }
    ],
    youtube: [
      { name: "ECHRmedia", url: "https://www.youtube.com/@ECHRmedia", description: "European human rights law lectures." },
      { name: "Amnesty International", url: "https://www.youtube.com/@amnestyinternational", description: "Human rights advocacy and education." },
      { name: "Human Rights Watch", url: "https://www.youtube.com/@hrw", description: "Human rights monitoring and reporting." }
    ],
    websites: [
      { name: "HUDOC", url: "https://hudoc.echr.coe.int", description: "ECHR case law database." },
      { name: "UN OHCHR", url: "https://www.ohchr.org", description: "UN human rights bodies and mechanisms." },
      { name: "Amnesty International", url: "https://www.amnesty.org", description: "Human rights reports and campaigns." }
    ],
    books: [
      { title: "International Human Rights Law", author: "Buergenthal et al.", year: "6th Ed", description: "Standard human rights law textbook.", sciHub: `${SCIHUB}/buergenthal+international+human+rights`, free: "" },
      { title: "European Convention on Human Rights: Commentary", author: "Harris et al.", year: "4th Ed", description: "Article-by-article ECHR commentary.", sciHub: `${SCIHUB}/harris+echr+commentary`, free: "" }
    ],
    apps: []
  },
  "environmental-law": {
    freeCourses: [
      { name: "Environmental Law", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/environmental-law", description: "Introduction to environmental law principles." },
      { name: "Climate Change Law", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/climate-change", description: "Climate change law course." }
    ],
    youtube: [
      { name: "UN Environment Programme", url: "https://www.youtube.com/@UNEP", description: "UN environmental law and policy videos." },
      { name: "CIEL", url: "https://www.youtube.com/@cielorg", description: "Center for International Environmental Law." }
    ],
    websites: [
      { name: "UN Environment Programme", url: "https://www.unep.org", description: "International environmental law and agreements." },
      { name: "EU Environmental Law", url: "https://environment.ec.europa.eu", description: "European environmental law and policy." },
      { name: "CIEL", url: "https://www.ciel.org", description: "International environmental law resources." }
    ],
    books: [
      { title: "Environmental Law", author: "Michael Mayo", year: "9th Ed", description: "Standard environmental law textbook.", sciHub: `${SCIHUB}/mayo+environmental+law`, free: "" },
      { title: "EU Environmental Law", author: "Lazarus", year: "7th Ed", description: "European environmental law textbook.", sciHub: `${SCIHUB}/lazarus+eu+environmental+law`, free: "" },
      { title: "Climate Change Law", author: "Fisher et al.", year: "2nd Ed", description: "Introduction to climate change law.", sciHub: `${SCIHUB}/fisher+climate+change+law`, free: "" }
    ],
    apps: []
  },
  "legal-clinics": {
    freeCourses: [
      { name: "Legal Practice Skills", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/legal-practice", description: "Legal practice skills course." },
      { name: "Mediation and Conflict Resolution", platform: "edX", level: "Beginner", url: "https://www.edx.org/learn/mediation", description: "Introduction to mediation and ADR." }
    ],
    youtube: [
      { name: "ABA", url: "https://www.youtube.com/@AmericanBarAssociation", description: "American Bar Association — legal practice resources." },
      { name: "OSCE BiH", url: "https://www.youtube.com/@OSCEinBosniaandHerzegovina", description: "OSCE legal aid and practice in BiH." }
    ],
    websites: [
      { name: "OSCE Legal Aid", url: "https://www.osce.org/bih", description: "Legal aid standards in BiH." },
      { name: "IBA Ethics Guide", url: "https://www.ibanet.org", description: "International bar association ethics standards." },
      { name: "ADR Institute", url: "https://www.adr.org", description: "Alternative dispute resolution resources." }
    ],
    books: [
      { title: "Clinical Legal Education", author: "Burns", year: "3rd Ed", description: "Guide to clinical legal education.", sciHub: `${SCIHUB}/burns+clinical+legal+education`, free: "" },
      { title: "Professional Responsibility", author: "Luban", year: "5th Ed", description: "Legal ethics and professional responsibility.", sciHub: `${SCIHUB}/luban+professional+responsibility`, free: "" }
    ],
    apps: []
  },
  "international-economic-law": {
    freeCourses: [
      { name: "International Trade Law", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/international-trade-law", description: "International trade law course." },
      { name: "WTO Law", platform: "edX", level: "Intermediate", url: "https://www.edx.org/learn/wto", description: "WTO law course." }
    ],
    youtube: [
      { name: "WTO", url: "https://www.youtube.com/@wto", description: "World Trade Organization videos." },
      { name: "UNCTAD", url: "https://www.youtube.com/@unctad", description: "International trade and investment videos." }
    ],
    websites: [
      { name: "WTO", url: "https://www.wto.org", description: "WTO agreements, cases, and resources." },
      { name: "ICSID", url: "https://icsid.worldbank.org", description: "Investment arbitration case database." },
      { name: "UNCTAD", url: "https://unctad.org", description: "International investment statistics and law." }
    ],
    books: [
      { title: "International Trade Law", author: "Schaffer et al.", year: "7th Ed", description: "Standard international trade law textbook.", sciHub: `${SCIHUB}/schaffer+international+trade+law`, free: "" },
      { title: "International Investment Law", author: "Dolzer & Schreuer", year: "3rd Ed", description: "Standard investment law textbook.", sciHub: `${SCIHUB}/dolzer+schreuer+international+investment+law`, free: "" }
    ],
    apps: []
  },
  "thesis-research": {
    freeCourses: [
      { name: "Research Methods", platform: "Coursera", level: "Beginner", url: "https://www.coursera.org/learn/research-methods", description: "Introduction to research methods." },
      { name: "Academic Writing", platform: "edX", level: "Beginner", url: "https://www.edx.org/learn/academic-writing", description: "Academic writing skills course." }
    ],
    youtube: [
      { name: "Academic English Now", url: "https://www.youtube.com/@AcademicEnglishNow", description: "Academic writing tutorials." },
      { name: "Oxford Bodleian Libraries", url: "https://www.youtube.com/@bodleianlibraries", description: "Research skills and library resources." }
    ],
    websites: [
      { name: "Google Scholar", url: "https://scholar.google.com", description: "Academic literature search engine." },
      { name: "SSRN", url: "https://www.ssrn.com", description: "Legal research papers and preprints." },
      { name: "JSTOR", url: "https://www.jstor.org", description: "Academic journals and research articles." }
    ],
    books: [
      { title: "Legal Research Methods", author: "Eva Steiner", year: "2nd Ed", description: "Introduction to legal research methods.", sciHub: `${SCIHUB}/steiner+legal+research+methods`, free: "" },
      { title: "Writing Law Dissertations", author: "Salter & Mason", year: "1st Ed", description: "Guide to writing law dissertations.", sciHub: `${SCIHUB}/salter+mason+writing+law+dissertations`, free: "" }
    ],
    apps: [
      { name: "Zotero", platform: "Desktop/Web", price: "Free", description: "Reference management software." },
      { name: "Mendeley", platform: "Desktop/Web", price: "Free", description: "Academic reference manager." }
    ]
  },
  "legal-practice": {
    freeCourses: [
      { name: "Professional Responsibility", platform: "Coursera", level: "Intermediate", url: "https://www.coursera.org/learn/professional-responsibility", description: "Legal ethics and professional responsibility." },
      { name: "Bar Exam Preparation", platform: "Adaptibar", level: "Intermediate", url: "https://www.adaptibar.com", description: "Bar exam practice questions." }
    ],
    youtube: [
      { name: "BarExam USA", url: "https://www.youtube.com/@BarExamUSA", description: "Bar exam preparation videos." },
      { name: "Law School Toolbox", url: "https://www.youtube.com/@LawSchoolToolbox", description: "Legal career and practice advice." }
    ],
    websites: [
      { name: "ABA Center for Professional Responsibility", url: "https://www.americanbar.org/groups/professional_responsibility/", description: "American Bar Association ethics standards." },
      { name: "Law Practice Today", url: "https://www.lawpracticetoday.org", description: "Law practice management resources." },
      { name: "Legal.io", url: "https://legal.io", description: "Legal career resources and job listings." }
    ],
    books: [
      { title: "Professional Responsibility", author: "Luban", year: "5th Ed", description: "Legal ethics and professional responsibility.", sciHub: `${SCIHUB}/luban+professional+responsibility`, free: "" },
      { title: "Law Firm Practice Management", author: "Baron", year: "3rd Ed", description: "Guide to managing a law firm.", sciHub: `${SCIHUB}/baron+law+firm+practice+management`, free: "" },
      { title: "How to Pass the Bar Exam", author: "Beck", year: "4th Ed", description: "Bar exam preparation guide.", sciHub: `${SCIHUB}/beck+how+pass+bar+exam`, free: "" }
    ],
    apps: [
      { name: "Adaptibar", platform: "Web", price: "Paid", description: "Bar exam practice questions with explanations." },
      { name: "Quimbee", platform: "Web", price: "Paid", description: "Law school study tools and bar prep." }
    ]
  }
};
