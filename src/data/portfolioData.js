/**
 * Authoritative Portfolio Data Model for Kowsekhan K R
 * 
 * Edit this file to update projects, skills, journey milestones,
 * credentials, and profile details without touching UI components.
 */

export const personalInfo = {
  name: "Kowsekhan K R",
  role: "Data Analyst",
  tagline: "I turn data into intelligence — and intelligence into solutions that matter.",
  bio: "I use data analytics, AI, and software engineering to uncover actionable insights, solve meaningful problems, and build reliable, practical systems.",
  education: {
    degree: "B.Tech — Artificial Intelligence and Data Science",
    institution: "Kalaignar Karunanidhi Institute of Technology (KIT)",
    location: "Coimbatore, Tamil Nadu",
    batch: "2022–2026",
    verifiedGpa: "8.36 (Semester 8 GPA)",
    cgpaNote: "Provisional academic record verifies Semester 8 GPA of 8.36 with strong analytical and core computing coursework."
  },
  portrait: "/assets/profile/Personal-portrait-cutout.png",
  aboutPortrait: "/assets/profile/about-profile.png",
  email: "kowshikkr5@gmail.com",
  socials: {
    github: "https://github.com/KOWSEKHAN",
    linkedin: "https://www.linkedin.com/in/kowsekhan-k-r-",
    youtube: null, // Placeholder for now - handled gracefully in UI
    email: "kowshikkr5@gmail.com"
  },
  availability: "Available for Data Analyst & Data Science Opportunities"
};

export const skillsData = [
  {
    category: "Data Analytics",
    headline: "Primary Core Strength",
    description: "Deriving clarity from complex business metrics, shaping dimensional data models, and visualizing actionable trends.",
    prominent: true,
    skills: [
      { name: "SQL", level: "Core", notes: "Complex queries, window functions, CTEs, indexing & data aggregation" },
      { name: "MySQL", level: "Core", notes: "Relational schema design, normalization, stored procedures & views" },
      { name: "Python for Analytics", level: "Core", notes: "Data pipeline scripting, automation, statistical testing" },
      { name: "Pandas", level: "Core", notes: "Data manipulation, transformation, filtering & pivoting" },
      { name: "NumPy", level: "Core", notes: "Vectorized operations, numerical computations & array math" },
      { name: "Microsoft Excel", level: "Proficient", notes: "Pivot tables, advanced lookups, data validation, audit formulas" },
      { name: "Power BI", level: "Core", notes: "Interactive executive reports, drill-throughs, bookmarks & KPIs" },
      { name: "DAX", level: "Core", notes: "Calculated measures, context transition, time-intelligence formulas" },
      { name: "Data Cleaning & Wrangling", level: "Core", notes: "Handling missing values, outliers, standardizing heterogeneous types" },
      { name: "Exploratory Data Analysis (EDA)", level: "Core", notes: "Hypothesis validation, distribution profiling, correlation discovery" },
      { name: "Data Visualization", level: "Core", notes: "Chart design principles, cognitive visual clarity, actionable visual hierarchy" },
      { name: "Dashboard Development", level: "Core", notes: "User-centric reporting, cross-filter interaction & drill-down views" }
    ]
  },
  {
    category: "Data Science & Machine Learning",
    headline: "Analytical Intelligence",
    description: "Applying statistical learning algorithms and mathematical formulations to model patterns and forecast outcomes.",
    prominent: true,
    skills: [
      { name: "scikit-learn", level: "Core", notes: "Supervised & unsupervised learning pipelines, model serialization" },
      { name: "ML Workflows", level: "Proficient", notes: "Train-test splits, cross-validation, hyperparameter tuning" },
      { name: "Feature Preparation", level: "Proficient", notes: "Scaling, one-hot encoding, feature selection & reduction" },
      { name: "Model Evaluation", level: "Proficient", notes: "Confusion matrices, ROC-AUC, Precision/Recall, RMSE, MAE" },
      { name: "Regression & Classification", level: "Core", notes: "Linear/Logistic models, Decision Trees, Random Forests" },
      { name: "TF-IDF & Text Analysis", level: "Working Knowledge", notes: "Vectorization, lexical frequency weighting, text representations" },
      { name: "Cosine Similarity", level: "Working Knowledge", notes: "Vector similarity ranking, recommendation matching matrices" },
      { name: "Feature Embeddings", level: "Working Knowledge", notes: "High-dimensional vector representations & clustering" }
    ]
  },
  {
    category: "Programming & Software Development",
    headline: "Supporting Engineering",
    description: "Bridging analytical models with reliable software implementations, REST APIs, and responsive interfaces.",
    prominent: false,
    skills: [
      { name: "Python", level: "Advanced", notes: "Scripting, OOP, AST analysis, standard library mastery" },
      { name: "C", level: "Foundational", notes: "Memory pointers, data structures, low-level algorithm principles" },
      { name: "Object-Oriented Programming (OOP)", level: "Proficient", notes: "Encapsulation, inheritance, polymorphism, clean class architectures" },
      { name: "HTML5 & CSS3", level: "Proficient", notes: "Semantic markup, modern layout techniques, responsive systems" },
      { name: "JavaScript (ES6+)", level: "Proficient", notes: "Asynchronous programming, promises, DOM events, modern syntax" },
      { name: "React.js", level: "Proficient", notes: "Component state lifecycle, hooks, context API, client-side routing" },
      { name: "Node.js & Express.js", level: "Working Knowledge", notes: "RESTful endpoints, middleware, JWT auth, JSON schemas" },
      { name: "Django REST Framework", level: "Working Knowledge", notes: "Serialization, viewsets, API routing for machine learning models" },
      { name: "REST APIs", level: "Proficient", notes: "Contract design, status codes, payload structuring & integration" }
    ]
  },
  {
    category: "Databases & Engineering Tools",
    headline: "Infrastructure & Tooling",
    description: "Tools for persistent storage, version control, reproducible analysis, and development workflows.",
    prominent: false,
    skills: [
      { name: "MySQL", level: "Core", notes: "Relational database management, querying, index optimization" },
      { name: "MongoDB", level: "Working Knowledge", notes: "Document schema modeling, collections & aggregation pipelines" },
      { name: "Git & GitHub", level: "Proficient", notes: "Branching strategies, version control, pull requests, release tracking" },
      { name: "VS Code", level: "Core", notes: "Primary development environment, debugging, extensions & workspace configs" },
      { name: "Jupyter Notebook", level: "Core", notes: "Interactive exploratory computing, visualization & analysis notebooks" },
      { name: "Google Colab", level: "Proficient", notes: "Cloud GPU/TPU experimentation, reproducible notebook sharing" },
      { name: "Cursor AI", level: "Proficient", notes: "AI-assisted developer workflows and accelerated prototyping" }
    ]
  }
];

