// ═══════════════════════════════════════════════════════════════════════════════
// Medicina — Curriculum Data Importer
// ═══════════════════════════════════════════════════════════════════════════════

import { YEAR_1 } from './year1.js';
import { YEAR_2 } from './year2.js';
import { YEAR_3 } from './year3.js';
import { YEAR_4 } from './year4.js';
import { YEAR_5 } from './year5.js';
import { YEAR_6 } from './year6.js';
import { DISEASE_INDEX, GLOSSARY, STUDY_METHODOLOGY, ONLINE_RESOURCES } from './references.js';
import { SUBJECT_RESOURCES, LEARNING_PLATFORMS, QUICK_LINKS } from './resources.js';
import { EDUCATIONAL_GUIDE, getEducationalGuide } from './education.js';
import { IT_CURRICULUM } from './it-curriculum.js';
import { IT_SUBJECT_RESOURCES } from './it-resources.js';
import { IT_EDUCATIONAL_GUIDE } from './it-education.js';
import { LAW_CURRICULUM } from './law-curriculum.js';
import { LAW_SUBJECT_RESOURCES } from './law-resources.js';
import { LAW_EDUCATIONAL_GUIDE } from './law-education.js';
import { BIOENG_CURRICULUM } from './bioeng-curriculum.js';
import { BIOENG_SUBJECT_RESOURCES } from './bioeng-resources.js';
import { BIOENG_EDUCATIONAL_GUIDE } from './bioeng-education.js';
import { EE_CURRICULUM } from './ee-curriculum.js';
import { EE_SUBJECT_RESOURCES } from './ee-resources.js';
import { EE_EDUCATIONAL_GUIDE } from './ee-education.js';
import { PHARMACY_CURRICULUM } from './pharmacy-curriculum.js';
import { PHARMACY_SUBJECT_RESOURCES } from './pharmacy-resources.js';
import { PHARMACY_EDUCATIONAL_GUIDE } from './pharmacy-education.js';
import { DENTISTRY_CURRICULUM } from './dentistry-curriculum.js';
import { DENTISTRY_SUBJECT_RESOURCES } from './dentistry-resources.js';
import { DENTISTRY_EDUCATION as DENTISTRY_EDUCATIONAL_GUIDE } from './dentistry-education.js';
import { FOOD_TECH_CURRICULUM } from './food-tech-curriculum.js';
import { FOOD_TECH_SUBJECT_RESOURCES } from './food-tech-resources.js';
import { FOOD_TECH_EDUCATION as FOOD_TECH_EDUCATIONAL_GUIDE } from './food-tech-education.js';
import { SPORTS_SCIENCE_CURRICULUM } from './sports-science-curriculum.js';
import { SPORTS_SCIENCE_SUBJECT_RESOURCES } from './sports-science-resources.js';
import { SPORTS_SCIENCE_EDUCATION as SPORTS_SCIENCE_EDUCATIONAL_GUIDE } from './sports-science-education.js';
import { MECH_CURRICULUM } from './mech-curriculum.js';
import { MECH_SUBJECT_RESOURCES } from './mech-resources.js';
import { MECH_EDUCATIONAL_GUIDE } from './mech-education.js';
import { ARCH_CURRICULUM } from './arch-curriculum.js';
import { ARCH_SUBJECT_RESOURCES } from './arch-resources.js';
import { ARCH_EDUCATIONAL_GUIDE } from './arch-education.js';
import { MINING_CURRICULUM } from './mining-curriculum.js';
import { MINING_SUBJECT_RESOURCES } from './mining-resources.js';
import { MINING_EDUCATIONAL_GUIDE } from './mining-education.js';
import { ECONOMICS_CURRICULUM } from './economics-curriculum.js';
import { ECONOMICS_SUBJECT_RESOURCES } from './economics-resources.js';
import { ECONOMICS_EDUCATIONAL_GUIDE } from './economics-education.js';
import { PHILOSOPHY_CURRICULUM } from './philosophy-curriculum.js';
import { PHILOSOPHY_SUBJECT_RESOURCES } from './philosophy-resources.js';
import { PHILOSOPHY_EDUCATIONAL_GUIDE } from './philosophy-education.js';
import { EDUCATION_CURRICULUM } from './education-curriculum.js';
import { EDUCATION_SUBJECT_RESOURCES } from './education-resources.js';
import { EDUCATION_EDUCATIONAL_GUIDE } from './education-education.js';
import { FORESTRY_CURRICULUM } from './forestry-curriculum.js';
import { FORESTRY_SUBJECT_RESOURCES } from './forestry-resources.js';
import { FORESTRY_EDUCATIONAL_GUIDE } from './forestry-education.js';
import { GRAPHIC_DESIGN_CURRICULUM } from './graphic-design-curriculum.js';
import { GRAPHIC_DESIGN_SUBJECT_RESOURCES } from './graphic-design-resources.js';
import { GRAPHIC_DESIGN_EDUCATIONAL_GUIDE } from './graphic-design-education.js';
import { MSc_CS_CURRICULUM, MSc_SE_CURRICULUM, MSc_AI_CURRICULUM, MSc_IS_CURRICULUM, MSc_EEE_CURRICULUM, MSc_MECH_CURRICULUM, MSc_ARCH_CURRICULUM, MSc_INDUSTRIAL_CURRICULUM, MSc_AUTOMATION_ROBOTICS_CURRICULUM, MSc_TELECOM_CURRICULUM, MSc_BIOENG_CURRICULUM, MSc_COMP_BIO_CURRICULUM, MSc_ENERGY_CURRICULUM } from './master-curriculum.js';
import { LLM_INTL_LAW_CURRICULUM, MSc_LAW_PRIVATE_CURRICULUM, MSc_LAW_PUBLIC_CURRICULUM, MBA_CURRICULUM, MSc_INTL_BUSINESS_CURRICULUM, MSc_ECONOMICS_CURRICULUM, MSc_FINANCE_BANKING_CURRICULUM, MA_POLSCI_IR_CURRICULUM, MA_DIPLOMACY_CURRICULUM, MA_CONFLICT_RECONCILIATION_CURRICULUM, MA_ENGLISH_CURRICULUM, MSc_CLINICAL_PSYCH_CURRICULUM, MFA_VISUAL_ARTS_CURRICULUM, MSc_HEALTH_STUDIES_CURRICULUM } from './non-stem-master-curriculum.js';
import { PHD_CS_CURRICULUM, PHD_EEE_CURRICULUM, PHD_MECH_CURRICULUM, PHD_INDUSTRIAL_CURRICULUM, PHD_CIVIL_CURRICULUM, PHD_BIOENG_CURRICULUM, PHD_MANAGEMENT_CURRICULUM, PHD_ECONOMICS_CURRICULUM, PHD_LAW_CURRICULUM, PHD_POLSCI_CURRICULUM, PHD_ENGLISH_CURRICULUM, PHD_PSYCHOLOGY_CURRICULUM, PHD_IS_CURRICULUM, PHD_MEDICAL_SCIENCES_CURRICULUM, PHD_FILM_CURRICULUM, PHD_GLOBAL_STUDIES_CURRICULUM, PHD_EDUCATION_CURRICULUM } from './phd-curriculum.js';
import { PHD_EDUCATIONAL_GUIDE } from './phd-education.js';
import { PHD_SUBJECT_RESOURCES } from './phd-resources.js';
import { MASTER_EDUCATIONAL_GUIDE } from './master-education.js';
import { MASTER_SUBJECT_RESOURCES } from './master-resources.js';

