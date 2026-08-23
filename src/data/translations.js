// ═══════════════════════════════════════════════════════════════════════════════
// Translations — English only
// ═══════════════════════════════════════════════════════════════════════════════

export const LANG = {
  en: {
    searchPlaceholder: "Search all subjects…",
    library: "Library",
    year: "Year",
    subjects: "Subjects",
    studied: "studied",
    survivalTips: "Survival Tips:",
    semester: "Semester",
    topics: "topics",
    totalHours: "total",
    markStudied: "Mark as studied",
    studiedLabel: "Studied",
    hWeek: "h/week study",
    backTo: "Back to Year",
    whyItMatters: "Why this matters:",
    ects: "ECTS",
    hoursTotal: "hours total",
    yearLabel: "Year",
    weekStudy: "h/week study",
    topicsTitle: "Topics",
    diseasesTitle: "Key Diseases & Conditions",
    highYieldTitle: "High-Yield Facts",
    mnemonicsTitle: "Mnemonics & Memory Aids",
    outcomesTitle: "Learning Outcomes",
    clinicalTitle: "Clinical Relevance",
    whatToLearn: "What to Learn & How to Study",
    learningPriorities: "Learning Priorities",
    keyConcepts: "Key Concepts to Master",
    examFocus: "Exam Focus:",
    commonMistakes: "Common Mistakes",
    studyApproach: "Study Approach:",
    studyTipsTitle: "Study Tips",
    subjectLibrary: "Library — Resources for This Subject",
    textbooks: "Textbooks & Books",
    freeCourses: "Free Courses",
    youtubeChannels: "YouTube Channels",
    websitesTools: "Websites & Tools",
    apps: "Apps",
    weeklyHours: "Weekly Hours",
    lecture: "Lecture",
    practice: "Practice",
    lab: "Lab",
    examination: "Examination",
    searchPastExams: "Search past exam questions",
    keyTextbooks: "Key Textbooks",
    practicalSkills: "Practical Skills",
    onlineResources: "Online Resources",
    prerequisites: "Prerequisites",
    relatedSubjects: "Related Subjects",
    learningLibrary: "Learning Library",
    libraryDesc: "Free courses, textbooks, YouTube channels, websites, and tools for every subject. All resources are free or have free options.",
    platforms: "Platforms",
    courses: "Courses",
    books: "Books",
    youtube: "YouTube",
    websites: "Websites",
    whatToStudy: "What to Learn",
    studyMethodology: "Study Methodology",
    freeOnly: "Free Only",
    allSubjects: "All Subjects",
    clearFilters: "Clear filters",
    yearFilter: "Year:",
    typeFilter: "Type:",
    subjectFilter: "Subject:",
    dailySchedule: "Suggested Daily Schedule",
    weekday: "Weekday",
    weekend: "Weekend",
    examStrategies: "Exam Strategies",
    howTo: "How:",
    bestFor: "Best for:",
    bolognaProcess: "Bologna Process",
    sixYearProgram: "6-Year Program",
    ectsCredits: "ECTS Credits",
    yearTab: "Year",
    semesterLabel: "Semester",
    weekStudyDetail: "h/week study",
    studiedCheck: "✓ Studied",
    markStudiedCheck: "Mark as studied",
    noResults: "No results found",
    diseaseIndex: "Disease Index",
    glossaryResult: "Glossary",
    sciHubFree: "Sci-Hub (Free)",
    sciHubTitle: "Find free on Sci-Hub",
    weekDay: "Weekday",
    weekEnd: "Weekend",
    examStrategiesLabel: "Exam Strategies",
    findFree: "Find free on Sci-Hub",
    diff1: "Easy",
    diff2: "Moderate",
    diff3: "Challenging",
    diff4: "Hard",
    diff5: "Very Hard",
    loading: "Loading curriculum…",
  },

  /*
  bs: {
    // Bosnian translations — commented out for now
  },
  */
};

// ─── Translation Helper ─────────────────────────────────────────────────────

let currentLang = 'en';

export function t(key) {
  return LANG[currentLang]?.[key] || LANG.en[key] || key;
}

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = 'en';
}

export function toggleLang() {
  // No-op — English only for now
}
