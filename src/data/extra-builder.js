// ═══════════════════════════════════════════════════════════════════════════════
// Extra Faculties — Compact Definition Builder
// Converts short faculty definitions into full curriculum, resource and guide data.
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.se/';

const list = (v) => (Array.isArray(v) ? v : String(v || '').split(';').map(x => x.trim()).filter(Boolean));
const enc = (s) => encodeURIComponent(s);
const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const YEAR_STAGES = {
  1: { title: 'Foundations', desc: 'Build the core foundations of the field — key concepts, terminology and study skills.' },
  2: { title: 'Core Studies', desc: 'Deepen your knowledge with the main courses of the programme and their practical application.' },
  3: { title: 'Advanced Studies', desc: 'Work with advanced topics, research methods and real-world case studies.' },
  4: { title: 'Specialization & Thesis', desc: 'Specialize in your area of interest and complete your final thesis project.' },
  5: { title: 'Mastery & Synthesis', desc: 'Integrate knowledge across the programme and prepare for professional practice.' },
  6: { title: 'Final Year', desc: 'Complete advanced courses, clinical or professional practice and the final thesis.' },
};

function buildSubject(tuple, def, semester, credits, color, seq, usedIds) {
  const name = tuple[0];
  const difficulty = tuple[1] || 3;
  const topics = list(tuple[2]);
  const keyConcepts = list(tuple[3]);
  const highYieldFacts = list(tuple[4]);
  const description = tuple[5] || `${name} covers ${topics.slice(0, 3).join(', ').toLowerCase()} and related topics.`;
  const whyItMatters = tuple[6] || `This course builds essential knowledge for ${def.name} and later courses in the programme.`;
  const examFormat = tuple[7] || 'Written exam (60%) + Coursework and practical assessment (40%)';
  const lecture = Math.max(2, Math.round(credits * 0.5));
  const practice = Math.max(1, Math.round(credits * 0.25));
  const lab = Math.max(0, credits - lecture - practice);
  let id = `${def.prefix}-${slugify(name)}`;
  if (usedIds.has(id)) { let n = 2; while (usedIds.has(`${id}-${n}`)) n++; id = `${id}-${n}`; }
  usedIds.add(id);

  const t0 = topics[0] || name;
  const t1 = topics[1] || t0;
  const t2 = topics[2] || t1;
  const t3 = topics[3] || t2;
  const c0 = keyConcepts[0] || 'Core definitions and models';
  const c1 = keyConcepts[1] || 'Key processes and relationships';

  return {
    id,
    name,
    nameLatin: tuple[8] || name,
    semester,
    credits,
    color,
    difficulty,
    weeklyStudyHours: credits + 2,
    description,
    whyItMatters,
    examFormat,
    hours: { lecture, practice, lab },
    topics,
    keyConcepts,
    highYieldFacts: highYieldFacts.length ? highYieldFacts : [topics[0] + ' is a core exam topic.', 'Connect ' + (topics[1] || name) + ' to practical examples.'],
    mnemonics: [{ term: name, mnemonic: keyConcepts.slice(0, 3).map(k => k.split(' ').slice(0, 3).join(' ')).join(' → ') }],
    practicalSkills: [
      `Apply ${t0.toLowerCase()} in practice`,
      `Analyze ${t1.toLowerCase()}`,
      `Solve problems related to ${t2.toLowerCase()}`,
    ],
    learningOutcomes: [
      `Explain ${t0.toLowerCase()} and its role in the field`,
      `Apply ${t1.toLowerCase()} to real cases`,
      `Evaluate ${t2.toLowerCase()} using evidence and standard methods`,
    ],
    studyTips: [
      `Review ${t0.toLowerCase()} after each lecture`,
      `Practice problems on ${t1.toLowerCase()}`,
      `Summarize ${t3.toLowerCase()} in your own words`,
      `Connect ${t2.toLowerCase()} to examples from practice`,
    ],
    commonMistakes: [
      `Confusing ${t0.toLowerCase()} with ${t1.toLowerCase()}`,
      `Memorizing ${t2.toLowerCase()} without understanding it`,
      `Skipping practice exercises for ${t3.toLowerCase()}`,
    ],
    examTips: `${c0} is a core exam topic. Be ready to explain ${c1.toLowerCase()} and give examples.`,
    seq,
  };
}

