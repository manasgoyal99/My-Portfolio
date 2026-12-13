export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Machine Learning" | "Data Analytics" | "AI & Web Apps";
  description: string;
  technologies: string[];
  features: string[];
  highlights: { label: string; value: string }[];
  githubUrl: string | null;
  demoUrl: string | null;
  statusNote: string;
  previewType:
  | "tradewise"
  | "student"
  | "house"
  | "mediqueue"
  | "voice"
  | "ecommerce"
  | "hotel";   
}

export interface PhilosophyItem {
  number: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  tag: string;
  items: string[];
}

export interface TimelineItem {
  id: string;
  phase: string;
  title: string;
  organization: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  location: string;
  notes: string;
  isPlaceholder: boolean;
}

export interface ArticleItem {
  id: string;
  title: string;
  category:
    | "Python"
    | "Machine Learning"
    | "Data Analysis"
    | "Artificial Intelligence"
    | "Generative AI";
  status: "Draft / Placeholder";
  readTime: string;
  summary: string;
  takeaways: string[];
}

export const PERSONAL_INFO = {
  name: "Manas Goyal",
  monogram: "MG",
  title: "Aspiring AI & GenAI Developer",
  eyebrow: "ASPIRING AI & GENAI DEVELOPER · ML SYSTEMS",
  location: "Haryana, India",
  github: "https://github.com/manasgoyal99",
  linkedin: "https://www.linkedin.com/in/manas-goyal-08ba4b352/",
  email: "manasgoyal99@gmail.com",
  profileImage: "/images/manas-portrait.jpg",
  aboutText:
    "I am an aspiring AI and Generative AI Developer from Haryana, India, currently pursuing my BCA and passionate about creating intelligent applications, machine learning solutions and modern software products. I enjoy learning new technologies and transforming ideas into practical projects.",
  journeyNote:
    "Focused on building a strong foundation across Python, data analysis, classical machine learning algorithms, and emerging Generative AI workflows—turning concepts into interactive dashboards, predictive models, and practical web applications.",
  interests: [
    "Artificial Intelligence",
    "Generative AI",
    "Machine Learning",
    "Python Development",
    "Data Analysis",
    "AI-powered applications",
  ],
};

