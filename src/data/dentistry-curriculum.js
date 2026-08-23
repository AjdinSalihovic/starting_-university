// ═══════════════════════════════════════════════════════════════════════════════
// Dentistry — 5-Year Integrated Master Program
// Inspired by University of Sarajevo, Faculty of Dentistry
// 300 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const DENTISTRY_CURRICULUM = {
  1: {
    title: "Foundational Sciences",
    subtitle: "Year 1 — Biology, Chemistry & Basic Medical Sciences",
    description: "Build the scientific foundations of dentistry — biology, chemistry, anatomy, and histology that every dental professional must master.",
    credits: 60,
    survivalTips: [
      "Anatomy is the most time-consuming subject — start early, use atlases daily",
      "Histology requires visual memorization — practice identifying tissues under microscope",
      "Dental anatomy starts here — learn tooth morphology from day one",
      "Form study groups of 4-5 people — dental school is a team effort",
      "Buy or borrow good atlases — Netter's and Sobotta's are essential"
    ],
    subjects: [
      {
        id: "general-biology-dent",
        name: "General Biology",
        nameLatin: "Biologia Generalis",
        semester: 1,
        credits: 5,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 6,
        description: "Cell structure, metabolism, genetics fundamentals, microbiology basics, and biological diversity — the biological foundation for dentistry.",
        whyItMatters: "Understanding cell biology is essential for oral pathology, wound healing, and tissue regeneration in dental practice.",
        examFormat: "Written exam (50%) + Lab reports (25%) + Oral exam (25%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Cell structure and organelles",
          "Cell membrane and transport",
          "Enzymes and metabolism",
          "DNA, RNA, and protein synthesis",
          "Cell division — mitosis and meiosis",
          "Microbiology basics",
          "Oral microbiome introduction",
          "Immune system fundamentals",
          "Tissue healing and regeneration",
          "Biological diversity"
        ],
        keyConcepts: [
          "Cell biology underpins wound healing and tissue regeneration",
          "Oral microbiome composition affects dental caries and periodontal disease",
          "Immune response determines infection susceptibility",
          "Epithelial cell renewal is critical for oral mucosa health",
          "Genetic factors influence tooth development and eruption"
        ],
        highYieldFacts: [
          "The oral cavity hosts 700+ bacterial species",
          "Streptococcus mutans is the primary cariogenic bacterium",
          "Periodontal disease involves complex biofilm communities",
          "Wound healing: inflammation → proliferation → remodeling",
          "Tooth enamel is the hardest tissue in the human body"
        ],
        mnemonics: [
          { term: "Cell Organelles", mnemonic: "Nucleus = DNA storage. Mitochondria = ATP factory. Ribosome = protein maker. ER = protein/lipid factory. Golgi = packaging center" },
          { term: "Oral Pathogens", mnemonic: "S. mutans = caries. P. gingivalis = periodontitis. C. albicans = thrush. HSV = cold sores" }
        ],
        studyTips: [
          "Draw cell diagrams from memory — test yourself",
          "Connect biology to oral health and disease",
          "Study the oral microbiome — it's a hot research area",
          "Use microscopy for tissue identification practice"
        ],
        keyTextbooks: [
          "Campbell Biology (Urry, Cain)",
          "Oral Biology (Nanci)",
          "Ten Cate's Oral Histology (Nanci)"
        ],
        onlineResources: [
          { name: "Khan Academy Biology", url: "https://www.khanacademy.org/science/biology", description: "Free biology video lessons" },
          { name: "Dental Notebooks", url: "https://www.dentalnotebooks.com/", description: "Dental science learning resources" }
        ],
        prerequisites: [],
        relatedSubjects: ["histology-dent", "oral-biology"]
      },
      {
        id: "general-chemistry-dent",
        name: "General Chemistry",
        nameLatin: "Chimia Generalis",
        semester: 1,
        credits: 5,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Atomic structure, chemical bonding, solutions, thermochemistry, and electrochemistry — the chemical foundation for dental materials and pharmacology.",
        whyItMatters: "Chemistry underpins dental materials science (composites, cements, alloys), oral biochemistry, and pharmacology.",
        examFormat: "Written exam (60%) + Lab work (25%) + Problem sets (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Atomic structure and bonding",
          "Chemical reactions and stoichiometry",
          "Solutions and concentration",
          "Acids, bases, and buffers",
          "pH and buffer systems in saliva",
          "Thermochemistry",
          "Electrochemistry",
          "Corrosion science",
          "Polymers and composites chemistry",
          "Introduction to dental materials chemistry"
        ],
        keyConcepts: [
          "Buffer systems maintain oral pH — prevents enamel demineralization",
          "Corrosion science explains dental amalgam and alloy behavior",
          "Polymer chemistry underpins composite restorations",
          "pH below 5.5 causes enamel demineralization (caries threshold)",
          "Electrochemistry explains galvanic couples in the mouth"
        ],
        highYieldFacts: [
          "Enamel demineralization begins at pH < 5.5",
          "Saliva pH: 6.2-7.4 (buffered by bicarbonate and phosphate systems)",
          "Dental amalgam: Ag-Sn-Cu-Hg alloy",
          "Composite resins: bis-GMA monomer + silica filler particles",
          "Glass ionomer cement: fluoride release + chemical bonding to tooth"
        ],
        mnemonics: [
          { term: "Caries Process", mnemonic: "Sugar → Acid (S. mutans metabolism) → Demineralization (pH<5.5) → Cavity. REVERSAL: Fluoride + Saliva → Remineralization" },
          { term: "Dental Materials", mnemonic: "AMALGAM = metallic (mercury alloy). COMPOSITE = resin + glass filler. GLASS IONOMER = fluoride-releasing cement. CERAMIC = porcelain-like" }
        ],
        studyTips: [
          "Connect every chemistry concept to a dental application",
          "Master pH and buffer calculations — they appear in every dental course",
          "Study the chemistry of dental materials",
          "Practice solution and concentration calculations"
        ],
        keyTextbooks: [
          "Chemistry for Dental Students (Avery)",
          "Chemistry: The Central Science (Brown, LeMay)",
          "Phillips' Science of Dental Materials (Anusavice)"
        ],
        onlineResources: [
          { name: "Khan Academy Chemistry", url: "https://www.khanacademy.org/science/chemistry", description: "Free chemistry video lessons" },
          { name: "Dental Materials Science", url: "https://www.dentistryiq.com/", description: "Dental materials and technology resources" }
        ],
        prerequisites: [],
        relatedSubjects: ["dental-materials", "oral-biochemistry"]
      },
      {
        id: "math-dent",
        name: "Mathematics & Biostatistics",
        nameLatin: "Mathematica et Biostatistica",
        semester: 1,
        credits: 3,
        color: "#8a6cc8",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Basic mathematics, biostatistics, and research methodology for dental sciences.",
        whyItMatters: "Statistics validates clinical research. Understanding evidence-based dentistry requires statistical literacy.",
        examFormat: "Written exam (70%) + Problem sets (30%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Descriptive statistics",
          "Normal distribution",
          "Confidence intervals",
          "Hypothesis testing — t-tests, chi-square",
          "Correlation and regression",
          "Evidence-based dentistry concepts",
          "Research methodology basics",
          "Study design — RCT, cohort, case-control"
        ],
        keyConcepts: [
          "Evidence-based dentistry integrates research with clinical expertise",
          "RCTs provide the highest level of clinical evidence",
          "Statistical significance validates treatment outcomes",
          "Sample size calculation ensures study validity",
          "Confidence intervals quantify result precision"
        ],
        highYieldFacts: [
          "p-value < 0.05 = statistically significant",
          "RCT = gold standard for treatment evaluation",
          "Confidence interval: 95% CI means 95% confident true value is within range",
          "NNT (Number Needed to Treat) = clinical significance measure",
          "Systematic reviews provide highest evidence level"
        ],
        studyTips: [
          "Practice statistical calculations with dental research data",
          "Read dental journals to see statistics in practice",
          "Learn to interpret clinical trial results",
          "Understand p-values, confidence intervals, and effect sizes"
        ],
        keyTextbooks: [
          "Biostatistics for Dental Research (Lynch)",
          "Evidence-Based Dentistry (Richards, Kjelleby)",
          "Fundamentals of Biostatistics (Rosner)"
        ],
        onlineResources: [
          { name: "Khan Academy Statistics", url: "https://www.khanacademy.org/math/statistics-probability", description: "Statistics video lessons" },
          { name: "EBD", url: "https://www.cochrane.org/", description: "Cochrane systematic reviews — evidence-based healthcare" }
        ],
        apps: [],
        prerequisites: [],
        relatedSubjects: []
      },
      {
        id: "anatomy-dent-1",
        name: "General & Dental Anatomy I",
        nameLatin: "Anatomia Generalis et Dentalis I",
        semester: 2,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "Head and neck anatomy — bones, muscles, nerves, blood supply, lymphatics, and topographic anatomy relevant to dental practice.",
        whyItMatters: "Head and neck anatomy is the foundation of oral surgery, implant placement, local anesthesia, and understanding pain referral patterns.",
        examFormat: "Written exam (40%) + Practical exam (50%) + Oral exam (10%)",
        hours: { lecture: 3, practice: 2, lab: 4 },
        topics: [
          "Skull bones — cranial and facial",
          "TMJ anatomy and function",
          "Muscles of mastication",
          "Facial expression muscles",
          "Blood supply — carotid system, facial artery",
          "Venous drainage of the head and neck",
          "Innervation — trigeminal nerve (V1, V2, V3)",
          "Facial nerve (CN VII) — branches",
          "Lymphatic drainage of the oral cavity",
          "Fascial spaces of the head and neck"
        ],
        keyConcepts: [
          "Trigeminal nerve provides all dental sensation",
          "Inferior alveolar nerve block is the most common dental injection",
          "Fascial spaces determine spread of dental infections",
          "TMJ anatomy is critical for occlusal and TMD treatment",
          "Blood supply determines healing potential of oral tissues"
        ],
        highYieldFacts: [
          "Trigeminal nerve (CN V): V1 ophthalmic, V2 maxillary, V3 mandibular",
          "Inferior alveolar nerve enters the mandibular foramen",
          "Mental nerve exits the mental foramen (anterior to premolars)",
          "TMJ: condyle + disc + temporal articular surface",
          "Fascial space infections: Ludwig's angina can be life-threatening"
        ],
        mnemonics: [
          { term: "Trigeminal Branches", mnemonic: "V1 = Ophthalmic (forehead, eye). V2 = Maxillary (cheek, upper teeth). V3 = Mandibular (lower teeth, tongue)" },
          { term: "Inferior Alveolar Block", mnemonic: "Landmarks: coronoid notch, pterygomandibular raphe, occlusal plane. Needle enters: between medial and lateral pterygoid muscles" },
          { term: "Facial Nerve (CN VII)", mnemonic: "Two facialites sausage — Temporal, Zygomatic, Buccal, Mandibular, Cervical (T-Z-B-M-C)" }
        ],
        studyTips: [
          "Use 3D anatomy apps for visualization",
          "Practice on cadaver specimens or skull models",
          "Label diagrams repeatedly — spatial memory builds with repetition",
          "Study injection techniques with anatomical landmarks",
          "Draw nerve pathways from memory"
        ],
        keyTextbooks: [
          "Netter's Atlas of Human Anatomy",
          "Gray's Anatomy for Students (Drake)",
          "Head, Neck, and Dental Anatomy (Wheeler)"
        ],
        onlineResources: [
          { name: "Kenhub", url: "https://www.kenhub.com/", description: "Anatomy tutorials and quizzes" },
          { name: "Dental Anatomy", url: "https://www.youtube.com/results?search_query=dental+anatomy+head+neck", description: "Dental anatomy video tutorials" }
        ],
        apps: [
          { name: "Complete Anatomy", platform: "Android/iOS", price: "Paid", description: "3D interactive anatomy atlas" }
        ],
        prerequisites: [],
        relatedSubjects: ["histology-dent", "oral-surgery-1", "local-anesthesia"]
      },
      {
        id: "histology-dent",
        name: "Histology & Oral Histology",
        nameLatin: "Histologia et Histologia Oralis",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "General histology of tissues and specialized oral histology — tooth development, periodontium, oral mucosa, and salivary glands.",
        whyItMatters: "Oral histology explains tooth structure, periodontal attachment, and tissue responses to dental materials and procedures.",
        examFormat: "Written exam (40%) + Microscopy practical (50%) + Oral exam (10%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Epithelial tissue classification",
          "Connective tissue types",
          "Muscle tissue",
          "Nervous tissue",
          "Tooth development — amelogenesis, dentinogenesis",
          "Tooth structure — enamel, dentin, cementum, pulp",
          "Periodontium — gingiva, PDL, alveolar bone, cementum",
          "Oral mucosa types",
          "Salivary gland histology",
          "TMJ tissue structure"
        ],
        keyConcepts: [
          "Enamel is acellular — cannot regenerate after formation",
          "Dentin contains tubules — sensitivity and bonding occur through them",
          "Periodontal ligament connects tooth to alveolar bone",
          "Oral mucosa varies by region (masticatory, lining, specialized)",
          "Salivary glands produce saliva essential for oral health"
        ],
        highYieldFacts: [
          "Enamel: 96% mineral (hydroxyapatite), hardest tissue in body",
          "Dentin: 70% mineral, contains odontoblast processes in tubules",
          "Cementum: covers root surface, site of PDL attachment",
          "Pulp: connective tissue with blood vessels and nerves",
          "PDL width: ~0.15-0.38 mm — absorbs masticatory forces"
        ],
        mnemonics: [
          { term: "Tooth Layers (outside in)", mnemonic: "ENAMEL (outer crown) → DENTIN (bulk) → PULP (center). On root: CEMENTUM (outer) → DENTIN → PULP" },
          { term: "Tooth Development", mnemonic: "Dental lamina → Bud → Cap → Bell → Differentiation → Apposition → Maturation. Remember: 'Dental Babies Can Be Developed And Married'" }
        ],
        studyTips: [
          "Practice identifying tissues under the microscope",
          "Make comparison tables for tissue types",
          "Draw tooth structure from memory",
          "Connect histology to clinical procedures",
          "Label histology slides with structures and functions"
        ],
        keyTextbooks: [
          "Ten Cate's Oral Histology (Nanci)",
          "Oral Histology: Development, Structure, and Function (Avery)",
          "Junqueira's Basic Histology (Mescher)"
        ],
        onlineResources: [
          { name: "Histology Guide (Leeds)", url: "https://www.histology.leeds.ac.uk/", description: "Virtual histology microscopy slides" },
          { name: "Dental Histology", url: "https://www.youtube.com/results?search_query=oral+histology+tooth+structure", description: "Oral histology video tutorials" }
        ],
        apps: [
          { name: "Complete Anatomy", platform: "Android/iOS", price: "Paid", description: "3D tooth structure visualization" }
        ],
        prerequisites: [],
        relatedSubjects: ["anatomy-dent-1", "dental-materials", "oral-pathology-1"]
      },
      {
        id: "oral-biology",
        name: "Oral Biology",
        nameLatin: "Biologia Oralis",
        semester: 2,
        credits: 4,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Oral microbiology, salivary science, dental caries process, periodontal disease mechanisms, and oral mucosal defense systems.",
        whyItMatters: "Oral biology explains WHY dental diseases occur — understanding caries and periodontal disease mechanisms is essential for prevention and treatment.",
        examFormat: "Written exam (60%) + Lab work (25%) + Presentation (15%)",
        hours: { lecture: 3, practice: 2, lab: 1 },
        topics: [
          "Oral microbiome composition",
          "Dental caries — etiology and pathogenesis",
          "Biofilm formation on teeth",
          "Periodontal disease — gingivitis to periodontitis",
          "Saliva composition and functions",
          "Salivary gland physiology",
          "Oral mucosal immune defense",
          "Tooth eruption and development",
          "Occlusion development",
          "Oral manifestation of systemic diseases"
        ],
        keyConcepts: [
          "Caries is a biofilm-mediated disease driven by sugar metabolism",
          "Periodontal disease involves host immune response to bacterial biofilm",
          "Saliva is the primary defense against oral disease",
          "Stephan curve: pH drops after sugar exposure, recovers in 20-40 minutes",
          "Fluoride promotes remineralization and inhibits demineralization"
        ],
        highYieldFacts: [
          "Caries threshold: pH < 5.5 (critical pH for enamel demineralization)",
          "S. mutans produces glucans from sucrose → sticky biofilm",
          "Saliva flow: 0.3-0.5 mL/min (unstimulated), 1-2 mL/min (stimulated)",
          "Gingivitis is reversible; periodontitis involves bone loss",
          "Fluoride: replaces OH in hydroxyapatite → fluorapatite (more acid-resistant)"
        ],
        mnemonics: [
          { term: "Caries Process", mnemonic: "SUGAR → ACID (bacterial metabolism) → DEMINERALIZATION → CAVITY. Prevention: FLUORIDE + SALIVA + HYGIENE" },
          { term: "Periodontal Breakdown", mnemonic: "Bacterial biofilm → Host immune response → Inflammation → Collagen destruction → Bone loss → Attachment loss" }
        ],
        studyTips: [
          "Understand the ecological plaque hypothesis",
          "Study the Stephan curve and its clinical implications",
          "Learn fluoride mechanisms — it's the most evidence-based prevention",
          "Connect oral microbiome to systemic health",
          "Practice interpreting dental research papers"
        ],
        keyTextbooks: [
          "Oral Biology (Nanci, Boskey)",
          "Cariology (Fejerskov, Kidd)",
          "Clinical Periodontology (Lindhe)"
        ],
        onlineResources: [
          { name: "IADR", url: "https://www.iadr.org/", description: "International Association for Dental Research" },
          { name: "Cochrane Oral Health", url: "https://www.cochrane.org/", description: "Cochrane systematic reviews on oral health" }
        ],
        apps: [],
        prerequisites: ["general-biology-dent"],
        relatedSubjects: ["oral-pathology-1", "periodontology", "operative-dentistry"]
      }
    ]
  },

  2: {
    title: "Pre-Clinical Dental Sciences",
    subtitle: "Year 2 — Dental Anatomy, Materials & Pre-Clinical Skills",
    description: "Master dental anatomy, biomaterials, oral physiology, and pre-clinical laboratory skills — the bridge between basic science and clinical practice.",
    credits: 60,
    survivalTips: [
      "Dental morphology is learned by doing — practice carving teeth daily",
      "Materials science connects chemistry to clinical practice",
      "Pre-clinical lab skills are essential — spend extra time in the phantom head lab",
      "Start developing your manual dexterity early",
      "Study tooth morphology in 3D — use models and digital tools"
    ],
    subjects: [
      {
        id: "dental-anatomy",
        name: "Dental Anatomy & Morphology",
        nameLatin: "Anatomia et Morphologia Dentalis",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Tooth morphology — permanent and primary teeth, occlusion, tooth numbering systems, and dental anatomy for restorative procedures.",
        whyItMatters: "Every dental restoration must replicate natural tooth form. Mastering dental anatomy is essential for esthetic and functional dentistry.",
        examFormat: "Written exam (30%) + Practical exam (60%) + Oral exam (10%)",
        hours: { lecture: 2, practice: 2, lab: 5 },
        topics: [
          "Permanent teeth morphology — all 32 teeth",
          "Primary teeth morphology — 20 teeth",
          "Tooth numbering systems (FDI, Universal)",
          "Tooth surfaces and landmarks",
          "Root morphology and anatomy",
          "Occlusion — Angle's classification",
          "Centric relation and centric occlusion",
          "Lateral and protrusive movements",
          "Dental landmarks for injections",
          "Digital dental anatomy"
        ],
        keyConcepts: [
          "Each tooth has unique morphology that must be replicated in restorations",
          "Occlusion determines how teeth function together",
          "Angle's classification categorizes molar relationships",
          "Dental landmarks guide local anesthesia administration",
          "Tooth morphology affects food deflection and self-cleansing"
        ],
        highYieldFacts: [
          "FDI numbering: upper right = 18, upper left = 28, lower left = 38, lower right = 48",
          "Angle Class I: mesiobuccal cusp of upper 1st molar aligns with buccal groove of lower 1st molar",
          "Enamel rods run perpendicular to the tooth surface",
          "Mandibular canal runs below the premolars — implant danger zone",
          "Cervical line curves: more on lingual than buccal surface"
        ],
        mnemonics: [
          { term: "Tooth Numbering (FDI)", mnemonic: "Upper right: 11-18. Upper left: 21-28. Lower left: 31-38. Lower right: 41-48. First digit = quadrant, second = tooth position" },
          { term: "Angle Classification", mnemonic: "Class I: normal. Class II: retrognathic mandible (overjet). Class III: prognathic mandible (underbite). Remember: '1=Normal, 2=Over, 3=Under'" }
        ],
        studyTips: [
          "Carve teeth in wax — hands-on learning is essential",
          "Study one tooth at a time — learn all surfaces",
          "Use 3D digital models for visualization",
          "Practice articulating teeth on study models",
          "Draw tooth outlines from every angle"
        ],
        keyTextbooks: [
          "Wheeler's Dental Anatomy (Wheeler)",
          "Dental Anatomy: Form and Function (Ash)",
          "Fundamentals of Occlusion (Okeson)"
        ],
        onlineResources: [
          { name: "Dental Anatomy", url: "https://www.youtube.com/results?search_query=dental+anatomy+tooth+morphology", description: "Tooth morphology video tutorials" },
          { name: "FDI World Dental", url: "https://www.fdiworlddental.org/", description: "FDI tooth numbering reference" }
        ],
        apps: [
          { name: "Dental Anatomy 3D", platform: "Android/iOS", price: "Paid", description: "3D tooth anatomy reference" }
        ],
        prerequisites: ["anatomy-dent-1", "histology-dent"],
        relatedSubjects: ["operative-dentistry", "prosthodontics-1", "occlusion"]
      },
      {
        id: "dental-materials",
        name: "Dental Materials Science",
        nameLatin: "Scientia Materialium Dentalium",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Physical and chemical properties of dental materials — metals, ceramics, polymers, composites, cements, and impression materials.",
        whyItMatters: "Every restoration, prosthesis, and appliance is made of materials. Understanding their properties ensures clinical success.",
        examFormat: "Written exam (50%) + Lab testing (30%) + Project (20%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Physical properties of materials — hardness, strength, elasticity",
          "Dental metals and alloys — amalgam, gold, base metals",
          "Composite resins — composition, polymerization, properties",
          "Glass ionomer cements — chemistry and fluoride release",
          "Resin-modified glass ionomers",
          "Impression materials — alginate, silicones",
          "Gypsum products and dies",
          "Waxes and acrylic resins",
          "Bonding agents and adhesives",
          "Ceramics and porcelain"
        ],
        keyConcepts: [
          "Composite polymerization: light-cure, self-cure, dual-cure",
          "Bonding to tooth: etch → prime → bond (total-etch) or self-etch",
          "Amalgam: corrosion concerns, mercury content, alloy phases",
          "Glass ionomer: chemical bond to tooth, fluoride release",
          "Impression accuracy depends on material properties and technique"
        ],
        highYieldFacts: [
          "Composite: 60-80% filler particles by weight (silica, quartz)",
          "Curing light: 450-490 nm wavelength, >400 mW/cm² intensity",
          "Alginate: irreversible hydrocolloid, sets by gelation",
          "PVS (polyvinyl siloxane): addition silicone, most accurate impression",
          "Glass ionomer: fluoride release = anti-cariogenic effect"
        ],
        mnemonics: [
          { term: "Bonding Steps", mnemonic: "ETCH (phosphoric acid 37%) → RINSE → PRIME (adhesive monomer) → BOND (resin) → LIGHT CURE. Self-etch: prime+bond combined, no rinse" },
          { term: "Material Types", mnemonic: "METAL = amalgam, gold. COMPOSITE = resin + filler. GLASS IONOMER = glass + polyacid. CERAMIC = porcelain. CEMENT = zinc phosphate, resin cement" }
        ],
        studyTips: [
          "Practice handling every material in the lab",
          "Study material property data sheets (SDS)",
          "Compare material properties in tables",
          "Understand polymerization chemistry of composites",
          "Practice impression making techniques"
        ],
        keyTextbooks: [
          "Phillips' Science of Dental Materials (Anusavice)",
          "Dental Materials: Properties and Selection (Craig)",
          "Fundamentals of Materials Science (Callister)"
        ],
        onlineResources: [
          { name: "Dental Materials", url: "https://www.dentistryiq.com/materials/", description: "Dental materials news and research" },
          { name: "Williams Dental", url: "https://www.willisdentalgroup.com/", description: "Dental materials manufacturer resources" }
        ],
        apps: [],
        prerequisites: ["general-chemistry-dent"],
        relatedSubjects: ["operative-dentistry", "prosthodontics-1", "endodontics"]
      },
      {
        id: "oral-physiology",
        name: "Oral Physiology",
        nameLatin: "Physiologia Oralis",
        semester: 2,
        credits: 4,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Salivary gland function, mastication physiology, swallowing, speech, taste, TMJ function, and occlusal physiology.",
        whyItMatters: "Understanding normal oral function is essential for diagnosing and treating dysfunction — TMD, xerostomia, dysphagia, and malocclusion.",
        examFormat: "Written exam (60%) + Practical (25%) + Presentation (15%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: [
          "Salivary gland physiology — secretion regulation",
          "Saliva composition and functions",
          "Mastication physiology — muscle coordination",
          "Swallowing — oral, pharyngeal, esophageal phases",
          "Speech and articulation",
          "Taste and smell",
          "TMJ function — disc dynamics",
          "Occlusal contacts and forces",
          "Pain physiology — dental pain pathways",
          "Wound healing in the oral cavity"
        ],
        keyConcepts: [
          "Saliva protects teeth through buffering, remineralization, and antimicrobial action",
          "Swallowing involves coordinated muscle activity across three phases",
          "TMJ function depends on disc-condyle relationship",
          "Masticatory forces can reach 70-150 N in molar region",
          "Dental pain travels via trigeminal nerve pathways"
        ],
        highYieldFacts: [
          "Dry mouth (xerostomia): unstimulated flow < 0.1 mL/min",
          "Parotid gland: serous secretion, primary stimulated saliva",
          "Submandibular gland: mixed secretion, primary unstimulated saliva",
          "Swallowing: 600+ muscles coordinate in < 2 seconds",
          "Normal occlusal forces: 50-100 N (incisors), 200-500 N (molars)"
        ],
        mnemonics: [
          { term: "Salivary Glands", mnemonic: "PAROTID = serous (clear, watery). SUBMANDIBULAR = mixed. SUBLINGUAL = mucous (thick). Remember: 'PSM' = Parotid Salivary, SubMucous" },
          { term: "Swallowing Phases", mnemonic: "ORAL (voluntary, tongue pushes). PHARYNGEAL (involuntary, epiglottis protects). ESOPHAGEAL (peristalsis to stomach)" }
        ],
        studyTips: [
          "Study salivary gland histology alongside physiology",
          "Practice measuring salivary flow rates",
          "Understand occlusal concepts before prosthodontics",
          "Connect physiology to clinical conditions (xerostomia, TMD)"
        ],
        keyTextbooks: [
          "Orbans Oral Histology and Embryology (Ten Cate)",
          "Textbook of Oral Physiology (Prahlad)",
          "Seldin's The Temporomandibular Joint (Karbassi)"
        ],
        onlineResources: [
          { name: "Oral Physiology", url: "https://www.youtube.com/results?search_query=oral+physiology+salivary+glands", description: "Oral physiology video tutorials" }
        ],
        apps: [],
        prerequisites: ["oral-biology", "histology-dent"],
        relatedSubjects: ["occlusion", "oral-pathology-1"]
      },
      {
        id: "oral-pathology-1",
        name: "Oral Pathology I",
        nameLatin: "Pathologia Oralis I",
        semester: 2,
        credits: 5,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Oral diseases — developmental anomalies, cysts, tumors, inflammatory conditions, and systemic diseases affecting the oral cavity.",
        whyItMatters: "Dentists must recognize oral pathology to diagnose disease, refer appropriately, and understand the systemic implications of oral conditions.",
        examFormat: "Written exam (50%) + Clinical cases (35%) + Oral exam (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Developmental anomalies — tooth agenesis, supernumerary teeth",
          "Enamel and dentin defects",
          "Oral cysts — dentigerous, radicular, odontogenic keratocyst",
          "Benign tumors — ameloblastoma, odontoma, fibroma",
          "Malignant tumors — squamous cell carcinoma, lymphoma",
          "Inflammatory conditions — pulpitis, periapical periodontitis",
          "Periodontal pathology — gingivitis, periodontitis",
          "Oral manifestations of systemic diseases",
          "Oral infections — candidiasis, herpes, bacterial",
          "Oral mucosal diseases — lichen planus, leukoplakia"
        ],
        keyConcepts: [
          "Developmental anomalies affect tooth number, shape, and position",
          "Odontogenic cysts arise from dental epithelium",
          "Leukoplakia is a potentially premalignant lesion",
          "Systemic diseases often manifest first in the oral cavity",
          "Biopsy is essential for definitive diagnosis of suspicious lesions"
        ],
        highYieldFacts: [
          "Dentigerous cyst: surrounds crown of unerupted tooth",
          "Ameloblastoma: most common odontogenic tumor, mandible",
          "Squamous cell carcinoma: most common oral malignancy",
          "Lichen planus: Wickham striae, bilateral, buccal mucosa",
          "HIV/AIDS: oral hairy leukoplakia, Kaposi sarcoma, candidiasis"
        ],
        mnemonics: [
          { term: "Oral Cyst Types", mnemonic: "RADICULAR (inflammatory, periapical). DENTIGEROUS (around crown of unerupted). OKC (keratocyst, aggressive). CYSTIC: 'Radical Dentists Often Cause Pain'" },
          { term: "Oral Cancer Risk Factors", mnemonic: "TOBACCO + ALCOHOL + UV (lip) + HPV + BETEL NUT + POOR HYGIENE. Leukoplakia and erythroplakia are premalignant" }
        ],
        studyTips: [
          "Study clinical photos and histopathology slides",
          "Make comparison tables for lesions",
          "Practice differential diagnosis for oral lesions",
          "Connect systemic diseases to oral manifestations",
          "Learn biopsy indications and techniques"
        ],
        keyTextbooks: [
          "Oral and Maxillofacial Pathology (Neville)",
          "Regezi's Oral Pathology (Sciubba, Jordan)",
          "Oral Pathology: A Comprehensive Atlas (Radhika)"
        ],
        onlineResources: [
          { name: "Pathology Outlines", url: "https://www.pathologyoutlines.com/", description: "Oral pathology image database" },
          { name: "Oral Cancer", url: "https://www.oralcancerfoundation.org/", description: "Oral cancer education and awareness" }
        ],
        apps: [
          { name: "Oral Pathology Atlas", platform: "Android/iOS", price: "Paid", description: "Oral pathology image reference" }
        ],
        prerequisites: ["histology-dent", "oral-biology"],
        relatedSubjects: ["oral-surgery-1", "periodontology", "operative-dentistry"]
      },
      {
        id: "preclinical-dentistry",
        name: "Pre-Clinical Operative Dentistry",
        nameLatin: "Odontologia Operatoria Preclinica",
        semester: 2,
        credits: 6,
        color: "#40b0a0",
        difficulty: 3,
        weeklyStudyHours: 10,
        description: "Cavity preparation, direct restorations (amalgam, composite), instrument use, rubber dam isolation, and pre-clinical laboratory skills.",
        whyItMatters: "Pre-clinical training develops the manual skills and decision-making needed for clinical dental practice.",
        examFormat: "Practical exam (70%) + Written exam (20%) + Assessment (10%)",
        hours: { lecture: 1, practice: 3, lab: 6 },
        topics: [
          "Dental instruments — identification and use",
          "Rubber dam isolation technique",
          "Cavity classification — G.V. Black",
          "Cavity preparation principles",
          "Amalgam placement and carving",
          "Composite resin placement and finishing",
          "Etching and bonding technique",
          "Matrix systems for Class II restorations",
          "Finishing and polishing procedures",
          "Phantom head laboratory practice"
        ],
        keyConcepts: [
          "Cavity preparation must remove decay while preserving tooth structure",
          "G.V. Black classification: Class I-V based on surface involvement",
          "Bonding technique directly affects restoration longevity",
          "Rubber dam isolation is essential for adhesive dentistry",
          "Finishing and polishing affect marginal adaptation and esthetics"
        ],
        highYieldFacts: [
          "G.V. Black: Class I (pits/fissures), II (proximal, premolars/molars), III (proximal, incisors/canines), IV (proximal + incisal), V (cervical)",
          "Etching: 37% phosphoric acid for 15-20 seconds (enamel), 10 seconds (dentin)",
          "Bonding agent: apply, air-thin, light cure 10-20 seconds",
          "Composite increment placement: 2mm maximum per increment",
          "Amalgam condensation: moderate force, incremental placement"
        ],
        mnemonics: [
          { term: "Cavity Preparation Steps", mnemonic: "GAIN — Gain access, Remove caries, Shape preparation, Isthmus appropriate, NIQUE (technique for material)" },
          { term: "Bonding Protocol", mnemonic: "ETCH (acid) → RINSE → BLOT (moist dentin) → ADHESIVE → AIR-THIN → LIGHT CURE → COMPOSITE" }
        ],
        studyTips: [
          "Practice every procedure on phantom heads repeatedly",
          "Watch procedure videos before lab sessions",
          "Start with simple Class I, progress to complex preparations",
          "Focus on cavity outline and retention form",
          "Practice rubber dam placement until it's automatic"
        ],
        keyTextbooks: [
          "Fundamentals of Operative Dentistry (Summitt)",
          "Sturdevant's Art and Science of Operative Dentistry (Heymann)",
          "Phillips' Science of Dental Materials (Anusavice)"
        ],
        onlineResources: [
          { name: "Dental Boot Camp", url: "https://www.youtube.com/results?search_query=preclinical+operative+dentistry+phantom+head", description: "Pre-clinical dentistry video tutorials" },
          { name: "Dental Tribune", url: "https://www.dental-tribune.com/", description: "Dental clinical technique articles" }
        ],
        apps: [],
        prerequisites: ["dental-materials", "dental-anatomy"],
        relatedSubjects: ["operative-dentistry", "prosthodontics-1"]
      }
    ]
  },

  3: {
    title: "Clinical Dental Sciences",
    subtitle: "Year 3 — Restorative, Endodontics & Periodontics",
    description: "Master clinical dental procedures — restorative dentistry, endodontics, periodontics, and oral medicine that form the core of dental practice.",
    credits: 60,
    survivalTips: [
      "Clinical skills require repetition — practice every procedure until confident",
      "Endodontics demands precision — rotary systems have improved success rates",
      "Periodontal diagnosis requires systematic probing and radiographic assessment",
      "Study for board exams alongside coursework",
      "Start building your clinical portfolio with case documentation"
    ],
    subjects: [
      {
        id: "operative-dentistry",
        name: "Operative Dentistry",
        nameLatin: "Odontologia Operatoria",
        semester: 1,
        credits: 6,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "Clinical restorative procedures — direct and indirect restorations, adhesive dentistry, esthetic restorations, and caries management.",
        whyItMatters: "Restorative dentistry is the most common clinical procedure. Mastering it is essential for daily dental practice.",
        examFormat: "Clinical cases (50%) + Written exam (30%) + Practical exam (20%)",
        hours: { lecture: 2, practice: 2, lab: 6 },
        topics: [
          "Clinical caries diagnosis — visual, tactile, radiographic",
          "Minimal intervention dentistry",
          "Adhesive restorative procedures",
          "Class I-V composite restorations",
          "Amalgam restorations — current indications",
          "Class II restoration techniques",
          "Posterior composite placement",
          "Esthetic anterior restorations",
          "Fluoride application and caries prevention",
          "Recall and maintenance protocols"
        ],
        keyConcepts: [
          "Minimal intervention preserves tooth structure",
          "Adhesive dentistry relies on proper etching and bonding technique",
          "Caries detection has evolved beyond the explorer — use fluorescence",
          "Posterior composites require incremental placement to manage shrinkage",
          "Prevention is the most important aspect of operative dentistry"
        ],
        highYieldFacts: [
          "Caries detection: visual (ICDAS), bitewing radiography, fluorescence (DIAGNOdent)",
          "Composite shrinkage stress: 5-8 MPa — incremental placement reduces stress",
          "Bond strength to enamel: 25-40 MPa; to dentin: 15-25 MPa",
          "Cervical margin location determines restoration longevity",
          "Fissure sealants reduce caries by 60-70% in first molars"
        ],
        mnemonics: [
          { term: "Restoration Selection", mnemonic: "COMPOSITE = anterior, small-medium posterior. AMALGAM = large posterior, subgingival. CERAMIC/INLAY = large posterior, high esthetic demand" },
          { term: "Bonding Failure Modes", mnemonic: "ADHESION FAILURE (at interface). COHESION FAILURE (within material). MIXED FAILURE (both). Adhesion depends on proper technique" }
        ],
        studyTips: [
          "Practice every restoration type on phantom heads",
          "Master rubber dam placement — it's essential for adhesive dentistry",
          "Study caries detection methods and ICDAS criteria",
          "Learn incremental placement technique for composites",
          "Document every clinical case with photos"
        ],
        keyTextbooks: [
          "Sturdevant's Art and Science of Operative Dentistry (Heymann)",
          "Fundamentals of Operative Dentistry (Summitt)",
          "Phillips' Science of Dental Materials (Anusavice)"
        ],
        onlineResources: [
          { name: "Dental Tribune", url: "https://www.dental-tribune.com/", description: "Clinical technique articles and case studies" },
          { name: "Cochrane Oral Health", url: "https://www.cochrane.org/", description: "Evidence-based restorative dentistry reviews" }
        ],
        apps: [],
        prerequisites: ["preclinical-dentistry", "dental-materials"],
        relatedSubjects: ["endodontics", "prosthodontics-1", "pediatric-dentistry"]
      },
      {
        id: "endodontics",
        name: "Endodontics",
        nameLatin: "Endodontia",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "Pulp diagnosis, root canal treatment, retreatment, apicoectomy, vital pulp therapy, and pulp biology.",
        whyItMatters: "Root canal treatment saves millions of teeth every year. Endodontic skill is essential for pain management and tooth preservation.",
        examFormat: "Clinical cases (50%) + Written exam (30%) + Practical exam (20%)",
        hours: { lecture: 2, practice: 2, lab: 6 },
        topics: [
          "Pulp biology and pathology",
          "Diagnosis — vitality testing, percussion, palpation",
          "Pulpitis — reversible and irreversible",
          "Periapical pathosis — abscess, granuloma, cyst",
          "Root canal anatomy — variations and complexity",
          "Access cavity preparation",
          "Working length determination",
          "Biomechanical preparation — rotary systems",
          "Irrigation — NaOCl, EDTA, chlorhexidine",
          "Root canal obturation — gutta percha",
          "Retreatment procedures",
          "Vital pulp therapy",
          "Apicoectomy"
        ],
        keyConcepts: [
          "Pulpitis can be reversed if caught early — diagnosis is critical",
          "Root canal treatment removes infected pulp and seals the canal system",
          "NaOCl is the primary irrigant — dissolves organic tissue and kills bacteria",
          "Working length must be accurate — 0.5-1mm short of radiographic apex",
          "Obturation creates a three-dimensional seal of the root canal system"
        ],
        highYieldFacts: [
          "NaOCl concentration: 2.5-5.25% (higher = faster dissolution, more tissue toxicity)",
          "Working length: apical constriction, 0.5-1mm short of radiographic apex",
          "NiTi rotary systems: faster, more consistent preparation than hand files",
          "Gutta percha: thermoplasticized fill techniques improve seal",
          "Success rate of primary RCT: 85-97%"
        ],
        mnemonics: [
          { term: "RCT Steps", mnemonic: "ACCESS → WORKING LENGTH → PREPARE (clean & shape) → IRRIGATE → OBTURATE (fill) → RESTORE. Remember: 'A WiPe IrO'" },
          { term: "Pulpitis Diagnosis", mnemonic: "REVERSIBLE: sharp pain, brief, stimulus-dependent. IRREVERSIBLE: spontaneous, lingering, night pain. Cold test: irreversible = lingering >10 sec" }
        ],
        studyTips: [
          "Practice access cavity preparation on extracted teeth",
          "Master radiograph interpretation for working length",
          "Learn to use rotary NiTi systems safely",
          "Study root canal anatomy variations",
          "Practice obturation techniques on extracted teeth"
        ],
        keyTextbooks: [
          "Cohen's Pathways of the Pulp (Hargreaves, Cohen)",
          "Endodontics (Torabinejad, Walton)",
          "Fundamentals of Endodontics (Lussi)"
        ],
        onlineResources: [
          { name: "AAE", url: "https://www.aae.org/", description: "American Association of Endodontists — guidelines and education" },
          { name: "Endo Online", url: "https://www.endo-online.com/", description: "Endodontic clinical resources" }
        ],
        apps: [],
        prerequisites: ["operative-dentistry", "oral-pathology-1"],
        relatedSubjects: ["operative-dentistry", "oral-surgery-1"]
      },
      {
        id: "periodontology",
        name: "Periodontology",
        nameLatin: "Periodontologia",
        semester: 2,
        credits: 5,
        color: "#4caf7c",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Periodontal diagnosis, non-surgical therapy, surgical periodontics, implant maintenance, and periodontal medicine.",
        whyItMatters: "Periodontal disease affects 50% of adults. Managing it is essential for tooth retention and systemic health.",
        examFormat: "Clinical cases (50%) + Written exam (35%) + Oral exam (15%)",
        hours: { lecture: 3, practice: 2, lab: 4 },
        topics: [
          "Periodontal examination — probing, radiographic assessment",
          "Classification of periodontal diseases (2018)",
          "Gingivitis — etiology and management",
          "Periodontitis — stages and grades",
          "Scaling and root planing (SRP)",
          "Surgical periodontics — flap procedures",
          "Bone grafting and guided tissue regeneration",
          "Periodontal abscess management",
          "Periodontal medicine — systemic connections",
          "Periodontal maintenance"
        ],
        keyConcepts: [
          "Probing depth >4mm indicates periodontal pocketing",
          "Attachment loss determines disease severity (clinical attachment level)",
          "Non-surgical therapy is the foundation of periodontal treatment",
          "Surgical access is needed when non-surgical therapy fails",
          "Periodontal disease is associated with diabetes, cardiovascular disease"
        ],
        highYieldFacts: [
          "Probing depth: 1-3mm = normal, 4-5mm = early periodontitis, >6mm = advanced",
          "CAL (Clinical Attachment Level): more reliable than probing depth alone",
          "SRP: hand instruments (curettes) + ultrasonic scalers",
          "Bone loss pattern: horizontal (early) vs vertical/angular (advanced)",
          "Maintenance intervals: 3-6 months depending on disease severity"
        ],
        mnemonics: [
          { term: "Periodontal Classification", mnemonic: "STAGE I-IV (severity/complexity). GRADE A-C (rate of progression). Stages: I = initial, II = moderate, III = severe, IV = advanced" },
          { term: "Periodontal Charting", mnemonic: "BOP (bleeding on probing) = inflammation. PD (probing depth) = pocketing. CAL (attachment level) = true disease severity. MOBI (mobility) = support loss" }
        ],
        studyTips: [
          "Practice periodontal probing technique",
          "Learn to interpret periapical and bitewing radiographs",
          "Practice scaling technique on typodonts",
          "Study periodontal classification system thoroughly",
          "Connect periodontal disease to systemic health"
        ],
        keyTextbooks: [
          "Clinical Periodontology (Lindhe, Lang, Karring)",
          "Newman's Clinical Periodontology (Takei)",
          "Carranza's Clinical Periodontology (Newman)"
        ],
        onlineResources: [
          { name: "AAP", url: "https://www.perio.org/", description: "American Academy of Periodontology" },
          { name: "EFP", url: "https://www.efp.org/", description: "European Federation of Periodontology" }
        ],
        apps: [
          { name: "PerioChart", platform: "Android/iOS", price: "Free", description: "Periodontal charting application" }
        ],
        prerequisites: ["oral-pathology-1", "oral-biology"],
        relatedSubjects: ["oral-surgery-1", "implantology", "prosthodontics-1"]
      },
      {
        id: "oral-surgery-1",
        name: "Oral Surgery I",
        nameLatin: "Chirurgia Oralis I",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Exodontia, surgical principles, wound healing, infection management, biopsy techniques, and minor oral surgery.",
        whyItMatters: "Oral surgeons manage surgical emergencies, extractions, and infections — essential skills for every dental professional.",
        examFormat: "Clinical cases (40%) + Written exam (35%) + Surgical skills (25%)",
        hours: { lecture: 3, practice: 2, lab: 4 },
        topics: [
          "Surgical principles — asepsis, hemostasis, wound closure",
          "Simple extraction technique",
          "Surgical extraction — flap design, bone removal",
          "Impacted tooth management — third molars",
          "Surgical wound healing",
          "Orofacial infections — fascial space infections",
          "Antibiotic use in dental infections",
          "Local anesthesia — techniques and complications",
          "Biopsy techniques — incisional and excisional",
          "Medical emergencies in dental practice"
        ],
        keyConcepts: [
          "Aseptic technique prevents surgical site infection",
          "Flap design must preserve blood supply",
          "Third molar impaction classification guides treatment planning",
          "Fascial space infections can spread rapidly — early intervention essential",
          "Medical emergency recognition saves lives"
        ],
        highYieldFacts: [
          "Third molar impaction: mesioangular, distoangular, vertical, horizontal",
          "Antibiotic prophylaxis: amoxicillin 2g 1 hour before procedure (high-risk patients)",
          "Fascial space infections: submandibular, sublingual, buccal, masticator",
          "Local anesthesia maximum doses: lidocaine 7mg/kg (with epinephrine)",
          "Dry socket (alveolar osteitis): most common post-extraction complication"
        ],
        mnemonics: [
          { term: "Third Molar Classification", mnemonic: "Pell & Gregory: Class A (crown above occlusal), B (between occlusal and neck), C (below neck). Class I/II/III = space availability" },
          { term: "Medical Emergency", mnemonic: "ABCDE — Airway, Breathing, Circulation, Disability, Exposure. Call for help first, then assess" }
        ],
        studyTips: [
          "Practice extraction technique on models first",
          "Study radiographic assessment for impactions",
          "Learn emergency drug dosages and protocols",
          "Practice wound closure techniques",
          "Study antibiotic prescribing guidelines"
        ],
        keyTextbooks: [
          "Contemporary Oral and Maxillofacial Surgery (Hupp)",
          "Peterson's Principles of Oral and Maxillofacial Surgery",
          "Local Anesthesia for the Dental Patient (Malamed)"
        ],
        onlineResources: [
          { name: "AAOMS", url: "https://www.aaoms.org/", description: "American Association of Oral and Maxillofacial Surgeons" },
          { name: "OMFS", url: "https://www.youtube.com/results?search_query=oral+surgery+extraction+tutorial", description: "Oral surgery video tutorials" }
        ],
        apps: [],
        prerequisites: ["anatomy-dent-1", "oral-pathology-1"],
        relatedSubjects: ["periodontology", "implantology", "orthodontics-1"]
      }
    ]
  },

  4: {
    title: "Advanced Clinical Dentistry",
    subtitle: "Year 4 — Prosthodontics, Orthodontics & Oral Medicine",
    description: "Advanced clinical skills in prosthodontics, orthodontics, oral medicine, pediatric dentistry, and oral radiology.",
    credits: 60,
    survivalTips: [
      "Prosthodontics requires patience — mastering impressions and occlusion takes time",
      "Orthodontics is one of the most intellectually demanding dental specialties",
      "Oral medicine connects systemic health to dental practice",
      "Start preparing for clinical competency assessments",
      "Build relationships with specialist mentors"
    ],
    subjects: [
      {
        id: "prosthodontics-1",
        name: "Prosthodontics I",
        nameLatin: "Prosthodontia I",
        semester: 1,
        credits: 6,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 9,
        description: "Fixed prosthodontics — crowns, bridges, inlays/onlays, preparation design, impression techniques, and occlusal concepts.",
        whyItMatters: "Fixed prosthodontics restores damaged teeth. Crown and bridge work is one of the most common and complex dental procedures.",
        examFormat: "Clinical cases (50%) + Written exam (25%) + Practical exam (25%)",
        hours: { lecture: 2, practice: 2, lab: 6 },
        topics: [
          "Treatment planning for fixed prosthodontics",
          "Crown preparation — all-ceramic, metal-ceramic",
          "Bridge design and preparation",
          "Inlay and onlay preparations",
          "Impression techniques — direct and indirect",
          "Occlusal concepts — centric relation, facebow",
          "Articulator use and mounting",
          "Porcelain-fused-to-metal (PFM) restorations",
          "All-ceramic restorations",
          "Temporary restorations"
        ],
        keyConcepts: [
          "Crown preparation must provide adequate reduction and retention",
          "Marginal adaptation determines restoration longevity",
          "Occlusal scheme affects restoration survival and TMJ health",
          "Impression accuracy is critical for fit",
          "CAD/CAM technology is changing fixed prosthodontics"
        ],
        highYieldFacts: [
          "Crown reduction: 1.5-2mm axial, 2mm occlusal for all-ceramic",
          "Convergence angle: 6-12° for optimal retention",
          "Impression material: PVS or polyether for fixed prosthodontics",
          "Temporary crown must maintain occlusion and gingival health",
          "All-ceramic: lithium disilicate (e.max) — strongest glass ceramic"
        ],
        mnemonics: [
          { term: "Crown Preparation", mnemonic: "RED — Reduction (adequate), Extension (margin placement), Design (retention/resistance). 1.5mm all around, 2mm occlusal" },
          { term: "Material Selection", mnemonic: "PFM = strong, good fit. EMAX = esthetic, moderate strength. ZIRCONIA = strongest, less translucent. GOLD = best fit, wears like enamel" }
        ],
        studyTips: [
          "Practice crown preparations on typodonts repeatedly",
          "Master impression technique — bubbles = failure",
          "Study occlusal concepts before mounting cases",
          "Learn to read and interpret dental casts",
          "Practice temporary crown fabrication"
        ],
        keyTextbooks: [
          "Fundamentals of Fixed Prosthodontics (Shillingburg)",
          "McCracken's Removable Partial Prosthodontics",
          "Rosenstiel's Contemporary Fixed Prosthodontics"
        ],
        onlineResources: [
          { name: "Praise Dental", url: "https://www.youtube.com/results?search_query=fixed+prosthodontics+crown+preparation", description: "Fixed prosthodontics video tutorials" },
          { name: "IDAA", url: "https://www.aoda.org/", description: "Dental academy prosthodontic resources" }
        ],
        apps: [],
        prerequisites: ["dental-materials", "dental-anatomy"],
        relatedSubjects: ["prosthodontics-2", "occlusion", "implantology"]
      },
      {
        id: "orthodontics-1",
        name: "Orthodontics I",
        nameLatin: "Orthodontia I",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Malocclusion classification, growth and development, cephalometric analysis, biomechanics, and fixed appliance therapy.",
        whyItMatters: "Orthodontics transforms smiles and occlusion. Understanding growth and biomechanics is essential for treatment planning.",
        examFormat: "Clinical cases (40%) + Written exam (35%) + Cephalometric analysis (25%)",
        hours: { lecture: 3, practice: 2, lab: 3 },
        topics: [
          "Malocclusion classification — Angle, ANB",
          "Growth and development of the dentofacial complex",
          "Cephalometric analysis — landmarks, angles, norms",
          "Biomechanics — force systems, anchorage",
          "Fixed appliance components — brackets, wires, bands",
          "Initial alignment and leveling",
          "Space closure mechanics",
          "Class II correction — elastics, functional appliances",
          "Class III management",
          "Retention and stability"
        ],
        keyConcepts: [
          "Malocclusion classification guides treatment planning",
          "Growth direction determines treatment timing and approach",
          "Cephalometric analysis quantifies skeletal and dental relationships",
          "Biomechanics principles guide force application",
          "Retention is essential — relapse is the norm without it"
        ],
        highYieldFacts: [
          "Angle Class I: normal molar relationship. Class II: distal molar. Class III: mesial molar",
          "ANB angle: 2° = Class I, >4° = Class II, <0° = Class III",
          "Cephalometric points: Sella, Nasion, A-point, B-point, Pogonion",
          "Optimal force for tooth movement: 25-50g for anterior teeth",
          "Removable appliances work only during growth — limited in adults"
        ],
        mnemonics: [
          { term: "Angle Classification", mnemonic: "Class I: Molar cusp in groove. Class II: Lower molar distal. Class III: Lower molar mesial. Remember: '1 normal, 2 back, 3 forward'" },
          { term: "Cephalometric Angles", mnemonic: "SNA (maxilla to skull). SNB (mandible to skull). ANB (maxilla to mandible). Normal ANB: 2°" }
        ],
        studyTips: [
          "Practice cephalometric tracing on real radiographs",
          "Study growth charts and developmental stages",
          "Learn to construct treatment plans from case analysis",
          "Understand bracket placement and wire sequencing",
          "Study retention protocols"
        ],
        keyTextbooks: [
          "Orthodontics: Current Principles and Techniques (Graber)",
          "Contemporary Orthodontics (Proffit)",
          "McDonald and Avery's Dentistry for the Child and Adolescent"
        ],
        onlineResources: [
          { name: "AAO", url: "https://www.aaoinfo.org/", description: "American Association of Orthodontists" },
          { name: "Orthodontic Lectures", url: "https://www.youtube.com/results?search_query=orthodontics+cephalometric+analysis", description: "Orthodontic cephalometric tutorials" }
        ],
        apps: [
          { name: "CephNinja", platform: "Android/iOS", price: "Paid", description: "Cephalometric analysis app" }
        ],
        prerequisites: ["dental-anatomy", "anatomy-dent-1"],
        relatedSubjects: ["pediatric-dentistry", "prosthodontics-1"]
      },
      {
        id: "oral-medicine",
        name: "Oral Medicine & Diagnosis",
        nameLatin: "Medicina Oralis et Diagnostica",
        semester: 2,
        credits: 5,
        color: "#40b0a0",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Oral diagnosis, medical history assessment, systemic diseases affecting the oral cavity, pharmacology for dentists, and pain management.",
        whyItMatters: "Dentists must recognize medical conditions that affect dental treatment. Oral medicine connects systemic health to dental practice.",
        examFormat: "Clinical cases (50%) + Written exam (35%) + Oral exam (15%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Medical history taking and assessment",
          "Pharmacology for dentists — antibiotics, analgesics, anesthetics",
          "Oral manifestations of systemic diseases",
          "Cardiovascular conditions — antibiotics prophylaxis, anticoagulation",
          "Diabetes and dental treatment",
          "Immunocompromised patients — HIV, transplant",
          "Oral cancer screening and referral",
          "Orofacial pain — diagnosis and management",
          "TMJ disorders — diagnosis and conservative treatment",
          "Sedation dentistry — nitrous oxide, oral sedation"
        ],
        keyConcepts: [
          "Medical history is the most important diagnostic tool",
          "Drug interactions can be life-threatening in dental patients",
          "Oral manifestations may be the first sign of systemic disease",
          "Pain diagnosis requires systematic approach",
          "Sedation requires proper training and monitoring"
        ],
        highYieldFacts: [
          "Anticoagulated patients: INR <3.5 generally safe for most dental procedures",
          "Antibiotic prophylaxis: amoxicillin 2g for high-risk cardiac patients",
          "Diabetes: HbA1c <7% ideal for elective dental surgery",
          "Immunocompromised: absolute neutrophil count <500 = defer elective treatment",
          "Nitrous oxide: 30-50% concentration, rapid onset and recovery"
        ],
        mnemonics: [
          { term: "Medical History", mnemonic: "HEART — Heart disease, Endocrine (diabetes), Allergies, Recent medications, Treatment planning modifications" },
          { term: "Antibiotic Prophylaxis", mnemonic: "HIGH RISK: prosthetic valves, previous IE, congenital heart disease, transplant. STANDARD: Amoxicillin 2g 1h before" }
        ],
        studyTips: [
          "Practice comprehensive medical history taking",
          "Study drug interactions with common dental drugs",
          "Learn to recognize oral manifestations of systemic diseases",
          "Master pain diagnosis using systematic approach",
          "Practice emergency protocols"
        ],
        keyTextbooks: [
          "Little and Falace's Dental Management of the Medically Compromised Patient",
          "Oral Medicine (Jensen)",
          "Malamed's Medical Emergencies in Dentistry"
        ],
        onlineResources: [
          { name: "ADA", url: "https://www.ada.org/", description: "American Dental Association — clinical guidelines" },
          { name: "BNF Dental", url: "https://www.bnf.nice.org.uk/", description: "British National Formulary — drug reference" }
        ],
        apps: [
          { name: "Epocrates", platform: "Android/iOS", price: "Free", description: "Drug reference and interaction checker" }
        ],
        prerequisites: ["oral-pathology-1", "anatomy-dent-1"],
        relatedSubjects: ["oral-surgery-1", "periodontology", "pediatric-dentistry"]
      },
      {
        id: "oral-radiology",
        name: "Oral Radiology",
        nameLatin: "Radiologia Oralis",
        semester: 2,
        credits: 4,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Radiographic techniques, CBCT imaging, radiographic interpretation, radiation safety, and advanced imaging modalities.",
        whyItMatters: "Radiographic interpretation is one of the most important diagnostic skills in dentistry. CBCT has revolutionized implant planning and surgical treatment.",
        examFormat: "Written exam (40%) + Image interpretation (50%) + Case analysis (10%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: [
          "Radiographic physics and technique",
          "Intraoral radiography — periapical, bitewing, occlusal",
          "Extraoral radiography — panoramic, cephalometric",
          "CBCT imaging — principles and applications",
          "Radiographic interpretation — normal anatomy",
          "Pathology detection on radiographs",
          "Radiation safety and protection",
          "Digital radiography systems",
          "Caries detection on radiographs",
          "Implant planning with CBCT"
        ],
        keyConcepts: [
          "CBCT provides 3D imaging with lower dose than medical CT",
          "Radiographic interpretation requires systematic approach",
          "ALARA principle: As Low As Reasonably Achievable",
          "Bitewing radiographs are best for detecting proximal caries",
          "Panoramic radiograph screening tool — not for detailed diagnosis"
        ],
        highYieldFacts: [
          "Bitewing: best for interproximal caries and bone levels",
          "Periapical: best for individual tooth pathology",
          "Panoramic: overview, TMJ, sinuses, impacted teeth",
          "CBCT: implant planning, surgical guides, pathology assessment",
          "Effective dose: periapical ~5μSv, bitewing ~3μSv, panoramic ~15μSv, CBCT ~50-200μSv"
        ],
        mnemonics: [
          { term: "Radiographic Selection", mnemonic: "CARIES = bitewing. PAIN = periapical. OVERVIEW = panoramic. 3D = CBCT. TRAUMA = periapical + occlusal" },
          { term: "CBCT Indications", mnemonic: "IMPLANT (planning), IMPACTION (third molars), PATHOLOGY (extent), TRAUMA (fracture assessment), ROOT canal (anatomy)" }
        ],
        studyTips: [
          "Practice systematic radiographic interpretation",
          "Study normal radiographic anatomy thoroughly",
          "Learn CBCT interpretation with multiplanar views",
          "Understand radiation dose optimization",
          "Practice identifying pathology on clinical radiographs"
        ],
        keyTextbooks: [
          "Oral Radiology: Principles and Interpretation (White, Pharoah)",
          "Stuart C. White's Oral Radiology",
          "Fundamentals of Oral Radiology (Langland)"
        ],
        onlineResources: [
          { name: "AAOMR", url: "https://www.aaomr.org/", description: "American Academy of Oral and Maxillofacial Radiology" },
          { name: "Radiopaedia", url: "https://radiopaedia.org/", description: "Radiology case database — includes dental cases" }
        ],
        apps: [
          { name: "Radiology Assistant", platform: "Android/iOS", price: "Free", description: "Radiology interpretation reference" }
        ],
        prerequisites: ["anatomy-dent-1"],
        relatedSubjects: ["oral-surgery-1", "implantology", "endodontics"]
      },
      {
        id: "pediatric-dentistry",
        name: "Pediatric Dentistry",
        nameLatin: "Odontologia Puerorum",
        semester: 2,
        credits: 4,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Behavior management, preventive dentistry for children, dental caries in children, traumatic dental injuries, and pediatric oral surgery.",
        whyItMatters: "Children are not small adults. Pediatric dentistry requires specialized knowledge of growth, behavior management, and child-friendly treatment approaches.",
        examFormat: "Clinical cases (50%) + Written exam (40%) + Case presentation (10%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: [
          "Behavior management — tell-show-do, positive reinforcement",
          "Preventive dentistry — sealants, fluoride, diet counseling",
          "Dental caries in children — ECC, early childhood caries",
          "Restorative treatment in children",
          "Pulp therapy in primary teeth",
          "Traumatic dental injuries — avulsion, fractures",
          "Developmental anomalies in children",
          "Special needs pediatric patients",
          "Sedation and general anesthesia for children",
          "Growth and development assessment"
        ],
        keyConcepts: [
          "Behavior management is essential for successful pediatric treatment",
          "First dental visit should be by age 1 (ADA recommendation)",
          "Primary teeth serve as space maintainers for permanent teeth",
          "ECC (Early Childhood Caries) is the most common chronic childhood disease",
          "Traumatic avulsion requires immediate replantation"
        ],
        highYieldFacts: [
          "First dental visit: by age 1 or within 6 months of first tooth eruption",
          "Sealants reduce caries by 60-70% in first permanent molars",
          "Avulsed permanent tooth: replant within 60 minutes (ideally <30 min)",
          "Pulpotomy: formocresol or MTA in vital primary teeth with carious exposure",
          "SPACE maintainer: indicated when primary molar lost prematurely"
        ],
        mnemonics: [
          { term: "Behavior Management", mnemonic: "TELL-EXPLAIN-SHOW-DO. Positive reinforcement. Voice control. Non-verbal communication. Staged approach for anxious children" },
          { term: "Traumatic Avulsion", mnemonic: "REPLANT ASAP (<60 min). Store in milk or saliva. Do NOT clean root. Do NOT store in water. Replant gently, splint 2 weeks" }
        ],
        studyTips: [
          "Practice behavior management techniques",
          "Study space maintenance guidelines",
          "Learn pediatric drug dosing",
          "Practice on child-friendly clinic settings",
          "Study traumatic injury management protocols"
        ],
        keyTextbooks: [
          "McDonald and Avery's Dentistry for the Child and Adolescent",
          "Pediatric Dentistry: Infancy Through the Adolescence (Pinkham)",
          "Handbook of Pediatric Dentistry (Cameron)"
        ],
        onlineResources: [
          { name: "AAPD", url: "https://www.aapd.org/", description: "American Academy of Pediatric Dentistry — guidelines" },
          { name: "Pediatric Dentistry", url: "https://www.youtube.com/results?search_query=pediatric+dentistry+behavior+management", description: "Pediatric dentistry video tutorials" }
        ],
        apps: [],
        prerequisites: ["operative-dentistry", "oral-pathology-1"],
        relatedSubjects: ["orthodontics-1", "oral-medicine"]
      }
    ]
  },

  5: {
    title: "Professional Practice & Specialization",
    subtitle: "Year 5 — Internship, Implantology & Research",
    description: "Complete the transition to dental professional through clinical internship, implantology, advanced specialties, and thesis research.",
    credits: 60,
    survivalTips: [
      "Your internship defines your career — choose clinics wisely",
      "Implantology is the fastest-growing dental specialty",
      "Start your thesis research early",
      "Prepare for national licensing examinations",
      "Build your clinical portfolio with before/after cases"
    ],
    subjects: [
      {
        id: "implantology",
        name: "Dental Implantology",
        nameLatin: "Implantologia Dentalis",
        semester: 1,
        credits: 5,
        color: "#40b0a0",
        difficulty: 5,
        weeklyStudyHours: 8,
        description: "Implant biomechanics, surgical placement, prosthetic rehabilitation, bone grafting, and implant maintenance.",
        whyItMatters: "Implants are the gold standard for tooth replacement. Implant dentistry is the most in-demand and highest-earning dental specialty.",
        examFormat: "Clinical cases (50%) + Written exam (30%) + Surgical skills (20%)",
        hours: { lecture: 2, practice: 2, lab: 5 },
        topics: [
          "Implant biology — osseointegration",
          "Patient assessment — CBCT, bone volume",
          "Implant systems and components",
          "Surgical placement technique",
          "Bone grafting — block grafts, guided bone regeneration",
          "Sinus lift procedures",
          "Prosthetic rehabilitation — crowns, bridges, overdentures",
          "Immediate loading protocols",
          "Implant maintenance and peri-implantitis",
          "Complications and management"
        ],
        keyConcepts: [
          "Osseointegration: direct bone-to-implant contact without fibrous tissue",
          "Bone volume determines implant size and placement feasibility",
          "CBCT is essential for pre-surgical planning",
          "Peri-implantitis is the most common implant complication",
          "Surface modification affects osseointegration speed"
        ],
        highYieldFacts: [
          "Minimum bone width: 6mm buccal-lingual, 10mm mesial-distal",
          "Implant length: typically 8-16mm",
          "Osseointegration: 3-6 months for submerged, 6-8 weeks for one-stage",
          "Peri-implantitis: bleeding on probing + bone loss >3mm",
          "Immediate loading: requires primary stability >35 Ncm"
        ],
        mnemonics: [
          { term: "Implant Assessment", mnemonic: "BONE — Bone quantity (height, width), Oral health (periodontal status), Neighboring structures (nerves, sinuses), Esthetic zone" },
          { term: "Implant Complications", mnemonic: "PERI (peri-implantitis), PROSTH (screw loosening, fracture), SURGICAL (nerve damage, bleeding), BIOLOGICAL (failed osseointegration)" }
        ],
        studyTips: [
          "Study implant systems and their components",
          "Practice surgical technique on models",
          "Learn CBCT interpretation for implant planning",
          "Study bone grafting techniques",
          "Read implant literature and systematic reviews"
        ],
        keyTextbooks: [
          "Contemporary Implant Dentistry (Misch)",
          "Prosthodontic Treatment for Edentulous Patients (Zarb)",
          "Dental Implant Prosthetics (Misch)"
        ],
        onlineResources: [
          { name: "ITI", url: "https://www.iti.org/", description: "International Team for Implantology — guidelines and education" },
          { name: "Implant Dentistry", url: "https://www.youtube.com/results?search_query=dental+implant+surgery+tutorial", description: "Implant surgery video tutorials" }
        ],
        apps: [
          { name: "Blue Sky Plan", platform: "Desktop", price: "Free", description: "CBCT implant planning software" }
        ],
        prerequisites: ["prosthodontics-1", "oral-surgery-1", "oral-radiology"],
        relatedSubjects: ["prosthodontics-2", "periodontology"]
      },
      {
        id: "prosthodontics-2",
        name: "Prosthodontics II — Removable",
        nameLatin: "Prosthodontia II — Removenda",
        semester: 1,
        credits: 5,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Removable partial dentures, complete dentures, implant-supported prostheses, and occlusal rehabilitation.",
        whyItMatters: "Removable prosthodontics serves millions of edentulous patients worldwide. Mastering it is essential for general dental practice.",
        examFormat: "Clinical cases (50%) + Written exam (25%) + Practical exam (25%)",
        hours: { lecture: 2, practice: 2, lab: 6 },
        topics: [
          "Removable partial denture design — Kennedy classification",
          "RPD survey and design",
          "RPD impression and fabrication",
          "Complete denture principles",
          "Impression techniques for complete dentures",
          "Occlusal schemes for dentures",
          "Denture base and tooth selection",
          "Denture adjustment and relining",
          "Implant-supported overdentures",
          "Maxillofacial prosthetics introduction"
        ],
        keyConcepts: [
          "RPD design must distribute forces to remaining teeth and ridges",
          "Complete dentures rely on suction and retention from ridge anatomy",
          "Occlusal scheme affects denture stability and patient comfort",
          "Implant overdentures significantly improve denture retention",
          "Denture adjustments are a lifelong maintenance requirement"
        ],
        highYieldFacts: [
          "Kennedy Class I: bilateral free-end. Class II: unilateral free-end. Class III: bounded. Class IV: anterior bounded",
          "RPD components: direct retainers (clasps), indirect retainers, rests, major connector",
          "Complete denture: maximum 2 relines in first year, then annually",
          "Post-dam: posterior palatal seal for upper denture retention",
          "Implant overdentures: 2-implant mandibular overdenture is first-choice treatment"
        ],
        mnemonics: [
          { term: "Kennedy Classification", mnemonic: "Class I = Bilateral free end. Class II = Unilateral free end. Class III = Bounded. Class IV = Anterior. Remember: 'Both, One, Bounded, Front'" },
          { term: "Denture Retention", mnemonic: "SALIVA (suction), ATMOSPHERE (atmospheric pressure), ADHESION (saliva film), COHESION (saliva cohesion), MECHANICAL (clasps, implants)" }
        ],
        studyTips: [
          "Practice RPD survey and design on dental casts",
          "Master complete denture impression technique",
          "Study occlusal schemes for different clinical situations",
          "Practice denture adjustment procedures",
          "Learn implant overdenture treatment planning"
        ],
        keyTextbooks: [
          "McCracken's Removable Partial Prosthodontics",
          "Boucher's Prosthodontic Treatment for Edentulous Patients",
          "The Glossary of Prosthodontic Terms"
        ],
        onlineResources: [
          { name: "ACPEP", url: "https://www.acpep.org/", description: "Academy of Prosthodontics resources" },
          { name: "Prosthodontics", url: "https://www.youtube.com/results?search_query=removable+prosthodontics+RPD+design", description: "Prosthodontics video tutorials" }
        ],
        apps: [],
        prerequisites: ["prosthodontics-1", "dental-anatomy"],
        relatedSubjects: ["implantology", "occlusion"]
      },
      {
        id: "clinical-internship",
        name: "Clinical Internship",
        nameLatin: "Internatus Clinicus",
        semester: 2,
        credits: 8,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 12,
        description: "Supervised clinical practice across all dental disciplines — restorative, endodontics, periodontics, prosthodontics, surgery, and pediatric dentistry.",
        whyItMatters: "The clinical internship is where you become a dentist — applying all knowledge under supervision in real patient care.",
        examFormat: "Clinical portfolio (60%) + Supervisor evaluation (30%) + Case presentation (10%)",
        hours: { lecture: 0, practice: 0, lab: 30 },
        topics: [
          "Comprehensive patient assessment",
          "Treatment planning for complex cases",
          "Restorative procedures — composites, crowns",
          "Endodontic treatment",
          "Periodontal therapy",
          "Extraction and minor oral surgery",
          "Prosthodontic rehabilitation",
          "Pediatric dental treatment",
          "Emergency dental care",
          "Practice management and patient communication"
        ],
        keyConcepts: [
          "Comprehensive treatment planning addresses all patient needs",
          "Documentation is essential for medicolegal protection",
          "Patient communication improves treatment acceptance",
          "Emergency management requires rapid decision-making",
          "Continuing education is essential for career development"
        ],
        studyTips: [
          "Document every clinical case with photos and radiographs",
          "Seek feedback from supervisors on every procedure",
          "Practice treatment planning with colleagues",
          "Build your clinical portfolio systematically",
          "Reflect on challenges and learning after each clinic session"
        ],
        keyTextbooks: [
          "Sturdevant's Art and Science of Operative Dentistry",
          "Cohen's Pathways of the Pulp",
          "Clinical Periodontology (Lindhe)"
        ],
        onlineResources: [
          { name: "ADA", url: "https://www.ada.org/", description: "American Dental Association — clinical guidelines" },
          { name: "FDI", url: "https://www.fdiworlddental.org/", description: "World Dental Federation — global dental standards" }
        ],
        apps: [
          { name: "Dentistry.com", platform: "Android/iOS", price: "Free", description: "Dental clinical reference and case studies" }
        ],
        prerequisites: ["operative-dentistry", "endodontics", "periodontology", "oral-surgery-1"],
        relatedSubjects: []
      },
      {
        id: "thesis-dent",
        name: "Bachelor Thesis Research",
        nameLatin: "Thesis Triennalis Baccalaureatus",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 10,
        description: "Independent research project in dental sciences under faculty supervision — literature review, experimental work, and thesis writing.",
        whyItMatters: "The thesis demonstrates your ability to conduct dental research — essential for specialist training and academic careers.",
        examFormat: "Thesis document (60%) + Defense presentation (25%) + Supervisor evaluation (15%)",
        hours: { lecture: 0, practice: 0, lab: 8 },
        topics: [
          "Research methodology in dental sciences",
          "Literature review and critical analysis",
          "Experimental design",
          "Data collection and statistical analysis",
          "Thesis writing — IMRAD format",
          "Oral defense preparation",
          "Scientific poster creation",
          "Publication in dental journals"
        ],
        keyConcepts: [
          "Good dental research starts with a clinically relevant question",
          "Literature review identifies current evidence gaps",
          "Clinical research requires ethical approval",
          "Results must be validated through statistical analysis",
          "Publication contributes to dental science"
        ],
        studyTips: [
          "Choose a supervisor with research in your area of interest",
          "Start the literature review early",
          "Use PubMed for literature searches",
          "Practice presenting your research to peers",
          "Write clearly — the thesis must be readable and well-organized"
        ],
        keyTextbooks: [
          "How to Write and Publish a Scientific Paper (Day, Gastel)",
          "Evidence-Based Dentistry (Richards, Kjelleby)",
          "Research Methodology in Dentistry (Smales)"
        ],
        onlineResources: [
          { name: "PubMed", url: "https://pubmed.ncbi.nlm.nih.gov/", description: "Biomedical literature database" },
          { name: "IADR", url: "https://www.iadr.org/", description: "International Association for Dental Research" }
        ],
        apps: [
          { name: "Zotero", platform: "Desktop", price: "Free", description: "Reference manager for research papers" }
        ],
        prerequisites: [],
        relatedSubjects: []
      },
      {
        id: "dental-ethics",
        name: "Dental Ethics & Practice Management",
        nameLatin: "Ethica Dentalis et Gestio Practicae",
        semester: 2,
        credits: 3,
        color: "#d06080",
        difficulty: 2,
        weeklyStudyHours: 4,
        description: "Professional ethics, patient confidentiality, informed consent, dental law, practice management, and business skills.",
        whyItMatters: "Ethical practice and business skills are essential for running a successful, patient-centered dental practice.",
        examFormat: "Written exam (40%) + Case analysis (40%) + Ethics essay (20%)",
        hours: { lecture: 2, practice: 1, lab: 0 },
        topics: [
          "Dental code of ethics",
          "Patient confidentiality and informed consent",
          "Professional liability and malpractice",
          "Dental practice regulations",
          "Infection control and sterilization protocols",
          "Practice management — scheduling, billing",
          "Team management and leadership",
          "Patient communication skills",
          "Marketing and professional development",
          "Ethical dilemmas in dentistry"
        ],
        keyConcepts: [
          "Informed consent must be obtained before every procedure",
          "Infection control prevents cross-contamination between patients",
          "Professional liability requires proper documentation",
          "Patient communication builds trust and treatment acceptance",
          "Ethical dilemmas require balancing patient autonomy and beneficence"
        ],
        studyTips: [
          "Study your country's dental practice regulations",
          "Practice informed consent scenarios",
          "Learn infection control protocols thoroughly",
          "Study practice management principles",
          "Discuss ethical cases with colleagues"
        ],
        keyTextbooks: [
          "Dental Ethics (Bester)",
          "Principles and Practice of Dentistry (Stewart)",
          "Dental Practice Management (Garver)"
        ],
        onlineResources: [
          { name: "ADA Ethics", url: "https://www.ada.org/about/ada/governance/code-of-ethics", description: "ADA code of dental ethics" },
          { name: "CDA", url: "https://www.cda.org/", description: "California Dental Association practice resources" }
        ],
        apps: [],
        prerequisites: ["clinical-internship"],
        relatedSubjects: []
      }
    ]
  }
};
