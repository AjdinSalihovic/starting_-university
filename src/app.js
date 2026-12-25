// ═══════════════════════════════════════════════════════════════════════════════
// Starting University — Multi-Faculty Curriculum Platform
// ═══════════════════════════════════════════════════════════════════════════════

import { CURRICULUM, DISEASE_INDEX, GLOSSARY, STUDY_METHODOLOGY, ONLINE_RESOURCES, SUBJECT_RESOURCES, LEARNING_PLATFORMS, QUICK_LINKS, EDUCATIONAL_GUIDE, getEducationalGuide, searchData, IT_CURRICULUM, IT_SUBJECT_RESOURCES, IT_EDUCATIONAL_GUIDE, getITEducationalGuide, getITSubjectResources, LAW_CURRICULUM, LAW_SUBJECT_RESOURCES, LAW_EDUCATIONAL_GUIDE, getLawEducationalGuide, getLawSubjectResources, BIOENG_CURRICULUM, BIOENG_SUBJECT_RESOURCES, BIOENG_EDUCATIONAL_GUIDE, getBioengEducationalGuide, getBioengSubjectResources, EE_CURRICULUM, EE_SUBJECT_RESOURCES, EE_EDUCATIONAL_GUIDE, getEEEducationalGuide, getEESubjectResources, PHARMACY_CURRICULUM, PHARMACY_SUBJECT_RESOURCES, PHARMACY_EDUCATIONAL_GUIDE, getPharmacyEducationalGuide, getPharmacySubjectResources, DENTISTRY_CURRICULUM, DENTISTRY_SUBJECT_RESOURCES, DENTISTRY_EDUCATIONAL_GUIDE, getDentistryEducationalGuide, getDentistrySubjectResources, FOOD_TECH_CURRICULUM, FOOD_TECH_SUBJECT_RESOURCES, FOOD_TECH_EDUCATIONAL_GUIDE, getFoodTechEducationalGuide, getFoodTechSubjectResources, SPORTS_SCIENCE_CURRICULUM, SPORTS_SCIENCE_SUBJECT_RESOURCES, SPORTS_SCIENCE_EDUCATIONAL_GUIDE, getSportsScienceEducationalGuide, getSportsScienceSubjectResources, MECH_CURRICULUM, MECH_SUBJECT_RESOURCES, MECH_EDUCATIONAL_GUIDE, getMechEducationalGuide, getMechSubjectResources, ARCH_CURRICULUM, ARCH_SUBJECT_RESOURCES, ARCH_EDUCATIONAL_GUIDE, getArchEducationalGuide, getArchSubjectResources, MINING_CURRICULUM, MINING_SUBJECT_RESOURCES, MINING_EDUCATIONAL_GUIDE, getMiningEducationalGuide, getMiningSubjectResources, ECONOMICS_CURRICULUM, ECONOMICS_SUBJECT_RESOURCES, ECONOMICS_EDUCATIONAL_GUIDE, getEconomicsEducationalGuide, getEconomicsSubjectResources, PHILOSOPHY_CURRICULUM, PHILOSOPHY_SUBJECT_RESOURCES, PHILOSOPHY_EDUCATIONAL_GUIDE, getPhilosophyEducationalGuide, getPhilosophySubjectResources, EDUCATION_CURRICULUM, EDUCATION_SUBJECT_RESOURCES, EDUCATION_EDUCATIONAL_GUIDE, getEducationEducationalGuide, getEducationSubjectResources, FORESTRY_CURRICULUM, FORESTRY_SUBJECT_RESOURCES, FORESTRY_EDUCATIONAL_GUIDE, getForestryEducationalGuide, getForestrySubjectResources, GRAPHIC_DESIGN_CURRICULUM, GRAPHIC_DESIGN_SUBJECT_RESOURCES, GRAPHIC_DESIGN_EDUCATIONAL_GUIDE, getGraphicDesignEducationalGuide, getGraphicDesignSubjectResources, MSc_CS_CURRICULUM, MSc_SE_CURRICULUM, MSc_AI_CURRICULUM, MSc_IS_CURRICULUM, MSc_EEE_CURRICULUM, MSc_MECH_CURRICULUM, MSc_ARCH_CURRICULUM, MSc_INDUSTRIAL_CURRICULUM, MSc_AUTOMATION_ROBOTICS_CURRICULUM, MSc_TELECOM_CURRICULUM, MSc_BIOENG_CURRICULUM, MSc_COMP_BIO_CURRICULUM, MSc_ENERGY_CURRICULUM, LLM_INTL_LAW_CURRICULUM, MSc_LAW_PRIVATE_CURRICULUM, MSc_LAW_PUBLIC_CURRICULUM, MBA_CURRICULUM, MSc_INTL_BUSINESS_CURRICULUM, MSc_ECONOMICS_CURRICULUM, MSc_FINANCE_BANKING_CURRICULUM, MA_POLSCI_IR_CURRICULUM, MA_DIPLOMACY_CURRICULUM, MA_CONFLICT_RECONCILIATION_CURRICULUM, MA_ENGLISH_CURRICULUM, MSc_CLINICAL_PSYCH_CURRICULUM, MFA_VISUAL_ARTS_CURRICULUM, MSc_HEALTH_STUDIES_CURRICULUM, PHD_CS_CURRICULUM, PHD_EEE_CURRICULUM, PHD_MECH_CURRICULUM, PHD_INDUSTRIAL_CURRICULUM, PHD_CIVIL_CURRICULUM, PHD_BIOENG_CURRICULUM, PHD_MANAGEMENT_CURRICULUM, PHD_ECONOMICS_CURRICULUM, PHD_LAW_CURRICULUM, PHD_POLSCI_CURRICULUM, PHD_ENGLISH_CURRICULUM, PHD_PSYCHOLOGY_CURRICULUM, PHD_IS_CURRICULUM, PHD_MEDICAL_SCIENCES_CURRICULUM, PHD_FILM_CURRICULUM, PHD_GLOBAL_STUDIES_CURRICULUM, PHD_EDUCATION_CURRICULUM, MASTER_EDUCATIONAL_GUIDE, MASTER_SUBJECT_RESOURCES, getMasterEducationalGuide, getMasterSubjectResources, PHD_EDUCATIONAL_GUIDE, PHD_SUBJECT_RESOURCES, getPhdEducationalGuide, getPhdSubjectResources } from './data/curriculum.js';
import { RESOURCE_URLS } from './data/resources.js';
import { t, getLang, setLang, toggleLang } from './data/translations.js';
import { EXTRA_FACULTIES } from './data/extra-faculties.js';

// ─── Faculty Registry ───────────────────────────────────────────────────────

const FACULTY_GROUPS = [
  { id: 'medical', name: 'Medical & Health Sciences', icon: '🏥', color: '#d06080' },
  { id: 'engineering', name: 'Engineering & Technology', icon: '⚙️', color: '#4a90d9' },
  { id: 'law-social', name: 'Law, Business & Social Sciences', icon: '⚖️', color: '#e8a840' },
  { id: 'sciences-design', name: 'Sciences & Biotechnology', icon: '🧬', color: '#8a6cc8' },
  { id: 'master', name: 'Master Programs', icon: '🎓', color: '#5a9fd4' },
  { id: 'phd', name: 'PhD & Doctoral Programs', icon: '🔬', color: '#c45a7c' },
];

