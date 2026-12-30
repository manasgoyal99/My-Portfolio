export type ProjectCategory =
  | "AI & GenAI"
  | "Machine Learning"
  | "Web Apps";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  accentHex: string;
  description: string;
  technologies: string[];
  features: string[];
  highlights: { label: string; value: string }[];
  githubUrl: string | null;
  demoUrl: string | null;
  status: "Completed" | "In Progress";
  statusNote: string;
  previewType:
    | "voice"
    | "mediqueue"
    | "stock"
    | "house"
    | "student"
    | "hotel"
    | "medihistory"
    | "insurance";
}

export interface ApproachStage {
  step: string;
  title: string;
  summary: string;
  tools: string[];
  output: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface TimelineStage {
  stage: string;
  title: string;
  context: string;
  description: string;
  focus: string[];
}

export const PERSONAL_INFO = {
  name: "Manas Goyal",
  handle: "@manasgoyal99",
  monogram: "MG",
  role: "AI/ML Developer | Python Developer | GenAI Developer",
  headline: "I Build Intelligent Applications That Turn Ideas Into Reality.",
  heroDescription:
    "Building practical Artificial Intelligence, Machine Learning, Deep Learning, and Python applications with structured engineering and clean interfaces.",
  intro:
    "I am an AI/ML, Python, and GenAI Developer passionate about turning raw datasets and real-world ideas into intelligent, dependable software. From data preprocessing and predictive modeling to Flask and Streamlit applications, I focus on practical systems built cleanly.",
  location: "Haryana, India",
  email: "manasgoyal99@gmail.com",
  github: "https://github.com/manasgoyal99",
  linkedin: "https://www.linkedin.com/in/manas-goyal-08ba4b352/",
  portfolio: "https://my-portfolio-psi-six-yhcrdavfyq.vercel.app/",
  degree: "BCA — Bachelor of Computer Applications",
  university: "Maharaja Ranjit Singh Punjab Technical University, Bathinda",
  training: "Python, Data Analysis & AI/ML Training — Excellence Technology",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "stock-market-prediction",
    title: "Stock Market Prediction",
    subtitle: "Machine Learning Financial Forecasting App",
    category: "Machine Learning",
    accentHex: "#60A5FA",
    description:
      "A machine learning stock market prediction application analyzing historical price trends, moving averages, and market indicators with interactive visual forecasts.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Streamlit",
      "Yahoo Finance",
    ],
    features: [
      "Historical market data retrieval and feature preparation with Yahoo Finance & Pandas",
      "Exploratory trend, volatility, and correlation charts via Matplotlib & Seaborn",
      "Supervised ML price trend modeling with Scikit-learn inside an interactive Streamlit UI",
    ],
    highlights: [
      { label: "DATA", value: "Yahoo Finance" },
      { label: "ML STACK", value: "Scikit-learn" },
      { label: "INTERFACE", value: "Streamlit App" },
    ],
    githubUrl: "https://github.com/manasgoyal99/Stock_Market_Prediction",
    demoUrl: null,
    status: "Completed",
    statusNote: "GitHub repository linked",
    previewType: "stock",
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    subtitle: "Deep Learning MLP & Regression Application",
    category: "Machine Learning",
    accentHex: "#818CF8",
    description:
      "Residential property valuation built using Python data pipelines and a Multi-Layer Perceptron Neural Network in TensorFlow & Scikit-learn.",
    technologies: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Joblib",
    ],
    features: [
      "Structured preprocessing pipeline with scaling and categorical encoding",
      "Deep Learning MLP architecture built with TensorFlow and evaluated with MAE, RMSE & R²",
      "Reproducible Jupyter Notebook workflow (House-Price-Prediction-MLP)",
    ],
    highlights: [
      { label: "MODEL", value: "MLP Neural Net" },
      { label: "FRAMEWORK", value: "TensorFlow" },
      { label: "METRICS", value: "MAE · RMSE · R²" },
    ],
    githubUrl: "https://github.com/manasgoyal99/House-Price-Prediction-MLP",
    demoUrl: null,
    status: "Completed",
    statusNote: "Public GitHub repository verified",
    previewType: "house",
  },
  {
    id: "student-pass-fail",
    title: "Student Pass/Fail Prediction",
    subtitle: "Machine Learning Prediction Application",
    category: "Machine Learning",
    accentHex: "#A78BFA",
    description:
      "A machine learning application predicting student pass/fail outcomes from academic and study indicators inside a Streamlit web interface.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    features: [
      "Binary classification workflow built with Scikit-learn & Pandas",
      "Clean academic input validation and prediction interface",
      "Interactive probability output displayed in Streamlit",
    ],
    highlights: [
      { label: "FRAMEWORK", value: "Scikit-learn" },
      { label: "OUTPUT", value: "Binary Result" },
      { label: "UI", value: "Streamlit" },
    ],
    githubUrl: "https://github.com/manasgoyal99/Student_Pass_Fail_Prediction",
    demoUrl: null,
    status: "Completed",
    statusNote: "GitHub link preserved",
    previewType: "student",
  },
  {
    id: "mediqueue",
    title: "MediQueue Hospital Management System",
    subtitle: "Hospital Queue & Management Application",
    category: "Web Apps",
    accentHex: "#38BDF8",
    description:
      "A Flask-based hospital queue and patient workflow system built to organize patient check-ins, consultation queues, and clinical scheduling.",
    technologies: ["Python", "Flask", "HTML", "CSS"],
    features: [
      "Structured Flask routing for patient registration and queue flow",
      "Clear token and consultation status tracking views",
      "Clean HTML & CSS templates built for clinical readability",
    ],
    highlights: [
      { label: "BACKEND", value: "Python Flask" },
      { label: "INTERFACE", value: "HTML & CSS" },
      { label: "FOCUS", value: "Queue Workflow" },
    ],
    githubUrl: "https://github.com/manasgoyal99/mediqueue_project",
    demoUrl: null,
    status: "Completed",
    statusNote: "GitHub link preserved",
    previewType: "mediqueue",
  },
  {
    id: "ai-voice-studio",
    title: "AI Voice Studio",
    subtitle: "Text-to-Speech & Translation Application",
    category: "AI & GenAI",
    accentHex: "#22D3EE",
    description:
      "An interactive AI speech and translation web application that converts written text into natural-sounding audio across languages right inside the browser.",
    technologies: ["Python", "Flask", "Edge TTS", "HTML", "CSS", "JavaScript"],
    features: [
      "Neural text-to-speech generation powered by Edge TTS and Flask",
      "Multi-language text translation workflow paired with speech synthesis",
      "Browser-based audio preview and playback controls in JavaScript",
    ],
    highlights: [
      { label: "ENGINE", value: "Edge TTS" },
      { label: "BACKEND", value: "Python Flask" },
      { label: "TYPE", value: "AI Speech App" },
    ],
    githubUrl: "https://github.com/manasgoyal99/AI_Voice_Studio",
    demoUrl: null,
    status: "Completed",
    statusNote: "GitHub link preserved",
    previewType: "voice",
  },
  {
    id: "five-star-hotel",
    title: "Five Star Hotel Management System",
    subtitle: "Full-Workflow Hotel Booking & Billing App",
    category: "Web Apps",
    accentHex: "#93C5FD",
    description:
      "A Flask and SQLite hotel management application built to manage room categories, guest registration, reservations, check-in/check-out workflows, and automated GST billing.",
    technologies: ["Python", "Flask", "SQLite", "HTML", "CSS"],
    features: [
      "Room inventory management for Standard, Deluxe, and Suite tiers",
      "Guest registration, reservations, and check-in/check-out tracking",
      "Automated invoice generation with 12% GST calculation",
    ],
    highlights: [
      { label: "BACKEND", value: "Python Flask" },
      { label: "DATABASE", value: "SQLite" },
      { label: "BILLING", value: "12% GST Logic" },
    ],
    githubUrl: "https://github.com/manasgoyal99/Five_Star_Hotel",
    demoUrl: null,
    status: "Completed",
    statusNote: "GitHub link preserved",
    previewType: "hotel",
  },
  {
    id: "medihistory-ai",
    title: "MediHistory AI",
    subtitle: "Healthcare AI Workspace (Coming Soon)",
    category: "AI & GenAI",
    accentHex: "#C084FC",
    description:
      "Placeholder entry for MediHistory AI — project repository, verified features, and screenshots will be added once published.",
    technologies: ["Python", "Generative AI (Pending)"],
    features: [
      "Verified project repository and details coming soon",
      "No unverified results or placeholder claims included",
    ],
    highlights: [
      { label: "STATUS", value: "Coming Soon" },
      { label: "REPOSITORY", value: "Pending" },
      { label: "DOMAIN", value: "AI Healthcare" },
    ],
    githubUrl: null,
    demoUrl: null,
    status: "In Progress",
    statusNote: "Repository & verified details coming soon",
    previewType: "medihistory",
  },
  {
    id: "insurance-charges-prediction",
    title: "Insurance Charges Prediction",
    subtitle: "ML Estimator (Coming Soon)",
    category: "Machine Learning",
    accentHex: "#7DD3FC",
    description:
      "Placeholder entry for Insurance Charges Prediction — awaiting verified GitHub repository link, feature details, and screenshots before publication.",
    technologies: ["Python", "Machine Learning (Pending)"],
    features: [
      "Repository URL, dataset notes, and verified metrics pending",
      "Slot prepared for direct GitHub integration once published",
    ],
    highlights: [
      { label: "STATUS", value: "Coming Soon" },
      { label: "REPOSITORY", value: "Pending" },
      { label: "TASK", value: "ML Estimation" },
    ],
    githubUrl: null,
    demoUrl: null,
    status: "In Progress",
    statusNote: "Repository & verified details coming soon",
    previewType: "insurance",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    items: ["Python", "SQL"],
  },
  {
    id: "data-science",
    title: "Data Science",
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    items: ["Machine Learning"],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    items: ["Deep Learning"],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    items: ["Generative AI", "LangChain", "LLMs", "RAG"],
  },
  {
    id: "development-tools",
    title: "Development Tools",
    items: ["Flask", "Streamlit", "Git", "GitHub"],
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    step: "01",
    title: "Problem Understanding",
    summary:
      "Understand the real-world problem, define objectives, identify inputs and outputs, and determine the appropriate solution.",
    tools: ["Goal Framing", "Metric Definition"],
    output: "Clear problem definition & success metrics",
  },
  {
    step: "02",
    title: "Data Collection",
    summary:
      "Collect structured datasets, CSV files, SQL databases, and live API data.",
    tools: ["Python", "SQL", "APIs"],
    output: "Structured raw dataset ready for inspection",
  },
  {
    step: "03",
    title: "Data Cleaning",
    summary:
      "Handle missing values, duplicate records, inconsistent data types, and outliers.",
    tools: ["Pandas", "NumPy"],
    output: "Clean, reliable dataset",
  },
  {
    step: "04",
    title: "Exploratory Data Analysis",
    summary:
      "Analyze distributions, correlations, patterns, and trends using visualizations.",
    tools: ["Matplotlib", "Seaborn"],
    output: "Visual patterns & hypotheses",
  },
  {
    step: "05",
    title: "Feature Engineering",
    summary:
      "Select important features, encode categorical variables, scale numerical values, and prepare meaningful inputs.",
    tools: ["Feature Engineering", "Encoding", "Scaling"],
    output: "Model-ready feature matrix",
  },
  {
    step: "06",
    title: "Model Development",
    summary:
      "Train Machine Learning and Deep Learning models cleanly on prepared features.",
    tools: ["Machine Learning", "Deep Learning", "TensorFlow"],
    output: "Trained candidate models",
  },
  {
    step: "07",
    title: "Model Evaluation",
    summary:
      "Evaluate model performance using suitable metrics and refine iteratively.",
    tools: ["Accuracy", "MAE", "RMSE", "R²"],
    output: "Validated model performance",
  },
  {
    step: "08",
    title: "Deployment",
    summary:
      "Deploy the final model using an interactive interface or web application.",
    tools: ["Flask", "Streamlit"],
    output: "Interactive web application",
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    stage: "Stage 01",
    title: "Python & SQL Foundation",
    context: "Core Programming",
    description:
      "Built strong fundamentals in Python programming logic, object-oriented scripting, and structured SQL queries.",
    focus: ["Python", "SQL", "Git", "GitHub"],
  },
  {
    stage: "Stage 02",
    title: "Data Science & Analysis",
    context: "Exploratory Data Workflows",
    description:
      "Practiced cleaning, reshaping, and visualizing real datasets using NumPy, Pandas, Matplotlib, and Seaborn.",
    focus: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    stage: "Stage 03",
    title: "Machine Learning & Deep Learning",
    context: "Predictive Modeling",
    description:
      "Built supervised Machine Learning and Deep Learning workflows covering financial trend analysis, house valuation, and student prediction.",
    focus: ["Machine Learning", "Deep Learning", "Scikit-learn", "TensorFlow"],
  },
  {
    stage: "Stage 04",
    title: "Generative AI & Web Deployment",
    context: "LLMs, LangChain, RAG & Apps",
    description:
      "Exploring Generative AI, LangChain, LLMs, and RAG alongside deploying Python applications with Flask and Streamlit.",
    focus: ["Generative AI", "LangChain", "RAG", "Flask", "Streamlit"],
  },
];
