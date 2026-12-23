import Image from "next/image";
import { ArrowRight, FileText, MapPin } from "lucide-react";
import { BASE, RESUME } from "@/data/site";
import ParticleField from "./ParticleField";
import SocialLinks from "./ui/SocialLinks";

const stats = [
  ["5+", "years in systems software"],
  ["4", "published papers"],
  ["1", "patent filing"],
  ["2", "AMD Spotlight Awards"],
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[min(100svh,56rem)] flex-col justify-center overflow-hidden pt-24 pb-12 sm:pt-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_30%,rgb(6_182_212/0.2),transparent_50%),radial-gradient(ellipse_at_85%_60%,rgb(139_92_246/0.22),transparent_50%)]"
      />
      <ParticleField />
      <div className="shell relative">
        <div className="grid items-center gap-10 md:grid-cols-[1.35fr_1fr] md:gap-8 lg:gap-16">
          <div className="rise order-2 text-center md:order-1 md:text-left">
            <p className="mb-5 inline-flex items-center gap-2 text-sm text-muted sm:text-base">
              <MapPin size={17} className="shrink-0 text-primary" />
              HPE Juniper Networks, Bangalore
            </p>
            <h1 className="text-[clamp(2.5rem,6.4vw,5.25rem)] leading-[1.02] font-bold tracking-tight">
              Akshaykumar <span className="text-gradient">Gunari</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted md:mx-0 lg:text-xl">
              Systems software engineer. I build{" "}
              <span className="font-medium text-foreground">Linux kernel drivers</span> and work on{" "}
              <span className="font-medium text-foreground">SONiC</span> for data center switches, with
              published research in <span className="font-medium text-foreground">3D vision</span>.
            </p>
            <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:justify-center md:justify-start">
              <a href="#contact" className="btn-primary">
                Get in touch <ArrowRight size={18} />
              </a>
              <a href={RESUME} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <FileText size={18} /> View resume
              </a>
            </div>
            <SocialLinks className="mt-6 justify-center md:justify-start" />
          </div>

          <div className="rise order-1 md:order-2">
            <div className="relative mx-auto aspect-square w-[min(60vw,15rem)] md:w-full md:max-w-[25rem]">
              <div className="halo absolute -inset-2 rounded-full opacity-60 blur-xl" />
              <div className="halo absolute -inset-1 rounded-full" />
              <Image
                src={`${BASE}/images/akshaykumar.webp`}
                alt="Akshaykumar Gunari, smiling, in a navy blazer outside an office building"
                width={800}
                height={960}
                priority
                className="relative size-full rounded-full border-4 border-background object-cover object-[50%_10%]"
              />
            </div>
          </div>
        </div>

        <div className="rise">
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:mt-16">
            {stats.map(([n, label]) => (
              <div key={label} className="card flex flex-col-reverse justify-end p-4 sm:p-5">
                <dt className="mt-1 text-sm text-muted">{label}</dt>
                <dd className="text-3xl font-bold sm:text-4xl">
                  <span className="text-gradient">{n}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