const FACULTIES = [
  // ═══ Medical & Health Sciences ═══════════════════════════════════════════
  {
    id: 'medicina',
    name: 'Medicine',
    icon: '⚕️',
    university: 'University of Sarajevo • University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Medicine — 6-year integrated master program covering preclinical and clinical medical sciences.',
    years: 6,
    ects: 360,
    subjectCount: 43,
    color: '#d06080',
    group: 'medical',
    curriculum: CURRICULUM,
    ready: true,
  },
  {
    id: 'dentistry',
    name: 'Dentistry',
    icon: '🦷',
    university: 'University of Sarajevo',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Dentistry — 5-year integrated master program (300 ECTS) in dental medicine, oral surgery, and orthodontics.',
    years: 5,
    ects: 300,
    subjectCount: 25,
    color: '#e8d840',
    group: 'medical',
    curriculum: DENTISTRY_CURRICULUM,
    subjectResources: DENTISTRY_SUBJECT_RESOURCES,
    educationalGuide: DENTISTRY_EDUCATIONAL_GUIDE,
    getEduGuide: getDentistryEducationalGuide,
    getResources: getDentistrySubjectResources,
    ready: true,
  },
  {
    id: 'pharmacy',
    name: 'Pharmacy',
    icon: '💊',
    university: 'University of Sarajevo • University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Pharmacy — 5-year integrated master program (300 ECTS) in pharmaceutical sciences, drug development, and clinical pharmacy.',
    years: 5,
    ects: 300,
    subjectCount: 27,
    color: '#4caf7c',
    group: 'medical',
    curriculum: PHARMACY_CURRICULUM,
    subjectResources: PHARMACY_SUBJECT_RESOURCES,
    educationalGuide: PHARMACY_EDUCATIONAL_GUIDE,
    getEduGuide: getPharmacyEducationalGuide,
    getResources: getPharmacySubjectResources,
    ready: true,
  },
  {
    id: 'food-technology',
    name: 'Food Technology',
    icon: '🧬',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Food Technology — 4-year program (240 ECTS) in food science, nutrition, food safety, and biotechnology.',
    years: 4,
    ects: 240,
    subjectCount: 22,
    color: '#4caf7c',
    group: 'medical',
    curriculum: FOOD_TECH_CURRICULUM,
    subjectResources: FOOD_TECH_SUBJECT_RESOURCES,
    educationalGuide: FOOD_TECH_EDUCATIONAL_GUIDE,
    getEduGuide: getFoodTechEducationalGuide,
    getResources: getFoodTechSubjectResources,
    ready: true,
  },
  {
    id: 'sports-science',
    name: 'Sports Science',
    icon: '🏃',
    university: 'University of Sarajevo • University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Sports and Physical Education — 4-year program (240 ECTS) in sports science, kinesitherapy, and physical education.',
    years: 4,
    ects: 240,
    subjectCount: 20,
    color: '#d06080',
    group: 'medical',
    curriculum: SPORTS_SCIENCE_CURRICULUM,
    subjectResources: SPORTS_SCIENCE_SUBJECT_RESOURCES,
    educationalGuide: SPORTS_SCIENCE_EDUCATIONAL_GUIDE,
    getEduGuide: getSportsScienceEducationalGuide,
    getResources: getSportsScienceSubjectResources,
    ready: true,
  },

  // ═══ Engineering & Technology ═══════════════════════════════════════════
  {
    id: 'it',
    name: 'Information Technology',
    icon: '💻',
    university: 'International Burch University',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Engineering — 4-year Bachelor of Software Engineering (240 ECTS). Programming, algorithms, AI/ML, cloud computing, and full-stack development.',
    years: 4,
    ects: 240,
    subjectCount: 32,
    color: '#40b0a0',
    group: 'engineering',
    curriculum: IT_CURRICULUM,
    subjectResources: IT_SUBJECT_RESOURCES,
    educationalGuide: IT_EDUCATIONAL_GUIDE,
    getEduGuide: getITEducationalGuide,
    getResources: getITSubjectResources,
    ready: true,
  },
  {
    id: 'electrical-engineering',
    name: 'Electrical Engineering',
    icon: '⚡',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Electrical Engineering — 4-year undergraduate program (240 ECTS) in electrical, electronics, and computer engineering.',
    years: 4,
    ects: 240,
    subjectCount: 25,
    color: '#e8a840',
    group: 'engineering',
    curriculum: EE_CURRICULUM,
    subjectResources: EE_SUBJECT_RESOURCES,
    educationalGuide: EE_EDUCATIONAL_GUIDE,
    getEduGuide: getEEEducationalGuide,
    getResources: getEESubjectResources,
    ready: true,
  },
  {
    id: 'mechanical-engineering',
    name: 'Mechanical Engineering',
    icon: '⚙️',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Mechanical Engineering — 4-year undergraduate program (240 ECTS) in mechanical design, manufacturing, thermodynamics, and robotics.',
    years: 4,
    ects: 240,
    subjectCount: 27,
    color: '#d08040',
    group: 'engineering',
    curriculum: MECH_CURRICULUM,
    subjectResources: MECH_SUBJECT_RESOURCES,
    educationalGuide: MECH_EDUCATIONAL_GUIDE,
    getEduGuide: getMechEducationalGuide,
    getResources: getMechSubjectResources,
    ready: true,
  },
  {
    id: 'architecture',
    name: 'Architecture & Civil Engineering',
    icon: '🏗️',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Architecture and Civil Engineering — 4-year program (240 ECTS) in architecture, structural engineering, and urban planning.',
    years: 4,
    ects: 240,
    subjectCount: 29,
    color: '#d08040',
    group: 'engineering',
    curriculum: ARCH_CURRICULUM,
    subjectResources: ARCH_SUBJECT_RESOURCES,
    educationalGuide: ARCH_EDUCATIONAL_GUIDE,
    getEduGuide: getArchEducationalGuide,
    getResources: getArchSubjectResources,
    ready: true,
  },
  {
    id: 'mining',
    name: 'Mining Engineering',
    icon: '⛏️',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Mining, Geology and Civil Engineering — 4-year program (240 ECTS) in mining engineering, geology, and petroleum engineering.',
    years: 4,
    ects: 240,
    subjectCount: 26,
    color: '#d08040',
    group: 'engineering',
    curriculum: MINING_CURRICULUM,
    subjectResources: MINING_SUBJECT_RESOURCES,
    educationalGuide: MINING_EDUCATIONAL_GUIDE,
    getEduGuide: getMiningEducationalGuide,
    getResources: getMiningSubjectResources,
    ready: true,
  },

  // ═══ Law, Business & Social Sciences ═════════════════════════════════════
  {
    id: 'law',
    name: 'Law',
    icon: '⚖️',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Law — 4-year undergraduate program (240 ECTS) in legal sciences. Constitutional, civil, criminal, and international law.',
    years: 4,
    ects: 240,
    subjectCount: 28,
    color: '#4a90d9',
    group: 'law-social',
    curriculum: LAW_CURRICULUM,
    subjectResources: LAW_SUBJECT_RESOURCES,
    educationalGuide: LAW_EDUCATIONAL_GUIDE,
    getEduGuide: getLawEducationalGuide,
    getResources: getLawSubjectResources,
    ready: true,
  },
  {
    id: 'economics',
    name: 'Economics',
    icon: '📊',
    university: 'International Burch University',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Economics and Social Sciences — 4-year program (240 ECTS). Business administration, economics, finance, and international relations.',
    years: 4,
    ects: 240,
    subjectCount: 25,
    color: '#d08040',
    group: 'law-social',
    curriculum: ECONOMICS_CURRICULUM,
    subjectResources: ECONOMICS_SUBJECT_RESOURCES,
    educationalGuide: ECONOMICS_EDUCATIONAL_GUIDE,
    getEduGuide: getEconomicsEducationalGuide,
    getResources: getEconomicsSubjectResources,
    ready: true,
  },
  {
    id: 'philosophy',
    name: 'Philosophy',
    icon: '📚',
    university: 'University of Tuzla',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Philosophy — 4-year programs in philosophy, psychology, sociology, history, and pedagogy.',
    years: 4,
    ects: 240,
    subjectCount: 22,
    color: '#8a6cc8',
    group: 'law-social',
    curriculum: PHILOSOPHY_CURRICULUM,
    subjectResources: PHILOSOPHY_SUBJECT_RESOURCES,
    educationalGuide: PHILOSOPHY_EDUCATIONAL_GUIDE,
    getEduGuide: getPhilosophyEducationalGuide,
    getResources: getPhilosophySubjectResources,
    ready: true,
  },
  {
    id: 'education',
    name: 'Education & Humanities',
    icon: '🎓',
    university: 'International Burch University',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Education and Humanities — 4-year programs (240 ECTS) in English language, literature, translation studies, and pedagogy.',
    years: 4,
    ects: 240,
    subjectCount: 25,
    color: '#8a6cc8',
    group: 'law-social',
    curriculum: EDUCATION_CURRICULUM,
    subjectResources: EDUCATION_SUBJECT_RESOURCES,
    educationalGuide: EDUCATION_EDUCATIONAL_GUIDE,
    getEduGuide: getEducationEducationalGuide,
    getResources: getEducationSubjectResources,
    ready: true,
  },

  // ═══ Sciences, Education & Design ════════════════════════════════════════
  {
    id: 'genetics-bioengineering',
    name: 'Genetics and Bioengineering',
    icon: '🧬',
    university: 'International Burch University',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Engineering and Natural Sciences — 4-year Bachelor program (240 ECTS) in genetics, molecular biology, biotechnology, and bioengineering.',
    years: 4,
    ects: 240,
    subjectCount: 27,
    color: '#40b0a0',
    group: 'sciences-design',
    curriculum: BIOENG_CURRICULUM,
    subjectResources: BIOENG_SUBJECT_RESOURCES,
    educationalGuide: BIOENG_EDUCATIONAL_GUIDE,
    getEduGuide: getBioengEducationalGuide,
    getResources: getBioengSubjectResources,
    ready: true,
  },
  {
    id: 'forestry',
    name: 'Forestry',
    icon: '🌲',
    university: 'University of Sarajevo',
    country: 'Bosnia & Herzegovina',
    description: 'Faculty of Forestry — 4-year undergraduate program (240 ECTS) in forestry, wood technology, and environmental management.',
    years: 4,
    ects: 240,
    subjectCount: 23,
    color: '#4caf7c',
    group: 'sciences-design',
    curriculum: FORESTRY_CURRICULUM,
    subjectResources: FORESTRY_SUBJECT_RESOURCES,
    educationalGuide: FORESTRY_EDUCATIONAL_GUIDE,
    getEduGuide: getForestryEducationalGuide,
    getResources: getForestrySubjectResources,
    ready: true,
  },
  {
    id: 'graphic-design',
    name: 'Graphic Design',
    icon: '🎨',
    university: 'International Burch University',
    country: 'Bosnia & Herzegovina',
    description: 'Department of Graphic Design — 4-year program (240 ECTS) in visual communication, UI/UX design, branding, and multimedia.',
    years: 4,
    ects: 240,
    subjectCount: 22,
    color: '#d06080',
    group: 'sciences-design',
    curriculum: GRAPHIC_DESIGN_CURRICULUM,
    subjectResources: GRAPHIC_DESIGN_SUBJECT_RESOURCES,
    educationalGuide: GRAPHIC_DESIGN_EDUCATIONAL_GUIDE,
    getEduGuide: getGraphicDesignEducationalGuide,
    getResources: getGraphicDesignSubjectResources,
    ready: true,
  },

  // ═══ Master Programs (combined across universities) ══════════════════════════
  {
    id: 'master-cs',
    name: 'MSc Computer Science',
    icon: '💻',
    university: 'IUS • IBU • SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Specializations in Big Data, AI/ML, cybersecurity, cloud computing, and data science. Dual degree options with University of Buckingham (SSST).',
    years: 2,
    ects: 120,
    subjectCount: 9,
    color: '#40b0a0',
    group: 'master',
    curriculum: MSc_CS_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-se',
    name: 'MSc Software Engineering',
    icon: '🖥️',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Advanced software architecture, DevOps, distributed systems, and agile project management.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#40b0a0',
    group: 'master',
    curriculum: MSc_SE_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-ai-data',
    name: 'MSc Artificial Intelligence & Data Engineering',
    icon: '🤖',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Deep learning, computer vision, NLP, big data pipelines, and IoT data systems. Double diploma with Indiana University.',
    years: 2,
    ects: 120,
    subjectCount: 7,
    color: '#40b0a0',
    group: 'master',
    curriculum: MSc_AI_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-info-systems',
    name: 'MSc Information Systems',
    icon: '🗄️',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Enterprise systems, database management, business intelligence, and IT governance. Dual degree with University of Buckingham.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#40b0a0',
    group: 'master',
    curriculum: MSc_IS_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-eee',
    name: 'MSc Electrical & Electronics Engineering',
    icon: '⚡',
    university: 'IUS • IBU • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Power systems, renewable energy, robotics, telecommunications, and embedded systems.',
    years: 2,
    ects: 120,
    subjectCount: 7,
    color: '#e8a840',
    group: 'master',
    curriculum: MSc_EEE_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-mechanical',
    name: 'MSc Mechanical Engineering',
    icon: '⚙️',
    university: 'IUS • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Mechatronics, manufacturing, thermodynamics, CAD/CAM, and robotics. Double diploma options available.',
    years: 2,
    ects: 120,
    subjectCount: 7,
    color: '#d08040',
    group: 'master',
    curriculum: MSc_MECH_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-architecture',
    name: 'MSc Architecture',
    icon: '🏗️',
    university: 'IUS • SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Sustainable design, urban planning, structural engineering, and computational design.',
    years: 2,
    ects: 120,
    subjectCount: 5,
    color: '#d08040',
    group: 'master',
    curriculum: MSc_ARCH_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-industrial-eng',
    name: 'MSc Industrial Engineering',
    icon: '🏭',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Operations research, supply chain management, quality engineering, and process optimization.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#d08040',
    group: 'master',
    curriculum: MSc_INDUSTRIAL_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-automation-robotics',
    name: 'MSc Automation & Robotics',
    icon: '🤖',
    university: 'UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Industrial automation, control systems, robotic programming, and sensor technology.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#e8a840',
    group: 'master',
    curriculum: MSc_AUTOMATION_ROBOTICS_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-telecom',
    name: 'MSc Telecommunications',
    icon: '📡',
    university: 'UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Wireless networks, signal processing, 5G/6G systems, and IoT communication protocols.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#e8a840',
    group: 'master',
    curriculum: MSc_TELECOM_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-bioengineering',
    name: 'MSc Genetics & Bioengineering',
    icon: '🧬',
    university: 'IUS • IBU',
    country: 'Bosnia & Herzegovina',
    description: 'Genomics, molecular biology, biopharmaceuticals, tissue engineering, and computational biology. Double diploma options.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#8a6cc8',
    group: 'master',
    curriculum: MSc_BIOENG_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-comp-bio',
    name: 'MSc Computational Biology',
    icon: '🔬',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Bioinformatics, systems biology, genomic data analysis, and computational modeling of biological systems.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#8a6cc8',
    group: 'master',
    curriculum: MSc_COMP_BIO_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-llm',
    name: 'LLM International Law',
    icon: '⚖️',
    university: 'SSST • IUS',
    country: 'Bosnia & Herzegovina',
    description: 'International law, human rights, EU law, and comparative legal studies. Dual degree with University of Buckingham (SSST).',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#4a90d9',
    group: 'master',
    curriculum: LLM_INTL_LAW_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-law-private',
    name: 'MSc Law — Comparative Private Law',
    icon: '📜',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Comparative civil law, commercial law, contract law across European jurisdictions.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#4a90d9',
    group: 'master',
    curriculum: MSc_LAW_PRIVATE_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-law-public',
    name: 'MSc Law — Comparative Public Law',
    icon: '🏛️',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Constitutional law, administrative law, public international law, and EU institutional law.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#4a90d9',
    group: 'master',
    curriculum: MSc_LAW_PUBLIC_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-mba',
    name: 'MBA — Business Administration',
    icon: '📊',
    university: 'SSST • IBU',
    country: 'Bosnia & Herzegovina',
    description: 'Strategic management, finance, marketing, and entrepreneurship. Dual degree with University of Buckingham (SSST).',
    years: 2,
    ects: 120,
    subjectCount: 7,
    color: '#d08040',
    group: 'master',
    curriculum: MBA_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-intl-business',
    name: 'MSc International Business & Finance',
    icon: '🌐',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Global business strategy, international finance, cross-border trade, and financial analysis.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#d08040',
    group: 'master',
    curriculum: MSc_INTL_BUSINESS_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-economics',
    name: 'MSc Economics',
    icon: '📈',
    university: 'UNTZ • SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Business economics, European integration, transition economics, and policy analysis. Dual degree with University of Buckingham (SSST).',
    years: 2,
    ects: 120,
    subjectCount: 7,
    color: '#d08040',
    group: 'master',
    curriculum: MSc_ECONOMICS_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-finance',
    name: 'MSc Finance with Banking',
    icon: '🏦',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Banking regulation, portfolio management, financial risk assessment, and fintech. Dual degree with University of Buckingham.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#d08040',
    group: 'master',
    curriculum: MSc_FINANCE_BANKING_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-intl-relations',
    name: 'MA Political Science & International Relations',
    icon: '🌍',
    university: 'IUS • IBU • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Diplomacy, conflict resolution, EU politics, and international security studies.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#8a6cc8',
    group: 'master',
    curriculum: MA_POLSCI_IR_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-diplomacy',
    name: 'MA Diplomacy',
    icon: '🤝',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Diplomatic practice, negotiation, international organizations, and foreign policy analysis. Dual degree with University of Buckingham.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#8a6cc8',
    group: 'master',
    curriculum: MA_DIPLOMACY_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-conflict',
    name: 'MA Conflict Analysis & Reconciliation',
    icon: '🕊️',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Peace studies, transitional justice, conflict transformation, and post-conflict reconstruction.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#8a6cc8',
    group: 'master',
    curriculum: MA_CONFLICT_RECONCILIATION_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-english',
    name: 'MA English Language & Literature',
    icon: '📖',
    university: 'IUS • IBU',
    country: 'Bosnia & Herzegovina',
    description: 'Linguistics, literary studies, applied linguistics, and TESOL/teaching English.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#8a6cc8',
    group: 'master',
    curriculum: MA_ENGLISH_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-clinical-psych',
    name: 'MSc Clinical Psychology',
    icon: '🧠',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Clinical assessment, psychotherapy, cognitive neuroscience, and mental health interventions.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#d06080',
    group: 'master',
    curriculum: MSc_CLINICAL_PSYCH_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-visual-arts',
    name: 'MFA Visual Arts & Communications Design',
    icon: '🎨',
    university: 'IUS • SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Graphic design, UI/UX, film making, multimedia production, and visual storytelling.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#d06080',
    group: 'master',
    curriculum: MFA_VISUAL_ARTS_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-energy',
    name: 'MSc Energy Conversion Systems',
    icon: '🔋',
    university: 'UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Renewable energy, power generation, energy efficiency, and sustainable energy systems.',
    years: 2,
    ects: 120,
    subjectCount: 7,
    color: '#4caf7c',
    group: 'master',
    curriculum: MSc_ENERGY_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },
  {
    id: 'master-health-studies',
    name: 'MSc Health Studies',
    icon: '🏥',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Physiotherapy, health care management, and rehabilitation sciences.',
    years: 2,
    ects: 120,
    subjectCount: 6,
    color: '#d06080',
    group: 'master',
    curriculum: MSc_HEALTH_STUDIES_CURRICULUM,
    subjectResources: MASTER_SUBJECT_RESOURCES,
    educationalGuide: MASTER_EDUCATIONAL_GUIDE,
    getEduGuide: getMasterEducationalGuide,
    getResources: getMasterSubjectResources,
    ready: true,
  },

  // ═══ PhD & Doctoral Programs (combined across universities) ════════════════
  {
    id: 'phd-cs',
    name: 'PhD Computer Science & Engineering',
    icon: '💻',
    university: 'IUS • SSST • IBU',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in AI, machine learning, cybersecurity, big data, and software engineering. 3 years, 180 ECTS. Dual degree with University of Buckingham (SSST).',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#40b0a0',
    group: 'phd',
    curriculum: PHD_CS_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-eee',
    name: 'PhD Electrical & Electronics Engineering',
    icon: '⚡',
    university: 'IUS • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in power systems, robotics, telecommunications, embedded systems, and renewable energy.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#e8a840',
    group: 'phd',
    curriculum: PHD_EEE_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-mechanical',
    name: 'PhD Mechanical Engineering',
    icon: '⚙️',
    university: 'IUS • SSST • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in mechatronics, manufacturing, thermodynamics, CAD/CAM, and robotics. Engineering Sciences at SSST with University of Buckingham.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d08040',
    group: 'phd',
    curriculum: PHD_MECH_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-industrial-eng',
    name: 'PhD Industrial Engineering',
    icon: '🏭',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in operations research, supply chain optimization, quality engineering, and systems engineering.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d08040',
    group: 'phd',
    curriculum: PHD_INDUSTRIAL_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-civil-eng',
    name: 'PhD Civil Engineering',
    icon: '🏗️',
    university: 'IBU • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in structural engineering, construction management, geotechnical engineering, and sustainable building.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d08040',
    group: 'phd',
    curriculum: PHD_CIVIL_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-bioengineering',
    name: 'PhD Genetics & Bioengineering',
    icon: '🧬',
    university: 'IUS • IBU',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in genomics, molecular biology, biotechnology, tissue engineering, and computational biology.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#8a6cc8',
    group: 'phd',
    curriculum: PHD_BIOENG_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-management',
    name: 'PhD Management & Business',
    icon: '📊',
    university: 'IUS • IBU • SSST • UNSA',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in strategic management, organizational behavior, entrepreneurship, and business administration. DBA option at UNSA SEBS.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d08040',
    group: 'phd',
    curriculum: PHD_MANAGEMENT_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-economics',
    name: 'PhD Economics',
    icon: '📈',
    university: 'UNSA • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in macroeconomics, microeconomics, econometrics, development economics, and European integration.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d08040',
    group: 'phd',
    curriculum: PHD_ECONOMICS_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-law',
    name: 'PhD Legal Sciences',
    icon: '⚖️',
    university: 'UNSA • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in constitutional law, international law, human rights, EU law, and comparative legal studies.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#4a90d9',
    group: 'phd',
    curriculum: PHD_LAW_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-polisci',
    name: 'PhD Political Science & International Relations',
    icon: '🌍',
    university: 'IUS • IBU • SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in diplomacy, conflict resolution, EU politics, security studies, and global governance.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#8a6cc8',
    group: 'phd',
    curriculum: PHD_POLSCI_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-english',
    name: 'PhD English Language & Literature',
    icon: '📖',
    university: 'IUS • IBU • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in linguistics, literary studies, applied linguistics, sociolinguistics, and discourse analysis.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#8a6cc8',
    group: 'phd',
    curriculum: PHD_ENGLISH_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-psychology',
    name: 'PhD Psychology',
    icon: '🧠',
    university: 'IUS',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in clinical psychology, cognitive neuroscience, developmental psychology, and behavioral sciences.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d06080',
    group: 'phd',
    curriculum: PHD_PSYCHOLOGY_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-info-systems',
    name: 'PhD Information Systems',
    icon: '🗄️',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in enterprise systems, data analytics, IT governance, and digital transformation. Joint degree with University of Buckingham.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#40b0a0',
    group: 'phd',
    curriculum: PHD_IS_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-medical-sciences',
    name: 'PhD Medical Sciences',
    icon: '🏥',
    university: 'SSST • UNTZ',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in biomedicine, clinical sciences, pharmacology, and public health.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d06080',
    group: 'phd',
    curriculum: PHD_MEDICAL_SCIENCES_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-film',
    name: 'Doctor of Liberal Arts — Film Making',
    icon: '🎬',
    university: 'SSST',
    country: 'Bosnia & Herzegovina',
    description: 'Doctoral research in film studies, cinema directing, screenwriting, and film production. Unique DLA degree with University of Buckingham.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#d06080',
    group: 'phd',
    curriculum: PHD_FILM_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-global-studies',
    name: 'PhD Global Studies',
    icon: '🌐',
    university: 'UNSA',
    country: 'Bosnia & Herzegovina',
    description: 'Interdisciplinary doctoral program at UNSA Center for Interdisciplinary Studies — global governance, human rights, and sustainable development.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#8a6cc8',
    group: 'phd',
    curriculum: PHD_GLOBAL_STUDIES_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  {
    id: 'phd-education',
    name: 'PhD Education & Communication',
    icon: '🎓',
    university: 'IBU • SUM',
    country: 'Bosnia & Herzegovina',
    description: 'Cross-border interdisciplinary doctoral program with universities in Slovenia and Croatia. Educational sciences and communication studies.',
    years: 3,
    ects: 180,
    subjectCount: 10,
    color: '#8a6cc8',
    group: 'phd',
    curriculum: PHD_EDUCATION_CURRICULUM,
    subjectResources: PHD_SUBJECT_RESOURCES,
    educationalGuide: PHD_EDUCATIONAL_GUIDE,
    getEduGuide: getPhdEducationalGuide,
    getResources: getPhdSubjectResources,
    ready: true,
  },
  ...EXTRA_FACULTIES,
];

// ─── State ──────────────────────────────────────────────────────────────────

let currentFaculty = null; // the active FACULTIES entry
let currentYear = 1;
let currentView = 'landing';
let currentSubject = null;
let progress = loadProgress();
let activeRefTab = 'diseases';

// ─── DOM ────────────────────────────────────────────────────────────────────

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ─── Initialize ─────────────────────────────────────────────────────────────

function init() {
  try {
    setupSearch();
    setupNavigation();
    // setupLanguage(); // Commented out — English only
    renderFaculties();
    hideLoading();
    applyTranslations();
    const fy = $('#footer-year'); if (fy) fy.textContent = new Date().getFullYear();

    const hash = window.location.hash.replace(/^#\//, '');
    if (hash) {
      requestAnimationFrame(() => handleRoute());
    } else {
      showLandingPage();
    }

    window.addEventListener('hashchange', handleRoute);
  } catch (e) {
    console.error('INIT ERROR:', e);
    document.getElementById('app').innerHTML = '<pre style="padding:2rem;color:red;white-space:pre-wrap;">' + e.message + '\n' + e.stack + '</pre>';
  }
}

function setupLanguage() {
  const btnEn = $('#lang-en');
  const btnBs = $('#lang-bs');
  if (btnEn && btnBs) {
    // Set initial state
    const lang = getLang();
    btnEn.classList.toggle('active', lang === 'en');
    btnBs.classList.toggle('active', lang === 'bs');

    btnEn.addEventListener('click', () => {
      setLang('en');
      btnEn.classList.add('active');
      btnBs.classList.remove('active');
      refreshCurrentView();
    });
    btnBs.addEventListener('click', () => {
      setLang('bs');
      btnBs.classList.add('active');
      btnEn.classList.remove('active');
      refreshCurrentView();
    });
  }
}

function refreshCurrentView() {
  applyTranslations();
  if (currentView === 'overview') renderYear(currentYear);
  else if (currentView === 'detail' && currentSubject) openSubject(currentSubject, true);
  else if (currentView === 'library') renderLibrary();
}

function applyTranslations() {
  // Update static text
  const searchEl = $('#global-search');
  if (searchEl) searchEl.placeholder = t('searchPlaceholder');
  const libBtn = $('#nav-library');
  if (libBtn) libBtn.textContent = t('library');

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated) el.textContent = translated;
  });
}

