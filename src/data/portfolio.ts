export type ProjectCategory =
  | "AI & GenAI"
  | "Machine Learning"
  | "Data Analytics"
  | "Web Apps";

export type SmartFilterTag =
  | "ML"
  | "DL"
  | "GenAI"
  | "Python"
  | "Web Development";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  smartFilters: SmartFilterTag[];
  accentHex: string;
  description: string;
  problemSolved: string;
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

export interface ArsenalSkill {
  name: string;
  note: string;
}

export interface ArsenalCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: ArsenalSkill[];
}

export interface AIDevPillar {
  id: string;
  tag: string;
  title: string;
  description: string;
  stack: string[];
}

export interface TimelineStage {
  stage: string;
  title: string;
  context: string;
  description: string;
  focus: string[];
}

export interface EducationRecord {
  type: string;
  degree: string;
  institution: string;
  location: string;
  details: string;
}

export interface WritingPreview {
  id: string;
  title: string;
  category:
    | "Python"
    | "Machine Learning"
    | "Data Analysis"
    | "Artificial Intelligence"
    | "Generative AI";
  status: "Upcoming Preview";
  summary: string;
  outline: string[];
}

export const PERSONAL_INFO = {
  name: "Manas Goyal",
  handle: "@manasgoyal99",
  monogram: "MG",
  role: "AI/ML DEVELOPER | PYTHON DEVELOPER | ASPIRING GENAI ENGINEER",
  headline: "I Build Intelligent Applications That Turn Ideas Into Reality.",
  heroDescription:
    "Exploring Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, and Python to create practical solutions for real-world problems.",
  intro:
    "I am an AI/ML Developer, Python Developer, and Aspiring GenAI Engineer passionate about creating intelligent applications, machine learning and deep learning models, data analytics systems, and practical Python software.",
  location: "Punjab, India",
  email: "manasgoyal99@gmail.com",
  github: "https://github.com/manasgoyal99",
  linkedin: "https://www.linkedin.com/in/manas-goyal-08ba4b352/",
  portfolio: "https://my-portfolio-psi-six-yhcrdavfyq.vercel.app/",
  profileImage: "/images/manas-workspace.jpg",
  passImage: "/images/manas-pass.jpg",
};

