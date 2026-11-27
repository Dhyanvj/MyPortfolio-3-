// Portfolio facts and public destinations, transcribed from PORTFOLIO.md.
export const identity = {
  name: "Dhyan Nilesh Patel",
  shortName: "Dhyan Patel",
  role: "AI Engineer",
  headline: "AI engineer & software developer",
  introduction: "I build recommendation systems, conversational AI and mobile apps that put machine learning into people’s hands.",
  location: "London, United Kingdom",
  email: "dhyan3004@outlook.com",
  github: "https://github.com/Dhyanvj?tab=repositories",
  linkedin: "https://www.linkedin.com/in/dhyan-nileshpatel-7b660916b",
  portfolio: "https://dhyan-nilesh-patel.netlify.app/",
  source: "https://github.com/Dhyanvj/MyPortfolio-3-",
  cv: "/CV_Dhyan_Patel.pdf",
};

const auraLogic = "https://aura-logic.com/";

export const about = {
  paragraphs: [
    "I’m an AI engineer and software developer in London. I build recommendation systems, train and deploy machine learning models, and develop mobile applications. My work in enterprise IT has also given me experience supporting the people who rely on those systems.",
    "I hold a First-Class Honours degree in Computer Science with Artificial Intelligence from the University of Hertfordshire. I’m now pursuing an MSc in Artificial Intelligence at King’s College London.",
  ],
  core: ["Python", "TensorFlow", "React Native", "PyTorch", "AWS", "Node.js", "NLP", "Docker", "TypeScript", "Deep Learning", "Azure", "ML Ops"],
};

export const metrics = [
  { value: "2+", label: "Years of experience", href: "#experience" },
  { value: "15%", label: "Model accuracy improvement", href: "#vasave" },
  { value: "1,500+", label: "Enterprise users supported", href: "#richemont" },
  { value: "10+", label: "Certifications", href: "#certificates" },
];

export const projects = [
  {
    slug: "tripmate",
    name: "TripMate",
    category: "AI travel companion",
    description: "A mobile travel companion that recommends destinations, routes and activities. Travellers can describe their preferences in conversation and use the recommendations to plan a personalised trip.",
    tech: ["React Native", "Expo", "Node.js", "Express", "Supabase", "WebSocket", "Python AI models"],
    repo: "https://github.com/Dhyanvj/AITravelMate",
    site: auraLogic,
    image: { file: "TripMate.png", width: 1024, height: 1536, alt: "TripMate artwork with two travellers, a route on a phone map and the caption “Plan & Split Costs”." },
  },
  {
    slug: "translation",
    name: "Language Translation",
    category: "Natural language processing",
    description: "A multilingual translation system that uses transformer models and large bilingual corpora to translate text in context.",
    tech: ["Python", "TensorFlow", "PyTorch", "Transformers", "NLP", "Large Bilingual Corpora"],
    repo: "https://github.com/Dhyanvj/Language-Translation-Project",
    image: { file: "LanguageTranslation.png", width: 817, height: 424, alt: "Two people in headsets facing one another, with flags between them representing multiple languages." },
  },
  {
    slug: "sentiment",
    name: "Sentiment Analysis",
    category: "Review classification",
    description: "An NLP system that uses deep learning to classify sentiment in customer reviews, helping businesses interpret feedback.",
    tech: ["Python", "TensorFlow", "Scikit-learn", "NLP"],
    repo: "https://github.com/Dhyanvj/Sentiment-Analysis",
    image: { file: "Sentiment Analysis.png", width: 772, height: 563, alt: "Sample customer reviews grouped into negative, neutral and positive sentiment." },
  },
  {
    slug: "chatbot",
    name: "AI ChatBot",
    category: "Final year project",
    description: "A conversational assistant built with LangChain and Streamlit for my final year project. It interprets natural-language questions and generates responses in context.",
    tech: ["Python", "LangChain", "Streamlit", "HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Dhyanvj/ChatBots-Final-Year-Project-",
    image: { file: "ChatWith.png", width: 737, height: 367, alt: "Retrieval-augmented generation diagram tracing source HTML through text splitting, vectorisation, retrieval and a response." },
  },
  {
    slug: "buddyup",
    name: "BuddyUp",
    category: "Social mobile application",
    description: "A React Native app for finding people who share an interest or hobby. Built with Expo and a Supabase database to support social connections around activities.",
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "SQL"],
    repo: "https://github.com/Dhyanvj/BuddyUp",
    repoNote: "Public access unavailable",
    image: { file: "BuddyUp.png", width: 1024, height: 1536, alt: "BuddyUp artwork with two people looking at a shared route on a phone and the caption “Share an Uber”." },
  },
  {
    slug: "recognition",
    name: "Object Recognition",
    category: "Computer vision mini project",
    description: "A mini project exploring object recognition in customer photographs with Python, deep learning and image processing.",
    tech: ["Python", "Computer Vision", "Deep Learning", "Image Processing"],
    repo: "https://github.com/Dhyanvj/Object-Recognition",
    image: { file: "Object Recognition.png", width: 1175, height: 663, alt: "Illustration of a street scene with bounding boxes around people, a bicycle and a dog." },
  },
];

