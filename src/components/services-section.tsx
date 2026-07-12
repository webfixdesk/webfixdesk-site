import { services } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

export function ServicesSection() {
  return (
    <section className="section-rule bg-white py-24 sm:py-32">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Repair sprint"
          title="One broken flow. One focused repair sprint."
          description="A bounded engagement for an issue that can be reproduced, repaired safely and reviewed clearly."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`rounded-xl border p-7 sm:p-10 ${
                index === 0
                  ? "border-zinc-950 bg-zinc-950 text-white"
                  : "border-zinc-300 bg-[#f4f4f1] text-zinc-950"
              }`}
            >
              <div className="flex items-start justify-between gap-5">
                <h3 className="text-3xl font-semibold tracking-[-0.04em]">
                  {service.title}
                </h3>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-xs ${
                    index === 0
                      ? "border-zinc-700 text-blue-300"
                      : "border-zinc-300 text-blue-700"
                  }`}
                >
                  {service.code}
                </span>
              </div>
              <ul className="mt-10 divide-y divide-current/15">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 py-4 text-sm sm:text-base">
                    <span className="text-blue-500" aria-hidden="true">
                      +
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
