import type { Locale } from "./site";

export interface FeaturedExperience {
  cardBadge: string;
  journeyBadge: string;
  role: string;
  company: string;
  employmentType: string;
  highlightValue: string;
  highlightTitle: string;
  highlightSubtitle: string;
  motto: string;
  responsibilitiesHeading: string;
  responsibilities: string[];
  technologiesHeading: string;
  technologies: SkillItem[];
}

export interface TimelineEntry {
  id: string;
  start: string;
  end: string;
  title: string;
  org: string;
  summary?: string;
  bullets?: string[];
  courses?: string[];
  highlightTitle?: string;
  highlightBody?: string;
  plain?: boolean;
}

export type SkillCategoryId = "frontend" | "backend" | "database" | "tools";

export type SkillIconId =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "redux"
  | "html5"
  | "css3"
  | "nodejs"
  | "express"
  | "restapi"
  | "jwt"
  | "zod"
  | "firebase"
  | "mongodb"
  | "postgresql"
  | "mongoose"
  | "sql"
  | "git"
  | "github"
  | "postman"
  | "vscode"
  | "figma"
  | "vercel"
  | "vite"
  | "axios";

export interface SkillItem {
  id: SkillIconId;
  name: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  accent: "teal" | "emerald" | "sky" | "cyan";
  items: SkillItem[];
}

export type ProjectCategory = "all" | "fullstack" | "booking" | "ecommerce";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  title: string;
  urlLabel: string;
  liveUrl: string;
  githubUrl: string;
  image: string;
  description: string;
  tags: string[];
  metricBadge: string;
}

export interface BlogPost {
  id: string;
  category: string;
  date: string;
  readTime: string;
  metric: string;
  metricLabel: string;
  title: string;
  excerpt: string;
  image: string;
  layout?: "big" | "wide" | "normal";
  tags: string[];
  body: string[];
}

export interface PortfolioData {
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
    stats: { value: string; label: string }[];
  };
  experience: {
    label: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    featured: FeaturedExperience;
  };
  education: {
    label: string;
    heading: string;
    coursesHeading: string;
    items: TimelineEntry[];
  };
  skills: {
    label: string;
    heading: string;
    subtitle: string;
    categories: SkillCategory[];
  };
  projects: {
    label: string;
    heading: string;
    intro: string;
    filters: { id: ProjectCategory; label: string }[];
    ofLabel: string;
    items: ProjectItem[];
    moreLinkLabel: string;
  };
  blog: {
    label: string;
    heading: string;
    intro: string;
    readMore: string;
    closeLabel: string;
    posts: BlogPost[];
  };
  contact: {
    heading: string;
    intro: string;
    email: string;
    copyTip: string;
    copiedTip: string;
    copiedToast: string;
    cityLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    sendingLabel: string;
    note: string;
    validationError: string;
    sentToast: string;
    successTitle: string;
    successText: string;
    successReset: string;
  };
  footer: {
    backToTopLabel: string;
    links: { label: string; href: string }[];
    rights: string;
  };
}

