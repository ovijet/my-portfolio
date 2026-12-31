export type Locale = "en" | "bn";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "whatsapp" | "facebook" | "email";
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
    role: "Full Stack & MERN Stack Developer",
    taglineSuffix:
      "MongoDB • Express.js • React • Node.js • Next.js • TypeScript • REST APIs • JWT Auth | Scalable End-to-End Web Apps",
    description:
      "I build scalable, production-ready full-stack web applications using the MERN stack and Next.js — crafting responsive React frontends, secure Node.js & Express REST APIs, and clean MongoDB / PostgreSQL database architectures.",
    ctaHeader: "Get in touch",
    ctaCv: "View CV",
    ctaProjects: "View projects",
    hireChip: "Open to Full-Stack roles",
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
    role: "ফুল স্ট্যাক ও MERN স্ট্যাক ডেভেলপার",
    taglineSuffix:
      "MongoDB • Express.js • React • Node.js • Next.js • TypeScript • REST APIs • JWT Auth | স্কেলেবল ওয়েব অ্যাপস",
    description:
      "আমি MERN স্ট্যাক এবং Next.js দিয়ে স্কেলেবল, প্রোডাকশন-রেডি ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন তৈরি করি — আধুনিক React ফ্রন্টএন্ড, নিরাপদ Node.js ও Express REST API এবং সুগঠিত MongoDB / PostgreSQL ডাটাবেস আর্কিটেকচারের সমন্বয়ে।",
    ctaHeader: "যোগাযোগ করুন",
    ctaCv: "সিভি দেখুন",
    ctaProjects: "প্রজেক্ট দেখুন",
    hireChip: "ফুল-স্ট্যাক রোলের জন্য উন্মুক্ত",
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

export const CV_URL =
  "https://drive.google.com/file/d/18cUbZ2ZdCqxKy6cQ5pyAjkw-ZMnmiwWc/view?usp=sharing";

export const SOCIAL_LINKS: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/ovijet" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ovijit-halder-1b26a9252/",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/8801857979055",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/ovijit143",
  },
  { id: "email", label: "Email", href: "mailto:ovijethalder143@gmail.com" },
];
