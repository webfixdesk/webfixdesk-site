import { processSteps } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function ProcessSection() {
  return (
    <section id="process" className="site-shell scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Process"
        title="A small, controlled process."
        description="Each step narrows uncertainty before code changes begin."
      />
      <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {processSteps.map((step, index) => (
          <li
            key={step.title}
            className="relative border-l border-zinc-300 pl-6 lg:border-t lg:border-l-0 lg:px-6 lg:pt-8"
          >
            <span className="absolute top-0 -left-[5px] size-2.5 rounded-full bg-blue-700 lg:-top-[5px] lg:left-6" />
            <span className="font-mono text-xs text-blue-700">STEP 0{index + 1}</span>
            <h3 className="mt-4 text-lg font-semibold tracking-[-0.02em]">{step.title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-600">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