// Unified curriculum object (backwards compatible)
export const CURRICULUM = {
  1: YEAR_1,
  2: YEAR_2,
  3: YEAR_3,
  4: YEAR_4,
  5: YEAR_5,
  6: YEAR_6,
};

// Reference data exports
export { DISEASE_INDEX, GLOSSARY, STUDY_METHODOLOGY, ONLINE_RESOURCES, SUBJECT_RESOURCES, LEARNING_PLATFORMS, QUICK_LINKS, EDUCATIONAL_GUIDE, getEducationalGuide, IT_CURRICULUM, IT_SUBJECT_RESOURCES, IT_EDUCATIONAL_GUIDE, LAW_CURRICULUM, LAW_SUBJECT_RESOURCES, LAW_EDUCATIONAL_GUIDE, BIOENG_CURRICULUM, BIOENG_SUBJECT_RESOURCES, BIOENG_EDUCATIONAL_GUIDE, EE_CURRICULUM, EE_SUBJECT_RESOURCES, EE_EDUCATIONAL_GUIDE, PHARMACY_CURRICULUM, PHARMACY_SUBJECT_RESOURCES, PHARMACY_EDUCATIONAL_GUIDE, DENTISTRY_CURRICULUM, DENTISTRY_SUBJECT_RESOURCES, DENTISTRY_EDUCATIONAL_GUIDE, FOOD_TECH_CURRICULUM, FOOD_TECH_SUBJECT_RESOURCES, FOOD_TECH_EDUCATIONAL_GUIDE, SPORTS_SCIENCE_CURRICULUM, SPORTS_SCIENCE_SUBJECT_RESOURCES, SPORTS_SCIENCE_EDUCATIONAL_GUIDE, MECH_CURRICULUM, MECH_SUBJECT_RESOURCES, MECH_EDUCATIONAL_GUIDE, ARCH_CURRICULUM, ARCH_SUBJECT_RESOURCES, ARCH_EDUCATIONAL_GUIDE, MINING_CURRICULUM, MINING_SUBJECT_RESOURCES, MINING_EDUCATIONAL_GUIDE, ECONOMICS_CURRICULUM, ECONOMICS_SUBJECT_RESOURCES, ECONOMICS_EDUCATIONAL_GUIDE, PHILOSOPHY_CURRICULUM, PHILOSOPHY_SUBJECT_RESOURCES, PHILOSOPHY_EDUCATIONAL_GUIDE, EDUCATION_CURRICULUM, EDUCATION_SUBJECT_RESOURCES, EDUCATION_EDUCATIONAL_GUIDE, FORESTRY_CURRICULUM, FORESTRY_SUBJECT_RESOURCES, FORESTRY_EDUCATIONAL_GUIDE, GRAPHIC_DESIGN_CURRICULUM, GRAPHIC_DESIGN_SUBJECT_RESOURCES, GRAPHIC_DESIGN_EDUCATIONAL_GUIDE, MSc_CS_CURRICULUM, MSc_SE_CURRICULUM, MSc_AI_CURRICULUM, MSc_IS_CURRICULUM, MSc_EEE_CURRICULUM, MSc_MECH_CURRICULUM, MSc_ARCH_CURRICULUM, MSc_INDUSTRIAL_CURRICULUM, MSc_AUTOMATION_ROBOTICS_CURRICULUM, MSc_TELECOM_CURRICULUM, MSc_BIOENG_CURRICULUM, MSc_COMP_BIO_CURRICULUM, MSc_ENERGY_CURRICULUM, LLM_INTL_LAW_CURRICULUM, MSc_LAW_PRIVATE_CURRICULUM, MSc_LAW_PUBLIC_CURRICULUM, MBA_CURRICULUM, MSc_INTL_BUSINESS_CURRICULUM, MSc_ECONOMICS_CURRICULUM, MSc_FINANCE_BANKING_CURRICULUM, MA_POLSCI_IR_CURRICULUM, MA_DIPLOMACY_CURRICULUM, MA_CONFLICT_RECONCILIATION_CURRICULUM, MA_ENGLISH_CURRICULUM, MSc_CLINICAL_PSYCH_CURRICULUM, MFA_VISUAL_ARTS_CURRICULUM, MSc_HEALTH_STUDIES_CURRICULUM, PHD_CS_CURRICULUM, PHD_EEE_CURRICULUM, PHD_MECH_CURRICULUM, PHD_INDUSTRIAL_CURRICULUM, PHD_CIVIL_CURRICULUM, PHD_BIOENG_CURRICULUM, PHD_MANAGEMENT_CURRICULUM, PHD_ECONOMICS_CURRICULUM, PHD_LAW_CURRICULUM, PHD_POLSCI_CURRICULUM, PHD_ENGLISH_CURRICULUM, PHD_PSYCHOLOGY_CURRICULUM, PHD_IS_CURRICULUM, PHD_MEDICAL_SCIENCES_CURRICULUM, PHD_FILM_CURRICULUM, PHD_GLOBAL_STUDIES_CURRICULUM, PHD_EDUCATION_CURRICULUM, MASTER_EDUCATIONAL_GUIDE, MASTER_SUBJECT_RESOURCES, PHD_EDUCATIONAL_GUIDE, PHD_SUBJECT_RESOURCES };

