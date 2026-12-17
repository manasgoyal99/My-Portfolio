export type ProjectCategory =
  | "AI & GenAI"
  | "Machine Learning"
  | "Data Analytics"
  | "Web Apps";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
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
    | "tradewise"
    | "house"
    | "student"
    | "hotel"
    | "medihistory";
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
  monogram: "MG",
  role: "ASPIRING AI & GENAI DEVELOPER",
  headline: "I Build Intelligent Applications That Turn Ideas Into Reality.",
  heroDescription:
    "Exploring Artificial Intelligence, Machine Learning, Generative AI, and Python to create practical solutions for real-world problems.",
  intro:
    "I am an aspiring AI and Generative AI Developer passionate about building intelligent applications, machine learning solutions, data analytics systems, and practical Python applications.",
  location: "Punjab, India",
  email: "manasgoyal99@gmail.com",
  github: "https://github.com/manasgoyal99",
  linkedin: "https://www.linkedin.com/in/manas-goyal-08ba4b352/",
  portfolio: "https://my-portfolio-psi-six-yhcrdavfyq.vercel.app/",
  profileImage: "/images/manas-workspace.jpg",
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
    id: "ai-voice-studio",
    title: "AI Voice Studio",
    subtitle: "Text-to-Speech & Translation Application",
    category: "AI & GenAI",
    description:
      "An interactive AI speech and translation web application that converts written text into natural-sounding audio across languages right inside the browser.",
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
    statusNote: "Public GitHub repository verified",
    previewType: "voice",
  },
  {
    id: "mediqueue",
    title: "MediQueue",
    subtitle: "Hospital Queue & Management Application",
    category: "Web Apps",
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
    statusNote: "Public GitHub repository verified",
    previewType: "mediqueue",
  },
  {
    id: "tradewise",
    title: "TradeWise – Stock Market Analytics Dashboard",
    subtitle: "Interactive Financial & Market Data Dashboard",
    category: "Data Analytics",
    description:
      "An interactive stock market analytics dashboard built to track historical trends, visualize OHLC price movements, and compute market indicators from live financial data.",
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
      "Live & historical stock market data integration via Yahoo Finance",
      "Interactive candlestick charts and trend lines powered by Plotly",
      "Moving averages and statistical analysis computed with Pandas & NumPy",
    ],
    highlights: [
      { label: "DATA", value: "Yahoo Finance" },
      { label: "CHARTS", value: "Plotly + Matplotlib" },
      { label: "UI", value: "Streamlit" },
    ],
    githubUrl: "https://github.com/manasgoyal99/TradeWise",
    demoUrl: null,
    status: "Completed",
    statusNote: "Public GitHub repository verified",
    previewType: "tradewise",
  },
  {
    id: "house-price-prediction",
    title: "House Price Prediction",
    subtitle: "Machine Learning Regression Application",
    category: "Machine Learning",
    description:
      "A supervised machine learning regression application estimating residential property prices from key housing attributes via an interactive Streamlit interface.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit"],
    features: [
      "Data preprocessing, feature engineering, and numerical scaling",
      "Regression modeling trained with Scikit-learn",
      "Real-time property valuation estimates in Streamlit",
    ],
    highlights: [
      { label: "TASK", value: "Regression" },
      { label: "ML STACK", value: "Scikit-learn" },
      { label: "UI", value: "Streamlit" },
    ],
    githubUrl: "https://github.com/manasgoyal99/House-Price-Prediction",
    demoUrl: null,
    status: "Completed",
    statusNote: "Public GitHub repository verified",
    previewType: "house",
  },
  {
    id: "student-pass-fail",
    title: "Student Pass/Fail Prediction",
    subtitle: "Machine Learning Classification Application",
    category: "Machine Learning",
    description:
      "A classification application predicting student pass/fail outcomes from academic and study indicators using Logistic Regression and Scikit-learn.",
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
    statusNote: "Public GitHub repository verified",
    previewType: "student",
  },
  {
    id: "five-star-hotel",
    title: "Five Star Hotel Management System",
    subtitle: "Full-Workflow Hotel Booking & Billing App",
    category: "Web Apps",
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
    statusNote: "Public GitHub repository verified",
    previewType: "hotel",
  },
  {
    id: "medihistory-ai",
    title: "MediHistory AI",
    subtitle: "AI Medical History & Insights Concept",
    category: "AI & GenAI",
    description:
      "An upcoming AI-assisted medical history summarization and retrieval concept designed to organize patient history notes cleanly for quick review.",
    technologies: ["Python", "LangChain", "RAG", "NLP Fundamentals", "Flask"],
    features: [
      "Structured medical history ingestion and context retrieval design",
      "Planned RAG-based Q&A over uploaded clinical text records",
      "Focused on clarity, privacy awareness, and practical usability",
    ],
    highlights: [
      { label: "STATUS", value: "In Development" },
      { label: "FOCUS", value: "RAG & NLP" },
      { label: "REPOSITORY", value: "Not Yet Published" },
    ],
    githubUrl: null,
    demoUrl: null,
    status: "In Progress",
    statusNote: "In progress — public repository not yet published on GitHub",
    previewType: "medihistory",
  },
];

