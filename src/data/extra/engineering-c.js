export default [
  {
    id: 'game-development', name: 'Game Development & Design', icon: '🎮', university: 'SSST',
    color: '#8a6cc8', group: 'engineering', ects: 240,
    description: 'School of Science and Technology — 4-year programme (240 ECTS) in game programming, game design, computer graphics and interactive media.',
    prefix: 'game',
    books: [
      ['Game Programming Patterns', 'Robert Nystrom', 2014],
      ['The Art of Game Design', 'Jesse Schell', 2019],
      ['Real-Time Rendering', 'Akenine-Moller et al.', 2018],
      ['Rules of Play', 'Salen and Zimmerman', 2003]
    ],
    websites: [
      ['Game Developer', 'https://www.gamedeveloper.com/', 'Articles on game design and development'],
      ['GDC Vault', 'https://gdcvault.com/', 'Conference talks from game developers'],
      ['itch.io', 'https://itch.io/', 'Platform for indie games and game jams']
    ],
    plan: [
      { subjects: [
        ['Programming Fundamentals', 3, 'Variables;Control flow;Functions;Objects;Debugging', 'Games are programs with real time loops;Events drive interaction;Small prototypes test ideas early', 'Games run at least 30 frames per second;Game jams build small games fast'],
        ['Game Design Fundamentals', 3, 'Core mechanics;Player experience;Rules and goals;Prototyping;Playtesting', 'Mechanics create player choices;Playtesting reveals real problems;Prototypes answer questions cheaply', 'MDA separates mechanics dynamics and aesthetics;Fun emerges from systems not features'],
        ['Mathematics for Games', 3, 'Vectors;Matrices;Trigonometry;Interpolation;Probability', 'Vectors represent position and direction;Matrices transform graphics;Interpolation smooths animation', 'Dot product measures angles;Quaternions avoid rotation gimbal lock']
      ]},
      { subjects: [
        ['Object-Oriented Programming', 4, 'Classes;Inheritance;Composition;Design patterns;Game objects', 'Composition is often better than inheritance;Patterns solve recurring problems;Clean code speeds iteration', 'The component pattern builds flexible entities;Observe patterns for events'],
        ['Game Mechanics and Systems', 4, 'Economies;Progression;Balancing;Feedback loops;Difficulty curves', 'Systems interact to create depth;Feedback loops amplify or dampen play;Balance keeps choices meaningful', 'Positive feedback rewards leading players;Difficulty curves match player skill'],
        ['2D Game Development', 4, 'Game loop;Sprites;Animation;Physics;Input handling', 'The game loop updates and renders state;Input maps to player actions;Animation creates motion', 'Fixed time steps stabilize physics;Sprite sheets reduce draw calls', 'Project (60%) + Exam (40%)']
      ]},
      { subjects: [
        ['3D Graphics and Rendering', 4, 'Coordinate spaces;Rasterization;Shading;Textures;Lighting', 'Rendering transforms 3D scenes to pixels;Shaders control surface appearance;Lighting shapes perception', 'The graphics pipeline has fixed stages;Draw calls are costly'],
        ['Level and Narrative Design', 4, 'Level flow;Environmental storytelling;Pacing;World building;Player guidance', 'Levels teach mechanics through play;Pacing shapes engagement;Environment tells stories without text', 'Signposting guides players naturally;Checkpoints reduce frustration'],
        ['Multiplayer and Networking', 4, 'Network models;Latency;Synchronization;Matchmaking;Anti cheat basics', 'Networked games fight latency;State synchronization hides lag;Fair matchmaking improves play', 'Client prediction hides delay;Tick rate limits update frequency']
      ]},
      { subjects: [
        ['Game Production and Teamwork', 4, 'Agile production;Milestones;Role分工;Playtesting;Publishing', 'Teams combine art code and design;Milestones track progress;Publishing needs a plan', 'Vertical slice proves the concept;Postmortems improve the next project'],
        ['Emerging Media and AI in Games', 3, 'Game AI;Procedural generation;VR and AR;Accessibility;Monetization ethics', 'AI opponents create meaningful challenge;Procedural content adds variety;Accessibility widens audiences', 'Behavior trees organize AI decisions;A* finds paths on game maps'],
        ['Game Capstone Project', 5, 'Concept;Design document;Development;Playtesting;Release', 'Capstones prove you can ship a game;Scoping keeps projects finishable;Playtests refine play', 'Small finished games beat unfinished epics;Portfolios show playable work', 'Project (70%) + Demo (30%)']
      ]}
    ]
  },
  {
    id: 'chemical-engineering', name: 'Chemical & Process Engineering', icon: '⚗️', university: 'University of Tuzla',
    color: '#4caf7c', group: 'engineering', ects: 240,
    description: 'Faculty of Technology — 4-year programme (240 ECTS) in chemical engineering, process design, separation and industrial production.',
    prefix: 'chemeng',
    books: [
      ['Elementary Principles of Chemical Processes', 'Felder and Rousseau', 2020],
      ['Unit Operations of Chemical Engineering', 'McCabe, Smith and Harriott', 2017],
      ['Transport Processes and Separation Process Principles', 'Geankoplis', 2018],
      ['Chemical Reaction Engineering', 'Octave Levenspiel', 2016]
    ],
    websites: [
      ['American Institute of Chemical Engineers', 'https://www.aiche.org/', 'Chemical engineering resources and standards'],
      ['LearnChemE', 'https://learncheme.com/', 'Learning modules for chemical engineering']
    ],
    plan: [
      { subjects: [
        ['General and Organic Chemistry', 3, 'Chemical bonding;Stoichiometry;Acids and bases;Organic compounds;Reaction types', 'Matter obeys conservation laws;Stoichiometry predicts product amounts;Bonding explains reactivity', 'One mole contains Avogadro number of particles;Acids donate protons'],
        ['Calculus and Linear Algebra', 3, 'Derivatives;Integrals;Matrices;Differential equations;Applications', 'Calculus models process rates;Matrices solve mass balances;Differential equations describe reactors', 'Reaction rate is the derivative of concentration;Matrix methods solve linear systems'],
        ['Chemical Engineering Fundamentals', 3, 'Units and dimensions;Material balances;Energy balances;Process flow diagrams;Safety basics', 'Balances track matter and energy;Flow diagrams describe processes;Safety starts with basic rules', 'Mass balance input equals output plus accumulation;Energy balance applies to all processes']
      ]},
      { subjects: [
        ['Fluid Mechanics and Transport', 4, 'Fluid properties;Pipes and pumps;Flow measurement;Heat transfer basics;Mass transfer basics', 'Flow resistance increases pressure drop;Pumps supply energy to fluids;Transport follows gradients', 'Reynolds number indicates flow regime;Laminar flow is orderly'],
        ['Thermodynamics', 4, 'Laws of thermodynamics;Phase equilibria;Enthalpy;Entropy;Process equilibrium', 'Energy is conserved;Entropy limits process efficiency;Equilibrium defines achievable states', 'The second law sets efficiency limits;Heat flows from hot to cold', 'Written exam (60%) + Problem sets (40%)'],
        ['Analytical Chemistry', 3, 'Titration;Chromatography;Spectroscopy;Quality control;Sampling', 'Measurements define process quality;Chromatography separates mixtures;Sampling must be representative', 'pH measures hydrogen ion activity;Calibration reduces instrument error']
      ]},
      { subjects: [
        ['Chemical Reaction Engineering', 4, 'Reaction kinetics;Batch reactors;Continuous reactors;Catalysis;Reactor design', 'Kinetics determines reactor size;Catalysts speed reactions without consumption;Temperature affects rate strongly', 'Arrhenius law links rate and temperature;Plug flow and mixed flow behave differently'],
        ['Separation Processes', 4, 'Distillation;Extraction;Absorption;Membranes;Drying', 'Separations exploit physical differences;Distillation separates by volatility;Membrane processes save energy', 'The McCabe-Thiele method designs columns;Reflux improves purity'],
        ['Process Design and Simulation', 4, 'Simulation tools;Fluid flow diagrams;Equipment sizing;Costing;Optimization', 'Design integrates units into a process;Simulation tests designs before building;Cost drives design choices', 'PFD shows main flows;Aspen Plus is a common simulator', 'Written exam (40%) + Project (60%)']
      ]},
      { subjects: [
        ['Process Control', 4, 'Feedback loops;PID controllers;Stability;Dynamics;Instrumentation', 'Feedback corrects deviation from setpoint;PID is the standard controller;Dynamics determine response speed', 'P is proportional to error;Integral action removes offset', 'Written exam (60%) + Project (40%)'],
        ['Industrial Safety and Environment', 3, 'Hazard analysis;Risk assessment;Waste treatment;Emissions;Regulations', 'Safety starts with hazard identification;Waste must be treated before release;Regulations set limits', 'HAZOP studies process hazards;Risk equals likelihood times severity', 'Written exam (70%) + Project (30%)'],
        ['Chemical Engineering Thesis', 4, 'Topic selection;Literature review;Experimental or design work;Report writing;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
