// ═══════════════════════════════════════════════════════════════════════════════
// PhD Programs — Subject Resources
// ═══════════════════════════════════════════════════════════════════════════════

export const PHD_SUBJECT_RESOURCES = {
  // ═══ PhD CS ═══════════════════════════════════════════════════════════════
  "phdcs-advanced-theory": {
    textbooks: ["Computational Complexity (Papadimitriou)", "Introduction to Automata Theory (Hopcroft, Ullman)", "The Nature of Computation (Moore, Mertens)"],
    courses: ["MIT 6.840 Theory of Computation", "Stanford CS154 Computational Complexity", "Coursera Theory of Computation"],
    youtube: ["MIT OCW Theory of Computation", "Ben Eater Complexity Theory", "CS50 Theory Lectures"],
    websites: ["https://ocw.mit.edu/", "https://complexityexplorer.org/", "https://www.scottaaronson.com/democritus/"]
  },
  "phdcs-ml-theory": {
    textbooks: ["Understanding Machine Learning (Shalev-Shwartz)", "Foundations of Machine Learning (Mohri)", "Deep Learning (Goodfellow)"],
    courses: ["Stanford CS229 Machine Learning", "MIT 6.S897 Machine Learning", "Coursera ML Theory"],
    youtube: ["Stanford CS229 Lectures", "Yann LeCun ML Lectures", "Two Minute Papers"],
    websites: ["https://paperswithcode.com/", "https://distill.pub/", "https://lilianweng.github.io/"]
  },
  "phdcs-research-methods": {
    textbooks: ["How to Write a Better Thesis (Evans)", "The Craft of Research (Booth)", "Research Design (Creswell)"],
    courses: ["Coursera Research Methods", "MIT Communication Skills", "PhD Survival Guide"],
    youtube: ["How to PhD", "Academic English Now", "Research Methods Lectures"],
    websites: ["https://www.nature.com/nature/articles?type=careers", "https://www.phdcomics.com/", "https://blog.boot.dev/"]
  },
  "phdcs-distributed": {
    textbooks: ["Distributed Algorithms (Lynch)", "Designing Data-Intensive Applications (Kleppmann)", "Distributed Systems (Tanenbaum)"],
    courses: ["MIT 6.824 Distributed Systems", "Coursera Cloud Computing", "Stanford CS244B"],
    youtube: ["MIT 6.824 Lectures", "GOTO Conferences", "Hussein Nasser Networking"],
    websites: ["https://pdos.csail.mit.edu/6.824/", "https://distributed.systems/", "https://fly.io/"]
  },
  "phdcs-elective-1": {
    textbooks: ["Quantum Computation (Nielsen, Chuang)", "Model Checking (Clarke)", "Computer Architecture (Hennessy, Patterson)"],
    courses: ["MIT Quantum Computing", "Stanford Formal Verification", "Berkeley Architecture"],
    youtube: ["Qiskit Tutorials", "MIT OCW", "Ben Eater"],
    websites: ["https://qiskit.org/learn/", "https://www.coursera.org/", "https://ocw.mit.edu/"]
  },

  // ═══ PhD EEE ═════════════════════════════════════════════════════════════
  "phdeee-power-theory": {
    textbooks: ["Power System Stability (Kundur)", "Power Systems Analysis (Glover)", "Power Electronics (Hart)"],
    courses: ["MIT Power Systems", "Coursera Power Systems", "IEEE Power Academy"],
    youtube: ["IEEE Power lectures", "NPTEL Power Systems", "All About Circuits"],
    websites: ["https://ieeexplore.ieee.org/", "https://www.nrel.gov/", "https://smartgrid.ieee.org/"]
  },
  "phdeee-robotics-theory": {
    textbooks: ["Robot Modeling and Control (Spong)", "Probabilistic Robotics (Thrun)", "Modern Robotics (Lynch, Park)"],
    courses: ["Stanford CS223A Robotics", "MIT 6.800 Robotics", "Coursera Modern Robotics"],
    youtube: ["Stanford Robotics", "MIT OCW Robotics", "Robotics Back-End"],
    websites: ["https://www.ros.org/", "https://ieeexplore.ieee.org/", "https://www.roswiki.org/"]
  },
  "phdeee-methods": {
    textbooks: ["Engineering Experimentation (Wheeler)", "Research Methods in Engineering", "Statistics for Engineers"],
    courses: ["Coursera Research Methods", "MIT Statistics for Engineers", "Engineering Research Ethics"],
    youtube: ["Research Methodology Lectures", "IEEE Standards Tutorials", "Engineering Ethics Cases"],
    websites: ["https://www.ieee.org/", "https://standards.ieee.org/", "https://www.nsf.gov/"]
  },
  "phdeee-signal": {
    textbooks: ["Statistical Digital Signal Processing (Haykin)", "Compressed Sensing (Candes, Wakin)", "Fundamentals of Statistical Signal Processing (Kay)"],
    courses: ["MIT 6.341 DSP", "Stanford EE264 Signal Processing", "Coursera DSP"],
    youtube: ["MIT OCW DSP", "Steve Brunton DSP", "3Blue1Brown Linear Algebra"],
    websites: ["https://ocw.mit.edu/", "https://www.siam.org/", "https://www.dspguide.com/"]
  },
  "phdeee-elective-1": {
    textbooks: ["Antenna Theory (Balanis)", "CMOS VLSI Design (Weste)", "Modern Control Engineering (Ogata)"],
    courses: ["MIT Antenna Design", "Stanford VLSI", "Coursera Control Systems"],
    youtube: ["MIT OCW", "EEVblog", "Razavi Lectures"],
    websites: ["https://ieeexplore.ieee.org/", "https://www.coursera.org/", "https://www.analog.com/"]
  },

  // ═══ PhD Mechanical Engineering ══════════════════════════════════════════
  "phdmech-advanced-mechanics": {
    textbooks: ["Continuum Mechanics (Malvern)", "Fracture Mechanics (Anderson)", "Mechanics of Materials (Hibbeler)"],
    courses: ["MIT Continuum Mechanics", "Coursera Fracture Mechanics", "ANSYS Learning"],
    youtube: ["MIT OCW Mechanics", "ANSYS Tutorials", "Professor Leonard Math"],
    websites: ["https://www.ansys.com/academic", "https://www.asme.org/", "https://ocw.mit.edu/"]
  },
  "phdmech-thermal": {
    textbooks: ["Turbulence (Pope)", "Computational Fluid Dynamics (Anderson)", "Fundamentals of Heat Transfer (Incropera)"],
    courses: ["MIT Turbulence", "Coursera CFD", "OpenFOAM Training"],
    youtube: ["OpenFOAM Tutorials", "MIT OCW Thermal", "SimScale CFD"],
    websites: ["https://www.openfoam.com/", "https://www.asme.org/", "https://www.cfd-online.com/"]
  },
  "phdmech-methods": {
    textbooks: ["Engineering Experimentation (Wheeler)", "Design and Analysis of Experiments (Montgomery)", "Measurement Uncertainty (Taylor)"],
    courses: ["Coursera DOE", "MIT Measurement", "ASME Standards"],
    youtube: ["DOE Lectures", "Measurement Methods", "Uncertainty Analysis"],
    websites: ["https://www.asme.org/", "https://www.astm.org/", "https://www.nist.gov/"]
  },
  "phdmech-manufacturing": {
    textbooks: ["Additive Manufacturing Technologies (Gibson)", "Manufacturing Engineering (Kalpakjian)", "Industry 4.0 (Kagermann)"],
    courses: ["MIT Manufacturing", "Coursera Additive Manufacturing", "CIRP Courses"],
    youtube: ["MIT Manufacturing Lectures", "3D Printing Nerd", "Manufacturing Today"],
    websites: ["https://www.cirp.net/", "https://www.sme.org/", "https://www.additivemanufacturing.media/"]
  },
  "phdmech-elective-1": {
    textbooks: ["Biomechanics (Fung)", "Mechatronics (Bolton)", "Acoustics (Kinsler)"],
    courses: ["MIT Biomechanics", "Coursera Mechatronics", "Coursera Acoustics"],
    youtube: ["MIT OCW", "Coursera", "Engineering.com"],
    websites: ["https://www.asme.org/", "https://www.coursera.org/", "https://ieeexplore.ieee.org/"]
  },

  // ═══ PhD Industrial Engineering ═══════════════════════════════════════════
  "phdind-optimization": {
    textbooks: ["Introduction to Linear Optimization (Bertsimas)", "Convex Optimization (Boyd)", "Integer Programming (Wolsey)"],
    courses: ["MIT Convex Optimization", "Stanford EE364b", "Coursera Discrete Optimization"],
    youtube: ["Stephen Boyd Lectures", "MIT OCW Optimization", "Google OR Tools"],
    websites: ["https://www.coin-or.org/", "https://www.gurobi.com/", "https://www.coursera.org/learn/discrete-optimization"]
  },
  "phdind-systems": {
    textbooks: ["Systems Engineering (Blanchard)", "Decision Analysis (Clemen)", "Modeling and Analysis of Manufacturing Systems (Carson)"],
    courses: ["MIT Systems Engineering", "Coursera Decision Making", "INCOSE Training"],
    youtube: ["INCOSE Webinars", "MIT OCW Systems", "Systems Thinking"],
    websites: ["https://www.incose.org/", "https://www.isesweb.org/", "https://www.systemsthinking.org/"]
  },
  "phdind-methods": {
    textbooks: ["Simulation Modeling and Law (Banks)", "Design and Analysis of Experiments (Montgomery)", "Statistical Methods (Walpole)"],
    courses: ["Coursera Simulation", "MIT Statistics", "Arena Simulation Training"],
    youtube: ["Arena Tutorials", "AnyLogic Training", "Statistics Lectures"],
    websites: ["https://www.arenaimulation.com/", "https://www.anylogic.com/", "https://www.iise.org/"]
  },
  "phdind-quality": {
    textbooks: ["Statistical Quality Control (Montgomery)", "The Six Sigma Handbook (Pyzdek)", "Reliability Engineering (Ebeling)"],
    courses: ["Coursera Six Sigma", "ASQ Certification", "Quality Engineering"],
    youtube: ["ASQ Tutorials", "Six Sigma Academy", "Quality Matters"],
    websites: ["https://www.asq.org/", "https://www.isixsigma.com/", "https://www.sixsigmaonline.org/"]
  },
  "phdind-elective-1": {
    textbooks: ["Healthcare Operations Management (Langabeer)", "Transportation Science (Toth)", "Fundamentals of Ergonomics (Pheasant)"],
    courses: ["Coursera Healthcare Operations", "MIT Transportation", "Ergonomics Training"],
    youtube: ["Healthcare Analytics", "Transportation Research", "Ergonomics Lectures"],
    websites: ["https://www.informs.org/", "https://www.trb.org/", "https://www.iea.cc/"]
  },

  // ═══ PhD Civil Engineering ═══════════════════════════════════════════════
  "phdcivil-structural": {
    textbooks: ["Structural Dynamics (Chopra)", "Finite Element Analysis (Zienkiewicz)", "Earthquake Engineering (Kramer)"],
    courses: ["MIT Structural Dynamics", "PEER Training", "Coursera Earthquake Engineering"],
    youtube: ["MIT OCW Structural", "PEER Seminars", "Structural Engineering Tutorials"],
    websites: ["https://peer.berkeley.edu/", "https://www.asce.org/", "https://opensees.berkeley.edu/"]
  },
  "phdcivil-geotech": {
    textbooks: ["Soil Mechanics (Craig)", "Foundation Analysis (Bowles)", "Geotechnical Earthquake Engineering (Kramer)"],
    courses: ["MIT Geotechnical", "Coursera Soil Mechanics", "PLAXIS Training"],
    youtube: ["MIT OCW Geotech", "PLAXIS Tutorials", "Geotech Engineering"],
    websites: ["https://www.asce.org/", "https://www.plaxis.com/", "https://www.geoslope.com/"]
  },
  "phdcivil-methods": {
    textbooks: ["Research Methods in Civil Engineering", "Measurement and Statistics (Taylor)", "Sustainability Assessment (Pesaran)"],
    courses: ["Coursera Research Methods", "ASTM Standards", "Sustainability Training"],
    youtube: ["Research Methodology", "ASTM Webinars", "Sustainability Lectures"],
    websites: ["https://www.astm.org/", "https://www.asce.org/", "https://www.nist.gov/"]
  },
  "phdcivil-sustainable": {
    textbooks: ["Sustainable Construction (Kibert)", "Life Cycle Assessment (Baumann)", "Green Building Handbook (Kibert)"],
    courses: ["Coursera Sustainability", "LEED Training", "BREEAM Courses"],
    youtube: ["USGBC Tutorials", "Green Building", "Sustainability Lectures"],
    websites: ["https://www.usgbc.org/", "https://www.breeam.com/", "https://www.worldgbc.org/"]
  },
  "phdcivil-elective-1": {
    textbooks: ["Traffic Engineering (Roess)", "Hydrology (Chow)", "Seismic Design (Structural Engineers Assoc)"],
    courses: ["MIT Transportation", "Coursera Hydrology", "Earthquake Engineering"],
    youtube: ["MIT OCW", "TRB Webinars", "Earthquake Engineering"],
    websites: ["https://www.trb.org/", "https://www.usgs.gov/", "https://www.asce.org/"]
  },

  // ═══ PhD Genetics & Bioengineering ═══════════════════════════════════════
  "phdbio-genomics": {
    textbooks: ["Bioinformatics for Biologists (Pevzner)", "Genomics (Tamarin)", "Analysis of Genes and Genomes (Hartl)"],
    courses: ["Coursera Genomics", "MIT Computational Biology", "edX Bioinformatics"],
    youtube: ["MIT OCW Biology", "Genomics Lectures", "Bioinformatics Tools"],
    websites: ["https://www.ncbi.nlm.nih.gov/", "https://galaxyproject.org/", "https://bioconductor.org/"]
  },
  "phdbio-molecular": {
    textbooks: ["Molecular Biology of the Gene (Watson)", "Molecular Biology of the Cell (Alberts)", "Lehninger Biochemistry (Nelson)"],
    courses: ["MIT 7.013 Molecular Biology", "Coursera Molecular Biology", "Khan Academy MCAT"],
    youtube: ["MIT OCW Biology", "Khan Academy Biology", "Ninja Nerd Science"],
    websites: ["https://pubmed.ncbi.nlm.nih.gov/", "https://www.addgene.org/", "https://www.cell.com/"]
  },
  "phdbio-methods": {
    textbooks: ["Biostatistics (Rosner)", "The Analysis of Biological Data (Whitlock)", "How to Be a Scientist (McCormack)"],
    courses: ["Coursera Biostatistics", "MIT Statistics for Biology", "NIH Ethics Training"],
    youtube: ["Statistics Lectures", "Research Ethics", "Bioinformatics Tutorials"],
    websites: ["https://grants.nih.gov/", "https://www.citiprogram.org/", "https://www.bioconductor.org/"]
  },
  "phdbio-biotech": {
    textbooks: ["Biopharmaceuticals (Walsh)", "Gene Therapy (Friedmann)", "Industrial Biotechnology (Klein-Marcuschamer)"],
    courses: ["Coursera Biotechnology", "MIT Biotech", "edX Genomic Medicine"],
    youtube: ["Biotech Lectures", "Gene Therapy Explained", "FDA Briefings"],
    websites: ["https://www.fda.gov/", "https://clinicaltrials.gov/", "https://www.bio.org/"]
  },
  "phdbio-elective-1": {
    textbooks: ["Computational Biology (Pevzner)", "Janeway Immunobiology", "Tissue Engineering (Lanza)"],
    courses: ["Coursera Computational Biology", "MIT Immunology", "edX Tissue Engineering"],
    youtube: ["MIT OCW", "Coursera", "Ninja Nerd Science"],
    websites: ["https://www.biorxiv.org/", "https://immunology.science/", "https://www.stemcellresearchnews.com/"]
  },

  // ═══ PhD Management ═════════════════════════════════════════════════════
  "phdmgmt-strategic": {
    textbooks: ["Competitive Strategy (Porter)", "The Strategy Process (Mintzberg)", "The Resource-Based View (Barney)"],
    courses: ["Harvard Strategy", "Coursera Strategic Management", "Wharton Strategy"],
    youtube: ["HBS Strategy Lectures", "Harvard Business Review", "Strategyzer"],
    websites: ["https://onlinelibrary.wiley.com/journal/10970266", "https://hbr.org/", "https://www.mckinsey.com/"]
  },
  "phdmgmt-org-behavior": {
    textbooks: ["Organizational Behavior (Robbins)", "Leadership (Yukl)", "The Culture Map (Meyer)"],
    courses: ["Coursera Organizational Behavior", "Wharton OB", "HBS Leadership"],
    youtube: ["HBS OB Lectures", "TED Leadership", "Organizational Behavior Channel"],
    websites: ["https://journals.aom.org/journal/amj", "https://hbr.org/", "https://www.gallup.com/"]
  },
  "phdmgmt-methods": {
    textbooks: ["Research Methods for Business (Saunders)", "Business Research Methods (Bryman)", "Multivariate Data Analysis (Hair)"],
    courses: ["Coursera Research Methods", "PhD Methods Training", "SAGE Methods Masterclass"],
    youtube: ["Research Methods Lectures", "SPSS Tutorials", "SEM with AMOS"],
    websites: ["https://methods.sagepub.com/", "https://www.jstor.org/", "https://scholar.google.com/"]
  },
  "phdmgmt-entrepreneurship": {
    textbooks: ["Entrepreneurship (Shane)", "The Lean Startup (Ries)", "Business Model Generation (Osterwalder)"],
    courses: ["Coursera Entrepreneurship", "Stanford Entrepreneurship", "MIT Entrepreneurship"],
    youtube: ["Y Combinator Startup School", "How I Built This", "a16z Podcast"],
    websites: ["https://www.kauffman.org/", "https://www.ycombinator.com/library/", "https://www.inc.com/"]
  },

  // ═══ PhD Economics ═══════════════════════════════════════════════════════
  "phdecon-micro-theory": {
    textbooks: ["Microeconomic Theory (Mas-Colell)", "Game Theory (Fudenberg, Tirole)", "Mechanism Design (Nisan)"],
    courses: ["MIT Microeconomics", "Coursera Game Theory", "Stanford Micro Theory"],
    youtube: ["MIT OCW Microeconomics", "Yale Game Theory", "Economics Lectures"],
    websites: ["https://www.nber.org/papers", "https://www.aeaweb.org/journals", "https://econpapers.repec.org/"]
  },
  "phdecon-macro-theory": {
    textbooks: ["Advanced Macroeconomics (Romer)", "Recursive Methods (Ljungqvist)", "Dynamic Economics (Judd)"],
    courses: ["MIT Macroeconomics", "Coursera Macro Theory", "Stanford Macro"],
    youtube: ["MIT OCW Macroeconomics", "Yale Financial Markets", "VoxEU Videos"],
    websites: ["https://cepr.org/voxeu", "https://www.nber.org/", "https://www.imf.org/"]
  },
  "phdecon-econometrics": {
    textbooks: ["Econometric Analysis (Greene)", "Asymptotic Theory (White)", "Mostly Harmless Econometrics (Angrist)"],
    courses: ["MIT Econometrics", "Coursera Econometrics", "Stanford Econometrics"],
    youtube: ["MIT OCW Econometrics", "Ben Lambert Econometrics", "Stata Tutorials"],
    websites: ["https://www.sciencedirect.com/journal/journal-of-econometrics", "https://www.stata.com/", "https://www.r-project.org/"]
  },
  "phdecon-empirical": {
    textbooks: ["Mostly Harmless Econometrics (Angrist)", "Microeconometrics (Cameron, Trivedi)", "Introduction to Econometrics (Stock, Watson)"],
    courses: ["MIT Empirical Methods", "Coursera Causal Inference", "J-PAL Training"],
    youtube: ["MIT OCW Econometrics", "Causal Inference Lectures", "Stata Tutorials"],
    websites: ["https://www.povertyactionlab.org/", "https://www.aeaweb.org/journals", "https://www.stata.com/"]
  },

  // ═══ PhD Law ═════════════════════════════════════════════════════════════
  "phdlaw-legal-theory": {
    textbooks: ["The Concept of Law (Hart)", "Jurisprudence (Kelly)", "Law's Empire (Dworkin)"],
    courses: ["Coursera Legal Philosophy", "Oxford Legal Theory", "Harvard Legal Theory"],
    youtube: ["Oxford Legal Theory", "Legal Philosophy Lectures", "Law School Explained"],
    websites: ["https://academic.oup.com/", "https://www.jstor.org/", "https://papers.ssrn.com/"]
  },
  "phdlaw-comparative": {
    textbooks: ["Comparative Law (Zweigert, Kötz)", "An Introduction to Comparative Law (Zweigert)", "Comparative Legal Traditions (Glendon)"],
    courses: ["Coursera Comparative Law", "Oxford Comparative Law", "UNSW Comparative Law"],
    youtube: ["Comparative Law Lectures", "Legal Systems Explained", "UNCITRAL Videos"],
    websites: ["https://uncitral.un.org/", "https://www.trans-lex.org/", "https://www.ejcl.org/"]
  },
  "phdlaw-methods": {
    textbooks: ["Legal Research Methods (Mennell)", "Legal Writing (Garner)", "Scholarly Writing (Bartlett)"],
    courses: ["Coursera Legal Methods", "Legal Writing Course", "Oxford Legal Research"],
    youtube: ["Legal Writing Tips", "Academic Legal Writing", "Research Skills"],
    websites: ["https://papers.ssrn.com/", "https://www.law.ox.ac.uk/", "https://legalresearch.org/"]
  },
  "phdlaw-constitutional": {
    textbooks: ["Comparative Constitutional Law (Choudhry)", "Constitutional Law (Stone)", "The Oxford Handbook of Comparative Constitutional Law"],
    courses: ["Coursera Constitutional Law", "Oxford Constitutional Law", "Harvard Constitutional"],
    youtube: ["Constitutional Law Lectures", "Supreme Court Cases", "Legal Analysis"],
    websites: ["https://www.constituteproject.org/", "https://www.echr.coe.int/", "https://www.iuscompass.org/"]
  },

  // ═══ PhD Political Science ═══════════════════════════════════════════════
  "phdpsi-theory": {
    textbooks: ["International Relations Theories (Booth)", "After Anarchy (Wendt)", "Theory of International Politics (Waltz)"],
    courses: ["Coursera IR Theory", "Oxford IR Theory", "Yale IR"],
    youtube: ["E-International Relations", "IR Theory Lectures", "Geopolitics Explained"],
    websites: ["https://www.e-ir.info/", "https://www.cambridge.org/core/journals/international-organization", "https://isq.oxfordjournals.org/"]
  },
  "phdpsi-comparative": {
    textbooks: ["Comparative Politics (Gededs)", "Capitalism, Socialism, Democracy (Schumpeter)", "Why Nations Fail (Acemoglu)"],
    courses: ["Coursera Comparative Politics", "MIT Comparative Politics", "Harvard Comparative"],
    youtube: ["Comparative Politics Lectures", "Political Economy", "VoxDev"],
    websites: ["https://www.v-dem.net/", "https://www.cambridge.org/core/journals/ps-political-science-and-politics", "https://www.jstor.org/"]
  },
  "phdpsi-methods": {
    textbooks: ["Political Science Research Methods (Babbie)", "Causal Inference (Gertner)", "Mostly Harmless Econometrics (Angrist)"],
    courses: ["Coursera Political Methods", "MIT Political Science Methods", "ICPSR Summer Training"],
    youtube: ["Political Methods Lectures", "R for Political Science", "Data Science for Politics"],
    websites: ["https://www.icpsr.umich.edu/", "https://dataverse.harvard.edu/", "https://www.r-project.org/"]
  },
  "phdpsi-conflict": {
    textbooks: ["Why Nations Fail (Acemoglu)", "The Logic of Violence in Civil War (Kalyvas)", "Peace and Conflict Studies (Lederach)"],
    courses: ["Coursera Conflict Studies", "USIP Training", "Peace Research Methods"],
    youtube: ["USIP Lectures", "Conflict Analysis", "Peace Research"],
    websites: ["https://ucdp.uu.se/", "https://acleddata.com/", "https://www.usip.org/"]
  },

  // ═══ PhD English ═════════════════════════════════════════════════════════
  "phdeng-linguistics": {
    textbooks: ["Syntax: A Generative Introduction (Carnie)", "The Cambridge Encyclopedia of Language (Crystal)", "Language Files (Ohio State)"],
    courses: ["MIT Linguistics", "Coursera Linguistics", "Yale Linguistics"],
    youtube: ["MIT OCW Linguistics", "Linguistics Lectures", "Xidous Linguistics"],
    websites: ["https://linguistlist.org/", "https://www.eva.mpg.de/linguistics-and-evolutionary-anthropology/", "https://glottolog.org/"]
  },
  "phdeng-literary": {
    textbooks: ["The Cambridge Companion to Literary Theory", "Literary Theory (Eagleton)", "The Norton Anthology of Theory and Criticism"],
    courses: ["Coursera Literary Theory", "Yale Literature", "Oxford English Literature"],
    youtube: ["Literary Theory Lectures", "Oxford Literature", "Crash Course Literature"],
    websites: ["https://www.jstor.org/", "https://www.mla.org/", "https://www.cambridge.org/core/journals/new- Literary-history"]
  },
  "phdeng-methods": {
    textbooks: ["Research Methods in Linguistics (Litosseliti)", "Corpus Linguistics (McEnery)", "Doing Applied Linguistics (Grabe)"],
    courses: ["Coursera Research Methods", "Corpus Linguistics Training", "Applied Linguistics Methods"],
    youtube: ["Corpus Linguistics Tutorials", "Research Methods", "Linguistics Lectures"],
    websites: ["https://www.baal.org.uk/", "https://www.sketchengine.eu/", "https://antconc.org/"]
  },
  "phdeng-applied": {
    textbooks: ["Second Language Acquisition (Ellis)", "Language Policy (Spolsky)", "Sociolinguistics (Meyerhoff)"],
    courses: ["Coursera SLA", "Language Policy Course", "Applied Linguistics Methods"],
    youtube: ["SLA Lectures", "Language Policy Talks", "Applied Linguistics"],
    websites: ["https://academic.oup.com/applij", "https://www.baal.org.uk/", "https://www.castl-linguistics.usf.edu/"]
  },

  // ═══ PhD Psychology ══════════════════════════════════════════════════════
  "phdpsych-clinical": {
    textbooks: ["Clinical Psychology (Barkley)", "Abnormal Psychology (Comer)", "Clinical Psychology (Lilienfeld)"],
    courses: ["Coursera Clinical Psychology", "APA Training", "Yale Psychology"],
    youtube: ["APA Webinars", "Clinical Psychology Lectures", "PsychShow"],
    websites: ["https://www.apa.org/pubs/journals", "https://www.ncbi.nlm.nih.gov/pmc/", "https://www.psychiatry.org/"]
  },
  "phdpsych-neuro": {
    textbooks: ["Cognitive Neuroscience (Gazzaniga)", "The Cognitive Neurosciences (Gazzaniga)", "Principles of Cognitive Neuroscience (Purves)"],
    courses: ["MIT Neuroscience", "Coursera Cognitive Neuroscience", "Duke Neuroscience"],
    youtube: ["MIT OCW Neuroscience", "Neuroscience Lectures", "Neuro Transmissions"],
    websites: ["https://www.sfn.org/", "https://pubmed.ncbi.nlm.nih.gov/", "https://www.sciencedirect.com/journal/neuroimage"]
  },
  "phdpsych-methods": {
    textbooks: ["Designing and Reporting Experiments (Shadish)", "Statistical Methods (Howell)", "Structural Equation Modeling (Kline)"],
    courses: ["Coursera Advanced Statistics", "SEM Training", "Bayesian Statistics"],
    youtube: ["Statistics Lectures", "SEM Tutorials", "R for Psychology"],
    websites: ["https://www.apa.org/pubs/journals/pms", "https://www.r-project.org/", "https://www.quantpsy.org/"]
  },
  "phdpsych-social": {
    textbooks: ["Social Psychology (Aronson)", "Handbook of Social Psychology (Gilbert)", "Influence (Cialdini)"],
    courses: ["Coursera Social Psychology", "Yale Social Psychology", "Stanford Social Psychology"],
    youtube: ["Social Psychology Lectures", "TED Social Science", "Crash Course Psychology"],
    websites: ["https://www.spsp.org/", "https://www.jstor.org/", "https://guilfordjournals.com/journal/sp"]
  },

  // ═══ PhD Information Systems ═════════════════════════════════════════════
  "phdis-theory": {
    textbooks: ["Foundations of IS (Alter)", "Research in IS (Vogel)", "Management Information Systems (Laudon)"],
    courses: ["AIS e-Learning", "Coursera IS Research", "MIT IS"],
    youtube: ["AIS Webinars", "IS Research Methods", "Digital Transformation Talks"],
    websites: ["https://aisnet.org/", "https://misq.org/", "https://aisel.aisnet.org/"]
  },
  "phdis-analytics": {
    textbooks: ["Big Data Analytics (Wamba)", "Data Science for Business (Provost)", "Python for Data Analysis (McKinney)"],
    courses: ["Coursera Data Science", "edX Big Data", "MIT Analytics"],
    youtube: ["Data Science Tutorials", "Python Data Analysis", "Machine Learning Lectures"],
    websites: ["https://www.kaggle.com/", "https://bigdata.ieee.org/", "https://www.analyticsvidhya.com/"]
  },
  "phdis-methods": {
    textbooks: ["Research Methods in IS (Myers)", "Doing Research in IS (Trauth)"],
    courses: ["AIS Research Methods", "Coursera IS Research", "PhD Methods Training"],
    youtube: ["IS Research Methods", "Design Science Research", "Survey Methods"],
    websites: ["https://aisnet.org/", "https://aisel.aisnet.org/", "https://www.jstor.org/"]
  },
  "phdis-digital": {
    textbooks: ["Digital Transformation (Vial)", "Platform Revolution (Parker)", "Machine, Platform, Crowd (McAfee)"],
    courses: ["Coursera Digital Transformation", "MIT Digital", "Stanford Platform"],
    youtube: ["Digital Transformation Talks", "Platform Economy", "AI in Business"],
    websites: ["https://hbr.org/", "https://www.mckinsey.com/", "https://www.weforum.org/"]
  },

  // ═══ PhD Medical Sciences ════════════════════════════════════════════════
  "phdmed-biomedical": {
    textbooks: ["Molecular Medicine (Varki)", "Robbins Pathology", "Goodman & Gilman's Pharmacology"],
    courses: ["Coursera Biomedical Research", "MIT Biomedical", "edX Genomic Medicine"],
    youtube: ["Biomedical Research Lectures", "Pathoma", "Ninja Nerd Science"],
    websites: ["https://pubmed.ncbi.nlm.nih.gov/", "https://clinicaltrials.gov/", "https://www.nejm.org/"]
  },
  "phdmed-pharmacology": {
    textbooks: ["Goodman & Gilman's", "Clinical Pharmacology (Rowland)", "Pharmacokinetics (Gibaldi)"],
    courses: ["Coursera Pharmacology", "MIT Pharmacology", "edX Drug Development"],
    youtube: ["Pharmacology Lectures", "Khan Academy Medicine", "Drug Development Explained"],
    websites: ["https://www.fda.gov/drugs", "https://www.drugs.com/", "https://www.european-medicines.europa.eu/"]
  },
  "phdmed-methods": {
    textbooks: ["Clinical Epidemiology (Fletcher)", "Medical Statistics (Bland)", "How to Read a Paper (Greenhalgh)"],
    courses: ["Coursera Clinical Trials", "Cochrane Training", "NIH Research Methods"],
    youtube: ["Cochrane Tutorials", "Medical Statistics", "EBM Lectures"],
    websites: ["https://www.cochrane.org/", "https://www.nhs.uk/", "https://www.nejm.org/"]
  },
  "phdmed-public-health": {
    textbooks: ["Public Health (Beaglehole)", "Epidemiology (Gordis)", "Health Policy (Buse)"],
    courses: ["Coursera Public Health", "Johns Hopkins SPH", "WHO Training"],
    youtube: ["Public Health Lectures", "Epidemiology Tutorials", "WHO Videos"],
    websites: ["https://www.who.int/", "https://www.cdc.gov/", "https://www.thelancet.com/journals/lanpub"]
  },

  // ═══ PhD Film Making ═════════════════════════════════════════════════════
  "phdfilm-theory": {
    textbooks: ["Film Theory: An Introduction (Bordwell)", "Film Art (Bordwell, Thompson)", "The Oxford History of World Cinema"],
    courses: ["Coursera Film Studies", "Harvard Film Studies", "AFI Conservatory"],
    youtube: ["Every Frame a Painting", "Lessons from the Screenplay", "Nerdwriter1"],
    websites: ["https://www.bfi.org.uk/sight-and-sound", "https://www.rogerebert.com/", "https://filmstudies.com/"]
  },
  "phdfilm-practice": {
    textbooks: ["Film Directing Shot by Shot (Katz)", "Cinematography (Brown)", "In the Blink of an Eye (Murch)"],
    courses: ["MasterClass Filmmaking", "Coursera Film Production", "NYU Tisch"],
    youtube: ["Film Riot", "Peter McKinnon", "Every Frame a Painting"],
    websites: ["https://www.nofilmschool.com/", "https://www.studiobinder.com/", "https://www.blackmagicdesign.com/"]
  },
  "phdfilm-screenwriting": {
    textbooks: ["Story (McKee)", "Save the Cat (Snyder)", "The Anatomy of Story (Truby)"],
    courses: ["MasterClass Screenwriting", "Coursera Screenwriting", "UCLA Screenwriting"],
    youtube: ["Lessons from the Screenplay", "Screenwriting Tips", "Film Courage"],
    websites: ["https://blcklst.com/", "https://www.screenwriting.io/", "https://www.wga.org/"]
  },
  "phdfilm-research": {
    textbooks: ["Research Methods for Film Studies (Beardsell)", "Film Study (Wilson),", "The Film Studies Reader"],
    courses: ["Coursera Film Research", "Film Studies Methods", "Academic Film Studies"],
    youtube: ["Film Studies Lectures", "Academic Film Analysis", "Documentary Methods"],
    websites: ["https://www.euppublishing.com/journal/fss", "https://www.jstor.org/", "https://www.bfi.org.uk/"]
  },

  // ═══ PhD Global Studies ══════════════════════════════════════════════════
  "phdglobal-governance": {
    textbooks: ["Global Governance (Held, McGrew)", "The Globalization of World Politics (Baylis)", "Governing the World (Ikenberry)"],
    courses: ["Coursera Global Governance", "Oxford Global Governance", "Geneva Graduate Institute"],
    youtube: ["WEF Lectures", "UN Videos", "Global Governance Talks"],
    websites: ["https://sdgs.un.org/", "https://www.un.org/", "https://www.weforum.org/"]
  },
  "phdglobal-human-rights": {
    textbooks: ["International Human Rights Law (Moeckli)", "Human Rights: An Interdisciplinary Approach (Goodhart)", "The Idea of Human Rights (Beitz)"],
    courses: ["Coursera Human Rights", "Oxford Human Rights", "Geneva Academy"],
    youtube: ["OHCHR Videos", "Human Rights Lectures", "TED Human Rights"],
    websites: ["https://www.ohchr.org/", "https://www.hrw.org/", "https://www.escr-net.org/"]
  },
  "phdglobal-methods": {
    textbooks: ["Interdisciplinary Research (Repoo)", "Research Design (Creswell)", "Mixed Methods (Tashakkori)"],
    courses: ["Coursera Research Methods", "Global Studies Methods", "Participatory Research"],
    youtube: ["Research Methods Lectures", "Mixed Methods Tutorials", "Participatory Research"],
    websites: ["https://methods.sagepub.com/", "https://www.un.org/", "https://www.undp.org/"]
  },
  "phdglobal-sustainability": {
    textbooks: ["Sustainable Development (Sachs)", "Our Common Future (Brundtland)", "Doughnut Economics (Raworth)"],
    courses: ["Coursera Sustainability", "SDG Academy", "edX Climate Change"],
    youtube: ["SDG Academy Lectures", "UN Sustainability", "TED Sustainability"],
    websites: ["https://sdg.iisd.org/", "https://www.un.org/sustainabledevelopment/", "https://www.ipcc.ch/"]
  },

  // ═══ PhD Education & Communication ═══════════════════════════════════════
  "phdedu-theory": {
    textbooks: ["Theories of Learning (Sfard)", "Pedagogy of the Oppressed (Freire)", "Curriculum Theory (Schubert)"],
    courses: ["Coursera Education Theory", "Harvard Education", "MIT Education"],
    youtube: ["Education Theory Lectures", "TED Education", "Crash Course Education"],
    websites: ["https://eric.ed.gov/", "https://www.aera.net/", "https://www.oecd.org/education/"]
  },
  "phdedu-communication": {
    textbooks: ["Communication Theory (Craig)", "Media and Society (O'Shaughnessy)", "The Media Equation (Reeves, Nass)"],
    courses: ["Coursera Communication Studies", "ICA Summer School", "MIT Media Lab"],
    youtube: ["ICA Webinars", "Communication Theory Lectures", "TED Communication"],
    websites: ["https://www.icahdq.org/", "https://www.natcom.org/", "https://journals.sagepub.com/home/jmq"]
  },
  "phdedu-methods": {
    textbooks: ["Research Methods in Education (Cohen)", "Doing Qualitative Research (Brewer)", "Mixed Methods (Tashakkori)"],
    courses: ["Coursera Research Methods", "AERA Methods Training", "SAGE Methods Masterclass"],
    youtube: ["Research Methods Lectures", "Qualitative Methods", "R for Education"],
    websites: ["https://methods.sagepub.com/", "https://www.aera.net/", "https://eric.ed.gov/"]
  },
  "phdedu-digital": {
    textbooks: ["E-Learning by Design (Horton)", "Digital Learning (Siemens)", "The Digital University (Selwyn)"],
    courses: ["Coursera E-Learning Design", "MIT Media Lab", "edX Digital Education"],
    youtube: ["E-Learning Tutorials", "EdTech Lectures", "Digital Education Talks"],
    websites: ["https://www.educause.edu/", "https://www.iste.org/", "https://www.ookul.com/"]
  }
};