export const roles = [
  {
    id: "auralogic",
    title: "AI Engineer",
    employer: "AuraLogic",
    site: auraLogic,
    location: "London, United Kingdom",
    dates: "October 2025 – November 2026",
    summary: "Built AI-powered features for Android and iOS in React Native. Designed a recommendation engine that uses preferences and behavioural data to suggest destinations, routes and activities, alongside an NLP interface for conversational planning.",
    contributions: [
      "Built RESTful APIs and database infrastructure for real-time AI processing.",
      "Researched and integrated emerging AI frameworks and worked with cross-functional teams to deliver features on an agile schedule.",
    ],
    tech: ["React Native", "Android", "iOS", "Recommendation Systems", "NLP", "RESTful APIs", "Agile"],
  },
  {
    id: "richemont",
    title: "Information Technology Engineer",
    employer: "Richemont",
    location: "United Kingdom",
    dates: "April 2025 – July 2026",
    summary: "Managed enterprise IT infrastructure for 1,500+ users and maintained 99% SLA compliance. Used ServiceNow, Azure AD and Tanium for support and autonomous endpoint management.",
    contributions: [
      "Provided senior executives with hardware, software and VPN support. Worked with network engineers to resolve DNS, DHCP and IP conflicts and minimise critical downtime.",
      "Administered accounts, permissions and security policies in Active Directory and Microsoft Azure.",
      "Implemented DUO two-factor authentication and managed Windows and macOS device profiles with Workspace One.",
    ],
    tech: ["ServiceNow", "Azure AD", "Tanium", "Active Directory", "Microsoft Azure", "DUO 2FA", "Workspace One", "VPN", "DNS/DHCP"],
  },
  {
    id: "hemmersbach",
    title: "WPP Onsite IT Engineer",
    employer: "Hemmersbach",
    location: "Greater London, England",
    dates: "November 2024 – April 2025",
    summary: "Delivered tier-2 IT support for 100+ users. Managed ServiceNow tickets with a 95% first-call resolution rate.",
    contributions: [
      "Configured VPNs and resolved connectivity problems for remote staff.",
      "Managed macOS security policies through Kandji and Apple Business Manager.",
      "Provisioned users and managed access in Active Directory and Azure AD.",
    ],
    tech: ["ServiceNow", "Kandji", "Apple Business Manager", "macOS", "VPN", "Active Directory", "Azure AD"],
  },
  {
    id: "vasave",
    title: "AI Engineer / Analyst Intern",
    employer: "Vasave Business Solutions",
    location: "London, United Kingdom",
    dates: "June 2023 – December 2023",
    summary: "Achieved a 15% accuracy improvement in classification and forecasting models through feature engineering and hyperparameter optimisation. Distributed training and more efficient batch processing reduced training time by 30%.",
    contributions: [
      "Built a custom TensorFlow NLP pipeline for sentiment analysis across 10,000+ customer feedback entries.",
      "Deployed production models to AWS SageMaker with Docker, reducing deployment time by 40%.",
      "Automated preprocessing and ETL for large datasets with Python, Pandas, NumPy and Scikit-learn.",
      "Presented model behaviour and business implications to non-technical stakeholders.",
    ],
    tech: ["Python", "TensorFlow", "AWS SageMaker", "Docker", "Pandas", "NumPy", "Scikit-learn", "NLP", "ETL"],
  },
];

