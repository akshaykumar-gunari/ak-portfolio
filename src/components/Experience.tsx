import { Building2, ChevronRight, FlaskConical } from "lucide-react";
import { jobs } from "@/data/content";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";

export default function Experience() {
  return (
    <Section id="experience" title="Experience" subtitle="From a research lab to AMD to data center switches.">
      <ol className="relative space-y-5 before:absolute before:inset-y-2 before:left-[21px] before:w-px before:bg-linear-to-b before:from-primary before:to-secondary sm:space-y-6">
        {jobs.map((job) => {
          const industry = job.kind === "industry";
          const Icon = industry ? Building2 : FlaskConical;
          return (
            <li key={job.company} className="relative pl-14 sm:pl-20">
              <span
                className={`absolute left-0 top-5 grid size-11 place-items-center rounded-xl border bg-background ${
                  industry ? "border-primary/50 text-primary" : "border-secondary/50 text-secondary"
                }`}
              >
                <Icon size={20} />
              </span>
              <Reveal>
                <article className="card card-hover p-5 sm:p-7">
                  <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <h3 className="text-xl font-bold sm:text-2xl">{job.company}</h3>
                    <p className="text-[15px] text-muted">
                      {job.place}, {job.span}
                    </p>
                  </header>
                  <div className={job.roles.length > 1 ? "mt-5 grid gap-6 md:grid-cols-2 md:gap-10" : "mt-5"}>
                    {job.roles.map((role) => (
                      <div key={role.title}>
                        <h4 className={`font-semibold ${industry ? "text-primary" : "text-secondary"}`}>
                          {role.title}
                        </h4>
                        <p className="mt-0.5 text-sm text-muted">{role.dates}</p>
                        <ul className="mt-3 space-y-2.5">
                          {role.points.map((p) => (
                            <li key={p} className="flex gap-2 text-[15px] leading-relaxed">
                              <ChevronRight
                                size={17}
                                className={`mt-1 shrink-0 ${industry ? "text-primary" : "text-secondary"}`}
                              />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
