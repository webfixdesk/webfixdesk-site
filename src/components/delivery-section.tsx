import { deliverables } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function DeliverySection() {
  return (
    <section className="section-rule bg-white py-24 sm:py-32">
      <div className="site-shell grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
        <SectionHeading
          eyebrow="Deliverables"
          title="What you receive"
          description="A compact technical handoff that your team can inspect, discuss and reverse safely."
        />
        <ul className="grid gap-px overflow-hidden rounded-xl border border-zinc-300 bg-zinc-300 sm:grid-cols-2">
          {deliverables.map((item, index) => (
            <li key={item} className="flex min-h-24 items-center gap-4 bg-[#f4f4f1] p-5">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-blue-700 font-mono text-[0.65rem] text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-sm font-semibold text-zinc-900">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