export const PHILOSOPHY_ITEMS: PhilosophyItem[] = [
  {
    number: "01",
    title: "Curious",
    description:
      "Always learning new technologies, exploring how models think, and questioning how systems work under the hood.",
  },
  {
    number: "02",
    title: "Practical",
    description:
      "Building real-world applications that turn notebooks, datasets, and predictive logic into usable software.",
  },
  {
    number: "03",
    title: "Innovative",
    description:
      "Exploring new AI technologies, speech synthesis, and Generative AI workflows to create smarter user experiences.",
  },
  {
    number: "04",
    title: "Consistent",
    description:
      "Improving through continuous practice—refining code quality, feature engineering, and problem-solving every day.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming",
    tag: "CORE LANGUAGES",
    items: ["Python", "SQL"],
  },
  {
    category: "Libraries",
    tag: "DATA & COMPUTING",
    items: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-learn"],
  },
  {
    category: "Machine Learning",
    tag: "ALGORITHMS & TUNING",
    items: [
      "Linear Regression",
      "Logistic Regression",
      "KNN",
      "Decision Tree",
      "Random Forest",
      "Naive Bayes",
      "SVM",
      "Ridge and Lasso",
      "Gradient Boosting",
      "XGBoost",
      "Feature Engineering",
      "Hyperparameter Tuning",
    ],
  },
  {
    category: "Development",
    tag: "FRAMEWORKS & TOOLS",
    items: [
      "Flask",
      "Streamlit",
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
    ],
  },
  {
    category: "AI",
    tag: "INTELLIGENT SYSTEMS",
    items: [
      "Generative AI fundamentals",
      "NLP fundamentals",
      "AI application development",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "tradewise",
    title: "TradeWise",
    subtitle: "Stock Market Analytics Dashboard",
    category: "Data Analytics",
    description:
      "An interactive stock market analytics dashboard built to track historical trends, visualize price movements, and explore market metrics using live financial data.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Yahoo Finance",
      "Plotly",
      "Matplotlib",
      "Streamlit",
    ],
    features: [
      "Interactive candlestick and trend visualizations powered by Plotly",
      "Historical stock data retrieval via Yahoo Finance integration",
      "Moving averages and statistical summary calculations with Pandas & NumPy",
    ],
    highlights: [
      { label: "DATA SOURCE", value: "Yahoo Finance" },
      { label: "VISUALIZATION", value: "Plotly + Matplotlib" },
      { label: "INTERFACE", value: "Streamlit App" },
    ],
    githubUrl: "https://github.com/manasgoyal99/TradeWise",
    demoUrl: null,
    statusNote: "Verified public repository on GitHub",
    previewType: "tradewise",
  },
  {
    id: "student-pass-fail",
    title: "Student Pass/Fail Prediction",
    subtitle: "Machine Learning Classification Application",
    category: "Machine Learning",
    description:
      "A supervised classification web app that predicts whether a student is likely to pass or fail based on academic and study indicators using Logistic Regression.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Logistic Regression",
      "Streamlit",
    ],
    features: [
      "Trained Logistic Regression classifier with Scikit-learn preprocessing",
      "Real-time probability prediction and interactive input controls in Streamlit",
      "Clean data pipeline handling feature preparation with Pandas",
    ],
    highlights: [
      { label: "ALGORITHM", value: "Logistic Regression" },
      { label: "PIPELINE", value: "Scikit-learn" },
      { label: "INTERFACE", value: "Streamlit App" },
    ],
    githubUrl: "https://github.com/manasgoyal99/Student_Pass_Fail_Prediction",
    demoUrl: null,
    statusNote: "Verified public repository on GitHub",
    previewType: "student",
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    subtitle: "Machine Learning Regression Application",
    category: "Machine Learning",
    description:
      "A regression-based ML application designed to estimate residential property values from key housing attributes through an intuitive Streamlit interface.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    features: [
      "Feature engineering and numerical scaling for regression modeling",
      "Instant property valuation estimates from user-configured parameters",
      "Interactive Streamlit interface for testing different property profiles",
    ],
    highlights: [
      { label: "MODEL TYPE", value: "ML Regression" },
      { label: "STACK", value: "Pandas + NumPy" },
      { label: "INTERFACE", value: "Streamlit App" },
    ],
    githubUrl: "https://github.com/manasgoyal99/House-Price-Prediction",
    demoUrl: null,
    statusNote: "Verified public repository on GitHub",
    previewType: "house",
  },
  {
    id: "mediqueue",
    title: "MediQueue",
    subtitle: "Hospital Management Application",
    category: "AI & Web Apps",
    description:
      "A web-based hospital queue and patient workflow management application built with Flask to streamline appointment and patient record handling.",
    technologies: ["Python", "Flask", "HTML", "CSS"],
    features: [
      "Flask backend routing for managing patient queues and hospital workflows",
      "Structured server-rendered views crafted with clean HTML & CSS",
      "Organized interface designed for clarity in clinical scheduling",
    ],
    highlights: [
      { label: "BACKEND", value: "Python Flask" },
      { label: "FRONTEND", value: "HTML & CSS" },
      { label: "DOMAIN", value: "Clinical Queueing" },
    ],
    githubUrl: "https://github.com/manasgoyal99/mediqueue_project",
    demoUrl: null,
    statusNote: "Verified public repository on GitHub",
    previewType: "mediqueue",
  },
  {
    id: "ai-voice-studio",
    title: "AI Voice Studio",
    subtitle: "Text-to-Speech and Translation Application",
    category: "AI & Web Apps",
    description:
      "An interactive AI speech and language utility that converts written text into natural-sounding audio and supports multi-language translation in the browser.",
    technologies: [
      "Python",
      "Flask",
      "Edge TTS",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    features: [
      "Neural text-to-speech synthesis powered by Edge TTS and Flask",
      "Integrated text translation workflow across supported languages",
      "Responsive browser audio playback controls built with JavaScript",
    ],
    highlights: [
      { label: "VOICE ENGINE", value: "Edge TTS" },
      { label: "SERVER", value: "Python Flask" },
      { label: "CLIENT", value: "JS Audio UI" },
    ],
    githubUrl: "https://github.com/manasgoyal99/AI_Voice_Studio",
    demoUrl: null,
    statusNote: "Verified public repository on GitHub",
    previewType: "voice",
  },
  {
    id: "ecommerce-analytics",
    title: "E-Commerce Analytics System",
    subtitle: "E-Commerce Data Analysis Project",
    category: "Data Analytics",
    description:
      "An end-to-end exploratory data analysis project uncovering revenue drivers, customer purchasing patterns, and product performance trends across e-commerce datasets.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Data Analysis",
      "Visualization",
    ],
    features: [
      "Data cleaning, aggregation, and cohort slicing using Pandas & NumPy",
      "Visual exploration of sales trends, top categories, and order metrics",
      "Actionable analytical insights structured for business decision-making",
    ],
    highlights: [
      { label: "ANALYSIS", value: "Exploratory EDA" },
      { label: "TOOLS", value: "Pandas + NumPy" },
      { label: "REPOSITORY", value: "Link Unavailable" },
    ],
    githubUrl: null,
    demoUrl: null,
    statusNote: "GitHub repository unavailable / not published under this project name",
    previewType: "ecommerce",
  },
  {
  id: "five-star-hotel",
  title: "Five Star Hotel Management System",
  subtitle: "Hotel Management Web Application",
  category: "AI & Web Apps",
  description:
    "A Flask-based hotel management system designed to manage rooms, guest registration, reservations, check-in/check-out workflows, and automated billing with GST calculation.",
  technologies: [
    "Python",
    "Flask",
    "SQLite",
    "HTML",
    "CSS",
  ],
  features: [
    "Room management for Standard, Deluxe, and Suite categories",
    "Guest registration and booking management",
    "Check-in and check-out workflow",
    "Automated billing with 12% GST calculation",
  ],
  highlights: [
    { label: "BACKEND", value: "Python Flask" },
    { label: "DATABASE", value: "SQLite" },
    { label: "BILLING", value: "Automated GST" },
  ],
  githubUrl: "https://github.com/manasgoyal99/Five_Star_Hotel",
  demoUrl: null,
  statusNote: "Verified public repository on GitHub",
  previewType: "hotel",
},
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: "python-foundation",
    phase: "STAGE 01",
    title: "Python Learning Journey",
    organization: "Core Programming Foundation",
    description:
      "Built fluency in Python syntax, data structures, functions, problem-solving, and SQL querying for structured data workflows.",
    highlights: ["Python", "SQL", "VS Code", "Git & GitHub"],
  },
  {
    id: "data-analysis",
    phase: "STAGE 02",
    title: "Data Analysis & Visualization",
    organization: "Exploratory Data Workflows",
    description:
      "Learned data cleaning, transformation, statistical analysis, and storytelling through charts using Jupyter Notebook.",
    highlights: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    id: "machine-learning",
    phase: "STAGE 03",
    title: "Machine Learning Mastery",
    organization: "Supervised Modeling & Optimization",
    description:
      "Studied and implemented core regression, classification, ensemble methods, feature engineering, and hyperparameter tuning.",
    highlights: [
      "Scikit-learn",
      "Random Forest & XGBoost",
      "Feature Engineering",
      "Hyperparameter Tuning",
    ],
  },
  {
    id: "excellence-tech",
    phase: "STAGE 04",
    title: "Excellence Technology Learning Journey",
    organization: "Excellence Technology · Guided Training & Workshops",
    description:
      "Participated in structured training and verified workshop activities focused on applying Python, Data Science, and Machine Learning in practical environments.",
    highlights: [
      "Hands-on Labs",
      "Verified Workshop Activities",
      "Applied ML Workflows",
    ],
  },
  {
    id: "project-milestones",
    phase: "STAGE 05",
    title: "Project Development Milestones",
    organization: "End-to-End Application Building",
    description:
      "Translated theoretical knowledge into interactive applications—shipping ML predictors with Streamlit and full web tools with Flask.",
    highlights: ["TradeWise", "MediQueue", "AI Voice Studio", "ML Predictors"],
  },
  {
    id: "ai-genai",
    phase: "STAGE 06",
    title: "AI & Generative AI Exploration",
    organization: "Ongoing Learning Focus",
    description:
      "Expanding into Generative AI fundamentals, NLP fundamentals, and designing intelligent AI-powered software products.",
    highlights: ["Generative AI", "NLP Fundamentals", "AI App Development"],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: "BCA (Bachelor of Computer Applications)",
    institution: "Maharaja Ranjit Singh Punjab Technical University, Bathinda",
    duration: "[Program Years — Placeholder]",
    location: "Bathinda, Punjab",
    notes:
      "Undergraduate studies in computer applications, programming fundamentals, databases, and software development.",
    isPlaceholder: false,
  },
  {
    degree: "AI, Machine Learning & Python Training",
    institution: "Excellence Technology",
    duration: "[Program Dates — Placeholder]",
    location: "India",
    notes:
      "Practical learning journey and verified workshop activities covering Python, Data Analysis, Machine Learning, and application development.",
    isPlaceholder: false,
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: "python-clean-pipelines",
    title: "Structuring Clean Python Data Pipelines with Pandas & NumPy",
    category: "Python",
    status: "Draft / Placeholder",
    readTime: "Upcoming Note",
    summary:
      "Notes on writing readable, repeatable data preprocessing functions before feeding datasets into Scikit-learn models.",
    takeaways: [
      "Separating raw ingestion from feature transformations",
      "Vectorized operations in NumPy for cleaner data logic",
    ],
  },
  {
    id: "ml-tuning-notes",
    title: "From Baseline Models to Tuned Ensembles: XGBoost & Random Forest",
    category: "Machine Learning",
    status: "Draft / Placeholder",
    readTime: "Upcoming Note",
    summary:
      "Comparing Linear/Logistic baselines against tree-based ensembles and applying systematic hyperparameter tuning.",
    takeaways: [
      "Why simple baselines expose data leakage early",
      "Balancing bias and variance in Gradient Boosting models",
    ],
  },
  {
    id: "eda-ecommerce-insights",
    title: "Finding Meaningful Signals in E-Commerce Datasets",
    category: "Data Analysis",
    status: "Draft / Placeholder",
    readTime: "Upcoming Note",
    summary:
      "Practical exploratory analysis patterns using Matplotlib, Seaborn, and Plotly to move from raw CSVs to clear visual insights.",
    takeaways: [
      "Choosing the right chart for distribution vs. trend questions",
      "Handling missing values and outliers thoughtfully",
    ],
  },
  {
    id: "ai-flask-streamlit",
    title: "Deploying Python ML & AI Prototypes with Streamlit and Flask",
    category: "Artificial Intelligence",
    status: "Draft / Placeholder",
    readTime: "Upcoming Note",
    summary:
      "How to bridge the gap between Jupyter Notebooks and interactive browser apps people can actually test and use.",
    takeaways: [
      "When to choose Streamlit speed vs. Flask flexibility",
      "Designing intuitive input forms around model predictions",
    ],
  },
  {
    id: "genai-nlp-foundations",
    title: "Getting Started with Generative AI & NLP Fundamentals",
    category: "Generative AI",
    status: "Draft / Placeholder",
    readTime: "Upcoming Note",
    summary:
      "Exploring core concepts behind modern language models, speech synthesis workflows, and practical AI application architecture.",
    takeaways: [
      "Understanding text representation and prompt workflows",
      "Combining Edge TTS with translation for voice-first tools",
    ],
  },
];
