import { Briefcase, FlaskConical, GraduationCap, Trophy } from "lucide-react";
import { milestones, type MilestoneKind } from "@/data/content";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const kinds: Record<MilestoneKind, { icon: React.ElementType; tone: string }> = {
  work: { icon: Briefcase, tone: "bg-primary/10 text-primary" },
  study: { icon: GraduationCap, tone: "bg-success/10 text-success" },
  award: { icon: Trophy, tone: "bg-warning/10 text-warning" },
  research: { icon: FlaskConical, tone: "bg-secondary/10 text-secondary" },
};

export default function Milestones() {
  return (
    <Section id="milestones" title="Milestones" subtitle="Moments that shaped the journey, newest first.">
      <div className="gap-5 space-y-4 sm:columns-2 sm:space-y-5 lg:columns-3">
        {milestones.map((y) => (
          <Reveal key={y.year} className="break-inside-avoid">
            <div className="card p-5 sm:p-6">
              <h3 className="mb-4 text-2xl font-bold">
                <span className="text-gradient">{y.year}</span>
              </h3>
              <ul className="space-y-4">
                {y.items.map((m) => {
                  const { icon: Icon, tone } = kinds[m.kind];
                  return (
                    <li key={m.what} className="flex items-start gap-3">
                      <span className={`shrink-0 rounded-lg p-2 ${tone}`}>
                        <Icon size={17} />
                      </span>
                      <p className="text-[15px] leading-snug">
                        <span className="block text-sm text-muted">{m.when}</span>
                        {m.what}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
