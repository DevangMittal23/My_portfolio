"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, MapPin, Send } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { site } from "@/data/site";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const update =
    (field: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "someone"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ""}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputCls =
    "peer w-full rounded-xl border border-[var(--color-border)] bg-white/[0.02] px-4 py-3 text-sm text-[var(--color-fg)] outline-none transition-all duration-300 placeholder:text-[var(--color-fg-subtle)] focus:-translate-y-[1px] focus:border-[var(--color-accent)]/70 focus:bg-white/[0.04] focus:shadow-[0_0_0_4px_rgba(59,130,246,0.08)]";

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={<span className="text-gradient-animated">Let&apos;s build something.</span>}
      description="Open to AI / software engineering internships, collaborations, and interesting problems."
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <a href={`mailto:${site.email}`} className="group block">
                <p className="text-xs uppercase tracking-wider text-[var(--color-fg-subtle)]">
                  Email
                </p>
                <p className="mt-1 break-all text-lg font-medium text-[var(--color-fg)] transition-all duration-300 group-hover:text-[var(--color-accent-bright)] group-hover:translate-x-0.5">
                  {site.email}
                </p>
              </a>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-[var(--color-fg-subtle)]">
                  Location
                </p>
                <p className="mt-1 flex items-center gap-2 text-[var(--color-fg)]">
                  <MapPin className="h-4 w-4 text-[var(--color-accent-bright)]" />
                  {site.location}
                </p>
              </div>

              <div className="mt-6">
                <p className="text-xs uppercase tracking-wider text-[var(--color-fg-subtle)]">
                  Status
                </p>
                <p className="mt-1 flex items-center gap-2 text-[var(--color-fg)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  {site.availability}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <p className="mb-3 text-xs uppercase tracking-wider text-[var(--color-fg-subtle)]">
                Find me online
              </p>
              <SocialIcons />
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal direction="left">
          <SpotlightCard className="p-6 sm:p-8">
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm text-[var(--color-fg-muted)]">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm text-[var(--color-fg-muted)]">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@example.com"
                    className={inputCls}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="mb-1.5 block text-sm text-[var(--color-fg-muted)]">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell me about the role, project, or idea…"
                  className={`${inputCls} resize-none`}
                />
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.98 }}
                whileHover={{ y: -2 }}
                data-cursor="hover"
                className="shine mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-accent-bright)] glow-accent sm:w-auto"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" /> Opening your mail app…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /> Send Message
                  </>
                )}
              </motion.button>
              <p className="mt-3 text-xs text-[var(--color-fg-subtle)]">
                This opens your email client. Prefer direct?{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="text-[var(--color-accent-bright)] underline-offset-2 hover:underline"
                >
                  Email me
                </a>
                .
              </p>
            </form>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}
