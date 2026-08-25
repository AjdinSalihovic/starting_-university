// ═══════════════════════════════════════════════════════════════════════════════
// PhD Programs — Educational Guides
// ═══════════════════════════════════════════════════════════════════════════════

export const PHD_EDUCATIONAL_GUIDE = {
  // ─── PhD CS ──────────────────────────────────────────────────────────────
  "phdcs-advanced-theory": {
    overview: "This course provides advanced theoretical foundations in computer science, covering computational complexity, formal methods, and algorithmic theory.",
    studyApproach: "Work through proofs systematically. Start with definitions, understand theorems, then practice with problem sets. Read original papers for context.",
    keyStrategies: ["Master proof techniques before tackling complex theorems", "Create a complexity zoo — catalog complexity classes and their relationships", "Implement algorithms to deepen theoretical understanding", "Study with peers — explaining concepts solidifies understanding"],
    recommendedSchedule: "3-4 hours daily: 1.5h lectures/reading, 1h problem sets, 1h reading papers, 0.5h review",
    commonMistakes: ["Skipping foundational material", "Memorizing without understanding", "Not practicing proofs", "Isolating from research community"],
    successTips: "Attend research seminars and reading groups. Start thinking about your dissertation topic early. Build relationships with faculty."
  },
  "phdcs-ml-theory": {
    overview: "Advanced machine learning theory covers statistical learning theory, optimization, and generalization in modern ML systems.",
    studyApproach: "Balance mathematical theory with practical experimentation. Work through learning theory proofs, then verify intuitions with simulations.",
    keyStrategies: ["Derive generalization bounds by hand", "Implement toy examples to build intuition", "Read recent ML papers to see theory in action", "Discuss with the ML research group regularly"],
    recommendedSchedule: "4-5 hours daily: 2h theory/reading, 1h problem sets, 1-2h coding experiments",
    commonMistakes: ["Theory without practice", "Ignoring optimization details", "Not connecting theory to applications"],
    successTips: "Join an ML reading group. Attend NeurIPS/ICML. Reproduce papers to build research skills."
  },
  "phdcs-research-methods": {
    overview: "Research methodology specific to computer science — experimental design, benchmarking, and reproducibility.",
    studyApproach: "Learn by doing — design your own experiments, reproduce published results, and write research proposals.",
    keyStrategies: ["Practice reproducing results from published papers", "Learn statistical testing for CS experiments", "Study experimental design for your subfield", "Write a research proposal for your dissertation"],
    recommendedSchedule: "2-3 hours daily: 1h reading, 1h writing, 1h experimental practice",
    commonMistakes: ["Poor experimental methodology", "Not ensuring reproducibility", "Weak research proposals"],
    successTips: "Start writing your dissertation proposal early. Learn LaTeX. Set up a personal website for your research."
  },
  "phdcs-distributed": {
    overview: "Advanced distributed systems — consensus protocols, fault tolerance, and large-scale system design.",
    studyApproach: "Read the foundational papers (Paxos, Raft, etc.) carefully, then implement consensus protocols to solidify understanding.",
    keyStrategies: ["Read the original Paxos paper and understand it", "Implement a consensus protocol from scratch", "Study real distributed systems failures", "Use MIT 6.824 labs for hands-on practice"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading papers, 1.5h coding labs, 1h discussion",
    commonMistakes: ["Not understanding edge cases in distributed systems", "Ignoring fault tolerance scenarios", "Not testing with real network conditions"],
    successTips: "Build a distributed system project. Study real outages and their root causes."
  },

  // ─── PhD EEE ─────────────────────────────────────────────────────────────
  "phdeee-power-theory": {
    overview: "Advanced power systems theory — stability analysis, smart grids, and renewable integration.",
    studyApproach: "Combine analytical methods with simulation. Use MATLAB/Simulink to verify theoretical results.",
    keyStrategies: ["Master power flow and stability analysis", "Simulate power systems with MATLAB/Simulink", "Study real smart grid implementations", "Read IEEE Transactions on Power Systems"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h simulation, 1h paper reading",
    commonMistakes: ["Theory without simulation", "Ignoring real-world constraints", "Not studying actual grid data"],
    successTips: "Study real power system data. Attend IEEE Power & Energy conferences."
  },
  "phdeee-robotics-theory": {
    overview: "Advanced robotics — dynamics, motion planning, SLAM, and autonomous systems.",
    studyApproach: "Implement algorithms on real or simulated robots. Math is essential but hands-on practice builds intuition.",
    keyStrategies: ["Implement SLAM from scratch or with ROS", "Study robot dynamics mathematically", "Read ICRA/IROS papers regularly", "Build a robot project"],
    recommendedSchedule: "4-5 hours daily: 1.5h theory, 2h implementation, 1.5h paper reading",
    commonMistakes: ["Ignoring real-world noise and uncertainty", "Not testing on real hardware", "Over-engineering solutions"],
    successTips: "Participate in robotics competitions. Attend ICRA/IROS. Build a portfolio of robot projects."
  },
  "phdeee-methods": {
    overview: "Research methodology for engineering — experimental design, simulation, and validation.",
    studyApproach: "Design your dissertation experiment in this course. Focus on statistical rigor and validation.",
    keyStrategies: ["Design your dissertation experiment now", "Learn statistical analysis tools", "Study validation and verification methods", "Practice writing research proposals"],
    recommendedSchedule: "2-3 hours daily: 1h methods reading, 1h experiment design, 1h writing",
    commonMistakes: ["Poor experimental controls", "Ignoring measurement uncertainty", "Weak validation"],
    successTips: "Complete your dissertation proposal. Learn measurement uncertainty analysis."
  },
  "phdeee-signal": {
    overview: "Advanced signal processing — statistical methods, compressive sensing, and deep learning for signals.",
    studyApproach: "Derive signal processing algorithms mathematically, then implement them in MATLAB.",
    keyStrategies: ["Derive key algorithms by hand", "Implement in MATLAB/Python", "Read foundational DSP papers", "Study applications in your research area"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h implementation, 1h reading",
    commonMistakes: ["Not understanding the math deeply", "Ignoring practical signal characteristics", "Not validating with real data"],
    successTips: "Apply signal processing to your research problem. Read IEEE Signal Processing Magazine."
  },

  // ─── PhD Mechanical Engineering ──────────────────────────────────────────
  "phdmech-advanced-mechanics": {
    overview: "Advanced mechanics — continuum mechanics, fracture mechanics, and computational methods.",
    studyApproach: "Combine analytical derivations with FEM simulations. Theory informs simulation, simulation validates theory.",
    keyStrategies: ["Work through continuum mechanics derivations", "Implement FEM simulations in ANSYS/Abaqus", "Study real failure case analyses", "Read Mechanics of Materials and International Journal of Fracture"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h FEM practice, 1h paper reading",
    commonMistakes: ["Not understanding tensor mathematics", "Blindly trusting FEM results", "Ignoring boundary conditions"],
    successTips: "Apply advanced mechanics to a real engineering problem. Attend ASME conferences."
  },
  "phdmech-thermal": {
    overview: "Advanced thermal-fluid sciences — turbulence, multiphase flow, and CFD.",
    studyApproach: "Learn CFD tools (OpenFOAM/ANSYS Fluent) alongside turbulence theory. Simulate real flows to build intuition.",
    keyStrategies: ["Master turbulence models (RANS, LES, DNS)", "Learn OpenFOAM or ANSYS Fluent", "Validate CFD against experimental data", "Study real-world thermal-fluid problems"],
    recommendedSchedule: "4-5 hours daily: 1.5h theory, 2h CFD simulation, 1.5h reading",
    commonMistakes: ["Not understanding turbulence physics", "Using CFD without validation", "Ignoring mesh quality"],
    successTips: "Simulate a real engineering flow problem. Study experimental validation techniques."
  },
  "phdmech-methods": {
    overview: "Research methodology for mechanical engineering — experimental design, simulation, and validation.",
    studyApproach: "Design your dissertation experiment and learn validation methods. Focus on measurement uncertainty.",
    keyStrategies: ["Design your dissertation experiment", "Learn measurement uncertainty analysis", "Practice with DOE (Design of Experiments)", "Study validation and verification methods"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h experiment design, 1h writing",
    commonMistakes: ["Not quantifying measurement uncertainty", "Poor experimental design", "Weak validation"],
    successTips: "Complete your dissertation proposal. Learn V&V (Verification and Validation) methods."
  },
  "phdmech-manufacturing": {
    overview: "Advanced manufacturing — additive manufacturing, precision manufacturing, and Industry 4.0.",
    studyApproach: "Combine theory with hands-on manufacturing experience. Visit manufacturing facilities if possible.",
    keyStrategies: ["Study cutting-edge AM research", "Learn about process-parameter relationships", "Attend CIRP conferences", "Collaborate with manufacturing industry"],
    recommendedSchedule: "3-4 hours daily: 1.5h literature, 1.5h lab/simulation, 1h paper reading",
    commonMistakes: ["Ignoring real manufacturing constraints", "Not considering scalability", "Ignoring sustainability"],
    successTips: "Partner with a manufacturing company for your research. Attend CIRP and CPEC conferences."
  },

  // ─── PhD Industrial Engineering ──────────────────────────────────────────
  "phdind-optimization": {
    overview: "Advanced optimization theory — linear, integer, nonlinear, and stochastic optimization.",
    studyApproach: "Work through optimization derivations and implement solvers. Use real problems to understand practical challenges.",
    keyStrategies: ["Derive simplex and interior point methods", "Implement solvers with COIN-OR or Gurobi", "Apply to real scheduling/logistics problems", "Study convex optimization deeply"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory/derivations, 1.5h implementation, 1h application",
    commonMistakes: ["Not understanding duality deeply", "Ignoring problem structure", "Not scaling to real problems"],
    successTips: "Apply optimization to a real industrial problem. Learn Gurobi or CPLEX."
  },
  "phdind-systems": {
    overview: "Systems engineering theory — complex systems modeling, decision analysis, and reliability.",
    studyApproach: "Apply systems thinking to complex problems. Use simulation and modeling to understand system behavior.",
    keyStrategies: ["Learn systems dynamics modeling", "Practice MCDA/AHP methods", "Study complex systems case studies", "Build simulation models"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h modeling, 1h reading",
    commonMistakes: ["Ignoring emergent system behavior", "Over-simplifying complex systems", "Not considering stakeholder perspectives"],
    successTips: "Apply systems thinking to a real complex problem. Attend INCOSE conferences."
  },
  "phdind-methods": {
    overview: "Research methods for IE — simulation, experimentation, and data-driven approaches.",
    studyApproach: "Design your dissertation study and learn simulation tools.",
    keyStrategies: ["Design your dissertation study", "Learn Arena or AnyLogic simulation", "Practice Design of Experiments", "Study data-driven optimization methods"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h simulation, 1h proposal writing",
    commonMistakes: ["Poor simulation validation", "Ignoring real system variability", "Weak experimental design"],
    successTips: "Complete your dissertation proposal. Learn simulation software."
  },
  "phdind-quality": {
    overview: "Advanced quality engineering — SPC theory, Six Sigma research, and reliability.",
    studyApproach: "Apply quality methods to real manufacturing/service data.",
    keyStrategies: ["Study SPC theory deeply", "Analyze real manufacturing quality data", "Learn reliability analysis methods", "Apply Six Sigma DMAIC to real problems"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h data analysis, 1h reading",
    commonMistakes: ["Ignoring process variation", "Not understanding control chart theory", "Applying Six Sigma without understanding context"],
    successTips: "Partner with a quality-focused organization. Attend ASQ conferences."
  },

  // ─── PhD Civil Engineering ───────────────────────────────────────────────
  "phdcivil-structural": {
    overview: "Advanced structural analysis — nonlinear methods, seismic engineering, and structural dynamics.",
    studyApproach: "Combine analytical methods with FEM simulation. Study seismic codes alongside research papers.",
    keyStrategies: ["Master structural dynamics theory", "Use OpenSees or ANSYS for simulation", "Study seismic design codes", "Read earthquake engineering papers"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h FEM, 1h paper reading",
    commonMistakes: ["Ignoring nonlinear behavior", "Not considering soil-structure interaction", "Using FEM without validation"],
    successTips: "Analyze a real structure for seismic vulnerability. Attend PEER seminars."
  },
  "phdcivil-geotech": {
    overview: "Advanced geotechnical engineering — soil mechanics, foundations, and earthquake geotechnics.",
    studyApproach: "Combine theoretical soil mechanics with numerical modeling (PLAXIS).",
    keyStrategies: ["Master advanced soil constitutive models", "Learn PLAXIS or FLAC", "Study real geotechnical failures", "Analyze field monitoring data"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h numerical modeling, 1h reading",
    commonMistakes: ["Ignoring soil heterogeneity", "Not considering drainage conditions", "Over-relying on numerical models"],
    successTips: "Study real geotechnical projects in Bosnia. Attend ISSMGE conferences."
  },
  "phdcivil-methods": {
    overview: "Research methods for civil engineering — field testing, lab experiments, and numerical simulation.",
    studyApproach: "Design your dissertation experiment and learn validation methods.",
    keyStrategies: ["Design your dissertation study", "Learn field testing methods", "Practice with numerical validation", "Study sustainability assessment methods"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h experiment design, 1h writing",
    commonMistakes: ["Poor field test design", "Ignoring measurement variability", "Weak validation protocols"],
    successTips: "Complete your dissertation proposal. Learn field testing equipment."
  },
  "phdcivil-sustainable": {
    overview: "Sustainable construction — green building, LCA, and resilient infrastructure.",
    studyApproach: "Study green building standards and LCA tools. Apply sustainability assessment to real projects.",
    keyStrategies: ["Learn LCA tools (SimaPro, GaBi)", "Study green building certifications (LEED, BREEAM)", "Apply sustainability to construction projects", "Read sustainability journals"],
    recommendedSchedule: "3-4 hours daily: 1.5h theory, 1.5h LCA/assessment, 1h reading",
    commonMistakes: ["Ignoring life-cycle perspective", "Greenwashing without real impact", "Not considering local context"],
    successTips: "Conduct an LCA of a real construction project. Attend GreenBuild conferences."
  },

  // ─── PhD Genetics & Bioengineering ───────────────────────────────────────
  "phdbio-genomics": {
    overview: "Advanced genomics — NGS, single-cell genomics, epigenomics, and functional genomics.",
    studyApproach: "Analyze real NGS datasets using bioinformatics tools. Combine computational and experimental approaches.",
    keyStrategies: ["Learn NGS analysis pipelines (BWA, GATK, DESeq2)", "Analyze single-cell datasets", "Read landmark genomics papers", "Use public databases (GEO, TCGA)"],
    recommendedSchedule: "4-5 hours daily: 2h data analysis, 1.5h reading, 1.5h wet lab if applicable",
    commonMistakes: ["Not understanding sequencing technologies", "Ignoring batch effects", "Not validating computationally predicted results"],
    successTips: "Analyze a public genomics dataset. Attend ASHG or ESHG conferences."
  },
  "phdbio-molecular": {
    overview: "Advanced molecular biology — gene regulation, epigenetics, and synthetic biology.",
    studyApproach: "Combine molecular techniques with computational analysis. Stay current with rapidly evolving field.",
    keyStrategies: ["Master CRISPR techniques", "Study epigenetic mechanisms", "Read Cell and Nature papers weekly", "Practice molecular cloning"],
    recommendedSchedule: "4-5 hours daily: 2h lab work, 1.5h reading, 1.5h analysis",
    commonMistakes: ["Not controlling experiments properly", "Ignoring technical replicates", "Over-interpreting small effect sizes"],
    successTips: "Conduct original molecular biology experiments. Attend ASCB conferences."
  },
  "phdbio-methods": {
    overview: "Biomedical research methods — experimental design, biostatistics, and ethics.",
    studyApproach: "Complete ethics training and master biostatistics. Design your dissertation study.",
    keyStrategies: ["Complete CITI ethics training", "Master biostatistics with R/Bioconductor", "Design your dissertation experiments", "Study reproducibility best practices"],
    recommendedSchedule: "2-3 hours daily: 1h statistics, 1h ethics/methods, 1h proposal writing",
    commonMistakes: ["Skipping ethics training", "Poor experimental controls", "Not considering statistical power"],
    successTips: "Complete your dissertation proposal. Learn R for biostatistics."
  },
  "phdbio-biotech": {
    overview: "Advanced biotechnology — gene therapy, cell therapy, and biopharmaceuticals.",
    studyApproach: "Study the biopharmaceutical industry pipeline. Follow clinical trials and FDA approvals.",
    keyStrategies: ["Study gene therapy delivery systems", "Follow clinical trial databases (ClinicalTrials.gov)", "Read FDA approval letters", "Attend bioindustry conferences"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h research, 1h industry news",
    commonMistakes: ["Ignoring regulatory requirements", "Not understanding manufacturing challenges", "Overlooking safety considerations"],
    successTips: "Follow a biotech product from discovery to market. Attend BIO conferences."
  },

  // ─── PhD Management & Business ──────────────────────────────────────────
  "phdmgmt-strategic": {
    overview: "Strategic management theory — RBV, dynamic capabilities, and competitive dynamics.",
    studyApproach: "Read foundational strategy papers and apply theories to real firms.",
    keyStrategies: ["Read key papers in Strategic Management Journal", "Apply theories to real company cases", "Develop your theoretical framework early", "Join strategy research groups"],
    recommendedSchedule: "3-4 hours daily: 2h reading, 1h writing, 1h analysis",
    commonMistakes: ["Not grounding research in existing theory", "Overgeneralizing from single cases", "Ignoring competing theoretical explanations"],
    successTips: "Present at AOM conferences. Develop your theoretical framework early."
  },
  "phdmgmt-org-behavior": {
    overview: "Organizational behavior — leadership, teams, and organizational culture.",
    studyApproach: "Design survey experiments and analyze organizational data.",
    keyStrategies: ["Learn SEM with AMOS/LISREL", "Design survey experiments", "Analyze organizational data", "Read AMJ and ASQ papers"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h data analysis, 1h writing",
    commonMistakes: ["Poor survey design", "Ignoring common method bias", "Not establishing construct validity"],
    successTips: "Design a rigorous OB study. Attend AOM conferences."
  },
  "phdmgmt-methods": {
    overview: "Business research methods — quantitative, qualitative, and mixed methods.",
    studyApproach: "Master both quantitative and qualitative methods. Design your dissertation study.",
    keyStrategies: ["Learn SEM and multilevel modeling", "Practice qualitative coding", "Design mixed methods study", "Complete research proposal"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h practice, 1h proposal writing",
    commonMistakes: ["Choosing methods without understanding trade-offs", "Poor qualitative coding", "Ignoring validity threats"],
    successTips: "Complete your dissertation proposal. Learn both quantitative and qualitative tools."
  },
  "phdmgmt-entrepreneurship": {
    overview: "Entrepreneurship and innovation — opportunity recognition, venture creation, and innovation management.",
    studyApproach: "Study entrepreneurial ecosystems and innovation processes. Analyze real ventures.",
    keyStrategies: ["Study entrepreneurial ecosystems", "Analyze startup case studies", "Read entrepreneurship journals", "Network with entrepreneurs"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h case analysis, 1h writing",
    commonMistakes: ["Generalizing from survivorship bias", "Ignoring failure cases", "Not considering context"],
    successTips: "Study entrepreneurship in the BiH context. Attend entrepreneurship conferences."
  },

  // ─── PhD Economics ──────────────────────────────────────────────────────
  "phdecon-micro-theory": {
    overview: "Advanced microeconomic theory — game theory, mechanism design, and information economics.",
    studyApproach: "Work through all problem sets exhaustively. Read original papers for mechanism design and game theory.",
    keyStrategies: ["Derive all key results by hand", "Read original mechanism design papers", "Discuss with other PhD students", "Apply theory to policy questions"],
    recommendedSchedule: "4-5 hours daily: 2h theory/derivations, 1.5h problem sets, 1.5h reading",
    commonMistakes: ["Not understanding mathematical foundations", "Skipping problem sets", "Not connecting theory to applications"],
    successTips: "Master the math first. Read AER and Econometrica regularly."
  },
  "phdecon-macro-theory": {
    overview: "Advanced macroeconomic theory — dynamic models, growth, and monetary economics.",
    studyApproach: "Work through macro models with Dynare. Derive key results mathematically.",
    keyStrategies: ["Learn Dynare for solving DSGE models", "Derive macro models mathematically", "Read AER and QJE macro papers", "Study policy implications"],
    recommendedSchedule: "4-5 hours daily: 2h theory/derivations, 1.5h Dynare practice, 1.5h reading",
    commonMistakes: ["Not understanding the micro foundations", "Ignoring expectations formation", "Not calibrating models to data"],
    successTips: "Learn Dynare. Read VoxEU for policy discussions."
  },
  "phdecon-econometrics": {
    overview: "Theoretical econometrics — asymptotic theory, GMM, and advanced estimation methods.",
    studyApproach: "Derive estimator properties mathematically. Practice with real datasets.",
    keyStrategies: ["Derive asymptotic properties of estimators", "Implement GMM in Stata/R", "Read Econometrica regularly", "Practice with real economic data"],
    recommendedSchedule: "4-5 hours daily: 2h theory/derivations, 2h empirical practice, 1h reading",
    commonMistakes: ["Not understanding the math behind estimators", "Not checking identification conditions", "Ignoring robustness"],
    successTips: "Master Stata/R. Read Econometrica and Journal of Econometrics."
  },
  "phdecon-empirical": {
    overview: "Empirical microeconomics — causal inference, program evaluation, and applied research.",
    studyApproach: "Replicate published empirical papers. Apply causal inference methods to real policy questions.",
    keyStrategies: ["Replicate published DiD/RDD papers", "Apply IV, DiD, RDD to real data", "Study policy evaluations", "Read AER and QJE applied papers"],
    recommendedSchedule: "4-5 hours daily: 1h methods, 2h data analysis, 1.5h reading",
    commonMistakes: ["Ignoring identification assumptions", "Not testing for parallel trends (DiD)", "P-hacking"],
    successTips: "Replicate 3-5 published papers. Attend NBER and J-PAL workshops."
  },

  // ─── PhD Legal Sciences ──────────────────────────────────────────────────
  "phdlaw-legal-theory": {
    overview: "Legal theory and jurisprudence — philosophy of law, legal positivism, and critical legal studies.",
    studyApproach: "Read primary legal theorists and apply theory to contemporary legal issues.",
    keyStrategies: ["Read primary theorists (Hart, Dworkin, Fuller)", "Apply theory to BiH legal issues", "Engage with contemporary legal philosophy", "Develop your theoretical framework"],
    recommendedSchedule: "3-4 hours daily: 2h reading, 1h writing, 1h discussion",
    commonMistakes: ["Not reading primary sources", "Applying theory without understanding context", "Ignoring competing theories"],
    successTips: "Develop your theoretical framework early. Read Oxford Journal of Legal Studies."
  },
  "phdlaw-comparative": {
    overview: "Comparative law research — methodology, legal systems, and legal transplants.",
    studyApproach: "Compare legal systems using functional equivalence. Study legal reform processes.",
    keyStrategies: ["Master comparative methodology", "Compare legal systems across countries", "Study BiH legal reform challenges", "Read comparative law journals"],
    recommendedSchedule: "3-4 hours daily: 2h comparative analysis, 1h writing, 1h reading",
    commonMistakes: ["Comparing without functional equivalence", "Ignoring social context of law", "Surface-level comparisons"],
    successTips: "Compare BiH law with German and English law. Attend IVR conferences."
  },
  "phdlaw-methods": {
    overview: "Legal research methodology — doctrinal, empirical, and comparative approaches.",
    studyApproach: "Design your dissertation methodology. Learn both doctrinal and empirical approaches.",
    keyStrategies: ["Design your dissertation methodology", "Learn empirical legal methods", "Practice legal writing and citation", "Study research ethics"],
    recommendedSchedule: "2-3 hours daily: 1h methodology, 1h proposal, 1h writing practice",
    commonMistakes: ["Not grounding research in methodology", "Poor legal citation", "Ignoring empirical possibilities"],
    successTips: "Complete your dissertation proposal. Learn empirical legal methods."
  },
  "phdlaw-constitutional": {
    overview: "Constitutional law and governance — comparative constitutional law and reform.",
    studyApproach: "Study constitutional reform in BiH and compare with other post-conflict states.",
    keyStrategies: ["Analyze BiH constitutional challenges", "Compare constitutional courts", "Study post-conflict constitutional design", "Read constitutional law journals"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h comparative analysis, 1h writing",
    commonMistakes: ["Ignoring political context of constitutional law", "Not considering enforcement mechanisms", "Comparing without context"],
    successTips: "Study the Dayton Agreement's constitutional legacy. Attend constitutional law conferences."
  },

  // ─── PhD Political Science & IR ──────────────────────────────────────────
  "phdpsi-theory": {
    overview: "Advanced IR theory — neoliberal institutionalism, constructivism, and global governance.",
    studyApproach: "Read primary theorists and apply theories to current global events.",
    keyStrategies: ["Read Wendt, Keohane, and Waltz carefully", "Apply theories to current IR events", "Develop theoretical framework", "Join IR research groups"],
    recommendedSchedule: "3-4 hours daily: 2h reading, 1h writing, 1h analysis",
    commonMistakes: ["Not engaging with multiple theories", "Applying theory without evidence", "Ignoring historical context"],
    successTips: "Develop your theoretical framework. Attend ISA and ISA conferences."
  },
  "phdpsi-comparative": {
    overview: "Comparative politics — democratization, institutional design, and political economy.",
    studyApproach: "Apply comparative methods to real political cases. Use quantitative and qualitative approaches.",
    keyStrategies: ["Apply comparative methods to real cases", "Use V-Dem and other datasets", "Study BiH politics comparatively", "Read APSR and Comparative Politics"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h analysis, 1h writing",
    commonMistakes: ["Not enough cases for comparison", "Ignoring institutional context", "Overgeneralizing"],
    successTips: "Compare BiH with other post-conflict states. Attend MPSA and APSA conferences."
  },
  "phdpsi-methods": {
    overview: "Political science research methods — quantitative, qualitative, and mixed methods.",
    studyApproach: "Master both quantitative and qualitative methods. Design your dissertation study.",
    keyStrategies: ["Learn R/Stata for quantitative analysis", "Practice process tracing", "Design your dissertation study", "Study causal inference methods"],
    recommendedSchedule: "3-4 hours daily: 1.5h methods, 1.5h practice, 1h proposal writing",
    commonMistakes: ["Choosing methods without understanding trade-offs", "Not ensuring identification", "Ignoring validity threats"],
    successTips: "Complete your dissertation proposal. Learn both R/Stata and qualitative methods."
  },
  "phdpsi-conflict": {
    overview: "Conflict and peace research — causes of conflict, peacekeeping, and security studies.",
    studyApproach: "Use conflict datasets (UCDP, ACLED) and case studies to study conflict processes.",
    keyStrategies: ["Analyze conflict data with UCDP/ACLED", "Study conflict cases deeply", "Use quantitative and qualitative methods", "Read Journal of Peace Research"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h data analysis, 1h writing",
    commonMistakes: ["Ignoring local context", "Over-relying on quantitative methods", "Not engaging with practitioners"],
    successTips: "Study the Dayton Agreement and its aftermath. Attend Peace Research Institute conferences."
  },

  // ─── PhD English Language & Literature ────────────────────────────────────
  "phdeng-linguistics": {
    overview: "Doctoral linguistics — advanced phonology, syntax, semantics, and sociolinguistics.",
    studyApproach: "Analyze real language data using linguistic theory. Read primary theoretical papers.",
    keyStrategies: ["Analyze real language data with linguistic tools", "Read primary theoretical papers", "Collect your own data for analysis", "Attend linguistics seminars"],
    recommendedSchedule: "3-4 hours daily: 2h reading/analysis, 1h data collection, 1h writing",
    commonMistakes: ["Theory without data analysis", "Not collecting original data", "Ignoring language variation"],
    successTips: "Collect original linguistic data. Attend LSA and ICELW conferences."
  },
  "phdeng-literary": {
    overview: "Doctoral literary studies — advanced theory, cultural studies, and interdisciplinary approaches.",
    studyApproach: "Read widely across literary traditions and engage with primary theoretical texts.",
    keyStrategies: ["Read primary theoretical texts carefully", "Analyze texts using multiple theoretical lenses", "Engage with contemporary literary criticism", "Develop your critical voice"],
    recommendedSchedule: "3-4 hours daily: 2h reading, 1h critical writing, 1h seminar participation",
    commonMistakes: ["Not reading primary theoretical texts", "Applying theory without understanding", "Not developing a unique critical perspective"],
    successTips: "Develop your critical framework early. Present at MLA and ACLA conferences."
  },
  "phdeng-methods": {
    overview: "Applied linguistics research methods — experimental, corpus, and ethnographic approaches.",
    studyApproach: "Design your dissertation study and learn relevant research methods.",
    keyStrategies: ["Design your dissertation study", "Learn corpus tools (AntConc, Sketch Engine)", "Practice statistical analysis", "Study ethnographic methods"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h practice, 1h proposal writing",
    commonMistakes: ["Not matching methods to research questions", "Poor data collection", "Ignoring validity"],
    successTips: "Complete your dissertation proposal. Learn corpus analysis tools."
  },
  "phdeng-applied": {
    overview: "Doctoral applied linguistics — SLA theory, language policy, and multilingualism.",
    studyApproach: "Study language use in real contexts. Analyze language policy in BiH.",
    keyStrategies: ["Study SLA theories deeply", "Analyze language policy in BiH", "Collect multilingual data", "Read Applied Linguistics journal"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h data analysis, 1h writing",
    commonMistakes: ["Not engaging with primary SLA research", "Ignoring multilingual contexts", "Not considering power in language"],
    successTips: "Study multilingualism in Bosnia. Attend AAAL and BAAL conferences."
  },

  // ─── PhD Psychology ──────────────────────────────────────────────────────
  "phdpsych-clinical": {
    overview: "Advanced clinical psychology — psychopathology, evidence-based treatments, and clinical research.",
    studyApproach: "Combine clinical theory with research. Read treatment outcome studies.",
    keyStrategies: ["Read treatment outcome studies", "Learn advanced assessment methods", "Study clinical research designs", "Read Journal of Clinical Psychology"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h research, 1h clinical practice",
    commonMistakes: ["Not engaging with empirical research", "Ignoring cultural factors in treatment", "Not establishing treatment fidelity"],
    successTips: "Design a clinical research study. Attend APA and ABCT conferences."
  },
  "phdpsych-neuro": {
    overview: "Doctoral cognitive neuroscience — advanced brain imaging, cognitive processes, and neurological disorders.",
    studyApproach: "Learn neuroimaging analysis tools and apply them to cognitive questions.",
    keyStrategies: ["Learn fMRI analysis (SPM, FSL, FreeSurfer)", "Design neuroimaging experiments", "Read NeuroImage and Cerebral Cortex", "Collaborate with neuroscience labs"],
    recommendedSchedule: "4-5 hours daily: 2h analysis, 1.5h reading, 1.5h experimental design",
    commonMistakes: ["Not understanding neuroimaging physics", "Ignoring multiple comparisons", "Small sample sizes"],
    successTips: "Learn neuroimaging analysis tools. Attend OHBM and SfN conferences."
  },
  "phdpsych-methods": {
    overview: "Doctoral research methods — advanced statistics, SEM, and meta-analysis.",
    studyApproach: "Master advanced statistical methods. Design your dissertation study.",
    keyStrategies: ["Learn SEM with Mplus or lavaan", "Practice multilevel modeling", "Design your dissertation study", "Learn Bayesian statistics"],
    recommendedSchedule: "3-4 hours daily: 1.5h statistics, 1.5h practice, 1h proposal writing",
    commonMistakes: ["Not checking statistical assumptions", "Over-relying on p-values", "Not reporting effect sizes"],
    successTips: "Complete your dissertation proposal. Learn Mplus/lavaan for SEM."
  },
  "phdpsych-social": {
    overview: "Social psychology theory — social cognition, group dynamics, and intergroup relations.",
    studyApproach: "Design experiments testing social psychology theories. Read classic and modern papers.",
    keyStrategies: ["Design social psychology experiments", "Read classic papers (Milgram, Zimbardo, Tajfel)", "Study replication crisis and open science", "Read JPSP and SPSP papers"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h experimental design, 1h analysis",
    commonMistakes: ["WEIRD samples", "P-hacking", "Not pre-registering studies"],
    successTips: "Pre-register your studies. Attend SPSP conferences."
  },

  // ─── PhD Information Systems ─────────────────────────────────────────────
  "phdis-theory": {
    overview: "IS theory and design science — technology adoption, design science research, and IT business value.",
    studyApproach: "Read IS theory papers and apply to your research area. Design science requires artifact creation.",
    keyStrategies: ["Read MISQ and ISR papers", "Learn design science research methodology", "Develop your theoretical framework", "Study technology adoption theories"],
    recommendedSchedule: "3-4 hours daily: 2h reading, 1h theory development, 1h writing",
    commonMistakes: ["Not grounding in IS theory", "Weak design science artifacts", "Ignoring practical relevance"],
    successTips: "Attend ICIS and AMCIS conferences. Read MISQ regularly."
  },
  "phdis-analytics": {
    overview: "Advanced data analytics — big data, ML for business, and business intelligence research.",
    studyApproach: "Apply ML methods to real business problems. Study analytics implementations.",
    keyStrategies: ["Apply ML to business datasets", "Study analytics implementations", "Read big data and analytics papers", "Learn Python/R for analytics"],
    recommendedSchedule: "4-5 hours daily: 2h analysis, 1.5h reading, 1.5h implementation",
    commonMistakes: ["Not considering business context", "Ignoring data quality issues", "Over-fitting models"],
    successTips: "Partner with a business for analytics research. Attend HICSS conferences."
  },
  "phdis-methods": {
    overview: "IS research methods — design science, experiments, and survey research.",
    studyApproach: "Design your dissertation study using appropriate IS research methods.",
    keyStrategies: ["Design your dissertation study", "Learn survey design best practices", "Practice design science methodology", "Study experimental design for IS"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h practice, 1h proposal writing",
    commonMistakes: ["Not matching methods to research questions", "Poor survey design", "Weak artifact evaluation"],
    successTips: "Complete your dissertation proposal. Learn design science methodology."
  },
  "phdis-digital": {
    overview: "Digital transformation — theory, platforms, and AI in organizations.",
    studyApproach: "Study digital transformation cases and platform ecosystems.",
    keyStrategies: ["Study digital transformation cases", "Analyze platform ecosystem dynamics", "Read digital transformation papers", "Study AI in organizations"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h case analysis, 1h writing",
    commonMistakes: ["Ignoring organizational aspects of digital transformation", "Over-focusing on technology", "Not considering disruption"],
    successTips: "Study digital transformation in BiH businesses. Attend ICIS conferences."
  },

  // ─── PhD Medical Sciences ────────────────────────────────────────────────
  "phdmed-biomedical": {
    overview: "Advanced biomedical research — molecular medicine, translational research, and clinical trials.",
    studyApproach: "Combine bench and bedside research. Follow clinical trial methodology carefully.",
    keyStrategies: ["Design rigorous experiments", "Learn clinical trial methodology", "Read NEJM and Lancet regularly", "Follow research ethics carefully"],
    recommendedSchedule: "4-5 hours daily: 2h lab work, 1.5h reading, 1.5h analysis",
    commonMistakes: ["Not following ethics protocols", "Poor experimental design", "Ignoring statistical power"],
    successTips: "Complete ethics training. Design your dissertation research carefully."
  },
  "phdmed-pharmacology": {
    overview: "Advanced pharmacology — drug development, PK/PD, and clinical pharmacology.",
    studyApproach: "Study drug development pipelines and pharmacokinetic modeling.",
    keyStrategies: ["Learn PK/PD modeling", "Study drug development pipelines", "Follow FDA/EMA approvals", "Read Clinical Pharmacology & Therapeutics"],
    recommendedSchedule: "4-5 hours daily: 2h reading/research, 1.5h modeling, 1.5h lab work",
    commonMistakes: ["Ignoring clinical relevance", "Not understanding drug metabolism", "Poor pharmacokinetic modeling"],
    successTips: "Follow a drug from discovery to approval. Attend ASPET conferences."
  },
  "phdmed-methods": {
    overview: "Medical research methodology — clinical trials, epidemiology, and biostatistics.",
    studyApproach: "Design your dissertation study. Master clinical trial methodology and biostatistics.",
    keyStrategies: ["Design your dissertation study", "Master clinical trial design", "Learn biostatistics with R/SAS", "Complete ethics training"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h statistics, 1h proposal writing",
    commonMistakes: ["Not randomizing properly", "Ignoring confounders", "Not calculating sample size"],
    successTips: "Complete your dissertation proposal. Learn R for biostatistics."
  },
  "phdmed-public-health": {
    overview: "Public health research — epidemiology, health systems, and policy evaluation.",
    studyApproach: "Analyze public health data and evaluate health interventions.",
    keyStrategies: ["Analyze epidemiological data", "Study health policy evaluations", "Use health systems frameworks", "Read Lancet Public Health"],
    recommendedSchedule: "3-4 hours daily: 1.5h data analysis, 1.5h reading, 1h writing",
    commonMistakes: ["Ignoring confounding", "Not considering health equity", "Weak study design"],
    successTips: "Analyze public health data from BiH. Attend APHA and WHO conferences."
  },

  // ─── PhD Film Making ─────────────────────────────────────────────────────
  "phdfilm-theory": {
    overview: "Advanced film theory — cinema studies, visual culture, and contemporary film criticism.",
    studyApproach: "Watch films analytically and engage with film criticism. Develop your theoretical framework.",
    keyStrategies: ["Watch films with critical analysis", "Read film theory and criticism", "Attend film festivals and screenings", "Develop your critical voice"],
    recommendedSchedule: "3-4 hours daily: 2h watching/analysis, 1h reading, 1h writing",
    commonMistakes: ["Not watching films critically", "Ignoring film history", "Not developing a unique perspective"],
    successTips: "Develop your theoretical framework early. Attend film studies conferences."
  },
  "phdfilm-practice": {
    overview: "Advanced film practice — directing, cinematography, editing, and production.",
    studyApproach: "Practice filmmaking regularly. Study professional processes and build your portfolio.",
    keyStrategies: ["Direct short films regularly", "Study professional filmmaking processes", "Build your technical skills", "Network with filmmakers"],
    recommendedSchedule: "4-5 hours daily: 2h practice/filming, 1.5h study, 1.5h post-production",
    commonMistakes: ["Not practicing regularly", "Ignoring technical fundamentals", "Not seeking feedback"],
    successTips: "Direct a short film for your portfolio. Attend film markets and festivals."
  },
  "phdfilm-screenwriting": {
    overview: "Advanced screenwriting — narrative structure, character development, and screenplay writing.",
    studyApproach: "Write regularly and participate in workshops. Study successful screenplays.",
    keyStrategies: ["Write daily", "Participate in screenwriting workshops", "Read and analyze produced screenplays", "Get feedback from other writers"],
    recommendedSchedule: "3-4 hours daily: 2h writing, 1h reading screenplays, 1h workshop",
    commonMistakes: ["Not writing regularly", "Ignoring structure", "Not getting feedback"],
    successTips: "Write a full-length screenplay. Enter screenplay competitions."
  },
  "phdfilm-research": {
    overview: "Film research methodology — historiography, audience research, and practice-based research.",
    studyApproach: "Design your doctoral research using appropriate film studies methods.",
    keyStrategies: ["Design your dissertation study", "Learn archival research methods", "Study practice-based research", "Read film studies journals"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h research, 1h proposal writing",
    commonMistakes: ["Not matching methods to research questions", "Ignoring archival sources", "Weak research design"],
    successTips: "Complete your dissertation proposal. Learn practice-based research methods."
  },

  // ─── PhD Global Studies ──────────────────────────────────────────────────
  "phdglobal-governance": {
    overview: "Global governance theory — institutions, global policy, and multi-stakeholder governance.",
    studyApproach: "Study global governance case studies and institutions. Apply theory to current challenges.",
    keyStrategies: ["Study global governance case studies", "Analyze international organizations", "Read global governance journals", "Network with practitioners"],
    recommendedSchedule: "3-4 hours daily: 2h reading, 1h analysis, 1h writing",
    commonMistakes: ["Ignoring power dynamics", "Over-relying on institutional analysis", "Not considering local context"],
    successTips: "Study global governance in the Western Balkans. Attend UN and global governance conferences."
  },
  "phdglobal-human-rights": {
    overview: "Doctoral human rights research — theory, mechanisms, and empirical research.",
    studyApproach: "Study human rights mechanisms and apply human rights frameworks to real issues.",
    keyStrategies: ["Study human rights case law", "Analyze human rights data", "Read human rights journals", "Engage with human rights organizations"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h analysis, 1h writing",
    commonMistakes: ["Not engaging with primary sources", "Ignoring enforcement mechanisms", "Overlooking cultural context"],
    successTips: "Study human rights in Bosnia. Attend human rights conferences."
  },
  "phdglobal-methods": {
    overview: "Interdisciplinary research methods — mixed methods, comparative, and participatory research.",
    studyApproach: "Design your dissertation study using interdisciplinary methods.",
    keyStrategies: ["Design your dissertation study", "Learn mixed methods approaches", "Study participatory research", "Use global data sources"],
    recommendedSchedule: "2-3 hours daily: 1h methods, 1h practice, 1h proposal writing",
    commonMistakes: ["Not matching methods to research questions", "Ignoring ethical considerations in global research", "Weak research design"],
    successTips: "Complete your dissertation proposal. Learn mixed methods approaches."
  },
  "phdglobal-sustainability": {
    overview: "Sustainable development — SDGs, climate change, and sustainability transitions.",
    studyApproach: "Study SDG implementation challenges and sustainability transitions.",
    keyStrategies: ["Study SDG implementation challenges", "Analyze climate governance", "Read sustainability journals", "Engage with sustainability practitioners"],
    recommendedSchedule: "3-4 hours daily: 1.5h reading, 1.5h analysis, 1h writing",
    commonMistakes: ["Ignoring political economy of sustainability", "Not considering local context", "Over-optimistic about solutions"],
    successTips: "Study sustainability in the Western Balkans. Attend UNFCCC and sustainability conferences."
  },

  // ─── PhD Education & Communication ───────────────────────────────────────
  "phdedu-theory": {
    overview: "Educational theory — learning theories, curriculum theory, and educational philosophy.",
    studyApproach: "Read educational theory and apply to educational practice and policy.",
    keyStrategies: ["Read educational theory journals", "Apply theories to educational practice", "Analyze educational reforms", "Develop your theoretical framework"],
    scheduled: "3-4 hours daily: 2h reading, 1h analysis, 1h writing",
    commonMistakes: ["Not engaging with primary sources", "Ignoring educational context", "Not developing a unique perspective"],
    successTips: "Develop your theoretical framework early. Attend AERA and ECER conferences."
  },
  "phdedu-communication": {
    overview: "Communication studies theory — media effects, organizational communication, and digital media.",
    studyApproach: "Study communication processes and media effects using rigorous methods.",
    keyStrategies: ["Read communication journals", "Design communication research", "Study media effects", "Analyze digital media"],
    scheduled: "3-4 hours daily: 2h reading, 1h analysis, 1h writing",
    commonMistakes: ["Not grounding in communication theory", "Ignoring media context", "Weak research design"],
    successTips: "Attend ICA and NCA conferences. Read Communication Research regularly."
  },
  "phdedu-methods": {
    overview: "Education and communication research methods — qualitative, quantitative, and mixed methods.",
    studyApproach: "Design your dissertation study using appropriate research methods.",
    keyStrategies: ["Design your dissertation study", "Learn both qualitative and quantitative methods", "Practice with real data", "Study evaluation methods"],
    scheduled: "2-3 hours daily: 1h methods, 1h practice, 1h proposal writing",
    commonMistakes: ["Not matching methods to research questions", "Poor qualitative coding", "Ignoring validity"],
    successTips: "Complete your dissertation proposal. Learn both qualitative and quantitative tools."
  },
  "phdedu-digital": {
    overview: "Digital education — e-learning, instructional design, and educational technology.",
    studyApproach: "Design and evaluate digital learning interventions.",
    keyStrategies: ["Design e-learning interventions", "Evaluate educational technology", "Read ed-tech journals", "Study learning analytics"],
    scheduled: "3-4 hours daily: 1.5h design/development, 1.5h evaluation, 1h reading",
    commonMistakes: ["Technology without pedagogy", "Not evaluating effectiveness", "Ignoring accessibility"],
    successTips: "Design an e-learning intervention and evaluate it. Attend EDUCAUSE conferences."
  }
};