// ─── Landing Page ─────────────────────────────────────────────────────────

function renderFaculties() {
  const grid = $('#faculties-grid');
  if (!grid) return;
  grid.innerHTML = '';

  for (const group of FACULTY_GROUPS) {
    const groupFaculties = FACULTIES.filter(f => f.group === group.id);
    if (!groupFaculties.length) continue;

    const readyCount = groupFaculties.filter(f => f.ready).length;

    // Group section
    const section = document.createElement('div');
    section.className = 'faculty-group';

    section.innerHTML = `
      <div class="faculty-group-header" style="--group-color: ${group.color}" role="button" tabindex="0">
        <span class="faculty-group-toggle">+</span>
        <span class="faculty-group-icon">${group.icon}</span>
        <h2 class="faculty-group-title">${group.name}</h2>
        <span class="faculty-group-count">${readyCount}/${groupFaculties.length} Available</span>
      </div>
      <div class="faculty-group-grid"></div>
    `;
    section.classList.add('collapsed');

    // Toggle collapse on header click
    const header = section.querySelector('.faculty-group-header');
    header.addEventListener('click', () => section.classList.toggle('collapsed'));
    header.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); section.classList.toggle('collapsed'); } });

    const groupGrid = section.querySelector('.faculty-group-grid');

    for (const faculty of groupFaculties) {
      const card = document.createElement('div');
      card.className = 'faculty-card' + (faculty.ready ? '' : ' coming-soon');
      card.style.setProperty('--fac-color', faculty.color);

      if (faculty.ready) {
        card.innerHTML = `
          <div class="faculty-icon">${faculty.icon}</div>
          <div class="faculty-name">${faculty.name}</div>
          <div class="faculty-university">Inspired by ${faculty.university}</div>
          <div class="faculty-country">${faculty.country}</div>
          <div class="faculty-desc">${faculty.description}</div>
          <div class="faculty-stats">
            <span>${faculty.years} Years</span>
            <span>${faculty.ects} ECTS</span>
            <span>${faculty.subjectCount} Subjects</span>
          </div>
          <div class="faculty-cta">Explore Curriculum →</div>
        `;
        card.addEventListener('click', () => enterFaculty(faculty.id));
      } else {
        card.innerHTML = `
          <div class="faculty-icon">${faculty.icon}</div>
          <div class="faculty-name">${faculty.name}</div>
          <div class="faculty-university">Inspired by ${faculty.university}</div>
          <div class="faculty-country">${faculty.country}</div>
          <div class="faculty-desc">${faculty.description}</div>
          <div class="faculty-stats">
            <span>${faculty.years} Years</span>
            <span>${faculty.ects} ECTS</span>
          </div>
          <div class="faculty-coming-soon">Coming Soon</div>
        `;
      }

      groupGrid.appendChild(card);
    }

    grid.appendChild(section);
  }
}

