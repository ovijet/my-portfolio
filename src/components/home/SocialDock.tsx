import { SOCIAL_LINKS } from "@/config/site";
import { SocialIcon } from "@/components/icons/Icons";

export function SocialDock() {
  return (
    <div className="flex justify-center mt-3">
      <ul
        aria-label="Social links"
        className="relative flex items-center gap-1.5 max-[360px]:gap-1 p-2 rounded-full border list-none m-0 bg-white border-slate-900/10 shadow-[0_12px_30px_-14px_rgba(15,23,42,0.14)] dark:bg-[#131c2e] dark:border-slate-200/10 dark:shadow-[0_12px_30px_-16px_rgba(2,6,23,0.8)]"
      >
        {/* Subtle winter snow-cap resting along the top edge of the dock */}
        <li
          aria-hidden="true"
          className="pointer-events-none absolute left-6 right-6 -top-[5px] h-[9px] z-[2] opacity-75 dark:opacity-100 bg-no-repeat bg-[length:100%_100%]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 260 12' preserveAspectRatio='none'%3E%3Cpath d='M4 9 C18 3,36 7,54 4 C72 1,90 6,112 3 C134 1,152 6,174 3 C196 1,214 6,232 4 C244 3,252 6,256 9 C240 10,222 8,200 10 C176 11,154 9,130 10 C106 11,82 9,58 10 C36 11,18 9,4 9 Z' fill='%2399f6e4' fill-opacity='0.65'/%3E%3Cpath d='M6 8 C20 2,38 6,56 3 C74 0.5,92 5,114 2.5 C136 0.5,154 5,176 2.5 C198 0.5,216 5,234 3 C244 2,251 5,254 8 C238 8.5,220 7,198 8.5 C174 9,152 7.5,128 8.5 C104 9,80 7.5,56 8.5 C34 9,18 7.5,6 8 Z' fill='%23ecfeff' fill-opacity='0.94'/%3E%3C/svg%3E")`,
          }}
        />

        {SOCIAL_LINKS.map((item) => {
          const isExternal = !item.href.startsWith("mailto:");
          return (
            <li key={item.id}>
              <a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="group relative flex items-center justify-center w-11 h-11 max-[360px]:w-10 max-[360px]:h-10 rounded-full border border-transparent text-slate-600 hover:text-teal-700 hover:border-teal-600/35 hover:bg-teal-600/10 hover:-translate-y-0.5 dark:text-slate-300/75 dark:hover:text-[#5eead4] dark:hover:border-teal-400/35 dark:hover:bg-[#2dd4bf]/10 active:scale-90 transition-all duration-200 no-underline"
              >
                <SocialIcon id={item.id} />
                <span className="sr-only">{item.label}</span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-[calc(100%+10px)] -translate-x-1/2 -translate-y-1 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 z-[60] px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap bg-slate-900 text-slate-50 border border-slate-200/15 dark:bg-[#1b263d] dark:text-slate-100 dark:border-teal-400/35 shadow-lg"
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
