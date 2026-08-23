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
export { DISEASE_INDEX, GLOSSARY, STUDY_METHODOLOGY, ONLINE_RESOURCES, SUBJECT_RESOURCES, LEARNING_PLATFORMS, QUICK_LINKS, EDUCATIONAL_GUIDE, getEducationalGuide, IT_CURRICULUM, IT_SUBJECT_RESOURCES, IT_EDUCATIONAL_GUIDE, LAW_CURRICULUM, LAW_SUBJECT_RESOURCES, LAW_EDUCATIONAL_GUIDE, BIOENG_CURRICULUM, BIOENG_SUBJECT_RESOURCES, BIOENG_EDUCATIONAL_GUIDE, EE_CURRICULUM, EE_SUBJECT_RESOURCES, EE_EDUCATIONAL_GUIDE, PHARMACY_CURRICULUM, PHARMACY_SUBJECT_RESOURCES, PHARMACY_EDUCATIONAL_GUIDE, DENTISTRY_CURRICULUM, DENTISTRY_SUBJECT_RESOURCES, DENTISTRY_EDUCATIONAL_GUIDE, FOOD_TECH_CURRICULUM, FOOD_TECH_SUBJECT_RESOURCES, FOOD_TECH_EDUCATIONAL_GUIDE, SPORTS_SCIENCE_CURRICULUM, SPORTS_SCIENCE_SUBJECT_RESOURCES, SPORTS_SCIENCE_EDUCATIONAL_GUIDE };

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
