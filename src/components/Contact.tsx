"use client";

import { useState } from "react";
import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { EMAIL, PHONE } from "@/data/site";
import Reveal from "./ui/Reveal";
import SocialLinks from "./ui/SocialLinks";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  return (
    <section id="contact" className="pt-6 pb-8">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-[radial-gradient(ellipse_at_10%_0%,rgb(6_182_212/0.25),transparent_55%),radial-gradient(ellipse_at_90%_100%,rgb(139_92_246/0.3),transparent_55%)] px-5 py-12 text-center sm:px-10 sm:py-20">
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              <span className="text-gradient">Get in touch</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted">
              Kernel work, networking, research, or just to say hi. Email is the quickest way to reach me.
            </p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
              <a href={`mailto:${EMAIL}`} className="btn-primary">
                <Mail size={18} /> {EMAIL}
              </a>
              <button type="button" onClick={copy} className="btn-ghost" aria-live="polite">
                {copied ? <Check size={18} className="text-success" /> : <Copy size={18} />}
                {copied ? "Copied" : "Copy email"}
              </button>
            </div>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-x-8 text-muted">
              <a href={PHONE.href} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
                <Phone size={17} /> {PHONE.label}
              </a>
              <span className="inline-flex min-h-11 items-center gap-2">
                <MapPin size={17} /> Bangalore, India
              </span>
            </p>
            <SocialLinks className="mt-4 justify-center" />
          </div>
        </Reveal>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
          <p>© {new Date().getFullYear()} Akshaykumar Gunari</p>
          <a href="#top" className="inline-flex min-h-11 items-center hover:text-primary">Back to top</a>
        </footer>
      </div>
    </section>
  );
}
