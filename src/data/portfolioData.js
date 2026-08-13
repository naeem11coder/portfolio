export const portfolioData = {
  personalInfo: {
    name: "Muhaiminul Islam",
    nickname: "Naeem",
    title: "Petroleum & Mining Engineering Graduate | Reservoir Simulation & ML | CO2 Sequestration",
    tagline: "Petroleum & Mining Engineering graduate applying data-driven, physics-informed modeling to subsurface energy challenges.",
    location: "Jhenaidah, Bangladesh",
    email: "muhayminoolislam@gmail.com",
    phone: "+880 1830-478505",
    linkedin: "https://linkedin.com/in/muhaiminul-islam-naeem",
    linkedinDisplay: "linkedin.com/in/muhaiminul-islam-naeem",
    github: "https://github.com",
    facebook:"https://www.facebook.com/m.i.naeemofficial/",
    facebookDisplay: "facebook.com/m.i.naeemofficial",
    twitter: "https://x.com/miNaeemofficial",
    twitterDisplay: "x.com/miNaeemofficial",
    instagram: "https://www.instagram.com/m.i.naeem/",
    instagramDisplay: "instagram.com/m.i.naeem/",
    institution: "Chittagong University of Engineering and Technology (CUET)",
    department: "Department of Petroleum and Mining Engineering (PME)",
    cgpa: "3.41 / 4.00",
    degree: "B.Sc. in Petroleum and Mining Engineering",
    duration: "Mar 2022 – Aug 2026",
    headshotUrl: "https://i.ibb.co.com/WNgm1tDk/Picsart-26-05-07-11-11-20-068.jpg"
  },

  about: {
    summary: `I am a B.Sc. Petroleum and Mining Engineering graduate from Chittagong University of Engineering and Technology (CUET) with a passion for integrating subsurface physics with machine learning. My academic journey combines traditional reservoir engineering principles with modern data science techniques to optimize energy extraction and carbon capture storage (CCS).`,
    highlights: [
      {
        title: "Reservoir Modeling & ML",
        description: "Experience with CMG GEM/IMEX simulator data and physics-informed neural network (PINN) architectures for subsurface fluid flow.",
        icon: "Cpu"
      },
      {
        title: "CO2 Sequestration Focus",
        description: "Specialized undergraduate research on modeling non-isothermal CO2 plume migration incorporating van Genuchten capillary pressure physics.",
        icon: "CloudRain"
      },
      {
        title: "Industrial Operations",
        description: "Practical exposure to oil refinery distillation unit ops (Eastern Refinery Ltd.) and underground coal & granite mining infrastructure.",
        icon: "Factory"
      },
      {
        title: "Student Leadership",
        description: "Former President of CUET SPE Student Chapter, organizing technical seminars, competitions, and field workshops.",
        icon: "Award"
      }
    ],
    targetRole: "Seeking an entry-level position in Reservoir Engineering, Subsurface Modeling, or Process & Production Engineering."
  },

  featuredThesis: {
    title: "Physics-Informed Neural Network for CO2 Plume Migration Modelling",
    subtitle: "Undergraduate Research Thesis — Dept. of PME, CUET",
    supervisor: "Aqif Hosain Khan",
    supervisorRole: "Assistant Professor, Dept. of PME, CUET",
    targetJournal: "Geoenergy Science and Engineering (Elsevier)",
    status: "Under Review / Manuscript Preparation",
    image: "/images/pinn_thesis_diagram.jpg",
    overview: "This thesis introduces a novel Physics-Informed Neural Network (PINN) workflow designed to accurately predict carbon dioxide (CO2) saturation fields and plume migration trajectories in heterogeneous geologic reservoirs during Carbon Capture and Storage (CCS). By embedding governing multiphase flow partial differential equations (PDEs) and van Genuchten capillary pressure models directly into the network loss function, the model preserves physical conservation laws while significantly reducing computational overhead.",
    keyMetrics: [
      { label: "PINN Model R² Score", value: "0.89 – 0.91", badge: "High Accuracy" },
      { label: "Baseline Pure-ML R²", value: "0.72 – 0.79", badge: "Baseline comparison" },
      { label: "Inference Speedup", value: "160x", badge: "vs CMG GEM Simulation" },
      { label: "Governing Physics", value: "van Genuchten Capillary", badge: "Physics-Informed" }
    ],
    technicalHighlights: [
      "Generated synthetic reference datasets utilizing Computer Modelling Group (CMG-GEM) compositional simulator for heterogeneous sandstone/shale formations.",
      "Formulated custom loss functions incorporating mass conservation of CO2, relative permeability curves, and capillary pressure boundary conditions.",
      "Achieved ~160x speedup over traditional finite-difference numerical solvers, enabling real-time risk assessment and plume boundary tracking for long-term sequestration safety.",
      "Evaluated performance under spatial permeability variations, porosity distribution heterogeneity, and injection pressure fluctuations."
    ],
    tags: ["Python", "PyTorch / TensorFlow", "CMG GEM", "Physics-Informed ML", "CO2 Storage", "Capillary Pressure"]
  },

  secondaryProject: {
    title: "Belt Conveyor Systems in Underground Mining and Their Application at Barapukuria Coal Mine: A Review",
    type: "Technical Poster Presentation",
    date: "Presented April 2026",
    role: "Co-Author & Lead Presenter",
    image: "/images/mining_conveyor_poster.jpg",
    description: "A comprehensive review analyzing the design specifications, material transport capacity, and operational safety mechanisms of heavy-duty belt conveyor systems operating at Barapukuria Coal Mining Company Ltd. (BCMCL), Bangladesh's primary underground coal facility.",
    keyInsights: [
      "Evaluated 4.5 km underground shaft conveyor layout handling 1,800 tonnes per hour (TPH) run-of-mine (ROM) coal transport.",
      "Analyzed belt tension dynamics, 30° troughed roller idler assemblies, and emergency pull-cord safety systems.",
      "Proposed preventative maintenance protocols for reducing belt rip occurrences under high friction and damp mine shaft conditions."
    ],
    tags: ["Underground Mining", "Barapukuria Coal Mine", "Material Transport", "Rockworks", "Mine Safety"]
  },

  skills: {
    programming: [
      { name: "Python", desc: "Data Analysis, ML/PINN Workflows, NumPy, SciPy, Matplotlib", level: 90 },
      { name: "C Programming", desc: "Algorithms, Numerical Methods, Data Structures", level: 80 },
      { name: "Machine Learning", desc: "Physics-Informed Neural Networks, Scikit-Learn, PyTorch", level: 85 }
    ],
    software: [
      { name: "CMG (Computer Modelling Group)", desc: "IMEX, GEM Reservoir Simulation & Compositional Modeling", level: 88 },
      { name: "Rockworks", desc: "Geological Modeling, Stratigraphy, Mine Layout Design", level: 82 },
      { name: "MS Excel", desc: "Advanced Engineering Calculations, Solver, VBA macros", level: 92 },
      { name: "Adobe Premiere Pro", desc: "Technical Video Documentation, Presentations", level: 85 }
    ],
    productivity: [
      { name: "MS Word & LaTeX", desc: "Scientific Documentation & Report Generation", level: 90 },
      { name: "MS PowerPoint", desc: "Executive Technical Presentations", level: 95 },
      { name: "Technical Writing", desc: "Research Papers, Safety Logs, Engineering Reports", level: 88 }
    ],
    softSkills: [
      "Team Leadership",
      "Cross-functional Communication",
      "Problem Solving under Technical Constraints",
      "Project Coordination & Logistics Management",
      "Public Speaking & Presentation"
    ],
    languages: [
      { name: "Bengali", level: "Native Proficiency" },
      { name: "English", level: "Professional Working Proficiency" },
      { name: "Chinese (Mandarin)", level: "Beginner" }
    ]
  },

  training: [
    {
      organization: "Eastern Refinery Limited (ERL) PLC",
      location: "Chattogram, Bangladesh",
      role: "Industrial Trainee (Process Operations)",
      duration: "2 Weeks Intensive Attachment",
      type: "Refinery Training",
      details: [
        "Analyzed Crude Distillation Unit (CDU) operations, atmospheric distillation columns, and product cut tray efficiencies.",
        "Inspected utility plant operations including high-pressure boilers, shell-and-tube heat exchanger networks, and cooling towers.",
        "Studied Bitumen Production Plant operations, vacuum distillation unit (VDU) feeds, and quality testing standards.",
        "Reviewed refinery safety protocols, HAZOP procedures, firefighting systems, and environmental compliance."
      ],
      badge: "Industrial Training"
    },
    {
      organization: "Barapukuria Coal Mine & Maddhapara Granite Mine",
      location: "Dinajpur, Bangladesh",
      role: "Field Study & Mining Technical Attachments",
      duration: "Technical Field Visits",
      type: "Underground & Hard Rock Mining",
      details: [
        "Studied Longwall mining operations at Barapukuria Coal Mine, face support powered roof chocks, and coal extraction sequences.",
        "Observed underground ventilation shaft networks, mine gas monitoring (methane detection), and dewatering pumping stations.",
        "Examined sublevel stoping and blasting operations at Maddhapara Granite Mining Co. Ltd. underground hard rock facility.",
        "Inspected primary jaw crushers, conveyor loading chutes, and surface stockpile logistics."
      ],
      badge: "Site Visits"
    },
    {
      organization: "National Workshop on Occupational (EHS) and Process Safety",
      location: "CUET, Chattogram",
      role: "Participant & Technical Workshop Certificant",
      duration: "2025",
      type: "Workshop",
      details: [
        "Trained on OSHA standards, Process Safety Management (PSM), risk matrix analysis, and emergency response planning.",
        "Participated in practical case studies on blowouts, chemical spill control, and subsurface pressure containment safety."
      ],
      badge: "Certification Workshop"
    }
  ],

  leadership: [
    {
      role: "President",
      organization: "CUET SPE Student Chapter 6268",
      tenure: "2024 – 2025",
      description: "Led the Society of Petroleum Engineers student section at CUET. Spearheaded technical seminars, reservoir modeling workshops, alumni webinars, and national presentation contests."
    },
    {
      role: "Vice President (Logistics)",
      organization: "CUET Model United Nations (MUN) Club",
      tenure: "2025 – 2026",
      description: "Directed logistics operations for university-wide MUN conferences, managing delegate accommodations, venue allocation, and cross-functional team execution."
    },
    {
      role: "Joint General Secretary",
      organization: "CUET Photographic Society",
      tenure: "2025 – 2026",
      description: "Coordinated university photography exhibitions, photojournalism workshops, and official event coverage for departmental engineering ceremonies."
    },
    {
      role: "Organizing Secretary",
      organization: "CUET Film Society",
      tenure: "2025 – 2026",
      description: "Organized film screenings, short film competitions, and technical cinematography sessions for student filmmakers."
    },
    {
      role: "Head of Videography",
      organization: "HULT Prize at CUET",
      tenure: "2024",
      description: "Managed video media production, promotional trailers, and main event coverage for the HULT Prize campus startup competition."
    },
    {
      role: "Volunteer Lead",
      organization: "PME Carnival & National Seminar, CUET",
      tenure: "Jul 2025",
      description: "Coordinated guest receptions, technical session schedules, and registration desks for national petroleum engineering delegates."
    }
  ],

  achievements: [
    {
      title: "Champion — CUET SPE Presentation Contest 2023",
      category: "Technical Presentation",
      description: "Awarded 1st Place for delivering an exemplary presentation on innovative subsurface reservoir energy solutions."
    },
    {
      title: "Best Mentor Award — CUET Inter-Department Debate Competition 2023",
      category: "Debate & Public Speaking",
      description: "Recognized for mentoring junior departmental debating teams to victory with structured arguments and persuasive articulation."
    }
  ],

  education: [
    {
      institution: "Chittagong University of Engineering and Technology (CUET)",
      degree: "B.Sc. in Petroleum and Mining Engineering",
      duration: "Mar 2022 – Aug 2026 (Expected)",
      grade: "CGPA: 3.41 / 4.00",
      location: "Chattogram, Bangladesh",
      notes: "Focus on Reservoir Engineering, Physics-Informed ML, CO2 Storage, Mine Design & Fluid Flow."
    },
    {
      institution: "Government Keshab Chandra College",
      degree: "Higher Secondary Certificate (HSC) — Science",
      duration: "2018 – 2020",
      grade: "GPA: 5.00 / 5.00",
      location: "Jhenaidah, Bangladesh",
      notes: "Top Distinction in Higher Mathematics, Physics, Chemistry."
    },
    {
      institution: "Jhenaidah Government High School",
      degree: "Secondary School Certificate (SSC) — Science",
      duration: "2016 – 2018",
      grade: "GPA: 5.00 / 5.00",
      location: "Jhenaidah, Bangladesh",
      notes: "Excellence Award in General Science & Mathematics."
    }
  ]
};