export const education = [
  {
    title: "MSc in Artificial Intelligence",
    school: "King’s College London",
    location: "London, UK",
    dates: "September 2026 – September 2027",
    modules: ["Computer Vision", "AI Planning", "Agent Reasoning and Decision Making", "Agents and Multi-Agent Systems", "Data Mining", "Deep Learning", "Machine Learning", "Nature-Inspired Algorithms"],
  },
  {
    title: "BSc in Computer Science with Artificial Intelligence",
    school: "University of Hertfordshire",
    location: "Hatfield, Hertfordshire, UK",
    dates: "September 2021 – September 2024",
    distinction: "First-Class Honours",
    modules: ["Software Engineering", "Data Structures & Algorithms", "Database Systems", "Machine Learning", "Deep Learning", "Cloud Computing"],
    link: "https://www.linkedin.com/in/dhyan-nilesh-patel-7b660916b/overlay/education/761739816/multiple-media-viewer/?profileId=ACoAACh9uToBl6W9PgQd_U--5-lRWFfIGxP-6WU&treasuryMediaId=1723550267545",
    image: { file: "First Class Degree.png", width: 1041, height: 738, alt: "University of Hertfordshire degree certificate awarding Dhyan Nilesh Patel First Class Honours in Computer Science with Artificial Intelligence." },
  },
];

function coursera(name, description, id, specialization = false) {
  const path = specialization ? "specialization/certificate" : "certificate";
  return { name, description, id, url: `https://www.coursera.org/account/accomplishments/${path}/${id}` };
}

function hackerRank(name, id) {
  return { name, id, url: `https://www.hackerrank.com/certificates/${id}` };
}

export const credentials = [
  {
    group: "Imperial College London",
    entries: [
      coursera("Mathematics for Machine Learning (Specialization)", "Mathematical foundations for machine learning.", "FDATSAKMPF4N", true),
      coursera("Mathematics for ML: Linear Algebra", "Linear algebra fundamentals for machine learning.", "GGQ49GKU317W"),
      coursera("Mathematics for ML: Multivariate Calculus", "Advanced calculus for machine learning applications.", "DNQE8GPVZRN7"),
    ],
  },
  {
    group: "Microsoft",
    entries: [
      coursera("AI and Machine Learning Algorithms and Techniques", "AI algorithms and techniques.", "R24722EXHTMF"),
    ],
  },
  {
    group: "IBM",
    entries: [
      coursera("AI Engineering Professional Certificate", "AI engineering specialisation.", "I0EJRVXQOLSN", true),
      coursera("Deep Learning with PyTorch, Keras, and TensorFlow", "Deep learning frameworks and implementation.", "KTJXHGS8ZR4S", true),
    ],
  },
  {
    group: "Generative AI & Data Science",
    entries: [
      coursera("Generative AI Engineering with LLMs", "Large language models and generative AI engineering.", "KXQEY176E3C3", true),
      { name: "Data Science with Python", description: "Professional certification.", code: "3571593" },
    ],
  },
  {
    group: "HackerRank",
    entries: [
      hackerRank("SQL (Intermediate)", "898B6399522C"),
      hackerRank("Software Engineer", "6C9DF1F53688"),
      hackerRank("Python (Basic)", "EA94DA639505"),
    ],
  },
];

export const skills = [
  {
    group: "AI & machine learning",
    items: ["Python", "TensorFlow & Keras", "PyTorch", "Scikit-learn", "Natural Language Processing (NLP)", "Deep Learning", "Large Language Models (LLMs)", "Computer Vision", "LangChain", "Transformers", "Recommendation Systems", "ML Ops"],
    evidence: { text: "Transformers in Language Translation", href: "#translation" },
  },
  {
    group: "Mobile & web development",
    items: ["React Native (Android & iOS)", "Expo", "TypeScript & JavaScript", "Node.js & Express", "HTML/CSS", "WebSocket", "RESTful APIs", "Streamlit"],
    evidence: { text: "React Native and WebSocket in TripMate", href: "#tripmate" },
  },
  {
    group: "Cloud & DevOps",
    items: ["AWS (SageMaker, EC2, S3)", "Microsoft Azure", "Docker", "CI/CD Pipelines", "Git & Version Control"],
    evidence: { text: "Docker and SageMaker at Vasave", href: "#vasave" },
  },
  {
    group: "Data & databases",
    items: ["SQL & NoSQL", "Supabase", "Pandas & NumPy", "ETL Processes / Pipelines", "Data Preprocessing", "Data Visualization"],
    evidence: { text: "Supabase and SQL in BuddyUp", href: "#buddyup" },
  },
  {
    group: "Enterprise IT, tools & platforms",
    items: ["ServiceNow", "Active Directory", "Azure AD", "Office 365", "Tanium", "Workspace One", "Kandji", "Apple Business Manager", "DUO (2FA)", "Network Troubleshooting (DNS, DHCP, VPN)", "macOS / Windows Administration"],
    evidence: { text: "Endpoint management at Richemont", href: "#richemont" },
  },
  {
    group: "Programming languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "LaTeX"],
    evidence: { text: "Python in Sentiment Analysis", href: "#sentiment" },
  },
];
