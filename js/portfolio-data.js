/**
 * Portfolio Configuration
 * Populated with Anowar Parvez Prodhan's profile, education, skills and projects.
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Parvez",
    fullName: "Anowar Parvez Prodhan",
    role: "CSE • ML & Full-Stack Developer",
    badge: "Open to Opportunities",
    headline: "Building practical AI, NLP and full-stack software.",
    subheadline:
      "Final-year Computer Science & Engineering student at AIUB focused on machine learning, NLP research and clean full-stack web applications.",
    aboutTitle: "Turning machine learning research and full-stack ideas into real products.",
    aboutParagraphs: [
      "I am a final-year Computer Science and Engineering student majoring in Information Systems at American International University-Bangladesh (AIUB), with a strong foundation in Python, databases, machine learning (ML) and natural language processing (NLP).",
      "I enjoy solving real-world problems—whether benchmarking deep learning architectures like CNN, BiLSTM and BERT for fraud detection or building end-to-end web apps with FastAPI and modern interfaces."
    ],
    education: [
      {
        school: "American International University-Bangladesh (AIUB)",
        degree: "BSc in Computer Science & Engineering",
        period: "April 2022 – Present",
        location: "Dhaka, Bangladesh"
      },
      {
        school: "Govt. Safar Ali College",
        degree: "Higher Secondary Certificate (H.S.C), Science",
        period: "2020",
        location: ""
      },
      {
        school: "Araihazar Pilot High School",
        degree: "Secondary School Certificate (S.S.C), Science",
        period: "2018",
        location: ""
      }
    ],
    location: "Bashundhara R/A, Dhaka",
    phone: "01767447565",
    email: "parvezpradhan242@gmail.com",
    academicEmail: "22-47094-1@student.aiub.edu",
    linkedin: "https://www.linkedin.com/in/parvez-pradhan-07396b330/",
    github: "https://github.com/Parvez-Prodhan",
    cvPath: "assets/cv.pdf",
    cvFileName: "Anowar_Parvez_Prodhan_CV.pdf"
  },

  skills: [
    {
      category: "Languages & Web",
      items: ["Python", "C#", "C++", "PHP", "HTML5 / CSS3", "JavaScript"]
    },
    {
      category: "ML, NLP & Deep Learning",
      items: ["PyTorch", "TensorFlow", "Hugging Face Transformers", "CNN / BiLSTM / BERT", "Data Preprocessing"]
    },
    {
      category: "Backend, Databases & Tools",
      items: ["FastAPI", "SQL / MySQL / Oracle", "Git & GitHub", "VS Code", "RStudio", "Google Colab"]
    }
  ],

  projects: [
    {
      id: "clippulse-ai",
      title: "ClipPulse AI",
      subtitle: "Intelligent Long-to-Short Video Repurposing Platform",
      category: "AI & Web",
      featured: false,
      accent: "#e88b4c",
      accentSecondary: "#f3c07c",
      visualType: "video",
      shortDescription:
        "AI-powered web platform using Gemini 3.5 Flash-Lite where viral videos are showcased and creators upload long videos to generate their chosen number of short clips.",
      fullDescription:
        "ClipPulse AI streamlines short-form content creation from long-form footage. The website showcases trending viral videos alongside an interactive upload studio where users submit a long video and choose the exact number of shorts they want generated. Powered by Gemini 3.5 Flash-Lite, the platform analyzes scene pacing and engaging moments to automatically produce vertical short clips.",
      highlights: [
        "Uses Gemini 3.5 Flash-Lite for fast multimodal highlight detection and clip segmentation",
        "Interactive web interface featuring a live viral video showcase",
        "Upload a long-form video and specify the exact number of short clips to generate",
        "Automated formatting tailored for short-form vertical video feeds"
      ],
      techStack: ["Gemini 3.5 Flash-Lite", "Video Pipeline", "Python", "Modern Web UI"],
      githubUrl: "https://github.com/Parvez-Prodhan/LONG-TO-SHORT-VIDEO",
      liveUrl: "#"
    },
    {
      id: "recruitment-scam-detection",
      title: "Online Recruitment Scam Detection",
      subtitle: "ML vs. Deep Learning & Transformer Benchmark (Thesis)",
      category: "ML & NLP",
      featured: false,
      accent: "#36b59d",
      accentSecondary: "#f3c07c",
      visualType: "ml",
      shortDescription:
        "Undergraduate thesis comparing traditional ML models against deep learning and transformer architectures—CNN, BiLSTM and BERT—to detect fraudulent job postings.",
      fullDescription:
        "An ongoing undergraduate research project tackling online employment fraud on real-world job posting data. The pipeline cleans and preprocesses text and tabular features before systematically benchmarking Traditional Machine Learning baselines against Deep Learning models (CNN and BiLSTM) and Transformer architectures (BERT) using Precision, Recall and F1-score.",
      highlights: [
        "Benchmarks traditional ML classifiers against CNN, BiLSTM and BERT models",
        "End-to-end NLP preprocessing pipeline on Kaggle recruitment datasets",
        "Evaluated across Precision, Recall and F1-score metrics",
        "Built with PyTorch, TensorFlow and Hugging Face Transformers"
      ],
      techStack: ["Python", "CNN & BiLSTM", "BERT", "PyTorch / TensorFlow", "Hugging Face"],
      githubUrl: "https://github.com/Parvez-Prodhan",
      liveUrl: "#"
    },
    {
      id: "carrent-platform",
      title: "CarRent",
      subtitle: "Vehicle Rental System & Admin Analytics Dashboard",
      category: "Full-Stack",
      featured: false,
      accent: "#d97757",
      accentSecondary: "#f3c07c",
      visualType: "carrent",
      shortDescription:
        "Full-stack car rental platform where users browse, rent and cancel bookings while admins monitor rented vehicles, total orders and fleet activity in one dashboard.",
      fullDescription:
        "CarRent is a complete Car Rental Management System built with FastAPI, HTML and CSS. Customers can browse available vehicles, reserve rentals and manage or cancel bookings. On the administrative side, a centralized dashboard provides real-time visibility into how many cars are currently rented, total orders placed, fleet inventory and booking status.",
      highlights: [
        "Customer portal to browse available cars, place rentals and cancel bookings",
        "Admin dashboard displaying rented car counts, active orders and fleet status",
        "FastAPI backend with structured order tracking and vehicle management",
        "Clean, responsive web interface engineered for both renters and admins"
      ],
      techStack: ["Python", "FastAPI", "HTML5 / CSS3", "Admin Dashboard"],
      githubUrl: "https://github.com/Fatpanda79/pyproject",
      liveUrl: "#"
    },
    {
      id: "travel-buddy-finder",
      title: "Travel Buddy Finder",
      subtitle: "Companion Matching Platform for Solo Travelers",
      category: "Full-Stack",
      featured: false,
      accent: "#36b59d",
      accentSecondary: "#e88b4c",
      visualType: "travel",
      shortDescription:
        "A social travel discovery platform connecting solo travelers with like-minded companions heading to the same destinations on overlapping dates.",
      fullDescription:
        "Solo travel should never mean exploring alone when you want company. Travel Buddy Finder connects independent travelers with compatible companions heading to the same destinations. By matching users across trip timelines, budget preferences and travel interests, the platform makes planning shared adventures intuitive and social.",
      highlights: [
        "Matches solo travelers by destination, travel dates and shared interests",
        "Traveler profiles highlighting pace, budget style and adventure preferences",
        "Designed for safe, approachable discovery among independent explorers",
        "Clean responsive interface for desktop and mobile trip planning"
      ],
      techStack: ["Full-Stack Web", "Matching Logic", "User Profiles", "Responsive UI"],
      githubUrl: "https://github.com/Parvez-Prodhan/TravelBuddy-master",
      liveUrl: "#"
    }
  ]
};
