export interface CaseStudy {
  explanation: string;
  implementation: string;
  issuesFixed: string;
  result: string;
}

export interface ProjectData {
  slug: string;
  title: string;
  date: string;
  association?: string;
  category: string;
  github: string;
  techStack: string[];
  caseStudy: CaseStudy;
}

export const projectsData: ProjectData[] = [
  {
    slug: "smart-resume-ai",
    title: "Smart Resume AI",
    date: "Dec 2025 – Mar 2026",
    association: "Edunet Foundation",
    category: "AI & Full Stack",
    github: "https://github.com/abhaysingr/Smart-Resume-Ai",
    techStack: ["Python", "Streamlit", "PostgreSQL", "SQLAlchemy", "Groq API", "Docker", "bcrypt"],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "An AI-powered career optimization platform that helps job seekers beat Applicant Tracking Systems and land their dream jobs — targeting 95%+ ATS compatibility with real-time scoring. Most people don't know their resume is getting rejected by a machine before a human ever reads it. This project makes that invisible problem visible and actionable.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "75% of resumes get rejected by ATS bots before reaching a real recruiter. I wanted to build something that gives job seekers a real ATS score with specific, actionable feedback — not a vague 'add more keywords' suggestion. Orchestrated a full-stack architecture using Python and Streamlit on the frontend, securely powered by PostgreSQL and containerized with Docker. Developed an AI Resume Builder and Cover Letter Generator tailored directly to job descriptions using the Groq API. Overcame complex AI prompt engineering and latency constraints to provide accurate, real-time keyword matching and scoring. Passwords are hashed with bcrypt and database migrations handled cleanly through Alembic.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Solved the critical problem where 75% of resumes get rejected by typical ATS bots before reaching humans. Overcame complex AI prompt and latency constraints to provide accurate, real-time keyword matching and scoring for candidate portfolios. Mitigated data security concerns with bcrypt password hashing and role-separated admin and user systems.",

      // RESULT — What was the final outcome?
      result:
        "A working AI career tool with resume building, real-time ATS scoring, tailored cover letter generation, and an auto-generated portfolio page — all under one secure login. Separate admin and user systems, an analytics dashboard on the admin side, and Docker deployment mean this isn't just a demo — it's actually deployable. This one felt like building a real product, not just a project.",
    },
  },
  {
    slug: "fitcalorie-microservices",
    title: "FitCalorie Microservice Application",
    date: "Oct 2025 – Nov 2025",
    category: "Cloud-Native / Microservices",
    github: "https://github.com/abhaysingr/FitCalorie-MicroServices",
    techStack: [
      "Java 17",
      "Spring Boot",
      "Spring Cloud",
      "RabbitMQ",
      "PostgreSQL",
      "MongoDB",
      "Google Gemini AI",
      "Keycloak",
      "React.js",
      "Tailwind CSS",
      "Docker",
    ],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "A distributed fitness tracking platform built to provide personalized AI activity recommendations using Google Gemini. Designed as a capstone project to master microservices patterns and Spring Cloud architecture — the kind of distributed system design you'd find in a real production environment, not just a tutorial CRUD app.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "Most fitness app tutorials teach you a single Spring Boot monolith. I wanted to go further and actually understand how microservices communicate, how Eureka service discovery works, how an API Gateway fits in, and how event-driven messaging ties everything together asynchronously. Implemented independent services orchestrated through the Spring Cloud ecosystem (Eureka, Gateway, Config). Integrated Google Gemini API to analyze user activity logs. Created event-driven communications using RabbitMQ and employed Polyglot Persistence via PostgreSQL and MongoDB.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Overcame monolithic scaling limitations by fully decoupling systems. Resolved cross-service and client-edge authorization hurdles by locking down the APIs with Keycloak (OAuth2/OIDC) and implementing strict PKCE flows on the React 19 frontend. Solved asynchronous communication challenges between the Activity Service and AI Service using RabbitMQ message queuing.",

      // RESULT — What was the final outcome?
      result:
        "A fully distributed fitness application where all six backend services communicate correctly, AI recommendations generate automatically when activities are logged, and authentication works end-to-end through Keycloak. This is by far the most architecturally complex thing I've built — and completing it gave me the confidence to say I actually understand how real enterprise systems are structured.",
    },
  },
  {
    slug: "employee-attendance-management",
    title: "Employee Attendance Management",
    date: "Sep 2025 – Oct 2025",
    association: "SSSIT Computer Education",
    category: "Enterprise Application",
    github: "https://github.com/abhaysingr/Employee-Attendance-Management-System",
    techStack: [
      "Java 17",
      "Spring Boot",
      "Spring Data JPA",
      "Spring Security",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "MySQL",
    ],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "A robust full-stack application designed to modernize organizational HR workflows. It provides a centralized platform for administrators and employees with dynamic dashboards to track attendance, handle leave requests, and assign tasks — replacing the spreadsheets and disconnected tools most small companies still rely on.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "Managing employees across attendance, leaves, and tasks through separate tools creates data gaps and accountability issues. Engineered a secure Spring Boot backend exposing REST endpoints bound directly to a normalized MySQL schema — five tables covering admin, employee, attendance, leave_request, and task with proper foreign key relationships. The modern UI was developed with React.js + Vite, backed by JavaMailSender logic to distribute automated workflow email updates.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Mitigated complex data leak vulnerabilities by developing a highly rigid Role-Based Access Control system utilizing Spring Security JWTs. Streamlined fragmented HR workflows into a unified, responsive single-page environment. Resolved email notification delivery challenges by configuring JavaMailSender with Gmail SMTP app password authentication.",

      // RESULT — What was the final outcome?
      result:
        "A fully functional full-stack app where admins can add employees, mark daily attendance, approve or reject leave requests, and assign tasks — all through a modern React interface. This project is where Java stopped feeling theoretical and started feeling like something I could actually ship to a real client.",
    },
  },
  {
    slug: "waveboost-gru",
    title: "WaveBoost-GRU: Hybrid Stock Engine",
    date: "Apr 2025 – Aug 2025",
    association: "DRK College of Engineering and Technology",
    category: "Deep Learning / AI",
    github:
      "https://github.com/abhaysingr/WaveBoost-GRU-Multi-Resolution-Hybrid-Neural-Network-for-Financial-Forecasting",
    techStack: [
      "Deep Learning",
      "Time Series Analysis",
      "Python",
      "DWT",
      "XGBoost",
      "Bi-GRU",
      "PyTorch",
    ],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "A novel hybrid architecture designed to decompose S&P 500 time-series data using Discrete Wavelet Transform (DWT), routing signal complexity natively for highly optimized forecasting. Instead of forcing one model to handle all signal types, this architecture splits the problem — letting each model do exactly what it's good at.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "Traditional LSTM models fail on hyper-volatile market swings because they try to learn both short-term noise and long-term trends simultaneously. Fused DWT and Sample Entropy mathematics to segregate training features into high, medium, and low complexity tiers. Built intelligence to pass noisy, high-frequency signals into XGBoost while funneling stable, trend-based signals explicitly into Bidirectional GRUs. Technical indicators (EMA, SMA, RSI, MACD, OBV) were computed as enriched features. Trained heavily on Google Colab Pro+ with a Tesla A100 GPU.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Directly addressed and solved the traditional failure patterns of baseline LSTM models on hyper-volatile market swings. Entirely decoupled noise from the underlying financial trend algorithms by routing signals to the most appropriate model. Succeeded in achieving an impressive R² of 0.9849 and RMSE of 0.0041 — metrics that validated the hybrid approach over any single-model baseline.",

      // RESULT — What was the final outcome?
      result:
        "A working hybrid forecasting model with R² of 0.9849 and RMSE of 0.0041 that directly solves the noise-vs-trend problem in a principled way. This project pushed me into territory I hadn't explored before — wavelet analysis, sample entropy, and model ensembling. It genuinely changed how I think about time-series problems altogether.",
    },
  },
  {
    slug: "responding-food-website",
    title: "Responding Food Delivery",
    date: "Mar 2025 – Apr 2025",
    category: "Frontend Development",
    github: "https://github.com/abhaysingr/Responding-Food-Website",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "Foodie is a scalable, modern food delivery frontend designed to smoothly guide users from browsing the menu all the way through building their cart and completing checkout. Built entirely with vanilla JavaScript — no React, no Vue — because I genuinely wanted to prove I understood the fundamentals before jumping to frameworks.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "The real challenge wasn't the features themselves — it was keeping the JavaScript organized across multiple files without things breaking each other. Built fundamentally with semantic HTML5 and vanilla CSS. Split the JavaScript into focused modules — products.js for menu rendering from JSON, cart.js for add/remove logic and totals, ui.js for mobile nav and sidebar toggling. Avoided heavy component frameworks to achieve pure sub-millisecond render performance focused purely on UX logic and cart interactions.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Fixed rigid layout shifts on mid-tier screen dimensions by implementing highly dynamic CSS flex-grid break structures, ensuring pixel-perfect layout integrity across all mobile variants. Solved cart duplication issues by building a guard check before any item is added to the cart array.",

      // RESULT — What was the final outcome?
      result:
        "A fully working food delivery frontend with menu items loaded from JSON, a functional add-to-cart system with real-time total updates, a newsletter form, and pixel-perfect responsive layouts across mobile, tablet, and desktop. This project taught me more about JavaScript module organization than anything else I'd built before.",
    },
  },
  {
    slug: "efficientnetb3-image-clf",
    title: "EfficientNetB3 Image Classification",
    date: "Nov 2024 – Jan 2025",
    association: "DRK College of Engineering and Technology",
    category: "Computer Vision",
    github:
      "https://github.com/abhaysingr/Unknown-Image-Recognition-System-Using-Deep-Learning",
    techStack: ["Python", "PyTorch", "Transfer Learning", "EfficientNetB3"],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "An advanced image classification system capable of rapid, accurate subject recognition built on the EfficientNetB3 deep learning architecture using PyTorch. Trained on the Caltech-256 dataset with over 30,000 images across 257 categories, and wrapped in a Flask web app so anyone can actually use it without touching a line of code.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "Most image recognition work stays stuck in Jupyter notebooks — getting a trained model into a usable web interface is a completely different skill. Authored heavy data preprocessing and programmatic augmentation pipelines to supply the model with robust entry tensors. Leveraged core Transfer Learning paradigms with EfficientNetB3 to tune the architecture and mapped performance via stringent metric logging across training runs on a Google Colab NVIDIA A100 GPU.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Prevented significant initial model overfitting constraints by drastically expanding input variants through programmatic augmentation, alongside tuning the loss functions and rigorous validation splits. Bridged the gap between a trained model and a usable product by deploying through Flask — giving non-technical users a simple upload-and-predict interface.",

      // RESULT — What was the final outcome?
      result:
        "The trained model hit 85.18% accuracy on the test set across 257 categories. The Flask web app works cleanly end-to-end: upload an image, get a prediction in seconds. First time I took a deep learning model all the way from a raw dataset to a working web interface — and that full pipeline was a genuinely huge learning moment.",
    },
  },
  {
    slug: "lazarev-agency-clone",
    title: "LAZAREV. Agency Website",
    date: "2024",
    category: "Frontend Animation",
    github: "https://github.com/abhaysingr/LAZAREV-Website",
    techStack: ["HTML5", "CSS3", "JavaScript ES6", "GSAP", "Locomotive Scroll", "Shery.js"],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "This is a clone of the LAZAREV. Digital Product Design Agency website — a real studio that focuses on AI & ML product design. I built this as a hands-on learning project to understand how professional design agencies present themselves on the web. The goal was pretty straightforward: take something that already looks incredible and figure out how it was actually built.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "The main challenge I set for myself was learning how to combine smooth scrolling with complex animations without the site feeling heavy or broken. I used GSAP for the heavy animation lifting — scroll-triggered reveals, hero section timing, and hover interactions on case study cards. Locomotive Scroll handled the smooth scroll experience. The dark theme with green accents wasn't something I came up with, that's the original brand — I just had to recreate it faithfully, which meant being very precise with spacing and font choices.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Solved the challenge of combining Locomotive Scroll and GSAP without scroll conflicts or janky transitions. Understood how top agencies structure their case study layouts and navigation hover states — things that look simple but actually take a lot of thought. Carefully recreated the brand's dark theme with green accents with precise spacing and typography decisions.",

      // RESULT — What was the final outcome?
      result:
        "Ended up with a fully working single-page site that mirrors the original LAZAREV. layout — dynamic navbar, animated hero, case study previews with hover effects, and a detailed design process section. It was genuinely one of those projects where I learned more in a week than I did in a month of reading docs.",
    },
  },
  {
    slug: "sidcup-family-golf",
    title: "Sidcup Family Golf Promotional Website",
    date: "2024",
    category: "UI/UX & Frontend",
    github: "https://github.com/abhaysingr/SidCup-golf",
    techStack: ["HTML5", "CSS3", "JavaScript", "GSAP", "Shery.js", "CDN Setup"],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "Sidcup Family Golf is a real multi-purpose golf facility in the UK. This project was about building a modern promotional website for them — the kind that actually makes people want to visit. Not just a boring info page, but something engaging with a proper visual personality. Think video background, smooth scroll effects, and a site that feels alive.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "Most local sports venue websites are honestly pretty bad — static, cluttered, no clear visual hierarchy. The hero section runs a full video background — that alone sets the mood. Built a custom cursor from scratch using JS, which adds that premium feel you don't expect on a local sports site. GSAP handles the scroll animations throughout. The services marquee, about section, attraction cards, and testimonials all animate in as you scroll. No npm installs needed — everything loaded via CDN to keep it simple to run.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Solved the problem of static, low-quality local venue websites by showing how a facility like this could present itself in a premium way. Custom cursor interactions and scroll-based animations were the two things I really wanted to nail — and both came together cleanly. Resolved smooth scroll and GSAP timeline sequencing so every section animates in at exactly the right scroll position.",

      // RESULT — What was the final outcome?
      result:
        "A clean, modern single-page promotional website with a video hero, scrolling service marquee, testimonial section, and footer. The custom cursor and GSAP scroll animations give it a feel that's way above what you'd expect for a local venue site. Opened my eyes to how much a custom cursor alone can change the perceived quality of a site.",
    },
  },
  {
    slug: "ray-ban-product-page",
    title: "Modern Animated Product Page (Ray-Ban)",
    date: "2024",
    category: "WebGL / Creative Coding",
    github: "https://github.com/abhaysingr/Modern-landing-page",
    techStack: ["HTML5", "CSS3", "JavaScript ES6+", "GSAP", "Shery.js", "Three.js"],
    caseStudy: {
      // EQUATION — What is this project and why does it exist?
      explanation:
        "A fictional product page concept built around the Ray-Ban brand — treated like a real client project. The whole idea was to push what a static product page can look like when you throw advanced animation libraries at it. I wanted to experiment with WebGL image effects, something I hadn't touched before this project.",

      // TASK — What problem was being solved and what tools were used?
      implementation:
        "Most product pages, especially in fashion/lifestyle, are visually flat — the images just sit there. The star of this project is Shery.js — it creates a 'gooey' distortion effect on background images using WebGL under the hood, with Three.js doing the heavy lifting. Every time you click on the page, the main heading cycles through different text using a fluid GSAP animation. Custom fonts — gilroy and nutino — give it a genuinely editorial feel. Run on a local server to avoid CORS issues with the WebGL effects.",

      // ACTION — How was it built and what decisions were made?
      issuesFixed:
        "Solved the problem of flat, lifeless product page imagery by making background images react to user interaction through WebGL distortion. Resolved CORS issues that arise with WebGL and local file protocols by running through a local dev server. Practiced GSAP text animation in a genuinely creative context beyond a generic landing page layout.",

      // RESULT — What was the final outcome?
      result:
        "An interactive, visually striking single-page site where the background image distorts on interaction, the heading text animates on click, and the whole thing feels like something you'd see on an actual luxury brand's experimental microsite. Honestly one of my favourite things I've built so far — just the right amount of 'wow' without being overdone.",
    },
  },
];