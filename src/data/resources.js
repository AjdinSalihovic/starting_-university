// ═══════════════════════════════════════════════════════════════════════════════
// Educational Resources — Free courses, videos, books, tools
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

function sciHubSearch(query) {
  return `${SCIHUB}/${encodeURIComponent(query)}`;
}

// ─── Resource URL Lookup ────────────────────────────────────────────────────
// Maps resource names to their actual URLs, used when year data lacks a url field

export const RESOURCE_URLS = {
  // Anatomy
  "Anatomy Zone (YouTube)": "https://www.youtube.com/@anatomyzone",
  "Kenhub": "https://www.kenhub.com",
  "Complete Anatomy App": "https://3d4medical.com",
  "Acland's Video Atlas": "https://www.aclandsvideoatlas.com",

  // Histology
  "BlueHistology (YouTube)": "https://www.youtube.com/@bluehistology",
  "Histology Guide (Leeds)": "https://www.histology.leeds.ac.uk",

  // Biochemistry
  "Khan Academy Biochemistry": "https://www.khanacademy.org/science/biology/chemistry--of-life",
  "Lehninger Companion Site": "https://www.whfreeman.com/Lehninger",
  "Ninja Nerd Biochemistry": "https://ninjanerd.org/biochemistry",
  "Professor Dave Explains (YouTube)": "https://www.youtube.com/@ProfessorDaveExplains",

  // Physics / Chemistry
  "Khan Academy Physics": "https://www.khanacademy.org/science/physics",
  "Khan Academy Chemistry": "https://www.khanacademy.org/science/chemistry",
  "Seeing Theory (Brown University)": "https://seeing-theory.brown.edu",

  // Biology / Genetics
  "Khan Academy Genetics": "https://www.khanacademy.org/science/biology/classical-genetics",
  "Khan Academy Statistics": "https://www.khanacademy.org/math/statistics-probability",
  "Genetics Home Reference (NIH)": "https://medlineplus.gov/genetics",
  "NHGRI Genomics Education": "https://www.genome.gov/genetics-education",
  "Nature Scitable": "https://www.nature.com/scitable",
  "OMIM (Online Mendelian Inheritance in Man)": "https://omim.org",

  // Medical terminology
  "Medical Terminology (Coursera)": "https://www.coursera.org/learn/medical-terminology",
  "MedTerm (App)": "https://medtermapp.com",
  "Dorland's Online Dictionary": "https://unboundmedicine.com/dorland",

  // Microbiology
  "Ninja Nerd Microbiology": "https://ninjanerd.org/microbiology",
  "Microbe Online": "https://www.microbeonline.com",
  "Sketchy Microbiology": "https://www.sketchymedical.com",

  // Immunology
  "Janeway's Immunobiology (free online)": "https://www.ncbi.nlm.nih.gov/books/NBK10757/",
  "Ninja Nerd Immunology": "https://ninjanerd.org/immunology",

  // Psychology / Sociology
  "Crash Course Psychology (YouTube)": "https://www.youtube.com/@crashcourse/psychology",
  "Psychiatry Online": "https://psychiatryonline.org",

  // Introduction to Medicine
  "Coursera: Communication in Healthcare": "https://www.coursera.org/learn/healthcare-communication",
  "AMA Steps Forward": "https://stepsforward.ama-assn.org",
  "Oxford Medical Education": "https://www.oxfordmedicaleducation.com",

  // Pathology
  "Pathoma": "https://www.pathoma.com",
  "Pathoma (Dr. Sattar)": "https://www.pathoma.com",
  "Ninja Nerd Pathology": "https://ninjanerd.org/pathology",
  "Robbins Pathology Images": "https://www.webpathology.com",
  "WebPathology.com": "https://www.webpathology.com",

  // Pathophysiology
  "Ninja Nerd Physiology": "https://ninjanerd.org/physiology",
  "Osmosis (YouTube)": "https://www.youtube.com/@OsmosisfromElsevier",
  "Osmosis Physiology": "https://www.osmosis.org/learn/Physiology",

  // Pharmacology
  "Ninja Nerd Pharmacology": "https://ninjanerd.org/pharmacology",
  "Sketchy Pharmacology": "https://www.sketchymedical.com/pharmacology",
  "Lecturio Pharmacology": "https://www.lecturio.com/pharmacology",
  "Maudsley Prescribing Guidelines": "https://www.maudsleyprescribingguidelines.org",

  // Internal Medicine Propedeutics
  "ECG Library (Life in the Fast Lane)": "https://litfl.com/ecg-library",
  "Life in the Fast Lane": "https://litfl.com",
  "Stanford Medicine 25": "https://stanfordmedicine25.org",
  "Ninja Nerd": "https://ninjanerd.org",

  // Surgery Propedeutics
  "AO Surgery Reference": "https://surgeryreference.aofoundation.org",
  "Surgical Recall": "https://www.surgicalrecall.com",
  "OrthoInfo (AAOS)": "https://orthoinfo.aaos.org",

  // Ethics / Biostatistics
  "Stanford Encyclopedia of Philosophy: Medical Ethics": "https://plato.stanford.edu/entries/ethics-healthcare/",
  "Cochrane Library": "https://www.cochranelibrary.com",

  // Clinical Years - Internal Medicine
  "AMBOSS Study Plan": "https://amboss.com/us/study-plan",
  "Amboss": "https://amboss.com",
  "UpToDate": "https://www.uptodate.com",
  "MKSAP (ACP)": "https://www.acponline.org/mksap",
  "MKSAP 19": "https://www.acponline.org/mksap",
  "Ninja Nerd Neurology": "https://ninjanerd.org/neurology",

  // Surgery
  "Oxford Handbook of Clinical Surgery": "https://academic.oup.com/meded/oxfordhandbooks",

  // Radiology
  "Radiopaedia.org": "https://radiopaedia.org",
  "Radiology Assistant": "https://radiologyassistant.nl",
  "Radiology Café": "https://www.radiologycafe.com",
  "Radiation Dosimetry (IAEA)": "https://www-nds.iaea.org/relnsd/vcharthtml/VChartHTML.html",

  // Emergency Medicine
  "ACLS algorithms (AHA)": "https://cpr.heart.org/en/cpr-courses-and-kits/advanced-cardiovascular-life-support-acls",

  // Infectious Diseases
  "CDC Yellow Book": "https://wwwnc.cdc.gov/travel/yellowbook",
  "ECDC": "https://www.ecdc.europa.eu",
  "WHO Health Topics": "https://www.who.int/health-topics",
  "UpToDate Infectious Disease": "https://www.uptodate.com/contents/infectious-diseases",

  // Dermatology
  "DermNet NZ": "https://dermnetnz.org",
  "VisualDx": "https://www.visualdx.com",

  // Psychiatry
  "Oxford Handbook for the Foundation Programme": "https://academic.oup.com/meded/oxfordhandbooks",

  // Advanced Internal Medicine
  "Nelson Textbook online": "https://accesspediatric.mhmedical.com",
  "HealthyChildren.org (AAP)": "https://www.healthychildren.org",

  // Neurology
  "Neuroanatomy (Yale)": "https://www.yale.edu/landesman/medical-education/neuroanatomy",
  "NeuroExam Video": "https://www.neuroexamvideo.com",
  "Neurology Board Review": "https://www.neurologyboardreview.com",

  // Ophthalmology
  "Virtual Eye": "https://www.visualeyez.com",
  "AAO EyeWiki": "https://eyewiki.aao.org",

  // ENT
  "ENT Masterclass": "https://www.entmasterclass.com",
  "Toronto ENT": "https://entokey.com",

  // Oncology
  "ESMO Clinical Guidelines": "https://www.esmo.org/guidelines",
  "NCCN Guidelines": "https://www.nccn.org/guidelines",

  // Forensic Medicine
  "Knight's Forensic Medicine (online)": "https://www.ncbi.nlm.nih.gov/books/NBK541899/",

  // Public Health
  "WHO Social Determinants of Health": "https://www.who.int/health-topics/social-determinants-of-health",
  "Clinical Chemistry Learning (UCSF)": "https://clincalc.com",
  "PubMed Tutorial": "https://pubmed.ncbi.nlm.nih.gov/help/",

  // Research
  "USMLE Step 1 review books": "https://www.usmle.org/step-1",

  // General / Multiple
  "Physeo": "https://physeo.com",
  "ObGyn.net": "https://www.obgyn.net",
  "Williams Obstetrics (online)": "https://obgyn.key.com",
};

// ─── Book PDF URL Lookup ───────────────────────────────────────────────────
// Maps textbook names to free PDF/download sources. Falls back to Sci-Hub.

const LGENESIS = 'https://libgen.com.de/search.php?mode=general&q=';
const OPENSTAX = 'https://openstax.org/subjects';
const NCBI_BOOKS = 'https://www.ncbi.nlm.nih.gov/books';

