import { Brain, Code2, Cpu, Network, Terminal, Wrench } from "lucide-react";
import { skills } from "@/data/content";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

const icons: Record<string, React.ElementType> = {
  code: Code2,
  terminal: Terminal,
  network: Network,
  cpu: Cpu,
  brain: Brain,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <Section id="skills" title="Skills" subtitle="What I use, from board bring-up to model training.">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {skills.map((s, i) => {
          const Icon = icons[s.icon];
          return (
            <Reveal key={s.name}>
              <div className="card card-hover h-full p-5 sm:p-6">
                <h3 className="mb-4 flex items-center gap-3 font-semibold sm:text-lg">
                  <span
                    className={`rounded-xl p-2.5 ${i % 2 ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}
                  >
                    <Icon size={20} />
                  </span>
                  {s.name}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li key={item} className="chip">{item}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
