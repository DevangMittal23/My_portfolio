import { navLinks, site } from "@/data/site";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { Avatar } from "@/components/ui/Avatar";

export function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden border-t border-[var(--color-border)] py-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)]/50 to-transparent" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/10 blur-[100px]" />

      <div className="container-page relative">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <a href="#top" className="group inline-flex items-center gap-2 font-semibold">
              <Avatar className="h-9 w-9 rounded-lg ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6" />
              <span className="transition-colors duration-300 group-hover:text-[var(--color-accent-bright)]">{site.name}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-fg-muted)]">
              {site.tagline}
            </p>
            <SocialIcons className="mt-6" />
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-3">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group inline-flex items-center gap-1.5 text-sm text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
              >
                <span className="h-px w-0 bg-[var(--color-accent)] transition-all duration-300 group-hover:w-3" />
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] pt-6 text-xs text-[var(--color-fg-subtle)] sm:flex-row">
          <p>
            © {year} {site.name}. Built with Next.js, Three.js & Framer Motion.
          </p>
          <p>Designed & engineered end to end.</p>
        </div>
      </div>
    </footer>
  );
}