export const projectsData = [
  {
    id: "stock-market-analysis",
    slug: "stock-market-analysis",
    title: "Stock Market Investment Intelligence Dashboard",
    shortDescription: "Interactive Power BI dashboard leveraging DAX measures and dimensional galaxy-schema modeling to analyze NIFTY 50 historical market performance and portfolio distributions.",
    category: "Data Analytics",
    featured: true,
    accentColor: "from-blue-500 to-cyan-500",
    tags: ["Power BI", "DAX", "SQL", "NIFTY 50", "Galaxy Schema", "Portfolio Analytics", "Data Modeling"],
    links: {
      github: "https://github.com/KOWSEKHAN/stock_market_analysis.git",
      live: "https://elcotedu-my.sharepoint.com/:u:/g/personal/s0872358_edu_elcot_in/IQCIgl48Lxk4SKTw6HtffL5iARal0TxgQap5YzZCNTN1TLQ?e=4Z9tSj",
      youtube: null // Stated as placeholder in links.txt
    },
    metrics: [
      { label: "Target Index", value: "NIFTY 50 Historical" },
      { label: "Data Architecture", value: "Galaxy Dimensional Schema" },
      { label: "Core Analytics", value: "Portfolio Realized P&L & Bookmarks" },
      { label: "Role", value: "Data Analyst & Dashboard Architect" }
    ],
    overview: "A comprehensive financial intelligence and portfolio analysis dashboard built in Power BI to evaluate historical trading activities, asset allocation, and market benchmark movements. Designed with structured dimensional models and responsive visual drill-downs to empower data-backed capital analysis.",
    problemStatement: "Individual investors and analysts often struggle with fragmented transaction ledgers, making it difficult to discern true realized versus unrealized gains, benchmark against historical index trends like NIFTY 50, and identify portfolio concentration risks across multiple tickers.",
    solution: "Architected a multi-fact dimensional data model (galaxy schema) integrating transaction facts, asset dimension tables, and market pricing feeds. Built customized DAX time-intelligence and aggregation measures providing immediate drill-down views by ticker, sector, and trade horizon.",
    keyVisuals: [
      "Portfolio Total Value Trend Over Time",
      "Cumulative Buy Value versus Realized Sell Value",
      "Realized Profit & Loss Distribution by Individual Stock Ticker",
      "Current Holding Distribution & Sector Concentration",
      "Dynamic KPI Cards: Total Invested, Current Net Worth, Win/Loss Ratio"
    ],
    techDetails: [
      { name: "Power BI Desktop & Service", detail: "Report authoring, interactive bookmarking, drill-through pages, and web-sharing integration." },
      { name: "DAX (Data Analysis Expressions)", detail: "Authored measures for rolling metrics, time intelligence, dynamic ranking, and context-transition calculations." },
      { name: "Data Modeling", detail: "Implemented Star/Galaxy schema with clean Conformed Dimensions (Date, Security Ticker, Asset Class) to optimize engine compression and query speed." },
      { name: "ETL & Power Query", detail: "Extracted and sanitized raw trade statements, handled nulls and corporate action splits, and unified timestamp granularity." }
    ],
    limitations: "This project provides historical observational portfolio intelligence and retrospective analytics. It does not provide automated trading algorithms, financial advisories, or speculative price forecasting guarantees.",
    learnings: "Mastered multi-table context transitions in DAX, optimized Power BI VertiPaq engine storage via integer surrogate keys, and refined cognitive design principles for executive-level financial reporting."
  },
  {
    id: "predictive-fleet-maintenance-platform",
    slug: "predictive-fleet-maintenance-platform",
    title: "Predictive Fleet Maintenance & Tyre Analytics Platform",
    shortDescription: "Machine-learning driven fleet maintenance platform combining simulated vehicular telemetry and tyre degradation dynamics to estimate remaining distance and flag failure risks.",
    category: "Data Science & ML",
    featured: true,
    accentColor: "from-emerald-500 to-teal-500",
    tags: ["Python", "scikit-learn", "Django REST", "React", "Predictive Analytics", "Fleet Telemetry", "Feature Engineering"],
    links: {
      github: "https://github.com/KOWSEKHAN/predictive-fleet-maintenance-platform",
      live: "https://predictive-fleet-maintenance-platfo.vercel.app/",
      youtube: null
    },
    metrics: [
      { label: "Reported Test Accuracy", value: "98.3% (Simulated Split)" },
      { label: "Reported Distance RMSE", value: "2,698 km (Synthetic Eval)" },
      { label: "Backend API", value: "Django REST Framework" },
      { label: "Frontend", value: "React Dashboard" }
    ],
    overview: "An end-to-end predictive maintenance system addressing commercial transportation risks by tracking simulated tyre degradation indicators—such as tread wear, temperature anomalies, inflation pressure variations, and route load dynamics—to forecast replacement windows prior to critical road failure.",
    problemStatement: "Unexpected tyre blowouts and premature wear account for substantial fleet downtime, heightened fuel consumption, and severe safety hazards. Traditional calendar-based maintenance schedules fail to account for dynamic driving conditions and surface friction.",
    solution: "Engineered a dual-model predictive architecture: a classification model to categorize immediate tyre condition health states (Optimal, Warning, Critical) and a regression estimator to predict remaining usable kilometers based on historical operational stress patterns.",
    systemArchitecture: [
      "Telemetry Simulation Engine: Generates realistic multi-vehicle sensor metrics (pressure, tread depth, temperature, load weight, road roughness).",
      "ML Inference Pipeline: Preprocesses sensor readings and passes features through trained scikit-learn models.",
      "Django REST API: Exposes RESTful endpoints for vehicle health status, alert thresholds, and fleet summaries.",
      "React Frontend: Visualizes fleet status cards, real-time alerts, maintenance countdowns, and diagnostic drill-downs."
    ],
    technicalQualification: "The metrics reported in research tests (0.9830 condition accuracy, 2698.67 km remaining distance RMSE) reflect validation splits on controlled synthetic and simulated telemetry data. Commercial physical fleets would require calibration against hardware CAN bus sensors and environmental drift.",
    limitations: "Evaluated on simulated fleet telemetry streams rather than direct hardware OBD-II/CAN-bus physical telemetry.",
    learnings: "Deepened expertise in feature engineering for multi-variable regression, serialization of scikit-learn pipelines with joblib, and structuring clean API boundaries between Python data services and modern React frontends."
  },
  {
    id: "mentor-connect",
    slug: "mentor-connect",
    title: "MentorConnect — Collaborative Mentorship Platform",
    shortDescription: "Full-stack networking application connecting learners with industry mentors, featuring real-time messaging, structured roadmaps, and payment flow integration.",
    category: "Software Development",
    featured: true,
    accentColor: "from-indigo-500 to-purple-500",
    tags: ["React", "Vite", "Node.js", "Express", "MongoDB", "Socket.IO", "JWT", "Tailwind CSS"],
    links: {
      github: "https://github.com/KOWSEKHAN/mentor_connect",
      live: "https://mentor-connect-iota-flax.vercel.app/",
      youtube: null
    },
    metrics: [
      { label: "Architecture", value: "MERN Stack + WebSockets" },
      { label: "Communication", value: "Real-time Socket.IO" },
      { label: "Authentication", value: "JWT & Bcrypt" },
      { label: "Status", value: "Active Development / Core Implemented" }
    ],
    overview: "A comprehensive mentorship and career guidance platform built to streamline the connection between aspiring technologists and established mentors. Features role-based discovery, direct booking sessions, real-time communication channels, and modular learning roadmaps.",
    problemStatement: "Students and early-career developers frequently lack direct, structured access to seasoned industry professionals for 1-on-1 code reviews, career pathing, and resume feedback.",
    solution: "Developed a responsive web application leveraging Node.js and React with secure JWT role separation (mentor/mentee), live interactive WebSocket channels for instantaneous communication, and a transactional gateway setup for scheduled sessions.",
    implementedFeatures: [
      "Role-Based Authentication (Mentee and Mentor profiles with JWT authorization)",
      "Dynamic Mentor Search and Filter by domain skills and availability",
      "Real-Time Messaging with Socket.IO bidirectional channels",
      "Interactive Dashboard with scheduled bookings and roadmap checklists",
      "Razorpay Payment Integration workflow foundations for verified sessions"
    ],
    currentStatusNote: "Core workflows (authentication, directory search, messaging, profile dashboards) are functional and live on Vercel. Extended experimental modules like automated AI resume parsing and autonomous roadmap generation represent ongoing roadmap enhancements.",
    limitations: "High-volume media attachments in chat and production multi-region socket scaling are staged for subsequent cloud infrastructure iterations.",
    learnings: "Gained hands-on proficiency in asynchronous state synchronization, stateful WebSocket connection recovery, and cross-origin security in decoupled client-server environments."
  },
  {
    id: "python-code-visualizer",
    slug: "python-code-visualizer",
    title: "Python Code Visualizer & Execution Finder",
    shortDescription: "Interactive educational visualization tool built with Streamlit and Python AST parsing to step through runtime execution, global frames, variable mutations, and call stacks.",
    category: "Software & Algorithmic Tooling",
    featured: true,
    accentColor: "from-amber-500 to-orange-500",
    tags: ["Python", "Streamlit", "AST Parsing", "Execution Tracing", "Runtime Inspection", "Algorithms"],
    links: {
      github: "https://github.com/KOWSEKHAN/python-code-visualizer",
      live: "https://pythoncodevisualizer.streamlit.app/",
      youtube: null
    },
    metrics: [
      { label: "Interface", value: "Streamlit Cloud" },
      { label: "Core Engine", value: "Python Execution Tracing" },
      { label: "Scope", value: "Control Flow & Variable Mutation" },
      { label: "Deployment", value: "Live Streamlit Community App" }
    ],
    overview: "An educational code execution visualizer designed to demystify how Python interpreters step through scripts. Provides line-by-line stepping controls to inspect variable states, stack frames, loop iterations, and recursive function invocations in real time.",
    problemStatement: "Novice programmers and students often struggle to build an accurate mental model of variable scopes, memory references, and frame lifecycles during recursive or nested loop execution.",
    solution: "Engineered an execution tracer that records successive snapshot states of Python code execution. Displays visual representations of the global scope, local frames, active variables, and execution pointers with step-forward and step-backward controls.",
    supportedFeatures: [
      "Interactive Control Buttons: Run, Next Step, Previous Step, and Reset Execution",
      "Variable State Inspection: Real-time table displaying variable names, data types, and values",
      "Call-Stack & Scope Frames: Visual separation between global declarations and localized function scopes",
      "Syntax Scope: Supports core Python statements, variable assignments, arithmetic, conditional branching, loops (for/while), and fundamental functions"
    ],
    limitations: "Engine is tailored for educational algorithms and standard procedural/OOP syntax. It intentionally restricts arbitrary file I/O, heavy external libraries, asynchronous coroutines, and non-deterministic concurrency for sandbox safety.",
    learnings: "Deepened practical comprehension of Python's execution model, sys.settrace hooks, frame introspection, and designing intuitive pedagogical UI components."
  }
];