export const TECH_TICKER_ITEMS = [
  "Python",
  "Machine Learning",
  "Generative AI",
  "LangChain",
  "RAG",
  "Ollama",
  "Scikit-learn",
  "Pandas",
  "NumPy",
  "Flask",
  "Streamlit",
  "SQL",
  "NLP Fundamentals",
  "Matplotlib",
  "Seaborn",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "stock-market-prediction",
    title: "Stock Market Prediction",
    subtitle: "Machine Learning Financial Forecasting App",
    category: "Machine Learning",
    smartFilters: ["ML", "Python"],
    accentHex: "#8B5CF6",
    description:
      "A machine learning stock market prediction application analyzing historical price trends, moving averages, and market indicators with interactive visual forecasts.",
    problemSolved:
      "Transforms noisy historical equity time-series data into clear moving-average visualizations and supervised ML trend forecasts inside an interactive dashboard.",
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
    statusNote: "GitHub repository linked (ensure public on GitHub if 404)",
    previewType: "stock",
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    subtitle: "Deep Learning MLP & Regression Application",
    category: "Machine Learning",
    smartFilters: ["ML", "DL", "Python"],
    accentHex: "#3B82F6",
    description:
      "Residential property valuation built across supervised regression and a Multi-Layer Perceptron (MLP) Neural Network using TensorFlow, Scikit-learn pipelines, and Streamlit.",
    problemSolved:
      "Helps buyers and analysts turn multi-attribute residential specifications into data-driven property valuations using preprocessing pipelines and neural regression.",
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
      "ColumnTransformer preprocessing with SimpleImputer, StandardScaler & OneHotEncoder",
      "MLP Neural Network trained in TensorFlow alongside evaluation via MAE, RMSE & R²",
      "Reproducible Jupyter Notebook & model export pipeline (House-Price-Prediction-MLP)",
    ],
    highlights: [
      { label: "ARCHITECTURE", value: "MLP Neural Net" },
      { label: "FRAMEWORK", value: "TensorFlow" },
      { label: "METRICS", value: "MAE · RMSE · R²" },
    ],
    githubUrl: "https://github.com/manasgoyal99/House-Price-Prediction-MLP",
    demoUrl: null,
    status: "Completed",
    statusNote: "Public GitHub repository verified (House-Price-Prediction-MLP)",
    previewType: "house",
  },
  {
    id: "student-pass-fail",
    title: "Student Pass/Fail Prediction",
    subtitle: "Machine Learning Classification Application",
    category: "Machine Learning",
    smartFilters: ["ML", "Python"],
    accentHex: "#F59E0B",
    description:
      "A classification application predicting student pass/fail outcomes from academic and study indicators using Logistic Regression and Scikit-learn.",
    problemSolved:
      "Identifies students at risk early based on study habits and attendance metrics so educators or learners can take proactive academic action.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Logistic Regression",
      "Streamlit",
    ],
    features: [
      "Logistic Regression binary classifier trained on academic indicators",
      "Clean feature preparation pipeline built with Pandas",
      "Interactive prediction form and probability display in Streamlit",
    ],
    highlights: [
      { label: "ALGORITHM", value: "Logistic Reg." },
      { label: "TASK", value: "Classification" },
      { label: "UI", value: "Streamlit" },
    ],
    githubUrl: "https://github.com/manasgoyal99/Student_Pass_Fail_Prediction",
    demoUrl: null,
    status: "Completed",
    statusNote: "GitHub link preserved (see also Student_Marks_Prediction)",
    previewType: "student",
  },
  {
    id: "mediqueue",
    title: "MediQueue Hospital Management System",
    subtitle: "Hospital Queue & Management Application",
    category: "Web Apps",
    smartFilters: ["Python", "Web Development"],
    accentHex: "#10B981",
    description:
      "A Flask-based hospital queue and patient workflow system built to organize patient check-ins, consultation queues, and clinical scheduling.",
    problemSolved:
      "Reduces waiting room confusion and manual token tracking by giving clinic staff and patients clear, real-time queue status and consultation visibility.",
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
    statusNote: "GitHub link preserved (ensure public if private)",
    previewType: "mediqueue",
  },
  {
    id: "ai-voice-studio",
    title: "AI Voice Studio",
    subtitle: "Text-to-Speech & Translation Application",
    category: "AI & GenAI",
    smartFilters: ["GenAI", "Python", "Web Development"],
    accentHex: "#22D3EE",
    description:
      "An interactive AI speech and translation web application that converts written text into natural-sounding audio across languages right inside the browser.",
    problemSolved:
      "Eliminates language barriers and manual voiceover friction by combining multi-language translation and natural neural speech synthesis in one streamlined web interface.",
    technologies: [
      "Python",
      "Flask",
      "Edge TTS",
      "HTML",
      "CSS",
      "JavaScript",
    ],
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
    statusNote: "GitHub link preserved (ensure public if private)",
    previewType: "voice",
  },
  {
    id: "five-star-hotel",
    title: "Five Star Hotel Management System",
    subtitle: "Full-Workflow Hotel Booking & Billing App",
    category: "Web Apps",
    smartFilters: ["Python", "Web Development"],
    accentHex: "#DFB963",
    description:
      "A Flask and SQLite hotel management application built to manage room categories, guest registration, reservations, check-in/check-out workflows, and automated GST billing.",
    problemSolved:
      "Replaces error-prone paper logs with an end-to-end digital reservation ledger tracking room availability, check-ins, and accurate 12% GST invoice generation.",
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
    subtitle: "Healthcare & AI Records Workspace (Coming Soon)",
    category: "AI & GenAI",
    smartFilters: ["GenAI", "Python"],
    accentHex: "#A855F7",
    description:
      "Placeholder entry for MediHistory AI — no public repository or project specifications have been published yet. Details and verified GitHub link will be added once available.",
    problemSolved:
      "Placeholder slot reserved for organizing and summarizing structured patient medical history workflows using Python and Generative AI.",
    technologies: ["Python", "AI / GenAI (Details Pending)"],
    features: [
      "Project specifications, screenshots, and verified metrics pending repository upload",
      "No unverified results or placeholder claims included",
    ],
    highlights: [
      { label: "STATUS", value: "Coming Soon" },
      { label: "REPOSITORY", value: "Link Pending" },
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
    subtitle: "ML Regression Estimator (Coming Soon)",
    category: "Machine Learning",
    smartFilters: ["ML", "Python"],
    accentHex: "#06B6D4",
    description:
      "Placeholder entry for Insurance Charges Prediction — awaiting verified GitHub repository link, exact feature list, and evaluation metrics before publication.",
    problemSolved:
      "Placeholder slot reserved for regression modeling of medical insurance charges from demographic and lifestyle indicators.",
    technologies: ["Python", "Scikit-learn (Details Pending)"],
    features: [
      "Repository URL, dataset notes, and verified model evaluation metrics pending",
      "Clean slot prepared to connect directly once pushed to GitHub",
    ],
    highlights: [
      { label: "STATUS", value: "Coming Soon" },
      { label: "REPOSITORY", value: "Link Pending" },
      { label: "TASK", value: "ML Regression" },
    ],
    githubUrl: null,
    demoUrl: null,
    status: "In Progress",
    statusNote: "Repository & verified details coming soon",
    previewType: "insurance",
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
    output: "Visual patterns & feature hypotheses",
  },
  {
    step: "05",
    title: "Feature Engineering",
    summary:
      "Select important features, encode categorical variables, scale numerical values, and prepare meaningful inputs.",
    tools: ["Feature Selection", "Encoding", "Scaling"],
    output: "Model-ready feature matrix",
  },
  {
    step: "06",
    title: "Model Development",
    summary:
      "Select suitable Machine Learning algorithms and train models using appropriate techniques.",
    tools: ["Scikit-learn", "TensorFlow", "Machine Learning"],
    output: "Trained candidate models",
  },
  {
    step: "07",
    title: "Model Evaluation",
    summary:
      "Evaluate model performance using suitable metrics and improve the model through experimentation.",
    tools: ["Accuracy", "Precision", "Recall", "RMSE", "R²"],
    output: "Validated & tuned model performance",
  },
  {
    step: "08",
    title: "Deployment",
    summary:
      "Deploy the final model using an interactive interface or web application.",
    tools: ["Flask", "Streamlit", "FastAPI", "Deployment"],
    output: "Live interactive web application",
  },
];

