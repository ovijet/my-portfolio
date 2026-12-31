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

export type ProjectCategory = "all" | "apps" | "ui" | "opensource";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  title: string;
  urlLabel: string;
  href?: string;
  description: string;
  tags: string[];
  previewVariant: "analytics" | "commerce" | "palette" | "design-system" | "realtime" | "cli";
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
        "I'm Ovijit Halder, a Web / Frontend Developer & UI/UX-focused engineer passionate about crafting fast, memorable digital products that feel effortless on every screen.",
        "I specialize in React, Next.js, TypeScript, and modern CSS architecture — turning complex product ideas and design systems into pixel-accurate, accessible web applications with crisp motion and clean component structure.",
        "Beyond client and team work, I enjoy experimenting with zero-dependency micro-interactions, performance profiling, and open-source UI utilities. Currently open to remote, hybrid, and full-time engineering roles.",
      ],
      stats: [
        { value: "ZSI.AI", label: "Paid Frontend Intern" },
        { value: "99+", label: "Lighthouse scores" },
        { value: "26+", label: "Modern tech & tools" },
      ],
    },
    experience: {
      label: "Career Journey",
      headingPrefix: "Work",
      headingHighlight: "Experience",
      subtitle: "Turning knowledge into real-world digital solutions.",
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
          "Developed responsive and user-friendly web applications.",
          "Built modern frontend interfaces using React.js and Next.js.",
          "Managed application state efficiently using Redux & TypeScript.",
          "Collaborated with designers and backend developers at ZSI.AI.",
          "Improved website usability, accessibility, and frontend performance.",
        ],
        technologiesHeading: "Technologies Used",
        technologies: [
          { id: "react", name: "React.js" },
          { id: "nextjs", name: "Next.js" },
          { id: "typescript", name: "TypeScript" },
          { id: "redux", name: "Redux" },
          { id: "javascript", name: "JavaScript" },
          { id: "tailwind", name: "Tailwind CSS" },
          { id: "html5", name: "HTML5" },
          { id: "css3", name: "CSS3" },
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
          start: "2021",
          end: "2025",
          title: "B.Sc. in Computer Science & Engineering",
          org: "University of Engineering & Technology",
          summary:
            "Focused on software engineering, web systems, human-computer interaction, and data structures — alongside building real-world full-stack web projects.",
          courses: [
            "Web Engineering",
            "Human-Computer Interaction",
            "Software Architecture",
            "Database Systems",
            "Algorithms & Data Structures",
            "Computer Networks",
          ],
          highlightTitle: "Capstone Project",
          highlightBody:
            "Built a real-time collaborative workspace and design-token documentation platform using Next.js, TypeScript, PostgreSQL, and WebSockets.",
        },
        {
          id: "edu-2",
          start: "2019",
          end: "2021",
          title: "Higher Secondary Certificate (Science)",
          org: "Dhaka, Bangladesh",
          plain: true,
        },
      ],
    },
    skills: {
      label: "Skills",
      heading: "Technologies I work with",
      subtitle:
        "Technologies and tools I use to build modern, scalable, and meaningful web applications.",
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
      heading: "Selected work",
      intro:
        "A curated collection of production web applications, design systems, and open-source frontend utilities built with focus on speed, visual craft, and maintainability.",
      filters: [
        { id: "all", label: "All" },
        { id: "apps", label: "Web Apps" },
        { id: "ui", label: "UI & Systems" },
        { id: "opensource", label: "Open Source" },
      ],
      ofLabel: "of",
      moreLinkLabel: "Read technical case studies below",
      items: [
        {
          id: "proj-pulseboard",
          category: "apps",
          title: "PulseBoard — Real-Time SaaS Analytics Suite",
          urlLabel: "pulseboard.ovijit.dev",
          href: "#blog",
          description:
            "Multi-tenant analytics workspace with streaming KPI cards, filterable cohorts, keyboard shortcuts, and responsive dark-first data visualizations.",
          tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
          previewVariant: "analytics",
          metricBadge: "99 Performance",
        },
        {
          id: "proj-auraui",
          category: "ui",
          title: "AuraUI — Accessible Token Design System",
          urlLabel: "auraui.ovijit.dev",
          href: "#blog",
          description:
            "Modular React component library with semantic color tokens, spring physics transitions, focus-trap dialogs, and automated contrast verification.",
          tags: ["React", "TypeScript", "Design Tokens", "WCAG AA", "Storybook"],
          previewVariant: "design-system",
          metricBadge: "42 Components",
        },
        {
          id: "proj-cmdk",
          category: "opensource",
          title: "QuickPalette — Zero-Dep Ctrl+K Command Menu",
          urlLabel: "github.com/ovijit/quick-palette",
          href: "#blog",
          description:
            "Lightweight keyboard-first command palette with subsequence fuzzy search, grouped commands, ARIA roles, and customizable CSS variables.",
          tags: ["TypeScript", "Accessibility", "Zero Dependencies", "CSS Vars"],
          previewVariant: "palette",
          metricBadge: "2.4 KB gzip",
        },
        {
          id: "proj-novacart",
          category: "apps",
          title: "NovaCart — Headless Storefront Experience",
          urlLabel: "novacart.ovijit.dev",
          href: "#blog",
          description:
            "High-conversion headless storefront featuring instant faceted filtering, optimistic cart drawer, localized currency formatting, and edge caching.",
          tags: ["Next.js", "React 19", "REST API", "Edge Cache", "SEO"],
          previewVariant: "commerce",
          metricBadge: "0.8s LCP",
        },
        {
          id: "proj-syncflow",
          category: "apps",
          title: "SyncFlow — Collaborative Sprint & Task Board",
          urlLabel: "syncflow.ovijit.dev",
          href: "#blog",
          description:
            "Kanban and timeline planner with live presence cursors, instant drag-and-drop reordering, offline queue resilience, and markdown notes.",
          tags: ["Next.js", "Supabase", "TypeScript", "Realtime", "PWA"],
          previewVariant: "realtime",
          metricBadge: "Live Sync",
        },
        {
          id: "proj-motionkit",
          category: "opensource",
          title: "CanvasFX — Performant Ambient Canvas Presets",
          urlLabel: "github.com/ovijit/canvas-fx",
          href: "#blog",
          description:
            "Offscreen-sprite 2D canvas effects including snowfall, aurora particles, and interactive starfields with automatic DPR scaling and tab-pause hooks.",
          tags: ["Canvas API", "TypeScript", "60 FPS", "Reduced Motion"],
          previewVariant: "cli",
          metricBadge: "60 FPS Locked",
        },
      ],
    },
    blog: {
      label: "Blog & Case Studies",
      heading: "Notes on craft & engineering",
      intro:
        "Deep dives into frontend architecture, UI/UX color systems, performance tuning, and building smooth animations without heavy dependencies.",
      readMore: "Read case study",
      closeLabel: "Close article",
      posts: [
        {
          id: "post-color-system",
          category: "UI / UX Design",
          date: "Dec 2026",
          readTime: "4 min read",
          metric: "9.4 : 1",
          metricLabel: "Primary CTA contrast ratio across dark surfaces",
          title: "Designing an Original Dark-First Color System Without Generic Clones",
          excerpt:
            "How stepping away from flat grey backgrounds into layered midnight-obsidian surfaces with electric teal accents elevates depth and readability.",
          layout: "big",
          tags: ["UI/UX", "Color Systems", "Accessibility"],
          body: [
            "Great dark themes rarely use pure black or flat neutral grey. By anchoring the base surface in deep midnight obsidian (#0b111e) and stepping elevated cards cleanly to #131c2e and #1b263d, hierarchy becomes legible without heavy borders.",
            "Pairing cool slate typography (#f1f5f9) with a high-luminance electric teal primary accent (#2dd4bf) and deep teal ink (#042f2e) keeps interactive elements unmistakable while maintaining WCAG AAA contrast.",
            "Finally, subtle atmospheric radial gradients behind the header and hero focal point bind ambient canvas animations seamlessly into the UI without competing with foreground copy.",
          ],
        },
        {
          id: "post-canvas-snow",
          category: "Animation",
          date: "Dec 2026",
          readTime: "3 min read",
          metric: "60 FPS",
          metricLabel: "Zero layout thrash using offscreen sprite caching",
          title: "60 FPS Ambient Canvas Animations in React & Next.js",
          excerpt:
            "Pre-rendering geometric crystal sprites to offscreen canvases, capping devicePixelRatio, and pausing requestAnimationFrame when tabs go idle.",
          layout: "wide",
          tags: ["Canvas 2D", "Performance", "React"],
          body: [
            "Drawing complex vector paths for 100+ animated particles every frame can burn mobile battery fast. Pre-rendering two 28×28 snowflake crystal variants onto offscreen canvases turns every frame into cheap drawImage blits.",
            "Clamping devicePixelRatio to 2, computing frame deltas safely (capped at 50ms), and listening to visibilitychange ensures the animation sleeps immediately when a visitor switches browser tabs.",
            "Always guard ambient motion with prefers-reduced-motion so visitors who prefer calm interfaces receive an instant static experience.",
          ],
        },
        {
          id: "post-scroll-rail",
          category: "Interaction",
          date: "Nov 2026",
          readTime: "3 min read",
          metric: "0 libs",
          metricLabel: "Pure CSS variables + passive scroll listener",
          title: "Building Scroll-Linked Timeline Rails with CSS Custom Properties",
          excerpt:
            "Driving an animated experience timeline progress bar with a single --p CSS variable and spring-eased active dots.",
          layout: "normal",
          tags: ["CSS", "Scroll UX", "TypeScript"],
          body: [
            "Instead of pulling in a heavy scroll-animation runtime, computing a normalized 0..1 progress value inside a single requestAnimationFrame-throttled scroll handler and setting --p on the rail container keeps updates silky smooth.",
            "The ::after pseudo-element simply binds its height to calc((100% - 52px) * var(--p, 0)), letting the browser compositor handle transitions with minimal main-thread work.",
          ],
        },
        {
          id: "post-modular-next",
          category: "Architecture",
          date: "Oct 2026",
          readTime: "4 min read",
          metric: "100%",
          metricLabel: "Type-safe config-driven bilingual architecture",
          title: "Structuring a Modular Next.js Portfolio That Scales Cleanly",
          excerpt:
            "Separating visual sections, interactive shells, and typed content configs so updating copy or adding new pages takes seconds.",
          layout: "normal",
          tags: ["Next.js", "TypeScript", "Architecture"],
          body: [
            "Keeping data in typed configuration modules (src/config/) and splitting every visual feature into focused components prevents bloated page files and makes localization effortless.",
            "Each section owns its layout and interaction logic while sharing consistent CSS tokens and accessible icon primitives.",
          ],
        },
      ],
    },
    contact: {
      heading: "Let's work together",
      intro:
        "Open to frontend roles, UI/UX engineering freelance work, or just a quick hello. Drop a message and I'll get back to you promptly.",
      email: "hello@ovijithalder.dev",
      copyTip: "Copy",
      copiedTip: "Copied",
      copiedToast: "Email address copied to clipboard",
      cityLabel: "Dhaka",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Tell me about your project or role...",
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
        "আমি অভিজিৎ হালদার — একজন ওয়েব / ফ্রন্টএন্ড ডেভেলপার ও UI/UX-কেন্দ্রিক ইঞ্জিনিয়ার, যিনি দ্রুত, পরিচ্ছন্ন এবং আধুনিক ওয়েব অভিজ্ঞতা তৈরি করতে ভালোবাসেন।",
        "আমি React, Next.js, TypeScript এবং আধুনিক CSS আর্কিটেকচার নিয়ে কাজ করি — জটিল আইডিয়া ও ডিজাইন সিস্টেমকে রেসপন্সিভ, অ্যাক্সেসিবল এবং স্মুথ অ্যানিমেশনসমৃদ্ধ প্রোডাকশন অ্যাপে রূপান্তর করি।",
        "ক্লায়েন্ট ও টিম প্রজেক্টের পাশাপাশি আমি লাইটওয়েট মাইক্রো-ইন্টারঅ্যাকশন, পারফরম্যান্স অপটিমাইজেশন এবং ওপেন-সোর্স UI টুল নিয়ে কাজ করি। রিমোট, হাইব্রিড বা ফুল-টাইম রোল-এর জন্য উন্মুক্ত।",
      ],
      stats: [
        { value: "ZSI.AI", label: "পেইড ফ্রন্টএন্ড ইন্টার্ন" },
        { value: "৯৯+", label: "লাইটহাউস স্কোর" },
        { value: "২৬+", label: "আধুনিক প্রযুক্তি ও টুলস" },
      ],
    },
    experience: {
      label: "ক্যারিয়ার জার্নি",
      headingPrefix: "কাজের",
      headingHighlight: "অভিজ্ঞতা",
      subtitle: "জ্ঞানকে বাস্তব ডিজিটাল সলিউশনে রূপান্তর করছি।",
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
          "রেসপন্সিভ এবং ইউজার-ফ্রেন্ডলি ওয়েব অ্যাপ্লিকেশন ডেভেলপ করেছি।",
          "React.js ও Next.js ব্যবহার করে আধুনিক ফ্রন্টএন্ড ইন্টারফেস তৈরি করেছি।",
          "Redux এবং TypeScript দিয়ে অ্যাপ্লিকেশন স্টেট দক্ষতার সাথে ম্যানেজ করেছি।",
          "ZSI.AI-এর ডিজাইনার ও ব্যাকএন্ড ডেভেলপারদের সাথে টিমে কাজ করেছি।",
          "ওয়েবসাইটের ইউজ্যাবিলিটি এবং ফ্রন্টএন্ড পারফরম্যান্স উন্নত করেছি।",
        ],
        technologiesHeading: "ব্যবহৃত প্রযুক্তিসমূহ",
        technologies: [
          { id: "react", name: "React.js" },
          { id: "nextjs", name: "Next.js" },
          { id: "typescript", name: "TypeScript" },
          { id: "redux", name: "Redux" },
          { id: "javascript", name: "JavaScript" },
          { id: "tailwind", name: "Tailwind CSS" },
          { id: "html5", name: "HTML5" },
          { id: "css3", name: "CSS3" },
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
          start: "২০২১",
          end: "২০২৫",
          title: "বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং",
          org: "ইঞ্জিনিয়ারিং অ্যান্ড টেকনোলজি বিশ্ববিদ্যালয়",
          summary:
            "সফটওয়্যার ইঞ্জিনিয়ারিং, ওয়েব সিস্টেম, হিউম্যান-কম্পিউটার ইন্টারঅ্যাকশন এবং ডাটা স্ট্রাকচারের উপর বিশেষ ফোকাস।",
          courses: [
            "ওয়েব ইঞ্জিনিয়ারিং",
            "হিউম্যান-কম্পিউটার ইন্টারঅ্যাকশন",
            "সফটওয়্যার আর্কিটেকচার",
            "ডাটাবেস সিস্টেম",
            "অ্যালগরিদম",
          ],
          highlightTitle: "ক্যাপস্টোন প্রজেক্ট",
          highlightBody:
            "Next.js, TypeScript ও PostgreSQL ব্যবহার করে রিয়েল-টাইম কোলাবোরেটিভ ডিজাইন-টোকেন ওয়ার্কস্পেস তৈরি।",
        },
        {
          id: "edu-2",
          start: "২০১৯",
          end: "২০২১",
          title: "উচ্চ মাধ্যমিক সার্টিফিকেট (বিজ্ঞান)",
          org: "ঢাকা, বাংলাদেশ",
          plain: true,
        },
      ],
    },
    skills: {
      label: "দক্ষতা",
      heading: "যে প্রযুক্তিগুলো নিয়ে কাজ করি",
      subtitle:
        "আধুনিক, স্কেলেবল এবং মানসম্মত ওয়েব অ্যাপ্লিকেশন তৈরিতে আমি যে প্রযুক্তি ও টুলস ব্যবহার করি।",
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
      heading: "নির্বাচিত কাজসমূহ",
      intro:
        "দ্রুত পারফরম্যান্স, সুন্দর UI/UX এবং পরিচ্ছন্ন কোড আর্কিটেকচারের সমন্বয়ে তৈরি আমার নির্বাচিত ওয়েব অ্যাপ, ডিজাইন সিস্টেম এবং ওপেন-সোর্স প্রজেক্ট।",
      filters: [
        { id: "all", label: "সবগুলো" },
        { id: "apps", label: "ওয়েব অ্যাপস" },
        { id: "ui", label: "UI ও সিস্টেম" },
        { id: "opensource", label: "ওপেন সোর্স" },
      ],
      ofLabel: "এর মধ্যে",
      moreLinkLabel: "নিচে কেস স্টাডি ও আর্টিকেল পড়ুন",
      items: [
        {
          id: "proj-pulseboard",
          category: "apps",
          title: "PulseBoard — রিয়েল-টাইম SaaS অ্যানালিটিক্স",
          urlLabel: "pulseboard.ovijit.dev",
          href: "#blog",
          description:
            "মাল্টি-টেন্যান্ট অ্যানালিটিক্স ড্যাশবোর্ড — লাইভ KPI কার্ড, কীবোর্ড শর্টকাট এবং ডার্ক-ফার্স্ট রেসপন্সিভ ডাটা ভিজ্যুয়ালাইজেশন।",
          tags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
          previewVariant: "analytics",
          metricBadge: "99 Performance",
        },
        {
          id: "proj-auraui",
          category: "ui",
          title: "AuraUI — অ্যাক্সেসিবল টোকেন ডিজাইন সিস্টেম",
          urlLabel: "auraui.ovijit.dev",
          href: "#blog",
          description:
            "সেমান্টিক কালার টোকেন, স্প্রিং ট্রানজিশন এবং WCAG অ্যাক্সেসিবল কম্পোনেন্টসহ মডুলার React UI লাইব্রেরি।",
          tags: ["React", "TypeScript", "Design Tokens", "WCAG AA", "Storybook"],
          previewVariant: "design-system",
          metricBadge: "42 Components",
        },
        {
          id: "proj-cmdk",
          category: "opensource",
          title: "QuickPalette — জিরো-ডিপেন্ডেন্সি Ctrl+K মেনু",
          urlLabel: "github.com/ovijit/quick-palette",
          href: "#blog",
          description:
            "ফাজি সার্চ, গ্রুপড কমান্ড এবং কাস্টমাইজেবল CSS ভেরিয়েবলসহ হালকা কীবোর্ড-ফার্স্ট কমান্ড প্যালেট।",
          tags: ["TypeScript", "Accessibility", "Zero Dependencies", "CSS Vars"],
          previewVariant: "palette",
          metricBadge: "2.4 KB gzip",
        },
        {
          id: "proj-novacart",
          category: "apps",
          title: "NovaCart — হেডলেস ই-কমার্স স্টোরফ্রন্ট",
          urlLabel: "novacart.ovijit.dev",
          href: "#blog",
          description:
            "তাৎক্ষণিক ফিল্টারিং, স্মুথ কার্ট ড্রয়ার এবং এজ ক্যাশিংসমৃদ্ধ হাই-কনভার্সন স্টোরফ্রন্ট।",
          tags: ["Next.js", "React 19", "REST API", "Edge Cache", "SEO"],
          previewVariant: "commerce",
          metricBadge: "0.8s LCP",
        },
        {
          id: "proj-syncflow",
          category: "apps",
          title: "SyncFlow — কোলাবোরেটিভ টাস্ক বোর্ড",
          urlLabel: "syncflow.ovijit.dev",
          href: "#blog",
          description:
            "ড্র্যাগ-অ্যান্ড-ড্রপ কানবান বোর্ড, লাইভ সিঙ্ক এবং অফলাইন সাপোর্টসহ টিম প্ল্যানিং অ্যাপ।",
          tags: ["Next.js", "Supabase", "TypeScript", "Realtime", "PWA"],
          previewVariant: "realtime",
          metricBadge: "Live Sync",
        },
        {
          id: "proj-motionkit",
          category: "opensource",
          title: "CanvasFX — ৬০ FPS অ্যাম্বিয়েন্ট ক্যানভাস ইফেক্ট",
          urlLabel: "github.com/ovijit/canvas-fx",
          href: "#blog",
          description:
            "অফস্ক্রিন স্প্রাইট ক্যাশিং ও অটো DPR স্কেলিংসহ স্মুথ স্নোফল এবং অরোরা পার্টিকেল ইফেক্টস।",
          tags: ["Canvas API", "TypeScript", "60 FPS", "Reduced Motion"],
          previewVariant: "cli",
          metricBadge: "60 FPS Locked",
        },
      ],
    },
    blog: {
      label: "ব্লগ ও কেস স্টাডি",
      heading: "ডিজাইন ও ইঞ্জিনিয়ারিং নোটস",
      intro:
        "ফ্রন্টএন্ড আর্কিটেকচার, ইউনিক UI/UX কালার সিস্টেম এবং হাই-পারফরম্যান্স অ্যানিমেশন নিয়ে আমার অভিজ্ঞতা।",
      readMore: "বিস্তারিত পড়ুন",
      closeLabel: "বন্ধ করুন",
      posts: [
        {
          id: "post-color-system",
          category: "UI / UX ডিজাইন",
          date: "ডিসে ২০২৬",
          readTime: "৪ মিনিট",
          metric: "9.4 : 1",
          metricLabel: "ডার্ক সারফেসে প্রাইমারি CTA কন্ট্রাস্ট রেশিও",
          title: "ইউনিক ডার্ক-ফার্স্ট কালার সিস্টেম তৈরির কৌশল",
          excerpt:
            "সাধারণ গ্রে ব্যাকগ্রাউন্ডের বদলে Midnight Obsidian ও Electric Teal অ্যাকসেন্ট ব্যবহার করে প্রিমিয়াম ভিজ্যুয়াল ডেপথ তৈরি।",
          layout: "big",
          tags: ["UI/UX", "Color Systems", "Accessibility"],
          body: [
            "ভালো ডার্ক থিমে শুধু পিওর ব্ল্যাক বা ফ্ল্যাট গ্রে ব্যবহার না করে লেয়ার্ড মিডনাইট অবসিডিয়ান (#0b111e) এবং এলিভেটেড সারফেস (#131c2e) ব্যবহার করলে ভিজ্যুয়াল হায়ারার্কি দারুণ স্পষ্ট হয়।",
            "ইলেকট্রিক টিল (#2dd4bf) অ্যাকসেন্ট এবং ডিপ টিল ইঙ্ক (#042f2e) টেক্সট ব্যবহারে প্রতিটি বাটন ও ফোকাস স্টেট চোখে পড়ে এবং WCAG AAA স্ট্যান্ডার্ড পূরণ করে।",
          ],
        },
        {
          id: "post-canvas-snow",
          category: "অ্যানিমেশন",
          date: "ডিসে ২০২৬",
          readTime: "৩ মিনিট",
          metric: "60 FPS",
          metricLabel: "অফস্ক্রিন স্প্রাইট ক্যাশিংয়ে স্মুথ ফ্রেমরেট",
          title: "React ও Next.js-এ ৬০ FPS ক্যানভাস ব্যাকগ্রাউন্ড অ্যানিমেশন",
          excerpt:
            "অফস্ক্রিন ক্যানভাসে স্প্রাইট প্রি-রেন্ডার, DPR লিমিটিং এবং ট্যাব হিডেন হলে অটো পজ করার সঠিক পদ্ধতি।",
          layout: "wide",
          tags: ["Canvas 2D", "Performance", "React"],
          body: [
            "প্রতি ফ্রেমে শত শত জটিল পাথ আঁকার বদলে অফস্ক্রিন ক্যানভাসে স্প্রাইট তৈরি করে drawImage দিয়ে রেন্ডার করলে CPU ও ব্যাটারি দুটোই বাঁচে।",
            "visibilitychange ইভেন্টে অ্যানিমেশন পজ করা এবং prefers-reduced-motion সম্মান করা ভালো ইউজার এক্সপেরিয়েন্সের মূল শর্ত।",
          ],
        },
        {
          id: "post-scroll-rail",
          category: "ইন্টারঅ্যাকশন",
          date: "নভে ২০২৬",
          readTime: "৩ মিনিট",
          metric: "0 libs",
          metricLabel: "শুধু CSS ভেরিয়েবল ও প্যাসিভ স্ক্রল লিসেনার",
          title: "স্ক্রল-লিংকড টাইমলাইন রেইল অ্যানিমেশন",
          excerpt:
            "কোনো ভারী লাইব্রেরি ছাড়াই --p CSS ভেরিয়েবল দিয়ে স্মুথ এক্সপেরিয়েন্স টাইমলাইন প্রগ্রেস।",
          layout: "normal",
          tags: ["CSS", "Scroll UX", "TypeScript"],
          body: [
            "requestAnimationFrame দিয়ে স্ক্রল পজিশনকে ০ থেকে ১ স্কেলে কনভার্ট করে CSS ভেরিয়েবলে সেট করলে রেইল অ্যানিমেশন একদম মাখনের মতো স্মুথ হয়।",
          ],
        },
        {
          id: "post-modular-next",
          category: "আর্কিটেকচার",
          date: "অক্টো ২০২৬",
          readTime: "৪ মিনিট",
          metric: "100%",
          metricLabel: "টাইপ-সেফ মডুলার কম্পোনেন্ট স্ট্রাকচার",
          title: "স্কেলেবল ও মডুলার Next.js পোর্টফোলিও আর্কিটেকচার",
          excerpt:
            "প্রতিটি সেকশন আলাদা কম্পোনেন্ট ও কনফিগ ফাইলে সাজালে কোড মেইনটেইন করা অনেক সহজ হয়।",
          layout: "normal",
          tags: ["Next.js", "TypeScript", "Architecture"],
          body: [
            "ডেটা কনফিগ ফাইল এবং UI কম্পোনেন্ট আলাদা রাখলে নতুন প্রজেক্ট, অভিজ্ঞতা বা ভাষা যোগ করতে মাত্র কয়েক সেকেন্ড লাগে।",
          ],
        },
      ],
    },
    contact: {
      heading: "একসাথে কাজ করি",
      intro:
        "নতুন জব রোল, ফ্রিল্যান্স প্রজেক্ট বা যেকোনো আলোচনার জন্য মেসেজ পাঠান — যত দ্রুত সম্ভব উত্তর দেব।",
      email: "hello@ovijithalder.dev",
      copyTip: "কপি",
      copiedTip: "কপি হয়েছে",
      copiedToast: "ইমেইল অ্যাড্রেস কপি হয়েছে",
      cityLabel: "ঢাকা",
      nameLabel: "নাম",
      namePlaceholder: "আপনার নাম",
      emailLabel: "ইমেইল",
      emailPlaceholder: "you@example.com",
      messageLabel: "বার্তা",
      messagePlaceholder: "আপনার প্রজেক্ট বা আইডিয়া সম্পর্কে লিখুন...",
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

