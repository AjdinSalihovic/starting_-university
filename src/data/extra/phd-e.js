export default [
  {
    id: 'phd-criminology-security', name: 'PhD in Criminology & Security Studies', icon: '🕵️', university: 'UNSA • University of Sarajevo',
    color: '#c45a7c', group: 'phd', ects: 180,
    description: 'Faculty of Criminology and Security Studies — 3-year doctoral programme (180 ECTS) in criminological research, security policy and doctoral dissertation.',
    prefix: 'phdcrim',
    books: [
      ['Criminology Today', 'Frank Schmalleger', 2021],
      ['Security Studies: An Introduction', 'Paul D. Williams', 2018],
      ['Research Methods in Criminal Justice and Criminology', 'Frank Hagan', 2019],
      ['Terrorism and Counterterrorism', 'Cindy Combs', 2020]
    ],
    websites: [
      ['UNODC', 'https://www.unodc.org/', 'UN data on crime and drugs'],
      ['Europol', 'https://www.europol.europa.eu/', 'European law enforcement reports'],
      ['PubMed', 'https://pubmed.ncbi.nlm.nih.gov/', 'Biomedical literature database']
    ],
    plan: [
      { title: 'Research Foundations', description: 'Criminological theory, research methods and scientific writing.', subjects: [
        ['Advanced Criminological Theory', 5, 'Biological theories;Psychological theories;Sociological theories;Critical criminology;Integrated theories', 'Theories explain crime patterns;Integration combines insights;Critical approaches question power', 'Strain theory links crime and blocked goals;Control theories focus on restraint', 'Written exam (60%) + Essay (40%)'],
        ['Advanced Research Methods in Criminology and Security', 5, 'Quantitative methods;Qualitative methods;Evaluation research;Sampling;Ethics', 'Methods produce evidence on crime;Evaluation tests interventions;Ethics protect vulnerable people', 'Victim surveys estimate hidden crime;Evaluation research measures program effects', 'Written exam (50%) + Research design (50%)'],
        ['Scientific Writing and Research Ethics', 4, 'Literature review;Dissertation structure;Citation;Peer review;Integrity', 'Clear writing shares knowledge;Citations credit sources;Integrity sustains trust', 'Peer review checks quality;Plagiarism violates integrity']
      ]},
      { title: 'Specialized Research', description: 'Advanced topics in crime prevention, terrorism and security governance.', subjects: [
        ['Advanced Crime Prevention and Criminal Policy', 5, 'Situational prevention;Social prevention;Policing;Sentencing;Rehabilitation', 'Prevention reduces harm more than punishment;Situational measures control opportunity;Rehabilitation reduces reoffending', 'CPTED designs out crime;Recidivism measures reoffending', 'Written exam (50%) + Seminar (50%)'],
        ['Terrorism, Radicalization and Counterterrorism', 5, 'Roots;Radicalization;Networks;Prevention;Deradicalization', 'Terrorism has political aims;Radicalization has many pathways;Prevention needs many actors', 'Lone actor attacks differ from group attacks;Deradicalization changes beliefs and behavior', 'Written exam (50%) + Seminar (50%)'],
        ['Security Governance and Risk Analysis', 4, 'Risk assessment;Security policy;Intelligence oversight;Public private cooperation;Resilience', 'Governance coordinates security actors;Risk analysis prioritizes threats;Oversight protects democracy', 'Risk equals likelihood times impact;Resilience speeds recovery', 'Written exam (50%) + Seminar (50%)']
      ]},
      { title: 'Doctoral Dissertation', description: 'Independent research, publications and dissertation defense.', subjects: [
        ['Doctoral Seminar', 4, 'Research question;Literature review;Methodology;Presentations;Feedback', 'A clear question guides research;Reviews position the work;Feedback sharpens ideas', 'Seminars test arguments early;Peer feedback improves design', 'Seminar presentations (60%) + Research paper (40%)'],
        ['Doctoral Dissertation in Criminology and Security', 12, 'Independent research;Data analysis;Dissertation writing;Publication;Defense', 'The dissertation advances knowledge;Findings must be reproducible;Honest reporting protects science', 'A doctoral dissertation takes 2 to 3 years;Committee review checks quality', 'Dissertation defense (100%)']
      ]}
    ]
  }
];
