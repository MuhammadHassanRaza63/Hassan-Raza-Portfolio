// All portfolio content, taken word for word from the CV (grammar corrected).
// Edit this file to update the site.

export const profile = {
  name: "Muhammad Hassan Raza",
  first: "Muhammad",
  last: "Hassan Raza",
  role: "Data Scientist | AI/ML Engineer",
  location: "Lahore, Pakistan",
  email: "hassan638292@gmail.com",
  phone: "03177687828",
  phoneHref: "tel:+923177687828",
  linkedin: "https://www.linkedin.com/in/muhammad-hassan-raza-832aa5411",
  github: "https://github.com/MuhammadHassanRaza63",
  cv: "/Muhammad_Hassan_Raza_CV.pdf",
  photo: "/profile.jpg",
  summary:
    "AI/ML Engineer and Data Science graduate with hands-on experience in Machine Learning, Deep Learning, Generative AI and Python-based web development. Skilled in building end-to-end AI solutions, data pipelines, predictive models, chatbots and intelligent web applications using Django, Flask and FastAPI. Passionate about solving real-world problems through scalable AI systems and continuously learning emerging technologies.",
};

export type Experience = {
  period: string;
  title: string;
  org: string;
  place: string;
  points: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    period: "Aug 2026 – Present",
    title: "OSU Specialist (PMO – Data Science & AI Initiatives)",
    org: "Mobiserve Pakistan",
    place: "Lahore",
    current: true,
    points: [
      "OSU Specialist at Mobiserve Pakistan, working with the PMO team of Zong 5G (CMPak) on AI, data and automation solutions for network operations.",
      "Alongside core OSU work, I deliver AI, data science and Excel automation solutions for the team.",
      "Built an AI chatbot on network data, ML prediction models for network availability and load-shedding, and dashboards to track network KPIs.",
      "Created a Pre/Post Analysis Dashboard for DC sharing and Excel automation tools that speed up reporting and daily operations.",
    ],
  },
  {
    period: "Mar 2026",
    title: "Generative AI Application Developer Trainee",
    org: "UETIANS Lahore Endowment Foundation (ULEF), USA",
    place: "Remote",
    points: [
      "Built AI-powered applications using Large Language Models (LLMs) and Prompt Engineering.",
      "Worked with Retrieval-Augmented Generation (RAG) and intelligent automation workflows.",
      "Developed practical projects using modern Generative AI tools.",
      "Learned scalable AI application architecture and deployment practices.",
    ],
  },
  {
    period: "Sep 2024",
    title: "Machine Learning Internship",
    org: "Evosoft",
    place: "Remote",
    points: [
      "Performed data preprocessing, feature engineering and exploratory data analysis (EDA) using Pandas and NumPy.",
      "Developed and evaluated Machine Learning and Deep Learning models using Scikit-learn, TensorFlow and PyTorch.",
      "Built AI-powered Django applications for real-world prediction tasks.",
      "Collaborated with team members using Git and followed industry development practices.",
    ],
  },
];

export type Project = {
  title: string;
  visual: "automl" | "rag" | "etl" | "vision";
  points: string[];
  stack: string[];
  github: string;
};

export const projects: Project[] = [
  {
    title: "InsightDataMiner (IDM)",
    visual: "automl",
    points: [
      "Built an AI-powered Django platform for automated EDA, visualization and ML model generation.",
      "Supports automated preprocessing, feature selection and model comparison.",
      "Integrated interactive dashboards for data visualization.",
    ],
    stack: ["Django", "EDA", "Machine Learning", "Dashboards"],
    github: "https://github.com/MuhammadHassanRaza63/InsightDataMiner",
  },
  {
    title: "LegalMind AI",
    visual: "rag",
    points: [
      "Developed a Flask application that converts legal documents into semantic vector embeddings.",
      "Implemented Retrieval-Augmented Generation (RAG) for context-aware AI responses.",
      "Integrated an LLM-based conversational interface for document querying.",
    ],
    stack: ["Flask", "RAG", "LLM", "Vector Embeddings"],
    github: "https://github.com/MuhammadHassanRaza63/LegalMind_AI",
  },
  {
    title: "Automated Tech Job Market",
    visual: "etl",
    points: [
      "Designed an end-to-end ETL pipeline for collecting and processing job market data.",
      "Stored transformed data in PostgreSQL and visualized insights using Streamlit dashboards.",
      "Containerized the complete pipeline using Docker.",
    ],
    stack: ["ETL", "PostgreSQL", "Streamlit", "Docker"],
    github: "https://github.com/MuhammadHassanRaza63/Automated-Tech-Job-Market-ETL-Pipeline",
  },
  {
    title: "Cotton Disease Detection and Treatment Recommendation System",
    visual: "vision",
    points: [
      "Developed a Django application using YOLOv8 for cotton disease detection.",
      "Generated treatment recommendations based on predicted disease classes.",
      "Integrated computer vision with an easy-to-use web interface.",
    ],
    stack: ["Django", "YOLOv8", "Computer Vision"],
    github: "https://github.com/MuhammadHassanRaza63/Cotton-Disease-Detection-and-Treatment-Recommendation-System",
  },
];

