import { Cpu, GraduationCap, PenTool } from "lucide-react";
import Reveal from "./ui/Reveal";
import Section from "./ui/Section";
import Terminal from "./ui/Terminal";

const now = [
  {
    icon: Cpu,
    tone: "bg-primary/10 text-primary",
    title: "Kernel and SONiC",
    text: "Drivers, bring-up and the SONiC network OS on QFX-5K switches.",
  },
  {
    icon: GraduationCap,
    tone: "bg-secondary/10 text-secondary",
    title: "AI and 3D vision",
    text: "Point clouds, attention and clustering, backed by an M.Tech from BITS Pilani.",
  },
  {
    icon: PenTool,
    tone: "bg-success/10 text-success",
    title: "Technical writing",
    text: "Notes on Linux kernel internals and deep learning, shared in public.",
  },
];

export default function About() {
  return (
    <Section id="about" title="About me" subtitle="Close to the hardware, with a research habit.">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-[1.35fr_1fr]">
        <Reveal className="card space-y-4 p-6 leading-relaxed text-muted sm:p-8 sm:text-lg">
          <p>
            I enjoy working where software meets hardware. At{" "}
            <strong className="font-semibold text-primary">HPE Juniper Networks</strong> I develop Linux
            kernel drivers and work on SONiC, the open-source network operating system, for data center
            switches.
          </p>
          <p>
            Before that I spent nearly three years at{" "}
            <strong className="font-semibold text-primary">AMD</strong>, writing NTB and DMA drivers for
            servers and bringing up sensors on an ARM Cortex-M4 co-processor. One feature I delivered there
            was needed for Google Chromebook platforms.
          </p>
          <p>
            I also hold an M.Tech in AI and ML from{" "}
            <strong className="font-semibold text-secondary">BITS Pilani</strong> and have co-authored four
            papers in computer vision and deep learning.
          </p>
        </Reveal>
        <Reveal>
          <Terminal />
        </Reveal>
      </div>
      <div className="mt-4 grid gap-4 sm:mt-5 sm:gap-5 md:grid-cols-3">
        {now.map((n, i) => (
          <Reveal key={n.title}>
            <div className="card card-hover flex h-full items-start gap-4 p-5 sm:p-6">
              <span className={`shrink-0 rounded-xl p-3 ${n.tone}`}>
                <n.icon size={22} />
              </span>
              <div>
                <h3 className="font-semibold">{n.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{n.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
