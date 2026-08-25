// ═══════════════════════════════════════════════════════════════════════════════
// Philosophy — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const PHILOSOPHY_SUBJECT_RESOURCES = {
  "ancient-philosophy": {
    books: [{ title: "A History of Western Philosophy", author: "Russell", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Ancient Philosophy", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Philosophy Overdose", video: "Ancient Philosophy", url: "https://www.youtube.com/@PhilosophyOverdose", description: "Philosophy lectures" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/", description: "Philosophy encyclopedia" }]
  },
  "logic": {
    books: [{ title: "A Concise Introduction to Logic", author: "Hurley", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Logic", platform: "MIT", url: "https://ocw.mit.edu/courses/24-099-thinking-about-critical-reasoning-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Logic", url: "https://www.youtube.com/@wirelessphilosophy", description: "Logic tutorials" }],
    websites: [{ name: "Logic 101", url: "https://www.learnprompting.org/", description: "Logic tutorials" }]
  },
  "introduction-philosophy": {
    books: [{ title: "The Problems of Philosophy", author: "Russell", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Introduction to Philosophy", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Introduction to Philosophy", url: "https://www.youtube.com/@wirelessphilosophy", description: "Philosophy basics" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/", description: "Philosophy encyclopedia" }]
  },
  "critical-thinking": {
    books: [{ title: "Critical Thinking", author: "Moore, Parker", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Critical Thinking", platform: "Coursera", url: "https://www.coursera.org/learn/critical-thinking", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Critical Thinking", url: "https://www.youtube.com/@wirelessphilosophy", description: "Critical thinking" }],
    websites: [{ name: "Philosophy Now", url: "https://philosophynow.org/", description: "Philosophy magazine" }]
  },
  "history-bosnia": {
    books: [{ title: "The History of Bosnia and Herzegovina", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Bosnian History", platform: "University of Tuzla", url: "https://www.unsa.ba/", free: true }],
    youtube: [{ channel: "History Channel", video: "Bosnian History", url: "https://www.youtube.com/results?search_query=bosnia+history", description: "Bosnian history" }],
    websites: [{ name: "Bosnian Archives", url: "https://www.arhiv.gov.ba/", description: "Historical documents" }]
  },
  "academic-writing": {
    books: [{ title: "They Say / I Say", author: "Graff", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/academic-writing", free: true }],
    youtube: [{ channel: "Purdue OWL", video: "Academic Writing", url: "https://www.youtube.com/results?search_query=academic+writing+tutorial", description: "Writing tutorials" }],
    websites: [{ name: "Purdue OWL", url: "https://owl.purdue.edu/", description: "Writing guide" }]
  },
  "ethics": {
    books: [{ title: "The Elements of Moral Philosophy", author: "Rachels", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Justice with Michael Sandel", platform: "Harvard", url: "https://www.youtube.com/playlist?list=PL34C1F2690F14D7E4", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Ethics", url: "https://www.youtube.com/@wirelessphilosophy", description: "Ethics tutorials" }],
    websites: [{ name: "Stanford Encyclopedia Ethics", url: "https://plato.stanford.edu/entries/ethics-", description: "Ethics entries" }]
  },
  "epistemology": {
    books: [{ title: "Epistemology: A Contemporary Introduction", author: "Audi", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Epistemology", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Epistemology", url: "https://www.youtube.com/@wirelessphilosophy", description: "Epistemology" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/entries/epistemology/", description: "Epistemology entries" }]
  },
  "metaphysics": {
    books: [{ title: "Metaphysics: An Introduction", author: "Lowe", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Metaphysics", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Metaphysics", url: "https://www.youtube.com/@wirelessphilosophy", description: "Metaphysics" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/entries/metaphysics/", description: "Metaphysics entries" }]
  },
  "modern-philosophy": {
    books: [{ title: "Modern Philosophy", author: "Scruton", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Early Modern Texts", platform: "Early Modern Texts", url: "https://www.earlymoderntexts.com/", free: true }],
    youtube: [{ channel: "Philosophy Overdose", video: "Modern Philosophy", url: "https://www.youtube.com/@PhilosophyOverdose", description: "Modern philosophy" }],
    websites: [{ name: "Early Modern Texts", url: "https://www.earlymoderntexts.com/", description: "Free philosophy texts" }]
  },
  "continental-philosophy": {
    books: [{ title: "Continental Philosophy: A Very Short Introduction", author: "Critchley", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Continental Philosophy", platform: "MIT OCW", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Philosophy Overdose", video: "Continental Philosophy", url: "https://www.youtube.com/@PhilosophyOverdose", description: "Continental philosophy" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/", description: "Philosophy encyclopedia" }]
  },
  "political-philosophy": {
    books: [{ title: "Justice", author: "Sandel", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Justice with Michael Sandel", platform: "Harvard", url: "https://www.youtube.com/playlist?list=PL34C1F2690F14D7E4", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Political Philosophy", url: "https://www.youtube.com/@wirelessphilosophy", description: "Political philosophy" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/entries/justice/", description: "Justice entries" }]
  },
  "philosophy-science": {
    books: [{ title: "The Structure of Scientific Revolutions", author: "Kuhn", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Philosophy of Science", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Philosophy of Science", url: "https://www.youtube.com/@wirelessphilosophy", description: "Philosophy of science" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/entries/scientific-method/", description: "Science entries" }]
  },
  "aesthetics": {
    books: [{ title: "Aesthetics: A Very Short Introduction", author: "Scruton", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Aesthetics", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Aesthetics", url: "https://www.youtube.com/@wirelessphilosophy", description: "Aesthetics" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/entries/aesthetics/", description: "Aesthetics entries" }]
  },
  "philosophy-mind": {
    books: [{ title: "Philosophy of Mind: A Contemporary Introduction", author: "Heil", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Philosophy of Mind", platform: "MIT", url: "https://ocw.mit.edu/courses/24-00-introductions-to-philosophy-fall-2019/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Philosophy of Mind", url: "https://www.youtube.com/@wirelessphilosophy", description: "Philosophy of mind" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/entries/mind-body/", description: "Mind entries" }]
  },
  "elective-phil-1": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Philosophy", platform: "MIT", url: "https://ocw.mit.edu/courses/philosophy/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Philosophy", url: "https://www.youtube.com/@wirelessphilosophy", description: "Philosophy videos" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/", description: "Philosophy encyclopedia" }]
  },
  "elective-phil-2": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Philosophy", platform: "MIT", url: "https://ocw.mit.edu/courses/philosophy/", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Philosophy", url: "https://www.youtube.com/@wirelessphilosophy", description: "Philosophy videos" }],
    websites: [{ name: "Applied Ethics", url: "https://www.utilitarian.net/", description: "Applied ethics" }]
  },
  "contemporary-philosophy": {
    books: [{ title: "Contemporary Philosophy", author: "Law", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "MIT OCW Contemporary Philosophy", platform: "MIT", url: "https://ocw.mit.edu/courses/philosophy/", free: true }],
    youtube: [{ channel: "Philosophy Now", video: "Contemporary Philosophy", url: "https://philosophynow.org/", description: "Contemporary philosophy" }],
    websites: [{ name: "Philosophy Now", url: "https://philosophynow.org/", description: "Philosophy magazine" }]
  },
  "applied-ethics": {
    books: [{ title: "Practical Ethics", author: "Singer", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Applied Ethics", platform: "Coursera", url: "https://www.coursera.org/learn/ethics", free: true }],
    youtube: [{ channel: "Wireless Philosophy", video: "Applied Ethics", url: "https://www.youtube.com/@wirelessphilosophy", description: "Applied ethics" }],
    websites: [{ name: "Bioethics.net", url: "https://www.bioethics.net/", description: "Bioethics resources" }]
  },
  "thesis-seminar": {
    books: [{ title: "Writing Philosophy Papers", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/academic-writing", free: true }],
    youtube: [{ channel: "SAGE Research Methods", video: "Thesis Writing", url: "https://www.youtube.com/@SAGEResearchMethods", description: "Writing tutorials" }],
    websites: [{ name: "Stanford Encyclopedia", url: "https://plato.stanford.edu/", description: "Research resource" }]
  },
  "philosophy-culture": {
    books: [{ title: "Philosophy and Pop Culture", author: "JB", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Philosophy and Popular Culture", platform: "Coursera", url: "https://www.coursera.org/learn/philosophy", free: true }],
    youtube: [{ channel: "Philosophy Now", video: "Philosophy and Culture", url: "https://philosophynow.org/", description: "Philosophy and culture" }],
    websites: [{ name: "Philosophy Now", url: "https://philosophynow.org/", description: "Philosophy and culture" }]
  },
  "thesis-philosophy": {
    books: [{ title: "How to Write a Better Thesis", author: "Evans", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Academic Writing", platform: "Coursera", url: "https://www.coursera.org/learn/academic-writing", free: true }],
    youtube: [{ channel: "Overleaf", video: "LaTeX Tutorial", url: "https://www.youtube.com/@Overleaf", description: "LaTeX writing" }],
    websites: [{ name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic search" }]
  }
};