function buildResources(sub, def, seq) {
  const pool = def.books || [];
  const books = [];
  if (pool.length) {
    for (let k = 0; k < 2; k++) {
      const b = pool[(seq + k) % pool.length];
      const t = Array.isArray(b) ? b[0] : b;
      const a = Array.isArray(b) ? b[1] : 'Various authors';
      const yr = Array.isArray(b) ? (b[2] || 2021) : 2021;
      const url = Array.isArray(b) ? (b[3] || '') : '';
      const licence = Array.isArray(b) ? (b[4] || '') : '';
      books.push({ title: t, author: a, year: yr, url, licence, description: `Core reference for ${sub.name}.`, sciHub: SCIHUB });
    }
  }
  const websites = (def.websites || []).map(w => ({ name: w[0], url: w[1], description: w[2] }));
  websites.push({
    name: `${sub.name} — Wikipedia`,
    url: `https://en.wikipedia.org/wiki/Special:Search?search=${enc(sub.name)}`,
    description: 'Overview article with references for further reading.',
  });
  return {
    books,
    freeCourses: [
      { name: `${sub.name} — online course`, platform: 'Coursera', url: `https://www.coursera.org/search?query=${enc(sub.name)}`, level: 'Beginner', description: `Free-to-audit course covering ${sub.topics.slice(0, 2).join(' and ').toLowerCase()}.` },
      { name: `${sub.name} — open courseware`, platform: 'edX', url: `https://www.edx.org/search?q=${enc(sub.name)}`, level: 'Intermediate', description: `University-level videos and exercises on ${(sub.topics[0] || sub.name).toLowerCase()}.` },
    ],
    youtube: [
      { name: `${sub.name} — lectures`, url: `https://www.youtube.com/results?search_query=${enc(sub.name + ' lecture')}`, description: `Video lectures and tutorials covering ${(sub.topics[0] || sub.name).toLowerCase()}.` },
    ],
    websites,
  };
}

function buildGuide(sub) {
  return {
    overview: `${sub.description} Key topics: ${sub.topics.join(', ')}.`,
    priorities: sub.topics.slice(0, 4).map((topic, i) => ({
      topic,
      level: ['Critical', 'High', 'High', 'Medium'][i] || 'Medium',
      why: sub.keyConcepts[i] || 'Core knowledge for this subject and later courses.',
    })),
    keyConcepts: sub.keyConcepts,
    examFocus: sub.examTips,
    commonMistakes: sub.commonMistakes,
    studyApproach: sub.studyTips.join(' '),
  };
}

const SIGNALS = [
  'Short notes in your own words make recall easier.',
  'Space your study across the week instead of one long session.',
  'Try to explain each concept to a classmate.',
  'Use past exam questions only after you review the basics.',
];

export function buildFaculty(def) {
  const curriculum = {};
  const subjectResources = {};
  const educationalGuide = {};
  const usedIds = new Set();
  let subjectCount = 0;
  let seq = 0;
  const totalYears = def.plan.length;
  const credits = def.creditsPerSubject || (def.group === 'master' || def.group === 'phd' ? 5 : 6);

  def.plan.forEach((yearDef, yi) => {
    const yearNum = yi + 1;
    const stage = YEAR_STAGES[Math.min(yearNum, 6)] || YEAR_STAGES[6];
    const isLast = yearNum === totalYears;
    const half = Math.ceil(yearDef.subjects.length / 2);
    const subjects = yearDef.subjects.map((tuple, i) => {
      const sub = buildSubject(tuple, def, i < half ? 1 : 2, credits, def.color, seq++, usedIds);
      subjectResources[sub.id] = buildResources(sub, def, sub.seq);
      educationalGuide[sub.id] = buildGuide(sub);
      delete sub.seq;
      return sub;
    });
    subjectCount += subjects.length;
    const tips = yearDef.tips || [
      `Plan about ${credits + 2} hours of study per subject each week.`,
      `${SIGNALS[(yi + 0) % SIGNALS.length]}`,
      `${SIGNALS[(yi + 1) % SIGNALS.length]}`,
      `${SIGNALS[(yi + 2) % SIGNALS.length]}`,
    ];
    curriculum[yearNum] = {
      title: yearDef.title || stage.title,
      subtitle: yearDef.subtitle || `${def.name} — Year ${yearNum}${isLast && totalYears > 1 ? ': Final Stage' : ''}`,
      description: yearDef.description || stage.desc,
      credits: 60,
      survivalTips: tips,
      subjects,
    };
  });

  return {
    id: def.id,
    name: def.name,
    icon: def.icon,
    university: def.university,
    country: 'Bosnia & Herzegovina',
    description: def.description,
    years: totalYears,
    ects: def.ects || totalYears * 60,
    subjectCount,
    color: def.color,
    group: def.group,
    curriculum,
    subjectResources,
    educationalGuide,
    getEduGuide: (subjectId) => educationalGuide[subjectId] || null,
    getResources: (subjectId) => subjectResources[subjectId] || null,
    ready: true,
  };
}

export function buildFaculties(defs) {
  return defs.map(buildFaculty);
}