function showLandingPage() {
  currentView = 'landing';
  currentFaculty = null;
  $('#landing-page').classList.add('active');
  $('#app').classList.remove('active');
  document.body.classList.add('landing-mode');
  // Clear year tabs so they don't linger in the DOM
  const tabs = $('#year-tabs');
  if (tabs) tabs.innerHTML = '';
  updateLogoSubtitle();
  const f = $('#footer-faculty');
  if (f) f.textContent = 'Starting University';
  window.scrollTo({ top: 0 });
}

function enterFaculty(facultyId) {
  const faculty = FACULTIES.find(f => f.id === facultyId);
  if (!faculty || !faculty.ready) return;

  currentFaculty = faculty;
  currentView = 'overview';
  currentYear = 1;
  $('#landing-page').classList.remove('active');
  $('#app').classList.add('active');
  document.body.classList.remove('landing-mode');
  updateLogoSubtitle();
  const f = $('#footer-faculty');
  if (f) f.textContent = faculty.name + ' — ' + faculty.university;
  renderYearTabs();
  renderYear(1);
  showView('overview');
  window.location.hash = facultyId;
  window.scrollTo({ top: 0 });
}

function goHome() {
  showLandingPage();
  window.location.hash = '';
}

function updateLogoSubtitle() {
  // Logo is now an image — no text subtitle needed
}

// ─── URL Routing ───────────────────────────────────────────────────────────