export const BOOK_URLS = {
  // Anatomy
  "Gray's Anatomy for Students (Drake, Gray)": "https://libgen.com.de/search.php?mode=general&q=Gray%27s+Anatomy+for+Students+Drake",
  "Gray's Anatomy (42nd Ed.)": "https://libgen.com.de/search.php?mode=general&q=Gray%27s+Anatomy+42nd",
  "Moore's Clinically Oriented Anatomy": "https://libgen.com.de/search.php?mode=general&q=Moore%27s+Clinically+Oriented+Anatomy",
  "Sobotta Atlas of Human Anatomy": "https://libgen.com.de/search.php?mode=general&q=Sobotta+Atlas+Human+Anatomy",
  "Netter's Atlas of Human Anatomy": "https://libgen.com.de/search.php?mode=general&q=Netter%27s+Atlas+Human+Anatomy",
  "Snell's Clinical Neuroanatomy": "https://libgen.com.de/search.php?mode=general&q=Snell%27s+Clinical+Neuroanatomy",
  "Rhoton's Cranial Anatomy": "https://libgen.com.de/search.php?mode=general&q=Rhoton+Cranial+Anatomy",

  // Histology
  "Ross & Pawlina — Histology: A Text and Atlas": "https://libgen.com.de/search.php?mode=general&q=Ross+Pawlina+Histology+Text+Atlas",
  "Junqueira's Basic Histology (L变迁)": "https://libgen.com.de/search.php?mode=general&q=Junqueira+Basic+Histology",
  "Wheater's Functional Histology": "https://libgen.com.de/search.php?mode=general&q=Wheater+Functional+Histology",

  // Chemistry / Biochemistry
  "Lehninger Principles of Biochemistry": "https://libgen.com.de/search.php?mode=general&q=Lehninger+Principles+Biochemistry",
  "Lehninger Principles of Biochemistry (introductory chapters)": "https://libgen.com.de/search.php?mode=general&q=Lehninger+Principles+Biochemistry",
  "Stryer Biochemistry": "https://libgen.com.de/search.php?mode=general&q=Stryer+Biochemistry",
  "Marks' Basic Medical Biochemistry": "https://libgen.com.de/search.php?mode=general&q=Marks+Basic+Medical+Biochemistry",
  "Chang's Chemistry (medical applications chapters)": "https://libgen.com.de/search.php?mode=general&q=Chang+Chemistry",

  // Physics
  "Bushberg — The Essential Physics of Medical Imaging": "https://libgen.com.de/search.php?mode=general&q=Bushberg+Essential+Physics+Medical+Imaging",

  // Biology / Genetics
  "Emery's Elements of Medical Genetics": "https://libgen.com.de/search.php?mode=general&q=Emery+Elements+Medical+Genetics",
  "Klug & Cummings — Concepts of Genetics": "https://libgen.com.de/search.php?mode=general&q=Klug+Cummings+Concepts+Genetics",
  "Thompson & Thompson Genetics in Medicine": "https://libgen.com.de/search.php?mode=general&q=Thompson+Genetics+Medicine",
  "Molecular Biology of the Cell (Alberts)": "https://libgen.com.de/search.php?mode=general&q=Alberts+Molecular+Biology+Cell",
  "Lodish Molecular Cell Biology": "https://libgen.com.de/search.php?mode=general&q=Lodish+Molecular+Cell+Biology",

  // Physiology
  "Guyton and Hall — Textbook of Medical Physiology": "https://libgen.com.de/search.php?mode=general&q=Guyton+Hall+Medical+Physiology",
  "Ganong's Review of Medical Physiology": "https://libgen.com.de/search.php?mode=general&q=Ganong+Review+Medical+Physiology",
  "Boron & Boulpaep — Medical Physiology": "https://libgen.com.de/search.php?mode=general&q=Boron+Boulpaep+Medical+Physiology",
  "Vander's Renal Physiology (acid-base chapters)": "https://libgen.com.de/search.php?mode=general&q=Vander+Renal+Physiology",

  // Microbiology
  "Jawetz Medical Microbiology": "https://libgen.com.de/search.php?mode=general&q=Jawetz+Medical+Microbiology",
  "Murray's Medical Microbiology": "https://libgen.com.de/search.php?mode=general&q=Murray+Medical+Microbiology",
  "Mandell, Douglas, and Bennett's": "https://libgen.com.de/search.php?mode=general&q=Mandell+Douglas+Bennett+Principles+Practice+Infectious",

  // Immunology
  "Janeway's Immunobiology": "https://www.ncbi.nlm.nih.gov/books/NBK10757/",
  "Abbas Cellular and Molecular Immunology": "https://libgen.com.de/search.php?mode=general&q=Abbas+Cellular+Molecular+Immunology",
  "Roitt's Essential Immunology": "https://libgen.com.de/search.php?mode=general&q=Roitt+Essential+Immunology",

  // Embryology
  "Langman's Medical Embryology": "https://libgen.com.de/search.php?mode=general&q=Langman+Medical+Embryology",

  // Psychology / Sociology
  "Introduction to Medical Psychology (Straub)": "https://libgen.com.de/search.php?mode=general&q=Straub+Medical+Psychology",
  "Psychology and Medicine (Sobel)": "https://libgen.com.de/search.php?mode=general&q=Sobel+Psychology+Medicine",
  "Medical Sociology (Cockerham)": "https://libgen.com.de/search.php?mode=general&q=Cockerham+Medical+Sociology",

  // Medical Terminology / Latin
  "Medical Terminology for Health Professions": "https://libgen.com.de/search.php?mode=general&q=Medical+Terminology+Health+Professions",
  "Medical Latin (Oxford)": "https://libgen.com.de/search.php?mode=general&q=Oxford+Medical+Latin",
  "Dorland's Illustrated Medical Dictionary": "https://libgen.com.de/search.php?mode=general&q=Dorland+Illustrated+Medical+Dictionary",

  // Pathology
  "Robbins & Cotran — Pathologic Basis of Disease": "https://libgen.com.de/search.php?mode=general&q=Robbins+Cotran+Pathologic+Basis+Disease",
  "Robbins Basic Pathology": "https://libgen.com.de/search.php?mode=general&q=Robbins+Basic+Pathology",
  "Robbins Basic Pathology (micro sections)": "https://libgen.com.de/search.php?mode=general&q=Robbins+Basic+Pathology",
  "Kumar — Basic Pathology": "https://libgen.com.de/search.php?mode=general&q=Kumar+Basic+Pathology",

  // Pathophysiology
  "Costanzo — Pathophysiology": "https://libgen.com.de/search.php?mode=general&q=Costanzo+Pathophysiology",
  "Porth — Pathophysiology": "https://libgen.com.de/search.php?mode=general&q=Porth+Pathophysiology",

  // Pharmacology
  "Rang & Dale's Pharmacology": "https://libgen.com.de/search.php?mode=general&q=Rang+Dale+Pharmacology",
  "Katzung — Basic & Clinical Pharmacology": "https://libgen.com.de/search.php?mode=general&q=Katzung+Basic+Clinical+Pharmacology",
  "Goodman & Gilman's": "https://libgen.com.de/search.php?mode=general&q=Goodman+Gilman+Pharmacological+Basis",

  // Internal Medicine
  "Harrison's Principles of Internal Medicine": "https://libgen.com.de/search.php?mode=general&q=Harrisons+Principles+Internal+Medicine",
  "Harrison's (ID chapters)": "https://libgen.com.de/search.php?mode=general&q=Harrisons+Principles+Internal+Medicine",
  "Davidson's Principles and Practice of Medicine": "https://libgen.com.de/search.php?mode=general&q=Davidsons+Principles+Practice+Medicine",
  "Oxford Handbook of Clinical Medicine": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Clinical+Medicine",
  "MKSAP (Internal Medicine)": "https://libgen.com.de/search.php?mode=general&q=MKSAP+Internal+Medicine",
  "MacLeod's Clinical Examination": "https://libgen.com.de/search.php?mode=general&q=MacLeod+Clinical+Examination",
  "MacLeod's Clinical Examination (introduction)": "https://libgen.com.de/search.php?mode=general&q=MacLeod+Clinical+Examination",
  "Bates' Guide to Physical Examination": "https://libgen.com.de/search.php?mode=general&q=Bates+Guide+Physical+Examination",
  "Bates' Guide (primary care chapters)": "https://libgen.com.de/search.php?mode=general&q=Bates+Guide+Physical+Examination",
  "Bates' Guide to Physical Examination (communication chapters)": "https://libgen.com.de/search.php?mode=general&q=Bates+Guide+Physical+Examination",
  "DeGowin's Diagnostic Examination": "https://libgen.com.de/search.php?mode=general&q=DeGowin+Diagnostic+Examination",
  "Oxford Textbook of Medicine": "https://libgen.com.de/search.php?mode=general&q=Oxford+Textbook+Medicine",

  // Surgery
  "Bailey & Love's Short Practice of Surgery": "https://libgen.com.de/search.php?mode=general&q=Bailey+Love+Short+Practice+Surgery",
  "Sabiston Textbook of Surgery": "https://libgen.com.de/search.php?mode=general&q=Sabiston+Textbook+Surgery",
  "Schwartz's Principles of Surgery": "https://libgen.com.de/search.php?mode=general&q=Schwartz+Principles+Surgery",
  "ATLS Manual": "https://libgen.com.de/search.php?mode=general&q=ATLS+Advanced+Trauma+Life+Support",
  "Oxford Handbook of Clinical Surgery": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Clinical+Surgery",
  "Orthopaedics (Bohler)": "https://libgen.com.de/search.php?mode=general&q=Bohler+Orthopaedics",

  // Neurology
  "Bradley's Neurology in Clinical Practice": "https://libgen.com.de/search.php?mode=general&q=Bradley+Neurology+Clinical+Practice",
  "Oxford Textbook of Neurology": "https://libgen.com.de/search.php?mode=general&q=Oxford+Textbook+Neurology",
  "DeJong's The Neurologic Examination": "https://libgen.com.de/search.php?mode=general&q=DeJong+Neurologic+Examination",
  "Rosenberg's Molecular and Genetic Basis of Neurological and Behavioral Disease": "https://libgen.com.de/search.php?mode=general&q=Rosenberg+Molecular+Genetic+Neurological",
  "Neurological Surgery (Youmans)": "https://libgen.com.de/search.php?mode=general&q=Youmans+Neurological+Surgery",

  // Pediatrics
  "Nelson Textbook of Pediatrics": "https://libgen.com.de/search.php?mode=general&q=Nelson+Textbook+Pediatrics",
  "Kliegman Nelson": "https://libgen.com.de/search.php?mode=general&q=Nelson+Textbook+Pediatrics",
  "HealthyChildren.org (AAP)": "https://www.healthychildren.org",

  // OB/GYN
  "Williams Obstetrics": "https://libgen.com.de/search.php?mode=general&q=Williams+Obstetrics",
  "Berek & Novak's Gynecology": "https://libgen.com.de/search.php?mode=general&q=Berek+Novak+Gynecology",
  "Oxford Handbook of Obstetrics and Gynaecology": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Obstetrics+Gynaecology",

  // Psychiatry
  "Kaplan & Sadock's Synopsis of Psychiatry": "https://libgen.com.de/search.php?mode=general&q=Kaplan+Sadock+Synopsis+Psychiatry",
  "Oxford Handbook of Psychiatry": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Psychiatry",
  "Kaufman's Clinical Neurology for Psychiatrists": "https://libgen.com.de/search.php?mode=general&q=Kaufman+Clinical+Neurology+Psychiatrists",

  // Ophthalmology
  "Kanski's Clinical Ophthalmology": "https://libgen.com.de/search.php?mode=general&q=Kanski+Clinical+Ophthalmology",
  "Oxford Handbook of Ophthalmology": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Ophthalmology",

  // Dermatology
  "Fitzpatrick's Dermatology": "https://libgen.com.de/search.php?mode=general&q=Fitzpatrick+Dermatology",
  "Rook's Textbook of Dermatology": "https://libgen.com.de/search.php?mode=general&q=Rook+Textbook+Dermatology",

  // Radiology
  "Fundamentals of Diagnostic Radiology (Brant)": "https://libgen.com.de/search.php?mode=general&q=Brant+Fundamentals+Diagnostic+Radiology",
  "Defined: Learning Radiology (Herring)": "https://libgen.com.de/search.php?mode=general&q=Herring+Learning+Radiology",
  "Grainger & Allison's Diagnostic Radiology": "https://libgen.com.de/search.php?mode=general&q=Grainger+Allison+Diagnostic+Radiology",
  "Hall & Giaccia — Radiobiology for the Radiologist": "https://libgen.com.de/search.php?mode=general&q=Hall+Giaccia+Radiobiology+Radiologist",

  // Emergency Medicine
  "Tintinalli's Emergency Medicine": "https://libgen.com.de/search.php?mode=general&q=Tintinalli+Emergency+Medicine",
  "Rosen's Emergency Medicine": "https://libgen.com.de/search.php?mode=general&q=Rosen+Emergency+Medicine",

  // Infectious Diseases
  "Oxford Handbook of Infectious Diseases": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Infectious+Diseases",

  // ENT
  "Scott-Brown's Otorhinolaryngology": "https://libgen.com.de/search.php?mode=general&q=Scott-Brown+Otorhinolaryngology",
  "Oxford Handbook of ENT": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+ENT",

  // Oncology
  "DeVita, Hellman, and Rosenberg's Cancer": "https://libgen.com.de/search.php?mode=general&q=DeVita+Hellman+Rosenberg+Cancer",
  "Oxford Handbook of Oncology": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Oncology",

  // Forensic Medicine
  "DiMaio & DiMaio — Forensic Pathology": "https://libgen.com.de/search.php?mode=general&q=DiMaio+Forensic+Pathology",
  "Knight's Forensic Medicine": "https://libgen.com.de/search.php?mode=general&q=Knight+Forensic+Medicine",
  "Oxford Handbook of Forensic Medicine": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Forensic+Medicine",

  // Public Health
  "Last — Maxcy-Rosenau-Last Public Health": "https://libgen.com.de/search.php?mode=general&q=Maxcy+Rosenau+Public+Health",
  "Oxford Textbook of Public Health": "https://libgen.com.de/search.php?mode=general&q=Oxford+Textbook+Public+Health",
  "Gordis Epidemiology": "https://libgen.com.de/search.php?mode=general&q=Gordis+Epidemiology",
  "Gordis — Epidemiology": "https://libgen.com.de/search.php?mode=general&q=Gordis+Epidemiology",
  "Rosner — Fundamentals of Biostatistics": "https://libgen.com.de/search.php?mode=general&q=Rosner+Fundamentals+Biostatistics",
  "Evidence-Based Medicine (Sackett)": "https://libgen.com.de/search.php?mode=general&q=Sackett+Evidence+Based+Medicine",
  "How to Read a Paper (Greenhalgh)": "https://libgen.com.de/search.php?mode=general&q=Greenhalgh+How+Read+Paper",

  // Ethics
  "Beauchamp & Childress — Principles of Biomedical Ethics": "https://libgen.com.de/search.php?mode=general&q=Beauchamp+Childress+Principles+Biomedical+Ethics",
  "Medical Ethics (Beauchamp & Childress)": "https://libgen.com.de/search.php?mode=general&q=Beauchamp+Childress+Principles+Biomedical+Ethics",
  "Medical Ethics (Macer)": "https://libgen.com.de/search.php?mode=general&q=Macer+Medical+Ethics",
  "The Social Medicine Reader": "https://libgen.com.de/search.php?mode=general&q=Social+Medicine+Reader",

  // Family Medicine
  "Textbook of Family Medicine (McWhinney)": "https://libgen.com.de/search.php?mode=general&q=McWhinney+Textbook+Family+Medicine",
  "Oxford Handbook of General Practice": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+General+Practice",

  // Research Methods
  "The Elements of Research in Medicine": "https://libgen.com.de/search.php?mode=general&q=Elements+Research+Medicine",
  "Research Methods in Medicine": "https://libgen.com.de/search.php?mode=general&q=Research+Methods+Medicine",

  // Guides
  "The Junior Doctor's Survival Guide": "https://libgen.com.de/search.php?mode=general&q=Junior+Doctor+Survival+Guide",
  "The Medical Interview (Silverman)": "https://libgen.com.de/search.php?mode=general&q=Silverman+Medical+Interview",
  "Oxford Handbook Collection": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Clinical+Medicine",
  "Oxford Handbook for the Foundation Programme": "https://libgen.com.de/search.php?mode=general&q=Oxford+Handbook+Foundation+Programme",

  // Past exams
  "Past exam papers (available from faculty)": "#",
  "Past examination papers": "#",
  "Past exam papers (available from faculty)": "#",
};