// ─── New Faculty Helpers ─────────────────────────────────────────────────────

export function getMechEducationalGuide(subjectId) { return MECH_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getMechSubjectResources(subjectId) { return MECH_SUBJECT_RESOURCES[subjectId] || null; }
export function getArchEducationalGuide(subjectId) { return ARCH_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getArchSubjectResources(subjectId) { return ARCH_SUBJECT_RESOURCES[subjectId] || null; }
export function getMiningEducationalGuide(subjectId) { return MINING_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getMiningSubjectResources(subjectId) { return MINING_SUBJECT_RESOURCES[subjectId] || null; }
export function getEconomicsEducationalGuide(subjectId) { return ECONOMICS_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getEconomicsSubjectResources(subjectId) { return ECONOMICS_SUBJECT_RESOURCES[subjectId] || null; }
export function getPhilosophyEducationalGuide(subjectId) { return PHILOSOPHY_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getPhilosophySubjectResources(subjectId) { return PHILOSOPHY_SUBJECT_RESOURCES[subjectId] || null; }
export function getEducationEducationalGuide(subjectId) { return EDUCATION_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getEducationSubjectResources(subjectId) { return EDUCATION_SUBJECT_RESOURCES[subjectId] || null; }
export function getForestryEducationalGuide(subjectId) { return FORESTRY_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getForestrySubjectResources(subjectId) { return FORESTRY_SUBJECT_RESOURCES[subjectId] || null; }
export function getGraphicDesignEducationalGuide(subjectId) { return GRAPHIC_DESIGN_EDUCATIONAL_GUIDE[subjectId] || null; }
export function getGraphicDesignSubjectResources(subjectId) { return GRAPHIC_DESIGN_SUBJECT_RESOURCES[subjectId] || null; }

// Helper: get all subjects across all years
export function getAllSubjects() {
  const all = [];
  for (let y = 1; y <= 6; y++) {
    for (const subject of CURRICULUM[y].subjects) {
      all.push({ ...subject, year: y });
    }
  }
  return all;
}

// Helper: get all diseases across all subjects
export function getAllDiseases() {
  const diseases = [];
  for (let y = 1; y <= 6; y++) {
    for (const subject of CURRICULUM[y].subjects) {
      if (subject.diseases) {
        for (const disease of subject.diseases) {
          diseases.push({
            name: disease,
            subject: subject.name,
            subjectId: subject.id,
            year: y,
            color: subject.color,
          });
        }
      }
    }
  }
  return diseases;
}

// Helper: search across all data
export function searchData(query) {
  const q = query.toLowerCase();
  const results = [];

  // Search subjects
  for (let y = 1; y <= 6; y++) {
    for (const subject of CURRICULUM[y].subjects) {
      const searchText = [
        subject.name,
        subject.nameLatin,
        subject.description,
        ...(subject.topics || []),
        ...(subject.diseases || []),
        ...(subject.keyTextbooks || []),
        ...(subject.highYieldFacts || []),
        ...(subject.mnemonics || []).map(m => m.term + ' ' + m.mnemonic),
      ].join(' ').toLowerCase();

      if (searchText.includes(q)) {
        results.push({ type: 'subject', data: subject, year: y });
      }
    }
  }

  // Search glossary
  for (const entry of GLOSSARY) {
    if ((entry.term + ' ' + entry.definition).toLowerCase().includes(q)) {
      results.push({ type: 'glossary', data: entry });
    }
  }

  // Search disease index
  for (const disease of DISEASE_INDEX) {
    if (disease.name.toLowerCase().includes(q)) {
      results.push({ type: 'disease', data: disease });
    }
  }

  return results;
}

// ─── IT Faculty Helpers ─────────────────────────────────────────────────────

export function getITEducationalGuide(subjectId) {
  return IT_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getITSubjectResources(subjectId) {
  return IT_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Law Faculty Helpers ────────────────────────────────────────────────────

export function getLawEducationalGuide(subjectId) {
  return LAW_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getLawSubjectResources(subjectId) {
  return LAW_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Bioengineering Faculty Helpers ──────────────────────────────────────────

export function getBioengEducationalGuide(subjectId) {
  return BIOENG_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getBioengSubjectResources(subjectId) {
  return BIOENG_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Electrical Engineering Faculty Helpers ──────────────────────────────────

export function getEEEducationalGuide(subjectId) {
  return EE_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getEESubjectResources(subjectId) {
  return EE_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Pharmacy Faculty Helpers ───────────────────────────────────────────────

export function getPharmacyEducationalGuide(subjectId) {
  return PHARMACY_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getPharmacySubjectResources(subjectId) {
  return PHARMACY_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Dentistry Faculty Helpers ──────────────────────────────────────────────

export function getDentistryEducationalGuide(subjectId) {
  return DENTISTRY_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getDentistrySubjectResources(subjectId) {
  return DENTISTRY_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Food Technology Faculty Helpers ────────────────────────────────────────

export function getFoodTechEducationalGuide(subjectId) {
  return FOOD_TECH_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getFoodTechSubjectResources(subjectId) {
  return FOOD_TECH_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Sports Science Faculty Helpers ─────────────────────────────────────────

export function getSportsScienceEducationalGuide(subjectId) {
  return SPORTS_SCIENCE_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getSportsScienceSubjectResources(subjectId) {
  return SPORTS_SCIENCE_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── Master Program Helpers ────────────────────────────────────────────────

export function getMasterEducationalGuide(subjectId) {
  return MASTER_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getMasterSubjectResources(subjectId) {
  return MASTER_SUBJECT_RESOURCES[subjectId] || null;
}

// ─── PhD Program Helpers ──────────────────────────────────────────────────

export function getPhdEducationalGuide(subjectId) {
  return PHD_EDUCATIONAL_GUIDE[subjectId] || null;
}

export function getPhdSubjectResources(subjectId) {
  return PHD_SUBJECT_RESOURCES[subjectId] || null;
}
