import { ArrowUpRight, Award, BookOpen, Shield } from "lucide-react";
import { awards, papers } from "@/data/content";
import { LINKS } from "@/data/site";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const ME = "Akshaykumar Gunari";

export default function Publications() {
  return (
    <Section id="publications" title="Research and awards" subtitle="Four papers, one patent filing and some recognition along the way.">
      <Reveal className="mb-4 sm:mb-5">
        <div className="relative overflow-hidden rounded-2xl border border-warning/40 bg-linear-to-br from-warning/12 to-secondary/12 p-6 sm:p-8">
          <Shield aria-hidden="true" className="absolute max-sm:hidden -right-6 -bottom-8 size-44 text-warning/10" />
          <p className="flex items-center gap-2 font-semibold text-warning">
            <Shield size={18} /> Patent filed, 2022
          </p>
          <h3 className="mt-3 max-w-3xl text-xl font-bold sm:text-2xl">
            System for Attention-Based Decomposition of 3D Point Clouds
          </h3>
          <p className="mt-2 text-[15px] text-muted">
            Siddharth Katageri, <strong className="text-foreground">{ME}</strong>, Shashidhar V. Kudari and
            others
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
        {papers.map((p, i) => (
          <Reveal key={p.doi}>
            <article className="card card-hover flex h-full flex-col p-5 sm:p-6">
              <p className="flex items-center gap-2 text-sm font-medium text-secondary">
                <BookOpen size={16} className="shrink-0" /> {p.venue}
              </p>
              <h3 className="mt-3 text-lg leading-snug font-semibold">{p.title}</h3>
              <p className="mt-2 mb-3 text-[15px] leading-relaxed text-muted">
                {p.authors.map((a, n) => (
                  <span key={a}>
                    {n > 0 && ", "}
                    {a === ME ? <strong className="text-foreground">{a}</strong> : a}
                  </span>
                ))}
              </p>
              <p className="mt-auto -mb-2 flex flex-wrap gap-x-5">
                {[{ label: "Publisher", href: `https://doi.org/${p.doi}` }, ...(p.extra ? [p.extra] : [])].map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary hover:underline"
                  >
                    {l.label} <ArrowUpRight size={17} />
                  </a>
                ))}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <a href={LINKS.scholar} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-5 max-sm:w-full">
        All papers on Google Scholar <ArrowUpRight size={18} />
      </a>

      <h3 className="mt-12 mb-5 text-2xl font-bold">Awards</h3>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-3">
        {awards.map((a, i) => (
          <Reveal key={a.date}>
            <div className="card card-hover h-full p-5 sm:p-6">
              <Award size={24} className="text-warning" />
              <h4 className="mt-3 font-semibold">{a.title}</h4>
              <p className="text-sm text-warning">{a.date}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
