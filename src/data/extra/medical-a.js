export default [
  {
    id: 'veterinary', name: 'Veterinary Medicine', icon: '🐾', university: 'University of Sarajevo',
    color: '#d06080', group: 'medical', ects: 360,
    description: 'Faculty of Veterinary Medicine — 6-year integrated program (360 ECTS) in animal health, veterinary surgery, clinical practice and food safety.',
    prefix: 'vet',
    books: [
      ['Veterinary Medicine: Diseases of Cattle, Horses, Sheep, Pigs and Goats', 'Constable et al.', 2017],
      ['Veterinary Anatomy and Physiology', 'Various authors', 2020],
      ['Veterinary Surgery: Small Animal', 'Tobias and Johnston', 2018],
      ['Veterinary Parasitology', 'Taylor, Coop and Wall', 2016]
    ],
    websites: [
      ['World Organisation for Animal Health', 'https://www.woah.org/', 'Global animal health standards and disease reports'],
      ['American Veterinary Medical Association', 'https://www.avma.org/', 'Clinical resources and animal health news'],
      ['VetFolio', 'https://www.vetfolio.com/', 'Veterinary continuing education library']
    ],
    plan: [
      { title: 'Preclinical Foundations', description: 'Anatomy, physiology and chemistry that explain how healthy animals function.', subjects: [
        ['Veterinary Anatomy', 3, 'Skeletal system;Muscular system;Thoracic limb;Pelvic limb;Visceral anatomy', 'Structure determines function;Species differences shape anatomy;Anatomy guides clinical examination', 'Dogs and cats have different joint angles;Hoof structure carries the weight of cattle'],
        ['Veterinary Physiology', 4, 'Cardiovascular system;Respiratory system;Renal physiology;Endocrine system;Digestive physiology', 'Homeostasis keeps body systems stable;Ruminant digestion differs from monogastric;Stress changes physiological values', 'Cattle have four stomach compartments;Rectal temperature of a dog is 38 to 39 degrees', 'Written exam (60%) + Lab practical (40%)'],
        ['Animal Chemistry and Biochemistry', 3, 'Amino acids and proteins;Carbohydrates;Lipids;Enzymes;Metabolic pathways', 'Enzymes speed up body reactions;Metabolism converts feed into energy;pH balance is vital for animals', 'Rumen microbes digest cellulose;Blood glucose is tightly regulated in mammals']
      ]},
      { title: 'Animal Health Sciences', description: 'Pathology, microbiology and pharmacology — the science of disease and treatment in animals.', subjects: [
        ['Veterinary Pathology', 4, 'Cell injury;Inflammation;Tissue repair;Neoplasia;Organ pathology', 'Inflammation is a protective response;Necrosis and apoptosis differ;Lesions reveal disease history', 'Inflammation has five classic signs;Tumors are classified by tissue of origin'],
        ['Veterinary Microbiology', 4, 'Bacteria;Viruses;Fungi;Zoonotic pathogens;Diagnostic methods', 'Zoonoses spread from animals to humans;Culture and PCR confirm diagnosis;Antibiotic resistance is rising', 'Rabies is a fatal zoonotic virus;Brucellosis affects livestock and humans'],
        ['Veterinary Pharmacology', 4, 'Pharmacokinetics;Drug classes;Dosing in animals;Drug residues;Antimicrobial stewardship', 'Body size changes drug dose;Species differ in drug metabolism;Residue limits protect food safety', 'Cats cannot metabolize some drugs well;Withdrawal times protect the food chain', 'Written exam (50%) + Case dosing task (50%)']
      ]},
      { title: 'Clinical Sciences', description: 'Internal medicine, surgery and diagnostics for companion and farm animals.', subjects: [
        ['Veterinary Internal Medicine', 4, 'History taking;Clinical examination;Cardiorespiratory disease;Gastrointestinal disease;Endocrine disease', 'A good history narrows the diagnosis;Systematic examination prevents missed signs;Lab results support clinical judgment', 'Cough and exercise intolerance point to heart disease;Diabetes mellitus is common in older cats'],
        ['Veterinary Surgery', 4, 'Asepsis;Anesthesia;Wound management;Soft tissue surgery;Orthopedic surgery', 'Asepsis prevents surgical infection;Anesthesia must match patient condition;Wound healing depends on blood supply', 'Most small animal spays are routine procedures;External fixation stabilizes fractures'],
        ['Veterinary Diagnostics', 3, 'Ultrasound;Radiography;Hematology;Clinical chemistry;Microscopy', 'Rational testing answers clinical questions;Images must be read systematically;Lab reference ranges vary by species', 'Ultrasound is safe for pregnancy checks;Blood smears reveal blood parasites']
      ]},
      { title: 'Specialized Veterinary Fields', description: 'Parasitology, reproduction and infectious disease control across species.', subjects: [
        ['Veterinary Parasitology', 4, 'Protozoa;Nematodes;Cestodes;Ectoparasites;Antiparasitic resistance', 'Parasite life cycles guide prevention;Vectors spread many diseases;Resistance requires rotation of products', 'Ticks transmit Lyme disease;Ascaris worms cause growth loss in pigs'],
        ['Veterinary Reproduction', 4, 'Estrous cycle;Pregnancy;Parturition;Reproductive disorders;Artificial insemination', 'Cycle length varies by species;Nutrition affects fertility;Monitoring prevents calving losses', 'The bovine estrous cycle is about 21 days;Most mares ovulate near the middle of estrus'],
        ['Veterinary Infectious Diseases', 4, 'Viral diseases;Bacterial diseases;Epidemiology;Vaccination;Biosecurity', 'Vaccination prevents outbreaks;Biosecurity blocks disease entry;Surveillance tracks disease spread', 'Foot and mouth disease spreads rapidly;Ring vaccination controls rabies outbreaks', 'Written exam (60%) + Case report (40%)']
      ]},
      { title: 'Clinical Practice', description: 'Applied clinical work with supervised cases on companion and farm animals.', subjects: [
        ['Clinical Practice I', 4, 'Case workup;Treatment planning;Client communication;Medical records;Team work', 'Records support continuity of care;Clear communication improves compliance;Ethics guide animal care decisions', 'Structured SOAP notes organize cases;Informed consent is required for surgery', 'Portfolio (60%) + Practical assessment (40%)'],
        ['Veterinary Public Health', 4, 'Food safety;Zoonotic disease control;Slaughterhouse inspection;One Health;Epidemiological surveillance', 'One Health links human animal and environment health;Inspection prevents foodborne illness;Surveillance protects populations', 'Brucellosis and salmonella are key food safety risks;Milk pasteurization saves lives']
      ]},
      { title: 'Final Clinical Rotations', description: 'Rotation-based practice and the final thesis on a veterinary topic.', subjects: [
        ['Clinical Rotations', 5, 'Small animal clinic;Large animal clinic;Surgery;Diagnostics;Emergency care', 'Clinical exposure builds confidence;Every rotation teaches a workflow;Reflection improves practice', 'Emergency triage follows ABCDE;Common farm visits start with herd assessment', 'Supervisor evaluation (60%) + Rotations logbook (40%)'],
        ['Veterinary Thesis', 5, 'Research question;Literature review;Data collection;Statistical analysis;Thesis writing', 'A focused question guides the thesis;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves scientific quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