export const APPROACH_STAGES: ApproachStage[] = [
  {
    step: "01",
    title: "Problem Understanding",
    summary:
      "Clarify the real-world goal, define inputs and expected outputs, and decide whether rule-based logic, ML, or GenAI fits best.",
    tools: ["Goal Framing", "Metric Definition"],
    output: "Clear problem statement",
  },
  {
    step: "02",
    title: "Data Collection",
    summary:
      "Gather structured datasets, CSVs, SQL tables, or live API feeds such as Yahoo Finance with attention to schema consistency.",
    tools: ["Python", "SQL", "Yahoo Finance"],
    output: "Raw dataset ready for inspection",
  },
  {
    step: "03",
    title: "Data Cleaning",
    summary:
      "Handle missing values, duplicate records, inconsistent data types, and outliers before any analysis or modeling begins.",
    tools: ["Pandas", "NumPy"],
    output: "Reliable, clean dataset",
  },
  {
    step: "04",
    title: "Exploratory Data Analysis",
    summary:
      "Visualize distributions, correlations, and trends to uncover meaningful patterns and spot potential data leakage early.",
    tools: ["Matplotlib", "Seaborn", "Plotly"],
    output: "Visual insights & hypotheses",
  },
  {
    step: "05",
    title: "Feature Engineering",
    summary:
      "Transform raw columns into informative numerical/categorical features, apply scaling, and reduce noise when needed.",
    tools: ["Scikit-learn", "PCA", "Encoding"],
    output: "Model-ready feature matrix",
  },
  {
    step: "06",
    title: "Model Development",
    summary:
      "Start with clean baselines (Linear/Logistic Regression) before comparing KNN, Trees, Random Forest, SVM, or clustering.",
    tools: ["Scikit-learn", "Supervised & Unsupervised ML"],
    output: "Trained candidate models",
  },
  {
    step: "07",
    title: "Model Evaluation",
    summary:
      "Validate model generalization using train/test splits, cross-validation, accuracy/F1, or regression error metrics.",
    tools: ["Confusion Matrix", "RMSE / R²", "Regularization"],
    output: "Verified model performance",
  },
  {
    step: "08",
    title: "Application Development",
    summary:
      "Wrap the model or AI workflow inside an intuitive web interface so users can actually interact with it in the browser.",
    tools: ["Flask", "Streamlit", "LangChain / Ollama"],
    output: "Usable software application",
  },
];

