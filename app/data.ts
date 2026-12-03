// All portfolio content lives here, taken from the latest CV.
// Edit this file to update the site; the page reads from it.

export const profile = {
  name: "Muhammad Hassan Raza",
  role: "Data Scientist | AI/ML Engineer",
  location: "Lahore, Pakistan",
  email: "hassan638292@gmail.com",
  phone: "+92 317 7687828",
  phoneHref: "tel:+923177687828",
  linkedin: "https://www.linkedin.com/in/muhammad-hassan-raza-832aa5411",
  github: "https://github.com/MuhammadHassanRaza63",
  cv: "/Muhammad_Hassan_Raza_CV.pdf",
  photo: "/profile.jpg",
  current: "OSU Specialist at Mobiserve Pakistan, with the Zong 5G (CMPak) PMO team",
  summary:
    "AI/ML Engineer and Data Science graduate with hands-on experience in Machine Learning, Deep Learning, Generative AI and Python-based web development. I build end-to-end AI solutions, including data pipelines, predictive models, chatbots and intelligent web applications using Django, Flask and FastAPI.",
  about: [
    "I enjoy taking a messy real-world problem, finding the data behind it and turning it into something people can use every day: a model, a dashboard or a chatbot.",
    "Right now I work with the PMO team of Zong 5G, where I build AI and automation tools for network operations. Before that, I trained in Generative AI application development with ULEF and completed a Machine Learning internship at Evosoft.",
    "I care about scalable AI systems and keep learning the technologies that come next.",
  ],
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
      "Work with the PMO team of Zong 5G (CMPak) on AI, data and automation solutions for network operations.",
      "Deliver AI, data science and Excel automation solutions for the team alongside core OSU responsibilities.",
      "Built an AI chatbot on network data, ML models to predict network availability and load-shedding impact, and dashboards to track network KPIs.",
      "Created a Pre/Post Analysis Dashboard for DC sharing and Excel automation tools that speed up reporting and daily operations.",
    ],
  },
  {
    period: "Mar 2026",
    title: "Generative AI Application Developer Trainee",
    org: "UETIANS Lahore Endowment Foundation (ULEF), USA",
    place: "Remote",
    points: [
      "Built AI-powered applications using Large Language Models (LLMs) and prompt engineering.",
      "Worked with Retrieval-Augmented Generation (RAG) and intelligent automation workflows.",
      "Developed practical projects using modern Generative AI tools.",
      "Learned scalable AI application architecture and deployment practices.",
    ],
  },
  {
    period: "Sep 2024",
    title: "Machine Learning Intern",
    org: "Evosoft",
    place: "Remote",
    points: [
      "Performed data preprocessing, feature engineering and exploratory data analysis (EDA) using Pandas and NumPy.",
      "Developed and evaluated Machine Learning and Deep Learning models using Scikit-learn, TensorFlow and PyTorch.",
      "Built AI-powered Django applications for real-world prediction tasks.",
      "Collaborated with team members using Git and followed industry-standard development practices.",
    ],
  },
];

export type Project = {
  title: string;
  kind: string;
  desc: string;
  points: string[];
  stack: string[];
  github: string;
};

export const projects: Project[] = [
  {
    title: "InsightDataMiner (IDM)",
    kind: "AutoML platform",
    desc: "An AI-powered Django platform that automates EDA, visualization and ML model generation.",
    points: [
      "Automated preprocessing, feature selection and model comparison",
      "Interactive dashboards for data visualization",
    ],
    stack: ["Django", "Scikit-learn", "Pandas", "EDA"],
    github: "https://github.com/MuhammadHassanRaza63/InsightDataMiner",
  },
  {
    title: "LegalMind AI",
    kind: "RAG assistant",
    desc: "A Flask application that turns legal documents into semantic vector embeddings and answers questions about them.",
    points: [
      "Retrieval-Augmented Generation for context-aware answers",
      "LLM-based conversational interface for document querying",
    ],
    stack: ["Flask", "LLMs", "RAG", "Embeddings"],
    github: "https://github.com/MuhammadHassanRaza63/LegalMind_AI",
  },
  {
    title: "Automated Tech Job Market ETL Pipeline",
    kind: "Data engineering",
    desc: "An end-to-end ETL pipeline that collects and processes tech job market data.",
    points: [
      "Transformed data stored in PostgreSQL, insights in Streamlit dashboards",
      "Complete pipeline containerized with Docker",
    ],
    stack: ["Python", "PostgreSQL", "Streamlit", "Docker"],
    github: "https://github.com/MuhammadHassanRaza63/Automated-Tech-Job-Market-ETL-Pipeline",
  },
  {
    title: "Cotton Disease Detection and Treatment Recommendation System",
    kind: "Computer vision",
    desc: "A Django application that uses YOLOv8 to detect cotton plant diseases and recommend treatment.",
    points: [
      "Treatment recommendations based on the predicted disease class",
      "Computer vision behind an easy-to-use web interface",
    ],
    stack: ["Django", "YOLOv8", "Computer Vision"],
    github: "https://github.com/MuhammadHassanRaza63/Cotton-Disease-Detection-and-Treatment-Recommendation-System",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "Node.js"] },
  {
    group: "AI & Data Science",
    items: ["Machine Learning", "Deep Learning", "NLP", "EDA", "LLMs", "RAG", "Prompt Engineering"],
  },
  { group: "Data Engineering", items: ["ETL Pipelines", "PostgreSQL", "Azure"] },
  { group: "Frameworks", items: ["Django", "Flask", "FastAPI", "Streamlit"] },
  { group: "Tools", items: ["Git", "GitHub", "Docker", "Google Colab"] },
  { group: "Soft skills", items: ["Team Leadership", "Problem Solving", "Communication"] },
];

export const education = [
  {
    period: "2022 – 2026",
    degree: "Bachelor of Science in Data Science",
    inst: "Khawaja Fareed University of Engineering and Information Technology (KFUEIT)",
    place: "Rahim Yar Khan",
  },
  {
    period: "2020 – 2022",
    degree: "Intermediate in Computer Science (ICS)",
    inst: "Aspire Group of Colleges",
    place: "Khanpur",
  },
  {
    period: "2018 – 2020",
    degree: "Matriculation (Computer Science)",
    inst: "Alpine Boys Secondary School",
    place: "Khanpur",
  },
];

export type Certificate = {
  title: string;
  kind: string; // the line printed above the title on the certificate
  issuer: string;
  field: string;
  // Optional: put a scan of the real certificate in /public/certificates/
  // and set e.g. image: "/certificates/evosoft.jpg" to show it instead.
  image?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Machine Learning Internship",
    kind: "Certificate of Internship",
    issuer: "Evosoft",
    field: "Machine Learning",
  },
  {
    title: "Generative AI Application Development",
    kind: "Certificate of Training",
    issuer: "UETIANS Lahore Endowment Foundation (ULEF), USA",
    field: "Generative AI",
  },
  {
    title: "Basics of Data Science",
    kind: "Certificate of Completion",
    issuer: "Cambridge International Qualifications (CIQ), UK & UniAthena",
    field: "Data Science",
  },
];
