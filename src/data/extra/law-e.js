export default [
  {
    id: 'hospitality-tourism', name: 'Hospitality & Tourism', icon: '🏨', university: 'UNSA • University of Sarajevo',
    color: '#d4a24c', group: 'law-social', ects: 240,
    description: 'Faculty of Tourism and Business — 4-year programme (240 ECTS) in hotel management, tourism, events and hospitality services.',
    prefix: 'hosp',
    books: [
      ['Hotel and Lodging Management', 'Hayes and Ninemeier', 2019],
      ['Tourism Management', 'David Weaver and Laura Lawton', 2020],
      ['Marketing for Hospitality and Tourism', 'Kotler, Bowen and Makens', 2021],
      ['Food and Beverage Management', 'Davis et al.', 2018]
    ],
    websites: [
      ['UN World Tourism Organization', 'https://www.unwto.org/', 'Global tourism statistics and trends'],
      ['World Travel and Tourism Council', 'https://wttc.org/', 'Economic impact of travel and tourism'],
      ['National Tourism Board', 'https://www.bhtourism.ba/', 'Local tourism information for Bosnia']
    ],
    plan: [
      { title: 'Tourism Foundations', description: 'Tourism systems, business basics and service skills.', subjects: [
        ['Introduction to Tourism', 3, 'Tourism system;Tourism types;Impacts;Tourists;Destinations', 'Tourism connects places and people;Impacts include economic social and environmental;Destinations need planning', 'Tourism has direct and indirect effects;Sustainable tourism protects resources'],
        ['Business Basics for Hospitality', 3, 'Business environment;Costs;Revenue;Marketing;Management', 'Costs and revenue determine profit;Service quality drives repeat visits;Management coordinates teams', 'Fixed costs do not change with guest numbers;Break even covers all costs'],
        ['Front Office and Guest Services', 3, 'Reservations;Check in;Guest relations;Complaints;Housekeeping', 'First impression shapes satisfaction;Reservations avoid overbooking;Service recovery turns complaint into loyalty', 'The check in process verifies identity and payment;A guest cycle runs from booking to departure', 'Practical exam (60%) + Exam (40%)']
      ]},
      { title: 'Core Hospitality', description: 'Marketing, finance and operations for hotels and restaurants.', subjects: [
        ['Hospitality Marketing', 4, 'Customer needs;Pricing;Distribution channels;Branding;Digital marketing', 'Guests buy experiences;Pricing balances demand and value;Online channels reach new guests', 'Yield management sets prices by demand;Reviews strongly affect booking choice', 'Written exam (50%) + Marketing plan (50%)'],
        ['Hospitality Accounting and Finance', 3, 'Budgeting;Cost control;Pricing;Financial statements;Investment', 'Budgets guide spending;Cost control protects margins;Statements show performance', 'Cost per occupied room measures efficiency;Revenue per available room combines price and occupancy'],
        ['Food and Beverage Management', 4, 'Menu planning;Food cost;Hygiene;Supply;Service', 'Food cost drives restaurant profit;Hygiene protects health;Menus balance cost and popularity', 'HACCP controls food safety risks;Portion control stabilizes costs', 'Written exam (50%) + Practical project (50%)']
      ]},
      { title: 'Advanced Tourism', description: 'Destination management, events and travel services.', subjects: [
        ['Tourism Destination Management', 4, 'Destination planning;Competitiveness;Sustainability;Stakeholders;Branding', 'Destinations compete for visitors;Planning protects resources;Stakeholders need shared goals', 'Carrying capacity limits visitor numbers;Destination branding shapes image', 'Written exam (50%) + Destination plan (50%)'],
        ['Event Management', 4, 'Event planning;Budgets;Logistics;Risk;Evaluation', 'Events need detailed planning;Budgets control cost;Risks need prevention plans', 'The critical path schedules event tasks;Event evaluation measures success'],
        ['Travel and Tour Operations', 3, 'Tour packages;Travel agencies;Guiding;Transport;Insurance', 'Packages combine services for value;Guides interpret places;Transport links destinations', 'Tour operators build packages;Travel agents sell them']
      ]},
      { title: 'Hospitality Practice & Thesis', description: 'Internship, revenue management and the final thesis.', subjects: [
        ['Revenue Management and Digital Tourism', 3, 'Yield management;Forecasting;Online travel agencies;Reviews;Data', 'Revenue management matches price to demand;Forecasting predicts occupancy;OTAs bring bookings at a cost', 'RevPAR equals revenue divided by available rooms;Overbooking balances no shows and walks'],
        ['Hospitality Internship', 4, 'Placement;Service practice;Teamwork;Guest interaction;Reflection', 'Practice builds service skills;Supervision supports learning;Reflection improves performance', 'Internship logs document tasks and learning;Guest feedback guides improvement', 'Supervisor evaluation (70%) + Portfolio (30%)'],
        ['Hospitality and Tourism Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Data needs honest interpretation', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  },
  {
    id: 'special-education', name: 'Special Education & Rehabilitation', icon: '🧩', university: 'University of Tuzla • University of Sarajevo',
    color: '#5aa8a0', group: 'law-social', ects: 240,
    description: 'Faculty of Education and Rehabilitation Sciences — 4-year programme (240 ECTS) in special education, rehabilitation and inclusion support.',
    prefix: 'sped',
    books: [
      ['Special Education: Contemporary Perspectives for School Professionals', 'Marilyn Friend', 2020],
      ['Exceptional Children: An Introduction to Special Education', 'William Heward', 2017],
      ['Speech and Language Disorders', 'Various authors', 2019],
      ['Inclusive Education: Policy and Practice', 'Various authors', 2020]
    ],
    websites: [
      ['UNESCO Inclusive Education', 'https://www.unesco.org/en/inclusion-education', 'Global inclusion guidance'],
      ['Council for Exceptional Children', 'https://exceptionalchildren.org/', 'Special education standards and resources'],
      ['Autism Europe', 'https://www.autismeurope.org/', 'Autism advocacy and information']
    ],
    plan: [
      { title: 'Foundations', description: 'Development, disability and the basics of rehabilitation.', subjects: [
        ['Introduction to Special Education', 3, 'Disability models;Inclusion;Special needs;History;Rights', 'Disability is understood in social and medical terms;Inclusion benefits all learners;Rights protect children', 'The social model sees barriers as disabling;UN CRPD protects disability rights'],
        ['Human Development and Rehabilitation', 3, 'Developmental stages;Motor development;Cognitive development;Rehabilitation;Assessment', 'Development follows a pattern with individual variation;Rehabilitation supports function;Assessment guides support', 'Early intervention improves outcomes;Gross motor skills precede fine motor skills'],
        ['Pedagogy and Didactics', 3, 'Learning theories;Lesson planning;Differentiation;Classroom management;Assessment', 'Different methods suit different learners;Planning aligns goals and tasks;Feedback drives learning', 'Bloom taxonomy orders thinking from recall to creation;Scaffolding supports new learning']
      ]},
      { title: 'Core Rehabilitation', description: 'Speech, sensory and intellectual disability support.', subjects: [
        ['Speech and Language Disorders', 4, 'Speech development;Articulation disorders;Language delay;Stuttering;Therapy basics', 'Communication is a basic need;Early support improves speech;Therapy is individual', 'Speech sounds develop in a predictable order;Stuttering often begins in early childhood', 'Written exam (50%) + Case observation (50%)'],
        ['Sensory Disabilities', 4, 'Visual impairment;Hearing impairment;Sign language;Braille;Low vision aids', 'Senses connect the child to the world;Adaptations widen access;Early diagnosis improves outcomes', 'Sign language has its own grammar;Braille uses six dot cells'],
        ['Intellectual Disabilities and Support', 3, 'Cognitive assessment;Adaptive behavior;Support levels;Daily living;Inclusion', 'Support needs vary between people;Adaptive skills matter for daily life;Inclusion builds participation', 'Adaptive behavior includes social practical and conceptual skills;Support plans set individual goals']
      ]},
      { title: 'Advanced Support', description: 'Autism, behavior support and inclusive education practice.', subjects: [
        ['Autism and Developmental Disorders', 4, 'Autism spectrum;Communication support;Sensory needs;Behavior patterns;Family support', 'Autism is a spectrum;Visual supports improve communication;Families need training and support', 'Autism affects social communication;Structured teaching reduces anxiety', 'Written exam (50%) + Intervention plan (50%)'],
        ['Behavior Support and Intervention', 4, 'Behavior analysis;Functional assessment;Positive support;Rewards;Prevention', 'Behavior has a function;Functional assessment finds the cause;Positive support reduces challenging behavior', 'ABC records antecedent behavior consequence;Reinforcement increases a behavior'],
        ['Inclusive Education', 3, 'Inclusion policy;Individual plans;Team collaboration;Adaptations;Universal design', 'Inclusion is a right;Teams plan individual support;Universal design helps everyone', 'IEP stands for individual education plan;Universal design reduces barriers before they appear']
      ]},
      { title: 'Practice & Thesis', description: 'Practical placement, family work and the final thesis.', subjects: [
        ['Family and Team Collaboration', 3, 'Family systems;Partnership;Team meetings;Parent training;Confidentiality', 'Families are partners in support;Teams share goals;Parents need clear information', 'Family centered practice starts with family priorities;Multidisciplinary teams include several professions'],
        ['Practical Placement', 4, 'Placement;Observation;Support work;Documentation;Reflection', 'Practice builds professional skills;Observation informs support;Reflection improves practice', 'Process notes record what happened and why;Supervision guides professional growth', 'Supervisor evaluation (70%) + Portfolio (30%)'],
        ['Special Education Thesis', 4, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Ethics protect participants', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
