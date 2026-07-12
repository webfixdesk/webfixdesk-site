import { scope } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

type ScopeListProps = {
  title: string;
  items: readonly string[];
  positive?: boolean;
};

function ScopeList({ title, items, positive = false }: ScopeListProps) {
  return (
    <article className="rounded-xl border border-zinc-300 bg-white p-7 sm:p-9">
      <h3 className="text-xl font-semibold tracking-[-0.025em]">{title}</h3>
      <ul className="mt-7 divide-y divide-zinc-200">
        {items.map((item) => (
          <li key={item} className="flex gap-3 py-3.5 text-sm text-zinc-700">
            <span className={positive ? "text-blue-700" : "text-zinc-400"} aria-hidden="true">
              {positive ? "+" : "—"}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function ScopeSection() {
  return (
    <section id="scope" className="site-shell scroll-mt-24 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Scope boundaries"
        title="Designed for focused repairs, not open-ended projects."
        description="The sprint works when the issue is narrow, reproducible and safe to verify."
      />
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        <ScopeList title="Good fit" items={scope.goodFit} positive />
        <ScopeList title="Not part of the sprint" items={scope.notIncluded} />
      </div>
    </section>
  );
}
