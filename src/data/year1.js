// ═══════════════════════════════════════════════════════════════════════════════
// YEAR 1 — Medical Foundations
// ═══════════════════════════════════════════════════════════════════════════════

export const YEAR_1 = {
  year: 1,
  title: "First Year",
  subtitle: "Medical Foundations",
  description: "The first year establishes the fundamental sciences underlying medicine. Students build a strong foundation in anatomy, biology, and basic sciences that will support all future clinical learning. This is where you learn to think like a doctor — the language, the structures, the mechanisms.",
  credits: 60,
  survivalTips: [
    "Anatomy is the most time-consuming subject — start early, use atlases daily, form study groups for cadaver lab",
    "Don't skip histology slides — the exam is purely visual identification under the microscope",
    "Medical Latin is deceptively important — every drug name, disease name, and procedure name comes from Latin/Greek roots",
    "Form study groups of 4-5 people from day one — you'll need them for years to come",
    "The jump from high school to medical school is real — expect to study 6-8 hours daily outside of class",
    "Buy or borrow Gray's Anatomy for Students (not the big reference Gray's) — it's the most student-friendly"
  ],
  milestones: [
    "Identify all major bones, muscles, and joints on cadaver or model",
    "Perform a basic neurological examination",
    "Read and interpret a basic chest X-ray",
    "Write prescriptions using correct Latin terminology",
    "Explain the structure of all four basic tissue types under microscopy",
    "Describe the metabolic pathways of glycolysis and Krebs cycle from memory",
    "Perform basic laboratory techniques (titration, microscopy, staining)"
  ],
  careerRelevance: "Year 1 determines your foundation. Anatomy knowledge is tested throughout your career. Students who master anatomy in Year 1 perform significantly better in surgery, radiology, and emergency medicine rotations. Medical Latin becomes second nature and is essential for communicating with international medical literature.",
  examTimeline: {
    semester1: "Mid-December written exams + practicals in January. Start reviewing anatomy from Week 4 — don't cram.",
    semester2: "Mid-May written exams + practicals in June. Cumulative anatomy from Year 1 Semester 1 may appear."
  },
  subjects: [
    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "anatomy-1",
      name: "Human Anatomy I",
      nameLatin: "Anatomia Humana I",
      semester: 1,
      credits: 8,
      hours: { lecture: 60, practice: 80, lab: 20 },
      professor: "",
      difficulty: 5,
      weeklyStudyHours: 10,
      whyItMatters: "Every surgery, every physical exam, every imaging study starts with knowing anatomy. This is the single most important foundational subject in medicine.",
      description: "Systematic study of the human body structure from gross to microscopic level. Covers the locomotor system, integumentary system, and topographic anatomy of the trunk. This is the heaviest subject in Year 1 and demands daily review.",
      topics: [
        "Basic anatomical terminology and body planes",
        "Skeletal system: bones, joints, and biomechanics",
        "Muscular system: origins, insertions, actions, innervation",
        "Integumentary system: skin, hair, nails, glands",
        "Back muscles and vertebral column",
        "Thoracic wall and thoracic cavity",
        "Abdominal wall and abdominal cavity",
        "Pelvic floor and perineum",
        "Introduction to medical imaging anatomy"
      ],
      topicDetails: {
        "Basic anatomical terminology and body planes": "Directional terms (superior/inferior, anterior/posterior, medial/lateral, proximal/distal), body cavities (cranial, thoracic, abdominal, pelvic), anatomical position as the universal reference, and the three cardinal planes (sagittal, coronal, axial) used in imaging.",
        "Skeletal system: bones, joints, and biomechanics": "206 bones organized into axial (80) and appendicular (126) skeletons. Bone classification (long, short, flat, irregular, sesamoid). Joint types (fibrous, cartilaginous, synovial) with detailed study of synovial joint structure, types (hinge, pivot, ball-and-socket, saddle, condyloid, gliding), and range of motion.",
        "Muscular system: origins, insertions, actions, innervation": "Over 600 skeletal muscles organized by region. For each major muscle: origin (fixed attachment), insertion (移动 attachment), action, nerve supply, and blood supply. Muscle fiber types (Type I slow-twitch vs Type II fast-twitch).",
        "Integumentary system: skin, hair, nails, glands": "Epidermis layers (stratum basale → corneum), dermis structure, hypodermis. Melanocytes, keratinocytes, Langerhans cells. Hair follicle anatomy, nail matrix, sweat glands (eccrine vs apocrine), sebaceous glands. Skin as largest organ — surface area ~1.7 m².",
        "Back muscles and vertebral column": "Vertebral formula (C7, T12, L5, S5, Co4). Intervertebral discs (annulus fibrosus + nucleus pulposus). Superficial, intermediate, and deep back muscles. Erector spinae group (iliocostalis, longissimus, spinalis). Suboccipital triangle. Clinical: disc herniation typically posterolateral, compressing exiting nerve root.",
        "Thoracic wall and thoracic cavity": "Ribs (true 1-7, false 8-10, floating 11-12). Intercostal muscles and neurovascular bundle (VAN: Vein-Artery-Nerve from superior to inferior). Pleural cavities, mediastinum divisions. Heart position and pericardium. Clinical: chest tube insertion in thesafe triangle (5th ICS, mid-axillary line).",
        "Abdominal wall and abdominal cavity": "Nine regions (three vertical, three horizontal lines). Three flat muscles (external oblique, internal oblique, transversus abdominis) and their aponeuroses. Rectus sheath. Inguinal canal — Hesselbach's triangle. Clinical: inguinal hernias (direct vs indirect).",
        "Pelvic floor and perineum": "Pelvic diaphragm (levator ani: pubococcygeus, puborectalis, iliococcygeus + coccygeus). Urogenital diaphragm. Perineal body. Pudendal nerve course (Alcock's canal). Clinical: pelvic floor dysfunction, obstetric tears."
      },
      diseases: [
        "Fractures: Colles' (distal radius), Scaphoid, Neck of femur (Garden classification)",
        "Hernias: Inguinal (direct vs indirect), femoral, umbilical, incisional",
        "Disc herniation: L4-L5 (foot drop), L5-S1 (Achilles reflex loss)",
        "Scoliosis, kyphosis, lordosis — abnormal spinal curvatures",
        "Osteoarthritis — degenerative joint disease",
        "Rheumatoid arthritis — erosive, symmetric, hands/feet"
      ],
      highYieldFacts: [
        "The femur is the longest, strongest bone; the stapes is the smallest bone in the body",
        "Cervical vertebrae have transverse foramina (vertebral arteries); thoracic have costal facets; lumbar are the largest",
        "The brachial plexus mnemonic: 'Robert Taylor Drinks Cold Beer' (Roots, Trunks, Divisions, Cords, Branches)",
        "Carpal bones mnemonic: 'Some Lovers Try Positions That They Can't Handle' (Scaphoid, Lunate, Triquetrum, Pisiform, Trapezium, Trapezoid, Capitate, Hamate)",
        "The anatomical snuffbox is bounded by extensor pollicis longus and brevis — tenderness here = suspect scaphoid fracture",
        "McBurney's point (1/3 from ASIS to umbilicus) = classic appendicitis tenderness",
        "The inguinal ligament runs from ASIS to pubic tubercle — key landmark for hernia assessment"
      ],
      mnemonics: [
        { term: "Carpal bones", mnemonic: "Some Lovers Try Positions That They Can't Handle" },
        { term: "Brachial plexus", mnemonic: "Robert Taylor Drinks Cold Beer (Roots→Trunks→Divisions→Cords→Branches)" },
        { term: "Cranial nerve foramina", mnemonic: "Some Say Marry Money But My Brother Says Big Brains Matter More (foramina: Rotundum, Ovale, Spinosum, Foramen lacerum, Jugular, Carotid, Stylomastoid, Foramen magnum)" },
        { term: "Intercostal neurovascular bundle", mnemonic: "VAN from top to bottom: Vein-Artery-Nerve" }
      ],
      practicalSkills: [
        "Identify bones on skeletal models and cadaver specimens",
        "Palpate major anatomical landmarks on living subjects",
        "Perform systematic musculoskeletal examination",
        "Read basic X-rays of extremities and spine",
        "Dissection techniques and tissue handling",
        "Use anatomical terminology precisely in clinical communication"
      ],
      clinicalCorrelation: "Every physical examination begins with surface anatomy. Knowing where structures lie beneath the skin is essential for injection sites, surgical approaches, and interpreting injuries. A doctor who cannot identify the sternocleidomastoid cannot perform a central line insertion safely.",
      studyTips: [
        "Study anatomy in 3D — use apps like Complete Anatomy or Visible Body alongside your atlas",
        "Label diagrams repeatedly — the act of writing labels builds spatial memory",
        "Use cadaver sessions to the fullest — touch, trace, name aloud",
        "Make your own mnemonics — they stick better when personal",
        "Review anatomy daily in short sessions (45 min) rather than weekly marathons",
        "Draw the body from memory — if you can draw it, you know it"
      ],
      onlineResources: [
        { name: "Anatomy Zone (YouTube)", description: "Short, clear 3D anatomy videos" },
        { name: "Kenhub", description: "Comprehensive anatomy articles with quizzes" },
        { name: "Complete Anatomy App", description: "3D interactive anatomy atlas (paid)" },
        { name: "Acland's Video Atlas", description: "Cadaver-based video demonstrations" }
      ],
      keyTextbooks: [
        "Gray's Anatomy for Students (Drake, Gray)",
        "Moore's Clinically Oriented Anatomy",
        "Sobotta Atlas of Human Anatomy",
        "Netter's Atlas of Human Anatomy"
      ],
      prerequisites: [],
      relatedSubjects: ["anatomy-2", "histology", "medical-physics"],
      examFormat: "Written exam (MCQ + short answer) + practical exam (cadaver/model identification on ~20 structures)",
      color: "#E74C3C"
    },

    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "histology",
      name: "Histology and Embryology",
      nameLatin: "Histologia et Embryologia",
      semester: 1,
      credits: 6,
      hours: { lecture: 40, practice: 40, lab: 40 },
      professor: "",
      difficulty: 4,
      weeklyStudyHours: 7,
      whyItMatters: "Histology bridges gross anatomy and pathology — you cannot recognize disease tissue if you don't know normal tissue. Essential for pathology, surgery, and understanding disease mechanisms.",
      description: "Microscopic anatomy of tissues and organs. Study of cell structure, four basic tissue types, organ architecture, and human embryological development from fertilization to birth. The lab component requires identifying tissue sections under the microscope.",
      topics: [
        "Cell structure and organelles",
        "Epithelial tissue: classification and functions",
        "Connective tissue: proper, specialized, supporting",
        "Muscle tissue: skeletal, cardiac, smooth",
        "Nervous tissue: neurons, glia, synapses",
        "Blood and hemopoiesis",
        "Cardiovascular system histology",
        "Respiratory system histology",
        "Digestive system histology",
        "Urinary system histology",
        "Reproductive system histology",
        "Endocrine glands histology",
        "Fertilization and implantation",
        "Embryonic period: germ layers, organogenesis",
        "Fetal period and fetal membranes"
      ],
      topicDetails: {
        "Cell structure and organelles": "Eukaryotic cell architecture: nucleus (nuclear envelope, pores, nucleolus, chromatin), rough and smooth ER, Golgi apparatus, mitochondria (cristae, matrix), lysosomes, peroxisomes, ribosomes, cytoskeleton (microfilaments, intermediate filaments, microtubules). Cell membrane: fluid mosaic model, integral/peripheral proteins, glycocalyx.",
        "Epithelial tissue: classification and functions": "Classification by cell shape (squamous, cuboidal, columnar) and layers (simple, stratified, pseudostratified). Special types: transitional (urothelium), myoepithelial. Cell junctions: tight junctions, desmosomes, hemidesmosomes, gap junctions. Basement membrane composition and function.",
        "Connective tissue: proper, specialized, supporting": "Connective tissue proper: areolar, adipose, reticular. Specialized: blood, lymph, cartilage (hyaline, elastic, fibrocartilage), bone (compact vs spongy). Fibroblasts, macrophages, mast cells, plasma cells. Collagen types I-III distribution. Ground substance and GAGs.",
        "Muscle tissue: skeletal, cardiac, smooth": "Skeletal: multinucleated, striated, sarcomere structure (A-band, I-band, Z-line, H-zone). Cardiac: intercalated discs, gap junctions, branching fibers. Smooth: spindle-shaped, no striations, dense bodies. Comparison table of features essential for exam.",
        "Nervous tissue: neurons, glia, synapses": "Neuron structure: soma, dendrites, axon, myelin (Schwann cells PNS, oligodendrocytes CNS). Synapses: electrical vs chemical. Neuroglia types: astrocytes (blood-brain barrier), oligodendrocytes, microglia, ependymal cells. Nissl bodies, neurofibrils, Ranvier nodes.",
        "Blood and hemopoiesis": "Blood components: plasma (55%) + formed elements (45%). Erythrocytes (biconcave, ~7.5μm, no nucleus), leukocytes (differential count: neutrophils 60-70%, lymphocytes 20-25%, monocytes 3-8%, eosinophils 1-4%, basophils <1%), platelets. Hemopoiesis: stem cell → myeloid/lymphoid lineages. Bone marrow as primary lymphoid organ.",
        "Cardiovascular system histology": "Three tunics: intima (endothelium + IEL), media (smooth muscle + EEL), adventitia (collagen). Arteries vs veins histological differences. Capillary types: continuous, fenestrated, sinusoidal. Heart wall: endocardium, myocardium, epicardium. Cardiac conduction system cells.",
        "Respiratory system histology": "Conducting zone: pseudostratified ciliated columnar epithelium with goblet cells (trachea/bronchi), simple cuboidal (bronchioles), simple squamous (alveolar ducts). Respiratory zone: type I pneumocytes (gas exchange) and type II pneumocytes (surfactant). Respiratory membrane.",
        "Digestive system histology": "General GI plan: mucosa (epithelium, lamina propria, muscularis mucosae), submucosa, muscularis externa, serosa. Esophagus (stratified squamous), stomach (gastric pits/glands, parietal/chief/mucous cells), small intestine (villi, crypts, goblet cells, Paneth cells, Peyer's patches), large intestine (no villi, abundant goblet cells). Liver: lobules, portal triad, hepatocytes, Kupffer cells.",
        "Urinary system histology": "Kidney: cortex (glomeruli, PCT, DCT) vs medulla (Loops of Henle, collecting ducts). Glomerulus: fenestrated endothelium, podocytes (foot processes, filtration slits). PCT: brush border (microvilli), extensive mitochondria. Distal: no brush border. Collecting duct: principal cells (ADH) and intercalated cells (acid-base). Ureter, bladder (transitional epithelium), urethra.",
        "Reproductive system histology": "Male: seminiferous tubules (spermatogenesis stages), Sertoli cells, Leydig cells, epididymis, spermatozoa structure. Female: ovarian cortex (follicles at various stages), uterine tube (ciliated columnar), endometrium (proliferative vs secretory phase), cervix, vagina (stratified squamous non-keratinized). Placenta: chorionic villi, intervillous space.",
        "Endocrine glands histology": "Pituitary: anterior (acidophils, basophils, chromophobes) and posterior (Herring bodies). Thyroid: follicles (colloid-filled), C-cells (parafollicular). Parathyroid: chief cells + oxyphil cells. Adrenal: cortex (zona glomerulosa, fasciculata, reticularis) and medulla (chromaffin cells). Pancreas: islets of Langerhans (α, β, δ cells). Pineal gland.",
        "Fertilization and implantation": "Fertilization in ampulla of uterine tube. Acrosome reaction → zona pellucida penetration → cortical reaction (polyspermy block). Zygote → morula → blastocyst (trophoblast + inner cell mass). Implantation at day 6-7. Decidual reaction of endometrium. Chorionic villi formation.",
        "Embryonic period: germ layers, organogenesis": "Gastrulation: epiblast → three germ layers (ectoderm, mesoderm, endoderm). Ectoderm: neural tube, neural crest, epidermis. Mesoderm: paraxial (somites → vertebrae, ribs, skeletal muscle), intermediate (urogenital), lateral (body wall, serous membranes). Endoderm: gut lining, liver, pancreas, lungs. Neural crest derivatives (melanocytes, peripheral nerves, craniofacial cartilage). Pharyngeal arches.",
        "Fetal period and fetal membranes": "Amnion, chorion, yolk sac, allantois. Umbilical cord structure (2 arteries, 1 vein). Placental barrier layers. Fetal circulation (three shunts: ductus venosus, foramen ovale, ductus arteriosus). Fetal hemoglobin (higher O₂ affinity). Postnatal changes: clamping of cord, first breath, closure of shunts."
      },
      diseases: [
        "Cystic fibrosis — defective chloride channels → thick mucus in lungs/pancreas",
        "Sickle cell disease — HbS polymerization → sickled RBCs → vaso-occlusion",
        "Thalassemia — reduced globin chain synthesis → ineffective erythropoiesis",
        "Down syndrome (Trisomy 21) — most common chromosomal abnormality",
        "Turner syndrome (45,X) — only viable monosomy",
        "Neural tube defects — spina bifida, anencephaly (folate deficiency)",
        "Cleft lip/palate — failure of maxillary prominence fusion",
        "Polycystic kidney disease — abnormal collecting duct development"
      ],
      highYieldFacts: [
        "Pseudostratified columnar epithelium with cilia = respiratory tract (trachea and bronchi)",
        "Type II pneumocytes produce surfactant — deficient in premature infants (RDS)",
        "Podocyte foot processes form filtration slits — damaged in minimal change disease (nephrotic syndrome)",
        "Cardiac muscle has intercalated discs with gap junctions — skeletal muscle does not",
        "Neural tube closes by day 28 — folate deficiency before this causes defects",
        "The placenta has 4 layers in the barrier: syncytiotrophoblast, cytotrophoblast, basement membrane, fetal capillary endothelium"
      ],
      mnemonics: [
        { term: "Epithelial layers", mnemonic: "Simple = 1, Stratified = many, Pseudostratified = looks stratified but isn't (nuclei at different levels)" },
        { term: "Germ layer derivatives", mnemonic: "ECTOderm = External (skin) + Neural; MESOderm = Muscle + Bone + Blood; ENDOderm = Entrails (gut lining, liver, lungs)" },
        { term: "Leukocyte differential count order", mnemonic: "Never Let Monkeys Eat Bananas (Neutrophils > Lymphocytes > Monocytes > Eosinophils > Basophils)" },
        { term: "Adrenal cortex layers", mnemonic: "GFR: Glomerulosa (mineralocorticoids), Fasciculata (glucocorticoids), Reticularis (androgens)" }
      ],
      practicalSkills: [
        "Identify all 4 tissue types and subtypes under light microscopy",
        "Distinguish normal from abnormal tissue sections",
        "Prepare and stain tissue slides (H&E staining)",
        "Draw and label histological structures from observation",
        "Interpret embryological staging and predict developmental anomalies"
      ],
      clinicalCorrelation: "Histological knowledge is the backbone of pathology — when a biopsy arrives in the lab, the pathologist examines it under the microscope using exactly these skills. Understanding normal histology lets you spot cancer, inflammation, and degeneration. Embryology explains birth defects and why certain anatomical anomalies occur.",
      studyTips: [
        "Never study histology without looking at actual slides or high-quality images",
        "Make comparison tables (e.g., artery vs vein vs capillary histology)",
        "Use the 'compare and contrast' approach — differences between similar tissues are heavily tested",
        "Color-code your notes by tissue type",
        "Practice identifying tissues from unlabeled images — this is exactly what the exam tests",
        "Watch histology virtual microscopy sessions online before lab"
      ],
      onlineResources: [
        { name: "Histology Guide (Leeds)", description: "Virtual microscopy slides with labels" },
        { name: "WebPathology.com", description: "Histology and pathology image database" },
        { name: "BlueHistology (YouTube)", description: "Clear histology lab walkthrough videos" },
        { name: "Embryology.ch (UNSW)", description: "Comprehensive embryology resource" }
      ],
      keyTextbooks: [
        "Ross & Pawlina — Histology: A Text and Atlas",
        "Junqueira's Basic Histology (L变迁)",
        "Langman's Medical Embryology",
        "Wheater's Functional Histology"
      ],
      prerequisites: [],
      relatedSubjects: ["anatomy-1", "anatomy-2", "pathology"],
      examFormat: "Written exam (MCQ) + microscopy practical (identify ~30 tissue slides, label structures)",
      color: "#E67E22"
    },

    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "medical-chemistry",
      name: "Medical Chemistry",
      nameLatin: "Chemia Medica",
      semester: 1,
      credits: 6,
      hours: { lecture: 40, practice: 30, lab: 30 },
      professor: "",
      difficulty: 3,
      weeklyStudyHours: 6,
      whyItMatters: "Chemistry explains how drugs work (pharmacology), how metabolism fails (biochemistry), and why acid-base disorders kill patients. The buffer systems you learn here will save lives in the ICU.",
      description: "Fundamental chemistry concepts applied to medicine. Inorganic and organic chemistry, chemical bonding, acid-base chemistry, and introduction to biological molecules. Bridges pure chemistry to biological systems.",
      topics: [
        "Atomic structure and periodic table",
        "Chemical bonding: ionic, covalent, hydrogen bonds",
        "Water chemistry and solutions",
        "Acids, bases, and buffer systems",
        "Chemical kinetics and thermodynamics",
        "Introduction to organic chemistry",
        "Hydrocarbons and functional groups",
        "Carbohydrates: structure and classification",
        "Lipids: structure and classification",
        "Amino acids and proteins",
        "Nucleic acids: DNA and RNA basics",
        "Enzymes: structure and kinetics",
        "Clinical chemistry: reference values"
      ],
      topicDetails: {
        "Atomic structure and periodic table": "Bohr model, electron configuration, quantum numbers. Periodic trends: atomic radius, ionization energy, electronegativity, electron affinity. These trends determine bond type and molecular behavior in biological systems.",
        "Chemical bonding: ionic, covalent, hydrogen bonds": "Ionic bonds (electrostatic, NaCl), covalent bonds (shared electrons, H₂O), polar vs nonpolar covalent. Hydrogen bonds — weak individually but critical collectively (DNA double helix, protein folding, water properties). Van der Waals forces. Metallic bonding (less relevant clinically).",
        "Water chemistry and solutions": "Water as universal solvent. Molarity, molality, osmolarity. Colligative properties: boiling point elevation, freezing point depression. Osmosis — critical for IV fluid therapy. Hypotonic, isotonic, hypertonic solutions and their clinical applications.",
        "Acids, bases, and buffer systems": "Brønsted-Lowry definition. pH scale. Henderson-Hasselbalch equation: pH = pKa + log([A⁻]/[HA]). Bicarbonate buffer system (most important clinically): CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Phosphate buffer, protein buffer. Clinical: metabolic acidosis (low pH, low HCO₃⁻), respiratory acidosis (high CO₂).",
        "Chemical kinetics and thermodynamics": "Reaction rates, activation energy, catalysts (enzymes as biological catalysts). Free energy (ΔG): exergonic vs endergonic reactions. ATP as energy currency. Coupled reactions in metabolism.",
        "Introduction to organic chemistry": "Carbon's unique bonding capacity (4 bonds, chains, rings). Functional groups determine reactivity: hydroxyl (-OH), carboxyl (-COOH), amino (-NH₂), phosphate (-PO₄), sulfhydryl (-SH). Isomerism: structural, geometric, optical (D/L, R/S).",
        "Hydrocarbons and functional groups": "Alkanes, alkenes, alkynes, aromatic rings. Functional groups in biomolecules: sugars (hydroxyl + carbonyl), fatty acids (carboxyl chain), amino acids (amino + carboxyl). Naming conventions relevant to pharmacology.",
        "Carbohydrates: structure and classification": "Monosaccharides (glucose, fructose, galactose), disaccharides (sucrose, lactose, maltose), polysaccharides (glycogen, starch, cellulose). Ring forms (pyranose, furanose). Reducing vs non-reducing sugars. Glycosidic bonds (α vs β linkages determine digestibility).",
        "Lipids: structure and classification": "Fatty acids (saturated vs unsaturated, omega-3/6/9). Triglycerides (energy storage). Phospholipids (cell membrane bilayer). Steroids (cholesterol → bile acids, steroid hormones, vitamin D). Sphingolipids. Lipid bilayer fluidity factors.",
        "Amino acids and proteins": "20 standard amino acids, essential vs non-essential. Peptide bonds. Protein structure: primary (sequence), secondary (α-helix, β-sheet), tertiary (3D folding), quaternary (subunit assembly). Denaturation. Hemoglobin as the classic protein example.",
        "Nucleic acids: DNA and RNA basics": "Nucleotides: base + sugar + phosphate. DNA: double helix, complementary base pairing (A-T, G-C), antiparallel strands. RNA: mRNA, tRNA, rRNA. Transcription and translation overview. Codon table.",
        "Enzymes: structure and kinetics": "Apoenzyme + cofactor = holoenzyme. Michaelis-Menten kinetics: Vmax, Km. Competitive vs non-competitive inhibition (drug mechanisms!). Allosteric regulation. Clinical: enzyme assays as diagnostic tools (troponin for MI, amylase for pancreatitis).",
        "Clinical chemistry: reference values": "Normal ranges for: glucose (3.9-5.6 mmol/L), Na⁺ (135-145), K⁺ (3.5-5.0), Ca²⁺ (2.2-2.6), creatinine (60-110 μmol/L), urea (2.5-7.1 mmol/L), AST, ALT, ALP, bilirubin, WBC, platelets. Units and conversions."
      },
      diseases: [
        "Diabetes mellitus — glucose metabolism failure → hyperglycemia",
        "Sickle cell disease — single amino acid substitution (Glu→Val at β6)",
        "Phenylketonuria (PKU) — phenylalanine hydroxylase deficiency",
        "Lactose intolerance — lactase deficiency → undigested lactose",
        "Metabolic acidosis/alkalosis — buffer system failure",
        "Hyperkalemia/hypokalemia — cardiac arrhythmia risk",
        "Cystic fibrosis — CFTR chloride channel mutation",
        "Gaucher disease — glucocerebrosidase deficiency (lysosomal storage)"
      ],
      highYieldFacts: [
        "pH < 7.35 = acidosis, pH > 7.45 = alkalosis — memorize normal range: 7.35-7.45",
        "Henderson-Hasselbalch: for bicarbonate buffer, normal ratio HCO₃⁻/CO₂ = 20:1",
        "Normal serum osmolarity: 280-295 mOsm/kg — IV fluids must match",
        "Essential amino acids mnemonic: 'PVT TIM HALL' (Phenylalanine, Valine, Threonine, Isoleucine, Methionine, Histidine, Arginine, Leucine, Lysine)",
        "Competitive inhibition: drug competes with substrate for enzyme active site (increases Km, Vmax unchanged)",
        "Non-competitive inhibition: drug binds allosteric site (decreases Vmax, Km unchanged)"
      ],
      mnemonics: [
        { term: "Essential amino acids", mnemonic: "PVT TIM HALL" },
        { term: "pH scale", mnemonic: "Remember: 'Acid is low, base is high' (pH < 7 = acid, > 7 = base)" },
        { term: "Buffer systems", mnemonic: "BPF: Bicarbonate, Phosphate, Protein (in order of clinical importance)" },
        { term: "Carbohydrate classification", mnemonic: "Mono = 1 sugar, Di = 2, Poly = many (like monopoly = many shops)" }
      ],
      practicalSkills: [
        "Perform acid-base calculations (Henderson-Hasselbalch)",
        "Read and interpret clinical chemistry lab reports",
        "Perform titration experiments",
        "Use spectrophotometry for concentration measurements",
        "Interpret enzyme kinetic graphs"
      ],
      clinicalCorrelation: "Every blood test a doctor orders comes from clinical chemistry. Understanding pH, electrolytes, and enzymes means understanding your patient's生理状态. Drug design relies on chemistry — knowing functional groups helps predict drug interactions and side effects.",
      studyTips: [
        "Focus on the medical application of every concept — ask 'why does a doctor need to know this?'",
        "Practice Henderson-Hasselbalch calculations until they're automatic",
        "Make flashcards for normal lab values — you'll need them for the rest of your career",
        "Don't memorize organic chemistry mechanisms — understand the patterns",
        "Link every chemistry concept to a clinical condition"
      ],
      onlineResources: [
        { name: "Khan Academy Chemistry", description: "Clear explanations of all basic chemistry concepts" },
        { name: "Professor Dave Explains (YouTube)", description: "Organic chemistry and biochemistry basics" },
        { name: "Clinical Chemistry Learning (UCSF)", description: "Lab value interpretation practice" }
      ],
      keyTextbooks: [
        "Chang's Chemistry (medical applications chapters)",
        "Marks' Basic Medical Biochemistry",
        "Lehninger Principles of Biochemistry (introductory chapters)",
        "Vander's Renal Physiology (acid-base chapters)"
      ],
      prerequisites: [],
      relatedSubjects: ["biochemistry", "medical-biology", "medical-physics", "pharmacology"],
      examFormat: "Written exam (MCQ + calculations) + lab reports",
      color: "#F1C40F"
    },

    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "medical-biology",
      name: "Medical Biology",
      nameLatin: "Biologia Medica",
      semester: 1,
      credits: 5,
      hours: { lecture: 30, practice: 30, lab: 20 },
      professor: "",
      difficulty: 3,
      weeklyStudyHours: 5,
      whyItMatters: "Cell biology is the foundation of pathology and pharmacology. Genetics explains hereditary diseases and is the basis of modern precision medicine. Understanding the cell cycle is key to understanding cancer.",
      description: "Fundamentals of cell biology, genetics, and evolution as applied to human health. Cell cycle, gene expression, and molecular basis of inheritance. This subject connects chemistry to the living cell.",
      topics: [
        "Cell structure and function",
        "Cell membrane: transport and signaling",
        "Cell division: mitosis and meiosis",
        "Cell cycle regulation and cancer",
        "DNA structure, replication, and repair",
        "Gene expression: transcription and translation",
        "Mendelian genetics",
        "Multifactorial inheritance",
        "Chromosomal abnormalities",
        "Population genetics and Hardy-Weinberg principle",
        "Introduction to genomics and proteomics",
        "Evolution and human genetic diversity"
      ],
      topicDetails: {
        "Cell structure and function": "Organelle structure and function revisited with emphasis on clinical relevance. Mitochondria (oxidative phosphorylation, mtDNA mutations), ribosomes (protein synthesis site — antibiotics target bacterial ribosomes), lysosomes (enzyme storage — deficiency = storage diseases), peroxisomes (very long chain fatty acid oxidation).",
        "Cell membrane: transport and signaling": "Fluid mosaic model in depth. Passive transport (diffusion, osmosis, facilitated diffusion). Active transport (Na⁺/K⁺-ATPase — consumes 25% of cell energy!). Endocytosis (phagocytosis, pinocytosis, receptor-mediated). Signal transduction: G-protein coupled receptors, receptor tyrosine kinases, second messengers (cAMP, IP3, Ca²⁺).",
        "Cell division: mitosis and meiosis": "Mitosis phases: prophase, metaphase, anaphase, telophase (+ cytokinesis). Meiosis I (reductional) and II (equational). Crossing over and independent assortment create genetic diversity. Errors: nondisjunction → trisomy/monosomy. Comparison table of mitosis vs meiosis — heavily tested.",
        "Cell cycle regulation and cancer": "G1 (growth) → S (DNA synthesis) → G2 (preparation) → M (division). Checkpoints: G1/S (p53, Rb), G2/M, spindle checkpoint. Cyclins and CDKs drive progression. Cancer = loss of cell cycle control. Hallmarks of cancer: sustained proliferation, evading growth suppressors, resisting cell death, enabling replicative immortality, inducing angiogenesis, activating invasion/metastasis.",
        "DNA structure, replication, and repair": "Double helix: antiparallel, base pairing (A-T 2 H-bonds, G-C 3 H-bonds). Semi-conservative replication: helicase, primase, DNA polymerase III, ligase, telomerase. Leading vs lagging strand. DNA repair mechanisms: mismatch repair, nucleotide excision repair (xeroderma pigmentosum), base excision repair. Mutations: point mutations, frameshifts, insertions, deletions.",
        "Gene expression: transcription and translation": "Transcription: RNA polymerase → pre-mRNA → processing (5' cap, poly-A tail, splicing of introns) → mature mRNA. Translation: mRNA codons → tRNA anticodons → ribosome → polypeptide. Start codon (AUG), stop codons (UAA, UAG, UGA). Central dogma: DNA → RNA → Protein. Gene regulation: operons (prokaryotes), transcription factors, epigenetics.",
        "Mendelian genetics": "Laws: segregation (alleles separate in gametes), independent assortment (genes on different chromosomes sort independently). Monohybrid and dihybrid crosses. Dominant vs recessive traits. Incomplete dominance, codominance, pleiotropy, epistasis, penetrance, expressivity. Pedigree analysis: autosomal dominant, autosomal recessive, X-linked.",
        "Multifactorial inheritance": "Polygenic traits (height, skin color) + environmental factors. Threshold model for diseases: diabetes, hypertension, schizophrenia. Twin studies to separate genetic vs environmental contributions. Heritability estimates.",
        "Chromosomal abnormalities": "Numerical: trisomy 21 (Down), trisomy 18 (Edwards), trisomy 13 (Patau), Turner (45,X), Klinefelter (47,XXY). Structural: deletions (5p- = cri du chat), duplications, inversions, translocations (Philadelphia chromosome). Karyotyping and FISH.",
        "Population genetics and Hardy-Weinberg principle": "p² + 2pq + q² = 1 (genotype frequencies). Conditions for H-W equilibrium: large population, no selection, no mutation, random mating, no migration. Carrier frequency calculation — clinically essential for genetic counseling.",
        "Introduction to genomics and proteomics": "Human genome project. SNPs, GWAS. Transcriptomics (gene expression profiling). Proteomics (protein identification and quantification). Pharmacogenomics: how genetic variation affects drug response.",
        "Evolution and human genetic diversity": "Natural selection, genetic drift, gene flow. Genetic variation as the basis for disease susceptibility. HLA diversity and transplant compatibility. Evolution of antibiotic resistance."
      },
      diseases: [
        "Cancer — cell cycle dysregulation (Rb, p53 mutations)",
        "Down syndrome — Trisomy 21 (nondisjunction)",
        "Turner syndrome — 45,X (monosomy X)",
        "Cystic fibrosis — CFTR gene mutation (autosomal recessive)",
        "Sickle cell — point mutation in β-globin gene",
        "Xeroderma pigmentosum — DNA repair defect",
        "Familial hypercholesterolemia — LDL receptor mutations",
        "Huntington disease — trinucleotide repeat (CAG)"
      ],
      highYieldFacts: [
        "The human genome has ~20,000-25,000 protein-coding genes (much less than expected)",
        "p53 is mutated in >50% of all cancers — 'guardian of the genome'",
        "Telomeres shorten with each cell division — telomerase reactivation enables cancer immortality",
        "Mitosis produces identical cells (2n → 2n); meiosis produces gametes (2n → n)",
        "Hardy-Weinberg: if carrier frequency is 1/50, disease frequency = (1/50)² = 1/2500",
        "X-linked recessive: mainly affects males, carrier mothers, no father-to-son transmission"
      ],
      mnemonics: [
        { term: "Mitosis phases", mnemonic: "PMAT: Prophase, Metaphase, Anaphase, Telophase" },
        { term: "Stop codons", mnemonic: "UAA = 'U Are Away', UAG = 'U Are Gone', UGA = 'U Go Away'" },
        { term: "Trisomy syndromes", mnemonic: "T13 = Patau (heart, brain, palate), T18 = Edwards (clenched hands), T21 = Down (intellectual disability)" },
        { term: "Hallmarks of cancer", mnemonic: "6 Hallmarks: Self-sufficiency in growth signals, Insensitivity to anti-growth signals, Evading apoptosis, Limitless replicative potential, Sustained angiogenesis, Tissue invasion/metastasis" }
      ],
      practicalSkills: [
        "Analyze pedigrees and calculate genetic risks",
        "Perform karyotyping from chromosome images",
        "Interpret Hardy-Weinberg problems",
        "Identify cell division stages under microscopy",
        "Use bioinformatics tools to search基因 sequences"
      ],
      clinicalCorrelation: "Genetics is revolutionizing medicine — from pharmacogenomics (tailoring drug doses based on your genes) to cancer genomics (targeted therapies for specific mutations). Understanding cell biology explains why chemotherapy works (targeting dividing cells) and why it has side effects (affecting normal dividing cells too).",
      studyTips: [
        "Draw Punnett squares for every genetics problem — don't try to do them in your head",
        "Make comparison tables for mitosis vs meiosis — this is always tested",
        "Practice pedigree analysis problems extensively",
        "Link cell biology concepts to diseases — context makes memory sticky",
        "Focus on the clinical significance of every mechanism"
      ],
      onlineResources: [
        { name: "Khan Academy Genetics", description: "Clear video explanations of all genetics topics" },
        { name: "NHGRI Genomics Education", description: "Genomics and precision medicine resources" },
        { name: "Nature Scitable", description: "Free genetics and cell biology education" }
      ],
      keyTextbooks: [
        "Molecular Biology of the Cell (Alberts)",
        "Thompson & Thompson Genetics in Medicine",
        "Lodish Molecular Cell Biology",
        "Rosenberg's Molecular and Genetic Basis of Neurological and Behavioral Disease"
      ],
      prerequisites: [],
      relatedSubjects: ["medical-chemistry", "genetics", "biochemistry", "pathology"],
      examFormat: "Written exam (MCQ + problem-solving: genetics calculations, pedigree analysis)",
      color: "#2ECC71"
    },

    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "medical-physics",
      name: "Medical Physics",
      nameLatin: "Physica Medica",
      semester: 1,
      credits: 4,
      hours: { lecture: 30, practice: 20, lab: 10 },
      professor: "",
      difficulty: 2,
      weeklyStudyHours: 4,
      whyItMatters: "Physics underpins every medical imaging modality (X-ray, CT, MRI, ultrasound) and radiation therapy. Understanding fluid dynamics explains blood pressure. Understanding electricity explains the ECG.",
      description: "Physics principles relevant to medicine: mechanics, fluid dynamics, thermodynamics, optics, and introduction to radiation physics and medical imaging. The most conceptual Year 1 subject — less memorization, more understanding.",
      topics: [
        "Mechanics: force, motion, equilibrium",
        "Biomechanics: lever systems in the body",
        "Fluid dynamics: blood flow, pressure",
        "Thermodynamics: heat transfer, body temperature regulation",
        "Waves and sound: ultrasound physics",
        "Optics: light, lenses, the eye",
        "Electricity and circuits: bioelectricity",
        "Electromagnetic radiation",
        "Introduction to radiation and dosimetry",
        "Physics of medical imaging (X-ray, CT, MRI basics)"
      ],
      topicDetails: {
        "Mechanics: force, motion, equilibrium": "Newton's laws applied to biological systems. Forces on joints, muscle mechanics. Equilibrium conditions — why balance matters in orthopedics.",
        "Biomechanics: lever systems in the body": "Three lever classes: first (atlanto-occipital joint), second (ankle during tiptoe), third (elbow flexion). Mechanical advantage. Why most body levers are third-class (speed over force). Clinical: prosthetic design, orthopedic implants.",
        "Fluid dynamics: blood flow, pressure": "Poiseuille's law: flow ∝ r⁴ (small radius changes = huge pressure changes — atherosclerosis relevance). Bernoulli's principle in cardiac murmurs. Laminar vs turbulent flow (Reynolds number). Blood viscosity. Clinical: hypertension, stenosis hemodynamics.",
        "Thermodynamics: heat transfer, body temperature regulation": "First law of thermodynamics. Heat transfer: conduction, convection, radiation, evaporation. Body core temperature ~37°C. Fever mechanisms (pyrogens → PGE2 → hypothalamus). Hypothermia and hyperthermia management.",
        "Waves and sound: ultrasound physics": "Longitudinal waves, frequency, wavelength, amplitude. Reflection at tissue interfaces (acoustic impedance). Doppler effect → blood flow measurement. Ultrasound imaging: piezoelectric crystals, resolution vs penetration (frequency trade-off). Clinical: obstetric ultrasound, echocardiography, Doppler.",
        "Optics: light, lenses, the eye": "Reflection, refraction, Snell's law. Lens equation: 1/f = 1/do + 1/di. The eye as optical instrument: cornea (main refraction), lens (accommodation). Myopia (concave lens correction), hyperopia (convex lens). Presbyopia. Accommodation range decreases with age.",
        "Electricity and circuits: bioelectricity": "Ohm's law: V = IR. Series and parallel circuits. Membrane potential: Nernst equation, Goldman equation. Action potential generation. ECG basics: dipole vectors, lead configurations. Clinical: defibrillation (energy delivery), pacemakers.",
        "Electromagnetic radiation": "EM spectrum: radio waves → microwave → infrared → visible → UV → X-ray → gamma. Ionizing vs non-ionizing. Photoelectric effect, Compton scattering (how X-rays interact with tissue). Inverse square law for radiation dose.",
        "Introduction to radiation and dosimetry": "Absorbed dose (Gray), equivalent dose (Sievert), effective dose. Radiation weighting factors. ALARA principle (As Low As Reasonably Achievable). Biological effects: deterministic (dose-dependent, e.g., skin burns) vs stochastic (probability-dependent, e.g., cancer risk).",
        "Physics of medical imaging (X-ray, CT, MRI basics)": "X-ray: differential absorption by tissue density (bone = white, air = black). CT: multiple X-ray projections → reconstruction. MRI: hydrogen proton alignment in magnetic field, T1/T2 relaxation, RF pulse excitation. Ultrasound: echo reflection. PET: positron emission and coincidence detection."
      },
      diseases: [
        "Atherosclerosis — Poiseuille's law explains how small stenosis increases resistance dramatically",
        "Hypertension — fluid dynamics of blood pressure",
        "Radiation-induced cancer — stochastic effect of ionizing radiation",
        "Cataracts — UV radiation damage to lens proteins",
        "Hearing loss — damage to hair cells from loud sounds"
      ],
      highYieldFacts: [
        "Poiseuille's law: flow ∝ r⁴ — halving the vessel radius reduces flow by 16x!",
        "The eye's refractive power is ~60 diopters (cornea contributes ~40D, lens ~20D)",
        "MRI uses no ionizing radiation — big advantage over CT",
        "X-ray image density: bone = white (radiopaque), air = black (radiolucent)",
        "The ALARA principle: keep radiation exposure As Low As Reasonably Achievable",
        "ECG measures electrical activity (voltage over time), not mechanical contraction"
      ],
      mnemonics: [
        { term: "EM spectrum order", mnemonic: "Raging Martians Invaded Venus Using X-ray Guns (Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma)" },
        { term: "X-ray image densities", mnemonic: "Air is Black, Fat is Dark, Water is Gray, Bone is White (ABDW from black to white)" },
        { term: "MRI weighting", mnemonic: "T1 = 'fat is bright' (anatomy), T2 = 'water is bright' (pathology/edema)" },
        { term: "Lever classes", mnemonic: "1st = pivot in middle (seesaw), 2nd = load in middle (wheelbarrow), 3rd = effort in middle (fishing rod/arm)" }
      ],
      practicalSkills: [
        "Calculate radiation doses and safety parameters",
        "Interpret basic physics measurements (flow, pressure, temperature)",
        "Apply lens equations to ophthalmic calculations",
        "Understand ECG lead configurations and vector analysis",
        "Use ultrasound machines in basic scanning mode"
      ],
      clinicalCorrelation: "Every time you order an X-ray, CT, or MRI, you're applying medical physics. Understanding radiation dosimetry keeps your patients safe. Understanding fluid dynamics helps you manage heart failure. Understanding electrical circuits is essential for ECG interpretation and defibrillation safety.",
      studyTips: [
        "Focus on conceptual understanding, not mathematical derivation",
        "Draw diagrams for every concept — physics is visual",
        "Link each physics concept to a clinical application immediately",
        "Practice calculations (dose, lens equation, Ohm's law) — they appear on exams",
        "This is the lowest-difficulty Year 1 subject — use it to build study confidence"
      ],
      onlineResources: [
        { name: "Khan Academy Physics", description: "Clear video explanations of all physics concepts" },
        { name: "Radiology Café", description: "Medical imaging physics explained clinically" },
        { name: "Radiation Dosimetry (IAEA)", description: "Free online course on radiation physics" }
      ],
      keyTextbooks: [
        "Bushberg — The Essential Physics of Medical Imaging",
        "Hall & Giaccia — Radiobiology for the Radiologist",
        "Tortora & Derrickson — Principles of Anatomy and Physiology (physics sections)"
      ],
      prerequisites: [],
      relatedSubjects: ["radiology", "medical-chemistry", "physiology"],
      examFormat: "Written exam (MCQ + problem-solving calculations)",
      color: "#3498DB"
    },

    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "medical-latin",
      name: "Medical Latin and Terminology",
      nameLatin: "Latina Medica et Terminologia",
      semester: 1,
      credits: 3,
      hours: { lecture: 30, practice: 20 },
      professor: "",
      difficulty: 2,
      weeklyStudyHours: 3,
      whyItMatters: "Every drug name, disease name, procedure, and anatomical term uses Latin/Greek roots. This subject gives you the decoder ring for all medical language — and you'll use it every single day of your career.",
      description: "Latin language fundamentals for medical terminology. Grammar, vocabulary, and construction of medical terms used in clinical practice. You will learn to read Latin prescriptions, understand international nomenclature, and decode complex medical terms from their roots.",
      topics: [
        "Latin grammar basics: nouns, adjectives, verbs",
        "Medical nomenclature systems",
        "Anatomical terminology in Latin",
        "Pharmacological nomenclature",
        "Disease naming conventions",
        "Latin in prescriptions and medical records",
        "Medical abbreviations and eponyms",
        "Etymology of common medical terms"
      ],
      topicDetails: {
        "Latin grammar basics: nouns, adjectives, verbs": "Latin noun declensions (1st-5th), cases (nominative, genitive, dative, accusative, ablative, vocative). Adjective agreement. Common verb forms. This grammar knowledge lets you understand WHY medical terms are formed the way they are.",
        "Medical nomenclature systems": "International Anatomical Terminologia Anatomica (TA). Pharmacological INN (International Nonproprietary Names). ICD coding for diseases. How standardized naming enables international medical communication.",
        "Anatomical terminology in Latin": "Directional terms, body regions, muscle names (often describe action, shape, or location). How compound terms work: e.g., 'sternocleidomastoideus' = sternum + cleido (clavicle) + mastoid + -eus (relating to). Understanding these compounds lets you decode ANY anatomical term.",
        "Pharmacological nomenclature": "Drug naming conventions: chemical name, generic name (INN), brand name. Suffixes reveal drug class: -statin (HMG-CoA reductase inhibitor), -pril (ACE inhibitor), -olol (beta-blocker), -mab (monoclonal antibody), -azole (antifungal). Learning these suffixes predicts drug mechanisms.",
        "Disease naming conventions": "Disease terms: -itis (inflammation), -osis (condition), -emia (blood condition), -uria (urine condition), -algia (pain), -dynia (pain), -oma (tumor), -plegia (paralysis), -stenosis (narrowing), -megaly (enlargement). Greek vs Latin prefixes and when each is used.",
        "Latin in prescriptions and medical records": "Abbreviations: p.o. (per os = by mouth), i.v. (intravenous), i.m. (intramuscular), s.c. (subcutaneous), b.i.d. (bis in die = twice daily), t.i.d. (ter in die = three times daily), q.i.d. (quater in die = four times daily), prn (pro re nata = as needed), a.c. (ante cibum = before meals), p.c. (post cibum = after meals).",
        "Medical abbreviations and eponyms": "Common abbreviations used in clinical settings. Eponyms: diseases named after discoverers (Alzheimer, Parkinson, Hodgkin, Crohn). Why eponyms persist despite being non-descriptive. When to use eponyms vs descriptive names.",
        "Etymology of common medical terms": "Breaking down complex terms: 'hypertension' (hyper = over, tension = pressure), 'gastroenteritis' (gastro = stomach, enter = intestine, -itis = inflammation), 'cholecystectomy' (chol = bile, cyst = bladder, -ectomy = removal). Building vocabulary through root analysis."
      },
      diseases: [],
      highYieldFacts: [
        "The suffix '-ectomy' means surgical removal, '-ostomy' means creating an opening, '-plasty' means surgical repair",
        "'Hypo-' means under/below, 'Hyper-' means over/above, 'Dys-' means difficult/painful/abnormal",
        "Prescription abbreviations are Latin: p.o., i.v., b.i.d., t.i.d., a.c., p.c., prn",
        "Drug class can be predicted from suffix: -statin, -pril, -olol, -mab, -azole, -sartan",
        "'-itis' always means inflammation, '-osis' means a condition or process",
        "Understanding roots lets you decode terms you've never seen: 'retroperitoneal' = retro (behind) + peritoneum"
      ],
      mnemonics: [
        { term: "Prescription timing", mnemonic: "AC = 'Ate nothing' (before meals), PC = 'Plate Cleared' (after meals)" },
        { term: "Drug suffix classes", mnemonic: "STATINs lower cholesterol, PRILs lower BP (ACE), OLOLs slow the heart (beta-blockers), MABs are monoclonal antibodies" },
        { term: "Directional terms", mnemonic: "Anterior = Ventral (front), Posterior = Dorsal (back), Medial = toward midline, Lateral = away from midline" },
        { term: "Latin prepositions in medicine", mnemonic: "IN = into (inject), EX = out of (excise), AD = toward (adductor), AB = away from (abductor)" }
      ],
      practicalSkills: [
        "Write prescriptions using correct Latin abbreviations",
        "Decode complex medical terms from roots, prefixes, and suffixes",
        "Translate Latin medical phrases",
        "Use correct terminology in patient documentation",
        "Read and understand Latin textbook headings"
      ],
      clinicalCorrelation: "When you write a prescription, you write in Latin. When you read an international medical paper, terms are in Latin. When you communicate with doctors from other countries, Latin medical terminology is the common language. Misunderstanding terminology can lead to medication errors.",
      studyTips: [
        "Build a root word dictionary — add new roots every day",
        "Practice writing prescriptions from the very first week",
        "Decompose every new medical term you encounter into its roots",
        "Use flashcards for Latin abbreviations — they must be second nature",
        "This is the easiest Year 1 subject — use it to build momentum"
      ],
      onlineResources: [
        { name: "Medical Terminology (Coursera)", description: "Free course on medical language basics" },
        { name: "MedTerm (App)", description: "Medical terminology flashcard app" },
        { name: "Dorland's Online Dictionary", description: "Complete medical dictionary with etymology" }
      ],
      keyTextbooks: [
        "Medical Terminology for Health Professions",
        "Dorland's Illustrated Medical Dictionary",
        "Medical Latin (Oxford)"
      ],
      prerequisites: [],
      relatedSubjects: ["pharmacology", "internal-medicine", "propedeutics-internal"],
      examFormat: "Written exam + oral examination (Latin translation, term construction)",
      color: "#9B59B6"
    },

    // ─────────────────────────────────────────────────────────────────────────
    {
      id: "intro-medicine",
      name: "Introduction to Medicine and Communication",
      nameLatin: "Introductio in Medicinam",
      semester: 2,
      credits: 4,
      hours: { lecture: 30, practice: 20 },
      professor: "",
      difficulty: 1,
      weeklyStudyHours: 3,
      whyItMatters: "This subject teaches you how to be a doctor, not just know medicine. Communication skills, ethics, and professional identity formation are what separate good doctors from great ones.",
      description: "Overview of the medical profession, history of medicine, medical ethics introduction, and development of professional communication skills. The most humanistic subject in Year 1 — it's about who you're becoming.",
      topics: [
        "History of medicine: ancient to modern",
        "The medical profession and society",
        "Physician-patient relationship",
        "Communication skills: history taking basics",
        "Medical ethics: introduction and principles",
        "Bosnian healthcare system overview",
        "Medical documentation basics",
        "Evidence-based medicine: introduction",
        "Professional development and lifelong learning"
      ],
      topicDetails: {
        "History of medicine: ancient to modern": "Hippocrates (humoral theory, Hippocratic oath), Galen (Roman era anatomy from animals), Avicenna (Canon of Medicine — Islamic golden age), Paracelsus (chemical medicine), Vesalius (corrected Galen's anatomy), Harvey (blood circulation), Jenner (vaccination), Pasteur (germ theory), Fleming (penicillin). Timeline of major discoveries.",
        "The medical profession and society": "Social contract of medicine. Professional autonomy vs accountability. The physician's role in society: healer, advocate, researcher, teacher. Medical professionalism: integrity, compassion, dedication. Challenges: burnout, moral distress, healthcare inequality.",
        "Physician-patient relationship": "The therapeutic relationship as foundation of care. Trust, empathy, boundaries. The four models: paternalistic, informative, interpretive, shared decision-making. Cultural sensitivity in BiH (Bosniak, Croat, Serb populations). Breaking bad news frameworks (SPIKES protocol).",
        "Communication skills: history taking basics": "The medical interview structure: opening, open questions, focused questions, clarification, summarizing, closing. Active listening. Non-verbal communication. Eliciting the patient's agenda. The Calgary-Cambridge model. Practicing with standardized patients.",
        "Medical ethics: introduction and principles": "Four principles (Beauchamp & Childress): autonomy, beneficence, non-maleficence, justice. Applying principles to real cases. Informed consent requirements. Confidentiality. Introduction to end-of-life ethics.",
        "Bosnian healthcare system overview": "Structure: primary care (domovi zdravlja), secondary (regional hospitals), tertiary (clinical centers). Health Insurance Fund (ZZO). Referral system. Public vs private healthcare. Current challenges: brain drain, aging population, war legacy infrastructure.",
        "Medical documentation basics": "Patient record structure. Types: admission note, progress note (SOAP format), discharge summary, referral letter. Legal importance of documentation. Electronic health records introduction.",
        "Evidence-based medicine: introduction": "What is EBM? Three pillars: best evidence, clinical expertise, patient values. Levels of evidence (systematic reviews > RCTs > cohort > case-control > case reports). How to read a medical paper abstract. Introduction to PubMed.",
        "Professional development and lifelong learning": "Continuing medical education (CME) requirements. Medical specialization paths in BiH. Research in medicine. Teaching as a physician. Work-life balance in medicine."
      },
      diseases: [],
      highYieldFacts: [
        "The Hippocratic Oath established ethical medicine over 2,400 years ago — core principles still apply",
        "SOAP notes: Subjective (patient says), Objective (doctor finds), Assessment (diagnosis), Plan (treatment)",
        "The four ethical principles: autonomy (patient choice), beneficence (do good), non-maleficence (do no harm), justice (fair distribution)",
        "Breaking bad news: SPIKES protocol (Setting, Perception, Invitation, Knowledge, Emotions, Summary)",
        "Bosnian healthcare system: three levels — primary (domovi zdravlja), secondary (bolnice), tertiary (klinički centri)"
      ],
      mnemonics: [
        { term: "SOAP note", mnemonic: "Subjective (what patient says) → Objective (what you find) → Assessment (your diagnosis) → Plan (what you'll do)" },
        { term: "SPIKES protocol", mnemonic: "Setting, Perception, Invitation, Knowledge, Emotions, Strategy/Summary" },
        { term: "Four ethical principles", mnemonic: "ABNJ: Autonomy, Beneficence, Non-maleficence, Justice" }
      ],
      practicalSkills: [
        "Conduct a basic patient interview using open-ended questions",
        "Write a SOAP note",
        "Break bad news using the SPIKES protocol",
        "Navigate the Bosnian healthcare referral system",
        "Search PubMed for medical literature"
      ],
      clinicalCorrelation: "This is where medicine becomes personal. Every patient you'll ever see will test your communication skills. Studies show that 80% of diagnostic information comes from the history alone — before any examination or test. Poor communication leads to misdiagnosis, malpractice suits, and patient dissatisfaction.",
      studyTips: [
        "Practice patient interviews with classmates — role-play different scenarios",
        "Watch videos of doctor-patient interactions and note communication techniques",
        "This subject is mostly practical — attend every practice session",
        "Read case studies and practice forming SOAP notes",
        "Reflect on your own experiences as a patient — what worked and what didn't"
      ],
      onlineResources: [
        { name: "Osmosis (YouTube)", description: "Medical education videos with great communication scenarios" },
        { name: "Stanford Medicine 25", description: "Clinical skills and bedside manner" },
        { name: "Coursera: Communication in Healthcare", description: "Free online course on clinical communication" }
      ],
      keyTextbooks: [
        "Bates' Guide to Physical Examination (communication chapters)",
        "Medical Ethics (Beauchamp & Childress)",
        "MacLeod's Clinical Examination (introduction)",
        "The Medical Interview (Silverman)"
      ],
      prerequisites: [],
      relatedSubjects: ["propedeutics-internal", "medical-ethics", "medical-psychology"],
      examFormat: "Written exam + communication skills assessment (standardized patient encounter)",
      color: "#1ABC9C"
    }
  ]
};