export const ARSENAL_CATEGORIES: ArsenalCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages for AI pipelines, backend logic, and web UIs",
    skills: [
      {
        name: "Python",
        note: "Primary language for data analysis, ML modeling, Flask backends, and AI applications.",
      },
      {
        name: "SQL",
        note: "Writing structured queries, filtering, joins, and aggregations for relational data.",
      },
      {
        name: "JavaScript",
        note: "Client-side audio controls, interactive browser flows, and modern React interfaces.",
      },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    subtitle:
      "Supervised, unsupervised, feature engineering, and dimensionality techniques",
    skills: [
      {
        name: "Scikit-learn",
        note: "End-to-end preprocessing, pipelines, model training, and evaluation.",
      },
      {
        name: "Regression",
        note: "Predicting continuous targets with Linear Regression, Ridge & Lasso regularization.",
      },
      {
        name: "Classification",
        note: "Binary and multi-class models using Logistic Regression, KNN, Decision Trees, Random Forest, Naive Bayes & SVM.",
      },
      {
        name: "Clustering",
        note: "Unsupervised segmentation and dimensionality reduction with K-Means, DBSCAN, PCA, and Apriori.",
      },
      {
        name: "Feature Engineering",
        note: "Feature selection, encoding, numerical scaling, and Pandas/NumPy data preparation.",
      },
      {
        name: "Pandas & NumPy",
        note: "Vectorized array math, cleaning, reshaping, grouping, and exploratory analysis.",
      },
      {
        name: "Matplotlib & Seaborn",
        note: "Custom trend charts, heatmaps, distributions, and diagnostic visualizations.",
      },
    ],
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    subtitle: "Neural architectures, multi-layer perceptrons, and DL frameworks",
    skills: [
      {
        name: "Neural Networks",
        note: "Forward propagation, activation functions, loss optimization, and layered representation learning.",
      },
      {
        name: "MLP",
        note: "Multi-Layer Perceptron architectures for non-linear classification and regression tasks.",
      },
      {
        name: "TensorFlow",
        note: "Exploring tensor graphs, model training loops, and deep learning experimentation.",
      },
      {
        name: "Keras",
        note: "Rapid high-level neural network layer composition, compilation, and validation.",
      },
    ],
  },
  {
    id: "generative-ai",
    title: "Generative AI",
    subtitle: "Large language models, retrieval architectures, and prompt workflows",
    skills: [
      {
        name: "LLMs",
        note: "Working with open-weight and hosted large language models including local testing via Ollama.",
      },
      {
        name: "LangChain",
        note: "Composing structured prompt templates, chains, and retrieval workflows.",
      },
      {
        name: "RAG",
        note: "Retrieval-Augmented Generation grounding LLM answers with external source documents.",
      },
      {
        name: "Embeddings",
        note: "Dense vector representations capturing semantic meaning across text chunks and queries.",
      },
      {
        name: "Vector Databases",
        note: "Indexing and similarity search concepts for fast semantic context lookup in RAG systems.",
      },
      {
        name: "Prompt Engineering",
        note: "Structured system instructions, few-shot patterns, and reliable output formatting.",
      },
    ],
  },
  {
    id: "development",
    title: "Development",
    subtitle: "Web frameworks, rapid ML UIs, version control, and environments",
    skills: [
      {
        name: "Flask",
        note: "Lightweight Python backend for web apps like MediQueue, AI Voice Studio, and Hotel Management.",
      },
      {
        name: "Streamlit",
        note: "Rapid interactive data apps and ML dashboards like Stock Market Prediction and Predictors.",
      },
      {
        name: "Next.js",
        note: "React App Router framework with TypeScript and Tailwind CSS powering this portfolio.",
      },
      {
        name: "Git",
        note: "Tracking code history, branching, and safe iteration workflows.",
      },
      {
        name: "GitHub",
        note: "Hosting open-source repositories, documentation, and deployment pipelines.",
      },
      {
        name: "VS Code & Jupyter",
        note: "Daily environments for Python scripting, interactive EDA, and model experimentation.",
      },
    ],
  },
];

