export default [
  {
    id: 'traffic-engineering', name: 'Traffic & Communications Engineering', icon: '🚦', university: 'University of Sarajevo',
    color: '#e8a840', group: 'engineering', ects: 240,
    description: 'Faculty of Traffic and Communications — 4-year programme (240 ECTS) in traffic planning, transport systems, logistics and communications.',
    prefix: 'traffic',
    books: [
      ['Traffic Engineering', 'Roess, Prassas and McShane', 2019],
      ['Transportation Engineering: An Introduction', 'Khisty and Lall', 2017],
      ['Fundamentals of Intelligent Transportation Systems', 'Various authors', 2020],
      ['Logistics and Supply Chain Management', 'Christopher', 2016]
    ],
    websites: [
      ['World Road Association', 'https://www.piarc.org/', 'International road and traffic resources'],
      ['World Bank Transport', 'https://www.worldbank.org/en/topic/transport', 'Transport policy and data']
    ],
    plan: [
      { subjects: [
        ['Engineering Mathematics', 3, 'Linear algebra;Calculus;Differential equations;Statistics;Numerical methods', 'Models describe transport phenomena;Statistics quantifies uncertainty;Linear algebra solves systems', 'Differential equations model flow;Matrices solve network equations'],
        ['Fundamentals of Traffic Engineering', 3, 'Traffic components;Road users and vehicles;Traffic flow;Capacity;Safety basics', 'Traffic is a system of human and vehicle flows;Capacity limits throughput;Safety is designed into roads', 'Traffic flow equals density times speed;Reaction time affects stopping distance'],
        ['Engineering Graphics and CAD', 3, 'Technical drawing;CAD tools;Road cross sections;Signals and signs;Plan reading', 'Drawings communicate designs;Standards keep designs consistent;CAD speeds revisions', 'Horizontal curves need superelevation;Signs follow standard placement rules']
      ]},
      { subjects: [
        ['Traffic Flow Theory', 4, 'Flow density speed;Shock waves;Queuing;Simulation;Level of service', 'Fundamental diagram links flow and density;Queues grow faster near capacity;Simulation tests designs cheaply', 'Free flow breaks down near capacity;Shock waves move upstream'],
        ['Road Design', 4, 'Horizontal alignment;Vertical alignment;Pavement design;Intersections;Drainage', 'Alignment balances safety and cost;Pavement layers spread loads;Intersection design reduces conflicts', 'Sight distance must match speed;Pavement thickness depends on traffic load'],
        ['Transport Planning', 4, 'Travel demand;Land use;Transport models;Public transport;Sustainability', 'Land use shapes travel demand;Models forecast scenarios;Public transport reduces congestion', 'Four step models forecast trips;Sustainable transport lowers emissions']
      ]},
      { subjects: [
        ['Intelligent Transport Systems', 4, 'Sensors;Traffic management centers;Adaptive signals;Vehicle connectivity;Data analysis', 'Sensors collect real time traffic data;Adaptive signals respond to demand;Connectivity enables cooperative safety', 'Loop detectors count vehicles;Adaptive control reduces waiting time'],
        ['Logistics and Freight Transport', 4, 'Supply chains;Freight modes;Warehousing;Routing;Intermodal transport', 'Freight choices balance cost and speed;Routing reduces empty trips;Intermodal transport cuts emissions', 'Hub and spoke networks concentrate flow;Just in time reduces stock cost'],
        ['Traffic Safety', 4, 'Accident analysis;Risk factors;Road safety audits;Safety countermeasures;Human factors', 'Accidents have preventable causes;Audits find risks before opening;Countermeasures need evaluation', 'Speed raises crash severity;Roundabouts reduce fatal intersection crashes', 'Written exam (50%) + Safety case study (50%)']
      ]},
      { subjects: [
        ['Communications Engineering', 4, 'Signals;Modulation;Networks;Wireless systems;Roadside communications', 'Signals carry information;Modulation encodes data;Networks connect systems', 'Bandwidth limits data rate;Fiber offers high capacity'],
        ['Transport Economics and Policy', 3, 'Costs and pricing;Externalities;Regulation;Financing;Policy evaluation', 'Transport creates external costs;Pricing shapes demand;Regulation protects safety', 'Congestion charging reduces peak demand;Cost benefit analysis compares options'],
        ['Traffic Engineering Capstone', 5, 'Problem definition;Data collection;Design;Evaluation;Presentation', 'Real projects combine planning and design;Data guides decisions;Evaluation proves value', 'Field surveys collect traffic counts;Models test before construction', 'Project (70%) + Defense (30%)']
      ]}
    ]
  },
  {
    id: 'civil-engineering', name: 'Civil Engineering', icon: '🌉', university: 'International Burch University',
    color: '#d08040', group: 'engineering', ects: 240,
    description: 'Faculty of Engineering and Natural Sciences — 4-year programme (240 ECTS) in structural engineering, materials, construction management and infrastructure.',
    prefix: 'civil',
    books: [
      ['Structural Analysis', 'Hibbeler', 2019],
      ['Mechanics of Materials', 'Hibbeler', 2022],
      ['Concrete Structures', 'Mosley and Bungey', 2018],
      ['Geotechnical Engineering', 'Braja M. Das', 2021]
    ],
    websites: [
      ['ASCE', 'https://www.asce.org/', 'American Society of Civil Engineers resources'],
      ['Structville', 'https://structville.com/', 'Structural engineering articles and examples']
    ],
    plan: [
      { subjects: [
        ['Engineering Mechanics', 3, 'Statics;Equilibrium;Trusses;Beams;Frames', 'Equilibrium governs static structures;Free body diagrams clarify forces;Trusses carry axial loads', 'A statically determinate beam has three reactions;Forces come in pairs'],
        ['Calculus and Differential Equations', 3, 'Derivatives;Integrals;Differential equations;Vector calculus;Applications', 'Calculus models structural behavior;Differential equations describe vibration;Integrals compute areas and moments', 'Bending moment is the derivative of shear force;Deflection relates to curvature'],
        ['Materials Science', 3, 'Concrete;Steel;Timber;Material properties;Testing methods', 'Material properties govern design;Concrete is strong in compression;Steel is strong in tension', 'Concrete curing takes about 28 days;Steel recycling is highly efficient']
      ]},
      { subjects: [
        ['Strength of Materials', 4, 'Stress and strain;Torsion;Bending;Shear;Deflection', 'Stress is force over area;Strain measures deformation;Bending creates normal stress', 'Steel elastic limit is near its yield point;Shear stress peaks at beam mid depth'],
        ['Structural Analysis', 4, 'Determinate structures;Influence lines;Deflections;Indeterminate structures;Matrix methods', 'Structural models predict forces;Influence lines show moving loads;Indeterminate structures share load', 'Moment diagrams show design demand;Moment distribution solves continuous beams', 'Written exam (60%) + Analysis tasks (40%)'],
        ['Building Materials Laboratory', 3, 'Concrete mix design;Compression testing;Slump test;Aggregates;Quality control', 'Tests verify material quality;Mix design balances strength and workability;Samples represent batches', 'Slump measures concrete workability;Cubes are tested at 7 and 28 days']
      ]},
      { subjects: [
        ['Structural Design of Concrete', 4, 'Limit state design;Beams;Columns;Slabs;Foundations', 'Limit states ensure safety and serviceability;Reinforcement resists tension;Detailing affects performance', 'Concrete carries compression and steel carries tension;Stirrups resist shear'],
        ['Geotechnical Engineering', 4, 'Soil properties;Consolidation;Earth pressure;Slope stability;Foundation design', 'Soil strength controls foundation choice;Settlement damages structures;Drainage affects stability', 'Clay consolidates slowly;Sand has high permeability'],
        ['Hydraulics and Hydrology', 3, 'Fluid flow;Open channels;Pumps;Rainfall analysis;Flood estimation', 'Flow depends on head and resistance;Open channels carry water by gravity;Hydrology estimates water supply', 'Manning equation estimates channel flow;Return period describes flood size', 'Written exam (60%) + Project (40%)']
      ]},
      { subjects: [
        ['Construction Management', 3, 'Project planning;Cost estimation;Scheduling;Contracts;Site safety', 'Planning controls time cost and quality;Contracts allocate risk;Safety protects workers', 'Critical path shows the longest task chain;Cost estimates need contingency', 'Written exam (50%) + Project (50%)'],
        ['Steel and Timber Structures', 4, 'Steel connections;Beams and columns;Timber design;Buckling;Joints', 'Steel is strong in tension and compression;Buckling limits slender members;Connections govern steel design', 'Euler formula predicts buckling load;Timber strength depends on grain direction', 'Written exam (60%) + Project (40%)'],
        ['Civil Engineering Thesis', 4, 'Topic selection;Literature review;Design or analysis;Report writing;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
