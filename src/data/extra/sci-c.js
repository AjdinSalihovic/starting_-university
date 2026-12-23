export default [
  {
    id: 'music', name: 'Music', icon: '🎵', university: 'UNSA • University of Sarajevo',
    color: '#a87ad0', group: 'sciences-design', ects: 240,
    description: 'Music Academy — 4-year programme (240 ECTS) in music performance, music education, composition and musicology.',
    prefix: 'music',
    books: [
      ['The Complete Musician', 'Steven Laitz', 2016],
      ['Harmony and Voice Leading', 'Aldwell and Schachter', 2019],
      ['Music History', 'Burkholder, Grout and Palisca', 2019],
      ['Tonal Harmony', 'Kostka and Payne', 2018]
    ],
    websites: [
      ['IMSLP', 'https://imslp.org/', 'Free public domain sheet music'],
      ['Musopen', 'https://musopen.org/', 'Free recordings and scores'],
      ['Teoria', 'https://www.teoria.com/', 'Music theory exercises and tutorials']
    ],
    plan: [
      { title: 'Musical Foundations', description: 'Theory, ear training and music history basics.', subjects: [
        ['Music Theory I', 3, 'Staff notation;Intervals;Scales;Chords;Key signatures', 'Scales organize pitch;Intervals measure distance;Chords build harmony', 'Major scale has intervals whole whole half whole whole whole half;A triad has three notes'],
        ['Ear Training and Solfege', 3, 'Pitch recognition;Rhythm;Intervals;Melodic dictation;Harmonic dictation', 'Ear training connects sound and symbol;Repetition builds recognition;Singing develops inner hearing', 'Solfege uses do re mi syllables;Perfect fourth and fifth are easiest to hear', 'Practical exam (70%) + Written test (30%)'],
        ['Music History I', 3, 'Medieval music;Renaissance;Baroque;Genres;Composers', 'Music reflects its time;Genres evolve with society;Historical style guides performance', 'Bach worked in the Baroque era;Gregorian chant is monophonic']
      ]},
      { title: 'Core Musicianship', description: 'Harmony, performance practice and history.', subjects: [
        ['Harmony and Voice Leading', 4, 'Four part writing;Cadences;Modulation;Chord functions;Voice leading', 'Harmony supports melody;Cadences create closure;Smooth voice leading sounds natural', 'The dominant resolves to the tonic;Parallel fifths are avoided in classical style', 'Written exam (60%) + Exercises (40%)'],
        ['Performance Practice', 4, 'Technique;Repertoire;Articulation;Dynamics;Interpretation', 'Technique serves expression;Practice builds consistency;Interpretation gives meaning', 'Slow practice improves accuracy;Section practice fixes hard passages', 'Practical exam (70%) + Jury (30%)'],
        ['Music History II', 3, 'Classical era;Romanticism;Opera;Orchestra;National styles', 'Classical style values balance;Romanticism values emotion;Opera combines music and drama', 'Beethoven bridged Classical and Romantic;The symphony grew in the Romantic era']
      ]},
      { title: 'Advanced Musicianship', description: 'Counterpoint, analysis, ensemble work and pedagogy.', subjects: [
        ['Counterpoint and Composition', 4, 'Species counterpoint;Fugue;Motif development;Arrangement;Notation', 'Counterpoint combines independent melodies;Motifs organize compositions;Arrangement adapts music to ensembles', 'Fugue begins with a subject;Counterpoint requires contrary motion', 'Portfolio (60%) + Exam (40%)'],
        ['Music Analysis', 4, 'Form;Sonata form;Harmonic analysis;Style;Score reading', 'Form organizes musical time;Analysis reveals structure;Style guides interpretation', 'Sonata form has exposition development and recapitulation;Binary form has two sections', 'Written analysis (60%) + Exam (40%)'],
        ['Ensemble and Chamber Music', 3, 'Ensemble playing;Intonation;Listening;Rehearsal;Concert', 'Ensemble needs listening;Intonation depends on tuning;Rehearsal builds coordination', 'Chamber music has one player per part;Conductors coordinate orchestras', 'Practical exam (70%) + Concert (30%)']
      ]},
      { title: 'Specialization & Final Recital', description: 'Music education, final recital and thesis.', subjects: [
        ['Music Pedagogy', 3, 'Teaching methods;Child development;Repertoire selection;Assessment;Practice design', 'Good teaching adapts to the learner;Children learn through play;Assessment guides progress', 'Orff and Kodaly are popular music teaching methods;The teacher sets clear goals'],
        ['Final Recital', 4, 'Program planning;Preparation;Performance;Interpretation;Stage presence', 'A recital shows artistic maturity;Program planning balances styles;Preparation reduces anxiety', 'Recital programs list works and composers;Performance anxiety fades with exposure', 'Recital (70%) + Program notes (30%)'],
        ['Music Thesis', 4, 'Topic selection;Literature review;Analysis;Writing;Defense', 'A thesis answers one clear question;Analysis must use evidence;Honest interpretation matters', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'dramatic-arts', name: 'Dramatic Arts', icon: '🎭', university: 'UNSA • University of Sarajevo',
    color: '#c86a7a', group: 'sciences-design', ects: 240,
    description: 'Academy of Performing Arts — 4-year programme (240 ECTS) in acting, directing, dramaturgy and theatre production.',
    prefix: 'drama',
    books: [
      ['An Actor Prepares', 'Constantin Stanislavski', 2013],
      ['Theater: The Lively Art', 'Wilson and Goldfarb', 2019],
      ['A Director Prepares', 'Anne Bogart', 2001],
      ['Dramaturgy in American Theater', 'Jonas, Lupu and Neely', 2019]
    ],
    websites: [
      ['British Library Playbills', 'https://www.bl.uk/', 'Archive of theatre playbills and texts'],
      ['Drama Online', 'https://www.dramaonlinelibrary.com/', 'Plays and theatre studies resources'],
      ['World Theatre Day', 'https://www.worldtheatreday.org/', 'International theatre community']
    ],
    plan: [
      { title: 'Theatre Foundations', description: 'Acting basics, theatre history and voice.', subjects: [
        ['Acting Fundamentals', 3, 'Relaxation;Concentration;Imagination;Given circumstances;Ensemble', 'Actors respond truthfully on stage;Concentration focuses attention;Given circumstances shape choices', 'Stanislavski system uses objectives and actions;Warm up prepares body and voice', 'Practical exam (70%) + Written (30%)'],
        ['Theatre History I', 3, 'Ancient Greek theatre;Roman theatre;Medieval theatre;Renaissance;Commedia dell arte', 'Theatre reflects society;Styles evolved with audiences;Ancient drama shaped western theatre', 'Greek theatre introduced tragedy and comedy;The Globe hosted Shakespeare plays'],
        ['Voice and Speech', 3, 'Breathing;Resonance;Articulation;Projection;Text work', 'Breath supports voice;Articulation clarifies words;Projection reaches the audience', 'Diaphragmatic breathing powers the voice;Vowel sounds carry the tone', 'Practical exam (70%) + Written (30%)']
      ]},
      { title: 'Performance Skills', description: 'Scene study, movement and modern drama.', subjects: [
        ['Scene Study', 4, 'Text analysis;Objectives;Subtext;Blocking;Rehearsal', 'Text analysis guides choices;Subtext lies under the words;Blocking organizes stage movement', 'Objectives are what the character wants;Beats divide a scene into units', 'Practical exam (70%) + Written analysis (30%)'],
        ['Movement and Physical Theatre', 4, 'Body awareness;Rhythm;Mask work;Improvisation;Stage presence', 'Body expresses character;Rhythm builds performance;Improvisation frees the actor', 'Mask work explores character physically;Stage presence commands attention', 'Practical exam (70%) + Written (30%)'],
        ['Modern Drama', 3, 'Realism;Naturalism;Absurd theatre;Political theatre;Contemporary plays', 'Drama responds to its time;Realism shows everyday life;Absurd theatre breaks logic', 'Ibsen and Chekhov advanced realism;Beckett wrote absurdist plays']
      ]},
      { title: 'Directing and Dramaturgy', description: 'Directing, script analysis and design.', subjects: [
        ['Directing', 4, 'Script analysis;Concept;Staging;Working with actors;Production planning', 'Concept unifies a production;Directors guide actors;Planning fits budget and time', 'The prompt book collects cues and notes;Casting shapes the production', 'Practical project (60%) + Written report (40%)'],
        ['Dramaturgy and Script Analysis', 4, 'Structure;Character;Theme;Genre;Historical context', 'Structure shapes the story;Theme gives meaning;Context explains the play', 'Freytag pyramid describes dramatic structure;Protagonist and antagonist drive conflict', 'Written exam (60%) + Analysis (40%)'],
        ['Scenography and Costume', 3, 'Set design;Lighting;Costume;Props;Design process', 'Design supports the story;Lighting shapes mood;Costume shows character', 'A scale model tests the set design;Lighting cues follow the script']
      ]},
      { title: 'Production & Thesis', description: 'Public performance, theatre management and the final thesis.', subjects: [
        ['Theatre Management and Producing', 3, 'Budgeting;Marketing;Scheduling;Audience development;Funding', 'Theatre needs money and audience;Scheduling fits rehearsal time;Marketing fills seats', 'A production budget lists all costs;Grants fund many theatre projects'],
        ['Public Performance Project', 4, 'Rehearsal;Ensemble work;Performance;Evaluation;Documentation', 'Public performance tests all skills;Ensemble work builds trust;Documentation records the process', 'Dress rehearsals check costumes and lighting;Performance notes guide improvement', 'Performance evaluation (70%) + Portfolio (30%)'],
        ['Dramatic Arts Thesis', 4, 'Topic selection;Research;Practical work;Written analysis;Defense', 'A thesis links practice and theory;Evidence supports arguments;Honest analysis improves work', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'digital-communications', name: 'Digital Communications & Media Design', icon: '🖥️', university: 'IUS • IBU • SSST',
    color: '#5a8ad8', group: 'sciences-design', ects: 240,
    description: 'Faculty of Engineering and Natural Sciences — 4-year programme (240 ECTS) in digital media, UX design, content creation and communication technology.',
    prefix: 'digcom',
    books: [
      ['The Design of Everyday Things', 'Don Norman', 2013],
      ['Don’t Make Me Think', 'Steve Krug', 2020],
      ['Digital Marketing Strategy', 'Simon Kingsnorth', 2019],
      ['Envisioning Information', 'Edward Tufte', 2018]
    ],
    websites: [
      ['Nielsen Norman Group', 'https://www.nngroup.com/', 'UX research and usability articles'],
      ['Smashing Magazine', 'https://www.smashingmagazine.com/', 'Web design and development articles'],
      ['Google Design', 'https://design.google/', 'Design resources and case studies']
    ],
    plan: [
      { title: 'Digital Foundations', description: 'Design basics, web technologies and communication theory.', subjects: [
        ['Introduction to Digital Media', 3, 'Digital media;Convergence;Audiences;Platforms;Media economy', 'Digital media changes how people communicate;Convergence merges media forms;Platforms shape reach', 'Convergence culture connects old and new media;User generated content grows on platforms'],
        ['Web Technologies', 3, 'HTML;CSS;Responsive design;JavaScript basics;Web standards', 'Markup defines content;Styles define look;Structure separates from presentation', 'HTML describes structure;CSS media queries adapt layouts', 'Project (60%) + Exam (40%)'],
        ['Visual Design Fundamentals', 3, 'Layout;Typography;Color;Grid;Hierarchy', 'Design guides attention;Typography affects readability;Grids organize space', 'Contrast creates hierarchy;White space improves clarity', 'Portfolio (70%) + Exam (30%)']
      ]},
      { title: 'Design and Content', description: 'UX, content creation and digital storytelling.', subjects: [
        ['UX and Interface Design', 4, 'User research;Wireframes;Prototyping;Usability testing;Accessibility', 'Users needs drive design;Testing reveals problems;Accessibility opens products to everyone', 'Wireframes show structure without detail;Usability testing observes real users', 'Project (60%) + Exam (40%)'],
        ['Content Creation and Copywriting', 4, 'Writing for the web;Headlines;Storytelling;SEO;Editing', 'Clear writing serves users;Headlines decide reading;Stories create engagement', 'Scannable text uses short paragraphs;Keywords improve search visibility', 'Portfolio (60%) + Exam (40%)'],
        ['Graphic and Motion Design', 3, 'Vector graphics;Image editing;Motion basics;Branding;Formats', 'Visual consistency builds brands;Motion adds meaning;Formats affect quality', 'Vector graphics scale cleanly;Frame rate controls smoothness', 'Project (60%) + Exam (40%)']
      ]},
      { title: 'Advanced Digital Practice', description: 'Social media strategy, analytics and multimedia production.', subjects: [
        ['Social Media Strategy', 4, 'Platform audiences;Content planning;Community building;Influencers;Campaigns', 'Different platforms serve different audiences;Consistency builds community;Campaigns need goals and measurement', 'Organic reach vs paid reach differs;Influencer marketing uses trusted voices', 'Project (60%) + Exam (40%)'],
        ['Web Analytics and Data', 4, 'Analytics tools;Metrics;A/B testing;Dashboards;Privacy', 'Metrics measure behavior;Testing compares options;Privacy rules limit data collection', 'A/B tests compare two versions;Conversion rate measures goal completion', 'Project (50%) + Exam (50%)'],
        ['Multimedia Production', 3, 'Video production;Audio;Podcasting;Streaming;Post production', 'Production plans save time;Audio quality matters;Post production polishes work', 'Storyboards plan video shots;Bitrate affects streaming quality', 'Project (70%) + Exam (30%)']
      ]},
      { title: 'Specialization & Thesis', description: 'Digital project, portfolio and final thesis.', subjects: [
        ['Digital Communication Strategy', 3, 'Campaign planning;Channels;Measurement;Reputation;Ethics', 'Strategy aligns channels with goals;Measurement shows return;Ethics builds trust', 'SMART goals guide campaigns;Integrated campaigns use several channels'],
        ['Digital Media Project', 4, 'Brief;Research;Design;Build;Evaluation', 'Projects solve a real problem;Research informs design;Evaluation shows impact', 'A project brief states goals and constraints;Portfolios show process and result', 'Project (70%) + Presentation (30%)'],
        ['Digital Communications Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Data needs honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