function handleRoute() {
  const raw = window.location.hash.replace(/^#/, '').replace(/^\//, '');
  if (!raw) {
    showLandingPage();
    return;
  }

  const parts = raw.split('/').filter(Boolean);

  // Standalone library route (no faculty)
  if (parts[0] === 'library') {
    currentFaculty = null;
    $('#landing-page').classList.remove('active');
    $('#app').classList.add('active');
    document.body.classList.remove('landing-mode');
    updateLogoSubtitle();
    showView('library');
    window.scrollTo({ top: 0 });
    return;
  }

  // Check if first part is a faculty ID
  const faculty = FACULTIES.find(f => f.id === parts[0]);
  if (faculty && faculty.ready) {
    currentFaculty = faculty;
    currentYear = 1; // default — overridden below if year/subject in URL
    $('#landing-page').classList.remove('active');
    $('#app').classList.add('active');
    document.body.classList.remove('landing-mode');
    updateLogoSubtitle();
    const f = $('#footer-faculty');
    if (f) f.textContent = faculty.name + ' — ' + faculty.university;

    // Check for sub-routes within the faculty
    if (parts[1] === 'subject' && parts[2]) {
      for (let y = 1; y <= getMaxYear(); y++) {
        const sub = faculty.curriculum[y].subjects.find(s => s.id === parts[2]);
        if (sub) {
          currentYear = y;
          renderYearTabs();
          showView('detail');
          openSubject(sub, true);
          window.scrollTo({ top: 0 });
          return;
        }
      }
    } else if (parts[1] === 'year' && parts[2]) {
      const y = parseInt(parts[2]);
      if (y >= 1 && y <= 6) {
        currentYear = y;
        renderYearTabs();
        renderYear(y);
        showView('overview');
        window.scrollTo({ top: 0 });
        return;
      }
    } else if (parts[1] === 'library') {
      showView('library');
      window.scrollTo({ top: 0 });
      return;
    } else {
      // Default: show year 1 overview
      renderYearTabs();
      renderYear(1);
      showView('overview');
      window.scrollTo({ top: 0 });
      return;
    }
  } else {
    // Unknown route or faculty not ready — show landing
    showLandingPage();
  }
}

function hideLoading() {
  requestAnimationFrame(() => {
    const el = $('#loading-overlay');
    el.classList.add('hidden');
    setTimeout(() => el.style.display = 'none', 300);
  });
}

// ─── Year Tabs ──────────────────────────────────────────────────────────────

function renderYearTabs() {
  const container = $('#year-tabs');
  container.innerHTML = '';
  for (let y = 1; y <= getMaxYear(); y++) {
    const data = getCurriculum()[y];
    const btn = document.createElement('button');
    btn.className = 'year-tab' + (y === currentYear ? ' active' : '');
    btn.textContent = `${t('yearTab')} ${y}`;
    btn.title = data.subtitle;
    btn.addEventListener('click', () => switchYear(y));
    container.appendChild(btn);
  }
}

function switchYear(year) {
  currentYear = year;
  renderYearTabs();
  renderYear(year);
  showView('overview');
  if (currentFaculty) window.location.hash = currentFaculty.id + '/year/' + year;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToYear(year) {
  switchYear(year);
}

function getCurriculum() {
  return currentFaculty ? currentFaculty.curriculum : CURRICULUM;
}

function getMaxYear() {
  const c = getCurriculum();
  return Math.max(...Object.keys(c).map(Number));
}

// Get ALL subjects from ALL ready faculties (for landing page library)
function getAllFacultySubjects() {
  const all = [];
  for (const faculty of FACULTIES) {
    if (!faculty.ready || !faculty.curriculum) continue;
    for (let y = 1; y <= Math.max(...Object.keys(faculty.curriculum).map(Number)); y++) {
      for (const sub of faculty.curriculum[y].subjects) {
        all.push({ ...sub, year: y, facultyId: faculty.id, facultyName: faculty.name, facultyColor: faculty.color });
      }
    }
  }
  return all;
}

// Get ALL resources from ALL ready faculties
function getAllFacultyResources() {
  const all = [];
  for (const faculty of FACULTIES) {
    if (!faculty.ready) continue;
    const resources = faculty.subjectResources || SUBJECT_RESOURCES;
    const guideFn = faculty.getEduGuide || getEducationalGuide;
    for (const [subId, res] of Object.entries(resources)) {
      all.push({ subjectId: subId, resources: res, guide: guideFn(subId), facultyId: faculty.id, facultyName: faculty.name, facultyColor: faculty.color });
    }
  }
  return all;
}

function isLandingPage() {
  return currentView === 'landing';
}

function getSubjectResources(subjectId) {
  if (currentFaculty && currentFaculty.getResources) return currentFaculty.getResources(subjectId);
  if (currentFaculty && currentFaculty.subjectResources) return currentFaculty.subjectResources[subjectId] || null;
  return SUBJECT_RESOURCES[subjectId] || null;
}

function getEduGuide(subjectId) {
  if (currentFaculty && currentFaculty.getEduGuide) return currentFaculty.getEduGuide(subjectId);
  return getEducationalGuide(subjectId);
}

// ─── Year Overview ──────────────────────────────────────────────────────────

function renderYear(year) {
  const data = getCurriculum()[year];
  if (!data) return;

  // Hero
  const completedCount = data.subjects.filter(s => isSubjectComplete(s.id)).length;
  $('#year-hero').innerHTML = `
    <div class="year-number">${year}</div>
    <h2>${data.title}</h2>
    <div class="year-subtitle">${data.subtitle}</div>
    <div class="year-desc">${data.description}</div>
    <div class="year-credits">${data.credits} ECTS • ${data.subjects.length} ${t('subjects')} • ${completedCount}/${data.subjects.length} ${t('studied')}</div>
    ${data.survivalTips ? `<div class="survival-tips"><strong>${t('survivalTips')}</strong><ul>${data.survivalTips.map(s => `<li>${s}</li>`).join('')}</ul></div>` : ''}
  `;

  // Subject cards
  const grid = $('#subjects-grid');
  grid.innerHTML = '';
  data.subjects.forEach(subject => {
    const card = document.createElement('div');
    card.className = 'subject-card';
    card.style.setProperty('--card-color', subject.color || 'var(--accent)');
    const isComplete = isSubjectComplete(subject.id);
    const sem = subject.semester === 1 ? `${t('semester')} 1` : `${t('semester')} 2`;
    const totalHours = subject.hours.lecture + subject.hours.practice + (subject.hours.lab || 0);

    card.innerHTML = `
      <div class="card-header">
        <span class="card-semester">${sem}</span>
        <div class="card-right-badges">
          ${renderDifficultyBadge(subject.difficulty)}
          <span class="card-credits">${subject.credits} ECTS</span>
        </div>
      </div>
      <div class="card-name">${subject.name}</div>
      <div class="card-name-latin">${subject.nameLatin}</div>
      <div class="card-desc">${subject.description}</div>
      <div class="card-meta-row">
        <span>📖 ${totalHours}h</span>
        <span>📝 ${(subject.topics || []).length} ${t('topics')}</span>
        <span>${subject.examFormat.split('+')[0].trim()}</span>
      </div>
      <div class="card-footer">
        <span class="card-study-hours">📚 ~${subject.weeklyStudyHours || '?'}${t('hWeek')}</span>
        <label class="progress-check" onclick="event.stopPropagation()">
          <input type="checkbox" ${isComplete ? 'checked' : ''} data-subject-id="${subject.id}" />
          <span>${isComplete ? t('studiedLabel') : t('markStudied')}</span>
        </label>
      </div>
    `;

    card.addEventListener('click', (e) => {
      if (!e.target.closest('.progress-check')) openSubject(subject);
    });

    // Progress checkbox handler
    card.querySelector('input[type="checkbox"]').addEventListener('change', (e) => {
      e.stopPropagation();
      toggleSubjectProgress(subject.id);
      renderYear(year);
    });

    grid.appendChild(card);
  });
}

function renderDifficultyBadge(difficulty) {
  if (!difficulty) return '';
  const labels = ['', t('diff1'), t('diff2'), t('diff3'), t('diff4'), t('diff5')];
  const classes = ['', 'diff-1', 'diff-2', 'diff-3', 'diff-4', 'diff-5'];
  return `<span class="difficulty-badge ${classes[difficulty]}">${labels[difficulty]}</span>`;
}

// ─── Subject Detail ─────────────────────────────────────────────────────────

function openSubject(subject, fromRoute = false) {
  currentSubject = subject;
  showView('detail');
  if (!fromRoute && currentFaculty) window.location.hash = currentFaculty.id + '/subject/' + subject.id;
  $('#detail-year-num').textContent = currentYear;

  // Header
  const hdr = $('#detail-header');
  hdr.style.setProperty('--detail-color', subject.color || 'var(--accent)');
  const totalHours = subject.hours.lecture + subject.hours.practice + (subject.hours.lab || 0);

  hdr.innerHTML = `
    <div class="detail-title-row">
      <div>
        <h2>${subject.name}</h2>
        <div class="detail-latin">${subject.nameLatin}</div>
      </div>
      <div class="detail-badges">
        ${renderDifficultyBadge(subject.difficulty)}
        <span class="detail-ects">${subject.credits} ECTS</span>
        <label class="progress-check detail-progress">
          <input type="checkbox" ${isSubjectComplete(subject.id) ? 'checked' : ''} data-subject-id="${subject.id}" />
          <span>${isSubjectComplete(subject.id) ? t('studiedCheck') : t('markStudiedCheck')}</span>
        </label>
      </div>
    </div>
    <div class="detail-desc">${subject.description}</div>
    ${subject.whyItMatters ? `<div class="why-matters">💡 <strong>${t('whyItMatters')}</strong> ${subject.whyItMatters}</div>` : ''}
    <div class="detail-meta">
      <div class="meta-chip"><strong>${subject.credits}</strong> ECTS</div>
      <div class="meta-chip"><strong>${totalHours}</strong> ${t('hoursTotal')}</div>
      <div class="meta-chip">${t('semesterLabel')} <strong>${subject.semester}</strong></div>
      <div class="meta-chip">Year <strong>${currentYear}</strong></div>
      ${subject.weeklyStudyHours ? `<div class="meta-chip">~<strong>${subject.weeklyStudyHours}</strong>${t('weekStudyDetail')}</div>` : ''}
    </div>
  `;

  // Progress checkbox
  hdr.querySelector('input[type="checkbox"]').addEventListener('change', (e) => {
    toggleSubjectProgress(subject.id);
    openSubject(subject);
  });

  // Main body
  const main = $('#detail-body');
  main.innerHTML = '';

  // Topics
  if (subject.topics && subject.topics.length) {
    main.innerHTML += `
      <div class="detail-section">
        <h3><span class="section-icon">📚</span> ${t('topicsTitle')} (${subject.topics.length})</h3>
        <ul class="topic-list">
          ${subject.topics.map(topic => {
            const detail = subject.topicDetails && subject.topicDetails[topic];
            const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(topic + ' medical tutorial')}`;
            return `<li class="topic-item${detail ? ' has-detail' : ''}">
              <a href="${youtubeUrl}" target="_blank" class="topic-link">${topic}</a>
              ${detail ? `<div class="topic-detail">${detail}</div>` : ''}
            </li>`;
          }).join('')}
        </ul>
      </div>
    `;
  }

  // Diseases
  if (subject.diseases && subject.diseases.length) {
    main.innerHTML += `
      <div class="detail-section">
        <h3><span class="section-icon">🏥</span> ${t('diseasesTitle')} (${subject.diseases.length})</h3>
        <ul class="disease-list">
          ${subject.diseases.map(d => `<li>${d}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // High-Yield Facts
  if (subject.highYieldFacts && subject.highYieldFacts.length) {
    main.innerHTML += `
      <div class="detail-section high-yield">
        <h3><span class="section-icon">⚡</span> ${t('highYieldTitle')}</h3>
        <ul class="facts-list">
          ${subject.highYieldFacts.map(f => `<li>${f}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Mnemonics
  if (subject.mnemonics && subject.mnemonics.length) {
    main.innerHTML += `
      <div class="detail-section mnemonics">
        <h3><span class="section-icon">🧠</span> ${t('mnemonicsTitle')}</h3>
        <div class="mnemonic-cards">
          ${subject.mnemonics.map(m => `
            <div class="mnemonic-card">
              <div class="mnemonic-term">${m.term}</div>
              <div class="mnemonic-text">${m.mnemonic}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Learning Outcomes
  if (subject.learningOutcomes && subject.learningOutcomes.length) {
    main.innerHTML += `
      <div class="detail-section">
        <h3><span class="section-icon">🎯</span> ${t('outcomesTitle')}</h3>
        <ul class="outcomes-list">
          ${subject.learningOutcomes.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Clinical Correlation
  if (subject.clinicalCorrelation) {
    main.innerHTML += `
      <div class="detail-section clinical-corr">
        <h3><span class="section-icon">🩺</span> ${t('clinicalTitle')}</h3>
        <p>${subject.clinicalCorrelation}</p>
      </div>
    `;
  }

  // Educational Guide (What to Learn)
  const guide = getEduGuide(subject.id);
  if (guide) {
    let guideHTML = `<div class="detail-section edu-guide"><h3><span class="section-icon">📋</span> ${t('whatToLearn')}</h3>`;

    if (guide.overview) {
      guideHTML += `<div class="edu-overview">${guide.overview}</div>`;
    }

    if (guide.priorities && guide.priorities.length) {
      guideHTML += `<h4>🎯 ${t('learningPriorities')}</h4><ul class="edu-priorities">`;
      for (const p of guide.priorities) {
        const levelClass = p.level === 'Critical' ? 'level-critical' : p.level === 'High' ? 'level-high' : 'level-medium';
        guideHTML += `<li class="${levelClass}"><strong>${p.topic}</strong> <span class="edu-level">${p.level}</span><div class="edu-why">${p.why}</div></li>`;
      }
      guideHTML += '</ul>';
    }

    if (guide.keyConcepts && guide.keyConcepts.length) {
      guideHTML += `<h4>🔑 ${t('keyConcepts')}</h4><ul class="edu-concepts">`;
      for (const c of guide.keyConcepts) {
        guideHTML += `<li>${c}</li>`;
      }
      guideHTML += '</ul>';
    }

    if (guide.examFocus) {
      guideHTML += `<div class="edu-exam"><strong>📝 ${t('examFocus')}</strong> ${guide.examFocus}</div>`;
    }

    if (guide.commonMistakes && guide.commonMistakes.length) {
      guideHTML += `<h4>⚠️ ${t('commonMistakes')}</h4><ul class="edu-mistakes">`;
      for (const m of guide.commonMistakes) {
        guideHTML += `<li>${m}</li>`;
      }
      guideHTML += '</ul>';
    }

    if (guide.studyApproach) {
      guideHTML += `<div class="edu-approach"><strong>📖 ${t('studyApproach')}</strong> ${guide.studyApproach}</div>`;
    }

    guideHTML += '</div>';
    main.innerHTML += guideHTML;
  }

  // Study Tips
  if (subject.studyTips && subject.studyTips.length) {
    main.innerHTML += `
      <div class="detail-section study-tips">
        <h3><span class="section-icon">💡</span> ${t('studyTipsTitle')}</h3>
        <ul class="tips-list">
          ${subject.studyTips.map(st => `<li>${st}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Sidebar
  const side = $('#detail-sidebar');
  side.innerHTML = '';

  // Hours
  side.innerHTML += `
    <div class="sidebar-card">
      <h4>⏱ ${t('weeklyHours')}</h4>
      <div class="hours-grid">
        <div class="hours-item"><span class="h-num">${subject.hours.lecture}</span><span class="h-label">Lecture</span></div>
        <div class="hours-item"><span class="h-num">${subject.hours.practice}</span><span class="h-label">Practice</span></div>
        <div class="hours-item"><span class="h-num">${subject.hours.lab || 0}</span><span class="h-label">Lab</span></div>
      </div>
    </div>
  `;

  // Exam — with link to past papers
  side.innerHTML += `
    <div class="sidebar-card">
      <h4>📝 ${t('examination')}</h4>
      <div class="exam-badge">${subject.examFormat}</div>
      <a href="https://www.google.com/search?q=${encodeURIComponent(subject.name + ' past exam questions University of Tuzla')}&hl=en" target="_blank" class="exam-search-link">🔍 ${t('searchPastExams')}</a>
    </div>
  `;

  // Textbooks — links open a book search (Google Books) and Open Library
  if (subject.keyTextbooks && subject.keyTextbooks.length) {
    side.innerHTML += `
      <div class="sidebar-card">
        <h4>📚 ${t('keyTextbooks')}</h4>
        <ul class="textbook-list">
          ${subject.keyTextbooks.map(tb => {
            const googleUrl = bookSearchUrl(tb, '', 'google');
            const olUrl = bookSearchUrl(tb, '', 'openlibrary');
            const libgenUrl = bookSearchUrl(tb, '', 'libgen');
            return `<li><a href="${googleUrl}" target="_blank" rel="noopener" class="textbook-link">${tb}</a> <a href="${olUrl}" target="_blank" rel="noopener" class="sci-hub-mini" title="Search on Open Library">🏛</a> <a href="${libgenUrl}" target="_blank" rel="noopener" class="sci-hub-mini" title="Search on Libgen">📘</a></li>`;
          }).join('')}
        </ul>
      </div>
    `;
  }

  // Practical Skills — with tutorial links
  if (subject.practicalSkills && subject.practicalSkills.length) {
    side.innerHTML += `
      <div class="sidebar-card">
        <h4>🔧 ${t('practicalSkills')}</h4>
        <ul class="skills-list">
          ${subject.practicalSkills.map(s => `<li><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(s + ' medical tutorial')}" target="_blank" class="skill-link">${s}</a></li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Online Resources — clickable links
  if (subject.onlineResources && subject.onlineResources.length) {
    side.innerHTML += `
      <div class="sidebar-card">
        <h4>🌐 ${t('onlineResources')}</h4>
        <ul class="resources-list">
          ${subject.onlineResources.map(r => `<li><a href="${r.url || RESOURCE_URLS[r.name] || '#'}" target="_blank" class="res-link"><strong>${r.name}</strong></a><div class="res-desc">${r.description}</div></li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Prerequisites — clickable links to subjects
  if (subject.prerequisites && subject.prerequisites.length) {
    const prereqLinks = subject.prerequisites.map(pid => {
      for (let y = 1; y <= getMaxYear(); y++) {
        const found = getCurriculum()[y].subjects.find(s => s.id === pid);
        if (found) return { name: found.name, id: found.id, year: y, color: found.color };
      }
      return null;
    }).filter(Boolean);
    if (prereqLinks.length) {
      side.innerHTML += `
        <div class="sidebar-card">
          <h4>📋 ${t('prerequisites')}</h4>
          <ul class="prereq-list">
            ${prereqLinks.map(p => `<li><span class="prereq-dot" style="background:${p.color}"></span><a href="#" class="prereq-link" data-subject-id="${p.id}" data-year="${p.year}">Y${p.year}: ${p.name}</a></li>`).join('')}
          </ul>
        </div>
      `;
      // Add click handlers for prerequisite links
      side.querySelectorAll('.prereq-link').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const year = parseInt(link.dataset.year);
          const subjectId = link.dataset.subjectId;
          const sub = getCurriculum()[year].subjects.find(s => s.id === subjectId);
          if (sub) { currentYear = year; renderYearTabs(); openSubject(sub); }
        });
      });
    }
  }

  // Related Subjects
  if (subject.relatedSubjects && subject.relatedSubjects.length) {
    const related = subject.relatedSubjects.map(rid => {
      for (let y = 1; y <= getMaxYear(); y++) {
        const found = getCurriculum()[y]?.subjects.find(s => s.id === rid);
        if (found) return { name: found.name, id: found.id, year: y };
      }
      return null;
    }).filter(Boolean);
    if (related.length) {
      side.innerHTML += `
        <div class="sidebar-card">
          <h4>🔗 ${t('relatedSubjects')}</h4>
          <ul class="related-list">
            ${related.map(r => `<li><a href="#" class="related-link" data-subject-id="${r.id || ''}" data-year="${r.year}">${t('yearTab')} ${r.year}: ${r.name}</a></li>`).join('')}
          </ul>
        </div>
      `;
      side.querySelectorAll('.related-link').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const year = parseInt(link.dataset.year);
          const subjectId = link.dataset.subjectId;
          if (subjectId) {
            const sub = getCurriculum()[year]?.subjects.find(s => s.id === subjectId);
            if (sub) { currentYear = year; renderYearTabs(); openSubject(sub); }
          }
        });
      });
    }
  }

  // Subject-specific Library section (full width, below educational guide)
  const res = getSubjectResources(subject.id);
  if (res) {
    let libHTML = '<div class="detail-section subject-library"><h3><span class="section-icon">📚</span> Library — Resources for This Subject</h3>';

    // Books with Sci-Hub
    if (res.books && res.books.length) {
      libHTML += `<div class="lib-subsection"><h4>📚 ${t('textbooks')}</h4><div class="lib-book-cards">`;
      for (const b of res.books) {
        libHTML += `
          <div class="lib-book-card">
            <div class="lib-book-title">${b.title}</div>
            <div class="lib-book-author">${b.author}, ${b.year}</div>
            <div class="lib-book-desc">${b.description || ''}</div>
            <div class="lib-book-links">
              ${bookLinksHTML(b)}
            </div>
          </div>
        `;
      }
      libHTML += '</div></div>';
    }

    // Free courses
    const courses = res.freeCourses || res.courses || [];
    if (courses.length) {
      libHTML += `<div class="lib-subsection"><h4>🎓 ${t('freeCourses')}</h4><div class="lib-resource-cards">`;
      for (const c of courses) {
        libHTML += `
          <a href="${c.url}" target="_blank" class="lib-resource-card">
            <div class="lib-res-name">${c.name}</div>
            <div class="lib-res-platform">${c.platform} • ${c.level || ''}</div>
            <div class="lib-res-desc">${c.description || ''}</div>
          </a>
        `;
      }
      libHTML += '</div></div>';
    }

    // YouTube
    if (res.youtube && res.youtube.length) {
      libHTML += `<div class="lib-subsection"><h4>▶️ ${t('youtubeChannels')}</h4><div class="lib-resource-cards">`;
      for (const y of res.youtube) {
        libHTML += `
          <a href="${y.url}" target="_blank" class="lib-resource-card">
            <div class="lib-res-name">${y.name || y.channel || 'Channel'}</div>
            <div class="lib-res-desc">${y.description || ''}</div>
          </a>
        `;
      }
      libHTML += '</div></div>';
    }

    // Websites
    if (res.websites && res.websites.length) {
      libHTML += `<div class="lib-subsection"><h4>🌐 ${t('websitesTools')}</h4><div class="lib-resource-cards">`;
      for (const w of res.websites) {
        libHTML += `
          <a href="${w.url}" target="_blank" class="lib-resource-card">
            <div class="lib-res-name">${w.name || w.title || 'Website'}</div>
            <div class="lib-res-desc">${w.description || ''}</div>
          </a>
        `;
      }
      libHTML += '</div></div>';
    }

    // Apps
    if (res.apps && res.apps.length) {
      libHTML += '<div class="lib-subsection"><h4>📱 Apps</h4><div class="lib-resource-cards">';
      for (const a of res.apps) {
        libHTML += `
          <div class="lib-resource-card">
            <div class="lib-res-name">${a.name}</div>
            <div class="lib-res-meta">${a.platform} • ${a.price || ''}</div>
            <div class="lib-res-desc">${a.description || ''}</div>
          </div>
        `;
      }
      libHTML += '</div></div>';
    }

    libHTML += '</div>';
    main.innerHTML += libHTML;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Progress Tracking ──────────────────────────────────────────────────────

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem('medicina-progress') || '{}');
  } catch { return {}; }
}

