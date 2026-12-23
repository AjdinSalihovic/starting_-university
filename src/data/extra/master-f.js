export default [
  {
    id: 'master-environmental-engineering', name: 'Master of Environmental Engineering', icon: '🌱', university: 'IBU • IUS • University of Sarajevo',
    color: '#4c9a7a', group: 'master', ects: 120,
    description: 'Faculty of Engineering and Natural Sciences — 2-year master programme (120 ECTS) in environmental protection, water treatment and sustainable energy.',
    prefix: 'menv',
    books: [
      ['Environmental Engineering Science', 'Nazaroff and Alvarez-Cohen', 2019],
      ['Water and Wastewater Engineering', 'Mackenzie Davis', 2019],
      ['Renewable Energy', 'Boyle', 2021],
      ['Environmental Chemistry', 'Colin Baird', 2021]
    ],
    websites: [
      ['European Environment Agency', 'https://www.eea.europa.eu/', 'Environmental data and reports'],
      ['UN Environment Programme', 'https://www.unep.org/', 'Global environmental guidance'],
      ['IRENA', 'https://www.irena.org/', 'Renewable energy data']
    ],
    plan: [
      { title: 'Environmental Systems', description: 'Environmental chemistry, water treatment and assessment.', subjects: [
        ['Environmental Chemistry and Monitoring', 4, 'Pollutants;Air quality;Water quality;Sampling;Analysis', 'Pollutants move through air water and soil;Monitoring measures exposure;Quality standards protect health', 'Bioaccumulation increases concentration up food chains;pH affects pollutant mobility', 'Written exam (50%) + Lab report (50%)'],
        ['Water and Wastewater Treatment', 4, 'Coagulation;Sedimentation;Filtration;Biological treatment;Disinfection', 'Treatment removes pollutants step by step;Biological processes degrade organic matter;Disinfection kills pathogens', 'Activated sludge uses microbes to clean water;Chlorine and UV disinfect water', 'Written exam (50%) + Design project (50%)'],
        ['Environmental Impact Assessment', 4, 'Screening;Scoping;Baseline studies;Mitigation;Public participation', 'Assessment predicts project impacts;Mitigation reduces harm;Participation improves decisions', 'EIA follows screening scoping and reporting stages;Mitigation hierarchy avoids then reduces then offsets', 'Written exam (40%) + EIA report (60%)']
      ]},
      { title: 'Energy and Resources', description: 'Renewable energy, waste management and climate.', subjects: [
        ['Renewable Energy Systems', 4, 'Solar;Wind;Hydro;Biomass;Storage', 'Renewables reduce emissions;Storage balances supply;Site conditions shape output', 'Solar panels convert light to electricity;Wind power depends on cube of wind speed', 'Written exam (50%) + Project (50%)'],
        ['Solid Waste and Circular Economy', 4, 'Waste hierarchy;Recycling;Composting;Energy recovery;Landfills', 'Prevention beats treatment;Recycling recovers materials;Circular economy keeps resources in use', 'The waste hierarchy ranks prevention first;Landfill gas is mainly methane'],
        ['Climate Change and Adaptation', 3, 'Climate science;Mitigation;Adaptation;Carbon footprint;Policy', 'Greenhouse gases warm the planet;Mitigation cuts emissions;Adaptation reduces harm', 'CO2 is the main long lived greenhouse gas;Carbon footprint measures emissions']
      ]},
      { title: 'Specialization & Thesis', description: 'Modelling, project and the master thesis.', subjects: [
        ['Environmental Modelling and GIS', 3, 'Models;Data;Spatial analysis;Simulation;Decision support', 'Models simplify systems;GIS maps spatial data;Simulation tests scenarios', 'GIS layers combine spatial data;Models need calibration and validation', 'Project (60%) + Exam (40%)'],
        ['Environmental Project', 4, 'Brief;Research;Design;Implementation;Evaluation', 'Projects solve environmental problems;Design follows assessment;Evaluation shows impact', 'A project brief sets goals and scope;Stakeholder input improves design', 'Project (70%) + Report (30%)'],
        ['Master Thesis in Environmental Engineering', 6, 'Topic selection;Literature review;Method;Analysis;Defense', 'A thesis answers one clear question;Methods must be reproducible;Results need honest interpretation', 'Theses take 6 to 12 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
