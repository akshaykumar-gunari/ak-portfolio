"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/content";
import type { Field } from "@/data/site";
import Diagram from "./Diagrams";
import Section from "./ui/Section";

const filters: [Field | "all", string][] = [
  ["all", "All"],
  ["kernel", "Linux kernel"],
  ["firmware", "Firmware"],
  ["vision", "AI and vision"],
];

export default function Projects() {
  const [filter, setFilter] = useState<Field | "all">("all");
  const shown = projects.filter((p) => filter === "all" || p.field === filter);

  return (
    <Section id="projects" title="Projects" subtitle="Drivers, firmware and research, each with a picture of how it works.">
      <div role="group" aria-label="Filter projects" className="mb-6 flex flex-wrap gap-2 sm:mb-8">
        {filters.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={`min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors ${
              filter === id
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border text-muted hover:border-primary/60 hover:text-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => {
            const lead = filter === "all" && i === 0;
            const span =
              filter !== "all" ? "lg:col-span-3" : i < 2 ? "lg:col-span-3" : "lg:col-span-2";
            return (
              <motion.article
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={`card card-hover flex flex-col overflow-hidden ${span} ${lead ? "md:col-span-2" : ""}`}
              >
                <div className="aspect-[480/210] border-b border-border bg-raised/60 md:max-lg:max-h-72 md:max-lg:w-full">
                  <Diagram name={p.visual} />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="mt-1 text-sm text-secondary">{p.meta}</p>
                  <p className="mt-3 mb-5 text-[15px] leading-relaxed text-muted">{p.text}</p>
                  <ul className="mt-auto flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <li key={t} className="chip">{t}</li>
                    ))}
                  </ul>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 -mb-2 inline-flex min-h-11 items-center gap-1 self-start font-semibold text-primary hover:underline"
                    >
                      {p.link.label} <ArrowUpRight size={17} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </Section>
  );
}