function saveProgress() {
  localStorage.setItem('medicina-progress', JSON.stringify(progress));
}

function isSubjectComplete(subjectId) {
  return !!progress[subjectId];
}

function toggleSubjectProgress(subjectId) {
  if (progress[subjectId]) {
    delete progress[subjectId];
  } else {
    progress[subjectId] = { completedAt: new Date().toISOString() };
  }
  saveProgress();
}

// ─── View Management ────────────────────────────────────────────────────────

function showView(view) {
  currentView = view;
  $('#landing-page').classList.remove('active');
  $('#app').classList.add('active');
  document.body.classList.remove('landing-mode');
  $('#year-overview').classList.toggle('active', view === 'overview');
  $('#subject-detail').classList.toggle('active', view === 'detail');
  const lib = $('#library-view');
  if (lib) lib.classList.toggle('active', view === 'library');
  if (view === 'library') renderLibrary();
}

// ─── Navigation ─────────────────────────────────────────────────────────────

function openLibrary() {
  showView('library');
  window.location.hash = currentFaculty ? currentFaculty.id + '/library' : 'library';
  window.scrollTo({ top: 0 });
}

// ─── Theme ──────────────────────────────────────────────────────────────────

const THEME_KEY = 'starting-university-theme';

function applyTheme(theme) {
  const isLight = theme !== 'dark';
  if (isLight) {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  const btn = $('#theme-toggle');
  if (btn) {
    btn.textContent = isLight ? '🌙' : '☀️';
    const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
    btn.title = label;
    btn.setAttribute('aria-label', label);
  }
}

function toggleTheme() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const next = isLight ? 'dark' : 'light';
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  applyTheme(next);
}

