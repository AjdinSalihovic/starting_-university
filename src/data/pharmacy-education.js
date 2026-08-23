// ═══════════════════════════════════════════════════════════════════════════════
// Pharmacy — Educational Guide for All Subjects
// ═══════════════════════════════════════════════════════════════════════════════

export const PHARMACY_EDUCATIONAL_GUIDE = {
  // ═══ YEAR 1 ═════════════════════════════════════════════════════════════════
  "general-chemistry-pharm": {
    overview: "General Chemistry provides the chemical foundation for pharmacy — understanding drug molecules, reactions, buffers, and formulation chemistry.",
    priorities: [
      { topic: "pH and buffer systems", level: "Critical", why: "Buffers maintain drug stability and body fluid pH — essential for formulation and pharmacology" },
      { topic: "Stoichiometry and concentration calculations", level: "Critical", why: "Accurate calculations are life-or-death in pharmacy — dosing, dilution, compounding" },
      { topic: "Chemical bonding and intermolecular forces", level: "High", why: "Determine drug solubility, melting point, and receptor binding" },
      { topic: "Chemical kinetics", level: "High", why: "Drug degradation rates and shelf life depend on reaction kinetics" },
      { topic: "Thermochemistry", level: "Medium", why: "Drug stability and formulation require understanding energy changes" }
    ],
    keyConcepts: [
      "Buffer systems maintain pH — essential for drug stability",
      "pH affects drug ionization, solubility, and absorption",
      "Hydrogen bonding governs drug-receptor interactions",
      "Chemical kinetics determines drug degradation and shelf life",
      "Concentration calculations are fundamental to dosing"
    ],
    examFocus: "pH/buffer calculations, stoichiometry, concentration problems, and reaction kinetics.",
    commonMistakes: [
      "Confusing molarity with molality",
      "Forgetting to balance equations before calculations",
      "Not converting units consistently",
      "Misapplying Henderson-Hasselbalch equation"
    ],
    studyApproach: "Practice 10+ calculation problems daily. Master pH and buffer calculations. Connect chemistry to pharmaceutical applications."
  },
  "general-biology-pharm": {
    overview: "General Biology explains how cells work — essential for understanding drug targets, mechanisms of action, and therapeutic effects.",
    priorities: [
      { topic: "Cell membrane structure and transport", level: "Critical", why: "Drug absorption depends on membrane permeability and transport mechanisms" },
      { topic: "Enzyme function and inhibition", level: "Critical", why: "Many drugs work by inhibiting specific enzymes" },
      { topic: "DNA/RNA and protein synthesis", level: "High", why: "Antiviral and anticancer drugs target these processes" },
      { topic: "Microbiology basics", level: "High", why: "Understanding infectious diseases requires microbiology" },
      { topic: "Metabolism overview", level: "Medium", why: "Drug metabolism follows similar biochemical pathways" }
    ],
    keyConcepts: [
      "Cell membrane permeability determines drug absorption",
      "Enzyme inhibitors are the basis of many drug classes",
      "Antibiotics target bacterial-specific processes",
      "Pharmacogenomics: genetic variation affects drug response",
      "Viral replication is targeted by antiviral drugs"
    ],
    examFocus: "Cell structure, enzyme kinetics, microbiology, and drug mechanism connections.",
    commonMistakes: [
      "Confusing competitive with non-competitive enzyme inhibition",
      "Not understanding the difference between Gram-positive and Gram-negative bacteria",
      "Mixing up DNA replication and transcription",
      "Forgetting that not all drugs target enzymes"
    ],
    studyApproach: "Draw cell diagrams from memory. Connect every concept to drug mechanisms. Study enzyme kinetics graphs."
  },
  "math-pharm": {
    overview: "Mathematics for Pharmacy teaches the precise calculations required for safe dosing, compounding, and clinical pharmacy.",
    priorities: [
      { topic: "Dosage calculations", level: "Critical", why: "Incorrect dosage can be fatal — precision is non-negotiable" },
      { topic: "IV drip rate calculations", level: "Critical", why: "IV medications must be administered at correct rates" },
      { topic: "Dilution and concentration", level: "High", why: "Compounding and extemporaneous preparation require these skills" },
      { topic: "Isotonicity calculations", level: "High", why: "Injections and eye drops must be isotonic with body fluids" },
      { topic: "Biostatistics basics", level: "Medium", why: "Understanding clinical trial results requires statistics" }
    ],
    keyConcepts: [
      "Dosage calculations save lives — always double-check",
      "Isotonicity ensures comfort and safety of preparations",
      "Statistical methods validate drug efficacy",
      "Dimensional analysis prevents calculation errors",
      "Alligation method quickly determines mixture concentrations"
    ],
    examFocus: "Dosage calculations, IV drip rates, dilution problems, and isotonicty.",
    commonMistakes: [
      "Unit conversion errors — always use dimensional analysis",
      "Confusing weight-based and body-surface-area dosing",
      "Forgetting to account for drug concentration in formulations",
      "Rounding errors in pediatric dosing"
    ],
    studyApproach: "Practice 10+ calculations daily. Master unit conversions. Use dimensional analysis. Practice with real prescription scenarios."
  },
  "physics-pharm": {
    overview: "Physics for Pharmacy connects physical principles to drug delivery, medical imaging, sterilization, and pharmaceutical manufacturing.",
    priorities: [
      { topic: "Spectroscopy (UV-Vis, IR)", level: "Critical", why: "Essential for drug identification and quality control" },
      { topic: "Surface tension and colloids", level: "High", why: "Govern emulsion and suspension stability in formulations" },
      { topic: "Radioactivity", level: "High", why: "Nuclear pharmacy and medical imaging" },
      { topic: "Viscosity and fluid flow", level: "Medium", why: "Affects drug formulation and delivery" },
      { topic: "Thermodynamics", level: "Medium", why: "Drug solubility and stability" }
    ],
    keyConcepts: [
      "Beer-Lambert law enables drug quantification by spectrophotometry",
      "Surface tension determines emulsion droplet size",
      "Radioactivity is used in diagnostic imaging",
      "Viscosity affects drug flow and formulation properties",
      "Thermodynamics governs drug solubility"
    ],
    examFocus: "Spectroscopy calculations, surface tension problems, and pharmaceutical applications.",
    commonMistakes: [
      "Confusing absorbance with transmittance",
      "Not accounting for path length in Beer-Lambert calculations",
      "Forgetting units in radioactivity calculations",
      "Mixing up surface tension and interfacial tension"
    ],
    studyApproach: "Connect physics to pharmaceutical applications. Use spectrophotometers in the lab. Practice calculation problems."
  },
  "organic-chemistry-pharm": {
    overview: "Organic Chemistry teaches the molecular basis of drug design, synthesis, metabolism, and structure-activity relationships.",
    priorities: [
      { topic: "Stereochemistry and chirality", level: "Critical", why: "Enantiomers can have completely different drug effects (thalidomide)" },
      { topic: "Functional groups and drug properties", level: "Critical", why: "Determine solubility, reactivity, and metabolism" },
      { topic: "Spectroscopy (IR, NMR)", level: "High", why: "Identify and characterize drug molecules" },
      { topic: "Reaction mechanisms", level: "High", why: "Understand drug synthesis and metabolism" },
      { topic: "Structure-activity relationships", level: "Medium", why: "Foundation of medicinal chemistry and drug design" }
    ],
    keyConcepts: [
      "Chirality matters — only one enantiomer may be active",
      "Functional groups determine drug properties",
      "Spectroscopy identifies unknown drug compounds",
      "SAR guides drug design and optimization",
      "Many drugs are derived from natural organic products"
    ],
    examFocus: "Stereochemistry, functional group reactions, spectroscopy interpretation, and SAR analysis.",
    commonMistakes: [
      "Confusing R/S configurations",
      "Not understanding the pharmaceutical significance of chirality",
      "Misinterpreting IR and NMR spectra",
      "Forgetting to consider metabolic pathways in drug design"
    ],
    studyApproach: "Draw mechanisms for every reaction. Practice stereochemistry. Connect reactions to drug molecules. Use molecular models."
  },
  "latin-greek-pharm": {
    overview: "Latin & Greek for Pharmacy provides the universal language of prescriptions, drug nomenclature, and medical terminology.",
    priorities: [
      { topic: "Prescription abbreviations", level: "Critical", why: "Errors in prescription reading can be fatal" },
      { topic: "Drug nomenclature (INN, brand names)", level: "Critical", why: "Correct drug identification prevents medication errors" },
      { topic: "Medical terminology roots", level: "High", why: "Understanding terminology enables communication with healthcare professionals" },
      { topic: "Pharmacopoeia terminology", level: "Medium", why: "Official standards require precise language" }
    ],
    keyConcepts: [
      "Latin abbreviations are universal in prescriptions",
      "INN ensures global drug identification",
      "Prescription errors from terminology misunderstanding can harm patients",
      "Medical roots enable understanding of any new term",
      "Pharmacopoeia contains official drug standards"
    ],
    examFocus: "Prescription interpretation, abbreviation identification, and drug nomenclature.",
    commonMistakes: [
      "Confusing similar abbreviations (PO vs PR, AC vs PC)",
      "Not knowing controlled substance prescription requirements",
      "Mixing up drug brand and generic names",
      "Forgetting that abbreviation standards vary by country"
    ],
    studyApproach: "Create flashcards for every abbreviation. Practice reading prescriptions. Learn Greek/Latin prefixes systematically."
  },

  // ═══ YEAR 2 ═════════════════════════════════════════════════════════════════
  "anatomy-pharm": {
    overview: "Human Anatomy provides the structural knowledge essential for understanding drug distribution, targeting, and clinical pharmacy practice.",
    priorities: [
      { topic: "Cardiovascular system", level: "Critical", why: "Blood flow determines drug distribution and cardiac drugs act here" },
      { topic: "GI tract anatomy", level: "Critical", why: "Primary site of oral drug absorption" },
      { topic: "Kidney structure", level: "High", why: "Glomerular filtration and tubular secretion determine drug excretion" },
      { topic: "Nervous system", level: "High", why: "CNS drug targets and blood-brain barrier" },
      { topic: "Liver anatomy", level: "High", why: "First-pass metabolism and hepatic drug clearance" }
    ],
    keyConcepts: [
      "GI anatomy determines oral drug absorption sites",
      "Blood-brain barrier limits CNS drug access",
      "Liver receives portal blood from GI — first-pass metabolism",
      "Kidney structure governs drug filtration and excretion",
      "Injection sites require surface anatomy knowledge"
    ],
    examFocus: "Organ system identification, clinical correlations, and drug distribution implications.",
    commonMistakes: [
      "Confusing first-pass metabolism with systemic circulation",
      "Not understanding why certain drugs can't cross the BBB",
      "Mixing up renal and hepatic clearance",
      "Forgetting anatomical landmarks for injection sites"
    ],
    studyApproach: "Use 3D anatomy apps. Label diagrams repeatedly. Study in the lab with models. Connect anatomy to drug targets."
  },
  "biochemistry-pharm": {
    overview: "Biochemistry explains how drugs interact with biological molecules — enzymes, receptors, and metabolic pathways.",
    priorities: [
      { topic: "Enzyme kinetics and inhibition", level: "Critical", why: "Many drugs are enzyme inhibitors — statins, ACE inhibitors, NSAIDs" },
      { topic: "Metabolic pathways", level: "Critical", why: "Drug metabolism follows these pathways; understanding them guides drug design" },
      { topic: "Protein structure and function", level: "High", why: "Drug targets are proteins — receptors, enzymes, transporters" },
      { topic: "Clinical biochemistry values", level: "High", why: "Lab values diagnose disease and monitor drug therapy" },
      { topic: "Vitamins and coenzymes", level: "Medium", why: "Vitamin deficiencies affect drug metabolism" }
    ],
    keyConcepts: [
      "Enzyme kinetics quantifies drug-enzyme interactions",
      "Metabolic pathways are drug targets",
      "Clinical lab values guide drug therapy monitoring",
      "Protein structure determines drug binding specificity",
      "Drug metabolism uses phase I and phase II reactions"
    ],
    examFocus: "Michaelis-Menten calculations, pathway diagrams, and clinical biochemistry interpretation.",
    commonMistakes: [
      "Confusing competitive and non-competitive inhibition effects on Km and Vmax",
      "Not connecting metabolic pathways to drug mechanisms",
      "Forgetting normal clinical lab values",
      "Mixing up phase I and phase II metabolism"
    ],
    studyApproach: "Draw metabolic pathways from memory. Practice enzyme kinetics. Connect pathways to drug mechanisms. Study clinical lab values."
  },
  "pharmaceutical-chemistry": {
    overview: "Pharmaceutical Chemistry teaches drug chemistry — synthesis, quality control, and standards that ensure drug safety and efficacy.",
    priorities: [
      { topic: "Quality control methods", level: "Critical", why: "Every drug must meet pharmacopoeia standards before release" },
      { topic: "Structure-activity relationships", level: "Critical", why: "SAR guides drug improvement and generic development" },
      { topic: "Drug synthesis routes", level: "High", why: "Synthesis determines cost and availability" },
      { topic: "Stability testing", level: "High", why: "Shelf life and storage conditions depend on stability data" },
      { topic: "Pharmacopoeia standards", level: "Medium", why: "Legal requirements for drug quality" }
    ],
    keyConcepts: [
      "Drug purity is regulated by pharmacopoeia standards",
      "SAR reveals essential structural features for activity",
      "Stability testing determines storage conditions",
      "Quality control ensures consistent drug quality",
      "Generic drugs must demonstrate bioequivalence"
    ],
    examFocus: "Quality control calculations, synthesis routes, and pharmacopoeia interpretation.",
    commonMistakes: [
      "Confusing different pharmacopoeia standards (Ph. Eur. vs USP)",
      "Not understanding stability testing conditions",
      "Ignoring impurity limits in quality control",
      "Forgetting that enantiomers may need separate testing"
    ],
    studyApproach: "Practice synthesis routes. Use HPLC in the lab. Study pharmacopoeia monographs. Connect chemistry to pharmacology."
  },
  "physiology-pharm": {
    overview: "Human Physiology explains how the body functions — essential for understanding drug effects, side effects, and therapeutic targets.",
    priorities: [
      { topic: "Cardiovascular physiology", level: "Critical", why: "Cardiac drugs require understanding heart function and blood pressure regulation" },
      { topic: "Renal physiology", level: "Critical", why: "Drug excretion and diuretic therapy depend on kidney function" },
      { topic: "GI physiology", level: "High", why: "Oral drug absorption depends on GI motility and secretion" },
      { topic: "Endocrine physiology", level: "High", why: "Hormonal drugs target endocrine feedback loops" },
      { topic: "Neural physiology", level: "High", why: "CNS drugs affect neurotransmitter systems" }
    ],
    keyConcepts: [
      "Drug absorption depends on GI physiology",
      "Renal clearance determines drug elimination rate",
      "Cardiac output affects drug distribution",
      "Hormonal feedback loops are drug targets",
      "Neurotransmitter systems are targets for CNS drugs"
    ],
    examFocus: "Physiological processes and their pharmaceutical implications.",
    commonMistakes: [
      "Not connecting physiology to drug mechanisms",
      "Confusing sympathetic and parasympathetic effects",
      "Forgetting normal physiological values",
      "Not understanding feedback loops in endocrinology"
    ],
    studyApproach: "Draw physiological processes. Connect every system to drug action. Study clinical values. Use Guyton or Boron textbooks."
  },
  "pharmaceutics-1": {
    overview: "Pharmaceutics I teaches how to formulate drugs into usable dosage forms — the art and science of pharmaceutical preparation.",
    priorities: [
      { topic: "Tablet formulation", level: "Critical", why: "Tablets are the most common dosage form — understanding excipients and manufacturing is essential" },
      { topic: "Sterile preparations", level: "Critical", why: "Parenteral and ophthalmic products must be sterile — safety critical" },
      { topic: "Emulsions and suspensions", level: "High", why: "Common dosage forms requiring stability knowledge" },
      { topic: "Semisolid dosage forms", level: "High", why: "Creams, ointments, and gels are widely used topically" },
      { topic: "Compounding techniques", level: "High", why: "Practical skill for community and hospital pharmacy" }
    ],
    keyConcepts: [
      "Excipients enable drug delivery and stability",
      "Tablet compression requires proper excipient selection",
      "Emulsions need emulsifiers for stability",
      "Parenteral preparations must be sterile and isotonic",
      "Dosage form affects bioavailability"
    ],
    examFocus: "Formulation calculations, compounding techniques, and dosage form characteristics.",
    commonMistakes: [
      "Using wrong excipients for the desired tablet property",
      "Not checking isotonicity for parenteral preparations",
      "Forgetting that particle size affects dissolution",
      "Not considering drug-excipient compatibility"
    ],
    studyApproach: "Practice compounding in the lab. Prepare tablets, suspensions, creams. Study USP monographs. Master formulation calculations."
  },

  // ═══ YEAR 3 ═════════════════════════════════════════════════════════════════
  "pharmacology-1": {
    overview: "Pharmacology I is the core of pharmaceutical education — understanding how drugs work, how they're processed, and how they interact.",
    priorities: [
      { topic: "Pharmacokinetics (ADME)", level: "Critical", why: "Determines drug dosing, frequency, and patient-specific adjustments" },
      { topic: "Pharmacodynamics — dose-response", level: "Critical", why: "Defines potency, efficacy, and therapeutic index" },
      { topic: "Autonomic pharmacology", level: "High", why: "Cholinergic and adrenergic drugs affect multiple organ systems" },
      { topic: "Drug interactions", level: "High", why: "Clinical pharmacists must identify and manage interactions" },
      { topic: "Pharmacogenomics", level: "Medium", why: "Personalized medicine based on genetic variation" }
    ],
    keyConcepts: [
      "ADME determines drug concentration at target site",
      "Dose-response curves define therapeutic window",
      "Receptor binding determines drug selectivity",
      "Drug interactions can be therapeutic or harmful",
      "Pharmacogenomics enables personalized dosing"
    ],
    examFocus: "Pharmacokinetic calculations, dose-response interpretation, and drug classification by mechanism.",
    commonMistakes: [
      "Confusing potency (EC50) with efficacy (Emax)",
      "Forgetting first-pass metabolism in oral dosing",
      "Not adjusting doses for renal/hepatic impairment",
      "Mixing up agonists and antagonists"
    ],
    studyApproach: "Calculate dosing regimens. Draw dose-response curves. Make drug classification tables. Study drug interactions systematically."
  },
  "microbiology-pharm": {
    overview: "Microbiology & Immunology teaches the organisms causing infectious diseases and the immune responses that combat them.",
    priorities: [
      { topic: "Antibiotic mechanisms and spectra", level: "Critical", why: "Choosing the right antibiotic requires understanding organism and drug" },
      { topic: "Antibiotic resistance mechanisms", level: "Critical", why: "Resistance patterns guide empiric therapy" },
      { topic: "Gram stain classification", level: "High", why: "Determines initial antibiotic choice" },
      { topic: "Vaccine types and schedules", level: "High", why: "Pharmacists administer and recommend vaccines" },
      { topic: "Hospital infection control", level: "Medium", why: "Pharmacists support infection prevention programs" }
    ],
    keyConcepts: [
      "MIC guides antibiotic dosing and selection",
      "Resistance mechanisms determine antibiotic effectiveness",
      "Gram classification guides empiric therapy",
      "Vaccines create immunological memory",
      "Antibiotic stewardship reduces resistance development"
    ],
    examFocus: "Antibiotic classification, resistance mechanisms, and clinical infection management.",
    commonMistakes: [
      "Not knowing which antibiotics cover which organisms",
      "Confusing bacteriostatic with bactericidal antibiotics",
      "Forgetting that viral infections don't respond to antibiotics",
      "Not considering drug allergies before prescribing"
    ],
    studyApproach: "Make antibiotic classification charts. Study resistance mechanisms. Practice culture interpretation. Connect microbiology to clinical cases."
  },
  "medicinal-chemistry": {
    overview: "Medicinal Chemistry explains drug design at the molecular level — how structure determines activity and how new drugs are discovered.",
    priorities: [
      { topic: "Structure-activity relationships (SAR)", level: "Critical", why: "Understanding which molecular features are essential for drug activity" },
      { topic: "Lipinski's Rule of Five", level: "Critical", why: "Predicts oral bioavailability — fundamental for drug design" },
      { topic: "Bioisosterism", level: "High", why: "Replace functional groups to improve drug properties" },
      { topic: "Pharmacophore concept", level: "High", why: "Minimum features required for biological activity" },
      { topic: "Computer-aided drug design", level: "Medium", why: "Modern drug discovery relies on computational tools" }
    ],
    keyConcepts: [
      "SAR reveals essential structural features for activity",
      "Bioisosteres maintain activity while improving properties",
      "Lipinski's rules predict oral drug absorption",
      "Pharmacophore models guide new drug design",
      "Prodrugs are activated by metabolism in the body"
    ],
    examFocus: "SAR analysis, Lipinski's rule application, and drug design principles.",
    commonMistakes: [
      "Not understanding how small structural changes affect activity",
      "Confusing pharmacophore with pharmacokinetic profile",
      "Forgetting to consider metabolism in drug design",
      "Ignoring stereochemistry in SAR analysis"
    ],
    studyApproach: "Study SAR for each drug class. Use molecular modeling software. Read drug development case studies. Practice Lipinski's rules."
  },
  "pharmaceutical-analysis": {
    overview: "Pharmaceutical Analysis teaches the analytical methods used to test drug identity, purity, potency, and stability.",
    priorities: [
      { topic: "HPLC operation and interpretation", level: "Critical", why: "Gold standard for drug purity and potency testing" },
      { topic: "Method validation", level: "Critical", why: "Ensures analytical results are reliable and reproducible" },
      { topic: "UV-Vis spectrophotometry", level: "High", why: "Quick drug quantification method" },
      { topic: "Dissolution testing", level: "High", why: "Predicts in vivo drug release from dosage forms" },
      { topic: "Pharmacopoeial methods", level: "Medium", why: "Legally mandated quality control procedures" }
    ],
    keyConcepts: [
      "HPLC separates and quantifies drug compounds",
      "Method validation ensures analytical reliability",
      "Dissolution testing predicts drug release performance",
      "Pharmacopoeial methods are legally mandated",
      "Validation parameters: specificity, linearity, accuracy, precision"
    ],
    examFocus: "HPLC calculations, method validation parameters, and analytical problem solving.",
    commonMistakes: [
      "Not understanding HPLC column chemistry",
      "Forgetting to validate methods before use",
      "Confusing LOD with LOQ",
      "Not considering sample preparation effects"
    ],
    studyApproach: "Practice HPLC operation. Master titration calculations. Learn to read spectra. Study pharmacopoeia monographs."
  },
  "pharmaceutics-2": {
    overview: "Pharmaceutics II covers advanced drug delivery — bioavailability, controlled release, and novel delivery systems.",
    priorities: [
      { topic: "Biopharmaceutics Classification System", level: "Critical", why: "BCS predicts absorption and guides formulation development" },
      { topic: "Bioequivalence testing", level: "Critical", why: "Generic drug approval requires demonstrating bioequivalence" },
      { topic: "Controlled-release formulations", level: "High", why: "Improve patient compliance and therapeutic outcomes" },
      { topic: "Novel drug delivery (liposomes, nanoparticles)", level: "High", why: "Advanced systems for targeted and sustained delivery" },
      { topic: "Pharmacokinetic modeling", level: "Medium", why: "Predict drug behavior in the body" }
    ],
    keyConcepts: [
      "BCS Class I has best oral absorption",
      "Bioequivalence: AUC and Cmax within 80-125% of reference",
      "Controlled release maintains steady plasma levels",
      "Nanoparticles enable targeted drug delivery",
      "PK modeling predicts dosing requirements"
    ],
    examFocus: "BCS classification, bioequivalence calculations, and controlled-release design.",
    commonMistakes: [
      "Confusing BCS classes and their implications",
      "Not understanding what bioequivalence limits mean",
      "Forgetting that controlled release can have dose dumping risk",
      "Confusing zero-order and first-order release kinetics"
    ],
    studyApproach: "Calculate bioavailability parameters. Design controlled-release formulations. Study BCS classification. Use PK modeling software."
  },
  "pharmacognosy": {
    overview: "Pharmacognosy covers natural product drugs — plant-derived medicines, extraction methods, and quality control of herbal drugs.",
    priorities: [
      { topic: "Major alkaloid drug sources", level: "Critical", why: "Many life-saving drugs originate from plants" },
      { topic: "Extraction methods", level: "High", why: "Proper extraction determines drug yield and purity" },
      { topic: "Quality control of herbal drugs", level: "High", why: "Standardization ensures consistent therapeutic effect" },
      { topic: "Herbal-drug interactions", level: "High", why: "Can cause serious adverse effects" },
      { topic: "Glycosides and terpenes", level: "Medium", why: "Important classes of natural drugs" }
    ],
    keyConcepts: [
      "Many blockbuster drugs are plant-derived",
      "Extraction method affects active compound yield",
      "Herbal-drug interactions can be dangerous",
      "Quality control requires standardization",
      "Natural products inspire new drug design"
    ],
    examFocus: "Drug sources, extraction methods, and pharmacological activities of natural products.",
    commonMistakes: [
      "Not knowing major drug sources (morphine = opium poppy)",
      "Confusing extraction methods and their applications",
      "Ignoring herbal-drug interactions",
      "Not understanding quality control requirements for herbal products"
    ],
    studyApproach: "Study plant identification. Practice extraction in the lab. Learn alkaloid classification. Study herbal-drug interactions."
  },

  // ═══ YEAR 4 ═════════════════════════════════════════════════════════════════
  "pharmacology-2": {
    overview: "Pharmacology II covers the systemic drugs pharmacists use daily — cardiovascular, CNS, antimicrobial, and anticancer therapy.",
    priorities: [
      { topic: "Antimicrobial selection", level: "Critical", why: "Pharmacists must recommend appropriate antibiotics based on organism and site" },
      { topic: "Cardiovascular drug classes", level: "Critical", why: "Most prescribed drug category — requires deep knowledge" },
      { topic: "CNS drug classes", level: "High", why: "Complex pharmacology with significant side effects" },
      { topic: "Anticancer drug mechanisms", level: "High", why: "Targeted therapy requires understanding molecular targets" },
      { topic: "Drug interactions", level: "High", why: "Polypharmacy patients are at highest risk" }
    ],
    keyConcepts: [
      "Antibiotic selection depends on organism, site, and resistance",
      "Cardiovascular drugs require monitoring parameters",
      "CNS drugs have complex receptor profiles and side effects",
      "Anticancer drugs target specific molecular pathways",
      "Drug interactions can be prevented by pharmacist vigilance"
    ],
    examFocus: "Drug classification, mechanism, side effects, and clinical scenarios.",
    commonMistakes: [
      "Not knowing first-line vs second-line drug choices",
      "Confusing drug classes with similar names",
      "Forgetting monitoring parameters for each drug class",
      "Not considering patient comorbidities in drug selection"
    ],
    studyApproach: "Organize drugs by therapeutic class. Make comparison tables. Study drug interactions. Practice clinical case scenarios."
  },
  "pharmaceutical-technology": {
    overview: "Pharmaceutical Technology covers industrial-scale drug manufacturing, GMP, and regulatory compliance.",
    priorities: [
      { topic: "GMP principles", level: "Critical", why: "Legal requirement for pharmaceutical manufacturing" },
      { topic: "Tablet manufacturing processes", level: "Critical", why: "Most common dosage form — understanding manufacturing is essential" },
      { topic: "Sterile product manufacturing", level: "High", why: "Safety critical — contamination can be fatal" },
      { topic: "Process validation", level: "High", why: "Demonstrates manufacturing consistency" },
      { topic: "Regulatory affairs", level: "Medium", why: "Understanding the approval process" }
    ],
    keyConcepts: [
      "GMP ensures consistent pharmaceutical quality",
      "Tablet manufacturing: compression, granulation, coating",
      "Sterile products require aseptic technique",
      "Process validation proves manufacturing is reproducible",
      "Regulatory compliance is mandatory"
    ],
    examFocus: "GMP requirements, manufacturing processes, and quality assurance principles.",
    commonMistakes: [
      "Not understanding the difference between validation and verification",
      "Confusing aseptic technique with sterile technique",
      "Ignoring environmental monitoring requirements",
      "Forgetting documentation requirements in GMP"
    ],
    studyApproach: "Study real GMP regulations. Visit manufacturing facilities. Practice aseptic technique. Understand scale-up challenges."
  },
  "toxicology": {
    overview: "Toxicology teaches how to recognize, manage, and prevent drug toxicity — essential for patient safety and emergency response.",
    priorities: [
      { topic: "Antidotes for common poisonings", level: "Critical", why: "Knowing antidotes saves lives in emergencies" },
      { topic: "Drug overdose management", level: "Critical", why: "Pharmacists are consulted about poisonings regularly" },
      { topic: "Organ-specific toxicity", level: "High", why: "Liver and kidney toxicity are most common drug-induced problems" },
      { topic: "Dose-response in toxicology", level: "High", why: "Understanding that dose determines toxicity" },
      { topic: "Pharmacovigilance connection", level: "Medium", why: "Reporting adverse events is a pharmacist's duty" }
    ],
    keyConcepts: [
      "'The dose makes the poison' — toxicity depends on dose",
      "Antidotes reverse specific toxic effects",
      "Liver is the primary organ of drug toxicity",
      "Chronic exposure causes cumulative damage",
      "Adverse drug reactions are a leading cause of hospital admissions"
    ],
    examFocus: "Antidote identification, overdose management, and toxicity classification.",
    commonMistakes: [
      "Not knowing common antidotes",
      "Forgetting that some toxicities have no specific antidote",
      "Not considering drug interactions in toxicity",
      "Ignoring chronic toxicity assessment"
    ],
    studyApproach: "Memorize antidotes. Study poison control cases. Practice clinical toxicology scenarios. Know emergency management algorithms."
  },
  "clinical-pharmacy": {
    overview: "Clinical Pharmacy applies all pharmaceutical knowledge to direct patient care — optimizing medication therapy and improving outcomes.",
    priorities: [
      { topic: "Medication therapy management", level: "Critical", why: "Core competency for clinical pharmacists" },
      { topic: "Patient counseling skills", level: "Critical", why: "Improving adherence is a key pharmacist role" },
      { topic: "Drug information services", level: "High", why: "Pharmacists are drug information experts" },
      { topic: "Medication reconciliation", level: "High", why: "Prevents errors during care transitions" },
      { topic: "Chronic disease management", level: "Medium", why: "Long-term medication optimization" }
    ],
    keyConcepts: [
      "Pharmaceutical care optimizes drug therapy outcomes",
      "Medication reconciliation prevents adverse drug events",
      "Patient counseling improves adherence",
      "Drug interactions are preventable with pharmacist vigilance",
      "Interdisciplinary collaboration improves patient care"
    ],
    examFocus: "Clinical case analysis, patient counseling scenarios, and drug information queries.",
    commonMistakes: [
      "Not considering the whole patient (comorbidities, allergies, preferences)",
      "Failing to identify clinically significant interactions",
      "Not documenting pharmaceutical care activities",
      "Using technical language with patients"
    ],
    studyApproach: "Practice patient counseling. Study drug interactions. Complete clinical case studies. Observe clinical pharmacists."
  },
  "pharmacotherapy": {
    overview: "Pharmacotherapy applies evidence-based medicine to select optimal drug therapy for major disease states.",
    priorities: [
      { topic: "Hypertension management", level: "Critical", why: "Most common chronic condition — pharmacists manage daily" },
      { topic: "Diabetes management", level: "Critical", why: "Complex drug therapy requiring dose titration" },
      { topic: "Antibiotic selection", level: "Critical", why: "Empiric therapy requires knowledge of resistance patterns" },
      { topic: "Pain management", level: "High", why: "WHO pain ladder guides therapy" },
      { topic: "Asthma/COPD stepwise therapy", level: "Medium", why: "Guidelines-based approach" }
    ],
    keyConcepts: [
      "Evidence-based guidelines guide drug selection",
      "Patient-specific factors modify standard therapy",
      "Monitoring parameters ensure therapeutic effectiveness",
      "Drug selection balances efficacy, safety, cost, and preference",
      "Treatment evolves with new clinical evidence"
    ],
    examFocus: "Clinical case management, drug selection rationale, and monitoring plan development.",
    commonMistakes: [
      "Not individualizing therapy for patient-specific factors",
      "Forgetting to consider drug interactions",
      "Not knowing first-line vs second-line treatments",
      "Ignoring monitoring parameters"
    ],
    studyApproach: "Study current guidelines. Practice case-based problems. Learn first-line drug choices. Know monitoring parameters."
  },

  // ═══ YEAR 5 ═════════════════════════════════════════════════════════════════
  "pharmacy-practice": {
    overview: "Pharmacy Practice is where you become a pharmacist — applying all knowledge in real clinical settings.",
    priorities: [
      { topic: "Prescription dispensing accuracy", level: "Critical", why: "Every prescription must be verified for correctness" },
      { topic: "Patient counseling", level: "Critical", why: "Directly improves medication adherence and outcomes" },
      { topic: "Clinical pharmacy services", level: "High", why: "Expanding role of pharmacists in healthcare" },
      { topic: "Medication safety", level: "High", why: "Preventing errors is a core pharmacist responsibility" }
    ],
    keyConcepts: [
      "Dispensing accuracy is non-negotiable",
      "Patient counseling improves outcomes",
      "Pharmacists are the most accessible healthcare professionals",
      "Medication reconciliation prevents adverse events",
      "Interprofessional collaboration enhances patient care"
    ],
    examFocus: "Prescription verification, patient counseling scenarios, and clinical problem solving.",
    commonMistakes: [
      "Not checking drug interactions before dispensing",
      "Forgetting to counsel on high-alert medications",
      "Not documenting clinical interventions",
      "Ignoring patient-specific factors in drug selection"
    ],
    studyApproach: "Observe experienced pharmacists. Practice prescription verification. Develop counseling skills. Document clinical experiences."
  },
  "pharmacovigilance": {
    overview: "Pharmacovigilance monitors drug safety after market approval — detecting, assessing, and preventing adverse drug reactions.",
    priorities: [
      { topic: "ADR classification", level: "Critical", why: "Type A (predictable) vs Type B (idiosyncratic) management differs" },
      { topic: "Spontaneous reporting systems", level: "Critical", why: "Detecting rare ADRs requires reporting" },
      { topic: "Signal detection", level: "High", why: "Identifying new safety concerns from data" },
      { topic: "Risk management", level: "High", why: "Balancing drug benefits with safety risks" }
    ],
    keyConcepts: [
      "Type A ADRs are dose-dependent and predictable",
      "Type B ADRs are unpredictable and often serious",
      "Spontaneous reporting detects rare ADRs",
      "Signal detection requires statistical and clinical expertise",
      "Benefit-risk assessment guides regulatory decisions"
    ],
    examFocus: "ADR classification, reporting requirements, and signal assessment.",
    commonMistakes: [
      "Not reporting suspected ADRs",
      "Confusing ADR classification types",
      "Not understanding signal detection methods",
      "Ignoring post-marketing safety data"
    ],
    studyApproach: "Study landmark drug safety cases. Practice writing ADR reports. Learn reporting systems (MedWatch, Yellow Card)."
  },
  "pharmacy-ethics": {
    overview: "Pharmacy Ethics ensures responsible practice — patient welfare, confidentiality, and professional integrity.",
    priorities: [
      { topic: "Patient confidentiality", level: "Critical", why: "Legal and ethical obligation to protect patient information" },
      { topic: "Controlled substance regulations", level: "Critical", why: "Preventing diversion and abuse" },
      { topic: "Professional responsibility", level: "High", why: "Legal liability for pharmacy errors" },
      { topic: "Ethical dilemmas in practice", level: "Medium", why: "Balancing competing interests" }
    ],
    keyConcepts: [
      "Patient welfare is the pharmacist's primary responsibility",
      "Confidentiality protects patient trust",
      "Controlled substances are strictly regulated",
      "Professional conduct is guided by codes of ethics",
      "Ethical decision-making requires consideration of all stakeholders"
    ],
    examFocus: "Ethical case analysis, legal requirements, and professional conduct scenarios.",
    commonMistakes: [
      "Not understanding controlled substance prescription requirements",
      "Failing to maintain patient confidentiality",
      "Not reporting ethical concerns",
      "Confusing legal compliance with ethical behavior"
    ],
    studyApproach: "Study your country's pharmaceutical legislation. Read ethics cases. Discuss dilemmas in groups. Learn controlled substance rules."
  },
  "thesis-pharm": {
    overview: "Your Bachelor Thesis is the capstone — demonstrating research ability and pharmaceutical expertise.",
    priorities: [
      { topic: "Research methodology", level: "Critical", why: "Proper methodology ensures valid, reproducible results" },
      { topic: "Literature review", level: "Critical", why: "Identifies knowledge gaps and justifies the research" },
      { topic: "Experimental design", level: "High", why: "Controls and replication ensure result validity" },
      { topic: "Thesis writing", level: "High", why: "Clear communication is as important as technical work" }
    ],
    keyConcepts: [
      "Good research starts with a specific, answerable question",
      "Literature review identifies state-of-the-art",
      "Experimental design must include controls",
      "Results require statistical validation",
      "A thesis demonstrates research mastery"
    ],
    examFocus: "Thesis evaluation and oral defense.",
    commonMistakes: [
      "Choosing a topic too broad or too narrow",
      "Not consulting supervisor regularly",
      "Starting to write too late",
      "Not including proper controls in experiments"
    ],
    studyApproach: "Choose an exciting supervisor. Start literature review early. Write methods while doing experiments. Practice defense."
  },
  "pharmacy-management": {
    overview: "Pharmacy Management teaches the business and leadership skills needed to run efficient, patient-centered pharmacy services.",
    priorities: [
      { topic: "Inventory management", level: "Critical", why: "Efficient stock management prevents shortages and waste" },
      { topic: "Financial management", level: "High", why: "Sustainable pharmacy requires financial viability" },
      { topic: "Leadership skills", level: "High", why: "Pharmacists lead teams and services" },
      { topic: "Healthcare economics", level: "Medium", why: "Understanding pricing and reimbursement" }
    ],
    keyConcepts: [
      "Inventory management prevents stockouts and expiry waste",
      "Financial viability enables quality patient care",
      "Leadership drives pharmacy innovation",
      "Healthcare economics influences drug access"
    ],
    examFocus: "Business plan development, inventory calculations, and management scenarios.",
    commonMistakes: [
      "Ignoring the financial aspects of pharmacy practice",
      "Not using data for decision making",
      "Failing to adapt to changing healthcare landscape",
      "Not investing in staff development"
    ],
    studyApproach: "Study real pharmacy business models. Analyze pharmaceutical pricing. Practice inventory calculations. Create business plans."
  }
};

// Helper function
export function getPharmacyEducationalGuide(subjectId) {
  return PHARMACY_EDUCATIONAL_GUIDE[subjectId] || null;
}