export const ARSENAL_CATEGORIES: ArsenalCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages for logic, scripting, and structured queries",
    skills: [
      {
        name: "Python",
        note: "Primary language for data analysis, ML modeling, Flask backends, and AI applications.",
      },
      {
        name: "SQL",
        note: "Writing structured queries, filtering, joins, and aggregations for relational data.",
      },
    ],
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    subtitle: "Data manipulation, numerical computation, and visual storytelling",
    skills: [
      {
        name: "NumPy",
        note: "Fast vectorized array math and numerical transformations.",
      },
      {
        name: "Pandas",
        note: "Cleaning, reshaping, grouping, and analyzing tabular datasets.",
      },
      {
        name: "Matplotlib",
        note: "Custom plots, trend lines, and exploratory diagnostic charts.",
      },
      {
        name: "Seaborn",
        note: "Statistical visualizations including heatmaps, distributions, and pair plots.",
      },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    subtitle:
      "Supervised, unsupervised, dimensionality reduction, and association techniques",
    skills: [
      {
        name: "Scikit-learn",
        note: "End-to-end preprocessing, pipelines, model training, and evaluation.",
      },
      {
        name: "Linear Regression",
        note: "Predicting continuous targets with interpretable linear relationships.",
      },
      {
        name: "Logistic Regression",
        note: "Binary and multi-class classification with probability outputs.",
      },
      {
        name: "KNN",
        note: "Distance-based classification and regression using nearest neighbors.",
      },
      {
        name: "Decision Trees",
        note: "Rule-based splitting for interpretable classification and regression.",
      },
      {
        name: "Random Forest",
        note: "Bagged tree ensembles reducing variance and improving stability.",
      },
      {
        name: "Naive Bayes",
        note: "Probabilistic classification well-suited for text and baseline tasks.",
      },
      {
        name: "SVM",
        note: "Margin-maximizing classifiers with linear and kernel boundaries.",
      },
      {
        name: "Ridge and Lasso",
        note: "L2 and L1 regularization to prevent overfitting and select features.",
      },
      {
        name: "PCA",
        note: "Dimensionality reduction projecting high-dimensional features cleanly.",
      },
      {
        name: "K-Means",
        note: "Centroid-based unsupervised clustering for pattern discovery.",
      },
      {
        name: "DBSCAN",
        note: "Density-based clustering capable of handling noise and arbitrary shapes.",
      },
      {
        name: "Apriori",
        note: "Association rule mining to discover frequent item relationships.",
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
        note: "Rapid interactive data apps and ML dashboards like TradeWise and Predictors.",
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
        name: "VS Code",
        note: "Daily code editor for Python, Flask, and frontend development.",
      },
      {
        name: "Jupyter Notebook",
        note: "Interactive environment for EDA, model experiments, and visual analysis.",
      },
    ],
  },
  {
    id: "ai-genai",
    title: "AI & GenAI",
    subtitle: "Modern language workflows, retrieval, and local LLM experimentation",
    skills: [
      {
        name: "Generative AI Fundamentals",
        note: "Understanding foundation models, prompting patterns, and generative workflows.",
      },
      {
        name: "NLP Fundamentals",
        note: "Text cleaning, tokenization, embeddings concepts, and speech/translation integration.",
      },
      {
        name: "LangChain",
        note: "Composing chains, prompt templates, and retrieval pipelines.",
      },
      {
        name: "RAG",
        note: "Retrieval-Augmented Generation grounding responses with external documents.",
      },
      {
        name: "Ollama",
        note: "Running and testing open-weight LLMs locally for private experimentation.",
      },
      {
        name: "LLM Application Development",
        note: "Building practical Python wrappers and interfaces around language models.",
      },
    ],
  },
];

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
      "Built practical applications across domains—TradeWise, AI Voice Studio, MediQueue, House & Student ML predictors, and Five Star Hotel Management.",
    focus: ["Flask", "Streamlit", "SQLite", "Edge TTS"],
  },
  {
    stage: "Stage 07",
    title: "Continuous Learning",
    context: "Ongoing BCA & AI Exploration",
    description:
      "Continuously refining engineering habits, developing upcoming projects like MediHistory AI, and deepening practical AI application skills.",
    focus: ["BCA Studies", "MediHistory AI", "Daily Practice"],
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
    title: "Turning Raw Financial Data into Clear Visual Dashboards",
    category: "Data Analysis",
    status: "Upcoming Preview",
    summary:
      "Lessons learned building TradeWise with Yahoo Finance, Pandas rolling averages, Matplotlib, and interactive Plotly charts.",
    outline: [
      "Choosing interactive Plotly views vs. static summaries",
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
      "Lessons shaping upcoming builds like MediHistory AI",
    ],
  },
];