export const ABOUT_PROFILE = {
  eyebrow: "ABOUT ME",
  heading: "Engineering Practical AI From First Principles",
  summary:
    "I am Manas Goyal, a BCA undergraduate from Haryana studying in Punjab, India, focused on building practical Artificial Intelligence, Machine Learning, Deep Learning, and Generative AI software.",
  pillars: [
    {
      title: "Technical Background",
      tag: "FOUNDATION",
      text: "Grounded in Python, SQL, Pandas, NumPy, and web engineering with Flask, Streamlit, and Next.js—turning analytical notebooks into usable software.",
    },
    {
      title: "Learning Journey",
      tag: "ACADEMICS & TRAINING",
      text: "Pursuing my Bachelor of Computer Applications (BCA) at Maharaja Ranjit Singh Punjab Technical University, Bathinda, paired with structured Python and ML training at Excellence Technology.",
    },
    {
      title: "AI & GenAI Focus",
      tag: "CORE INTERESTS",
      text: "Exploring supervised & unsupervised Machine Learning, Neural Networks (TensorFlow / Keras), and Generative AI workflows spanning LangChain, RAG, Embeddings, and local LLMs via Ollama.",
    },
    {
      title: "Professional Goals",
      tag: "DIRECTION",
      text: "Focused on internships and entry-level AI/ML Engineering roles where I can build reliable models, ship clean full-stack AI tools, and solve real-world problems.",
    },
  ],
};

