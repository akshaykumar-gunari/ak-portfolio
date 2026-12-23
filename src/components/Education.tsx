import { GraduationCap } from "lucide-react";
import { education } from "@/data/content";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Education() {
  return (
    <Section id="education" title="Education" subtitle="Computer science first, then AI and machine learning.">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.school}>
            <div className="card card-hover flex h-full items-start gap-4 p-5 sm:gap-5 sm:p-7">
              <span className="shrink-0 rounded-xl bg-secondary/10 p-3 text-secondary">
                <GraduationCap size={26} />
              </span>
              <div>
                <h3 className="text-lg leading-snug font-semibold">{e.degree}</h3>
                <p className="mt-1 text-primary">{e.school}</p>
                <p className="mt-1 text-[15px] text-muted">{e.dates}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