// Skills exactly as listed in the CV
export const skills: string[] = [
  "Python", "SQL", "Node.js", "Machine Learning", "Deep Learning", "NLP", "EDA", "ETL", "LLM", "RAG",
  "Prompt Engineering", "PostgreSQL", "Azure", "Django", "Flask", "FastAPI", "Streamlit", "Git", "GitHub",
  "Docker", "Google Colab", "Team Leadership", "Problem Solving", "Communication",
];

export const skillGroups: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "Node.js"] },
  { group: "AI & Data", items: ["Machine Learning", "Deep Learning", "NLP", "EDA", "ETL", "LLM", "RAG", "Prompt Engineering"] },
  { group: "Frameworks & Databases", items: ["Django", "Flask", "FastAPI", "Streamlit", "PostgreSQL"] },
  { group: "Cloud & Tools", items: ["Azure", "Docker", "Git", "GitHub", "Google Colab"] },
  { group: "Leadership", items: ["Team Leadership", "Problem Solving", "Communication"] },
];

export const education = [
  {
    period: "2022 – 2026",
    degree: "Bachelor of Science in Data Science",
    inst: "Khawaja Fareed University of Engineering and Information Technology (KFUEIT)",
    place: "Rahim Yar Khan",
  },
  { period: "2020 – 2022", degree: "Intermediate (ICS)", inst: "Aspire Group of Colleges", place: "Khanpur" },
  { period: "2018 – 2020", degree: "Matriculation (Computer Science)", inst: "Alpine Boys Secondary School", place: "Khanpur" },
];

export type Certificate = {
  title: string;
  kind: string;
  issuer: string;
  // Optional: a scan of the real certificate in /public/certificates/, e.g. "/certificates/evosoft.jpg"
  image?: string;
  // Set for portrait (tall) documents so the viewer shows them at full height
  portrait?: boolean;
  date?: string;
  credentialId?: string;
};

// Shown in this order of priority: 1 ULEF, 2 ML Internship, 3 Python, 4 Data Science transcript
export const certificates: Certificate[] = [
  {
    title: "Generative AI Application Developer (Top Performer)",
    kind: "Certificate",
    issuer: "UETIANS Lahore Endowment Foundation (ULEF), USA · NCEAC – HEC Generative AI Training, Cohort 3",
    image: "/certificates/ulef-generative-ai.jpg",
    date: "30 May 2026",
    credentialId: "767ee6213d078a45",
  },
  {
    title: "Machine Learning Internship",
    kind: "Certificate of Completion",
    issuer: "Evosoft",
    image: "/certificates/evosoft-ml-internship.jpg",
    credentialId: "J3J3J3M",
  },
  {
    title: "Basics of Python",
    kind: "Certificate of Completion",
    issuer: "Cambridge International Qualifications (CIQ), UK & UniAthena",
    image: "/certificates/ciq-basics-of-python.jpg",
    date: "13 June 2024",
  },
  {
    title: "Basics of Data Science",
    kind: "Record of Learning and Achievement",
    issuer: "Cambridge International Qualifications (CIQ), UK & UniAthena",
    image: "/certificates/ciq-basics-of-data-science.jpg",
    portrait: true,
    date: "13 June 2024",
  },
];