export const AI_DEV_PILLARS: AIDevPillar[] = [
  {
    id: "ai-apps",
    tag: "01 // APPLICATIONS",
    title: "AI-Powered Applications",
    description:
      "Connecting Python models, speech synthesis (Edge TTS), and interactive Flask/Streamlit interfaces into tools people can directly use.",
    stack: ["Python", "Flask", "Streamlit", "Edge TTS"],
  },
  {
    id: "ml-workflows",
    tag: "02 // MODELING",
    title: "Machine Learning Workflows",
    description:
      "Building reproducible preprocessing, regression, classification, and clustering pipelines with Scikit-learn, Pandas, and NumPy.",
    stack: ["Scikit-learn", "Pandas", "NumPy", "PCA"],
  },
  {
    id: "llm-apps",
    tag: "03 // LANGUAGE MODELS",
    title: "LLM-Based Applications",
    description:
      "Exploring structured prompting, chain orchestration with LangChain, and local model inference with Ollama.",
    stack: ["LangChain", "Ollama", "Prompt Design"],
  },
  {
    id: "rag",
    tag: "04 // KNOWLEDGE GROUNDING",
    title: "Retrieval-Augmented Generation",
    description:
      "Studying document chunking, retrieval pipelines, and context injection so LLM outputs stay anchored to relevant source material.",
    stack: ["RAG", "Context Retrieval", "LangChain"],
  },
  {
    id: "nlp",
    tag: "05 // TEXT & SPEECH",
    title: "NLP Fundamentals",
    description:
      "Applying text preprocessing, Naive Bayes classification concepts, multi-language translation, and text-to-speech workflows.",
    stack: ["NLP", "Translation", "Text-to-Speech"],
  },
  {
    id: "automation",
    tag: "06 // UTILITIES",
    title: "Intelligent Automation",
    description:
      "Automating repetitive analysis, dashboard reporting, GST billing logic, and queue workflows with clean Python scripts.",
    stack: ["Python", "SQLite", "Data Pipelines"],
  },
];

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    stage: "Stage 01",
    title: "Python Programming Foundation",
    context: "Core Language & Problem Solving",
    description:
      "Mastered Python fundamentals—control flow, functions, object-oriented programming, file handling, and SQL basics for structured data.",
    focus: ["Python", "SQL", "Git & GitHub", "VS Code"],
  },
  {
    stage: "Stage 02",
    title: "Data Analysis & Visualization",
    context: "Exploratory Data Workflows",
    description:
      "Built hands-on analytical skills cleaning datasets, computing statistics, and designing visual reports in Jupyter Notebook.",
    focus: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly"],
  },
  {
    stage: "Stage 03",
    title: "Machine Learning",
    context: "Excellence Technology · Supervised & Unsupervised ML",
    description:
      "Completed structured learning and workshop activities at Excellence Technology, implementing regression, classification, ensembles, clustering, and PCA.",
    focus: [
      "Scikit-learn",
      "Excellence Technology",
      "Regression & Classification",
      "K-Means / DBSCAN",
    ],
  },
  {
    stage: "Stage 04",
    title: "Deep Learning",
    context: "Neural Concepts & Foundations",
    description:
      "Explored neural network intuition, activation functions, representation learning, and how deep models bridge into modern AI.",
    focus: ["Neural Foundations", "Model Concepts"],
  },
  {
    stage: "Stage 05",
    title: "Generative AI",
    context: "LLMs, LangChain, RAG & Ollama",
    description:
      "Started learning Generative AI fundamentals, NLP concepts, Retrieval-Augmented Generation, LangChain orchestration, and local LLMs via Ollama.",
    focus: ["GenAI Fundamentals", "LangChain", "RAG", "Ollama"],
  },
  {
    stage: "Stage 06",
    title: "Real-World AI Projects",
    context: "Shipping Interactive Applications",
    description:
      "Built practical applications across domains—Stock Market Prediction, AI Voice Studio, MediQueue, House & Student ML predictors, and Five Star Hotel Management.",
    focus: ["Flask", "Streamlit", "SQLite", "Edge TTS"],
  },
  {
    stage: "Stage 07",
    title: "Continuous Learning",
    context: "Ongoing BCA & AI Exploration",
    description:
      "Continuously refining engineering habits, building new Machine Learning applications, and deepening practical AI & GenAI skills.",
    focus: ["BCA Studies", "AI & GenAI", "Daily Practice"],
  },
];

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    type: "DEGREE PROGRAM",
    degree: "BCA – Bachelor of Computer Applications",
    institution: "Maharaja Ranjit Singh Punjab Technical University, Bathinda",
    location: "Bathinda, Punjab, India",
    details:
      "Undergraduate studies focused on computer applications, programming logic, database systems, and software fundamentals.",
  },
  {
    type: "PROFESSIONAL TRAINING",
    degree: "AI, Machine Learning & Python Training",
    institution: "Excellence Technology",
    location: "India",
    details:
      "Structured hands-on training and verified workshop activities covering Python development, Data Analysis, and Machine Learning workflows.",
  },
];