// ─── Per-Subject Resources ──────────────────────────────────────────────────

export const SUBJECT_RESOURCES = {

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 1
  // ═══════════════════════════════════════════════════════════════════════════

  "anatomy-1": {
    freeCourses: [
      { name: "Yale — Frontiers of Medicine (Coursera)", url: "https://www.coursera.org/learn/frontiers-medicine", platform: "Coursera", level: "Beginner", description: "Introduction to human anatomy and medical sciences from Yale faculty." },
      { name: "MIT OpenCourseWare — Human Physiology", url: "https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/", platform: "MIT OCW", level: "Beginner", description: "Introductory biology covering cell structure and basic anatomy." },
      { name: "Anatomy Bootcamp (YouTube)", url: "https://www.youtube.com/@anatomybootcamp", platform: "YouTube", level: "All levels", description: "Systematic anatomy lectures covering every region." },
    ],
    youtube: [
      { name: "Anatomy Zone", url: "https://www.youtube.com/@AnatomyZone", description: "Clear 3D anatomy videos for each body region." },
      { name: "Kenhub", url: "https://www.youtube.com/@kenhub", description: "Anatomy tutorials with clinical correlations." },
      { name: "Ninja Nerd", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed anatomy lectures with diagrams." },
      { name: "Dr. Matt & Dr. Mike", url: "https://www.youtube.com/@DrMattandDrMike", description: "Engaging anatomy and physiology explanations." },
    ],
    websites: [
      { name: "Visible Body", url: "https://www.visiblebody.com", description: "3D interactive anatomy atlas. Free trial available." },
      { name: "Complete Anatomy", url: "https://3d4medical.com", description: "Most detailed 3D anatomy app. Student pricing available." },
      { name: "Kenhub", url: "https://www.kenhub.com", description: "Anatomy articles, quizzes, and atlas." },
      { name: "TeachMeAnatomy", url: "https://teachmeanatomy.info", description: "Free anatomy articles organized by region." },
      { name: "Anatomy atlases", url: "http://www.anatomyatlases.org", description: "Free digital anatomy atlases." },
      { name: "BioDigital Human", url: "https://www.biodigital.com", description: "3D human anatomy in the browser." },
      { name: "ABC Doctors", url: "https://www.abc-doctors.com/", description: "Medical education resources and clinical information." },
    ],
    apps: [
      { name: "Complete Anatomy", platform: "iOS/Android", price: "Paid (student discount)", description: "The gold standard 3D anatomy app." },
      { name: "Visible Body Anatomy & Physiology", platform: "iOS/Android", price: "Paid", description: "Interactive 3D anatomy models." },
      { name: "Essential Anatomy 5", platform: "iOS/Mac", price: "Paid", description: "Detailed 3D dissection." },
    ],
    books: [
      { title: "Gray's Anatomy for Students", author: "Drake, Vogl, Mitchell", year: "4th ed, 2019", sciHub: sciHubSearch("Gray's Anatomy for Students Drake"), free: "Library genesis / Sci-Hub", description: "The most student-friendly anatomy textbook." },
      { title: "Moore's Clinically Oriented Anatomy", author: "Moore, Dalley, Agur", year: "9th ed, 2018", sciHub: sciHubSearch("Moore's Clinically Oriented Anatomy"), free: "Library genesis / Sci-Hub", description: "Best for clinical correlations and board prep." },
      { title: "Netter's Atlas of Human Anatomy", author: "Netter", year: "8th ed, 2019", sciHub: sciHubSearch("Netter's Atlas of Human Anatomy"), free: "Library genesis / Sci-Hub", description: "The most famous medical illustration atlas." },
      { title: "Sobotta Atlas of Human Anatomy", author: "Feneis, Dauber", year: "16th ed, 2018", sciHub: sciHubSearch("Sobotta Atlas of Human Anatomy"), free: "Library genesis / Sci-Hub", description: "Detailed European-style anatomy atlas." },
      { title: "Grant's Dissector", author: "Petsky", year: "17th ed, 2020", sciHub: sciHubSearch("Grant's Dissector"), free: "Library genesis / Sci-Hub", description: "Cadaver dissection guide — essential for lab." },
    ],
  },

  "histology": {
    freeCourses: [
      { name: "Histology (Johns Hopkins via Coursera)", url: "https://www.coursera.org/learn/histology", platform: "Coursera", level: "Beginner", description: "Cell and tissue biology from Johns Hopkins." },
      { name: "Basic Histology (Yale)", url: "https://oyc.yale.edu/courses", platform: "Yale OYC", level: "Intermediate", description: "Part of Yale's open courses on cell biology." },
    ],
    youtube: [
      { name: "Blue Histology", url: "https://www.youtube.com/@BlueHistology", description: "Clear histology lab walkthroughs." },
      { name: "Institute of Human Anatomy", url: "https://www.youtube.com/@InstituteofHumanAnatomy", description: "Cadaver-based histology demonstrations." },
      { name: "Ninja Nerd — Histology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed histology lectures." },
    ],
    websites: [
      { name: "Histology Guide (Leeds)", url: "https://www.histology.leeds.ac.uk", description: "Virtual microscopy slides with annotations." },
      { name: "WebPathology", url: "https://webpathology.com", description: "Histology and pathology image database." },
      { name: "BlueHistology", url: "https://www.bluehistology.com", description: "Free histology resource with labeled images." },
      { name: "HistoWiki", url: "https://histowiki.com", description: "Community-built histology wiki." },
    ],
    books: [
      { title: "Ross Histology: A Text and Atlas", author: "Ross, Pawlina", year: "7th ed, 2020", sciHub: sciHubSearch("Ross Histology Text and Atlas"), free: "Sci-Hub", description: "The gold standard histology atlas." },
      { title: "Junqueira's Basic Histology", author: "Mescher", year: "16th ed, 2021", sciHub: sciHubSearch("Junqueira Basic Histology"), free: "Sci-Hub", description: "Concise, well-organized histology text." },
      { title: "Langman's Medical Embryology", author: "Sadler", year: "14th ed, 2018", sciHub: sciHubSearch("Langman's Medical Embryology"), free: "Sci-Hub", description: "The standard embryology textbook." },
      { title: "Wheater's Functional Histology", author: "Young, Heath", year: "6th ed, 2019", sciHub: sciHubSearch("Wheater's Functional Histology"), free: "Sci-Hub", description: "Excellent histology atlas with clinical emphasis." },
    ],
  },

  "medical-chemistry": {
    freeCourses: [
      { name: "Chemistry (Khan Academy)", url: "https://www.khanacademy.org/science/chemistry", platform: "Khan Academy", level: "Beginner", description: "Complete chemistry course — free forever." },
      { name: "Introduction to Chemistry (Coursera)", url: "https://www.coursera.org/learn/introduction-chemistry", platform: "Coursera", level: "Beginner", description: "Basic chemistry concepts for medical students." },
      { name: "MIT 5.111 Principles of Chemical Science", url: "https://ocw.mit.edu/courses/5-111-principles-of-chemical-science-fall-2014/", platform: "MIT OCW", level: "Intermediate", description: "MIT's chemistry foundation course." },
    ],
    youtube: [
      { name: "Professor Dave Explains", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear organic and biochemistry explanations." },
      { name: "The Organic Chemistry Tutor", url: "https://www.youtube.com/@TheOrganicChemistryTutor", description: "Excellent chemistry problem-solving videos." },
      { name: "Khan Academy Chemistry", url: "https://www.youtube.com/@khanacademy", description: "Comprehensive free chemistry course." },
    ],
    websites: [
      { name: "Chemguide", url: "https://www.chemguide.co.uk", description: "Free UK-based chemistry resource." },
      { name: "PubChem", url: "https://pubchem.ncbi.nlm.nih.gov", description: "Free chemical database — essential for drug chemistry." },
    ],
    books: [
      { title: "Chang's Chemistry", author: "Chang, Goldsby", year: "14th ed, 2020", sciHub: sciHubSearch("Chang Chemistry"), free: "Sci-Hub", description: "Standard general chemistry textbook." },
      { title: "Marks' Basic Medical Biochemistry", author: "Marks, Lieberman", year: "6th ed, 2020", sciHub: sciHubSearch("Marks Basic Medical Biochemistry"), free: "Sci-Hub", description: "Clinical biochemistry with patient cases." },
    ],
  },

  "medical-biology": {
    freeCourses: [
      { name: "Cell Biology (Khan Academy)", url: "https://www.khanacademy.org/science/biology/cell-biology", platform: "Khan Academy", level: "Beginner", description: "Free cell biology course." },
      { name: "Genetics (Khan Academy)", url: "https://www.khanacademy.org/science/biology/classical-genetics", platform: "Khan Academy", level: "Beginner", description: "Free genetics course with practice." },
      { name: "MIT 7.013 Intro Biology", url: "https://ocw.mit.edu/courses/7-013-introductory-biology-spring-2018/", platform: "MIT OCW", level: "Beginner", description: "MIT introductory biology — free." },
    ],
    youtube: [
      { name: "Amoeba Sisters", url: "https://www.youtube.com/@AmoebaSisters", description: "Fun, clear biology explanations." },
      { name: "Ninja Nerd — Cell Biology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed cell biology lectures." },
    ],
    websites: [
      { name: "Nature Scitable", url: "https://www.nature.com/scitable", description: "Free genetics and cell biology education." },
      { name: "NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books", description: "Free molecular biology textbooks online." },
    ],
    books: [
      { title: "Molecular Biology of the Cell", author: "Alberts et al.", year: "7th ed, 2022", sciHub: sciHubSearch("Molecular Biology of the Cell Alberts"), free: "Sci-Hub", description: "The definitive cell biology textbook." },
      { title: "Thompson & Thompson Genetics in Medicine", author: "Nussbaum et al.", year: "8th ed, 2019", sciHub: sciHubSearch("Thompson Genetics in Medicine"), free: "Sci-Hub", description: "Medical genetics standard text." },
    ],
  },

  "medical-physics": {
    freeCourses: [
      { name: "Physics (Khan Academy)", url: "https://www.khanacademy.org/science/physics", platform: "Khan Academy", level: "Beginner", description: "Complete physics course — free." },
      { name: "MIT 8.01 Physics I", url: "https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/", platform: "MIT OCW", level: "Beginner", description: "MIT classical mechanics — free." },
      { name: "Radiology for Medical Students (Coursera)", url: "https://www.coursera.org/learn/radiology", platform: "Coursera", level: "Intermediate", description: "Medical imaging physics introduction." },
    ],
    youtube: [
      { name: "Professor Dave Explains — Physics", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear physics explanations." },
      { name: "Radiology Café", url: "https://www.youtube.com/@RadiologyCafe", description: "Medical imaging physics explained clinically." },
    ],
    websites: [
      { name: "RadiologyAssistant", url: "https://radiologyassistant.nl", description: "Medical imaging physics and interpretation." },
      { name: "Radiopaedia", url: "https://radiopaedia.org", description: "Imaging physics and clinical cases." },
    ],
    books: [
      { title: "The Essential Physics of Medical Imaging", author: "Bushberg et al.", year: "4th ed, 2020", sciHub: sciHubSearch("Essential Physics Medical Imaging Bushberg"), free: "Sci-Hub", description: "The standard medical imaging physics textbook." },
    ],
  },

  "medical-latin": {
    freeCourses: [
      { name: "Medical Terminology (Coursera)", url: "https://www.coursera.org/specializations/medical-terminology", platform: "Coursera", level: "Beginner", description: "Medical terminology specialization — free to audit." },
      { name: "Medical Terminology (edX)", url: "https://www.edx.org/learn/medical-terminology", platform: "edX", level: "Beginner", description: "Introduction to medical Latin and Greek roots." },
    ],
    youtube: [
      { name: "Medical Terminology Crash Course", url: "https://www.youtube.com/results?search_query=medical+terminology+crash+course", description: "Quick medical terminology videos." },
    ],
    websites: [
      { name: "MedTerms (MedicineNet)", url: "https://www.medicinenet.com/script/main/art.asp?articlekey=5363", description: "Free online medical dictionary." },
      { name: "Dorland's Online", url: "https://www.dorlands.com", description: "Medical dictionary with etymology." },
    ],
    books: [
      { title: "Medical Terminology for Health Professions", author: "Ehrlich, Schroeder", year: "9th ed, 2018", sciHub: sciHubSearch("Medical Terminology Health Professions Ehrlich"), free: "Sci-Hub", description: "Standard medical terminology textbook." },
    ],
  },

  "intro-medicine": {
    freeCourses: [
      { name: "Stanford Medicine 25", url: "https://stanfordmedicine25.stanford.edu", platform: "Stanford", level: "All levels", description: "Clinical skills video demonstrations." },
      { name: "Communication Skills in Healthcare (Coursera)", url: "https://www.coursera.org/learn/communication-skills-healthcare", platform: "Coursera", level: "Beginner", description: "Medical communication skills." },
    ],
    youtube: [
      { name: "Oxford Medical Education", url: "https://www.youtube.com/@OxfordMedicalEducation", description: "Clinical examination and communication skills." },
    ],
    books: [
      { title: "Bates' Guide to Physical Examination", author: "Bickley", year: "14th ed, 2020", sciHub: sciHubSearch("Bates Guide Physical Examination"), free: "Sci-Hub", description: "The standard physical examination textbook." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 2
  // ═══════════════════════════════════════════════════════════════════════════

  "anatomy-2": {
    freeCourses: [
      { name: "Neuroanatomy (Yale Open Courses)", url: "https://oyc.yale.edu/courses", platform: "Yale OYC", level: "Intermediate", description: "Free neuroanatomy lectures." },
    ],
    youtube: [
      { name: "Ninja Nerd — Neuroanatomy", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed cranial nerve and brain lectures." },
      { name: "NeuroExam Video", url: "https://www.youtube.com/@NeuroExamVideo", description: "Neurological examination demonstrations." },
      { name: "AnatomyZone — Head & Neck", url: "https://www.youtube.com/@AnatomyZone", description: "3D head and neck anatomy." },
    ],
    websites: [
      { name: "The Human Brain Atlas (MSU)", url: "https://www.msu.edu/user/pebelsde/hbrain/", description: "Free brain atlas resource." },
      { name: "Neuroanatomy.org", url: "https://neuroanatomy.org", description: "Free neuroanatomy resources." },
    ],
    books: [
      { title: "Snell's Clinical Neuroanatomy", author: "Snell", year: "8th ed, 2018", sciHub: sciHubSearch("Snell Clinical Neuroanatomy"), free: "Sci-Hub", description: "Neuroanatomy with clinical correlations." },
      { title: "Rhoton's Cranial Anatomy and Surgical Approaches", author: "Rhoton", year: "2003", sciHub: sciHubSearch("Rhoton Cranial Anatomy Surgical Approaches"), free: "Sci-Hub", description: "The neurosurgeon's neuroanatomy bible." },
    ],
  },

  "physiology": {
    freeCourses: [
      { name: "Human Physiology (MIT OCW)", url: "https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/", platform: "MIT OCW", level: "Beginner", description: "MIT introductory physiology." },
      { name: "Medical Physiology (Coursera)", url: "https://www.coursera.org/learn/medical-physiology", platform: "Coursera", level: "Intermediate", description: "Comprehensive medical physiology." },
      { name: "Physiology (Khan Academy)", url: "https://www.khanacademy.org/science/biology/human-biology", platform: "Khan Academy", level: "Beginner", description: "Free human physiology basics." },
    ],
    youtube: [
      { name: "Ninja Nerd — Physiology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed physiology lectures — THE best free resource." },
      { name: "Osmosis", url: "https://www.youtube.com/@Osmosis", description: "Visual physiology explanations." },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Beautiful hand-drawn physiology videos." },
      { name: "Dr. Matt & Dr. Mike", url: "https://www.youtube.com/@DrMattandDrMike", description: "Fun physiology explanations." },
      { name: "PhysiologyZone", url: "https://www.youtube.com/@PhysiologyZone", description: "Organ-system based physiology." },
    ],
    websites: [
      { name: "Physeo", url: "https://physeo.com", description: "Visual physiology education (free sample videos)." },
      { name: "TeachMePhysiology", url: "https://teachmephysiology.com", description: "Free physiology articles organized by system." },
    ],
    books: [
      { title: "Guyton and Hall Textbook of Medical Physiology", author: "Hall", year: "14th ed, 2020", sciHub: sciHubSearch("Guyton Hall Medical Physiology"), free: "Sci-Hub", description: "THE physiology textbook — used worldwide." },
      { title: "Ganong's Review of Medical Physiology", author: "Barrett et al.", year: "26th ed, 2019", sciHub: sciHubSearch("Ganong Review Medical Physiology"), free: "Sci-Hub", description: "Best for exam review — concise." },
      { title: "Boron & Boulpaep — Medical Physiology", author: "Boron, Boulpaep", year: "3rd ed, 2017", sciHub: sciHubSearch("Boron Boulpaep Medical Physiology"), free: "Sci-Hub", description: "Most detailed physiology reference." },
    ],
  },

  "biochemistry": {
    freeCourses: [
      { name: "Biochemistry (Khan Academy)", url: "https://www.khanacademy.org/science/biology/chemistry--of-life", platform: "Khan Academy", level: "Beginner", description: "Free biochemistry foundations." },
      { name: "MIT 7.013 Intro Biology", url: "https://ocw.mit.edu/courses/7-013-introductory-biology-spring-2018/", platform: "MIT OCW", level: "Beginner", description: "Includes biochemistry modules." },
    ],
    youtube: [
      { name: "Ninja Nerd — Biochemistry", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed metabolic pathway lectures." },
      { name: "Professor Dave — Biochemistry", url: "https://www.youtube.com/@ProfessorDaveExplains", description: "Clear biochemistry explanations." },
      { name: "Armando Hasudungan", url: "https://www.youtube.com/@ArmandoHasudungan", description: "Beautiful biochemistry diagrams." },
      { name: "Kurzgesagt — Metabolism", url: "https://www.youtube.com/@kurzgesagt", description: "Visual science explanations." },
    ],
    websites: [
      { name: "ExPASy Protocols", url: "https://www.expasy.org", description: "Bioinformatics tools and databases." },
      { name: "Biochemistry Online", url: "https://web.vims.edu/biochem/", description: "Free biochemistry learning modules." },
    ],
    books: [
      { title: "Lehninger Principles of Biochemistry", author: "Nelson, Cox", year: "8th ed, 2021", sciHub: sciHubSearch("Lehninger Principles Biochemistry"), free: "Sci-Hub", description: "The gold standard biochemistry textbook." },
      { title: "Stryer Biochemistry", author: "Berg, Tymoczko, Stryer", year: "9th ed, 2019", sciHub: sciHubSearch("Stryer Biochemistry"), free: "Sci-Hub", description: "Excellent for visual learners." },
    ],
  },

  "microbiology": {
    freeCourses: [
      { name: "Microbiology (Coursera — Georgetown)", url: "https://www.coursera.org/learn/microbiology", platform: "Coursera", level: "Intermediate", description: "Medical microbiology course." },
      { name: "Infectious Disease (Khan Academy)", url: "https://www.khanacademy.org/science/biology/human-biology/immunology/v/innate-and-adaptive-immunity", platform: "Khan Academy", level: "Beginner", description: "Free immunology and microbiology basics." },
    ],
    youtube: [
      { name: "Ninja Nerd — Microbiology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed microbiology lectures." },
      { name: "Osmosis — Microbiology", url: "https://www.youtube.com/@Osmosis", description: "Visual microbiology explanations." },
      { name: "Khan Academy Microbiology", url: "https://www.youtube.com/@khanacademy", description: "Free microbiology course." },
    ],
    websites: [
      { name: "Microbe Online", url: "https://microbeonline.com", description: "Quick clinical microbiology reference." },
      { name: "ASM MicrobeLibrary", url: "https://www.microbelibrary.org", description: "Free microbiology teaching resources." },
    ],
    books: [
      { title: "Murray's Medical Microbiology", author: "Murray", year: "9th ed, 2021", sciHub: sciHubSearch("Murray Medical Microbiology"), free: "Sci-Hub", description: "The standard medical microbiology textbook." },
      { title: "Jawetz Medical Microbiology", author: "Ginsberg et al.", year: "28th ed, 2019", sciHub: sciHubSearch("Jawetz Medical Microbiology"), free: "Sci-Hub", description: "Concise and clinically oriented." },
    ],
  },

  "immunology": {
    freeCourses: [
      { name: "Immunology (Coursera — Skoltech)", url: "https://www.coursera.org/learn/immunology", platform: "Coursera", level: "Intermediate", description: "Comprehensive immunology course." },
    ],
    youtube: [
      { name: "Ninja Nerd — Immunology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed immunology lectures." },
      { name: "Khan Academy — Immune System", url: "https://www.youtube.com/@khanacademy", description: "Free immunology basics." },
    ],
    websites: [
      { name: "Janeway's Immunobiology (online)", url: "https://www.ncbi.nlm.nih.gov/books/NBK10757/", description: "Free online textbook — the immunology bible." },
    ],
    books: [
      { title: "Janeway's Immunobiology", author: "Murphy, Weaver", year: "10th ed, 2022", sciHub: sciHubSearch("Janeway's Immunobiology"), free: "Sci-Hub + free online", description: "THE immunology textbook." },
      { title: "Abbas Cellular and Molecular Immunology", author: "Abbas, Lichtman", year: "10th ed, 2021", sciHub: sciHubSearch("Abbas Cellular Molecular Immunology"), free: "Sci-Hub", description: "Concise immunology with clinical focus." },
    ],
  },

  "medical-psychology": {
    freeCourses: [
      { name: "Introduction to Psychology (Yale — Coursera)", url: "https://www.coursera.org/learn/introduction-psychology", platform: "Coursera/Yale", level: "Beginner", description: "Yale's famous intro to psychology — free." },
      { name: "Health Psychology (Coursera)", url: "https://www.coursera.org/learn/health-psychology", platform: "Coursera", level: "Beginner", description: "Health psychology basics." },
    ],
    youtube: [
      { name: "Crash Course Psychology", url: "https://www.youtube.com/@CrashCourse", description: "Engaging psychology overview videos." },
    ],
    books: [
      { title: "Introduction to Medical Psychology", author: "Straub", year: "2017", sciHub: sciHubSearch("Introduction Medical Psychology Straub"), free: "Sci-Hub", description: "Psychology applied to medicine." },
    ],
  },

  "medical-sociology": {
    freeCourses: [
      { name: "Global Health (Coursera — Harvard)", url: "https://www.coursera.org/learn/global-health", platform: "Coursera/Harvard", level: "Beginner", description: "Social determinants of health from Harvard." },
    ],
    youtube: [
      { name: "Crash Course Sociology", url: "https://www.youtube.com/@CrashCourse", description: "Sociology overview including health topics." },
    ],
    books: [
      { title: "Medical Sociology", author: "Cockerham", year: "14th ed, 2017", sciHub: sciHubSearch("Medical Sociology Cockerham"), free: "Sci-Hub", description: "Standard medical sociology textbook." },
    ],
  },

  "genetics": {
    freeCourses: [
      { name: "Genetics (Khan Academy)", url: "https://www.khanacademy.org/science/biology/classical-genetics", platform: "Khan Academy", level: "Beginner", description: "Free genetics course with practice." },
      { name: "Introduction to Genetics (Coursera — Duke)", url: "https://www.coursera.org/learn/genetics-evolution", platform: "Coursera/Duke", level: "Beginner", description: "Genetics and evolution from Duke." },
    ],
    youtube: [
      { name: "Ninja Nerd — Genetics", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Medical genetics lectures." },
      { name: "Amoeba Sisters — Genetics", url: "https://www.youtube.com/@AmoebaSisters", description: "Fun genetics explanations." },
    ],
    websites: [
      { name: "OMIM", url: "https://omim.org", description: "Online Mendelian Inheritance in Man — THE genetic disease database." },
      { name: "ClinVar", url: "https://www.ncbi.nlm.nih.gov/clinvar/", description: "Clinical genetic variant database." },
      { name: "GeneReviews (NCBI)", url: "https://www.ncbi.nlm.nih.gov/books/NBK1116/", description: "Free genetic disease reviews." },
    ],
    books: [
      { title: "Thompson & Thompson Genetics in Medicine", author: "Nussbaum et al.", year: "8th ed, 2019", sciHub: sciHubSearch("Thompson Genetics Medicine"), free: "Sci-Hub", description: "Standard medical genetics text." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 3
  // ═══════════════════════════════════════════════════════════════════════════

  "pathology": {
    freeCourses: [
      { name: "Pathology (Coursera)", url: "https://www.coursera.org/learn/pathology", platform: "Coursera", level: "Intermediate", description: "Introduction to pathology." },
    ],
    youtube: [
      { name: "Pathoma (YouTube clips)", url: "https://www.youtube.com/results?search_query=pathoma", description: "Dr. Sattar's pathology clips." },
      { name: "Ninja Nerd — Pathology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed pathology lectures." },
      { name: "Osmosis — Pathology", url: "https://www.youtube.com/@Osmosis", description: "Visual pathology explanations." },
      { name: "WebPathology Video", url: "https://www.youtube.com/@webpathology", description: "Pathology image walkthroughs." },
    ],
    websites: [
      { name: "Pathoma", url: "https://www.pathoma.com", description: "THE pathology review resource (paid but worth it)." },
      { name: "Pathology Outlines", url: "https://www.pathologyoutlines.com", description: "Free comprehensive pathology reference." },
      { name: "WebPathology", url: "https://webpathology.com", description: "Free pathology images and cases." },
      { name: "PathPresenter", url: "https://pathpresenter.net", description: "Digital pathology slides." },
    ],
    books: [
      { title: "Robbins & Cotran Pathologic Basis of Disease", author: "Kumar, Abbas, Aster", year: "10th ed, 2020", sciHub: sciHubSearch("Robbins Pathologic Basis Disease"), free: "Sci-Hub", description: "THE pathology textbook — the bible of pathology." },
      { title: "Robbins Basic Pathology", author: "Kumar, Abbas, Aster", year: "10th ed, 2021", sciHub: sciHubSearch("Robbins Basic Pathology"), free: "Sci-Hub", description: "Condensed version — great for exams." },
    ],
  },

  "pathophysiology": {
    freeCourses: [
      { name: "Pathophysiology (Coursera)", url: "https://www.coursera.org/learn/pathophysiology", platform: "Coursera", level: "Intermediate", description: "Disease mechanisms course." },
    ],
    youtube: [
      { name: "Ninja Nerd — Pathophysiology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed pathophysiology lectures." },
      { name: "Osmosis", url: "https://www.youtube.com/@Osmosis", description: "Visual pathophysiology explanations." },
    ],
    websites: [
      { name: "Pathophysiology Online", url: "https://www.pathophys.org", description: "Free pathophysiology learning platform." },
    ],
    books: [
      { title: "Costanzo Pathophysiology", author: "Costanzo", year: "6th ed, 2018", sciHub: sciHubSearch("Costanzo Pathophysiology"), free: "Sci-Hub", description: "Best pathophysiology text for medical students." },
      { title: "Porth Pathophysiology", author: "Grodner et al.", year: "11th ed, 2019", sciHub: sciHubSearch("Porth Pathophysiology"), free: "Sci-Hub", description: "Comprehensive pathophysiology reference." },
    ],
  },

  "pharmacology": {
    freeCourses: [
      { name: "Pharmacology (Coursera — Vanderbilt)", url: "https://www.coursera.org/learn/pharmacology", platform: "Coursera/Vanderbilt", level: "Intermediate", description: "Principles of pharmacology." },
    ],
    youtube: [
      { name: "Ninja Nerd — Pharmacology", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed pharmacology lectures." },
      { name: "Osmosis — Pharmacology", url: "https://www.youtube.com/@Osmosis", description: "Visual drug mechanism videos." },
      { name: "Khan Academy — Drugs & Health", url: "https://www.youtube.com/@khanacademy", description: "Drug basics explained clearly." },
    ],
    websites: [
      { name: "Sketchy Pharmacology", url: "https://www.sketchy.com", description: "Visual memory palace for pharmacology (paid)." },
      { name: "Medscape Drug Reference", url: "https://www.medscape.com/pharmacology", description: "Free drug information database." },
      { name: "RxList", url: "https://www.rxlist.com", description: "Free drug index and interactions." },
      { name: "WHO ATC Classification", url: "https://www.whocc.no/atc_ddd_index/", description: "WHO drug classification system." },
    ],
    books: [
      { title: "Goodman & Gilman's Pharmacological Basis of Therapeutics", author: "Brunton et al.", year: "14th ed, 2023", sciHub: sciHubSearch("Goodman Gilman Pharmacological Basis Therapeutics"), free: "Sci-Hub", description: "THE pharmacology reference — the bible of pharmacology." },
      { title: "Katzung Basic & Clinical Pharmacology", author: "Katzung et al.", year: "15th ed, 2021", sciHub: sciHubSearch("Katzung Basic Clinical Pharmacology"), free: "Sci-Hub", description: "Best for medical students." },
      { title: "Rang & Dale's Pharmacology", author: "Rang et al.", year: "10th ed, 2020", sciHub: sciHubSearch("Rang Dale Pharmacology"), free: "Sci-Hub", description: "UK standard — concise and clinical." },
    ],
  },

  "propedeutics-internal": {
    freeCourses: [
      { name: "Stanford Medicine 25", url: "https://stanfordmedicine25.stanford.edu", platform: "Stanford", level: "All levels", description: "Clinical skills videos — history taking, physical exam." },
      { name: "OSCE Guide (YouTube)", url: "https://www.youtube.com/results?search_query=OSCE+guide+clinical+examination", platform: "YouTube", level: "All levels", description: "OSCE examination technique videos." },
    ],
    youtube: [
      { name: "Oxford Medical Education", url: "https://www.youtube.com/@OxfordMedicalEducation", description: "Systematic clinical examination guides." },
      { name: "GEIMS", url: "https://www.youtube.com/@GEIMS", description: "General examination and investigation skills." },
      { name: "DocTutorials", url: "https://www.youtube.com/@DocTutorials", description: "ECG and clinical skills tutorials." },
    ],
    websites: [
      { name: "ECG Library (Life in the Fast Lane)", url: "https://litfl.com/ecg-library/", description: "THE ECG learning resource — free." },
      { name: "Radiopaedia", url: "https://radiopaedia.org", description: "Free imaging interpretation education." },
    ],
    books: [
      { title: "Bates' Guide to Physical Examination", author: "Bickley", year: "14th ed, 2020", sciHub: sciHubSearch("Bates Guide Physical Examination"), free: "Sci-Hub", description: "The standard physical exam textbook." },
      { title: "MacLeod's Clinical Examination", author: "Douglas et al.", year: "14th ed, 2018", sciHub: sciHubSearch("MacLeod Clinical Examination"), free: "Sci-Hub", description: "UK standard clinical examination text." },
    ],
  },

  "surgical-propedeutics": {
    freeCourses: [
      { name: "Surgery 101 (YouTube)", url: "https://www.youtube.com/@surgery101", platform: "YouTube", level: "Beginner", description: "Introduction to surgical principles." },
    ],
    youtube: [
      { name: "Surgical Recall", url: "https://www.youtube.com/results?search_query=surgical+recall", description: "Surgical review lectures." },
    ],
    books: [
      { title: "Bailey & Love's Short Practice of Surgery", author: "Williams et al.", year: "28th ed, 2022", sciHub: sciHubSearch("Bailey Love Short Practice Surgery"), free: "Sci-Hub", description: "THE surgery textbook for medical students." },
    ],
  },

  "medical-ethics": {
    freeCourses: [
      { name: "Medical Ethics (Coursera — Harvard)", url: "https://www.coursera.org/learn/medical-ethics", platform: "Coursera/Harvard", level: "Beginner", description: "Medical ethics from Harvard — free." },
      { name: "Bioethics (Coursera — UPenn)", url: "https://www.coursera.org/learn/ethics-bioscience", platform: "Coursera/UPenn", level: "Beginner", description: "Ethics in bioscience research." },
    ],
    youtube: [
      { name: "Crash Course Philosophy", url: "https://www.youtube.com/@CrashCourse", description: "Ethics and philosophy foundations." },
    ],
    books: [
      { title: "Principles of Biomedical Ethics", author: "Beauchamp, Childress", year: "8th ed, 2019", sciHub: sciHubSearch("Principles Biomedical Ethics Beauchamp"), free: "Sci-Hub", description: "The foundational ethics text." },
    ],
  },

  "medical-statistics": {
    freeCourses: [
      { name: "Biostatistics (Khan Academy)", url: "https://www.khanacademy.org/math/statistics-probability", platform: "Khan Academy", level: "Beginner", description: "Free statistics course." },
      { name: "Introduction to Biostatistics (Coursera)", url: "https://www.coursera.org/learn/biostatistics-public-health", platform: "Coursera/Johns Hopkins", level: "Beginner", description: "Biostatistics from Johns Hopkins." },
      { name: "MIT Introduction to Probability", url: "https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/", platform: "MIT OCW", level: "Intermediate", description: "MIT probability course — free." },
    ],
    youtube: [
      { name: "StatQuest", url: "https://www.youtube.com/@statquest", description: "THE best statistics YouTube channel — clear and fun." },
      { name: "Khan Academy Statistics", url: "https://www.youtube.com/@khanacademy", description: "Free statistics course." },
    ],
    websites: [
      { name: "Seeing Theory (Brown)", url: "https://seeing-theory.brown.edu", description: "Visual interactive statistics." },
      { name: "GraphPad Statistics Guide", url: "https://www.graphpad.com/guides/prism/latest/statistics/", description: "Practical statistics guide." },
    ],
    books: [
      { title: "Rosner Fundamentals of Biostatistics", author: "Rosner", year: "9th ed, 2018", sciHub: sciHubSearch("Rosner Fundamentals Biostatistics"), free: "Sci-Hub", description: "The standard biostatistics textbook." },
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // YEAR 4-6 (Clinical) — fewer textbook resources, more clinical tools
  // ═══════════════════════════════════════════════════════════════════════════

  "internal-medicine": {
    freeCourses: [
      { name: "Stanford Internal Medicine (Coursera)", url: "https://www.coursera.org/specializations/internal-medicine", platform: "Coursera", level: "Advanced", description: "Stanford internal medicine specialization." },
      { name: "ACLS Training", url: "https://cpr.heart.org", platform: "AHA", level: "All levels", description: "American Heart Association free resources." },
    ],
    youtube: [
      { name: "Ninja Nerd — Internal Medicine", url: "https://www.youtube.com/@NinjaNerdLectures", description: "Detailed clinical medicine lectures." },
      { name: "Osmosis — Clinical", url: "https://www.youtube.com/@Osmosis", description: "Visual clinical case explanations." },
      { name: "Strong Medicine", url: "https://www.youtube.com/@StrongMedicine", description: "Internal medicine deep dives." },
    ],
    websites: [
      { name: "UpToDate", url: "https://www.uptodate.com", description: "THE clinical decision support (check if faculty provides access)." },
      { name: "Amboss", url: "https://www.amboss.com", description: "Medical knowledge platform with clinical cases." },
      { name: "Medscape", url: "https://www.medscape.com", description: "Free clinical reference and news." },
      { name: "MDCalc", url: "https://www.mdcalc.com", description: "Free clinical calculator and decision tools." },
    ],
    books: [
      { title: "Harrison's Principles of Internal Medicine", author: "Longo et al.", year: "21st ed, 2022", sciHub: sciHubSearch("Harrison Principles Internal Medicine"), free: "Sci-Hub", description: "THE internal medicine reference." },
      { title: "Davidson's Principles and Practice of Medicine", author: "Colledge et al.", year: "24th ed, 2022", sciHub: sciHubSearch("Davidson Principles Practice Medicine"), free: "Sci-Hub", description: "UK standard — excellent for students." },
      { title: "Oxford Handbook of Clinical Medicine", author: "Longmore et al.", year: "10th ed, 2022", sciHub: sciHubSearch("Oxford Handbook Clinical Medicine"), free: "Sci-Hub", description: "The pocket reference every doctor owns." },
    ],
  },

  "surgery": {
    youtube: [
      { name: "Surgery 101", url: "https://www.youtube.com/@surgery101", description: "Surgical education videos." },
      { name: "Operative Surgery", url: "https://www.youtube.com/results?search_query=operative+surgery+tutorial", description: "Surgical technique demonstrations." },
    ],
    books: [
      { title: "Sabiston Textbook of Surgery", author: "Townsend et al.", year: "21st ed, 2022", sciHub: sciHubSearch("Sabiston Textbook Surgery"), free: "Sci-Hub", description: "Comprehensive surgery reference." },
    ],
  },

  "radiology": {
    websites: [
      { name: "Radiopaedia", url: "https://radiopaedia.org", description: "THE free radiology education resource." },
      { name: "RadiologyAssistant", url: "https://radiologyassistant.nl", description: "Systematic imaging interpretation." },
      { name: "CTisus", url: "https://ctisus.com", description: "CT education from Johns Hopkins." },
    ],
    books: [
      { title: "Fundamentals of Diagnostic Radiology", author: "Brant, Major", year: "5th ed, 2019", sciHub: sciHubSearch("Fundamentals Diagnostic Radiology Brant"), free: "Sci-Hub", description: "The radiology textbook." },
    ],
  },

  "emergency-medicine": {
    websites: [
      { name: "Life in the Fast Lane", url: "https://litfl.com", description: "THE emergency medicine education resource." },
      { name: "EMCrit", url: "https://emcrit.org", description: "Emergency medicine critical care." },
      { name: "ALiEM", url: "https://aliem.com", description: "Academic Life in Emergency Medicine." },
    ],
    books: [
      { title: "Tintinalli's Emergency Medicine", author: "Tintinalli et al.", year: "9th ed, 2020", sciHub: sciHubSearch("Tintinalli Emergency Medicine"), free: "Sci-Hub", description: "THE emergency medicine reference." },
    ],
  },

  "infectious-diseases": {
    websites: [
      { name: "CDC Yellow Book", url: "https://wwwnc.cdc.gov/travel/yellowbook", description: "Travel health and infectious diseases." },
      { name: "WHO Disease Outbreak News", url: "https://www.who.int/emergencies/disease-outbreak-news", description: "Real-time disease surveillance." },
      { name: "HIV/AIDS (WHO)", url: "https://www.who.int/health-topics/hiv-aids", description: "Global HIV/AIDS information." },
    ],
  },

  "dermatology": {
    websites: [
      { name: "DermNet NZ", url: "https://dermnetnz.org", description: "THE free dermatology resource — thousands of images." },
      { name: "VisualDx", url: "https://www.visualdx.com", description: "Dermatology image database." },
    ],
  },

  "psychiatry": {
    websites: [
      { name: "Maudsley Prescribing Guidelines", url: "https://www.maudsleyprescribingguidelines.org", description: "Psychiatric medication reference." },
      { name: "NICE Guidelines — Mental Health", url: "https://www.nice.org.uk/guidance/conditions-and-diseases/mental-health-and-behavioural-conditions", description: "UK mental health treatment guidelines." },
    ],
    books: [
      { title: "Kaplan & Sadock's Synopsis of Psychiatry", author: "Sadock et al.", year: "12th ed, 2024", sciHub: sciHubSearch("Kaplan Sadock Synopsis Psychiatry"), free: "Sci-Hub", description: "The psychiatry standard reference." },
    ],
  },

  "neurology": {
    websites: [
      { name: "Neurology Board Review", url: "https://www.aan.com/tools", description: "American Academy of Neurology resources." },
      { name: "MedLink Neurology", url: "https://www.medlink.com", description: "Free neurology reference." },
    ],
    books: [
      { title: "Bradley's Neurology in Clinical Practice", author: "Daroff et al.", year: "8th ed, 2021", sciHub: sciHubSearch("Bradley Neurology Clinical Practice"), free: "Sci-Hub", description: "THE neurology clinical reference." },
    ],
  },

  "pediatrics": {
    websites: [
      { name: "HealthyChildren.org (AAP)", url: "https://www.healthychildren.org", description: "Parent and clinician pediatric education." },
      { name: "WHO Child Health", url: "https://www.who.int/health-topics/child-health", description: "Global child health information." },
    ],
    books: [
      { title: "Nelson Textbook of Pediatrics", author: "Kliegman et al.", year: "22nd ed, 2024", sciHub: sciHubSearch("Nelson Textbook Pediatrics"), free: "Sci-Hub", description: "THE pediatric textbook — the bible of pediatrics." },
    ],
  },

  "gynecology": {
    websites: [
      { name: "ACOG Guidelines", url: "https://www.acog.org/guidelines", description: "American College of OB/GYN guidelines." },
      { name: "WHO Reproductive Health", url: "https://www.who.int/health-topics/sexual-health", description: "Global reproductive health information." },
    ],
    books: [
      { title: "Williams Obstetrics", author: "Cunningham et al.", year: "26th ed, 2022", sciHub: sciHubSearch("Williams Obstetrics"), free: "Sci-Hub", description: "THE obstetrics textbook." },
    ],
  },

  "ophthalmology": {
    websites: [
      { name: "AAO EyeWiki", url: "https://eyewiki.org", description: "American Academy of Ophthalmology education." },
      { name: "Webvision", url: "https://webvision.med.utah.edu", description: "Free online eye textbook." },
    ],
    books: [
      { title: "Kanski's Clinical Ophthalmology", author: "Kanski, Bowling", year: "9th ed, 2020", sciHub: sciHubSearch("Kanski Clinical Ophthalmology"), free: "Sci-Hub", description: "THE ophthalmology textbook for students." },
    ],
  },

  "ent": {
    websites: [
      { name: "ENT Masterclass", url: "https://www.entmasterclass.com", description: "Free ENT education platform." },
    ],
    books: [
      { title: "Scott-Brown's Otorhinolaryngology", author: "Bull, distinct", year: "7th ed, 2018", sciHub: sciHubSearch("Scott-Brown Otorhinolaryngology"), free: "Sci-Hub", description: "THE ENT reference." },
    ],
  },

  "oncology": {
    websites: [
      { name: "NCCN Guidelines", url: "https://www.nccn.org/guidelines", description: "National Cancer Network treatment guidelines." },
      { name: "Cancer.Net (ASCO)", url: "https://www.cancer.net", description: "Patient and clinician cancer education." },
    ],
  },

  "family-medicine": {
    websites: [
      { name: "USPSTF Recommendations", url: "https://www.uspreventiveservicestaskforce.org", description: "Preventive service screening guidelines." },
      { name: "WHO Package of Essential NCD Interventions", url: "https://www.who.int/publications/i/item/9789241548595", description: "Primary care NCD management." },
    ],
  },

  "forensic-medicine": {
    books: [
      { title: "Knight's Forensic Medicine", author: "Saukko, Knight", year: "14th ed, 2016", sciHub: sciHubSearch("Knight Forensic Medicine"), free: "Sci-Hub", description: "The forensic medicine standard." },
    ],
  },

  "public-health": {
    websites: [
      { name: "WHO Health Topics", url: "https://www.who.int/health-topics", description: "Global public health reference." },
      { name: "ECDC", url: "https://www.ecdc.europa.eu", description: "European Centre for Disease Prevention and Control." },
    ],
  },

  "research-methods": {
    websites: [
      { name: "PubMed Tutorial", url: "https://pubmed.ncbi.nlm.nih.gov/help/", description: "How to search medical literature." },
      { name: "Cochrane Library", url: "https://www.cochranelibrary.com", description: "Systematic reviews — the gold standard of evidence." },
      { name: "CONSORT Statement", url: "https://www.consort-statement.org", description: "RCT reporting guidelines." },
    ],
  },

  "state-exam": {
    freeCourses: [
      { name: "USMLE Step 1 Review (YouTube)", url: "https://www.youtube.com/results?search_query=USMLE+step+1+review", platform: "YouTube", level: "Advanced", description: "Comprehensive review lectures — applicable to state exam." },
    ],
    youtube: [
      { name: "Boards and Beyond", url: "https://www.youtube.com/@BoardsandBeyond", description: "Comprehensive medical review lectures." },
      { name: "Pathoma Review", url: "https://www.youtube.com/@Pathoma", description: "Pathology review for boards." },
    ],
    websites: [
      { name: "AMBOSS Study Plan", url: "https://www.amboss.com/us/study-plan", description: "Structured study plans for comprehensive exams." },
      { name: "Past exam papers (faculty)", url: "#", description: "Available from the student office — THE most important resource." },
    ],
  },
};

// ─── Global Learning Platforms ──────────────────────────────────────────────

export const LEARNING_PLATFORMS = [
  {
    name: "Khan Academy",
    url: "https://www.khanacademy.org",
    description: "Free courses in chemistry, biology, physics, statistics, and more. 100% free, no ads.",
    free: true,
    subjects: ["medical-chemistry", "medical-biology", "medical-physics", "medical-statistics", "biochemistry"],
  },
  {
    name: "Coursera",
    url: "https://www.coursera.org",
    description: "University courses from Yale, Stanford, Harvard. Free to audit (pay only for certificates).",
    free: true,
    subjects: "All",
  },
  {
    name: "MIT OpenCourseWare",
    url: "https://ocw.mit.edu",
    description: "Free MIT course materials — lectures, notes, exams. Excellent for basic sciences.",
    free: true,
    subjects: ["medical-chemistry", "medical-physics", "medical-biology"],
  },
  {
    name: "edX",
    url: "https://www.edx.org",
    description: "University courses from Harvard, MIT, Stanford. Free to audit.",
    free: true,
    subjects: "All",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com",
    description: "Infinite free medical education. Key channels: Ninja Nerd, Osmosis, Armando Hasudungan, Professor Dave.",
    free: true,
    subjects: "All",
  },
  {
    name: "NCBI Bookshelf",
    url: "https://www.ncbi.nlm.nih.gov/books",
    description: "Free online medical and scientific textbooks from NCBI/NLM.",
    free: true,
    subjects: "All",
  },
  {
    name: "Sci-Hub",
    url: "https://sci-hub.su",
    description: "Free access to academic papers and books using DOI or title. Essential resource for students in countries with limited library access.",
    free: true,
    subjects: "All",
  },
    {
    name: "Library Genesis (Libgen)",
    url: "https://libgen.com.de/",
    description: "Search and access textbooks, papers, and academic books. Useful when you need a specific book quickly.",
    free: true,
    subjects: "All",
  },
  {
    name: "Radiopaedia",
    url: "https://radiopaedia.org",
    description: "Free radiology education — cases, articles, and quizzes.",
    free: true,
    subjects: ["radiology"],
  },
  {
    name: "Life in the Fast Lane",
    url: "https://litfl.com",
    description: "Free emergency medicine education — ECG library, clinical cases.",
    free: true,
    subjects: ["emergency-medicine"],
  },
  {
    name: "Pathology Outlines",
    url: "https://www.pathologyoutlines.com",
    description: "Free comprehensive pathology reference with images.",
    free: true,
    subjects: ["pathology"],
  },
  {
    name: "Teach Me Series",
    url: "https://teachmeanatomy.info",
    description: "Free anatomy, physiology, and medical articles.",
    free: true,
    subjects: ["anatomy-1", "anatomy-2", "physiology"],
  },
  {
    name: "Osmosis",
    url: "https://www.osmosis.org",
    description: "Visual medical education — YouTube channel is free, platform has premium.",
    free: true,
    subjects: "All",
  },
  {
    name: "Amboss",
    url: "https://www.amboss.com",
    description: "Comprehensive medical knowledge platform with clinical cases. Student discount available.",
    free: false,
    subjects: "All",
  },
  {
    name: "MDCalc",
    url: "https://www.mdcalc.com",
    description: "Free clinical calculators and decision support tools used in practice.",
    free: true,
    subjects: ["internal-medicine", "emergency-medicine"],
  },
  {
    name: "WHO",
    url: "https://www.who.int",
    description: "Global health information, guidelines, and disease surveillance.",
    free: true,
    subjects: ["public-health", "infectious-diseases"],
  },
];

// ─── Quick Access Links ─────────────────────────────────────────────────────

export const QUICK_LINKS = [
  { name: "Sci-Hub", url: "https://sci-hub.su", icon: "📚", description: "Free access to any academic book or paper" },
  { name: "Libgen", url: "https://libgen.com.de/", icon: "📘", description: "Search and find books and textbooks" },
  { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov", icon: "🔬", description: "Search biomedical literature" },
  { name: "Google Scholar", url: "https://scholar.google.com", icon: "🎓", description: "Search academic papers" },
  { name: "NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books", icon: "📖", description: "Free online textbooks" },
  { name: "Cochrane Library", url: "https://www.cochranelibrary.com", icon: "📊", description: "Systematic reviews" },
  { name: "MDCalc", url: "https://www.mdcalc.com", icon: "🧮", description: "Clinical calculators" },
  { name: "UpToDate", url: "https://www.uptodate.com", icon: "⚕", description: "Clinical decision support" },
  { name: "Radiopaedia", url: "https://radiopaedia.org", icon: "📷", description: "Radiology education" },
  { name: "DermNet NZ", url: "https://dermnetnz.org", icon: "🩺", description: "Dermatology images and conditions" },
  { name: "NICE Guidelines", url: "https://www.nice.org.uk/guidance", icon: "📋", description: "UK clinical guidelines" },
];
