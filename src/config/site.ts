export type Locale = "en" | "bn";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "x" | "instagram" | "facebook" | "email";
  label: string;
  href: string;
}

export interface SiteContent {
  name: string;
  initials: string;
  role: string;
  taglineSuffix: string;
  description: string;
  ctaHeader: string;
  ctaCv: string;
  ctaProjects: string;
  hireChip: string;
  holidayGreeting: string;
  searchLabel: string;
  searchPlaceholder: string;
  emptySearch: string;
  nav: NavItem[];
}

export const SITE_CONTENT: Record<Locale, SiteContent> = {
  en: {
    name: "Alex Rivera",
    initials: "AR",
    role: "Web / Frontend Developer",
    taglineSuffix:
      "React • Next.js • TypeScript • JavaScript • Tailwind CSS • REST APIs • CI/CD | High-Performance Web Apps | Clean Architecture",
    description:
      "I build fast, production-ready websites and interactive web platforms — from sleek developer portfolios and SaaS interfaces to full-stack Next.js & TypeScript apps — always shipping clean, accessible, well-crafted code.",
    ctaHeader: "Get in touch",
    ctaCv: "View CV",
    ctaProjects: "View projects",
    hireChip: "Open to new roles",
    holidayGreeting: "Happy Holidays",
    searchLabel: "Search site commands",
    searchPlaceholder: "Search sections, actions, or links...",
    emptySearch: "No matching commands found.",
    nav: [
      { id: "home", label: "Home", href: "#home" },
      { id: "about", label: "About", href: "#about" },
      { id: "experience", label: "Experience", href: "#experience" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "projects", label: "Projects", href: "#projects" },
      { id: "blog", label: "Blog", href: "#blog" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],
  },
  bn: {
    name: "Alex Rivera",
    initials: "AR",
    role: "ওয়েব / ফ্রন্টএন্ড ডেভেলপার",
    taglineSuffix:
      "React • Next.js • TypeScript • JavaScript • Tailwind CSS • REST APIs • CI/CD | হাই-পারফরম্যান্স ওয়েব অ্যাপস",
    description:
      "আমি দ্রুত, প্রোডাকশন-রেডি ওয়েবসাইট এবং ইন্টারঅ্যাক্টিভ ওয়েব প্ল্যাটফর্ম তৈরি করি — আধুনিক পোর্টফোলিও থেকে শুরু করে ফুল-স্ট্যাক Next.js ও TypeScript অ্যাপ্লিকেশন পর্যন্ত, পরিচ্ছন্ন এবং মানসম্মত কোডের সাথে।",
    ctaHeader: "যোগাযোগ করুন",
    ctaCv: "সিভি দেখুন",
    ctaProjects: "প্রজেক্ট দেখুন",
    hireChip: "নতুন সুযোগের জন্য উন্মুক্ত",
    holidayGreeting: "Happy Holidays",
    searchLabel: "সাইট কমান্ড খুঁজুন",
    searchPlaceholder: "সেকশন, অ্যাকশন বা লিংক খুঁজুন...",
    emptySearch: "কোনো কমান্ড পাওয়া যায়নি।",
    nav: [
      { id: "home", label: "হোম", href: "#home" },
      { id: "about", label: "আমার সম্পর্কে", href: "#about" },
      { id: "experience", label: "অভিজ্ঞতা", href: "#experience" },
      { id: "skills", label: "দক্ষতা", href: "#skills" },
      { id: "projects", label: "প্রজেক্ট", href: "#projects" },
      { id: "blog", label: "ব্লগ", href: "#blog" },
      { id: "contact", label: "যোগাযোগ", href: "#contact" },
    ],
  },
};

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com" },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  { id: "x", label: "X", href: "https://x.com" },
  { id: "instagram", label: "Instagram", href: "https://instagram.com" },
  { id: "facebook", label: "Facebook", href: "https://facebook.com" },
  { id: "email", label: "Email", href: "mailto:hello@example.com" },
];

