import { useEffect, useState } from "react";
import { personal } from "../../constants/data";
import { useLocalTime } from "../../hooks/useLocalTime";
import { Icons } from "../icons";
import { StatusDot } from "../ui";
import Reveal from "./Reveal";

const SOCIALS = [
  { label: "GitHub", href: personal.github, icon: Icons.github },
  { label: "LinkedIn", href: personal.linkedin, icon: Icons.linkedin },
  { label: "X", href: personal.twitter, icon: Icons.x },
  { label: "Résumé", href: personal.resume, icon: Icons.document },
];

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm text-neutral-300 transition-colors hover:border-white/30 hover:text-white"
    >
      {copied ? Icons.check : Icons.copy}
      <span aria-live="polite">{copied ? "Copied!" : "Copy email"}</span>
    </button>
  );
};

const Contact = () => {
  const time = useLocalTime(personal.timeZone);

  return (
    <section id="contact" data-stage="3" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-6 pb-24 pt-8 sm:pb-32">
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-neutral-500">
          <span className="text-emerald-400">06</span>
          <span className="h-px w-8 bg-neutral-700" aria-hidden="true" />
          Contact
        </p>
        <h2 className="mt-8 text-[clamp(3rem,9.5vw,8.5rem)] font-semibold leading-[0.88] tracking-[-0.055em] text-white">
          Let&apos;s build
          <br />
          something{" "}
          <span className="font-serif font-normal italic tracking-[-0.03em] text-emerald-300">that ships.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-14 grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div>
          <p className="max-w-md text-lg leading-relaxed text-neutral-400">
            Have a product to build, a system to scale or a role to fill? I usually reply within a day.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="group mt-6 inline-flex max-w-full items-center gap-3 break-all text-[clamp(1.25rem,3.4vw,2.25rem)] font-medium tracking-tight text-white"
          >
            <span className="bg-gradient-to-r from-emerald-300 to-emerald-300 bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {personal.email}
            </span>
            <span className="shrink-0 text-emerald-300 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
              {Icons.arrowUpRight}
            </span>
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-200"
            >
              {Icons.mail} Send an email
            </a>
            <CopyEmail />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3 text-sm text-neutral-400">
            <StatusDot />
            Available · India, {time || "--:--"} IST
          </div>
          <ul className="flex flex-wrap gap-2">
            {SOCIALS.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 text-sm text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
                >
                  {social.icon}
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
};

export default Contact;
