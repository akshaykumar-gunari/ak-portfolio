import Reveal from "./Reveal";

export default function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative py-10 sm:py-14 lg:py-16">
      <div className="shell">
        <Reveal className="mb-8 sm:mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="text-gradient">{title}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted sm:text-lg">{subtitle}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
