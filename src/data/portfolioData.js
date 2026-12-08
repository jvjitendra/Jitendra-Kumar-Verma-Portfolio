export const PERSONAL_INFO = {
  name: "Jitendra Kumar Verma",
  role: "Full-Stack Developer | Software Engineer",
  headline: "Architecting deterministic developer tools, intelligent agent systems, and resilient full-stack platforms.",
  bio: "Computer Science & Engineering graduate from Chandigarh University (2023–2026) with deep passion for software engineering, scalable backend systems, and full-stack development. Building deterministic developer tools, AST code engines, and responsive web platforms.",
  location: "Chandigarh, India",
  email: "jvjitendra.work@gmail.com",
  socials: {
    github: "https://github.com/jvjitendra",
    linkedin: "https://www.linkedin.com/in/jvjitendra",
    instagram: "https://www.instagram.com/jv_jitendra/",
  },
  photos: {
    hero: "/assets/dp_picture.jpeg",
    campusMilestone: "/assets/curated/cu_campus_milestone.jpg",
    campusSitting: "/assets/curated/hero_cu_sitting.jpg",
  }
};

// 5 HIGH-DEPTH FLAGSHIP PROJECTS WITH VERIFIED ARCHITECTURE
export const DETAILED_PROJECTS = [
  {
    id: "devpilot",
    title: "DevPilot",
    tagline: "Deterministic AI Developer Workspace & Verification Engine",
    badge: "8th Semester Capstone",
    semester: "Semester 8 (Final Year)",
    timeline: "2026 • Production",
    repoUrl: "https://github.com/jvjitendra/DevPilot",
    liveUrl: "https://dev-pilot-ten.vercel.app",
    featuredImage: "/assets/projects/devpilot.png",
    overview: "I built DevPilot to replace unguided, hallucination-prone code generation with a bounded 9-stage deterministic pipeline. It analyzes local repository AST trees, builds structured modification plans, runs isolated Pytest verification gates, and enforces human-in-the-loop review before any code touches the repository.",
    problem: "Conventional AI coding assistants frequently hallucinate project directories, introduce breaking syntax regressions, and exfiltrate entire source repositories over public network connections without developer safety controls.",
    architecture: "Dual-tier design: React/TypeScript client-side control hub interacting with a local FastAPI backend orchestration engine. Employs a 9-stage deterministic generation pipeline: AST context extraction → symbol table analysis → diff planning → sandboxed patch generation → Pytest harness validation → human approval gate.",
    highlights: [
      "Zero Code Exfiltration: Bounded local context analyzer",
      "9-Stage Deterministic Generation Pipeline",
      "Mandatory Human-in-the-Loop Verification Gate before applying patches",
      "Token encryption via AES/Fernet for multi-provider API keys"
    ],
    stack: ["FastAPI", "Python", "React", "TypeScript", "Vite", "AST Parser", "Pytest", "AES/Fernet Encryption"]
  },
  {
    id: "vaani",
    title: "Vaani AI Workspace",
    tagline: "Calm, Multi-Modal Thought Canvas & Conversational Intelligence",
    badge: "7th Semester System",
    semester: "Semester 7",
    timeline: "2025 • Deployed",
    repoUrl: "https://github.com/jvjitendra/vaani-ai-workspace",
    liveUrl: "https://vaani-ai-workspace-frontend.vercel.app/",
    featuredImage: "/assets/projects/vaani.png",
    overview: "I developed Vaani, a celestial-themed workspace engineered for high-focus cognitive work, multi-model querying, voice interaction, and structured problem synthesis without notification friction.",
    problem: "Most AI interfaces are cluttered, high-anxiety chat streams filled with repetitive clutter, rigid linear threads, and harsh visual contrast that interrupt focused thought.",
    architecture: "React and Vite architecture featuring ambient canvas layers, dynamic prompt orchestration (Plan, Learn, Build, Research), real-time Web Audio API capture, and streaming token rendering.",
    highlights: [
      "Ambient cosmic visual language tuned for long night sessions",
      "Dynamic prompt orchestration engine with one-click intent switches",
      "Real-time voice input capture & streaming state feedback",
      "Integrated 'Neptune' focus presets and quick navigation shortcuts"
    ],
    stack: ["React", "JavaScript", "Tailwind CSS", "Web Audio API", "Lucide Icons", "Vercel"]
  },
  {
    id: "taskflow",
    title: "TaskFlow",
    tagline: "High-Focus Task Lifecycle & Priority Management Platform",
    badge: "6th Semester Product",
    semester: "Semester 6",
    timeline: "2025 • Deployed",
    repoUrl: "https://github.com/jvjitendra/task-manager",
    liveUrl: "https://task-manager-frontend-tau-lemon.vercel.app",
    featuredImage: "/assets/projects/taskflow.png",
    overview: "I built TaskFlow, a task management system engineered for clarity, state persistence, and streamlined workflow execution. It features server-side hashed authentication, organized priority lanes, and fluid state management.",
    problem: "Personal task tools often become bloated with over-engineered team settings, resulting in slow load times, complex interfaces, and poor mobile usability.",
    architecture: "Decoupled architecture: RESTful backend service with JWT authentication, robust password hashing, relational task status mappings, coupled with a responsive frontend featuring optimistic UI updates.",
    highlights: [
      "Server-side password hashing and secure token renewal cycles",
      "Optimistic UI updates for immediate priority reordering",
      "Clean minimal workspace design with zero cognitive overload",
      "Persistent session states with graceful offline fallbacks"
    ],
    stack: ["React", "Node.js", "Express", "PostgreSQL", "JWT Auth", "REST API"]
  },
  {
    id: "flipkart-analytics",
    title: "Flipkart Sales Intelligence Dashboard",
    tagline: "Interactive Retail Analytics & Revenue Optimization Suite",
    badge: "5th Semester BI Suite",
    semester: "Semester 5",
    timeline: "2024 • Analytics",
    repoUrl: null,
    liveUrl: null,
    featuredImage: "/assets/projects/flipkart_analytics.jpg",
    overview: "I built a comprehensive business intelligence dashboard modeling Flipkart e-commerce transactional data to extract actionable insights into category-level profit margins, customer return behaviors, regional demand spikes, and sales velocity.",
    problem: "Raw multi-table retail logs are unwieldy, containing inconsistent schemas, missing fulfillment markers, and fragmented buyer demographics that conceal loss-making product categories.",
    architecture: "Multi-stage Power Query ETL pipeline → Star schema data model with custom DAX measures for Year-over-Year (YoY) growth, customer churn rates, discount elasticity, and fulfillment efficiency KPIs.",
    highlights: [
      "Star schema data model connecting sales, logistics, returns, and customers",
      "Advanced DAX measures: moving averages, profit margin variances, return frequency",
      "Interactive drill-down cross-filtering across geographic territories and brands",
      "Data sanitation pipeline eliminating duplicated SKU identifiers"
    ],
    stack: ["Power BI", "DAX", "Power Query", "Excel", "Data Modeling", "Exploratory Data Analysis"]
  },
  {
    id: "ai-id-verification",
    title: "AI-Driven ID Verification & Card Synthesis",
    tagline: "Automated Identity Credential Synthesis & QR Checksum Verification",
    badge: "5th Semester Security",
    semester: "Semester 5",
    timeline: "2024 • Security",
    repoUrl: null,
    liveUrl: null,
    featuredImage: "/assets/projects/id_verification_cover.svg",
    overview: "I developed an automated identity management and credential synthesis engine in Python. It generates standardized institutional identity cards with dynamic graphical layout rendering and embedded high-density QR verification codes containing tamper-resistant checksum metadata.",
    problem: "Manual identity card generation is prone to visual inconsistencies, data entry errors, and lacks fast physical-to-digital authentication mechanisms for security checkpoints.",
    architecture: "Pipeline: User profile ingestion & strict regex validation → Pillow (PIL) 300 DPI graphical rendering engine → dynamic QR code encoder with pipe-delimited payload → automated BMP serialization and verification parser.",
    highlights: [
      "300 DPI high-resolution automated ID card rasterization via Pillow",
      "High-density dynamic QR code generation with multi-attribute payload",
      "Strict validation schemas for dates, contact numbers, and postal codes",
      "Zero-dependency offline operation ensuring identity privacy"
    ],
    stack: ["Python", "Pillow (PIL)", "QR Code", "Regex", "Data Validation", "CLI"]
  },
  {
    id: "user-management-api",
    title: "Student Attendance & User Management REST API",
    tagline: "High-Concurrence Scalable Backend Service with RBAC & Session Auditing",
    badge: "4th Semester Backend",
    semester: "Semester 4",
    timeline: "2024 • Backend",
    repoUrl: null,
    liveUrl: null,
    featuredImage: "/assets/projects/user_mgmt_api.jpg",
    overview: "I engineered a robust backend service for user authentication, student attendance tracking, hierarchical role-based access control (RBAC), and session auditing, with strict validation schemas and database transaction safety.",
    problem: "Academic management backends frequently suffer from concurrency race conditions during attendance bursts, unvalidated request bodies, SQL injection vulnerabilities, and proper password salting.",
    architecture: "Layered backend architecture: Controller Layer → Service Business Logic → DAO Data Access → Database Engine. Implements Argon2 / bcrypt hashing, attendance lifecycle endpoints, and structured OpenAPI / Swagger documentation.",
    highlights: [
      "Granular RBAC with role inheritance (Superadmin, Faculty, Auditor, Student)",
      "Automated attendance logging with timestamp and student verification",
      "Strict data validation and sanitization using declarative Pydantic schemas",
      "Comprehensive OpenAPI (Swagger) live interactive documentation"
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Pydantic", "Pytest", "Swagger UI"]
  }
];

// High-impact technical competencies across SDE, Full-Stack & Systems
export const SKILL_GROUPS = [
  {
    category: "Programming Languages",
    description: "Core algorithms, data structures, and production-grade languages",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "C++", "SQL"]
  },
  {
    category: "Frontend Development",
    description: "Responsive, accessible, stateful web applications & interactive UI",
    skills: ["React", "Next.js", "Vite", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI Development"]
  },
  {
    category: "Backend Development",
    description: "Scalable server architectures, RESTful APIs, and data validation",
    skills: ["FastAPI", "Flask", "Node.js", "Express.js", "REST APIs", "SQLAlchemy", "Pydantic"]
  },
  {
    category: "Databases",
    description: "Relational data modeling, query optimization, and persistent storage",
    skills: ["PostgreSQL", "MySQL", "SQLite"]
  },
  {
    category: "AI & Intelligent Applications",
    description: "LLM integration, AST-based analysis, and prompt-driven workflows",
    skills: ["Google Gemini API", "Groq API", "AST Parsing", "AI Integration", "Prompt Engineering"]
  },
  {
    category: "Testing & Quality Assurance",
    description: "Automated verification, unit/integration suites, and regression checks",
    skills: ["Vitest", "Pytest", "JSDOM", "Node Testing", "Browser Testing", "Regression Testing"]
  },
  {
    category: "Developer Tools & Deployment",
    description: "Version control, containerization, API testing, and cloud delivery",
    skills: ["Git", "GitHub", "Docker", "Postman", "Vercel"]
  },
  {
    category: "Security & Performance",
    description: "Hardened web policies, encryption, auth, and client-side compute",
    skills: ["Content Security Policy", "CSP Nonces", "Strict-Dynamic", "JWT Authentication", "AES Encryption", "Fernet Encryption", "WebAssembly", "Web Workers"]
  }
];

// Complete Education details
export const EDUCATION_LIST = [
  {
    degree: "B.E. in Computer Science & Engineering (LEET)",
    school: "Chandigarh University",
    location: "Punjab, India",
    period: "2023 — 2026",
    grade: "CGPA: 7.32 / 10",
    leadershipRole: "Class Representative (CR) • 4 Consecutive Semesters",
    highlights: "I secured direct 2nd-year admission (Semester 3) as a Lateral Entry (LEET) engineering student following my diploma merit. I balanced advanced computer science coursework with active student stewardship, serving as elected Class Representative (CR) across 4 consecutive semesters (Semesters 3, 4, 5 & 6) while ranking in the Top 10 in university examinations in every semester.",
    points: [
      "Elected Class Representative (CR) continuously across 4 consecutive semesters (Semesters 3, 4, 5 & 6), driving student-faculty coordination, lab allocations, and deadline enforcement",
      "Secured direct 2nd-year entry via Lateral Entry (LEET), completing 4-year degree requirements in 3 academic years with zero backlogs",
      "Ranked in Top 10 in university examinations across all semesters (CGPA: 7.32 / 10)",
      "Coordinated directly with Department Heads (HOD) and senior professors for departmental hackathons, symposiums, and student initiatives"
    ],
    photo: "/assets/curated/cu_campus_milestone.jpg",
    sittingPhoto: "/assets/curated/hero_cu_sitting.jpg"
  },
  {
    degree: "Diploma in Engineering",
    school: "Aryan Institute of Engineering & Technology (AIET)",
    location: "Bhubaneswar, Odisha",
    period: "Completed in 2023",
    grade: "Score: 71.81%",
    leadershipRole: "Class Representative (CR) • All 3 Years",
    highlights: "I served as the elected Class Representative (CR) across all 3 years for my section. I managed student-faculty coordination, departmental laboratory sessions, and major college events with high commendation from the Principal and Department HOD.",
    points: [
      "Elected Class Representative (CR) across all 3 academic years (6 semesters) for my section, coordinating schedules, assignments, and faculty communication",
      "Ranked in Top 5 students across the entire engineering cohort (Score: 71.81%) with consistent academic standing",
      "Spearheaded organization of departmental cultural functions, technical events, and student symposiums with high commendation from the Principal and HOD",
      "Maintained 100% operational discipline, student advocacy, and flawless laboratory coordination"
    ],
    photo: null,
    sittingPhoto: null
  },
  {
    degree: "Secondary School Examination (Class X)",
    school: "Bharat Singh Public School",
    location: "Bokaro, Jharkhand",
    period: "CBSE Board",
    grade: "CGPA: 8.2 / 10",
    leadershipRole: "Gandhi House Captain & Head",
    highlights: "I enrolled in Class 4 and maintained continuous academic excellence and leadership through Class 10. I was selected as Gandhi House Captain to head student council activities and lead inter-house competitions.",
    points: [
      "Appointed Gandhi House Captain & Head: led student body council, organized annual sports, cultural fests, and inter-house debates",
      "Maintained Top 5 academic standing consecutively from Class 6 through Class 10",
      "Achieved CGPA: 8.2 / 10 in CBSE Class X Board Examination with distinction in Mathematics and Science",
      "Awarded multiple school recognitions for disciplined conduct, event coordination, and team leadership"
    ],
    photo: null,
    sittingPhoto: null
  }
];

// All 9 travel & motorcycle lifestyle photographs (No repetition)
export const TRAVEL_GALLERY_ALL = [
  {
    id: "t-1",
    title: "Midnight Monochrome",
    tag: "Chandigarh, India",
    src: "/assets/gallery/01_streetwear_mirror.jpg",
    caption: "Late-night build sessions and casual downtime in Chandigarh. Unwinding between deep terminal sprints."
  },
  {
    id: "t-2",
    title: "Mountain Ridges & Clear Skies",
    tag: "Mussoorie, Uttarakhand, India",
    src: "/assets/gallery/02_mussoorie_ridge.jpg",
    caption: "High-ridge overlook by the Queen of Hills in Mussoorie. Clear mountain horizons to reset perspective."
  },
  {
    id: "t-3",
    title: "Highway Tunnel Expedition",
    tag: "Barog Tunnel, Himachal Pradesh",
    src: "/assets/gallery/03_tunnel_bike.jpg",
    caption: "Early morning solo motorcycle ride cruising through the mountain pass of Barog Tunnel. Pure rhythm and road ahead."
  },
  {
    id: "t-4",
    title: "Off-Road Himalayan Trails",
    tag: "Kasol, Parvati Valley, Himachal Pradesh",
    src: "/assets/gallery/04_enfield_mountain.jpg",
    caption: "Riding the Royal Enfield through unpaved hillside trails in Kasol, Parvati Valley. Demands patience, balance, and quiet focus."
  },
  {
    id: "t-5",
    title: "Rock Garden Sculpture Trails",
    tag: "Rock Garden, Chandigarh, India",
    src: "/assets/gallery/05_rock_garden_chandigarh.jpg",
    caption: "Wandering through the iconic stone mosaic corridors and open courtyards of Rock Garden on a sunny afternoon."
  },
  {
    id: "t-6",
    title: "Sunny Roadside Pitstop",
    tag: "Shimla, Himachal Pradesh",
    src: "/assets/gallery/06_sunny_highway.jpg",
    caption: "Quick roadside breather under bright blue skies along the winding pine highway of Shimla."
  },
  {
    id: "t-7",
    title: "Highland Breeze & Altitude",
    tag: "Chail, Himachal Pradesh",
    src: "/assets/gallery/07_outdoor_mountain_shot.jpg",
    caption: "Standing high above the cloudline on the peaceful pine ridges of Chail with endless valley views."
  },
  {
    id: "t-8",
    title: "The Alpine Ridge Corridor",
    tag: "Jibhi, Himachal Pradesh",
    src: "/assets/gallery/09_highway_landscape.jpg",
    caption: "Sweeping green alpine ridges and winding mountain passes cutting through the highland beauty of Jibhi."
  },
  {
    id: "t-9",
    title: "Valley Mist & Pine Slopes",
    tag: "Manali, Himachal Pradesh",
    src: "/assets/gallery/05_misty_valley.jpg",
    caption: "Cool morning valley mist rising through the dense pine and deodar forests of Manali. Disconnecting to recharge clarity."
  }
];

// Interactive Bot Knowledge Base with verified cross-checking
export const BOT_CROSS_CHECK = {
  greetings: "Hi! I'm my verified portfolio assistant. I can answer questions about my software engineering projects, tech stack, suitable job roles, academic standing, or direct contact info. What would you like to explore?",
  roles: "💻 **Technical Capabilities & Practical Focus**:\n• **Software Developer & Full-Stack Builder**: Practical experience building responsive web platforms with React, TypeScript, FastAPI, and Node.js.\n• **Backend & Systems Software**: Designing high-throughput REST APIs, relational database schemas, Argon2 security, and Pytest verification.\n• **Data Analytics & BI**: Business intelligence dashboards with Power BI, Star Schema, and DAX modeling.\n\n🌟 **Academic & Leadership Standing**: 3 live deployed platforms, elected Class Representative (CR) across both colleges, and top 10 examination rank in every semester.",
  devpilot: "🛠️ **DevPilot (8th Sem Final Year Capstone)**:\n• Deterministic AI developer workspace.\n• Uses local AST parsing and isolated Pytest verification gates.\n• Mandatory human-in-the-loop review before any patch is applied.\n• Zero code exfiltration with 100% local FastAPI backend execution.",
  vaani: "🌌 **Vaani AI Workspace (7th Sem)**:\n• Ambient celestial-themed AI workspace.\n• Real-time voice capture via Web Audio API.\n• Dynamic intent switching (Plan, Learn, Build, Research) with ultra-fast token streaming.",
  taskflow: "📋 **TaskFlow (6th Sem)**:\n• High-focus task and priority lifecycle platform.\n• Server-side hashed authentication (JWT) with optimistic UI updates for instant drag-and-drop feedback.",
  flipkart: "📊 **Flipkart Sales Intelligence (5th Sem)**:\n• Business intelligence dashboard modeling transactional retail data.\n• Power BI Star Schema, DAX metrics (YoY growth, margin variances, return frequencies).",
  idverification: "🪪 **AI-Driven ID Verification & Card Synthesis (5th Sem)**:\n• Automated identity credential synthesis built in Python.\n• Dynamic 300 DPI graphical ID card generation with Pillow (PIL).\n• High-density QR verification codes with multi-attribute checksum payloads.",
  usermgmt: "🔐 **Student Attendance & User Management REST API (4th Sem)**:\n• High-concurrency backend built with FastAPI, PostgreSQL, and SQLAlchemy.\n• Hierarchical Role-Based Access Control (RBAC), student attendance tracking, Argon2 password hashing, and live Swagger documentation.",
  education: "🎓 **Academic & Leadership Background**:\n1. **Chandigarh University**: B.E. Computer Science (2023–2026, CGPA: 7.32/10). Admitted as LEET student, elected Class Representative (CR) for 4 consecutive semesters (3rd–6th), top 10 examination rank in every semester.\n2. **AIET Bhubaneswar**: Diploma in Engineering (Completed in 2023, Score: 71.81%). Elected Class Representative (CR) all 3 years, top 5 cohort rank.\n3. **Bharat Singh Public School**: CBSE Class 10 (CGPA: 8.2/10). Elected Gandhi House Captain & Head, top 5 rank Classes 6–10.",
  location: "📍 **Hometown & Current Base**:\n• **Hometown & Roots**: Ranchi, Jharkhand, India.\n• **Current Academic Base**: Chandigarh University, Punjab.\n• **Relocation & Availability**: Open to on-site, hybrid, and remote software engineering opportunities across India (Bengaluru, Hyderabad, Pune, Gurugram, Noida).",
  stack: "⚡ **Core Technical Stack**:\n• **Languages**: Python, TypeScript, JavaScript, SQL, Java, C++\n• **Backend**: FastAPI, Node.js, Express, REST APIs, PostgreSQL, SQLite, SQLAlchemy, JWT Auth\n• **Frontend**: React, Vite, Tailwind CSS, Web Audio API\n• **Data & BI**: Power BI, DAX, Star Schema, Power Query\n• **DevOps & Verification**: Git & GitHub, Pytest, Postman, Linux CLI",
  contact: "📬 **Contact Jitendra**:\n• **Email**: jvjitendra.work@gmail.com\n• **LinkedIn**: linkedin.com/in/jvjitendra\n• **GitHub**: github.com/jvjitendra\n• **Instagram**: @jv_jitendra",
  marvedge: "💼 **Marvedge — Full-Stack Developer Intern (November 2026 – Present)**:\n• **Individual & Shared Contributions**: Built and verified client-side media tools including MP4 to GIF, GIF Compressor (sample GIF reduced from ~450.4 KB to 61.2 KB, ~86% smaller), Favicon Generator, and Shared Video Core.\n• **Engineering & Security**: TypeScript typechecking, Vitest (JSDOM & Node suites), production build verification, per-request CSP nonce handling, strict-dynamic policy, and Git/PR collaboration.",
  default: "I can verify any detail on this page! You can ask about **Marvedge Internship**, **Software Projects**, **DevPilot**, **Vaani**, **TaskFlow**, **Flipkart Analytics**, **ID Verification**, **Attendance API**, **Tech Stack**, **Education & Leadership**, **Hometown (Ranchi)**, or **Contact info**."
};

export const WORK_EXPERIENCE = [
  {
    id: "marvedge",
    company: "Marvedge",
    position: "Full-Stack Developer Intern",
    startDate: "November 2026",
    endDate: "Present",
    location: "Remote / India",
    summary:
      "I'm engineering browser-first media processing utilities, shared video infrastructure, and security-hardened web workflows with a focus on client-side performance, deterministic validation, and strict Content Security Policy compliance.",
    workAreas: [
      {
        id: "mp4-to-gif",
        title: "MP4 to GIF",
        ownership: "Individual Contribution",
        description:
          "I built the end-to-end video conversion workflow featuring trimming, output width/frame-rate/color-count controls, live preview, duration limits, worker-based encoding, and input/output validation.",
        tags: ["Web Workers", "Video Trimming", "Canvas/GIF", "Validation"]
      },
      {
        id: "gif-compressor",
        title: "GIF Compressor",
        ownership: "Individual Contribution",
        description:
          "I implemented GIF compression and file-size optimization workflows with output validation and responsive UX. In a verified sample test, I reduced a sample GIF from ~450.4 KB to 61.2 KB (~86% smaller).",
        tags: ["Compression", "Optimization", "Output Validation", "UX"]
      },
      {
        id: "favicon-generator",
        title: "Favicon Generator",
        ownership: "Individual Contribution",
        description:
          "I developed image cropping, multi-resolution icon-size generation, favicon output handling, cross-size visual consistency checks, and streamlined user-facing controls.",
        tags: ["Image Cropping", "Multi-Size Icons", "Cross-Size Consistency"]
      },
      {
        id: "shared-video-core",
        title: "Shared Video Core",
        ownership: "Shared / Team Contribution",
        description:
          "I contributed to the reusable video-processing architecture, probe/processing utilities, cross-tool integration support, technical documentation, and unit/integration validation.",
        tags: ["Shared Architecture", "Probe Utilities", "Documentation", "Testing"]
      },
      {
        id: "qa-engineering",
        title: "QA & Engineering",
        ownership: "Shared / Team Contribution",
        description:
          "I executed TypeScript typechecks, Vitest (JSDOM & Node suites), production build verification, browser smoke testing, and systematic debugging across Marvedge project releases.",
        tags: ["TypeScript", "Vitest", "JSDOM & Node", "Smoke Testing"]
      },
      {
        id: "security-privacy",
        title: "Security & Privacy",
        ownership: "Shared / Team Contribution",
        description:
          "I implemented and verified per-request CSP nonce handling, strict-dynamic policy, security header validation, worker/media CSP rules, analytics privacy/consent, and browser CSP checks.",
        tags: ["CSP Nonce", "strict-dynamic", "Security Headers", "Privacy"]
      },
      {
        id: "collaboration-git",
        title: "Collaboration & Git Workflow",
        ownership: "Shared / Team Contribution",
        description:
          "I maintained clean repository hygiene through repo inspection, branch/commit verification, PR integration validation, merge conflict inspection, and team code reviews.",
        tags: ["Git Workflow", "PR Validation", "Code Review"]
      }
    ]
  }
];

export const MARVEDGE_CASE_STUDIES = [
  {
    id: "case-mp4-to-gif",
    title: "MP4 to GIF Converter",
    ownership: "Individual",
    tagline: "Worker-based client-side video-to-GIF pipeline with live trim & encoding controls",
    problem:
      "Server-side video conversion introduces upload latency, privacy concerns, and bandwidth costs, while naive browser converters freeze the main UI thread.",
    solution:
      "Engineered a worker-based encoding workflow with interactive trimming, configurable output width, frame-rate, and color-count controls, live preview, duration limits, and strict input/output validation.",
    impact: "Zero-upload, non-blocking client-side conversion with deterministic output bounds.",
    stack: ["TypeScript", "Web Workers", "HTML5 Video", "Canvas API"]
  },
  {
    id: "case-gif-compressor",
    title: "GIF Compressor",
    ownership: "Individual",
    tagline: "Client-side GIF optimization with measurable size reduction & output validation",
    problem:
      "Unoptimized GIFs bloat web pages and fail platform upload limits, yet aggressive compression can corrupt frames or degrade legibility.",
    solution:
      "Built a structured GIF compression workflow with palette/frame optimization, output validation, and a clear before/after user-facing experience.",
    impact: "Sample benchmark: reduced a ~450.4 KB sample GIF to 61.2 KB (~86% smaller) while preserving visual clarity.",
    stack: ["TypeScript", "GIF Optimization", "Client-Side Processing", "UX"]
  },
  {
    id: "case-favicon-generator",
    title: "Favicon Generator",
    ownership: "Individual",
    tagline: "Precision image cropping and multi-size favicon synthesis",
    problem:
      "Generating consistent favicons across 16×16, 32×32, 180×180, and manifest sizes often results in blurry downscaling or misaligned crops.",
    solution:
      "Created an interactive cropping workflow with automated multi-size icon generation, favicon output handling, and cross-size consistency checks.",
    impact: "Consistent, crisp icon bundles ready for modern browsers and PWAs.",
    stack: ["TypeScript", "Canvas API", "Image Cropping", "PWA Assets"]
  },
  {
    id: "case-shared-video-core",
    title: "Shared Video Core",
    ownership: "Shared / Team",
    tagline: "Reusable video-processing architecture & probe utilities across media tools",
    problem:
      "Duplicating video probing, validation, and worker orchestration across multiple media tools creates maintenance drift and inconsistent error handling.",
    solution:
      "Co-developed a shared video-processing core with standardized probe/processing utilities, integration support, documentation, and Vitest validation.",
    impact: "Unified media pipeline powering multiple tools with shared test coverage.",
    stack: ["TypeScript", "Vitest", "Modular Architecture", "Documentation"]
  }
];
