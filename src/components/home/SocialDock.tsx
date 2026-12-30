import { SOCIAL_LINKS } from "@/config/site";
import { SocialIcon } from "@/components/icons/Icons";

export function SocialDock() {
  return (
    <div className="hero-social">
      <ul className="social-row" aria-label="Social links">
        {SOCIAL_LINKS.map((item) => {
          const isExternal = !item.href.startsWith("mailto:");
          return (
            <li key={item.id}>
              <a
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                data-tip={item.label}
              >
                <SocialIcon id={item.id} />
                <span className="sr-only">{item.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

