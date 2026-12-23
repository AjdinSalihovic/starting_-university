export default [
  {
    id: 'geology', name: 'Geology', icon: '🪨', university: 'University of Tuzla', group: 'sciences-design',
    color: '#8d6e63', ects: 240,
    description: 'Faculty of Mining, Geology and Civil Engineering — 4-year programme (240 ECTS) in geology, mineralogy, paleontology and applied Earth sciences.',
    prefix: 'geo',
    books: [
      ['The Earth Through Time', 'Harold Levin', 2020],
      ['Principles of Igneous and Metamorphic Petrology', 'John Winter', 2019],
      ['Introduction to Mineralogy', 'William Nesse', 2018],
      ['Structural Geology', 'Haakon Fossen', 2019]
    ],
    websites: [
      ['International Union of Geological Sciences', 'https://www.iugs.org/', 'Global standards in geological sciences'],
      ['OneGeology', 'https://onegeology.org/', 'Global geological map data and resources']
    ],
    plan: [
      { title: 'Earth Foundations', description: 'Minerals, rocks and the structure of the Earth.', subjects: [
        ['Physical Geology', 3, 'Earth structure;Plate tectonics;Volcanoes;Earthquakes;Weathering', 'Plates move on the mantle;Rocks cycle through time;Internal and external forces shape land', 'The Earth has a crust mantle and core;Earthquakes occur at plate boundaries'],
        ['Mineralogy', 3, 'Crystal systems;Mineral properties;Silicates;Identification;Optical properties', 'Crystals follow symmetry rules;Hardness and cleavage identify minerals;Silicates form most of the crust', 'The Mohs scale ranks hardness from 1 to 10;Quartz is silicon dioxide'],
        ['Historical Geology and Paleontology', 3, 'Geological time;Fossils;Stratigraphy;Evolution;Mass extinctions', 'Fossils date rocks;Strata form in order;Extinctions mark boundaries', 'The Earth is about 4.6 billion years old;Trilobites are index fossils for the Paleozoic']
      ]},
      { title: 'Rocks and Structures', description: 'Petrology, sedimentology and structural geology.', subjects: [
        ['Petrology', 4, 'Igneous rocks;Sedimentary rocks;Metamorphic rocks;Rock classification;Magma', 'Composition and texture classify rocks;Heat and pressure change rocks;Magma cools into igneous rocks', 'Granite is a coarse-grained igneous rock;Limestone forms from calcium carbonate', 'Written exam (60%) + Lab exam (40%)'],
        ['Sedimentology', 4, 'Sediment transport;Depositional environments;Sedimentary basins;Fossils in sediment;Facies', 'Sediment records past environments;Grain size reflects energy;Facies change across a basin', 'Sandstone records high-energy environments;Layers record changes over time', 'Written exam (60%) + Field report (40%)'],
        ['Structural Geology', 4, 'Folds;Faults;Joints;Stress and strain;Tectonic structures', 'Stress causes strain;Folds record compression;Faults record brittle failure', 'A normal fault drops the hanging wall;Anticlines arch upward', 'Written exam (50%) + Map exercise (50%)']
      ]},
      { title: 'Applied Geology', description: 'Hydrogeology, engineering geology and economic geology.', subjects: [
        ['Hydrogeology', 4, 'Groundwater;Aquifers;Permeability;Well testing;Water quality', 'Water flows from high to low head;Aquifers store useful water;Contamination spreads in flow direction', 'The water table marks saturated ground;Permeability controls flow speed', 'Written exam (60%) + Project (40%)'],
        ['Engineering Geology', 4, 'Rock mass quality;Landslides;Tunnels;Dams;Site investigation', 'Geology controls construction risk;Site studies prevent failures;Weak zones need treatment', 'Landslides often follow heavy rain;Core drilling samples the ground', 'Written exam (50%) + Case study (50%)'],
        ['Economic Geology and Mining Basics', 3, 'Ore deposits;Minerals as resources;Coal and hydrocarbons;Exploration;Mining methods', 'Ore forms in specific settings;Exploration targets anomalies;Mining needs geological plans', 'Ore minerals have high metal content;Geophysical surveys detect buried deposits']
      ]},
      { title: 'Fieldwork and Thesis', description: 'Field mapping, data analysis and research.', subjects: [
        ['Field Mapping', 4, 'Geological mapping;Compass and GPS;Measuring strike and dip;Sampling;Geological reports', 'Maps synthesize field data;Strike and dip define orientation;Sampling must be representative', 'A geological map shows rock units and structure;Field notes must be clear and dated', 'Field assessment (60%) + Map (40%)'],
        ['Geochemistry and Geophysics', 3, 'Element cycles;Isotopes;Seismic methods;Magnetic surveys;Data interpretation', 'Elements follow geochemical cycles;Seismic waves reveal subsurface structure;Anomalies guide interpretation', 'Isotopes date rocks;Seismic velocity changes with rock type', 'Written exam (60%) + Data project (40%)'],
        ['Research Methods and Thesis', 3, 'Research design;Sampling;Statistics;Thesis writing;Presentation', 'Research answers defined questions;Samples need statistical care;Clear writing shares results', 'Random sampling reduces bias;Figures must have scales and legends', 'Thesis (70%) + Presentation (30%)']
      ]}
    ]
  },
  {
    id: 'geodesy-geomatics', name: 'Geodesy & Geomatics', icon: '📐', university: 'University of Sarajevo • University of Banja Luka', group: 'engineering',
    color: '#4a90d9', ects: 240,
    description: 'Faculty of Civil Engineering — 4-year programme (240 ECTS) in geodesy, land surveying, geoinformatics and mapping.',
    prefix: 'geod',
    books: [
      ['Elementary Surveying', 'Charles Ghilani', 2020],
      ['GIS Fundamentals', 'Paul Bolstad', 2019],
      ['Adjustment Computations', 'Charles Ghilani', 2018],
      ['Photogrammetry and Remote Sensing', 'Karl Kraus', 2019]
    ],
    websites: [
      ['International Federation of Surveyors', 'https://www.fig.net/', 'Global standards for surveying and geomatics'],
      ['QGIS', 'https://qgis.org/', 'Free open-source geographic information system']
    ],
    plan: [
      { title: 'Science and Measurement Basics', description: 'Mathematics, physics and measurement principles.', subjects: [
        ['Mathematics for Geodesy', 3, 'Trigonometry;Vectors and matrices;Coordinate systems;Least squares;Error theory', 'Coordinates describe positions;Least squares finds best fit;Errors need estimation', 'Triangles solve distances and angles;Coordinates use projected reference systems'],
        ['Geodesy and Earth Geometry', 3, 'Earth shape;Geodetic datums;Coordinate systems;Gravity;Projections', 'The Earth is an ellipsoid;Datums anchor coordinates;Projections flatten the Earth', 'WGS84 is a global reference system;UTM divides the Earth into zones'],
        ['Measurement Instruments', 3, 'Levels;Total stations;GNSS receivers;Instrument checks;Field records', 'Instrument checks prevent error;Total stations measure angles and distances;GNSS uses satellites', 'A level measures height differences;Total station records horizontal and vertical angles']
      ]},
      { title: 'Surveying', description: 'Land surveying methods and computations.', subjects: [
        ['Plane Surveying', 4, 'Distance measurement;Angle measurement;Traversing;Levelling;Topographic survey', 'Survey control anchors mapping;Traverses close on known points;Levelling finds heights', 'Traverse misclosure must stay within limits;Height differences follow from levelling', 'Written exam (50%) + Practical exam (50%)'],
        ['Geodetic Computations and Adjustment', 4, 'Observation equations;Least squares adjustment;Error propagation;Coordinate transformations;Network quality', 'Adjustment balances redundant measurements;Errors propagate through formulas;Transformations convert datums', 'Least squares minimizes squared residuals;Redundancy allows checking', 'Written exam (60%) + Computations (40%)'],
        ['Boundary Surveying and Land Management', 4, 'Cadastre;Property boundaries;Land registry;Legal aspects;Boundary disputes', 'Cadastre records parcel rights;Boundaries need precise survey;Legal rules protect owners', 'A cadastral parcel has a unique number;Survey plans support registration', 'Written exam (60%) + Case study (40%)']
      ]},
      { title: 'Geoinformatics', description: 'GPS, GIS, remote sensing and photogrammetry.', subjects: [
        ['GNSS Surveying', 4, 'Satellite signals;Positioning methods;RTK;Static surveying;Accuracy', 'Satellites give global positions;RTK corrects in real time;Atmospheric errors affect signals', 'GNSS needs at least four satellites;RTK uses a base station correction', 'Written exam (50%) + Field practical (50%)'],
        ['Geographic Information Systems', 4, 'Vector and raster data;Coordinate systems;Spatial analysis;Cartography;Databases', 'GIS links data to place;Layers combine information;Good projections keep shape', 'Topology defines spatial relations;Attribute tables store data', 'Written exam (50%) + GIS project (50%)'],
        ['Photogrammetry and Remote Sensing', 3, 'Aerial photos;Stereo pairs;Orthophotos;Satellite imagery;Point clouds', 'Stereo pairs give depth;Orthophotos correct tilt;Remote sensing monitors change', 'LiDAR measures height with light pulses;Image overlap enables 3D models', 'Written exam (60%) + Lab report (40%)']
      ]},
      { title: 'Practice and Thesis', description: 'Engineering projects, field work and research.', subjects: [
        ['Geodetic Project Practice', 4, 'Control networks;Engineering setting out;Deformation monitoring;Data quality;Project reports', 'Setting out transfers design to site;Monitoring tracks movement;Reports must be verifiable', 'Deformation surveys use repeated measurements;Tolerances define acceptable error', 'Project assessment (60%) + Portfolio (40%)'],
        ['Satellite Positioning and Mapping', 3, 'Map projections;Topographic mapping;Digital elevation models;Cartographic design;Standards', 'Maps communicate spatial data;Elevation models describe terrain;Standards ensure consistency', 'Contour lines connect equal heights;A digital elevation model stores heights'],
        ['Research and Professional Practice', 3, 'Research methods;Statistics;Law and ethics;Thesis;Presentation', 'Research improves practice;Ethics protect data and clients;Clear reports support decisions', 'Statistical error analysis supports quality;Professional standards build trust', 'Thesis (70%) + Presentation (30%)']
      ]}
    ]
  },
  {
    id: 'philology', name: 'Philology — Languages & Literatures', icon: '📚', university: 'University of Sarajevo • University of Tuzla • University of Banja Luka', group: 'law-social',
    color: '#e8a840', ects: 240,
    description: 'Faculty of Philology — 4-year programme (240 ECTS) in languages, linguistics, literary studies, translation and teaching.',
    prefix: 'phil',
    books: [
      ['Language Files: Materials for an Introduction to Language and Linguistics', 'Anouschka Bergmann', 2019],
      ['The Study of Language', 'George Yule', 2020],
      ['Literary Theory: An Introduction', 'Terry Eagleton', 2019],
      ['In Other Words: A Coursebook on Translation', 'Mona Baker', 2018]
    ],
    websites: [
      ['Linguistics Society of America', 'https://www.lsadc.org/', 'Resources on language and linguistics'],
      ['Project Gutenberg', 'https://www.gutenberg.org/', 'Free texts in many languages']
    ],
    plan: [
      { title: 'Introduction to Language', description: 'Core linguistic disciplines and study skills.', subjects: [
        ['Introduction to Linguistics', 3, 'Language and communication;Phonetics;Morphology;Syntax;Semantics', 'Language is a system of signs;Units combine into larger structures;Meaning depends on context', 'There are about 6,000 languages in the world;Phonemes distinguish meaning'],
        ['Phonetics and Phonology', 3, 'Speech sounds;Transcription;Phonemes;Syllables;Stress and intonation', 'Sounds vary by position;Phonemes carry meaning;Rhythm shapes speech', 'The IPA transcribes speech sounds;Stress changes word meaning'],
        ['Foreign Language Skills', 3, 'Reading;Writing;Listening;Speaking;Grammar review', 'Regular practice builds fluency;Errors are part of learning;Input supports output', 'Daily reading improves vocabulary;Active recall strengthens grammar']
      ]},
      { title: 'Language System and Text', description: 'Grammar, literature and cultural history.', subjects: [
        ['Morphology and Syntax', 4, 'Word structure;Word classes;Phrases;Clauses;Sentence types', 'Words combine by rules;Clauses have subjects and predicates;Structure affects meaning', 'Morphemes are the smallest meaning units;A sentence must have a finite verb', 'Written exam (60%) + Exercises (40%)'],
        ['Literary Studies I', 4, 'Genres;Narrative;Lyric poetry;Drama;Literary analysis', 'Genres shape expectations;Narrative has structure and viewpoint;Poetry uses condensed language', 'A sonnet has fourteen lines;The narrator shapes the story', 'Written exam (50%) + Essay (50%)'],
        ['History and Society of the Language Region', 3, 'History;Literature;Culture;Institutions;Translation traditions', 'Language develops in history;Culture shapes literature;Institutions influence standards', 'Language standardisation follows historical change;Translation transfers culture']
      ]},
      { title: 'Advanced Studies', description: 'Translation, teaching and literary theory.', subjects: [
        ['Translation Theory and Practice', 4, 'Equivalence;Strategies;Terminology;Register;Editing', 'Translation transfers meaning not words;Register depends on context;Terminology needs consistency', 'Faithful translation balances form and meaning;Proofreading improves quality', 'Written exam (50%) + Translation project (50%)'],
        ['Methods of Language Teaching', 4, 'Lesson planning;Methods;Assessment;Materials;Learner autonomy', 'Clear goals guide lessons;Feedback supports learning;Methods adapt to learners', 'Communicative teaching focuses on use;Formative assessment supports progress', 'Written exam (50%) + Lesson plan (50%)'],
        ['Literary Theory', 3, 'Formalism;Structuralism;Post-structuralism;Reception;Comparative approach', 'Theory shapes reading;Meaning depends on context;Texts interact with tradition', 'Deconstruction questions fixed meaning;Intertextuality links texts']
      ]},
      { title: 'Specialization and Thesis', description: 'Research, academic writing and practice.', subjects: [
        ['Academic Writing and Research', 4, 'Research questions;Sources;Citation;Argument;Structure', 'A thesis answers one question;Sources must be cited;Argument needs evidence', 'A literature review summarizes prior research;Plagiarism breaks academic rules', 'Written exam (50%) + Paper (50%)'],
        ['Discourse Analysis and Pragmatics', 3, 'Cohesion;Speech acts;Politeness;Discourse types;Media language', 'Meaning arises in use;Discourse structures communication;Context shapes interpretation', 'Speech acts perform actions;Cohesion links sentences in text', 'Written exam (60%) + Analysis (40%)'],
        ['Thesis Project', 3, 'Topic selection;Supervision;Drafting;Revision;Defence', 'Supervision guides research;Drafts improve through revision;Defence tests understanding', 'A thesis has clear structure;Citations follow style rules', 'Thesis (70%) + Defence (30%)']
      ]}
    ]
  },
  {
    id: 'islamic-studies', name: 'Islamic Studies & Theology', icon: '🕌', university: 'University of Sarajevo', group: 'law-social',
    color: '#2e9e8f', ects: 240,
    description: 'Faculty of Islamic Studies — 4-year programme (240 ECTS) in Islamic theology, Quran studies, history and religious education.',
    prefix: 'isl',
    books: [
      ['Introduction to Islamic Theology', 'W. Montgomery Watt', 2020],
      ['The Quran: A Historical Context', 'Jane McAuliffe', 2019],
      ['A History of Islamic Societies', 'Ira Lapidus', 2018],
      ['Islamic Philosophy and Theology', 'W. Montgomery Watt', 2017]
    ],
    websites: [
      ['Encyclopaedia of Islam', 'https://referenceworks.brill.com/', 'Reference works on Islamic history and thought'],
      ['Internet Sacred Text Archive', 'https://www.sacred-texts.com/', 'Texts from religious traditions']
    ],
    plan: [
      { title: 'Foundations of Islamic Thought', description: 'Scripture, language and religious basics.', subjects: [
        ['Introduction to Islamic Studies', 3, 'Disciplines;Sources;History of the field;Methodology;Ethics', 'Sources form the base of study;Methodology guides research;Ethics guides conduct', 'The field has textual and historical branches;Religious study needs context'],
        ['Arabic Language I', 3, 'Script;Grammar;Vocabulary;Reading;Translation', 'Grammar unlocks meaning;Vocabulary grows with reading;Script is read right to left', 'Arabic has three case endings;Root letters form word families'],
        ['Quranic Sciences', 3, 'Revelation;Compilation;Quranic themes;Exegesis;Recitation', 'Texts are understood with context;Compilation history informs study;Exegesis uses language and tradition', 'The Quran has 114 chapters;Exegesis explains verse meaning']
      ]},
      { title: 'History and Theology', description: 'Islamic history, hadith and systematic theology.', subjects: [
        ['Hadith Studies', 4, 'Hadith structure;Chains of transmission;Authenticity;Collections;Use in law', 'Chains verify reports;Criteria define authenticity;Texts support practice', 'A hadith has a chain and a text;Collections differ in method', 'Written exam (60%) + Source analysis (40%)'],
        ['Islamic History', 4, 'Early history;Classical period;Empires;Cultures;Modern period', 'History shapes institutions;Movements spread across regions;Ideas change over time', 'Scholars preserved and translated Greek science;Trade linked Islamic regions', 'Written exam (60%) + Essay (40%)'],
        ['Systematic Theology', 4, 'Theology of God;Prophethood;Revelation;Afterlife;Schools of thought', 'Theology explains belief;Schools differ in method;Reason and revelation interact', 'The unity of God is the central belief;Schools use reason and scripture', 'Written exam (60%) + Essay (40%)']
      ]},
      { title: 'Law, Ethics and Education', description: 'Islamic law, ethics and religious education.', subjects: [
        ['Islamic Law and Ethics', 4, 'Sources of law;Schools of law;Ethics;Bioethics;Contemporary issues', 'Law derives rules from sources;Ethics guides conduct;New issues need reasoning', 'Fiqh is the science of rules;Maslaha guards public welfare', 'Written exam (60%) + Case study (40%)'],
        ['Islamic Philosophy and Spirituality', 3, 'Early philosophy;Greek influence;Mysticism;Spiritual practice;Texts', 'Philosophy links reason and faith;Mysticism seeks inner growth;Texts shape tradition', 'Sufism focuses on inner experience;Translation preserved ancient philosophy', 'Written exam (60%) + Presentation (40%)'],
        ['Religious Education and Didactics', 3, 'Teaching methods;Curriculum;Classroom work;Assessment;Values education', 'Clear goals guide teaching;Methods match learners;Values shape practice', 'Discussion develops understanding;Assessment shows learning progress', 'Written exam (50%) + Lesson plan (50%)']
      ]},
      { title: 'Practice and Thesis', description: 'Community practice, Arabic text work and research.', subjects: [
        ['Quranic Exegesis and Arabic Texts', 4, 'Classical exegesis;Text reading;Arabic analysis;Commentary;Essay writing', 'Language analysis supports interpretation;Commentators use their context;Texts need careful reading', 'Commentaries explain verse by verse;Arabic grammar guides meaning', 'Written exam (50%) + Text analysis (50%)'],
        ['Community and Pastoral Practice', 3, 'Community roles;Counseling;Ritual practice;Interfaith work;Ethics', 'Practical tasks need care;Counseling respects people;Interfaith work builds trust', 'Pastoral care supports families;Confidentiality builds trust', 'Practical assessment (60%) + Portfolio (40%)'],
        ['Research Methods and Thesis', 3, 'Research design;Citation;Sources;Thesis writing;Defence', 'Research answers focused questions;Sources must be verified;Argument needs evidence', 'Theses use primary sources;Ethics guide research', 'Thesis (70%) + Defence (30%)']
      ]}
    ]
  },
  {
    id: 'catholic-theology', name: 'Catholic Theology', icon: '⛪', university: 'University of Sarajevo', group: 'law-social',
    color: '#7a8cbf', ects: 240,
    description: 'Catholic Theological Faculty — 4-year programme (240 ECTS) in theology, biblical studies, church history and religious education.',
    prefix: 'cath',
    books: [
      ['The Catechism of the Catholic Church', 'Catholic Church', 2019],
      ['Introduction to the Study of Theology', 'Thomas White', 2018],
      ['The New Jerome Biblical Commentary', 'Raymond Brown', 2017],
      ['Church History: A Complete History of the Catholic Church', 'Peter Guilday', 2018]
    ],
    websites: [
      ['The Holy See', 'https://www.vatican.va/', 'Official Catholic Church documents'],
      ['BibleGateway', 'https://www.biblegateway.com/', 'Bible text and commentaries']
    ],
    plan: [
      { title: 'Foundations', description: 'Philosophy, scripture and theological method.', subjects: [
        ['Introduction to Theology', 3, 'Theology as study;Sources;Method;Vocation;Ethics', 'Theology seeks understanding;Sources shape reflection;Method guides interpretation', 'Theology uses reason and faith together;Scripture and tradition inform study'],
        ['Philosophy for Theology', 3, 'Logic;Metaphysics;Ethics;Epistemology;Philosophy of religion', 'Philosophy sharpens concepts;Arguments need premises;Ethics guides action', 'Deductive reasoning follows from premises;First principles ground philosophy'],
        ['Sacred Scripture I', 3, 'Old Testament;Historical books;Prophetic books;Wisdom literature;Exegesis', 'Texts have literary forms;History shapes writing;Context guides reading', 'The Pentateuch has five books;Prophets speak in historical settings']
      ]},
      { title: 'Core Theology', description: 'Scripture, doctrine and morality.', subjects: [
        ['Sacred Scripture II', 4, 'Gospels;Acts;Pauline letters;Literary analysis;Interpretation', 'Gospels share and differ in detail;Letters address communities;Exegesis needs context', 'The four Gospels differ in audience;Pauline letters shape doctrine', 'Written exam (60%) + Text analysis (40%)'],
        ['Dogmatic Theology', 4, 'Trinity;Christology;Creation;Grace;Church', 'Doctrine develops over time;Creeds summarize belief;Theology links doctrines', 'The Nicene Creed states core belief;Christology studies the person of Christ', 'Written exam (60%) + Essay (40%)'],
        ['Moral Theology', 4, 'Conscience;Virtues;Natural law;Bioethics;Social teaching', 'Conscience applies values;Virtues shape character;Social teaching addresses justice', 'Natural law grounds moral arguments;Bioethics addresses life issues', 'Written exam (60%) + Case study (40%)']
      ]},
      { title: 'Church History and Practice', description: 'History, liturgy and religious education.', subjects: [
        ['Church History', 4, 'Early church;Councils;Medieval period;Reformation;Modern era', 'Councils answer disputes;History shapes reform;Movements respond to context', 'The Council of Nicaea was in 325;Reformation reshaped the Western church', 'Written exam (60%) + Essay (40%)'],
        ['Liturgy and Sacraments', 3, 'Liturgy;Sacraments;Church year;Symbols;Ritual', 'Ritual expresses belief;Symbols carry meaning;Sacraments structure community life', 'The liturgy follows the church year;Sacraments mark stages of life', 'Written exam (50%) + Practical assessment (50%)'],
        ['Religious Education and Communication', 3, 'Teaching methods;Curriculum;Communication;Assessment;Pastoral planning', 'Teaching needs clear goals;Communication needs context;Planning helps parishes', 'Active methods engage learners;Assessment shows progress', 'Written exam (50%) + Lesson plan (50%)']
      ]},
      { title: 'Practical Training and Thesis', description: 'Pastoral placement, research and thesis.', subjects: [
        ['Pastoral Practice', 4, 'Parish work;Counseling;Pastoral care;Community projects;Reflection', 'Pastoral work needs listening;Ethics protects people;Reflection develops practice', 'Pastoral visits support families;Confidentiality builds trust', 'Practice assessment (60%) + Portfolio (40%)'],
        ['Ecumenism and Dialogue', 3, 'Ecumenical movement;Interfaith dialogue;Catholic social teaching;Current issues;Communication', 'Dialogue builds understanding;Ecumenism seeks unity;Social teaching guides action', 'Interfaith dialogue respects difference;Ecumenical texts seek common ground', 'Written exam (60%) + Presentation (40%)'],
        ['Research Methods and Thesis', 3, 'Research design;Sources;Citation;Writing;Defence', 'Research uses sources carefully;Citation protects integrity;Argument needs evidence', 'Theses answer focused questions;Ethics guide research', 'Thesis (70%) + Defence (30%)']
      ]}
    ]
  },
  {
    id: 'metallurgy-materials', name: 'Metallurgy & Materials Engineering', icon: '⚙️', university: 'University of Zenica', group: 'engineering',
    color: '#78909c', ects: 240,
    description: 'Faculty of Metallurgy and Materials — 4-year programme (240 ECTS) in materials science, metallurgy, foundry processes and engineering.',
    prefix: 'metal',
    books: [
      ['Introduction to Materials Science for Engineers', 'James Shackelford', 2020],
      ['Metallurgy Fundamentals', 'Daniel Brandt', 2019],
      ['Callisters Materials Science and Engineering', 'William Callister', 2018],
      ['Manufacturing Engineering and Technology', 'Serope Kalpakjian', 2019]
    ],
    websites: [
      ['ASM International Materials', 'https://www.asminternational.org/', 'Materials science and engineering resources'],
      ['The Minerals Metals and Materials Society', 'https://www.tms.org/', 'Global materials and metallurgy community']
    ],
    plan: [
      { title: 'Science Basics', description: 'Chemistry, physics and introduction to materials.', subjects: [
        ['General Chemistry', 3, 'Atoms and bonds;Solutions;Reactions;Acids and bases;Laboratory safety', 'Bonds determine properties;Reactions change substances;Safety rules prevent accidents', 'Metals form metallic bonds;Avogadro number counts particles'],
        ['Introduction to Materials Science', 3, 'Atomic structure;Defects;Crystal structures;Mechanical properties;Materials classes', 'Structure determines properties;Defects affect strength;Processing changes structure', 'Metals plastics and ceramics are main material classes;Grain boundaries affect strength'],
        ['Technical Physics', 3, 'Mechanics;Thermodynamics;Heat transfer;Electricity;Measurement', 'Energy is conserved;Heat flows from hot to cold;Measurements carry uncertainty', 'Stress is force per area;Thermal expansion changes length']
      ]},
      { title: 'Metallurgical Processes', description: 'Extraction, phase diagrams and heat treatment.', subjects: [
        ['Phase Diagrams and Thermodynamics', 4, 'Phase equilibria;Binary diagrams;Gibbs energy;Diffusion;Solidification', 'Phases depend on temperature and composition;Energy favors stable states;Diffusion moves atoms', 'The eutectic point sets melting at low temperature;Iron-carbon diagram guides steel design', 'Written exam (60%) + Problem sets (40%)'],
        ['Extractive Metallurgy', 4, 'Ores;Pyrometallurgy;Hydrometallurgy;Electrometallurgy;Refining', 'Ores need concentration;Reduction frees metals;Refining raises purity', 'Iron is reduced in blast furnaces;Electrolysis refines copper', 'Written exam (60%) + Lab report (40%)'],
        ['Heat Treatment and Metallography', 4, 'Annealing;Quenching;Tempering;Microstructure;Hardness testing', 'Heating and cooling change structure;Quenching hardens steel;Microscopy reveals structure', 'Annealing softens metal;Hardness measures resistance to dents', 'Written exam (50%) + Lab practical (50%)']
      ]},
      { title: 'Engineering Materials', description: 'Alloys, polymers, ceramics and testing.', subjects: [
        ['Alloys and Ferrous Materials', 4, 'Steels;Cast irons;Non-ferrous alloys;Alloying elements;Selection', 'Alloying improves properties;Carbon content controls steel;Applications guide selection', 'Stainless steel contains chromium;Aluminium alloys are light and strong', 'Written exam (60%) + Case study (40%)'],
        ['Polymers, Ceramics and Composites', 3, 'Polymers;Ceramics;Composites;Properties;Applications', 'Polymer chains affect strength;Ceramics resist heat;Composites combine properties', 'Composites combine matrix and fibre;Ceramics are brittle and hard', 'Written exam (60%) + Project (40%)'],
        ['Mechanical Testing and Failure Analysis', 4, 'Tensile testing;Impact testing;Fatigue;Fracture;Corrosion', 'Testing measures properties;Fatigue causes cracks;Corrosion damages surfaces', 'Hardness tests leave small dents;Fatigue failures look brittle', 'Written exam (50%) + Lab test (50%)']
      ]},
      { title: 'Practice and Thesis', description: 'Manufacturing, quality and research.', subjects: [
        ['Foundry and Manufacturing Practice', 4, 'Casting;Forming;Welding;Machining;Quality control', 'Casting fills molds with liquid metal;Welding joins by melting;Quality checks catch defects', 'Sand casting uses a mold;Porosity weakens castings', 'Practical assessment (60%) + Report (40%)'],
        ['Materials Selection and Corrosion Protection', 3, 'Design requirements;Selection methods;Corrosion types;Protection;Life cycle', 'Selection balances properties and cost;Corrosion needs prevention;Life cycle guides design', 'Cathodic protection slows rust;Galvanizing coats steel with zinc', 'Written exam (60%) + Project (40%)'],
        ['Research Methods and Thesis', 3, 'Research design;Statistics;Literature;Thesis writing;Presentation', 'Research answers technical questions;Data must be reliable;Reports need clear figures', 'Controls isolate variables;Statistics test differences', 'Thesis (70%) + Presentation (30%)']
      ]}
    ]
  }
];
