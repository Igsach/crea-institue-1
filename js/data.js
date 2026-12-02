/* =========================================================================
   CREA SKILL INSTITUTE — STRUCTURED DEMONSTRATION DATA
   All student project names, trainer profiles, and batch schedules are
   clearly labelled demonstration records for presentation purposes.
   ========================================================================= */

window.CREA_SKILL_DATA = {
  institute: {
    name: "Crea Skill Institute",
    tagline: "Build Skills. Gain Confidence. Become Industry Ready.",
    phone: "+91 20 0000 8400 (Demo)",
    whatsapp: "919000084000",
    email: "admissions@creaskill-demo.example",
    address: "3rd Floor, TechPark Hub, Innovation Avenue, Pune, Maharashtra 411045",
    hours: "Mon – Sat: 9:00 AM – 7:30 PM (Counselling & Lab Hours)"
  },

  trainers: [
    {
      id: "tr-aditya-kulkarni",
      name: "Aditya Kulkarni (Demo)",
      role: "Lead Full-Stack & Cloud Architect",
      exp: "11+ Years Industry & Mentoring Experience",
      specialties: ["Web Development", "Java Development", "Cloud Computing"],
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
      bio: "Demonstration trainer profile representing a senior full-stack and cloud engineer who mentors learners through production-grade web applications and cloud deployments."
    },
    {
      id: "tr-sneha-deshmukh",
      name: "Dr. Sneha Deshmukh (Demo)",
      role: "Principal AI, ML & Data Science Mentor",
      exp: "10+ Years Applied Data & AI Experience",
      specialties: ["Python Programming", "Artificial Intelligence", "Machine Learning", "Data Analytics"],
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
      bio: "Demonstration trainer profile highlighting practical Python workflows, machine learning model evaluation, and real-world analytics storytelling."
    },
    {
      id: "tr-rohan-nair",
      name: "Rohan Nair (Demo)",
      role: "Cybersecurity & Network Defense Lead",
      exp: "9+ Years Security Operations Experience",
      specialties: ["Cybersecurity", "Cloud Computing"],
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
      bio: "Demonstration trainer profile focused on defensive security fundamentals, vulnerability assessment labs, and secure system hardening."
    },
    {
      id: "tr-priya-joshi",
      name: "Priya Joshi (Demo)",
      role: "Lead Product Designer & Creative Director",
      exp: "8+ Years UI/UX & Brand Design Experience",
      specialties: ["UI/UX Design", "Graphic Design", "Video Editing"],
      img: "https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=600&q=80",
      bio: "Demonstration trainer profile guiding students from user research and Figma wireframes to polished visual identities and video storytelling."
    },
    {
      id: "tr-vikram-patil",
      name: "Vikram Patil (Demo)",
      role: "Digital Growth & Business Analytics Strategist",
      exp: "9+ Years Performance Marketing & BI Experience",
      specialties: ["Digital Marketing", "Business Analytics", "Advanced Excel"],
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80",
      bio: "Demonstration trainer profile specializing in ROI-driven digital campaigns, executive Excel dashboards, and structured business decision analysis."
    },
    {
      id: "tr-meera-iyer",
      name: "Meera Iyer (Demo)",
      role: "Corporate Communication & Workplace Readiness Coach",
      exp: "12+ Years L&D and Career Coaching Experience",
      specialties: ["Communication Skills", "Office Productivity"],
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      bio: "Demonstration trainer profile dedicated to workplace communication, presentation confidence, and modern digital office workflows."
    }
  ],

  courses: [
    // ---------------- TECHNOLOGY (8) ----------------
    {
      id: "web-development",
      track: "technology",
      trackLabel: "Technology",
      popular: true,
      name: "Web Development",
      duration: "16 Weeks",
      skillLevel: "Beginner to Job-Ready",
      eligibility: "10+2 / College Students / Fresh Graduates / Career Changers",
      mode: "Weekday & Weekend Hybrid",
      trainerId: "tr-aditya-kulkarni",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
      overview: "Master modern front-end and back-end web engineering by building responsive, accessible, database-driven web applications from scratch.",
      curriculum: [
        "Module 1: Semantic HTML5, Modern CSS3, Flexbox, Grid & Responsive Architecture",
        "Module 2: Modern JavaScript (ES6+), DOM Manipulation, Async APIs & State",
        "Module 3: Component-Driven Front-End Development with React",
        "Module 4: Node.js, Express REST APIs, Authentication & Relational/NoSQL Databases",
        "Module 5: Git Version Control, Automated Testing & Cloud Deployment"
      ],
      projects: [
        "Responsive Multi-Page Business & Booking Web Application",
        "Full-Stack Task & Team Collaboration Dashboard with REST API",
        "Capstone E-Commerce Storefront with Cart & Order Workflow"
      ],
      tools: ["HTML5 & CSS3", "JavaScript (ES6+)", "React", "Node.js", "PostgreSQL / MongoDB", "Git & GitHub"],
      certification: "Crea Skill Institute Verified Certificate in Full-Stack Web Development upon completing all 3 capstone builds and practical assessment."
    },
    {
      id: "python-programming",
      track: "technology",
      trackLabel: "Technology",
      popular: true,
      name: "Python Programming",
      duration: "10 Weeks",
      skillLevel: "Beginner Friendly",
      eligibility: "Students, Freshers & Working Professionals from Any Stream",
      mode: "Weekday / Weekend",
      trainerId: "tr-sneha-deshmukh",
      img: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80",
      overview: "Build rock-solid programming logic in Python—covering clean data structures, object-oriented design, file automation, API integration, and data handling.",
      curriculum: [
        "Module 1: Python Syntax, Control Flow, Functions & Modular Code",
        "Module 2: Core Data Structures (Lists, Dictionaries, Sets, Tuples) & Comprehensions",
        "Module 3: Object-Oriented Programming (OOP), Error Handling & Testing",
        "Module 4: Working with CSV/JSON, Web APIs, Web Scraping & Task Automation",
        "Module 5: Intro to Pandas, FastAPI & Mini Capstone Architecture"
      ],
      projects: [
        "Automated Expense & Invoice Report Generator CLI",
        "Live Weather & Financial Data API Aggregator",
        "RESTful Inventory Microservice with FastAPI"
      ],
      tools: ["Python 3.12", "VS Code", "Pytest", "Requests & BeautifulSoup", "FastAPI", "Git"],
      certification: "Crea Skill Institute Certificate in Applied Python Programming after practical code review and project evaluation."
    },
    {
      id: "java-development",
      track: "technology",
      trackLabel: "Technology",
      popular: false,
      name: "Java Development",
      duration: "16 Weeks",
      skillLevel: "Beginner to Intermediate",
      eligibility: "Computer Science / IT Students & Engineering Graduates",
      mode: "Weekday / Weekend",
      trainerId: "tr-aditya-kulkarni",
      img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
      overview: "Develop enterprise-grade backend applications using Core Java, Object-Oriented principles, SQL databases, and the Spring Boot ecosystem.",
      curriculum: [
        "Module 1: Core Java, OOP Principles, Collections Framework & Streams API",
        "Module 2: Exception Handling, Multithreading & File I/O",
        "Module 3: Relational Database Design, SQL Queries & JDBC",
        "Module 4: Spring Boot REST APIs, Spring Data JPA & Security Basics",
        "Module 5: Maven Builds, JUnit Testing & Containerized Deployment"
      ],
      projects: [
        "Console Banking & Ledger Management System",
        "Spring Boot Employee Leave & Payroll REST Service",
        "Hospital Appointment Scheduling Backend API"
      ],
      tools: ["Java 21", "Spring Boot", "MySQL / PostgreSQL", "Maven", "JUnit", "Postman"],
      certification: "Crea Skill Institute Certificate in Enterprise Java & Spring Boot Development."
    },
    {
      id: "artificial-intelligence",
      track: "technology",
      trackLabel: "Technology",
      popular: true,
      name: "Artificial Intelligence",
      duration: "14 Weeks",
      skillLevel: "Intermediate",
      eligibility: "Basic Python familiarity recommended (College Students & Tech Professionals)",
      mode: "Weekend / Evening Live",
      trainerId: "tr-sneha-deshmukh",
      img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
      overview: "Explore practical Artificial Intelligence—from neural network fundamentals and natural language processing to prompt engineering, RAG pipelines, and ethical AI deployment.",
      curriculum: [
        "Module 1: Foundations of AI, Search, Knowledge Representation & Neural Nets",
        "Module 2: Deep Learning Essentials with PyTorch & Computer Vision Basics",
        "Module 3: Natural Language Processing (NLP), Embeddings & Transformers",
        "Module 4: Building Retrieval-Augmented Generation (RAG) & AI Assistants",
        "Module 5: AI Evaluation, Guardrails, Cost Optimization & Responsible AI"
      ],
      projects: [
        "Document Q&A Knowledge Assistant using Embeddings & Vector Search",
        "Automated Customer Support Ticket Classifier & Summarizer",
        "Vision-Based Quality Inspection Prototype"
      ],
      tools: ["Python", "PyTorch", "Hugging Face", "LangChain / Vector DBs", "FastAPI", "Jupyter"],
      certification: "Crea Skill Institute Certificate in Applied Artificial Intelligence Engineering."
    },
    {
      id: "machine-learning",
      track: "technology",
      trackLabel: "Technology",
      popular: false,
      name: "Machine Learning",
      duration: "14 Weeks",
      skillLevel: "Intermediate",
      eligibility: "Basic Python & High-School Mathematics",
      mode: "Weekend / Hybrid",
      trainerId: "tr-sneha-deshmukh",
      img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80",
      overview: "Learn end-to-end supervised and unsupervised machine learning—feature engineering, model selection, cross-validation, and MLOps model serving.",
      curriculum: [
        "Module 1: Exploratory Data Analysis, Statistics & Feature Engineering",
        "Module 2: Regression, Classification, Decision Trees & Ensemble Methods",
        "Module 3: Clustering, Dimensionality Reduction & Recommendation Systems",
        "Module 4: Hyperparameter Tuning, Bias-Variance Tradeoff & Metrics",
        "Module 5: Model Packaging, API Serving & Drift Monitoring"
      ],
      projects: [
        "Customer Churn Prediction & Retention Scoring Pipeline",
        "Retail Demand Forecasting & Inventory Model",
        "Credit Risk Classification Dashboard"
      ],
      tools: ["Python", "Scikit-Learn", "XGBoost", "Pandas & NumPy", "MLflow", "Streamlit"],
      certification: "Crea Skill Institute Certificate in Practical Machine Learning."
    },
    {
      id: "data-analytics",
      track: "technology",
      trackLabel: "Technology",
      popular: true,
      name: "Data Analytics",
      duration: "12 Weeks",
      skillLevel: "Beginner to Intermediate",
      eligibility: "Graduates from Any Discipline / Working Professionals",
      mode: "Weekday & Weekend",
      trainerId: "tr-sneha-deshmukh",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      overview: "Turn raw business datasets into clear executive insights using SQL, Python, Excel, and interactive Power BI / Tableau dashboards.",
      curriculum: [
        "Module 1: Analytical Thinking, KPI Definition & Data Cleaning in Excel",
        "Module 2: SQL for Data Analysis (Joins, Window Functions, CTEs & Aggregations)",
        "Module 3: Python Data Wrangling & Statistical Summaries with Pandas",
        "Module 4: Interactive Visual Storytelling with Power BI & Tableau",
        "Module 5: End-to-End Industry Case Studies & Executive Presentations"
      ],
      projects: [
        "E-Commerce Sales & Cohort Retention SQL + Power BI Dashboard",
        "Healthcare OPD Wait-Time & Resource Utilization Analysis",
        "Supply Chain Delivery Performance Report"
      ],
      tools: ["SQL (PostgreSQL)", "Microsoft Power BI", "Python (Pandas)", "Advanced Excel", "Tableau"],
      certification: "Crea Skill Institute Certificate in Data Analytics & Visualization."
    },
    {
      id: "cloud-computing",
      track: "technology",
      trackLabel: "Technology",
      popular: false,
      name: "Cloud Computing",
      duration: "12 Weeks",
      skillLevel: "Beginner to Intermediate",
      eligibility: "IT Students, Developers & System Administrators",
      mode: "Weekend / Evening",
      trainerId: "tr-aditya-kulkarni",
      img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
      overview: "Architect, deploy, and monitor scalable cloud infrastructure covering compute, networking, IAM security, Docker containers, and CI/CD automation.",
      curriculum: [
        "Module 1: Cloud Fundamentals, Linux CLI & Virtual Networking (VPC, Subnets)",
        "Module 2: Compute, Storage, Load Balancing & Auto-Scaling Architecture",
        "Module 3: Identity & Access Management (IAM) & Cloud Cost Governance",
        "Module 4: Docker Containers, Kubernetes Basics & Infrastructure as Code",
        "Module 5: CI/CD Pipelines, Logging & High-Availability Capstone"
      ],
      projects: [
        "Highly Available Multi-Tier Web Architecture on Cloud",
        "Containerized Microservice Deployment with Automated CI/CD",
        "Cloud Cost & Security Audit Lab"
      ],
      tools: ["AWS / Azure Core Services", "Linux", "Docker", "Terraform Basics", "GitHub Actions"],
      certification: "Crea Skill Institute Certificate in Cloud Infrastructure & DevOps Foundations."
    },
    {
      id: "cybersecurity",
      track: "technology",
      trackLabel: "Technology",
      popular: false,
      name: "Cybersecurity",
      duration: "14 Weeks",
      skillLevel: "Beginner to Intermediate",
      eligibility: "IT/CS Students & Networking Enthusiasts",
      mode: "Weekend / Hybrid",
      trainerId: "tr-rohan-nair",
      img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
      overview: "Build practical defensive cybersecurity skills across network security, OWASP web application security, SIEM log analysis, and incident response.",
      curriculum: [
        "Module 1: Networking Protocols, OSI Model, Firewalls & Linux Security",
        "Module 2: Threat Landscape, Cryptography & Identity Security",
        "Module 3: Web Application Security & OWASP Top 10 Remediation Labs",
        "Module 4: Security Monitoring, SIEM Log Analysis & Vulnerability Scanning",
        "Module 5: Incident Response Playbooks & Compliance Fundamentals"
      ],
      projects: [
        "Simulated SOC Log Triage & Alert Investigation Lab",
        "OWASP Vulnerable Web App Audit & Patch Report",
        "Small-Enterprise Network Hardening Blueprint"
      ],
      tools: ["Linux", "Wireshark", "Nmap", "OWASP ZAP", "Splunk / SIEM Labs"],
      certification: "Crea Skill Institute Certificate in Cybersecurity & SOC Foundations."
    },

    // ---------------- CREATIVE & DIGITAL (4) ----------------
    {
      id: "ui-ux-design",
      track: "creative-digital",
      trackLabel: "Creative & Digital",
      popular: true,
      name: "UI/UX Design",
      duration: "12 Weeks",
      skillLevel: "Beginner Friendly",
      eligibility: "Students, Freshers, Designers & Career Changers from Any Background",
      mode: "Weekday & Weekend",
      trainerId: "tr-priya-joshi",
      img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
      overview: "Design intuitive digital products through user research, information architecture, wireframing, Figma design systems, and interactive usability testing.",
      curriculum: [
        "Module 1: Design Thinking, User Research, Personas & Journey Mapping",
        "Module 2: Information Architecture, User Flows & Low-Fidelity Wireframing",
        "Module 3: Visual Hierarchy, Typography, Color Systems & Accessibility (WCAG)",
        "Module 4: Figma Auto-Layout, Components, Tokens & Interactive Prototyping",
        "Module 5: Usability Testing, Developer Handoff & Portfolio Case Studies"
      ],
      projects: [
        "Mobile Healthcare Appointment & Tele-Care App Case Study",
        "SaaS Analytics Web Dashboard Design System in Figma",
        "E-Commerce Checkout Usability Redesign"
      ],
      tools: ["Figma", "FigJam", "Maze / Usability Testing", "Notion", "Design Systems"],
      certification: "Crea Skill Institute Certificate in UI/UX Product Design with 2 Reviewed Portfolio Case Studies."
    },
    {
      id: "graphic-design",
      track: "creative-digital",
      trackLabel: "Creative & Digital",
      popular: false,
      name: "Graphic Design",
      duration: "10 Weeks",
      skillLevel: "Beginner Friendly",
      eligibility: "10+2 / College Students / Aspiring Visual Designers",
      mode: "Weekday / Weekend",
      trainerId: "tr-priya-joshi",
      img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80",
      overview: "Master brand identity systems, typography, layout composition, print collateral, and high-converting social media visual design.",
      curriculum: [
        "Module 1: Principles of Composition, Grid Systems, Color Theory & Typography",
        "Module 2: Vector Illustration, Logo Construction & Brand Guidelines",
        "Module 3: Photo Retouching, Compositing & Marketing Visuals",
        "Module 4: Brochures, Packaging Mockups & Print Production Standards",
        "Module 5: Building a Client-Ready Behance / PDF Design Portfolio"
      ],
      projects: [
        "Complete Brand Identity & Style Guide for a Startup",
        "Multi-Channel Social Media Campaign Visual Kit",
        "Event Brochure & Product Packaging Mockup Suite"
      ],
      tools: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Canva Pro", "Figma"],
      certification: "Crea Skill Institute Certificate in Visual Communication & Graphic Design."
    },
    {
      id: "video-editing",
      track: "creative-digital",
      trackLabel: "Creative & Digital",
      popular: false,
      name: "Video Editing",
      duration: "8 Weeks",
      skillLevel: "Beginner Friendly",
      eligibility: "Creators, Students, Marketing Professionals & Freelancers",
      mode: "Weekend / Flexible",
      trainerId: "tr-priya-joshi",
      img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=900&q=80",
      overview: "Learn narrative pacing, multi-track editing, color grading, clean audio mixing, and motion titles for YouTube, brand films, and short-form reels.",
      curriculum: [
        "Module 1: Storytelling Structure, Timeline Workflow & Cut Pacing",
        "Module 2: Multi-Cam Editing, B-Roll Integration & Transitions",
        "Module 3: Audio Cleanup, Sound Design, Voiceover Mixing & Music Sync",
        "Module 4: Color Correction, LUTs, Motion Graphics & Captions",
        "Module 5: Multi-Format Exporting for YouTube, Reels & Commercial Ads"
      ],
      projects: [
        "3-Minute Brand Documentary / Product Launch Film",
        "High-Retention Educational YouTube Video with Motion Callouts",
        "5-Part Short-Form Social Video Reel Series"
      ],
      tools: ["Adobe Premiere Pro", "DaVinci Resolve", "After Effects Basics", "CapCut Desktop"],
      certification: "Crea Skill Institute Certificate in Professional Video Editing & Post-Production."
    },
    {
      id: "digital-marketing",
      track: "creative-digital",
      trackLabel: "Creative & Digital",
      popular: true,
      name: "Digital Marketing",
      duration: "12 Weeks",
      skillLevel: "Beginner Friendly",
      eligibility: "Graduates, Entrepreneurs, Marketing Executives & Career Changers",
      mode: "Weekday & Weekend",
      trainerId: "tr-vikram-patil",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      overview: "Plan, execute, and measure full-funnel digital growth across Search Engine Optimization (SEO), Google Ads, Meta Ads, content strategy, and GA4 analytics.",
      curriculum: [
        "Module 1: Digital Funnels, Buyer Personas & High-Converting Landing Pages",
        "Module 2: On-Page, Technical & Local SEO + Content Marketing Strategy",
        "Module 3: Search & Display Advertising with Google Ads",
        "Module 4: Social Media Strategy & Meta (Instagram/Facebook) Paid Campaigns",
        "Module 5: Google Analytics 4 (GA4), Conversion Tracking & Campaign Reporting"
      ],
      projects: [
        "Complete SEO Audit & 90-Day Content Roadmap for a Live Website",
        "Simulated Google Search & Meta Lead-Generation Campaign Plan",
        "GA4 Funnel & ROI Attribution Dashboard"
      ],
      tools: ["Google Analytics 4", "Google Search Console", "Google Ads", "Meta Ads Manager", "SEMrush / Ahrefs"],
      certification: "Crea Skill Institute Certificate in Performance Digital Marketing & SEO."
    },

    // ---------------- PROFESSIONAL / VOCATIONAL (4) ----------------
    {
      id: "advanced-excel",
      track: "professional",
      trackLabel: "Professional & Vocational",
      popular: true,
      name: "Advanced Excel",
      duration: "6 Weeks",
      skillLevel: "Beginner to Advanced",
      eligibility: "Students, Accountants, Operations, HR & Finance Professionals",
      mode: "Weekend / Evening",
      trainerId: "tr-vikram-patil",
      img: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=900&q=80",
      overview: "Master modern Excel formulas (XLOOKUP, INDEX-MATCH, dynamic arrays), Power Query automation, Pivot Tables, and interactive management MIS dashboards.",
      curriculum: [
        "Module 1: Data Cleaning, Validation, Conditional Formatting & Logical Formulas",
        "Module 2: Lookup Mastery (XLOOKUP, INDEX-MATCH, FILTER, UNIQUE)",
        "Module 3: Pivot Tables, Slicers, Pivot Charts & Financial Functions",
        "Module 4: Power Query ETL Automation & Intro to Macros",
        "Module 5: Executive MIS & KPI Dashboard Design"
      ],
      projects: [
        "Automated Monthly Sales & Margin MIS Dashboard",
        "HR Attendance, Payroll & Attrition Tracker Workbook",
        "Multi-File Power Query Consolidation Pipeline"
      ],
      tools: ["Microsoft Excel 365", "Power Query", "Pivot Tables", "Google Sheets"],
      certification: "Crea Skill Institute Certificate in Advanced Excel & MIS Reporting."
    },
    {
      id: "communication-skills",
      track: "professional",
      trackLabel: "Professional & Vocational",
      popular: false,
      name: "Communication Skills",
      duration: "6 Weeks",
      skillLevel: "All Levels",
      eligibility: "College Students, Job Seekers & Early-Career Professionals",
      mode: "Weekday / Weekend",
      trainerId: "tr-meera-iyer",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
      overview: "Strengthen spoken fluency, structured workplace writing, active listening, group discussion clarity, and persuasive presentation delivery.",
      curriculum: [
        "Module 1: Confident Spoken English, Clarity & Active Listening",
        "Module 2: Professional Email Etiquette, Proposals & Workplace Messaging",
        "Module 3: Structured Storytelling & Executive Slide Presentations",
        "Module 4: Group Discussions, Stakeholder Meetings & Feedback Conversations",
        "Module 5: Personal Branding & Interview Communication Practice"
      ],
      projects: [
        "5-Minute Persuasive Business Pitch Presentation",
        "Workplace Email & Executive Summary Writing Portfolio",
        "Recorded Mock Panel Discussion & Feedback Review"
      ],
      tools: ["Presentation Frameworks", "Business Writing Templates", "Peer Speaking Labs"],
      certification: "Crea Skill Institute Certificate in Professional Business Communication."
    },
    {
      id: "business-analytics",
      track: "professional",
      trackLabel: "Professional & Vocational",
      popular: false,
      name: "Business Analytics",
      duration: "10 Weeks",
      skillLevel: "Beginner to Intermediate",
      eligibility: "Commerce/Management Graduates, Analysts & Team Leads",
      mode: "Weekend / Hybrid",
      trainerId: "tr-vikram-patil",
      img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
      overview: "Bridge business strategy and data by mastering requirement framing, forecasting models, SQL querying, Power BI storytelling, and root-cause analysis.",
      curriculum: [
        "Module 1: Problem Framing, Hypothesis Trees & Business KPI Frameworks",
        "Module 2: Quantitative Analysis, Forecasting & Scenario Modeling in Excel",
        "Module 3: Business Data Extraction with SQL",
        "Module 4: Executive BI Dashboards in Power BI",
        "Module 5: Boardroom Case Presentations & Decision Memos"
      ],
      projects: [
        "Pricing & Margin Sensitivity Model for a Retail Business",
        "Customer Acquisition Cost (CAC) vs. LTV Cohort Analysis",
        "Executive Operations Review Deck"
      ],
      tools: ["Excel Modeling", "Power BI", "SQL", "Miro / Process Mapping"],
      certification: "Crea Skill Institute Certificate in Applied Business Analytics."
    },
    {
      id: "office-productivity",
      track: "professional",
      trackLabel: "Professional & Vocational",
      popular: false,
      name: "Office Productivity",
      duration: "6 Weeks",
      skillLevel: "Beginner Friendly",
      eligibility: "Fresh Graduates, Administrative Staff & Office Professionals",
      mode: "Weekday / Weekend",
      trainerId: "tr-meera-iyer",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
      overview: "Become fast, organized, and reliable in modern digital offices using Microsoft 365, Google Workspace, Notion task workflows, and practical AI productivity tools.",
      curriculum: [
        "Module 1: Professional Word/Docs Formatting, Reports & Mail Merge",
        "Module 2: Essential Spreadsheets, Budgets & Charts in Excel/Sheets",
        "Module 3: Clean Slide Decks in PowerPoint & Google Slides",
        "Module 4: Cloud File Hygiene, Calendar Management, Slack/Teams & Notion",
        "Module 5: Responsible AI Assistants for Drafting, Summarizing & Scheduling"
      ],
      projects: [
        "End-to-End Project Operations Tracker & Meeting Notes System",
        "Formatted Annual Department Report & Executive Slide Deck",
        "Automated Client Onboarding Document Workflow"
      ],
      tools: ["Microsoft 365", "Google Workspace", "Notion", "Zoom / Teams", "AI Productivity Tools"],
      certification: "Crea Skill Institute Certificate in Digital Workplace & Office Productivity."
    }
  ],

  studentProjects: [
    {
      id: "medisync-opd-portal",
      title: "MediSync Clinic Appointment & Queue App",
      category: "Technology",
      tech: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
      student: "Aarav Deshmukh (Demo Alumni — Web Development Batch)",
      courseId: "web-development",
      thumb: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
      short: "A responsive clinic booking and live token queue tracker built to reduce outpatient waiting room congestion.",
      problem: "Local polyclinics often struggle with overlapping walk-in and phone bookings, causing long patient wait times.",
      solution: "Built a role-based web app with patient slot selection, automated SMS/email reminders, and a live reception queue board.",
      highlights: [
        "RESTful API with conflict-free slot locking",
        "Accessible, mobile-first patient booking flow",
        "Receptionist analytics view tracking daily peak hours"
      ]
    },
    {
      id: "retailpulse-bi-dashboard",
      title: "RetailPulse Inventory & Margin Analytics",
      category: "Technology",
      tech: ["SQL", "Python (Pandas)", "Power BI"],
      student: "Snehal Kulkarni (Demo Alumni — Data Analytics Batch)",
      courseId: "data-analytics",
      thumb: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
      short: "Interactive multi-store sales, dead-stock alert, and regional profitability dashboard analyzing 120,000+ sample transactions.",
      problem: "Regional retail managers lacked visibility into slow-moving SKUs and category-level discount leakage.",
      solution: "Cleaned raw POS exports with Python, modeled star-schema tables in SQL, and designed an interactive Power BI dashboard.",
      highlights: [
        "Automated identification of top 15% high-margin SKUs",
        "Dynamic region, store, and seasonal drill-down filters",
        "Executive summary deck with actionable reorder thresholds"
      ]
    },
    {
      id: "finwise-mobile-ux",
      title: "FinWise Personal Budgeting Mobile UX Case Study",
      category: "Creative & Digital",
      tech: ["Figma", "Design Systems", "Usability Testing"],
      student: "Riya Nair (Demo Alumni — UI/UX Design Batch)",
      courseId: "ui-ux-design",
      thumb: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80",
      short: "End-to-end UX research, wireframes, component library, and tested Figma prototype helping first-time earners track savings goals.",
      problem: "Existing expense apps overwhelm young graduates with complex jargon and cluttered charts.",
      solution: "Conducted 12 user interviews, simplified categorization into 3 visual buckets, and validated the prototype with 8 test users.",
      highlights: [
        "45-component tokenized Figma UI kit",
        "WCAG AA contrast compliance across light and dark modes",
        "Task completion time reduced by 38% during usability testing"
      ]
    },
    {
      id: "docuquery-ai-assistant",
      title: "DocuQuery Policy & SOP Retrieval Assistant",
      category: "Technology",
      tech: ["Python", "Embeddings", "RAG", "FastAPI"],
      student: "Karan Joshi (Demo Alumni — Artificial Intelligence Batch)",
      courseId: "artificial-intelligence",
      thumb: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80",
      short: "An internal knowledge assistant that answers employee HR and SOP queries with exact source paragraph citations.",
      problem: "New hires spent hours searching across scattered PDF handbooks for leave, travel, and IT policies.",
      solution: "Implemented semantic chunking, vector similarity retrieval, and grounded response generation with source citations.",
      highlights: [
        "Citation-backed answers to minimize hallucination risk",
        "FastAPI backend with clean web chat interface",
        "Evaluation suite testing 50 benchmark policy questions"
      ]
    },
    {
      id: "greenbasket-growth-campaign",
      title: "GreenBasket Local Organic SEO & Ads Playbook",
      category: "Creative & Digital",
      tech: ["SEO", "Google Ads", "GA4", "Content Strategy"],
      student: "Pooja Sharma (Demo Alumni — Digital Marketing Batch)",
      courseId: "digital-marketing",
      thumb: "https://images.unsplash.com/photo-1543286386-713bdd548da4?auto=format&fit=crop&w=900&q=80",
      short: "Full-funnel local search optimization, landing page wireframe, and simulated paid search campaign structure.",
      problem: "A neighborhood organic grocery brand relied solely on word-of-mouth and lacked local search visibility.",
      solution: "Built a keyword cluster map, local landing page strategy, and segmented Google Search ad groups with GA4 conversion events.",
      highlights: [
        "60+ high-intent local keywords mapped to content pillars",
        "Conversion-focused landing page copy and A/B test plan",
        "Transparent CAC and ROAS projection model"
      ]
    },
    {
      id: "opsflow-mis-automation",
      title: "OpsFlow Automated MIS & KPI Control Workbook",
      category: "Professional & Vocational",
      tech: ["Advanced Excel", "Power Query", "Pivot Dashboards"],
      student: "Siddharth Patil (Demo Alumni — Advanced Excel Batch)",
      courseId: "advanced-excel",
      thumb: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
      short: "One-click Power Query consolidation workbook transforming weekly branch CSV dumps into an executive KPI dashboard.",
      problem: "Operations coordinators spent 6 hours every Monday manually copy-pasting spreadsheets from 8 branches.",
      solution: "Automated data cleaning with Power Query and dynamic XLOOKUP/Pivot summaries with conditional SLA alerts.",
      highlights: [
        "Reduced weekly report preparation from 6 hours to 5 minutes",
        "Error-proof data validation rules and protected formulas",
        "Interactive slicer dashboard for branch managers"
      ]
    }
  ],

  batches: [
    { course: "Web Development", track: "Technology", start: "14 Dec 2026", schedule: "Mon–Fri • 10:00 AM – 12:30 PM", mode: "Hybrid (Pune + Live)", seats: "6 Seats Left" },
    { course: "Python Programming", track: "Technology", start: "19 Dec 2026", schedule: "Sat–Sun • 10:00 AM – 1:30 PM", mode: "Weekend Live / Campus", seats: "8 Seats Left" },
    { course: "Data Analytics", track: "Technology", start: "21 Dec 2026", schedule: "Mon–Fri • 6:30 PM – 8:30 PM", mode: "Evening Working Pro", seats: "5 Seats Left" },
    { course: "UI/UX Design", track: "Creative & Digital", start: "04 Jan 2027", schedule: "Mon–Thu • 11:00 AM – 1:00 PM", mode: "Campus Studio", seats: "7 Seats Left" },
    { course: "Artificial Intelligence", track: "Technology", start: "09 Jan 2027", schedule: "Sat–Sun • 2:00 PM – 5:30 PM", mode: "Weekend Live / Campus", seats: "6 Seats Left" },
    { course: "Digital Marketing", track: "Creative & Digital", start: "11 Jan 2027", schedule: "Mon–Fri • 4:00 PM – 6:00 PM", mode: "Hybrid", seats: "9 Seats Left" },
    { course: "Advanced Excel", track: "Professional & Vocational", start: "16 Jan 2027", schedule: "Sat–Sun • 10:30 AM – 1:00 PM", mode: "Weekend Fast-Track", seats: "10 Seats Left" },
    { course: "Cybersecurity", track: "Technology", start: "18 Jan 2027", schedule: "Mon–Fri • 7:00 PM – 9:00 PM", mode: "Evening Lab Batch", seats: "5 Seats Left" }
  ],

  testimonials: [
    {
      name: "Aarav Deshmukh (Demo Learner)",
      role: "B.Sc. Graduate • Web Development Track",
      text: "Instead of memorizing slides, every single week we built real components, pushed code to GitHub, and received line-by-line mentor feedback. That portfolio gave me real confidence in interviews."
    },
    {
      name: "Snehal Kulkarni (Demo Learner)",
      role: "Career Changer • Data Analytics Track",
      text: "Coming from a non-coding commerce background, I was nervous at first. The step-by-step SQL, Excel, and Power BI labs helped me build three complete business dashboards I proudly showcase."
    },
    {
      name: "Riya Nair (Demo Learner)",
      role: "Final-Year Student • UI/UX Design Track",
      text: "The UX mentors pushed us to focus on user research and accessibility rather than just pretty screens. My Figma case studies stood out immediately during internship interviews."
    },
    {
      name: "Siddharth Patil (Demo Learner)",
      role: "Operations Executive • Advanced Excel & Business Analytics",
      text: "Power Query and dynamic dashboards saved hours of manual reporting at my workplace within the very first month of training."
    }
  ],

  blog: [
    {
      id: "portfolio-over-certificates",
      category: "Career Readiness",
      date: "01 Dec 2026",
      readTime: "4 min read",
      title: "Why Hiring Managers Value Working Projects Alongside Skill Certificates",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      excerpt: "How documenting your problem statement, architecture decisions, and live demos sets you apart as a fresher or career switcher.",
      content: "When evaluating entry-level developers, analysts, or designers, technical interviewers look for evidence that you can solve ambiguous problems—not just pass multiple-choice quizzes. Hosting clean code on GitHub, writing a concise README explaining trade-offs, and demonstrating a working application or dashboard gives interviewers concrete talking points."
    },
    {
      id: "sql-excel-powerbi-roadmap",
      category: "Data & Analytics",
      date: "24 Nov 2026",
      readTime: "5 min read",
      title: "The Practical 90-Day Roadmap for Aspiring Data & Business Analysts",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      excerpt: "A structured sequence for mastering spreadsheet modeling, SQL querying, and executive BI dashboards.",
      content: "Start with structured thinking and Excel data cleaning before jumping into complex tools. Next, master SQL joins, window functions, and aggregations—because 70% of real-world analytics begins with querying relational databases. Finally, learn Power BI or Tableau to communicate KPIs clearly to non-technical stakeholders."
    },
    {
      id: "ux-case-study-structure",
      category: "Design & Digital",
      date: "15 Nov 2026",
      readTime: "4 min read",
      title: "How to Structure a Beginner UI/UX Case Study That Recruiters Actually Read",
      img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
      excerpt: "Move beyond Dribbble-style mockups by showing user insights, wireframes, iterations, and usability lessons.",
      content: "A strong UX case study tells a clear story: what user problem existed, how you validated it through research, what wireframes you tested, and what changed after feedback. Keep text scannable with clear headings and annotate key design decisions."
    },
    {
      id: "switching-careers-into-tech",
      category: "Career Guidance",
      date: "06 Nov 2026",
      readTime: "5 min read",
      title: "Transitioning Into Tech or Digital Roles From a Non-IT Degree",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      excerpt: "Leveraging your existing domain knowledge while building verifiable technical and digital skills.",
      content: "Career changers bring valuable domain context from finance, healthcare, retail, or operations. Pairing domain familiarity with Python, Data Analytics, Digital Marketing, or UI/UX creates a compelling hybrid profile for modern employers."
    }
  ],

  faqs: [
    { q: "Do I need a prior coding or technical background to join?", a: "No. Programs like Python Programming, Web Development, Data Analytics, UI/UX Design, Digital Marketing, and Advanced Excel start from core fundamentals and build step by step." },
    { q: "Are classes available for college students and working professionals?", a: "Yes. We offer morning/afternoon weekday batches for students and fresh graduates, as well as evening and weekend batches for working professionals." },
    { q: "Does Crea Skill Institute guarantee a job?", a: "We do not make unrealistic or unverified job guarantees. Instead, we provide structured, practical project mentoring, portfolio development, resume workshops, mock interviews, and dedicated placement assistance connecting eligible learners with hiring partners." },
    { q: "Will I receive a certificate after completing my course?", a: "Yes. Learners who complete required attendance, hands-on practical projects, and the capstone evaluation earn a verifiable Crea Skill Institute Certificate of Completion." },
    { q: "Can I compare multiple courses before enrolling?", a: "Yes! Visit our Training Programs page to search, filter by category, compare up to 3 courses side-by-side, or download a course brochure." }
  ]
};
