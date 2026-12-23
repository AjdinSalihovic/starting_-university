// Aggregates compact extra faculty definitions and expands them with the builder.
import { buildFaculties } from './extra-builder.js';
import medicalA from './extra/medical-a.js';
import medicalB from './extra/medical-b.js';
import medicalC from './extra/medical-c.js';
import medicalD from './extra/medical-d.js';
import generalA from './extra/general-a.js';
import engineeringA from './extra/engineering-a.js';
import engineeringB from './extra/engineering-b.js';
import engineeringC from './extra/engineering-c.js';
import lawA from './extra/law-a.js';
import lawB from './extra/law-b.js';
import lawC from './extra/law-c.js';
import lawD from './extra/law-d.js';
import lawE from './extra/law-e.js';
import sciA from './extra/sci-a.js';
import sciB from './extra/sci-b.js';
import sciC from './extra/sci-c.js';
import masterA from './extra/master-a.js';
import masterB from './extra/master-b.js';
import masterC from './extra/master-c.js';
import masterD from './extra/master-d.js';
import masterE from './extra/master-e.js';
import masterF from './extra/master-f.js';
import phdA from './extra/phd-a.js';
import phdB from './extra/phd-b.js';
import phdC from './extra/phd-c.js';
import phdD from './extra/phd-d.js';
import phdE from './extra/phd-e.js';

const DEFS = [
  ...medicalA, ...medicalB, ...medicalC, ...medicalD, ...generalA,
  ...engineeringA, ...engineeringB, ...engineeringC,
  ...lawA, ...lawB, ...lawC, ...lawD, ...lawE,
  ...sciA, ...sciB, ...sciC,
  ...masterA, ...masterB, ...masterC, ...masterD, ...masterE, ...masterF,
  ...phdA, ...phdB, ...phdC, ...phdD, ...phdE,
];

// Master programmes are 2 years: merge the specialization and thesis blocks into Year 2.
const mergeMasterYears = (def) => {
  if (def.group !== 'master' || def.plan.length !== 3) return def;
  const a = def.plan[1];
  const b = def.plan[2];
  return {
    ...def,
    plan: [
      def.plan[0],
      {
        title: a.title || b.title,
        description: [a.description, b.description].filter(Boolean).join(' '),
        subjects: [...a.subjects, ...b.subjects],
      },
    ],
  };
};

export const EXTRA_FACULTIES = buildFaculties(DEFS.map(mergeMasterYears));