export const PORTFOLIO_DATA: Record<Locale, PortfolioData> = {
  en: {
    about: {
      label: "About",
      heading: "A bit about me",
      paragraphs: [
        "I'm Ovijit Halder, a Full Stack & MERN Stack Developer passionate about designing and engineering complete, scalable web applications from database schema to polished user interface.",
        "On the frontend, I craft fast, accessible experiences with React, Next.js, TypeScript, Redux, and Tailwind CSS. On the backend, I architect clean REST APIs with Node.js, Express.js, JWT authentication, Zod validation, MongoDB (Mongoose), and PostgreSQL.",
        "After gaining real-world production experience as a Paid Frontend Developer Intern at ZSI.AI, I'm focused on shipping full-stack MERN applications and am open to Full Stack, MERN Stack, and Frontend Developer roles.",
      ],
      stats: [
        { value: "ZSI.AI", label: "Paid Frontend Intern" },
        { value: "MERN", label: "Full-Stack Focus" },
        { value: "26+", label: "Full-Stack Tech & Tools" },
      ],
    },
    experience: {
      label: "Career Journey",
      headingPrefix: "Work",
      headingHighlight: "Experience",
      subtitle: "Turning full-stack & frontend knowledge into real-world digital solutions.",
      featured: {
        cardBadge: "Professional Experience",
        journeyBadge: "Paid Internship",
        role: "Frontend Developer",
        company: "ZSI.AI",
        employmentType: "Paid Internship · Frontend Development",
        highlightValue: "ZSI.AI",
        highlightTitle: "Paid Internship",
        highlightSubtitle: "Frontend Developer",
        motto: "LEARN. COLLABORATE. BUILD.",
        responsibilitiesHeading: "Roles & Responsibilities",
        responsibilities: [
          "Developed responsive, production-ready web interfaces using React.js and Next.js.",
          "Integrated REST APIs cleanly with frontend views and handled async loading/error states.",
          "Managed complex client-side application state efficiently using Redux & TypeScript.",
          "Collaborated with UI designers and backend engineers at ZSI.AI across agile sprints.",
          "Improved website usability, accessibility, and frontend rendering performance.",
        ],
        technologiesHeading: "Technologies Used",
        technologies: [
          { id: "react", name: "React.js" },
          { id: "nextjs", name: "Next.js" },
          { id: "typescript", name: "TypeScript" },
          { id: "redux", name: "Redux" },
          { id: "javascript", name: "JavaScript" },
          { id: "tailwind", name: "Tailwind CSS" },
          { id: "restapi", name: "REST API" },
          { id: "git", name: "Git" },
        ],
      },
    },
    education: {
      label: "Education",
      heading: "Academic background",
      coursesHeading: "Key focus areas",
      items: [
        {
          id: "edu-1",
          start: "Diploma",
          end: "CSE",
          title: "Diploma in Computer Science & Engineering (CSE)",
          org: "Jessore Polytechnic Institute · Jessore, Bangladesh",
          summary:
            "Focused on full-stack web engineering, programming fundamentals, database management systems, networking, and hands-on software development.",
          courses: [
            "Web Engineering",
            "Database Management Systems",
            "Data Structures & Algorithms",
            "Object-Oriented Programming",
            "Computer Networks",
            "Software Development",
          ],
          highlightTitle: "Full-Stack Project Focus",
          highlightBody:
            "Built end-to-end MERN & Next.js web applications featuring RESTful APIs, MongoDB/Mongoose modeling, JWT authentication, and responsive UI systems.",
        },
        {
          id: "edu-2",
          start: "High School",
          end: "SSC",
          title: "Secondary School Certificate (SSC)",
          org: "Noapara Govt. High School · Noapara, Jessore",
          plain: true,
        },
      ],
    },
    skills: {
      label: "Skills",
      heading: "Full-Stack & MERN Toolkit",
      subtitle:
        "Technologies and tools I use to build modern, scalable, end-to-end MERN & Full-Stack web applications.",
      categories: [
        {
          id: "frontend",
          title: "Frontend Development",
          accent: "teal",
          items: [
            { id: "react", name: "React" },
            { id: "nextjs", name: "Next.js" },
            { id: "typescript", name: "TypeScript" },
            { id: "javascript", name: "JavaScript" },
            { id: "tailwind", name: "Tailwind CSS" },
            { id: "redux", name: "Redux" },
            { id: "html5", name: "HTML5" },
            { id: "css3", name: "CSS3" },
          ],
        },
        {
          id: "backend",
          title: "Backend Development",
          accent: "emerald",
          items: [
            { id: "nodejs", name: "Node.js" },
            { id: "express", name: "Express.js" },
            { id: "restapi", name: "REST API" },
            { id: "jwt", name: "JWT" },
            { id: "zod", name: "Zod" },
            { id: "firebase", name: "Firebase" },
          ],
        },
        {
          id: "database",
          title: "Database & ORM",
          accent: "sky",
          items: [
            { id: "mongodb", name: "MongoDB" },
            { id: "postgresql", name: "PostgreSQL" },
            { id: "mongoose", name: "Mongoose" },
            { id: "sql", name: "SQL" },
          ],
        },
        {
          id: "tools",
          title: "Tools & Platforms",
          accent: "cyan",
          items: [
            { id: "git", name: "Git" },
            { id: "github", name: "GitHub" },
            { id: "postman", name: "Postman" },
            { id: "vscode", name: "VS Code" },
            { id: "figma", name: "Figma" },
            { id: "vercel", name: "Vercel" },
            { id: "vite", name: "Vite" },
            { id: "axios", name: "Axios" },
          ],
        },
      ],
    },
    projects: {
      label: "Projects",
      heading: "Live Full-Stack Projects",
      intro:
        "Real, live deployed web applications built with Next.js, React, MongoDB, Better Auth, Stripe, and Tailwind CSS — click any project to explore the live deployment or inspect the GitHub source code.",
      filters: [
        { id: "all", label: "All" },
        { id: "fullstack", label: "Full Stack" },
        { id: "booking", label: "Booking" },
        { id: "ecommerce", label: "E-Commerce" },
      ],
      ofLabel: "of",
      moreLinkLabel: "Read Full-Stack engineering notes below",
      items: [
        {
          id: "proj-lesson-vault",
          category: "fullstack",
          title: "Lesson Vault — Real-World Wisdom & Life Lessons",
          urlLabel: "lesson-vault-client-ten.vercel.app",
          liveUrl: "https://lesson-vault-client-ten.vercel.app/",
          githubUrl: "https://github.com/ovijet/lesson-vault-client",
          image: "/images/projects/lesson-vault.jpg",
          description:
            "Full-stack platform where users create, store, explore, and share impactful real-world life lessons on career, personal growth, and leadership — featuring Better Auth, MongoDB, Stripe payments, Recharts analytics, and Framer Motion.",
          tags: [
            "Next.js",
            "React",
            "MongoDB",
            "Better Auth",
            "Stripe",
            "HeroUI",
            "Recharts",
          ],
          metricBadge: "Full Stack",
        },
        {
          id: "proj-study-nook",
          category: "booking",
          title: "StudyNook — Quiet & Private Study Room Booking",
          urlLabel: "a9-study-nook.vercel.app",
          liveUrl: "https://a9-study-nook.vercel.app/",
          githubUrl: "https://github.com/ovijet/A9-studyNook-",
          image: "/images/projects/study-nook.jpg",
          description:
            "Full-stack study room and workspace reservation platform for browsing and booking private, quiet rooms for online classes, exams, meetings, and focused learning — powered by Next.js, MongoDB, Better Auth, and HeroUI.",
          tags: [
            "Next.js",
            "React",
            "MongoDB",
            "Better Auth",
            "HeroUI",
            "Framer Motion",
          ],
          metricBadge: "Full Stack",
        },
        {
          id: "proj-pethaven",
          category: "ecommerce",
          title: "EverythingPet (PetHaven Connect) — Online Pet Store",
          urlLabel: "pethaven-connect.vercel.app",
          liveUrl: "https://pethaven-connect.vercel.app/",
          githubUrl: "https://github.com/ovijet/pet",
          image: "/images/projects/pethaven.jpg",
          description:
            "Purpose-driven online pet store & care hub for dogs, cats, reptiles, birds, fish, and small pets — designed with clean category browsing, responsive storefront UX, and a mission to support animal welfare.",
          tags: ["Next.js", "React", "Tailwind CSS", "Lucide Icons", "Vercel"],
          metricBadge: "Live Store",
        },
      ],
    },
    blog: {
      label: "Blog & Case Studies",
      heading: "Full-Stack Engineering Notes",
      intro:
        "Practical deep dives into MERN stack architecture, REST API security, MongoDB schema design, and building fast React & Next.js frontends.",
      readMore: "Read case study",
      closeLabel: "Close article",
      posts: [
        {
          id: "post-mern-architecture",
          category: "MERN Architecture",
          date: "Dec 2026",
          readTime: "5 min read",
          metric: "Clean MVC",
          metricLabel: "Controller → Service → Repository pattern in Express & TypeScript",
          title: "Structuring Scalable MERN Stack Backends with Express, Zod & Mongoose",
          excerpt:
            "Separating route validation, business services, and centralized error middleware so Express APIs stay clean and easy to scale.",
          image: "/images/blog/mern-architecture.jpg",
          layout: "big",
          tags: ["Node.js", "Express.js", "MongoDB", "Zod"],
          body: [
            "Early MERN apps often cram database queries, input checks, and HTTP responses into giant route handlers. Splitting every feature into routes, Zod validation middleware, controllers, and service modules keeps code testable and predictable.",
            "Using a global Express error handler with custom AppError classes ensures every endpoint returns consistent JSON error envelopes — making Axios and React Query integration on the frontend effortless.",
            "Pairing TypeScript interfaces across request payloads and Mongoose models catches contract bugs long before deployment.",
          ],
        },
        {
          id: "post-jwt-auth",
          category: "Backend Security",
          date: "Dec 2026",
          readTime: "4 min read",
          metric: "JWT + RBAC",
          metricLabel: "Short-lived access tokens + HttpOnly refresh rotation",
          title: "Production JWT Authentication & Role-Based Access in Node.js",
          excerpt:
            "Implementing HttpOnly refresh cookies, access token rotation, and Express role middleware without exposing tokens to XSS.",
          image: "/images/blog/jwt-auth.jpg",
          layout: "wide",
          tags: ["JWT", "Express.js", "Security", "REST API"],
          body: [
            "Storing long-lived JWTs in localStorage leaves applications vulnerable to XSS attacks. Instead, issuing a 15-minute access token paired with an HttpOnly, SameSite refresh cookie protects user sessions in production.",
            "On the Express backend, a lightweight verifyRole(['admin', 'user']) middleware protects sensitive endpoints cleanly without duplicating authorization checks.",
          ],
        },
        {
          id: "post-mongodb-indexing",
          category: "Database",
          date: "Nov 2026",
          readTime: "3 min read",
          metric: "10× Faster",
          metricLabel: "Compound indexes & lean() queries in MongoDB + Mongoose",
          title: "Optimizing MongoDB & Mongoose Queries for Real-World Scale",
          excerpt:
            "Using compound indexes, .lean() projections, and aggregation pipelines to slash API response times.",
          image: "/images/blog/mongodb-indexing.jpg",
          layout: "normal",
          tags: ["MongoDB", "Mongoose", "PostgreSQL", "Performance"],
          body: [
            "Calling .lean() on read-only Mongoose queries skips full document hydration, dramatically cutting memory overhead and speeding up list endpoints.",
            "Adding targeted compound indexes on frequently filtered fields (such as userId + createdAt) turns slow collection scans into sub-millisecond index lookups.",
          ],
        },
        {
          id: "post-api-integration",
          category: "Full Stack",
          date: "Oct 2026",
          readTime: "4 min read",
          metric: "Sub-100ms",
          metricLabel: "Typed Axios client + Redux / Next.js caching layer",
          title: "Connecting React & Next.js Frontends Cleanly to Express REST APIs",
          excerpt:
            "Building a centralized Axios instance with interceptors, automatic token refresh, and typed response handling.",
          image: "/images/blog/api-integration.jpg",
          layout: "normal",
          tags: ["React", "Next.js", "Axios", "Redux"],
          body: [
            "Centralizing base URLs, auth headers, and 401 refresh interceptors inside a dedicated Axios client eliminates repetitive fetch boilerplate across components.",
            "Combining optimistic UI updates with structured server error messages creates a snappy, resilient full-stack user experience.",
          ],
        },
      ],
    },
    contact: {
      heading: "Let's build together",
      intro:
        "Open to Full Stack, MERN Stack, and Frontend Developer roles or freelance web projects. Send a message and I'll reply promptly.",
      email: "ovijethalder143@gmail.com",
      copyTip: "Copy",
      copiedTip: "Copied",
      copiedToast: "Email address copied to clipboard",
      cityLabel: "Dhaka",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your full-stack project or role...",
      submitLabel: "Send message",
      sendingLabel: "Sending...",
      note: "Prefer direct email? Click the address on the left or copy it in one click.",
      validationError: "Please fill in your name, a valid email, and a message.",
      sentToast: "Thank you! Your message has been received.",
      successTitle: "Message sent",
      successText: "Thank you for reaching out. I'll reply as soon as I can.",
      successReset: "Send another message",
    },
    footer: {
      backToTopLabel: "Back to top",
      links: [
        { label: "Home", href: "#home" },
        { label: "Projects", href: "#projects" },
        { label: "Contact", href: "#contact" },
      ],
      rights: "Ovijit Halder. All rights reserved.",
    },
  },
  bn: {
    about: {
      label: "আমার সম্পর্কে",
      heading: "আমার পরিচয়",
      paragraphs: [
        "আমি অভিজিৎ হালদার — একজন ফুল স্ট্যাক ও MERN স্ট্যাক ডেভেলপার, যিনি ডাটাবেস ডিজাইন থেকে শুরু করে আধুনিক ইউজার ইন্টারফেস পর্যন্ত সম্পূর্ণ স্কেলেবল ওয়েব অ্যাপ্লিকেশন তৈরি করতে ভালোবাসেন।",
        "ফ্রন্টএন্ডে আমি React, Next.js, TypeScript, Redux ও Tailwind CSS এবং ব্যাকএন্ডে Node.js, Express.js, REST API, JWT অথেনটিকেশন, Zod ভ্যালিডেশন, MongoDB (Mongoose) ও PostgreSQL নিয়ে কাজ করি।",
        "ZSI.AI-তে পেইড ফ্রন্টএন্ড ডেভেলপার ইন্টার্ন হিসেবে বাস্তব প্রোডাকশন অভিজ্ঞতা অর্জনের পর এখন আমি সম্পূর্ণ MERN ও ফুল-স্ট্যাক অ্যাপ্লিকেশন তৈরিতে মনোযোগ দিচ্ছি এবং Full Stack / MERN / Frontend রোলের জন্য উন্মুক্ত।",
      ],
      stats: [
        { value: "ZSI.AI", label: "পেইড ফ্রন্টএন্ড ইন্টার্ন" },
        { value: "MERN", label: "ফুল-স্ট্যাক ফোকাস" },
        { value: "২৬+", label: "ফুল-স্ট্যাক প্রযুক্তি" },
      ],
    },
    experience: {
      label: "ক্যারিয়ার জার্নি",
      headingPrefix: "কাজের",
      headingHighlight: "অভিজ্ঞতা",
      subtitle: "ফুল-স্ট্যাক ও ফ্রন্টএন্ড জ্ঞানকে বাস্তব ডিজিটাল সলিউশনে রূপান্তর করছি।",
      featured: {
        cardBadge: "প্রফেশনাল এক্সপেরিয়েন্স",
        journeyBadge: "পেইড ইন্টার্নশিপ",
        role: "Frontend Developer",
        company: "ZSI.AI",
        employmentType: "পেইড ইন্টার্নশিপ · ফ্রন্টএন্ড ডেভেলপমেন্ট",
        highlightValue: "ZSI.AI",
        highlightTitle: "পেইড ইন্টার্নশিপ",
        highlightSubtitle: "ফ্রন্টএন্ড ডেভেলপার",
        motto: "LEARN. COLLABORATE. BUILD.",
        responsibilitiesHeading: "দায়িত্ব ও কাজসমূহ",
        responsibilities: [
          "React.js ও Next.js দিয়ে রেসপন্সিভ ও প্রোডাকশন-রেডি ওয়েব ইন্টারফেস ডেভেলপ করেছি।",
          "ফ্রন্টএন্ড ভিউ-এর সাথে REST API ইন্টিগ্রেট এবং লোডিং ও এরর স্টেট হ্যান্ডেল করেছি।",
          "Redux এবং TypeScript দিয়ে ক্লায়েন্ট-সাইড স্টেট দক্ষতার সাথে ম্যানেজ করেছি।",
          "ZSI.AI-এর ডিজাইনার ও ব্যাকএন্ড ইঞ্জিনিয়ারদের সাথে টিমে কাজ করেছি।",
          "ওয়েবসাইটের ইউজ্যাবিলিটি, অ্যাক্সেসিবিলিটি এবং পারফরম্যান্স উন্নত করেছি।",
        ],
        technologiesHeading: "ব্যবহৃত প্রযুক্তিসমূহ",
        technologies: [
          { id: "react", name: "React.js" },
          { id: "nextjs", name: "Next.js" },
          { id: "typescript", name: "TypeScript" },
          { id: "redux", name: "Redux" },
          { id: "javascript", name: "JavaScript" },
          { id: "tailwind", name: "Tailwind CSS" },
          { id: "restapi", name: "REST API" },
          { id: "git", name: "Git" },
        ],
      },
    },
    education: {
      label: "শিক্ষাগত যোগ্যতা",
      heading: "একাডেমিক ব্যাকগ্রাউন্ড",
      coursesHeading: "মূল বিষয়সমূহ",
      items: [
        {
          id: "edu-1",
          start: "ডিপ্লোমা",
          end: "CSE",
          title: "ডিপ্লোমা ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং (CSE)",
          org: "যশোর পলিটেকনিক ইনস্টিটিউট · যশোর, বাংলাদেশ",
          summary:
            "ওয়েব ইঞ্জিনিয়ারিং, প্রোগ্রামিং, ডাটাবেস ম্যানেজমেন্ট সিস্টেম, নেটওয়ার্কিং এবং বাস্তব সফটওয়্যার ডেভেলপমেন্টের উপর বিশেষ ফোকাস।",
          courses: [
            "ওয়েব ইঞ্জিনিয়ারিং",
            "ডাটাবেস ম্যানেজমেন্ট সিস্টেম",
            "ডাটা স্ট্রাকচার ও অ্যালগরিদম",
            "অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিং",
            "কম্পিউটার নেটওয়ার্কস",
          ],
          highlightTitle: "ফুল-স্ট্যাক প্রজেক্ট ফোকাস",
          highlightBody:
            "REST API, MongoDB/Mongoose, JWT অথেনটিকেশন এবং আধুনিক React/Next.js ইন্টারফেসসহ সম্পূর্ণ MERN ওয়েব অ্যাপ্লিকেশন ডেভেলপমেন্ট।",
        },
        {
          id: "edu-2",
          start: "হাই স্কুল",
          end: "SSC",
          title: "মাধ্যমিক স্কুল সার্টিফিকেট (SSC)",
          org: "নওয়াপাড়া সরকারি উচ্চ বিদ্যালয় · নওয়াপাড়া, যশোর",
          plain: true,
        },
      ],
    },
    skills: {
      label: "দক্ষতা",
      heading: "ফুল-স্ট্যাক ও MERN টুলকিট",
      subtitle:
        "আধুনিক, স্কেলেবল MERN ও ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরিতে আমি যে প্রযুক্তি ও টুলস ব্যবহার করি।",
      categories: [
        {
          id: "frontend",
          title: "ফ্রন্টএন্ড ডেভেলপমেন্ট",
          accent: "teal",
          items: [
            { id: "react", name: "React" },
            { id: "nextjs", name: "Next.js" },
            { id: "typescript", name: "TypeScript" },
            { id: "javascript", name: "JavaScript" },
            { id: "tailwind", name: "Tailwind CSS" },
            { id: "redux", name: "Redux" },
            { id: "html5", name: "HTML5" },
            { id: "css3", name: "CSS3" },
          ],
        },
        {
          id: "backend",
          title: "ব্যাকএন্ড ডেভেলপমেন্ট",
          accent: "emerald",
          items: [
            { id: "nodejs", name: "Node.js" },
            { id: "express", name: "Express.js" },
            { id: "restapi", name: "REST API" },
            { id: "jwt", name: "JWT" },
            { id: "zod", name: "Zod" },
            { id: "firebase", name: "Firebase" },
          ],
        },
        {
          id: "database",
          title: "ডাটাবেস ও ORM",
          accent: "sky",
          items: [
            { id: "mongodb", name: "MongoDB" },
            { id: "postgresql", name: "PostgreSQL" },
            { id: "mongoose", name: "Mongoose" },
            { id: "sql", name: "SQL" },
          ],
        },
        {
          id: "tools",
          title: "টুলস ও প্ল্যাটফর্ম",
          accent: "cyan",
          items: [
            { id: "git", name: "Git" },
            { id: "github", name: "GitHub" },
            { id: "postman", name: "Postman" },
            { id: "vscode", name: "VS Code" },
            { id: "figma", name: "Figma" },
            { id: "vercel", name: "Vercel" },
            { id: "vite", name: "Vite" },
            { id: "axios", name: "Axios" },
          ],
        },
      ],
    },
    projects: {
      label: "প্রজেক্ট",
      heading: "লাইভ ফুল-স্ট্যাক প্রজেক্টস",
      intro:
        "Next.js, React, MongoDB, Better Auth, Stripe ও Tailwind CSS দিয়ে তৈরি আমার লাইভ ডিপ্লয়েড ওয়েব অ্যাপ্লিকেশনসমূহ — যেকোনো প্রজেক্টে ক্লিক করে লাইভ ডেমো ও GitHub কোড দেখুন।",
      filters: [
        { id: "all", label: "সবগুলো" },
        { id: "fullstack", label: "ফুল স্ট্যাক" },
        { id: "booking", label: "বুকিং" },
        { id: "ecommerce", label: "ই-কমার্স" },
      ],
      ofLabel: "এর মধ্যে",
      moreLinkLabel: "নিচে ফুল-স্ট্যাক ইঞ্জিনিয়ারিং নোটস পড়ুন",
      items: [
        {
          id: "proj-lesson-vault",
          category: "fullstack",
          title: "Lesson Vault — রিয়েল-ওয়ার্ল্ড লাইফ লেসনস প্ল্যাটফর্ম",
          urlLabel: "lesson-vault-client-ten.vercel.app",
          liveUrl: "https://lesson-vault-client-ten.vercel.app/",
          githubUrl: "https://github.com/ovijet/lesson-vault-client",
          image: "/images/projects/lesson-vault.jpg",
          description:
            "ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন যেখানে ইউজাররা ক্যারিয়ার, পার্সোনাল গ্রোথ ও লিডারশিপ বিষয়ে জীবনের বাস্তব অভিজ্ঞতা তৈরি, সংরক্ষণ ও শেয়ার করতে পারেন — Better Auth, MongoDB, Stripe ও Recharts-সহ।",
          tags: [
            "Next.js",
            "React",
            "MongoDB",
            "Better Auth",
            "Stripe",
            "HeroUI",
            "Recharts",
          ],
          metricBadge: "Full Stack",
        },
        {
          id: "proj-study-nook",
          category: "booking",
          title: "StudyNook — প্রাইভেট স্টাডি রুম বুকিং প্ল্যাটফর্ম",
          urlLabel: "a9-study-nook.vercel.app",
          liveUrl: "https://a9-study-nook.vercel.app/",
          githubUrl: "https://github.com/ovijet/A9-studyNook-",
          image: "/images/projects/study-nook.jpg",
          description:
            "অনলাইন ক্লাস, পরীক্ষা, মিটিং এবং মনোযোগী পড়াশোনার জন্য শান্ত ও প্রাইভেট স্টাডি রুম ব্রাউজ ও রিজার্ভ করার ফুল-স্ট্যাক বুকিং প্ল্যাটফর্ম — Next.js, MongoDB ও Better Auth দিয়ে তৈরি।",
          tags: [
            "Next.js",
            "React",
            "MongoDB",
            "Better Auth",
            "HeroUI",
            "Framer Motion",
          ],
          metricBadge: "Full Stack",
        },
        {
          id: "proj-pethaven",
          category: "ecommerce",
          title: "EverythingPet (PetHaven Connect) — অনলাইন পেট স্টোর",
          urlLabel: "pethaven-connect.vercel.app",
          liveUrl: "https://pethaven-connect.vercel.app/",
          githubUrl: "https://github.com/ovijet/pet",
          image: "/images/projects/pethaven.jpg",
          description:
            "পোষা প্রাণীদের জন্য আধুনিক অনলাইন স্টোর ও কেয়ার হাব — ক্যাটাগরি ব্রাউজিং, রেসপন্সিভ স্টোরফ্রন্ট UI এবং অ্যানিম্যাল ওয়েলফেয়ার সাপোর্ট মিশন নিয়ে তৈরি।",
          tags: ["Next.js", "React", "Tailwind CSS", "Lucide Icons", "Vercel"],
          metricBadge: "Live Store",
        },
      ],
    },
    blog: {
      label: "ব্লগ ও কেস স্টাডি",
      heading: "ফুল-স্ট্যাক ইঞ্জিনিয়ারিং নোটস",
      intro:
        "MERN স্ট্যাক আর্কিটেকচার, REST API সিকিউরিটি, MongoDB স্কিমা ডিজাইন এবং দ্রুত React/Next.js ফ্রন্টএন্ড তৈরির বাস্তব অভিজ্ঞতা।",
      readMore: "বিস্তারিত পড়ুন",
      closeLabel: "বন্ধ করুন",
      posts: [
        {
          id: "post-mern-architecture",
          category: "MERN আর্কিটেকচার",
          date: "ডিসে ২০২৬",
          readTime: "৫ মিনিট",
          metric: "Clean MVC",
          metricLabel: "Express ও TypeScript-এ Controller → Service প্যাটার্ন",
          title: "Express, Zod ও Mongoose দিয়ে স্কেলেবল MERN ব্যাকএন্ড ডিজাইন",
          excerpt:
            "রাউট ভ্যালিডেশন, বিজনেস লজিক এবং সেন্ট্রালাইজড এরর হ্যান্ডলিং আলাদা করে ক্লিন ও মেইনটেইনেবল REST API তৈরি।",
          image: "/images/blog/mern-architecture.jpg",
          layout: "big",
          tags: ["Node.js", "Express.js", "MongoDB", "Zod"],
          body: [
            "প্রতিটি ফিচারকে Route, Zod Validation Middleware, Controller এবং Service লেয়ারে ভাগ করলে Express API সহজেই টেস্ট ও স্কেল করা যায়।",
            "একটি গ্লোবাল এরর হ্যান্ডলার ব্যবহার করলে ফ্রন্টএন্ডের Axios লেয়ার প্রতিটি API থেকে একই ফরম্যাটে ক্লিন রেসপন্স পায়।",
          ],
        },
        {
          id: "post-jwt-auth",
          category: "ব্যাকএন্ড সিকিউরিটি",
          date: "ডিসে ২০২৬",
          readTime: "৪ মিনিট",
          metric: "JWT + RBAC",
          metricLabel: "অ্যাক্সেস টোকেন ও HttpOnly রিফ্রেশ টোকেন রোটেশন",
          title: "Node.js-এ নিরাপদ JWT অথেনটিকেশন ও রোল-বেসড অ্যাক্সেস",
          excerpt:
            "HttpOnly কুকি, টোকেন রোটেশন এবং Express মিডলওয়্যার দিয়ে প্রোডাকশন-লেভেল অথেনটিকেশন।",
          image: "/images/blog/jwt-auth.jpg",
          layout: "wide",
          tags: ["JWT", "Express.js", "Security", "REST API"],
          body: [
            "শর্ট-লিভড অ্যাক্সেস টোকেনের সাথে HttpOnly, SameSite রিফ্রেশ কুকি ব্যবহার করলে XSS ঝুঁকি অনেকটাই কমে যায়।",
            "মিডলওয়্যার দিয়ে রোল ভেরিফিকেশন করলে অ্যাডমিন ও ইউজার রাউটগুলো পরিষ্কারভাবে সুরক্ষিত রাখা যায়।",
          ],
        },
        {
          id: "post-mongodb-indexing",
          category: "ডাটাবেস",
          date: "নভে ২০২৬",
          readTime: "৩ মিনিট",
          metric: "10× দ্রুত",
          metricLabel: "MongoDB কম্পাউন্ড ইন্ডেক্স ও Mongoose .lean() কুয়েরি",
          title: "MongoDB ও Mongoose কুয়েরি অপটিমাইজেশনের সেরা কৌশল",
          excerpt:
            "কম্পাউন্ড ইন্ডেক্স, .lean() এবং অ্যাগ্রিগেশন পাইপলাইন ব্যবহার করে API রেসপন্স টাইম কমানো।",
          image: "/images/blog/mongodb-indexing.jpg",
          layout: "normal",
          tags: ["MongoDB", "Mongoose", "PostgreSQL", "Performance"],
          body: [
            "রিড-অনলি কুয়েরিতে .lean() ব্যবহার এবং প্রয়োজনীয় ফিল্ডে কম্পাউন্ড ইন্ডেক্স যুক্ত করলে বড় কালেকশনেও API দ্রুত রেসপন্স দেয়।",
          ],
        },
        {
          id: "post-api-integration",
          category: "ফুল স্ট্যাক",
          date: "অক্টো ২০২৬",
          readTime: "৪ মিনিট",
          metric: "Sub-100ms",
          metricLabel: "সেন্ট্রালাইজড Axios ক্লায়েন্ট ও Redux স্টেট লেয়ার",
          title: "React ও Next.js ফ্রন্টএন্ডের সাথে Express API ইন্টিগ্রেশন",
          excerpt:
            "Axios ইন্টারসেপ্টর দিয়ে অটো টোকেন রিফ্রেশ এবং ক্লিন এরর হ্যান্ডলিং আর্কিটেকচার।",
          image: "/images/blog/api-integration.jpg",
          layout: "normal",
          tags: ["React", "Next.js", "Axios", "Redux"],
          body: [
            "ডেডিকেটেড Axios ইনস্ট্যান্সে বেস URL, হেডার এবং 401 রিফ্রেশ ইন্টারসেপ্টর রাখলে ফ্রন্টএন্ড কোড অনেক ক্লিন থাকে।",
          ],
        },
      ],
    },
    contact: {
      heading: "একসাথে কাজ করি",
      intro:
        "Full Stack, MERN Stack বা Frontend Developer রোল কিংবা ফ্রিল্যান্স প্রজেক্টের জন্য মেসেজ পাঠান — যত দ্রুত সম্ভব উত্তর দেব।",
      email: "ovijethalder143@gmail.com",
      copyTip: "কপি",
      copiedTip: "কপি হয়েছে",
      copiedToast: "ইমেইল অ্যাড্রেস কপি হয়েছে",
      cityLabel: "ঢাকা",
      nameLabel: "নাম",
      namePlaceholder: "আপনার নাম",
      emailLabel: "ইমেইল",
      emailPlaceholder: "you@example.com",
      messageLabel: "বার্তা",
      messagePlaceholder: "আপনার ফুল-স্ট্যাক প্রজেক্ট বা রোল সম্পর্কে লিখুন...",
      submitLabel: "বার্তা পাঠান",
      sendingLabel: "পাঠানো হচ্ছে...",
      note: "সরাসরি ইমেইল করতে চাইলে বাম পাশের অ্যাড্রেসে ক্লিক করুন বা এক ক্লিকে কপি করুন।",
      validationError: "অনুগ্রহ করে নাম, সঠিক ইমেইল এবং বার্তা লিখুন।",
      sentToast: "ধন্যবাদ! আপনার বার্তাটি পাওয়া গেছে।",
      successTitle: "বার্তা পাঠানো হয়েছে",
      successText: "যোগাযোগ করার জন্য ধন্যবাদ। খুব শীঘ্রই উত্তর দেব।",
      successReset: "আরেকটি বার্তা পাঠান",
    },
    footer: {
      backToTopLabel: "উপরে যান",
      links: [
        { label: "হোম", href: "#home" },
        { label: "প্রজেক্ট", href: "#projects" },
        { label: "যোগাযোগ", href: "#contact" },
      ],
      rights: "অভিজিৎ হালদার। সর্বস্বত্ব সংরক্ষিত।",
    },
  },
};
