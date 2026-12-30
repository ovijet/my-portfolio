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
    name: "Ovijit Halder",
    initials: "OH",
    role: "Web / Frontend Developer",
    taglineSuffix:
      "React • Next.js • TypeScript • JavaScript • Tailwind CSS • REST APIs • UI/UX Engineering | High-Performance Web Apps",
    description:
      "I craft fast, production-ready websites and modern web applications — combining thoughtful UI/UX design with clean Next.js, React, and TypeScript architecture to deliver smooth, accessible user experiences.",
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
    name: "অভিজিৎ হালদার",
    initials: "OH",
    role: "ওয়েব / ফ্রন্টএন্ড ডেভেলপার",
    taglineSuffix:
      "React • Next.js • TypeScript • JavaScript • Tailwind CSS • REST APIs • UI/UX | হাই-পারফরম্যান্স ওয়েব অ্যাপস",
    description:
      "আমি দ্রুত, প্রোডাকশন-রেডি ওয়েবসাইট এবং আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরি করি — নান্দনিক UI/UX ডিজাইনের সাথে পরিচ্ছন্ন Next.js, React ও TypeScript কোডের সমন্বয়ে।",
    ctaHeader: "যোগাযোগ করুন",
    ctaCv: "সিভি দেখুন",
    ctaProjects: "প্রজেক্ট দেখুন",
    hireChip: "নতুন সুযোগের জন্য উন্মুক্ত",
    holidayGreeting: "শুভ ছুটির দিন",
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
  { id: "email", label: "Email", href: "mailto:hello@ovijithalder.dev" },
];
