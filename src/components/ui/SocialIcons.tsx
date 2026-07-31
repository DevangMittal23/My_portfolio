import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

const iconMap = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  mail: Mail,
};

export function SocialIcons({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {socials.map((s) => {
        const Icon = iconMap[s.icon];
        return (
          <a
            key={s.label}
            href={s.href}
            target={s.icon === "mail" ? undefined : "_blank"}
            rel="noopener noreferrer"
            aria-label={s.label}
            data-cursor="hover"
            className="glass shine group flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-fg-muted)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-fg)] hover:shadow-[0_10px_24px_-12px_rgba(59,130,246,0.5)]"
          >
            <Icon className="h-4 w-4 transition-transform duration-500 group-hover:scale-110" />
          </a>
        );
      })}
    </div>
  );
}
