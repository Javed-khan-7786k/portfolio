export const USER = {
  name: "Javed Alam",
  role: "MERN Stack Developer",
  tagline: "Crafting scalable full-stack web applications with modern design & clean code.",
  email: "javedkhan7786king@gmail.com",
  phone: "+91 8423264753",
  location: "Gorakhpur, Uttar Pradesh, India",
  status: "Available for Hire",
  statusNote: "Open to Full-Time, Internship & Freelance opportunities",
  linkedin: "https://www.linkedin.com/in/er-javed-khan-b9b75a325/",
  github: "https://github.com/Javed-khan-7786k",
  objective: "Passionate MERN Stack Developer & BCA scholar with deep hands-on expertise building production-ready web applications using MongoDB, Express.js, React, and Node.js. Dedicated to high performance, elegant UI/UX with Tailwind CSS & Motion, and scalable backend REST APIs.",
  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Deen Dayal Upadhyaya Gorakhpur University, Gorakhpur",
      date: "2023 - 2026 (Appearing)",
      status: "In Progress",
      description: "Focus on Computer Science fundamentals, Object-Oriented Programming, Data Structures, Database Management Systems, and Web Technologies."
    }
  ],
  stats: [
    { label: "Projects Completed", value: "10+", suffix: "Web Apps" },
    { label: "Tech Stack Mastered", value: "15+", suffix: "Modern Tools" },
    { label: "Code Quality & UI", value: "100%", suffix: "Responsive" },
    { label: "GitHub Commits", value: "300+", suffix: "Contributions" }
  ],
  skillCategories: [
    {
      title: "Frontend Engineering",
      skills: [
        { name: "React.js", level: "Advanced", color: "#61DAFB" },
        { name: "TypeScript", level: "Intermediate", color: "#3178C6" },
        { name: "JavaScript (ES6+)", level: "Advanced", color: "#F7DF1E" },
        { name: "Tailwind CSS", level: "Expert", color: "#38BDF8" },
        { name: "HTML5 / CSS3", level: "Expert", color: "#E34F26" },
        { name: "Motion / Animation", level: "Intermediate", color: "#F27D26" },
        { name: "Bootstrap", level: "Intermediate", color: "#7952B3" }
      ]
    },
    {
      title: "Backend & APIs",
      skills: [
        { name: "Node.js", level: "Advanced", color: "#68A063" },
        { name: "Express.js", level: "Advanced", color: "#E0E0E0" },
        { name: "RESTful APIs", level: "Advanced", color: "#F27D26" },
        { name: "JWT Auth & Security", level: "Intermediate", color: "#00B4D8" },
        { name: "MVC Architecture", level: "Advanced", color: "#A855F7" }
      ]
    },
    {
      title: "Databases & Storage",
      skills: [
        { name: "MongoDB", level: "Advanced", color: "#47A248" },
        { name: "Mongoose ODM", level: "Advanced", color: "#880000" },
        { name: "Database Modeling", level: "Intermediate", color: "#10B981" }
      ]
    },
    {
      title: "Dev Tools & Workflow",
      skills: [
        { name: "Git & GitHub", level: "Advanced", color: "#F05032" },
        { name: "Postman", level: "Advanced", color: "#FF6C37" },
        { name: "VS Code", level: "Expert", color: "#007ACC" },
        { name: "Vite / npm", level: "Advanced", color: "#646CFF" }
      ]
    }
  ],
  projects: [
    {
      id: "my-blog",
      title: "MY_BLOG — Full-Stack MERN Platform",
      category: "MERN Stack",
      featured: true,
      image: "/projects/blog.png",
      tagline: "First full stack web application based on the MERN stack with live deployment on Vercel",
      description: "A production-grade full-stack blogging platform built with the MERN stack (MongoDB, Express.js, React, Node.js). Features user authentication, rich-text markdown writing, dynamic analytics, category discovery, and live cloud deployment on Vercel.",
      tech: ["MongoDB", "Express.js", "React", "Node.js", "TypeScript", "Tailwind CSS", "Vercel"],
      features: [
        "Architected end-to-end RESTful APIs handling CRUD operations for posts, categories, and user profiles",
        "Configured robust MongoDB schemas with Mongoose for efficient indexing and relationship management",
        "Implemented secure JWT authentication and password hashing on the Express/Node backend",
        "Crafted a responsive, dark-mode first UI using React, TypeScript, and modern Tailwind CSS",
        "Deployed both client and serverless API endpoints with high availability on Vercel"
      ],
      github: "https://github.com/Javed-khan-7786k/MY_BLOG",
      live: "https://my-blog-lime-chi.vercel.app"
    },
    {
      id: "pharmacy-management",
      title: "Life Care Pharmacy Management System",
      category: "Full Stack",
      featured: true,
      image: "/projects/pharmacy.png",
      tagline: "Professional pharmaceutical retail, medicine inventory & billing software for Life Care Medical Store",
      description: "A comprehensive pharmacy operations platform engineered to manage medicine inventories, track expiry batches, process customer orders, generate invoices, and visualize daily revenue streams with dedicated doctor and staff portal access.",
      tech: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "JavaScript", "Vercel"],
      features: [
        "Real-time medicine inventory management with low-stock alerts and batch tracking",
        "Automated billing system calculating taxes, discounts, and generating instant printable receipts",
        "Interactive dashboard displaying sales volume, revenue charts, and transaction history",
        "Fast live search across pharmaceuticals with category filtering and staff portal login",
        "Fully deployed and accessible online via Vercel"
      ],
      github: "https://github.com/Javed-khan-7786k/PharmacyManagementSystem",
      live: "https://pharmacy-management-system-eta.vercel.app"
    },
    {
      id: "inilab-school",
      title: "iNiLabs School Management SaaS",
      category: "Full Stack",
      featured: true,
      image: "/projects/school.png",
      tagline: "KanakLabs NextGen institutional management platform with role-based demo logins",
      description: "A multi-role enterprise school management SaaS designed to digitize administrative operations. Encompasses dedicated demo portals for administrators, teachers, students, parents, accountants, librarians, and receptionists.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "REST APIs", "Vercel"],
      features: [
        "Modular architecture supporting student enrollment, attendance logs, and report card generation",
        "Interactive class schedule manager, subject allocation, and teacher assignment views",
        "Quick demo login buttons for 7 distinct institutional roles (Admin, Teacher, Student, Parent, etc.)",
        "Data visualization widgets showing student performance, attendance ratios, and fee metrics",
        "Engineered with React 19, TypeScript, and optimized Vite build pipeline on Vercel"
      ],
      github: "https://github.com/Javed-khan-7786k/inilab-school",
      live: "https://inilab-school-beta.vercel.app"
    },
    {
      id: "ai-reviewer",
      title: "Ai-Reviewer — Document & Code Intelligence",
      category: "AI & Tools",
      featured: true,
      image: "/projects/ai_reviewer.png",
      tagline: "AI-driven automated document intelligence, content verification, and code reviewer",
      description: "A cutting-edge AI platform featuring document probability scoring, AI vs human content likelihood analysis, interactive live analysis demo, and keyword extraction with high precision.",
      tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "AI APIs", "Vercel"],
      features: [
        "Side-by-side interactive demo showcasing sentence-level AI detection and probability breakdown",
        "Automated AI recommendations for performance improvements, bug fixes, and typing accuracy",
        "Live interactive demo analysis tabs with sample texts and instant scoring",
        "High-contrast developer UI inspired by modern developer and NLP tooling"
      ],
      github: "https://github.com/Javed-khan-7786k/Ai-Reviewer",
      live: "https://ai-reviewer-fawn.vercel.app"
    },
    {
      id: "apna-cron-job",
      title: "AapnaCronJob — Scheduled Task Automation",
      category: "AI & Tools",
      featured: false,
      image: "/projects/apnacronjob.png",
      tagline: "Precision automated cron job scheduler with real-time latency & SLA monitoring",
      description: "A cloud-based automation utility allowing developers to configure recurring HTTP webhooks, background tasks, API health pings with real-time response latency metrics (1413ms), and SLA status indicators.",
      tech: ["React", "TypeScript", "Node.js", "Express", "Cron APIs", "Vercel"],
      features: [
        "Live backend response time tracker with precision ms latency measurement",
        "Flexible cron expression parser with visual schedule builder (every minute, hourly, daily)",
        "Real-time clock widget and system health monitoring indicators",
        "Webhook triggers with custom headers, authentication payloads, and retry logic"
      ],
      github: "https://github.com/Javed-khan-7786k/ApnaCronJob",
      live: "https://apna-cron-job.vercel.app"
    },
    {
      id: "portfolio-website",
      title: "Modern Developer Portfolio v2.0",
      category: "Frontend",
      featured: true,
      image: "/projects/portfolio.png",
      tagline: "High-performance creative portfolio with fluid spring physics & bento grid",
      description: "Personal portfolio website engineered with React 19, TypeScript, and Framer Motion. Showcases real GitHub repositories, deployed web apps, live code terminal, and 1-click clipboard integration.",
      tech: ["React 19", "TypeScript", "Tailwind CSS", "Motion", "Vite", "Vercel"],
      features: [
        "Spring-physics cursor and ambient gradient spotlight tracking mouse dynamics",
        "Interactive live terminal displaying MERN developer profile with 1-click snippet copy",
        "Responsive bento grid layout and macOS-style project preview frames",
        "1-click contact clipboard integration with animated toast alerts",
        "Deployed on Vercel with zero layout shift and lighthouse score optimization"
      ],
      github: "https://github.com/Javed-khan-7786k/portfolio",
      live: "https://portfolio-theta-gules-6gqhcqbpq3.vercel.app"
    }
  ]
};
