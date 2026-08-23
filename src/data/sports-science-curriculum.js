// ═══════════════════════════════════════════════════════════════════════════════
// Sports Science — 4-Year Bachelor Program
// Inspired by University of Tuzla, Faculty of Sports and Physical Education
// 240 ECTS — Bologna Process
// ═══════════════════════════════════════════════════════════════════════════════

export const SPORTS_SCIENCE_CURRICULUM = {
  1: {
    title: "Foundational Sciences",
    subtitle: "Year 1 — Anatomy, Physiology & Exercise Basics",
    description: "Build the scientific foundations of sports science — anatomy, physiology, biomechanics, and exercise basics that underpin all advanced courses.",
    credits: 60,
    survivalTips: [
      "Anatomy is the language of sports science — master it early",
      "Physiology explains how the body responds to exercise",
      "Biomechanics connects physics to human movement",
      "Regular physical activity helps you understand theory through practice",
      "Study with peers — sports science is both theoretical and practical"
    ],
    subjects: [
      {
        id: "human-anatomy-ss",
        name: "Human Anatomy",
        nameLatin: "Anatomia Humana",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Musculoskeletal system, joints, muscles, and their roles in human movement — the structural foundation of sports science.",
        whyItMatters: "Understanding anatomy is essential for preventing injuries, designing training programs, and rehabilitation.",
        examFormat: "Written exam (50%) + Practical identification (50%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Skeletal system", "Muscular system — origins, insertions, actions", "Joint structure and classification", "Nervous system basics", "Cardiovascular system", "Respiratory system", "Anatomical terminology", "Surface anatomy"],
        keyConcepts: ["Muscles work in agonist-antagonist pairs", "Joint structure determines range of motion", "Surface anatomy is used for assessment and palpation"],
        highYieldFacts: ["There are over 600 muscles in the human body", "The ACL is the most commonly injured knee ligament in sports", "Slow-twitch (Type I) fibers are fatigue-resistant, fast-twitch (Type II) are powerful"],
        mnemonics: [
          { term: "Muscle Actions", mnemonic: "ACID — Agonist, Corrector, Inhibitor, Synergist, Fixator" },
          { term: "Joint Types", mnemonic: "SFH — Synovial, Fibrous, Cartilaginous" }
        ],
        practicalSkills: ["Identify muscles and bones on models", "Palpate surface anatomy", "Assess joint range of motion"],
        learningOutcomes: ["Identify major muscles and their actions", "Describe joint structure and function", "Apply anatomical knowledge to exercise science"],
        studyTips: ["Use 3D anatomy apps for visualization", "Practice palpation on yourself and peers", "Draw muscle diagrams from memory"],
        commonMistakes: ["Confusing muscle origins and insertions", "Not understanding muscle fiber types"],
        examTips: "Practical identification exams are critical. Know muscle actions and joint classifications."
      },
      {
        id: "human-physiology-ss",
        name: "Human Physiology",
        nameLatin: "Physiologia Humana",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Body systems at rest and during exercise — cardiovascular, respiratory, muscular, and nervous system responses to physical activity.",
        whyItMatters: "Physiology explains how the body adapts to exercise — it's the science behind training adaptations.",
        examFormat: "Written exam (60%) + Lab practical (40%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Cardiovascular physiology at rest and exercise", "Respiratory physiology", "Muscular physiology — contraction, fatigue", "Nervous system — motor control", "Endocrine system and exercise", "Thermoregulation", "Fluid and electrolyte balance", "Energy systems"],
        keyConcepts: ["VO₂ max is the gold standard of aerobic fitness", "The three energy systems work on a continuum", "Cardiovascular drift occurs during prolonged exercise", "Lactate threshold predicts endurance performance"],
        highYieldFacts: ["VO₂ max = cardiac output × arteriovenous oxygen difference", "ATP-PC system lasts ~10 seconds, glycolysis ~2 minutes, oxidative >2 minutes", "The heart is the most efficient pump in the body"],
        mnemonics: [
          { term: "Energy Systems", mnemonic: "PCG — Phosphocreatine (immediate), Glycolytic (short), Oxidative (long)" },
          { term: "VO₂ max", mnemonic: "Fick Equation: VO₂ = Q × (a-vO₂ diff)" }
        ],
        practicalSkills: ["Measure heart rate and blood pressure", "Conduct lactate threshold testing", "Assess body composition", "Monitor exercise intensity"],
        learningOutcomes: ["Explain physiological responses to exercise", "Apply energy system concepts to training", "Measure and interpret physiological variables"],
        studyTips: ["Draw energy system pathways from memory", "Relate every concept to exercise application", "Practice physiological testing techniques"],
        commonMistakes: ["Confusing the three energy systems", "Not understanding VO₂ max measurement"],
        examTips: "Energy systems and VO₂ max are always tested. Know the Fick equation."
      },
      {
        id: "biomechanics-ss",
        name: "Biomechanics",
        nameLatin: "Biomechanica",
        semester: 1,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Mechanical principles applied to human movement — forces, torque, momentum, and motion analysis in sport.",
        whyItMatters: "Biomechanics optimizes movement performance and reduces injury risk — it's the physics of human motion.",
        examFormat: "Written exam (60%) + Motion analysis project (40%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: ["Newton's laws in human movement", "Force and torque", "Linear and angular kinematics", "Linear and angular kinetics", "Momentum and impulse", "Fluid mechanics in sport", "Motion analysis techniques", "Joint biomechanics"],
        keyConcepts: ["F = ma applies to every human movement", "Torque determines rotational movement", "Impulse-momentum relationship explains acceleration", "Fluid drag affects performance in water and air"],
        highYieldFacts: ["Ground reaction force can exceed 3x body weight in running", "Angular momentum is conserved in aerial movements", "Lift force enables flight in jumping and swimming"],
        mnemonics: [
          { term: "Newton's Laws", mnemonic: "III — Inertia, Inertia=ma, Interaction" },
          { term: "Biomechanical Variables", mnemonic: "KAK — Kinematics (describe), Kinetics (explain), Musculoskeletal (model)" }
        ],
        practicalSkills: ["Analyze movement using motion capture", "Calculate joint forces and torques", "Assess movement technique", "Design biomechanical interventions"],
        learningOutcomes: ["Apply mechanical principles to human movement", "Analyze sport technique using biomechanics", "Identify injury risk factors through movement analysis"],
        studyTips: ["Practice force and torque calculations", "Analyze video of sport movements", "Connect physics to real athletic performance"],
        commonMistakes: ["Confusing kinematics with kinetics", "Not understanding angular momentum conservation"],
        examTips: "Force and torque calculations are always tested. Know Newton's laws in movement context."
      },
      {
        id: "exercise-basics",
        name: "Introduction to Exercise Science",
        nameLatin: "Introductio ad Scientiam Exercitii",
        semester: 2,
        credits: 5,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Overview of exercise science — training principles, fitness components, exercise testing, and the role of exercise in health.",
        whyItMatters: "This course gives you the big picture of sports science and connects all your science courses to real training applications.",
        examFormat: "Written exam (50%) + Practical assessment (50%)",
        hours: { lecture: 3, practice: 1, lab: 2 },
        topics: ["Fitness components — cardiorespiratory, muscular, flexibility", "Training principles — specificity, overload, progression", "Exercise testing basics", "Exercise and chronic disease", "Sports nutrition basics", "Periodization concepts", "Exercise psychology basics", "Career paths in sports science"],
        keyConcepts: ["The FITT principle guides exercise prescription", "Specificity means training must match goals", "Overload drives adaptation", "Exercise is medicine for chronic disease"],
        highYieldFacts: ["WHO recommends 150 min moderate or 75 min vigorous activity per week", "The FITT principle: Frequency, Intensity, Time, Type", "Exercise reduces risk of 25+ chronic diseases"],
        mnemonics: [
          { term: "FITT Principle", mnemonic: "FITT — Frequency, Intensity, Time, Type" },
          { term: "Training Principles", mnemonic: "SPOILER — Specificity, Progressive overload, Overload, Individualization, Limited recoverability, Economy, Reversibility" }
        ],
        practicalSkills: ["Conduct basic fitness assessments", "Design simple training programs", "Apply FITT principle to exercise prescription"],
        learningOutcomes: ["Describe fitness components", "Apply training principles", "Prescribe basic exercise programs"],
        studyTips: ["This is your overview course — connect everything back to it", "Get hands-on experience with fitness testing", "Start building your exercise prescription skills"],
        commonMistakes: ["Confusing training principles", "Not understanding the difference between health and skill-related fitness"],
        examTips: "FITT principle and training principles are always tested. This course frames your degree."
      },
      {
        id: "sports-psychology-intro",
        name: "Introduction to Sports Psychology",
        nameLatin: "Introductio ad Psychologiam Sportivam",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Psychological factors in sport — motivation, confidence, anxiety, goal setting, and mental skills training.",
        whyItMatters: "Mental performance is as important as physical — understanding psychology gives you an edge in coaching and athlete development.",
        examFormat: "Written exam (50%) + Case study (50%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Motivation theories", "Self-confidence in sport", "Anxiety and arousal regulation", "Goal setting", "Mental imagery", "Concentration and attention", "Team cohesion", "Burnout in athletes"],
        keyConcepts: ["Intrinsic motivation is more sustainable than extrinsic", "Anxiety can be facilitative or debilitative", "Goal setting improves performance", "Mental imagery activates similar neural pathways as physical practice"],
        highYieldFacts: ["Self-determination theory identifies autonomy, competence, and relatedness as basic needs", "Imagery can improve performance by 13-16%", "Choking under pressure is caused by conscious processing of automatic skills"],
        mnemonics: [
          { term: "Goal Setting", mnemonic: "SMART — Specific, Measurable, Achievable, Relevant, Time-bound" }
        ],
        practicalSkills: ["Apply goal setting strategies", "Teach mental imagery techniques", "Manage pre-competition anxiety"],
        learningOutcomes: ["Apply psychological principles to sport", "Design mental skills training programs", "Understand motivational strategies"],
        studyTips: ["Relate every theory to real sport situations", "Practice mental imagery yourself", "Study real athlete case studies"],
        commonMistakes: ["Confusing different motivation theories", "Not understanding anxiety-performance relationship"],
        examTips: "Goal setting and anxiety management are frequently tested. Know self-determination theory."
      }
    ]
  },

  2: {
    title: "Core Sports Sciences",
    subtitle: "Year 2 — Exercise Physiology, Training & Assessment",
    description: "Dive into the core sports sciences — exercise physiology, strength training, sport-specific training methods, and fitness assessment.",
    credits: 60,
    survivalTips: [
      "Exercise physiology builds directly on Year 1 physiology",
      "Strength training is both theoretical and practical — train regularly",
      "Fitness assessment skills are essential for your career",
      "Sport-specific training requires understanding multiple sports",
      "Start building your coaching portfolio"
    ],
    subjects: [
      {
        id: "exercise-physiology",
        name: "Exercise Physiology",
        nameLatin: "Physiologia Exercitii",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "Physiological responses and adaptations to exercise — cardiovascular, respiratory, muscular, and metabolic adaptations to training.",
        whyItMatters: "Exercise physiology is the heart of sports science — it explains how training improves performance.",
        examFormat: "Written exam (60%) + Lab practical (40%)",
        hours: { lecture: 3, practice: 1, lab: 3 },
        topics: ["Cardiovascular adaptations to training", "Respiratory adaptations", "Muscular adaptations — strength, endurance", "Metabolic adaptations", "Thermoregulation during exercise", "Immune function and exercise", "Overtraining syndrome", "Detraining effects"],
        keyConcepts: ["Training adaptations are specific to the stimulus", "Cardiovascular drift reduces stroke volume during prolonged exercise", "Overtraining results in maladaptive responses", "Detraining reverses adaptations rapidly"],
        highYieldFacts: ["Endurance training increases VO₂ max by 15-25%", "Strength training increases muscle cross-sectional area", "Overtraining can take weeks to months to recover from"],
        mnemonics: [
          { term: "Overtraining Signs", mnemonic: "FACET — Fatigue, Anemia, Cortisol elevated, Emotionally unstable, Testosterone decreased" }
        ],
        practicalSkills: ["Conduct VO₂ max testing", "Measure lactate threshold", "Assess muscle strength and endurance", "Monitor training load"],
        learningOutcomes: ["Explain exercise adaptations", "Conduct exercise testing", "Design training programs based on physiological principles"],
        studyTips: ["Master VO₂ max and lactate threshold concepts", "Practice exercise testing protocols", "Connect physiology to training design"],
        commonMistakes: ["Confusing central and peripheral fatigue", "Not understanding dose-response relationship"],
        examTips: "VO₂ max, lactate threshold, and overtraining are always tested. Know the adaptations to different training types."
      },
      {
        id: "strength-training",
        name: "Strength & Conditioning",
        nameLatin: "Robur et Condicio",
        semester: 1,
        credits: 6,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Principles of strength and conditioning — resistance training methods, periodization, program design, and performance enhancement.",
        whyItMatters: "Strength and conditioning is the most practical application of sports science — it's where theory meets the gym.",
        examFormat: "Written exam (40%) + Practical assessment (60%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: ["Resistance training principles", "Exercise selection and technique", "Periodization models", "Volume and intensity manipulation", "Plyometric training", "Speed and agility training", "Program design", "Injury prevention in training"],
        keyConcepts: ["Periodization manages training stress systematically", "Progressive overload drives adaptation", "Exercise technique is paramount for safety", "Specificity guides exercise selection"],
        highYieldFacts: ["Hypertrophy: 3-4 sets × 8-12 reps at 65-80% 1RM", "Strength: 3-5 sets × 3-6 reps at 85-100% 1RM", "Power: 3-5 sets × 1-5 reps at 30-60% 1RM at high velocity"],
        mnemonics: [
          { term: "Periodization Models", mnemonic: "LTC — Linear (classic), Undulating (daily), Block (concentrated)" },
          { term: "Repetition Ranges", mnemonic: "1234 — 1RM: Strength, 2-6: Power, 8-12: Hypertrophy, 12+: Endurance" }
        ],
        practicalSkills: ["Design strength training programs", "Teach proper lifting technique", "Apply periodization models", "Conduct 1RM testing"],
        learningOutcomes: ["Design periodized strength programs", "Apply resistance training principles", "Assess and correct exercise technique"],
        studyTips: ["Practice in the gym — this is a hands-on course", "Master periodization models", "Learn to coach exercises properly"],
        commonMistakes: ["Not progressing overload systematically", "Ignoring technique for heavier loads"],
        examTips: "Practical assessment is heavily weighted. Know periodization models and programming variables."
      },
      {
        id: "sport-assessment",
        name: "Fitness Assessment & Testing",
        nameLatin: "Assessmentis et Probatio Habilitatis",
        semester: 2,
        credits: 5,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Field and laboratory testing methods — anthropometry, cardiovascular fitness, muscular strength, flexibility, and body composition.",
        whyItMatters: "Assessment is how you evaluate fitness and track progress — every sports scientist must be proficient in testing.",
        examFormat: "Written exam (30%) + Practical assessment (70%)",
        hours: { lecture: 2, practice: 1, lab: 4 },
        topics: ["Anthropometric measurements", "Body composition assessment", "Cardiovascular fitness tests", "Muscular strength and endurance tests", "Flexibility assessment", "Functional movement screening", "Field vs laboratory tests", "Test validity and reliability"],
        keyConcepts: ["Field tests are practical but less accurate than lab tests", "Body composition is more important than body weight", "Functional movement screening identifies injury risk", "Test validity and reliability determine assessment quality"],
        highYieldFacts: ["DEXA is the gold standard for body composition", "Cooper 12-min run estimates VO₂ max", "Sit-and-reach tests hamstring flexibility"],
        mnemonics: [
          { term: "Body Composition Methods", mnemonic: "SAD — Skinfold (simple), Anthro (moderate), DEXA (accurate)" }
        ],
        practicalSkills: ["Conduct field and lab fitness tests", "Measure body composition", "Interpret test results", "Prescribe exercise based on test results"],
        learningOutcomes: ["Select appropriate fitness tests", "Conduct reliable assessments", "Interpret and apply test results"],
        studyTips: ["Practice every test protocol hands-on", "Master calculation methods", "Understand when to use field vs lab tests"],
        commonMistakes: ["Not standardizing test conditions", "Misinterpreting test results"],
        examTips: "Practical assessment is heavily weighted. Know the protocols and calculations for each test."
      },
      {
        id: "sport-nutrition",
        name: "Sports Nutrition",
        nameLatin: "Nutritio Sportiva",
        semester: 2,
        credits: 5,
        color: "#d06080",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Nutrition for athletic performance — macronutrient needs, hydration, supplementation, and periodized nutrition strategies.",
        whyItMatters: "Nutrition directly impacts performance and recovery — it's one of the most impactful interventions for athletes.",
        examFormat: "Written exam (60%) + Case study (40%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Energy needs for athletes", "Carbohydrate periodization", "Protein for muscle repair", "Fat as fuel", "Hydration strategies", "Ergogenic aids", "Supplementation", "Body composition management", "Pre-competition nutrition"],
        keyConcepts: ["Carbohydrate periodization matches fuel availability to training", "Protein timing and dose affect muscle protein synthesis", "Dehydration >2% body mass impairs performance", "Many supplements lack evidence"],
        highYieldFacts: ["Endurance athletes need 6-10 g/kg/day carbohydrate", "Protein needs: 1.6-2.2 g/kg/day for strength athletes", "Caffeine at 3-6 mg/kg improves performance"],
        mnemonics: [
          { term: "Sports Nutrition", mnemonic: "CHP — Carbohydrate (fuel), Hydration (water), Protein (repair)" }
        ],
        practicalSkills: ["Calculate athlete energy needs", "Design nutrition plans", "Advise on hydration strategies", "Evaluate supplements"],
        learningOutcomes: ["Prescribe nutrition for athletes", "Design periodized nutrition plans", "Evaluate ergogenic aids"],
        studyTips: ["Practice calculating energy and macronutrient needs", "Study real athlete nutrition plans", "Follow current sports nutrition research"],
        commonMistakes: ["Applying general nutrition guidelines to athletes", "Not periodizing nutrition with training"],
        examTips: "Macronutrient calculations and hydration strategies are frequently tested."
      },
      {
        id: "biomechanics-sport",
        name: "Sport Biomechanics",
        nameLatin: "Biomechanica Sportiva",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Advanced biomechanical analysis of sport techniques — running, jumping, throwing, and sport-specific movement optimization.",
        whyItMatters: "Advanced biomechanics optimizes sport performance and reduces injury risk through technique analysis and modification.",
        examFormat: "Written exam (40%) + Movement analysis project (60%)",
        hours: { lecture: 2, practice: 1, lab: 4 },
        topics: ["Running biomechanics", "Jumping mechanics", "Throwing mechanics", "Swimming biomechanics", "Sport-specific technique analysis", "Injury biomechanics", "Equipment optimization", "Wearable technology in biomechanics"],
        keyConcepts: ["Ground reaction force is key to performance", "Technique optimization can improve performance by 5-10%", "Equipment affects biomechanical efficiency", "Wearable sensors enable real-time feedback"],
        highYieldFacts: ["Running economy improves with technique modifications", "Jump height depends on takeoff velocity and angle", "Throwing velocity depends on proximal-to-distal sequencing"],
        mnemonics: [
          { term: "Movement Analysis", mnemonic: "KAK — Kinematics (movement description), Kinetics (force analysis), Application (intervention)" }
        ],
        practicalSkills: ["Analyze sport techniques using video", "Use motion capture systems", "Design technique interventions", "Interpret wearable data"],
        learningOutcomes: ["Analyze sport techniques biomechanically", "Design interventions to improve performance", "Use technology for movement analysis"],
        studyTips: ["Analyze video of elite athletes", "Practice motion capture techniques", "Connect biomechanics to coaching applications"],
        commonMistakes: ["Not considering individual differences", "Overcomplicating movement analysis"],
        examTips: "Movement analysis projects are the main assessment. Know the key variables for each sport."
      }
    ]
  },

  3: {
    title: "Advanced Sports Science",
    subtitle: "Year 3 — Coaching, Rehabilitation & Sport-Specific Training",
    description: "Advanced topics — coaching methodology, sport rehabilitation, sport-specific training methods, and research methods.",
    credits: 60,
    survivalTips: [
      "Coaching is where theory meets practice",
      "Sport rehabilitation requires strong anatomy and physiology foundations",
      "Research methods prepare you for your thesis",
      "Start thinking about your career specialization",
      "Build your coaching portfolio with practical hours"
    ],
    subjects: [
      {
        id: "coaching-methodology",
        name: "Coaching Methodology",
        nameLatin: "Methodologia Docendi Sportum",
        semester: 1,
        credits: 6,
        color: "#4a90d9",
        difficulty: 3,
        weeklyStudyHours: 7,
        description: "Coaching theories, pedagogy, session design, athlete development models, and leadership in sport.",
        whyItMatters: "Coaching is the primary career path for sports science graduates — this course prepares you to be an effective coach.",
        examFormat: "Written exam (40%) + Coaching practical (60%)",
        hours: { lecture: 3, practice: 2, lab: 2 },
        topics: ["Coaching theories and models", "Session planning and design", "Teaching progressions", "Long-term athlete development", "Communication in coaching", "Leadership styles", "Feedback and reinforcement", "Coaching in different sports"],
        keyConcepts: ["Effective coaching adapts to the athlete", "Long-term athlete development considers maturation", "Feedback should be specific and timely", "Session design follows a logical structure"],
        highYieldFacts: ["Long-Term Athlete Development (LTAD) has 8 stages", "Effective feedback is specific, positive, and actionable", "Coaching styles should match the situation and athlete"],
        mnemonics: [
          { term: "Session Structure", mnemonic: "WARM — Warm-up, Activity, Review, Movement (cool-down)" },
          { term: "LTAD Stages", mnemonic: "FIMSABC — Fundamentals, Learn to Train, Train to Train, Train to Compete, Active for Life" }
        ],
        practicalSkills: ["Design training sessions", "Deliver coaching sessions", "Provide effective feedback", "Assess athlete development"],
        learningOutcomes: ["Apply coaching theories to practice", "Design age-appropriate training programs", "Communicate effectively with athletes"],
        studyTips: ["Practice coaching sessions regularly", "Observe experienced coaches", "Record and review your coaching"],
        commonMistakes: ["Not adapting to individual athletes", "Overloading sessions with content"],
        examTips: "Coaching practicals are heavily weighted. Be prepared to deliver well-structured sessions."
      },
      {
        id: "sport-rehabilitation",
        name: "Sport Rehabilitation",
        nameLatin: "Rehabilitatio Sportiva",
        semester: 1,
        credits: 6,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 9,
        description: "Common sport injuries, assessment, rehabilitation protocols, and return-to-play decision making.",
        whyItMatters: "Injury prevention and rehabilitation are critical in sport — understanding rehabilitation keeps athletes healthy and performing.",
        examFormat: "Written exam (40%) + Practical assessment (60%)",
        hours: { lecture: 3, practice: 1, lab: 3 },
        topics: ["Common sport injuries — ligament, muscle, tendon", "Injury assessment and diagnosis", "Rehabilitation principles", "Phases of rehabilitation", "Return-to-play criteria", "Prevention strategies", "Manual therapy basics", "Exercise rehabilitation"],
        keyConcepts: ["Rehabilitation follows specific phases: acute, subacute, chronic", "Return-to-play must be criteria-based, not time-based", "Prevention is more effective than treatment", "Early mobilization promotes healing"],
        highYieldFacts: ["ACL injuries take 6-9 months to return to sport", "Hamstring injuries have a 30% recurrence rate", "RICE protocol: Rest, Ice, Compression, Elevation"],
        mnemonics: [
          { term: "Rehabilitation Phases", mnemonic: "PSR — Protection, Strengthening, Return" },
          { term: "Injury Prevention", mnemonic: "PREVENT — Progressive loading, Recovery, Education, Vigilance, Exercise, Nutrition, Technique" }
        ],
        practicalSkills: ["Assess sport injuries", "Design rehabilitation programs", "Apply manual therapy techniques", "Make return-to-play decisions"],
        learningOutcomes: ["Assess and manage common sport injuries", "Design rehabilitation programs", "Apply return-to-play criteria"],
        studyTips: ["Practice injury assessment hands-on", "Study rehabilitation protocols for common injuries", "Observe clinical practice"],
        commonMistakes: ["Returning athletes too early", "Not individualizing rehabilitation programs"],
        examTips: "Practical assessment is critical. Know rehabilitation protocols for ACL, hamstring, and ankle injuries."
      },
      {
        id: "sport-specific-training",
        name: "Sport-Specific Training Methods",
        nameLatin: "Methodi Trainingis Sportivi Specifici",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Training methods for different sports — endurance, strength-power, team sports, combat sports, and aquatic sports.",
        whyItMatters: "Different sports have different demands — effective training must be sport-specific.",
        examFormat: "Written exam (40%) + Training program design (60%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: ["Endurance training methods", "Strength-power training for sport", "Team sport conditioning", "Combat sport training", "Aquatic sport training", "Plyometric programming", "Speed and agility development", "Tapering strategies"],
        keyConcepts: ["Sport demands dictate training methods", "Concurrent training must balance competing adaptations", "Tapering optimizes performance for competition", "Specificity principle guides exercise selection"],
        highYieldFacts: ["Endurance: high volume, moderate intensity", "Strength-power: low volume, high intensity", "Tapering: 1-3 weeks, reduce volume by 40-60%"],
        mnemonics: [
          { term: "Training Methods by Sport", mnemonic: "ESTP — Endurance (continuous, interval), Strength (resistance, Olympic lifts), Team (agility, small-sided games), Power (plyometrics, ballistic)" }
        ],
        practicalSkills: ["Design sport-specific training programs", "Apply periodization to sport training", "Develop tapering strategies"],
        learningOutcomes: ["Design sport-specific training programs", "Apply periodization to different sports", "Optimize training for competition"],
        studyTips: ["Study the demands of different sports", "Practice designing training programs", "Observe training sessions in different sports"],
        commonMistakes: ["Applying one-size-fits-all training", "Not considering sport-specific energy system demands"],
        examTips: "Training program design is the main assessment. Know the demands of major sport categories."
      },
      {
        id: "research-methods",
        name: "Research Methods in Sport Science",
        nameLatin: "Methodi Investigandi in Scientia Sportiva",
        semester: 2,
        credits: 5,
        color: "#8a6cc8",
        difficulty: 3,
        weeklyStudyHours: 6,
        description: "Research design, data collection, statistical analysis, and scientific writing in sports science.",
        whyItMatters: "Research methods prepare you for your thesis and enable you to critically evaluate scientific literature.",
        examFormat: "Research proposal (60%) + Literature review (40%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Research design", "Quantitative methods", "Qualitative methods", "Statistical analysis", "Sampling methods", "Data collection techniques", "Scientific writing", "Ethics in research"],
        keyConcepts: ["Research questions guide methodology", "Validity and reliability determine study quality", "Statistical significance vs practical significance", "Ethics protect research participants"],
        highYieldFacts: ["RCTs are the gold standard for intervention studies", "p < 0.05 is the conventional significance threshold", "Sample size affects statistical power"],
        mnemonics: [
          { term: "Research Design", mnemonic: "RIP — Research question, Investigation method, Procedure" }
        ],
        practicalSkills: ["Design research studies", "Analyze data statistically", "Write scientific papers", "Evaluate research quality"],
        learningOutcomes: ["Design rigorous research studies", "Apply statistical methods", "Write scientific papers"],
        studyTips: ["Practice statistical analysis using SPSS/R", "Read and critique published studies", "Start developing your thesis topic"],
        commonMistakes: ["Confusing correlation with causation", "Not considering confounding variables"],
        examTips: "Research proposal is the main assessment. Know statistical methods and research design principles."
      },
      {
        id: "sport-sociology",
        name: "Sport Sociology",
        nameLatin: "Sociologia Sportis",
        semester: 2,
        credits: 5,
        color: "#4caf7c",
        difficulty: 2,
        weeklyStudyHours: 5,
        description: "Social aspects of sport — gender, race, disability, social class, media, and the role of sport in society.",
        whyItMatters: "Understanding social factors helps you work with diverse populations and understand sport's role in society.",
        examFormat: "Written exam (50%) + Essay (50%)",
        hours: { lecture: 3, practice: 2, lab: 0 },
        topics: ["Gender in sport", "Race and ethnicity in sport", "Disability sport", "Social class and access to sport", "Sport media", "Globalization of sport", "Sport and national identity", "Ethics in sport"],
        keyConcepts: ["Sport reflects and shapes social values", "Access to sport is influenced by socioeconomic factors", "Inclusion in sport promotes social integration", "Media shapes public perception of sport"],
        highYieldFacts: ["Women's sport receives significantly less media coverage", "Disability sport promotes inclusion and challenges stereotypes", "Sport can be a tool for social change"],
        mnemonics: [
          { term: "Sport Sociology", mnemonic: "GRAMES — Gender, Race, Access, Media, Ethics, Society" }
        ],
        practicalSkills: ["Analyze social issues in sport", "Design inclusive sport programs", "Critically evaluate sport media"],
        learningOutcomes: ["Understand social factors in sport", "Promote inclusion in sport settings", "Analyze sport's societal impact"],
        studyTips: ["Read case studies on social issues in sport", "Discuss current sport events sociologically", "Consider how your future work addresses inclusion"],
        commonMistakes: ["Not considering intersectionality", "Applying Western perspectives universally"],
        examTips: "Essay-based assessment is common. Be prepared to argue different perspectives on social issues."
      }
    ]
  },

  4: {
    title: "Professional Practice & Specialization",
    subtitle: "Year 4 — Applied Practice, Research & Thesis",
    description: "Complete your degree with applied practice, advanced topics, research, and thesis — preparing for professional practice in sports science.",
    credits: 60,
    survivalTips: [
      "Start your thesis topic selection early",
      "Applied practice is where you prove your skills",
      "Build professional networks through placements",
      "Specialize in your area of interest",
      "Create a professional portfolio throughout the year"
    ],
    subjects: [
      {
        id: "applied-coaching",
        name: "Applied Coaching Practice",
        nameLatin: "Praxis Docendi Applicata",
        semester: 1,
        credits: 6,
        color: "#4a90d9",
        difficulty: 4,
        weeklyStudyHours: 8,
        description: "Advanced coaching practice — session delivery, athlete management, performance analysis, and coaching reflection.",
        whyItMatters: "Applied coaching is where you integrate all your knowledge into real coaching practice.",
        examFormat: "Coaching portfolio (60%) + Reflective essay (40%)",
        hours: { lecture: 1, practice: 3, lab: 3 },
        topics: ["Advanced session design", "Performance analysis", "Athlete monitoring", "Coaching reflection", "Team management", "Competition preparation", "Video analysis", "Technology in coaching"],
        keyConcepts: ["Reflective practice improves coaching effectiveness", "Performance analysis provides objective feedback", "Technology enhances coaching decision-making", "Athlete monitoring prevents overtraining"],
        highYieldFacts: ["Video analysis can improve technique by 10-15%", "Heart rate monitoring guides training intensity", "Reflective journals enhance coaching development"],
        mnemonics: [
          { term: "Coaching Reflection", mnemonic: "ARIA — Act, Reflect, Insight, Action" }
        ],
        practicalSkills: ["Deliver advanced coaching sessions", "Use performance analysis tools", "Monitor athlete training load", "Reflect on coaching practice"],
        learningOutcomes: ["Demonstrate advanced coaching skills", "Apply technology to coaching", "Reflect on coaching effectiveness"],
        studyTips: ["Record your coaching sessions for review", "Seek feedback from athletes and mentors", "Build a diverse coaching portfolio"],
        commonMistakes: ["Not reflecting on coaching practice", "Over-relying on technology"],
        examTips: "Coaching portfolio is the main assessment. Document your growth throughout the year."
      },
      {
        id: "exercise-rehabilitation",
        name: "Exercise for Rehabilitation",
        nameLatin: "Exercitium pro Rehabilitatione",
        semester: 1,
        credits: 5,
        color: "#d06080",
        difficulty: 5,
        weeklyStudyHours: 8,
        description: "Therapeutic exercise for injury rehabilitation — exercise prescription, progressive loading, and return to sport.",
        whyItMatters: "Exercise rehabilitation is a growing field — sports scientists work alongside physiotherapists in clinical settings.",
        examFormat: "Written exam (40%) + Practical assessment (60%)",
        hours: { lecture: 2, practice: 2, lab: 3 },
        topics: ["Therapeutic exercise principles", "Exercise prescription for rehabilitation", "Progressive loading protocols", "Neuromuscular rehabilitation", "Aquatic rehabilitation", "Return-to-sport testing", "Chronic condition management", "Exercise for special populations"],
        keyConcepts: ["Exercise rehabilitation follows evidence-based protocols", "Progressive loading must match tissue healing", "Return-to-sport testing must be comprehensive", "Exercise is the cornerstone of rehabilitation"],
        highYieldFacts: ["Early mobilization improves outcomes", "Neuromuscular control training reduces re-injury risk", "Return-to-sport tests should include strength, balance, and sport-specific tests"],
        mnemonics: [
          { term: "Rehabilitation Principles", mnemonic: "SALT — Specificity, Adaptation, Load management, Time-based progression" }
        ],
        practicalSkills: ["Prescribe therapeutic exercise", "Design rehabilitation programs", "Conduct return-to-sport testing"],
        learningOutcomes: ["Design exercise rehabilitation programs", "Apply progressive loading principles", "Conduct return-to-sport assessments"],
        studyTips: ["Study rehabilitation protocols for common injuries", "Practice hands-on with simulated patients", "Understand the evidence behind rehabilitation approaches"],
        commonMistakes: ["Progressing too quickly", "Not individualizing rehabilitation"],
        examTips: "Practical assessment is critical. Know rehabilitation protocols for major injuries."
      },
      {
        id: "performance-analysis",
        name: "Performance Analysis",
        nameLatin: "Analyse Performanceis",
        semester: 2,
        credits: 5,
        color: "#e8a840",
        difficulty: 4,
        weeklyStudyHours: 7,
        description: "Technology-assisted performance analysis — video analysis, GPS tracking, match analysis, and data-driven coaching.",
        whyItMatters: "Performance analysis uses technology to optimize training and competition — it's a rapidly growing field in sport.",
        examFormat: "Analysis project (60%) + Presentation (40%)",
        hours: { lecture: 2, practice: 2, lab: 2 },
        topics: ["Video analysis techniques", "GPS and accelerometer data", "Match analysis", "Training load monitoring", "Data visualization", "Notational analysis", "Real-time analysis", "Technology in sport"],
        keyConcepts: ["Objective data enhances coaching decisions", "GPS tracking enables precise load monitoring", "Video analysis improves technique", "Data visualization communicates insights effectively"],
        highYieldFacts: ["GPS can track speed, distance, and acceleration", "Match analysis identifies tactical patterns", "Training load: acute:chronic ratio monitors injury risk"],
        mnemonics: [
          { term: "Performance Analysis", mnemonic: "VDGT — Video, Data, GPS, Technology" }
        ],
        practicalSkills: ["Conduct video analysis", "Interpret GPS data", "Create performance reports", "Use analysis software"],
        learningOutcomes: ["Apply technology to performance analysis", "Interpret and communicate performance data", "Use data to inform coaching decisions"],
        studyTips: ["Practice using analysis software", "Analyze real match data", "Learn data visualization techniques"],
        commonMistakes: ["Overcomplicating data analysis", "Not communicating insights effectively"],
        examTips: "Analysis project is the main assessment. Know how to collect, analyze, and present performance data."
      },
      {
        id: "bachelor-thesis-ss",
        name: "Bachelor Thesis — Sports Science",
        nameLatin: "Thesis Baccaularis — Scientia Sportiva",
        semester: 1,
        credits: 10,
        color: "#8a6cc8",
        difficulty: 5,
        weeklyStudyHours: 12,
        description: "Independent research project — literature review, experimental design, data collection, analysis, and thesis writing.",
        whyItMatters: "The thesis demonstrates your ability to conduct independent research — it's the capstone of your degree.",
        examFormat: "Thesis defense (100%)",
        hours: { lecture: 0, practice: 2, lab: 8 },
        topics: ["Research methodology", "Literature review", "Experimental design", "Data collection and analysis", "Thesis writing", "Academic referencing", "Presentation skills", "Research ethics"],
        keyConcepts: ["A good thesis starts with a clear research question", "Methodology must be reproducible", "Data analysis supports your conclusions", "Writing style must be clear and concise"],
        highYieldFacts: ["Most theses take 6-9 months to complete", "Literature review should cover 50-100 sources", "Statistical analysis validates your experimental results"],
        mnemonics: [
          { term: "Thesis Structure", mnemonic: "IMRaD — Introduction, Methods, Results, and Discussion" }
        ],
        practicalSkills: ["Design and conduct experiments", "Analyze scientific data", "Write scientific papers", "Present research findings"],
        learningOutcomes: ["Conduct independent research", "Write a scientific thesis", "Defend research findings"],
        studyTips: ["Choose a topic you love", "Meet supervisor regularly", "Start writing early", "Practice defense"],
        commonMistakes: ["Topic too broad", "Poor time management", "Inadequate literature review"],
        examTips: "Defense tests your research understanding. Be prepared for methodological questions."
      },
      {
        id: "sport-placement",
        name: "Professional Placement",
        nameLatin: "Practicum Professionale",
        semester: 2,
        credits: 10,
        color: "#4caf7c",
        difficulty: 3,
        weeklyStudyHours: 15,
        description: "Professional work placement in a sports organization — coaching, fitness center, rehabilitation clinic, or sports governing body.",
        whyItMatters: "Professional placement gives you real-world experience and career connections — it's essential for employment.",
        examFormat: "Placement report (60%) + Supervisor evaluation (40%)",
        hours: { lecture: 0, practice: 0, lab: 0 },
        topics: ["Professional practice", "Coaching in practice", "Client management", "Program delivery", "Professional communication", "Ethics in practice", "Career development", "Networking"],
        keyConcepts: ["Theory must translate to practice", "Professional communication is essential", "Continuous learning is part of professional development", "Networking builds career opportunities"],
        highYieldFacts: ["Most sports science graduates find jobs through placement connections", "Professional certifications enhance employability", "Portfolio evidence demonstrates competency"],
        mnemonics: [
          { term: "Professional Practice", mnemonic: "PPCE — Professional, Portfolio, Communication, Ethics" }
        ],
        practicalSkills: ["Apply knowledge in professional settings", "Work with athletes and clients", "Manage training programs", "Build professional networks"],
        learningOutcomes: ["Demonstrate professional competency", "Apply academic knowledge in practice", "Reflect on professional development"],
        studyTips: ["Be proactive during placement", "Document everything for your report", "Network with professionals", "Seek feedback actively"],
        commonMistakes: ["Being passive during placement", "Not documenting experiences", "Missing networking opportunities"],
        examTips: "Placement report should demonstrate learning outcomes. Be specific about what you learned."
      }
    ]
  }
};
