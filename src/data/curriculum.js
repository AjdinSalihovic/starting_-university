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
export { DISEASE_INDEX, GLOSSARY, STUDY_METHODOLOGY, ONLINE_RESOURCES, SUBJECT_RESOURCES, LEARNING_PLATFORMS, QUICK_LINKS, EDUCATIONAL_GUIDE, getEducationalGuide, IT_CURRICULUM, IT_SUBJECT_RESOURCES, IT_EDUCATIONAL_GUIDE };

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