function setupNavigation() {
  applyTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
  const themeBtn = $('#theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  const logoLink = $('#logo-link');
  if (logoLink) logoLink.addEventListener('click', (e) => { e.preventDefault(); goHome(); });
  $('#detail-back').addEventListener('click', () => navigateToYear(currentYear));
  const libBtn = $('#nav-library');
  if (libBtn) libBtn.addEventListener('click', openLibrary);
  const libBack = $('#lib-back');
  if (libBack) libBack.addEventListener('click', () => { if (currentFaculty) navigateToYear(currentYear); else goHome(); });
}

// ─── Library View ──────────────────────────────────────────────────────────

let libraryTab = 'platforms';
let librarySearch = '';
let libFilters = { years: [], freeOnly: false, subject: '' };
let libFacultyId = null;
let libChooserSearch = '';

const LIB_DEFAULT_FILTERS = () => ({ years: [], freeOnly: false, subject: '' });

const escHtml = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Books are not on Sci-Hub (that service only covers papers), so link to book search engines.
function bookSearchUrl(title, author, source) {
  const q = encodeURIComponent(`${title || ''} ${author || ''}`.trim()).replace(/%20/g, '+');
  if (source === 'openlibrary') return `https://openlibrary.org/search?q=${q}`;
  if (source === 'libgen') return `https://libgen.com.de/search.php?mode=general&q=${q}`;
  return `https://www.google.com/search?tbm=bks&q=${q}`;
}

function bookLinksHTML(b) {
  const pdf = b.url ? ` <a href="${escHtml(b.url)}" target="_blank" rel="noopener" class="link-btn pdf-btn" title="${escHtml(b.licence || 'Open licence PDF')}">📄 Read PDF</a>` : '';
  const note = b.url && b.licence ? `<div class="lib-book-licence">${escHtml(b.licence)}</div>` : '';
  return `<a href="${bookSearchUrl(b.title, b.author, 'google')}" target="_blank" rel="noopener" class="link-btn book-google">📖 Google Books</a> <a href="${bookSearchUrl(b.title, b.author, 'openlibrary')}" target="_blank" rel="noopener" class="link-btn book-ol">🏛 Open Library</a> <a href="${bookSearchUrl(b.title, b.author, 'libgen')}" target="_blank" rel="noopener" class="link-btn book-libgen">📘 Libgen</a>${pdf}${note}`;
}

function getFacultySubjects(faculty) {
  const list = [];
  if (!faculty || !faculty.curriculum) return list;
  const maxY = Math.max(...Object.keys(faculty.curriculum).map(Number));
  for (let y = 1; y <= maxY; y++) {
    for (const s of faculty.curriculum[y].subjects) list.push({ id: s.id, name: s.name, year: y, color: s.color });
  }
  return list;
}

function renderLibraryHeader() {
  const h2 = document.querySelector('.lib-header h2');
  const p = document.querySelector('.lib-header p');
  if (h2 && p) {
    if (currentFaculty) {
      h2.textContent = `📚 ${currentFaculty.name} — Library`;
      p.textContent = `Only resources for ${currentFaculty.name}. ${currentFaculty.years} years • ${currentFaculty.subjectCount} subjects • inspired by ${currentFaculty.university}.`;
    } else {
      h2.textContent = '📚 Learning Library';
      p.textContent = 'Each faculty has its own separate library. Choose a faculty to open its library and see resources for its subjects only.';
    }
  }
  const backLabel = document.querySelector('#lib-back span[data-i18n="backTo"]');
  if (backLabel) backLabel.textContent = currentFaculty ? 'Back to Year' : 'Home';
}

function renderLibrary() {
  const el = $('#library-content');
  if (!el) return;

  if (!currentFaculty) {
    renderLibraryHeader();
    renderLibraryChooser(el);
    return;
  }

  // Separate filter state for each faculty library.
  if (libFacultyId !== currentFaculty.id) {
    libFacultyId = currentFaculty.id;
    librarySearch = '';
    libFilters = LIB_DEFAULT_FILTERS();
  }

  renderLibraryHeader();
  const faculty = currentFaculty;
  const allSubjects = getFacultySubjects(faculty);
  const isPlatforms = libraryTab === 'platforms';
  const isStudy = libraryTab === 'study';
  const subjectTab = ['courses', 'books', 'youtube', 'websites', 'apps', 'learn'].includes(libraryTab);
  const activeCount = isPlatforms
    ? (libFilters.freeOnly ? 1 : 0)
    : (subjectTab ? libFilters.years.length + (libFilters.subject ? 1 : 0) : 0);

  el.innerHTML = `
    <div class="lib-tabs">
      <button class="lib-tab ${libraryTab === 'platforms' ? 'active' : ''}" data-tab="platforms">🌐 ${t('platforms')}</button>
      <button class="lib-tab ${libraryTab === 'courses' ? 'active' : ''}" data-tab="courses">🎓 ${t('courses')}</button>
      <button class="lib-tab ${libraryTab === 'books' ? 'active' : ''}" data-tab="books">📚 ${t('books')}</button>
      <button class="lib-tab ${libraryTab === 'youtube' ? 'active' : ''}" data-tab="youtube">▶️ ${t('youtube')}</button>
      <button class="lib-tab ${libraryTab === 'websites' ? 'active' : ''}" data-tab="websites">🌐 ${t('websites')}</button>
      <button class="lib-tab ${libraryTab === 'apps' ? 'active' : ''}" data-tab="apps">📱 ${t('apps')}</button>
      <button class="lib-tab ${libraryTab === 'learn' ? 'active' : ''}" data-tab="learn">📋 ${t('whatToStudy')}</button>
      <button class="lib-tab ${libraryTab === 'study' ? 'active' : ''}" data-tab="study">📖 ${t('studyMethodology')}</button>
    </div>

    <div class="lib-controls">
      ${isStudy ? '' : `
      <div class="lib-search-row">
        <input type="text" id="lib-search" placeholder="Search in ${escHtml(faculty.name)} library…" value="${escHtml(librarySearch)}" autocomplete="off" />
      </div>`}

      ${isStudy ? '' : `
      <div class="lib-filters">
        <div class="filter-group filter-faculty">
          <span class="filter-label">Faculty library:</span>
          <select id="lib-faculty-select" class="filter-select" title="Switch to another faculty library">
            ${FACULTIES.filter(f => f.ready).map(f => `<option value="${f.id}" ${f.id === faculty.id ? 'selected' : ''}>${f.icon} ${escHtml(f.name)}</option>`).join('')}
          </select>
        </div>
        ${subjectTab ? `
        <div class="filter-group">
          <span class="filter-label">Year:</span>
          ${Array.from({ length: faculty.years }, (_, i) => i + 1).map(y => `<span class="filter-chip ${libFilters.years.includes(y) ? 'active' : ''}" data-filter-type="year" data-value="${y}">Y${y}</span>`).join('')}
        </div>
        <div class="filter-group filter-subjects">
          <span class="filter-label">Subject:</span>
          <select id="lib-subject-filter" class="filter-select">
            <option value="">${t('allSubjects')} (${allSubjects.length})</option>
            ${allSubjects.map(s => `<option value="${s.id}" ${libFilters.subject === s.id ? 'selected' : ''}>Y${s.year} — ${escHtml(s.name)}</option>`).join('')}
          </select>
        </div>` : ''}
        ${isPlatforms ? `<div class="filter-group"><span class="filter-chip ${libFilters.freeOnly ? 'active' : ''}" data-filter-type="free">🆓 Free Only</span></div>` : ''}
        ${activeCount ? `<button class="filter-clear" id="lib-clear-filters">✕ ${t('clearFilters')}</button>` : ''}
      </div>`}
    </div>

    <div id="lib-body"></div>
  `;

  // Tab handlers
  el.querySelectorAll('.lib-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      if (libraryTab !== tab.dataset.tab) {
        libraryTab = tab.dataset.tab;
        libFilters = LIB_DEFAULT_FILTERS();
      }
      renderLibrary();
    });
  });

  // Search handler (only updates the list, so typing keeps focus)
  const searchEl = $('#lib-search');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      librarySearch = e.target.value;
      renderLibraryBody();
    });
  }

  // Filter chip handlers
  el.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const type = chip.dataset.filterType;
      const val = chip.dataset.value;
      if (type === 'year') {
        const y = parseInt(val, 10);
        const idx = libFilters.years.indexOf(y);
        if (idx >= 0) libFilters.years.splice(idx, 1); else libFilters.years.push(y);
      } else if (type === 'free') {
        libFilters.freeOnly = !libFilters.freeOnly;
      }
      renderLibrary();
    });
  });

  // Subject filter
  const subjFilter = el.querySelector('#lib-subject-filter');
  if (subjFilter) {
    subjFilter.addEventListener('change', () => {
      libFilters.subject = subjFilter.value || '';
      renderLibraryBody();
    });
  }

  // Switch to another faculty's library
  const facSelect = el.querySelector('#lib-faculty-select');
  if (facSelect) {
    facSelect.addEventListener('change', () => {
      if (facSelect.value) window.location.hash = facSelect.value + '/library';
    });
  }

  // Clear filters
  const clearBtn = el.querySelector('#lib-clear-filters');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      libFilters = LIB_DEFAULT_FILTERS();
      renderLibrary();
    });
  }

  renderLibraryBody();
}

function renderLibraryChooser(el) {
  el.innerHTML = `
    <div class="lib-search-row">
      <input type="text" id="lib-fac-search" placeholder="Search faculties…" value="${escHtml(libChooserSearch)}" autocomplete="off" />
    </div>
    <div id="lib-fac-list"></div>
  `;
  const listEl = el.querySelector('#lib-fac-list');

  const paint = () => {
    const q = libChooserSearch.trim().toLowerCase();
    const match = (f) => !q || `${f.name} ${f.university} ${f.description || ''}`.toLowerCase().includes(q);
    const html = FACULTY_GROUPS.map(group => {
      const fs = FACULTIES.filter(f => f.ready && f.group === group.id && match(f));
      if (!fs.length) return '';
      return `
        <div class="faculty-group lib-fac-group">
          <div class="faculty-group-header lib-fac-header" style="--group-color: ${group.color}">
            <span class="faculty-group-icon">${group.icon}</span>
            <h2 class="faculty-group-title">${group.name}</h2>
            <span class="faculty-group-count">${fs.length} ${fs.length === 1 ? 'faculty' : 'faculties'}</span>
          </div>
          <div class="faculty-group-grid">
            ${fs.map(f => `
              <div class="faculty-card lib-fac-card" style="--fac-color: ${f.color}" data-faculty-id="${f.id}">
                <div class="faculty-icon">${f.icon}</div>
                <div class="faculty-name">${escHtml(f.name)}</div>
                <div class="faculty-university">${escHtml(f.university)}</div>
                <div class="faculty-stats">
                  <span>${f.years} Years</span>
                  <span>${f.subjectCount} Subjects</span>
                </div>
                <div class="faculty-cta">Open Library →</div>
              </div>`).join('')}
          </div>
        </div>`;
    }).join('');
    listEl.innerHTML = html || `<p class="lib-empty">No faculties match your search.</p>`;
    listEl.querySelectorAll('.lib-fac-card').forEach(card => {
      card.addEventListener('click', () => {
        window.location.hash = card.dataset.facultyId + '/library';
      });
    });
  };

  const input = el.querySelector('#lib-fac-search');
  if (input) {
    input.addEventListener('input', (e) => {
      libChooserSearch = e.target.value;
      paint();
    });
  }
  paint();
}

function appliesFilters(item) {
  const q = librarySearch.trim().toLowerCase();
  if (q && !(item.searchText || '').toLowerCase().includes(q)) return false;
  if (libFilters.years.length && !libFilters.years.includes(item.year)) return false;
  if (libFilters.subject && item.subjectId !== libFilters.subject) return false;
  return true;
}

function emptyStateHTML() {
  return '<p class="lib-empty">No resources match your filters. Try another year, subject or search.</p>';
}

