import { problems } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function ProblemSection() {
  return (
    <section className="site-shell py-24 sm:py-32">
      <SectionHeading
        eyebrow="The problem"
        title="Small production issues should not become week-long projects."
        description="You should not need to hire another developer or start an open-ended project to repair one reproducible production issue."
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-300 bg-zinc-300 md:grid-cols-2">
        {problems.map((problem, index) => (
          <article key={problem} className="min-h-44 bg-white p-6 sm:p-8">
            <span className="font-mono text-xs text-blue-700">ISSUE / 0{index + 1}</span>
            <h3 className="mt-8 max-w-sm text-xl font-semibold tracking-[-0.025em] text-zinc-950">
              {problem}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
