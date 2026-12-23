import { Activity, ArrowRight, ArrowUpRight, CalendarDays, Notebook, Pencil } from "lucide-react";
import { journals } from "@/data/content";
import { BLOG } from "@/data/site";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const icons: Record<string, React.ElementType> = {
  pencil: Pencil,
  activity: Activity,
  calendar: CalendarDays,
  notebook: Notebook,
};

export default function Blog() {
  return (
    <Section id="blog" title="Blog and journals" subtitle="Where I write things down and build small tools for myself.">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1fr_1.35fr]">
        <Reveal>
          <a
            href={`${BLOG}linux/kernel/dma/`}
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover flex h-full flex-col rounded-2xl border border-primary/40 bg-linear-to-br from-primary/15 to-secondary/20 p-6 transition-all sm:p-8"
          >
            <span className="text-sm font-medium text-primary">Explore with AK, Linux kernel</span>
            <strong className="mt-3 text-2xl leading-tight font-bold sm:text-3xl">
              Direct Memory Access, explained
            </strong>
            <span className="mt-3 mb-6 leading-relaxed text-muted">
              What a DMA controller is made of, how a transfer works step by step, and where it gets
              difficult.
            </span>
            <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
              Read the article <ArrowRight size={18} />
            </span>
          </a>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {journals.map((j, i) => {
            const Icon = icons[j.icon];
            return (
              <Reveal key={j.title}>
                <a
                  href={j.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover block h-full p-5 sm:p-6"
                >
                  <span className="mb-3 flex items-center justify-between">
                    <Icon size={22} className="text-primary" />
                    <ArrowUpRight size={18} className="text-muted" />
                  </span>
                  <strong className="font-semibold">{j.title}</strong>
                  <span className="mt-1 block text-[15px] leading-relaxed text-muted">{j.text}</span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