function renderLibraryBody() {
  const body = $('#lib-body');
  if (!body) return;

  // Every item comes from the current faculty only.
  function forEachSubjectResource(callback) {
    if (!currentFaculty) return;
    for (let y = 1; y <= getMaxYear(); y++) {
      for (const sub of getCurriculum()[y].subjects) {
        const res = getSubjectResources(sub.id);
        if (res) callback(res, sub.name, sub.id, y, sub.color);
      }
    }
  }

  // ── PLATFORMS ──
  if (libraryTab === 'platforms') {
    const items = LEARNING_PLATFORMS
      .map(p => ({ ...p, searchText: p.name + ' ' + p.description }))
      .filter(p => appliesFilters(p) && (!libFilters.freeOnly || p.free));
    body.innerHTML = items.length ? `<div class="lib-grid">${items.map(p => `
      <a href="${p.url}" target="_blank" rel="noopener" class="lib-card platform-card">
        <div class="lib-card-name">${escHtml(p.name)}</div>
        <div class="lib-card-desc">${escHtml(p.description)}</div>
        <div class="lib-card-meta">${p.free ? '<span class="tag-free">Free</span>' : '<span class="tag-paid">Paid</span>'}</div>
      </a>`).join('')}</div>` : emptyStateHTML();
  }

  // ── COURSES ──
  else if (libraryTab === 'courses') {
    let items = [];
    forEachSubjectResource((res, name, id, year, color) => {
      const courses = res.freeCourses || res.courses || [];
      for (const c of courses) {
        items.push({ ...c, subject: name, subjectId: id, year, color, searchText: `${c.name} ${c.description || ''} ${c.platform || ''} ${name}` });
      }
    });
    items = items.filter(appliesFilters);
    body.innerHTML = items.length ? `<div class="lib-grid">${items.map(c => `
      <a href="${c.url}" target="_blank" rel="noopener" class="lib-card">
        <div class="lib-card-name">${escHtml(c.name)}</div>
        <div class="lib-card-meta">${escHtml(c.platform || '')}${c.level ? ' • ' + escHtml(c.level) : ''} • Y${c.year}</div>
        <div class="lib-card-desc">${escHtml(c.description || '')}</div>
        <div class="lib-card-footer"><span class="subject-pill" style="--pill-color:${c.color}">${escHtml(c.subject)}</span></div>
      </a>`).join('')}</div>` : emptyStateHTML();
  }

  // ── BOOKS ──
  else if (libraryTab === 'books') {
    let items = [];
    forEachSubjectResource((res, name, id, year, color) => {
      if (res.books) {
        for (const b of res.books) {
          items.push({ ...b, edition: b.year || b.edition || '', subject: name, subjectId: id, year, color, searchText: `${b.title} ${b.author || ''} ${b.description || ''} ${name}` });
        }
      }
    });
    items = items.filter(appliesFilters);
    body.innerHTML = items.length ? `<div class="lib-table-wrap"><table class="lib-table"><thead><tr><th>Book</th><th>Author</th><th>Edition</th><th>Subject</th><th>Find the book</th></tr></thead><tbody>${items.map(b => `
      <tr>
        <td><strong>${escHtml(b.title)}</strong><div class="lib-table-desc">${escHtml(b.description || '')}</div></td>
        <td>${escHtml(b.author || '')}</td>
        <td>${escHtml(b.edition || '')}</td>
        <td><span class="subject-pill" style="--pill-color:${b.color}">${escHtml(b.subject)} (Y${b.year})</span></td>
        <td class="lib-book-links-cell">${bookLinksHTML(b)}</td>
      </tr>`).join('')}</tbody></table></div>` : emptyStateHTML();
  }

  // ── YOUTUBE ──
  else if (libraryTab === 'youtube') {
    let items = [];
    forEachSubjectResource((res, name, id, year, color) => {
      if (res.youtube) {
        for (const ch of res.youtube) {
          const chName = ch.name || ch.channel || 'Channel';
          items.push({ ...ch, name: chName, subject: name, subjectId: id, year, color, searchText: `${chName} ${ch.video || ''} ${ch.description || ''} ${name}` });
        }
      }
    });
    items = items.filter(appliesFilters);
    const seen = new Set();
    items = items.filter(i => { if (seen.has(i.url)) return false; seen.add(i.url); return true; });
    body.innerHTML = items.length ? `<div class="lib-grid">${items.map(ch => `
      <a href="${ch.url}" target="_blank" rel="noopener" class="lib-card">
        <div class="lib-card-name">▶️ ${escHtml(ch.name)}</div>
        <div class="lib-card-desc">${escHtml(ch.description || '')}</div>
        <div class="lib-card-footer"><span class="subject-pill" style="--pill-color:${ch.color}">${escHtml(ch.subject)} (Y${ch.year})</span></div>
      </a>`).join('')}</div>` : emptyStateHTML();
  }

  // ── WEBSITES ──
  else if (libraryTab === 'websites') {
    let items = [];
    forEachSubjectResource((res, name, id, year, color) => {
      if (res.websites) {
        for (const w of res.websites) {
          const wName = w.name || w.title || 'Website';
          items.push({ ...w, name: wName, subject: name, subjectId: id, year, color, searchText: `${wName} ${w.description || ''} ${name}` });
        }
      }
    });
    items = items.filter(appliesFilters);
    const seen = new Set();
    items = items.filter(i => { if (seen.has(i.url)) return false; seen.add(i.url); return true; });
    body.innerHTML = items.length ? `<div class="lib-grid">${items.map(w => `
      <a href="${w.url}" target="_blank" rel="noopener" class="lib-card">
        <div class="lib-card-name">🌐 ${escHtml(w.name)}</div>
        <div class="lib-card-desc">${escHtml(w.description || '')}</div>
        <div class="lib-card-footer"><span class="subject-pill" style="--pill-color:${w.color}">${escHtml(w.subject)} (Y${w.year})</span></div>
      </a>`).join('')}</div>` : emptyStateHTML();
  }

  // ── APPS ──
  else if (libraryTab === 'apps') {
    let items = [];
    forEachSubjectResource((res, name, id, year, color) => {
      if (res.apps) {
        for (const a of res.apps) {
          items.push({ ...a, subject: name, subjectId: id, year, color, searchText: `${a.name} ${a.platform || ''} ${a.price || ''} ${a.description || ''} ${name}` });
        }
      }
    });
    items = items.filter(appliesFilters);
    body.innerHTML = items.length ? `<div class="lib-grid">${items.map(a => {
      const inner = `
        <div class="lib-card-name">📱 ${escHtml(a.name)}</div>
        <div class="lib-card-meta">${escHtml(a.platform || '')}${a.price ? ' • ' + escHtml(a.price) : ''}</div>
        <div class="lib-card-desc">${escHtml(a.description || '')}</div>
        <div class="lib-card-footer"><span class="subject-pill" style="--pill-color:${a.color}">${escHtml(a.subject)} (Y${a.year})</span></div>`;
      return a.url
        ? `<a href="${a.url}" target="_blank" rel="noopener" class="lib-card">${inner}</a>`
        : `<div class="lib-card">${inner}</div>`;
    }).join('')}</div>` : emptyStateHTML();
  }

  // ── LEARN (What to Study) ──
  else if (libraryTab === 'learn') {
    let items = [];
    for (let y = 1; y <= getMaxYear(); y++) {
      for (const sub of getCurriculum()[y].subjects) {
        const guide = getEduGuide(sub.id);
        if (guide) items.push({ ...guide, subject: sub.name, subjectId: sub.id, year: y, color: sub.color, searchText: `${sub.name} ${guide.overview || ''} ${(guide.keyConcepts || []).join(' ')}` });
      }
    }
    items = items.filter(appliesFilters);
    body.innerHTML = items.length ? `<div class="edu-guides-list">${items.map(g => `
      <div class="edu-guide-card">
        <div class="edu-guide-header" style="border-left: 3px solid ${g.color || 'var(--accent)'}">
          <div class="edu-guide-title">${escHtml(g.subject)} <span class="edu-guide-year">Year ${g.year}</span></div>
        </div>
        <div class="edu-guide-overview">${g.overview || ''}</div>
        ${g.priorities ? `<div class="edu-guide-priorities"><strong>🎯 Priorities:</strong> ${g.priorities.map(p => `<span class="edu-priority-tag ${p.level === 'Critical' ? 'level-critical' : p.level === 'High' ? 'level-high' : 'level-medium'}">${escHtml(p.topic)}</span>`).join(' ')}</div>` : ''}
        ${g.keyConcepts ? `<div class="edu-guide-concepts"><strong>🔑 Key:</strong> ${g.keyConcepts.slice(0, 3).join(' • ')}</div>` : ''}
      </div>`).join('')}</div>` : emptyStateHTML();
  }

  // ── STUDY METHODOLOGY ──
  else if (libraryTab === 'study') {
    const sm = STUDY_METHODOLOGY;
    body.innerHTML = `<div class="study-methodology">
      <div class="sm-intro">${sm.description}</div>
      <div class="sm-techniques">${sm.techniques.map(tech => `
        <div class="sm-card"><h4>${tech.name}</h4><p>${tech.description}</p>
          <div class="sm-howto"><strong>How:</strong> ${tech.howTo}</div>
          <div class="sm-best"><strong>Best for:</strong> ${tech.bestFor}</div>
        </div>`).join('')}</div>
      <div class="sm-schedule"><h3>📋 Daily Schedule</h3><div class="schedule-grid">
        <div class="schedule-col"><h4>${t('weekDay')}</h4>${sm.dailySchedule.weekday.map(s => `<div class="schedule-item">${s}</div>`).join('')}</div>
        <div class="schedule-col"><h4>${t('weekEnd')}</h4>${sm.dailySchedule.weekend.map(s => `<div class="schedule-item">${s}</div>`).join('')}</div>
      </div></div>
      <div class="sm-exam"><h3>📝 ${t('examStrategiesLabel')}</h3><ul class="tips-list">${sm.examStrategies.map(s => `<li>${s}</li>`).join('')}</ul></div>
    </div>`;
  }
}

// ─── Search ─────────────────────────────────────────────────────────────────

function setupSearch() {
  const input = $('#global-search');
  const results = $('#search-results');

  input.addEventListener('input', () => {
    const q = input.value.trim();
    if (q.length < 2) { results.classList.remove('visible'); return; }

    const matches = searchData(q);
    if (!matches.length) {
      results.innerHTML = `<div class="search-result-item"><div class="sr-name" style="color:var(--text-muted)">${t('noResults')}</div></div>`;
    } else {
      results.innerHTML = matches.slice(0, 12).map(m => {
        if (m.type === 'subject') {
          return `<div class="search-result-item" data-type="subject" data-year="${m.year}" data-id="${m.data.id}">
            <div class="sr-name">${highlight(m.data.name, q)}</div>
            <div class="sr-year">${t('yearTab')} ${m.year} • ${m.data.credits} ECTS</div>
          </div>`;
        } else if (m.type === 'disease') {
          return `<div class="search-result-item" data-type="disease" data-name="${m.data.name}">
            <div class="sr-name">🏥 ${highlight(m.data.name, q)}</div>
            <div class="sr-year">${t('diseaseIndex')}</div>
          </div>`;
        } else if (m.type === 'glossary') {
          return `<div class="search-result-item" data-type="glossary" data-term="${m.data.term}">
            <div class="sr-name">📖 ${highlight(m.data.term, q)}</div>
            <div class="sr-year">${m.data.definition.substring(0, 60)}…</div>
          </div>`;
        }
      }).join('');

      results.querySelectorAll('.search-result-item[data-type="subject"]').forEach(el => {
        el.addEventListener('click', () => {
          const year = parseInt(el.dataset.year);
          const subject = getCurriculum()[year].subjects.find(s => s.id === el.dataset.id);
          if (subject) { currentYear = year; renderYearTabs(); openSubject(subject); }
          results.classList.remove('visible'); input.value = '';
        });
      });
    }
    results.classList.add('visible');
  });

  document.addEventListener('click', (e) => {
    if (!input.contains(e.target) && !results.contains(e.target)) results.classList.remove('visible');
  });
}

function highlight(text, q) {
  const idx = text.toLowerCase().indexOf(q.toLowerCase());
  if (idx === -1) return text;
  return text.slice(0, idx) + '<mark>' + text.slice(idx, idx + q.length) + '</mark>' + text.slice(idx + q.length);
}

// ─── Keyboard ───────────────────────────────────────────────────────────────

document.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '6' && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== 'INPUT' && currentView !== 'landing') {
    switchYear(parseInt(e.key));
  }
  if (e.key === 'Escape') {
    if (currentView === 'detail') showView('overview');
    else if (currentView !== 'landing') { $('#search-results').classList.remove('visible'); $('#global-search').blur(); }
  }
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && currentView !== 'landing') {
    e.preventDefault(); $('#global-search').focus();
  }
});

// ─── Boot ───────────────────────────────────────────────────────────────────

init();