export const journeyMilestones = [
  {
    id: "class-12",
    period: "2020 – 2021",
    year: "2021",
    title: "Higher Secondary Certificate (Class 12)",
    institution: "CKS of PK Matriculation Higher Secondary School",
    location: "Cuddalore, Tamil Nadu",
    board: "State Board of School Examinations, Tamil Nadu",
    grade: "480.41 / 600 (80.07%)",
    highlights: [
      "Computer Science: 82.14 / 100",
      "English: 82.78 / 100",
      "General Education Curriculum: Mathematics, Physics, Chemistry, Computer Science"
    ],
    frontAsset: "/assets/journey/12th-id.jpg",
    revealAsset: "/assets/journey/12th-result.jpg",
    revealLabel: "Class 12 Official Marksheet",
    privacyMasking: "Official registration number and birth date protected for public viewing.",
    summary: "Solid foundational achievement in mathematics and computer sciences, fueling the transition into Artificial Intelligence and computational studies."
  },
  {
    id: "college",
    period: "2022 – 2026",
    year: "2022–2026",
    title: "B.Tech in Artificial Intelligence & Data Science",
    institution: "Kalaignar Karunanidhi Institute of Technology (KIT)",
    location: "Coimbatore, Tamil Nadu",
    board: "Autonomous Institution (Affiliated to Anna University)",
    grade: "Semester 8 GPA: 8.36",
    highlights: [
      "Specialized in Data Analytics, Predictive Modeling, and Machine Learning",
      "Hands-on project work in Power BI dashboarding and telemetry analytics",
      "Coursework in Database Systems, Data Structures, AI for Healthcare, and Cloud Architectures"
    ],
    frontAsset: "/assets/journey/college-id.jpg",
    revealAsset: "/assets/journey/college-result.jpg",
    revealLabel: "Provisional Semester Academic Record",
    privacyMasking: "Student registration number masked in preview for personal privacy.",
    summary: "Undergraduate degree shaping rigorous analytical thinking, predictive modeling capabilities, and practical full-stack deployment skills."
  },
  {
    id: "internship",
    period: "2024 – Present",
    year: "Target Milestone",
    title: "Industry Internship & Practical Exposure",
    institution: "Irohub Infotech / Target Industry Roles",
    location: "Coimbatore & Remote",
    board: "Professional Internship Track",
    grade: "Yet to accomplish",
    highlights: [
      "Credentialed intern badge ID (IRHCBE 0035)",
      "Focusing on real-world data pipelines, exploratory analysis, and business intelligence reporting",
      "Actively seeking high-impact Data Analyst and Data Science opportunities"
    ],
    frontAsset: "/assets/journey/intern-id.jpg",
    revealAsset: "/assets/profile/Personal-portrait-cutout.png",
    revealLabel: "Status: Yet to accomplish",
    statusPhrase: "Yet to accomplish",
    summary: "An honest, forward-looking milestone. Equipped with analytical rigor, portfolio evidence, and looking forward to driving genuine business impact."
  }
];

export const certificationsData = [
  {
    title: "Python Foundation",
    issuer: "Infosys Springboard",
    category: "Programming & Foundations",
    description: "Core Python programming principles, algorithmic logic, object-oriented concepts, and standard data structures.",
    status: "Verified Credential"
  },
  {
    title: "Data Mining",
    issuer: "NPTEL (National Programme on Technology Enhanced Learning)",
    category: "Data Science & Analytics",
    description: "Data warehousing concepts, association rule mining, clustering, classification methods, and multidimensional data models.",
    status: "Verified Credential"
  },
  {
    title: "ML Masters",
    issuer: "Altair RapidMiner Academy",
    category: "Machine Learning & Modeling",
    description: "Advanced machine learning pipelines, predictive analytics, automated model evaluation, and feature engineering workflows.",
    status: "Verified Credential"
  }
];

export const timelineClosingStatement = "Data has taught me that meaningful progress is not a leap, but an iterative convergence — finding signals through noise, validating hypotheses against reality, and constantly refining the model.";