export const WRITING_PREVIEWS: WritingPreview[] = [
  {
    id: "python-data-clean",
    title: "Writing Clean Data Preprocessing Scripts in Python",
    category: "Python",
    status: "Upcoming Preview",
    summary:
      "Practical patterns for separating raw data loading, missing-value handling, and reusable feature transforms before modeling.",
    outline: [
      "Why messy notebooks break when moving to Streamlit or Flask",
      "Structuring modular Pandas & NumPy helper functions",
      "Validating input schemas before inference",
    ],
  },
  {
    id: "ml-baselines-to-ensembles",
    title: "Comparing Linear Baselines with Random Forest & SVM",
    category: "Machine Learning",
    status: "Upcoming Preview",
    summary:
      "Notes on why starting with Linear/Logistic Regression clarifies your data before tuning tree ensembles or margin classifiers.",
    outline: [
      "Setting honest baseline metrics early",
      "Understanding regularization with Ridge & Lasso",
      "When unsupervised clustering (K-Means / DBSCAN) helps EDA",
    ],
  },
  {
    id: "eda-stock-visuals",
    title: "Turning Raw Financial Data into Clear Visual Forecasts",
    category: "Data Analysis",
    status: "Upcoming Preview",
    summary:
      "Lessons learned building Stock Market Prediction with Yahoo Finance, Pandas rolling averages, Matplotlib, and Seaborn visualizations.",
    outline: [
      "Choosing trend and distribution charts with Matplotlib & Seaborn",
      "Computing moving averages cleanly with Pandas",
      "Designing uncluttered layouts in Streamlit",
    ],
  },
  {
    id: "flask-vs-streamlit",
    title: "Choosing Between Flask and Streamlit for AI Prototypes",
    category: "Artificial Intelligence",
    status: "Upcoming Preview",
    summary:
      "Comparing rapid ML dashboard iteration in Streamlit against custom routing, templates, and SQLite workflows in Flask.",
    outline: [
      "When Streamlit gets an ML predictor live fastest",
      "When Flask fits multi-page apps like MediQueue & Hotel Billing",
      "Keeping model inference cleanly decoupled from routes",
    ],
  },
  {
    id: "rag-ollama-notes",
    title: "Getting Started with Local LLMs and RAG Using Ollama & LangChain",
    category: "Generative AI",
    status: "Upcoming Preview",
    summary:
      "Beginner-friendly notes on running models locally with Ollama and grounding answers using Retrieval-Augmented Generation.",
    outline: [
      "Core pieces of a basic RAG pipeline",
      "Why local testing with Ollama helps rapid experimentation",
      "Lessons shaping upcoming AI & LLM prototypes",
    ],
  },
];
