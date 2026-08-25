// ═══════════════════════════════════════════════════════════════════════════════
// Graphic Design — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

const SCIHUB = 'https://sci-hub.su';

export const GRAPHIC_DESIGN_SUBJECT_RESOURCES = {
  "drawing-fundamentals": {
    books: [{ title: "Drawing on the Right Side of the Brain", author: "Edwards", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Proko Drawing", platform: "Proko", url: "https://www.proko.com/", free: true }],
    youtube: [{ channel: "Proko", video: "Drawing Fundamentals", url: "https://www.youtube.com/@proaboralhara", description: "Drawing tutorials" }],
    websites: [{ name: "Proko", url: "https://www.proko.com/", description: "Drawing courses" }]
  },
  "design-principles": {
    books: [{ title: "The Design of Everyday Things", author: "Norman", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Canva Design School", platform: "Canva", url: "https://www.canva.com/designschool/", free: true }],
    youtube: [{ channel: "The Futur", video: "Design Principles", url: "https://www.youtube.com/@thefutur", description: "Design education" }],
    websites: [{ name: "Canva Design School", url: "https://www.canva.com/designschool/", description: "Free design tutorials" }]
  },
  "color-theory": {
    books: [{ title: "Color and Light", author: "Gurney", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Color Theory", platform: "Coursera", url: "https://www.coursera.org/learn/color-theory", free: true }],
    youtube: [{ channel: "The Futur", video: "Color Theory", url: "https://www.youtube.com/@thefutur", description: "Color in design" }],
    websites: [{ name: "Adobe Color", url: "https://color.adobe.com/", description: "Color palette tool" }]
  },
  "typography-1": {
    books: [{ title: "Thinking with Type", author: "Lupton", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Typography", platform: "Coursera", url: "https://www.coursera.org/learn/typography", free: true }],
    youtube: [{ channel: "The Futur", video: "Typography", url: "https://www.youtube.com/@thefutur", description: "Typography education" }],
    websites: [{ name: "Google Fonts", url: "https://fonts.google.com/", description: "Free typefaces" }]
  },
  "design-history": {
    books: [{ title: "History of Graphic Design", author: "Meggs", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Design History", platform: "Coursera", url: "https://www.coursera.org/learn/design-history", free: true }],
    youtube: [{ channel: "Design Museum", video: "Design History", url: "https://www.youtube.com/@DesignMuseum", description: "Design museum" }],
    websites: [{ name: "Design Museum", url: "https://designmuseum.org/", description: "Design museum" }]
  },
  "digital-design-1": {
    books: [{ title: "Adobe Creative Suite Classroom in a Book", author: "Adobe", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Adobe Tutorials", platform: "Adobe", url: "https://helpx.adobe.com/creative-cloud/tutorials.html", free: true }],
    youtube: [{ channel: "Adobe", video: "Adobe Tutorials", url: "https://www.youtube.com/@Adobe", description: "Adobe software" }],
    websites: [{ name: "Adobe Education", url: "https://www.adobe.com/education.html", description: "Adobe education" }]
  },
  "typography-2": {
    books: [{ title: "Type Matters", author: "Baines, Haslam", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Advanced Typography", platform: "Coursera", url: "https://www.coursera.org/learn/advanced-typography", free: true }],
    youtube: [{ channel: "The Futur", video: "Advanced Typography", url: "https://www.youtube.com/@thefutur", description: "Typography education" }],
    websites: [{ name: "Type Network", url: "https://typenetwork.com/", description: "Typeface resources" }]
  },
  "photography": {
    books: [{ title: "Photography", author: "London, Stone", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Photography Basics", platform: "Coursera", url: "https://www.coursera.org/learn/camera-control", free: true }],
    youtube: [{ channel: "Peter McKinnon", video: "Photography", url: "https://www.youtube.com/@petermckinnon", description: "Photography tutorials" }],
    websites: [
      { name: "Pexels", url: "https://www.pexels.com/", description: "Free stock photos" },
      { name: "Unsplash", url: "https://unsplash.com", description: "Free high-resolution photos for projects." },
      { name: "Canva Design School", url: "https://www.canva.com/designschool/", description: "Free design tutorials from Canva." }
    ]
  },
  "branding": {
    books: [{ title: "Logo Design Love", author: "Airey", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Branding", platform: "Coursera", url: "https://www.coursera.org/learn/branding", free: true }],
    youtube: [{ channel: "The Futur", video: "Branding", url: "https://www.youtube.com/@thefutur", description: "Branding education" }],
    websites: [{ name: "Brand New", url: "https://www.underconsideration.com/brandnew/", description: "Brand identity reviews" }]
  },
  "web-design": {
    books: [{ title: "Don't Make Me Think", author: "Krug", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "freeCodeCamp", platform: "freeCodeCamp", url: "https://www.freecodecamp.org/", free: true }],
    youtube: [{ channel: "Traversy Media", video: "Web Design", url: "https://www.youtube.com/@TraversyMedia", description: "Web design tutorials" }],
    websites: [{ name: "freeCodeCamp", url: "https://www.freecodecamp.org/", description: "Free web development" }]
  },
  "digital-illustration": {
    books: [{ title: "Illustrator: Visual QuickStart Guide", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Adobe Illustrator", platform: "Adobe", url: "https://helpx.adobe.com/illustrator/tutorials.html", free: true }],
    youtube: [{ channel: "Dansky", video: "Illustrator", url: "https://www.youtube.com/@Dansky", description: "Illustrator tutorials" }],
    websites: [{ name: "Dribbble", url: "https://dribbble.com/", description: "Design portfolio" }]
  },
  "ui-ux-design": {
    books: [{ title: "The Design of Everyday Things", author: "Norman", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [
      { name: "Google UX Design", platform: "Coursera", url: "https://www.coursera.org/professional-certificates/google-ux-design", free: true },
      { name: "freeCodeCamp Responsive Web Design", platform: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", free: true, description: "Free HTML/CSS certification — great for web designers." }
    ],
    youtube: [{ channel: "DesignCourse", video: "UI/UX", url: "https://www.youtube.com/@DesignCourse", description: "UI/UX tutorials" }],
    websites: [{ name: "Figma", url: "https://www.figma.com/", description: "Design tool" }]
  },
  "motion-design": {
    books: [{ title: "The Animator's Survival Kit", author: "Williams", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [
      { name: "School of Motion", platform: "School of Motion", url: "https://www.schoolofmotion.com/", free: true },
      { name: "Motion Design School", platform: "Motion Design School", url: "https://motiondesign.school", free: false, description: "After Effects and motion design courses." }
    ],
    youtube: [{ channel: "School of Motion", video: "Motion Design", url: "https://www.youtube.com/@schoolofmotion", description: "Motion design" }],
    websites: [
      { name: "School of Motion", url: "https://www.schoolofmotion.com/", description: "Motion design education" },
      { name: "Skillshare", url: "https://www.skillshare.com/home", description: "Creative courses including design, illustration, and motion." },
      { name: "Adobe Creative Cloud Tutorials", url: "https://helpx.adobe.com/creative-cloud/tutorials.html", description: "Free Adobe software tutorials and learning paths." }
    ]
  },
  "editorial-design": {
    books: [{ title: "Editorial Design", author: "Woolman, Beaston", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Editorial Design", platform: "Coursera", url: "https://www.coursera.org/learn/editorial-design", free: true }],
    youtube: [{ channel: "Magazine Designing", video: "Editorial Design", url: "https://www.youtube.com/@magazinedesigning", description: "Editorial design" }],
    websites: [{ name: "Magazine Designing", url: "https://www.magazinedesigning.com/", description: "Editorial inspiration" }]
  },
  "packaging-design": {
    books: [{ title: "Package Design Workbook", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Packaging Design", platform: "Coursera", url: "https://www.coursera.org/learn/packaging-design", free: true }],
    youtube: [{ channel: "The Dieline", video: "Packaging Design", url: "https://www.youtube.com/@thedieline", description: "Packaging inspiration" }],
    websites: [{ name: "The Dieline", url: "https://thedieline.com/", description: "Packaging design" }]
  },
  "elective-design-1": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Design", platform: "Coursera", url: "https://www.coursera.org/browse/arts-and-humanities/visual-arts", free: true }],
    youtube: [{ channel: "The Futur", video: "Design", url: "https://www.youtube.com/@thefutur", description: "Design videos" }],
    websites: [{ name: "Behance", url: "https://www.behance.net/", description: "Design portfolio" }]
  },
  "elective-design-2": {
    books: [{ title: "Depends on elective", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Coursera Design", platform: "Coursera", url: "https://www.coursera.org/browse/arts-and-humanities/visual-arts", free: true }],
    youtube: [{ channel: "The Futur", video: "Design", url: "https://www.youtube.com/@thefutur", description: "Design videos" }],
    websites: [{ name: "Behance", url: "https://www.behance.net/", description: "Design portfolio" }]
  },
  "professional-practice-design": {
    books: [{ title: "Graphic Design Business", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Design Business", platform: "Coursera", url: "https://www.coursera.org/learn/design-business", free: true }],
    youtube: [{ channel: "The Futur", video: "Design Business", url: "https://www.youtube.com/@thefutur", description: "Design business" }],
    websites: [{ name: "AIGA", url: "https://www.aiga.org/", description: "Design association" }]
  },
  "portfolio-development": {
    books: [{ title: "Portfolio Design", author: "Fayers", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Portfolio Design", platform: "Coursera", url: "https://www.coursera.org/learn/portfolio-design", free: true }],
    youtube: [{ channel: "The Futur", video: "Portfolio", url: "https://www.youtube.com/@thefutur", description: "Portfolio development" }],
    websites: [{ name: "Behance", url: "https://www.behance.net/", description: "Portfolio platform" }]
  },
  "internship-design": {
    books: [{ title: "Professional Design Practice", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Design Internship", platform: "AIGA", url: "https://www.aiga.org/", free: true }],
    youtube: [{ channel: "The Futur", video: "Design Career", url: "https://www.youtube.com/@thefutur", description: "Design careers" }],
    websites: [{ name: "AIGA", url: "https://www.aiga.org/", description: "Design association" }]
  },
  "thesis-design": {
    books: [{ title: "How to Present Design Work", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Design Presentation", platform: "Coursera", url: "https://www.coursera.org/learn/design-presentation", free: true }],
    youtube: [{ channel: "The Futur", video: "Design Presentation", url: "https://www.youtube.com/@thefutur", description: "Presenting design" }],
    websites: [{ name: "Google Scholar", url: "https://scholar.google.com/", description: "Academic search" }]
  },
  "contemporary-design": {
    books: [{ title: "Design Journal", author: "Various", sciHubUrl: `${SCIHUB}/10.11125/022003` }],
    courses: [{ name: "Contemporary Design", platform: "Coursera", url: "https://www.coursera.org/learn/contemporary-design", free: true }],
    youtube: [{ channel: "It's Nice That", video: "Contemporary Design", url: "https://www.youtube.com/@itsnicethat", description: "Design inspiration" }],
    websites: [{ name: "It's Nice That", url: "https://www.itsnicethat.com/", description: "Design inspiration" }]
  }
};
