// ═══════════════════════════════════════════════════════════════════════════════
// Education & Humanities — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const EDUCATION_SUBJECT_RESOURCES = {
  "intro-education": {
    books: [{ title: "Pedagogy of the Oppressed", author: "Freire", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [
      { name: "Introduction to Education", platform: "Coursera", url: "https://www.coursera.org/learn/education", free: true },
      { name: "Khan Academy for Educators", platform: "Khan Academy", url: "https://www.khanacademy.org/khan-for-educators", free: true, description: "Resources for educators using Khan Academy in classrooms." },
      { name: "Hillsdale Online Courses", platform: "Hillsdale College", url: "https://online.hillsdale.edu/", free: true, description: "Free courses on education, history, and the Constitution." },
      { name: "Stanford Free Courses", platform: "Stanford", url: "https://online.stanford.edu/free-courses", free: true, description: "Free Stanford courses on education, humanities, and more." }
    ],
    youtube: [{ channel: "Edutopia", video: "Education", url: "https://www.youtube.com/@edutopia", description: "Education resources" }],
    websites: [
      { name: "Edutopia", url: "https://www.edutopia.org/", description: "Educational resources" },
      { name: "Khan Academy", url: "https://www.khanacademy.org", description: "Free courses on every subject — essential for educators." },
      { name: "OpenCourseWare (MIT)", url: "https://ocw.mit.edu/courses/humanities-arts-and-social-sciences/", description: "Free MIT humanities and social sciences courses." }
    ]
  },
  "english-language-1": {
    books: [{ title: "Advanced Grammar in Use", author: "Hewings", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "BBC Learning English", platform: "BBC", url: "https://www.bbc.co.uk/learningenglish", free: true }],
    youtube: [{ channel: "BBC Learning English", video: "English", url: "https://www.youtube.com/@bbclearningenglish", description: "English learning" }],
    websites: [{ name: "BBC Learning English", url: "https://www.bbc.co.uk/learningenglish", description: "English courses" }]
  },
  "introduction-literature": {
    books: [{ title: "The Norton Anthology of English Literature", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Literature", platform: "MIT", url: "https://ocw.mit.edu/courses/humanities-arts-and-social-sciences/", free: true }],
    youtube: [{ channel: "Crash Course Literature", video: "Literature", url: "https://www.youtube.com/@CrashCourse", description: "Literature videos" }],
    websites: [{ name: "LitCharts", url: "https://www.litcharts.com/", description: "Literature guides" }]
  },
  "bosnian-language": {
    books: [{ title: "Bosnian Grammar", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Bosnian Language", platform: "University of Tuzla", url: "https://www.unsa.ba/", free: true }],
    youtube: [{ channel: "Bosnian Language", video: "Bosnian", url: "https://www.youtube.com/results?search_query=bosnian+language+learning", description: "Bosnian learning" }],
    websites: [{ name: "Bosnian Cultural Heritage", url: "https://www.kulturaskc.ba/", description: "Cultural resources" }]
  },
  "psychology-education": {
    books: [{ title: "Educational Psychology", author: "Woolfolk", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Educational Psychology", platform: "Coursera", url: "https://www.coursera.org/learn/educational-psychology", free: true }],
    youtube: [{ channel: "Crash Course Psychology", video: "Education Psychology", url: "https://www.youtube.com/@CrashCourse", description: "Psychology videos" }],
    websites: [{ name: "APA Education", url: "https://www.apa.org/education", description: "Education resources" }]
  },
  "teaching-methods": {
    books: [{ title: "The Art and Science of Teaching", author: "Marzano", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Teaching Strategies", platform: "Coursera", url: "https://www.coursera.org/learn/teaching-strategies", free: true }],
    youtube: [{ channel: "Edutopia", video: "Teaching Methods", url: "https://www.youtube.com/@edutopia", description: "Teaching strategies" }],
    websites: [{ name: "Teach Starter", url: "https://www.teachstarter.com/", description: "Teaching resources" }]
  },
  "subject-didactics": {
    books: [{ title: "The Practice of English Language Teaching", author: "Harmer", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "British Council Teaching", platform: "British Council", url: "https://www.teachingenglish.org.uk/", free: true }],
    youtube: [{ channel: "British Council", video: "Teaching English", url: "https://www.youtube.com/@britishcouncil", description: "English teaching" }],
    websites: [{ name: "British Council Teaching", url: "https://www.teachingenglish.org.uk/", description: "Teaching resources" }]
  },
  "english-language-2": {
    books: [{ title: "Academic Writing Skills", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/academic-writing", free: true }],
    youtube: [{ channel: "Purdue OWL", video: "Academic Writing", url: "https://www.youtube.com/results?search_query=academic+writing", description: "Writing tutorials" }],
    websites: [{ name: "Purdue OWL", url: "https://owl.purdue.edu/", description: "Writing guide" }]
  },
  "linguistics": {
    books: [{ title: "Linguistics: An Introduction", author: "Akmajian", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Linguistics", platform: "MIT", url: "https://ocw.mit.edu/courses/linguistics/", free: true }],
    youtube: [{ channel: "NativLang", video: "Linguistics", url: "https://www.youtube.com/@NativLang", description: "Linguistics videos" }],
    websites: [{ name: "MIT OCW Linguistics", url: "https://ocw.mit.edu/courses/linguistics/", description: "Linguistics courses" }]
  },
  "literature-2": {
    books: [{ title: "The Norton Anthology of World Literature", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Literature", platform: "MIT", url: "https://ocw.mit.edu/courses/humanities-arts-and-social-sciences/", free: true }],
    youtube: [{ channel: "Crash Course Literature", video: "Literary Theory", url: "https://www.youtube.com/@CrashCourse", description: "Literature videos" }],
    websites: [{ name: "LitCharts", url: "https://www.litcharts.com/", description: "Literary analysis" }]
  },
  "assessment-education": {
    books: [{ title: "Classroom Assessment", author: "Stiggins", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Assessment in Education", platform: "Coursera", url: "https://www.coursera.org/learn/assessment", free: true }],
    youtube: [{ channel: "Edutopia", video: "Assessment", url: "https://www.youtube.com/@edutopia", description: "Assessment strategies" }],
    websites: [{ name: "Edutopia", url: "https://www.edutopia.org/", description: "Education resources" }]
  },
  "practicum-1": {
    books: [{ title: "Reflective Practice in Teaching", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Teaching Practice", platform: "Teach For All", url: "https://www.teachforall.org/", free: true }],
    youtube: [{ channel: "Teach For All", video: "Teaching Practice", url: "https://www.youtube.com/@teachforall", description: "Teaching resources" }],
    websites: [{ name: "Teach For All", url: "https://www.teachforall.org/", description: "Teaching resources" }]
  },
  "advanced-pedagogy": {
    books: [{ title: "How to Differentiate Instruction", author: "Tomlinson", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Differentiated Instruction", platform: "Coursera", url: "https://www.coursera.org/learn/differentiated-instruction", free: true }],
    youtube: [{ channel: "Edutopia", video: "Differentiation", url: "https://www.youtube.com/@edutopia", description: "Teaching strategies" }],
    websites: [{ name: "CAST", url: "https://www.cast.org/", description: "UDL resources" }]
  },
  "research-methods-education": {
    books: [{ title: "Research Methods in Education", author: "Cohen", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Research Methods", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Research tutorials" }],
    websites: [{ name: "JSTOR Education", url: "https://www.jstor.org/", description: "Education journals" }]
  },
  "inclusive-education": {
    books: [{ title: "Inclusive Education", author: "Ainscow", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Inclusive Education", platform: "Coursera", url: "https://www.coursera.org/learn/inclusive-education", free: true }],
    youtube: [{ channel: "UNESCO", video: "Inclusive Education", url: "https://www.youtube.com/@UNESCO", description: "Global education" }],
    websites: [{ name: "UNESCO", url: "https://www.unesco.org/en/education", description: "Inclusive education" }]
  },
  "technology-education": {
    books: [{ title: "Educational Technology", author: "Januszewski", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Educational Technology", platform: "Coursera", url: "https://www.coursera.org/learn/educational-technology", free: true }],
    youtube: [{ channel: "EdTech Review", video: "EdTech", url: "https://www.youtube.com/@edtechreview", description: "EdTech resources" }],
    websites: [{ name: "EdTech Review", url: "https://edtechreview.in/", description: "EdTech news" }]
  },
  "elective-edu-1": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Education", platform: "Coursera", url: "https://www.coursera.org/browse/education", free: true }],
    youtube: [{ channel: "Edutopia", video: "Education", url: "https://www.youtube.com/@edutopia", description: "Education videos" }],
    websites: [{ name: "UNESCO Education", url: "https://www.unesco.org/en/education", description: "Global education" }]
  },
  "elective-edu-2": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Education", platform: "Coursera", url: "https://www.coursera.org/browse/education", free: true }],
    youtube: [{ channel: "Edutopia", video: "Education", url: "https://www.youtube.com/@edutopia", description: "Education videos" }],
    websites: [{ name: "Education Next", url: "https://www.educationnext.org/", description: "Education policy" }]
  },
  "practicum-2": {
    books: [{ title: "Reflective Practice in Teaching", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Teaching Practice", platform: "Teach For All", url: "https://www.teachforall.org/", free: true }],
    youtube: [{ channel: "Teach For All", video: "Teaching Practice", url: "https://www.youtube.com/@teachforall", description: "Teaching resources" }],
    websites: [{ name: "Teach For All", url: "https://www.teachforall.org/", description: "Teaching resources" }]
  },
  "applied-linguistics": {
    books: [{ title: "Second Language Acquisition", author: "Lightbown", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "SLA", platform: "Coursera", url: "https://www.coursera.org/learn/language-acquisition", free: true }],
    youtube: [{ channel: "TESOL", video: "Language Teaching", url: "https://www.youtube.com/@TESOL", description: "Language teaching" }],
    websites: [{ name: "TESOL", url: "https://www.tesol.org/", description: "Language teaching" }]
  },
  "language-acquisition": {
    books: [{ title: "Language Acquisition", author: "Pinker", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "SLA Research", platform: "Cambridge", url: "https://www.cambridge.org/core/journals/studies-in-second-language-acquisition", free: true }],
    youtube: [{ channel: "Crash Course Linguistics", video: "Language Acquisition", url: "https://www.youtube.com/@CrashCourse", description: "Linguistics videos" }],
    websites: [{ name: "SLA Research", url: "https://www.cambridge.org/core/journals/studies-in-second-language-acquisition", description: "SLA journal" }]
  },
  "literary-theory": {
    books: [{ title: "Literary Theory: An Introduction", author: "Eagleton", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Literary Theory", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/humanities-arts-and-social-sciences/", free: true }],
    youtube: [{ channel: "Crash Course Literature", video: "Literary Theory", url: "https://www.youtube.com/@CrashCourse", description: "Literary theory" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/", description: "Philosophy of literature" }]
  },
  "creative-writing": {
    books: [{ title: "On Writing", author: "King", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Creative Writing", platform: "Coursera", url: "https://www.coursera.org/learn/creative-writing", free: true }],
    youtube: [{ channel: "Poets & Writers", video: "Creative Writing", url: "https://www.youtube.com/@PoetsWriters", description: "Writing resources" }],
    websites: [{ name: "Poets & Writers", url: "https://www.pw.org/", description: "Creative writing resources" }]
  },
  "thesis-seminar-education": {
    books: [{ title: "Research Methods in Education", author: "Cohen", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Research Methods", platform: "Coursera", url: "https://www.coursera.org/learn/research-methods", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Thesis Writing", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Writing tutorials" }],
    websites: [{ name: "JSTOR Education", url: "https://www.jstor.org/", description: "Education journals" }]
  },
  "thesis-education": {
    books: [{ title: "How to Write a Better Thesis", author: "Evans", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/academic-writing", free: true }],
    youtube: [{ channel: "Overleaf", video: "LaTeX Tutorial", url: "https://www.youtube.com/@Overleaf", description: "LaTeX writing" }],
    websites: [{ name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic search" }]
  }
};
