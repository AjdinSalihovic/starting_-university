export default [
  {
    id: 'management', name: 'Management & Business', icon: '📊', university: 'UNSA • SSST • IBU • IUS',
    color: '#e8a840', group: 'law-social', ects: 240,
    description: 'School of Economics and Business — 4-year programme (240 ECTS) in management, marketing, finance, entrepreneurship and business strategy.',
    prefix: 'mgmt',
    books: [
      ['Management', 'Stephen P. Robbins and Mary Coulter', 2020],
      ['Principles of Marketing', 'Philip Kotler and Gary Armstrong', 2021],
      ['Competitive Strategy', 'Michael E. Porter', 1998],
      ['Financial Management: Theory and Practice', 'Brigham and Ehrhardt', 2019]
    ],
    websites: [
      ['Harvard Business Review', 'https://hbr.org/', 'Management ideas and case discussions'],
      ['Investopedia', 'https://www.investopedia.com/', 'Business and finance dictionary and explainers'],
      ['McKinsey Insights', 'https://www.mckinsey.com/featured-insights', 'Research on strategy and organisations']
    ],
    plan: [
      { title: 'Business Foundations', description: 'Core ideas of management, economics and accounting that every manager needs.', subjects: [
        ['Principles of Management', 3, 'Management functions;Planning;Organizing;Leading;Controlling', 'Management turns resources into results;Each function supports the others;Leadership differs from management', 'Fayol defined five management functions;Span of control affects structure'],
        ['Microeconomics', 3, 'Demand and supply;Elasticity;Market structures;Costs;Market failure', 'Prices balance supply and demand;Elasticity measures response to price;Market structure shapes competition', 'Elastic demand falls when price rises;Perfect competition is a model not a reality'],
        ['Financial Accounting', 3, 'Balance sheet;Income statement;Cash flow;Journal entries;Accounting principles', 'Statements report financial position;Double entry keeps books balanced;Accrual accounting matches revenue to cost', 'Assets equal liabilities plus equity;Depreciation spreads cost over useful life']
      ]},
      { title: 'Core Business Functions', description: 'Marketing, finance and organisational behaviour in theory and practice.', subjects: [
        ['Marketing Management', 4, 'Segmentation;Targeting;Positioning;Marketing mix;Consumer behaviour', 'Value drives customer choice;Segments group similar customers;Positioning shapes perception', 'The four Ps are product price place and promotion;Brand equity builds long term value', 'Written exam (50%) + Marketing plan (50%)'],
        ['Corporate Finance', 4, 'Time value of money;Capital budgeting;Cost of capital;Risk and return;Dividends', 'Money today is worth more than later;Investment must beat cost of capital;Risk raises required return', 'NPV positive means value is created;WACC is the weighted average cost of capital'],
        ['Organizational Behaviour', 3, 'Motivation;Groups;Leadership;Culture;Conflict', 'Behaviour depends on person and context;Motivation affects performance;Culture shapes decisions', 'Maslow ordered needs by importance;Group norms influence individual behaviour']
      ]},
      { title: 'Advanced Management', description: 'Strategy, operations and data for managing larger organisations.', subjects: [
        ['Strategic Management', 4, 'SWOT analysis;Competitive advantage;Strategy formulation;Implementation;Corporate strategy', 'Strategy matches resources to opportunity;Advantage must be hard to copy;Implementation fails more often than formulation', 'Porter five forces shape industry profit;Core competencies create advantage', 'Written exam (50%) + Case analysis (50%)'],
        ['Operations and Supply Chain Management', 4, 'Forecasting;Inventory;Quality;Process design;Logistics', 'Processes create value;Quality reduces waste;Inventory balances cost and service', 'The bullwhip effect amplifies demand signals;Lean seeks to remove waste'],
        ['Business Statistics and Analytics', 3, 'Descriptive statistics;Regression;Sampling;Forecasting;Data visualization', 'Data supports decisions;Regression measures relationships;Samples need to be representative', 'Correlation does not prove causation;Mean is sensitive to outliers']
      ]},
      { title: 'Specialization & Project', description: 'Entrepreneurship, international business and the final business project.', subjects: [
        ['Entrepreneurship and Innovation', 3, 'Startup process;Business model canvas;Funding;Innovation types;Risk', 'Startups validate ideas fast;Business models explain value creation;Innovation needs execution', 'Minimum viable product tests assumptions;Pivot changes strategy based on learning'],
        ['International Business', 3, 'Globalization;Trade theories;Entry modes;Cultural differences;International finance', 'Trade increases welfare but has losers;Culture affects business practice;Entry mode sets risk and control', 'Comparative advantage explains trade gains;Cultural distance raises cost'],
        ['Business Project', 4, 'Topic selection;Research;Analysis;Recommendations;Presentation', 'A project solves a real problem;Evidence supports recommendations;Clear writing multiplies impact', 'Reports usually start with an executive summary;Defense tests your understanding', 'Project report (70%) + Defense (30%)']
      ]}
    ]
  },
  {
    id: 'banking-finance', name: 'Banking & Finance', icon: '🏦', university: 'UNSA • SSST • IBU',
    color: '#d9a030', group: 'law-social', ects: 240,
    description: 'School of Economics — 4-year programme (240 ECTS) in banking, financial markets, risk management and investment.',
    prefix: 'bankfin',
    books: [
      ['Financial Markets and Institutions', 'Mishkin and Eakins', 2018],
      ['Investments', 'Bodie, Kane and Marcus', 2020],
      ['Commercial Bank Management', 'Peter Rose', 2019],
      ['Options, Futures and Other Derivatives', 'John Hull', 2021]
    ],
    websites: [
      ['Investopedia', 'https://www.investopedia.com/', 'Finance terms and market explainers'],
      ['Central Bank of Bosnia and Herzegovina', 'https://www.cbbh.ba/', 'Banking statistics and regulation'],
      ['Yahoo Finance', 'https://finance.yahoo.com/', 'Market data and company financials']
    ],
    plan: [
      { title: 'Economic Foundations', description: 'Economics, accounting and quantitative tools for later finance courses.', subjects: [
        ['Macroeconomics', 3, 'GDP;Inflation;Unemployment;Monetary policy;Fiscal policy', 'Policies stabilize the economy;Inflation erodes purchasing power;Indicators move together', 'Central banks set interest rates;Fiscal policy uses taxes and spending'],
        ['Financial Accounting', 3, 'Balance sheet;Income statement;Cash flow;Statements;Ratio analysis', 'Statements reveal financial health;Accrual accounting matches revenue to cost;Ratios compare over time', 'The balance sheet balances assets and claims;Current ratio measures short term liquidity'],
        ['Mathematics for Finance', 3, 'Interest;Discounting;Annuities;Sequences;Series', 'Money has time value;Compounding grows value;Discounting reverses compounding', 'Simple interest grows linearly;Compound interest grows exponentially', 'Written exam (70%) + Problem sets (30%)']
      ]},
      { title: 'Core Finance', description: 'Money, banking and investment analysis with real market examples.', subjects: [
        ['Money and Banking', 4, 'Financial systems;Interest rates;Central banks;Banking regulation;Payment systems', 'Banks bridge savers and borrowers;Central banks control money;Regulation protects depositors', 'Deposit insurance protects small savers;Reserve requirements limit lending', 'Written exam (60%) + Case study (40%)'],
        ['Corporate Finance', 4, 'Time value of money;Capital budgeting;Risk and return;Cost of capital;Capital structure', 'Investment decisions create value;Risk raises required return;Debt changes risk and control', 'NPV is the gold standard for investment;Modigliani-Miller shows when capital structure matters'],
        ['Statistics and Econometrics', 3, 'Probability;Hypothesis testing;Regression;Time series;Software practice', 'Statistics measures uncertainty;Regression estimates relationships;Time series needs stationarity', 'A low p value suggests evidence against the null;R squared measures explained variance']
      ]},
      { title: 'Banking and Markets', description: 'Bank management, financial markets and risk measurement.', subjects: [
        ['Bank Management', 4, 'Lending;Deposits;Asset liability management;Credit analysis;Bank performance', 'Banks earn on spreads and fees;Credit analysis reduces losses;Liquidity keeps banks safe', 'Loan to value ratio limits mortgage risk;Nonperforming loans signal credit problems', 'Written exam (50%) + Bank analysis (50%)'],
        ['Financial Markets and Instruments', 4, 'Stocks;Bonds;Money market;FX;Derivatives', 'Markets price risk and return;Bonds and stocks have different cash flows;Derivatives transfer risk', 'Bond prices move opposite to interest rates;Dividend yield is dividend over price'],
        ['Risk Management', 3, 'Market risk;Credit risk;Operational risk;Liquidity risk;Risk measurement', 'Risk must be measured to be managed;Diversification reduces unsystematic risk;Capital buffers absorb losses', 'Value at risk estimates worst loss over a period;Basel rules set capital requirements']
      ]},
      { title: 'Investment and Thesis', description: 'Portfolio strategy, international finance and the final thesis.', subjects: [
        ['Investments and Portfolio Management', 4, 'Asset allocation;Portfolio theory;CAPM;Fund evaluation;Behavioral finance', 'Diversification reduces risk;Expected return follows risk;Investors show behavioral biases', 'CAPM links expected return to beta;Efficient markets make beating them hard', 'Written exam (50%) + Portfolio task (50%)'],
        ['International Finance', 3, 'Exchange rates;Currency markets;Balance of payments;FX risk;Hedging', 'Exchange rates affect trade and investment;Hedging reduces currency risk;Parity conditions link markets', 'Purchasing power parity holds long term;Forward contracts fix an exchange rate'],
        ['Finance Thesis', 4, 'Topic selection;Literature review;Data collection;Analysis;Defense', 'A thesis answers one clear question;Data quality determines results;Methods must be reproducible', 'Theses usually take 6 to 9 months;Peer review improves quality', 'Thesis defense (100%)']
      ]}
    ]
  }
];
