import { demoLinks, trustSignals } from "@/lib/site-data";

export function Hero() {
  return (
    <section className="technical-grid overflow-hidden border-b border-black/10">
      <div className="site-shell grid min-h-[calc(100svh-4rem)] items-center gap-14 py-20 lg:grid-cols-[1.45fr_0.55fr] lg:py-28">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase">
            Focused Next.js repair support
          </p>
          <h1 className="mt-7 max-w-5xl text-[clamp(3rem,7vw,6.7rem)] leading-[0.93] font-semibold tracking-[-0.065em] text-balance text-zinc-950">
            Fix broken Next.js forms and API flows in 48–72 hours.
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-zinc-600 sm:text-xl">
            A focused repair service for digital agencies and small product teams.
            We reproduce one clearly scoped issue, implement the minimal fix, add
            regression coverage, and return a review-ready pull request.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-blue-700 px-6 text-sm font-semibold text-white shadow-[0_8px_24px_rgb(37_87_214/0.18)] hover:bg-blue-800"
            >
              Send an issue for review
            </a>
            <a
              href={demoLinks.pullRequest}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-950 hover:border-zinc-950"
            >
              View the demo pull request <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Repair sprint summary"
          className="self-end rounded-xl border border-zinc-300 bg-white p-6 shadow-[0_24px_80px_rgb(16_17_19/0.1)] lg:mb-4"
        >
          <div className="flex items-center justify-between border-b border-zinc-200 pb-4 font-mono text-[0.7rem] tracking-[0.14em] text-zinc-500 uppercase">
            <span>Sprint brief</span>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700">
              Focused
            </span>
          </div>
          <dl className="divide-y divide-zinc-200">
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
              <dt className="font-mono text-xs text-zinc-500">Scope</dt>
              <dd className="text-sm font-semibold">One broken flow</dd>
            </div>
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
              <dt className="font-mono text-xs text-zinc-500">Method</dt>
              <dd className="text-sm font-semibold">Reproduce → repair → verify</dd>
            </div>
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 py-4">
              <dt className="font-mono text-xs text-zinc-500">Output</dt>
              <dd className="text-sm font-semibold">Review-ready pull request</dd>
            </div>
            <div className="grid grid-cols-[5.5rem_1fr] gap-4 pt-4">
              <dt className="font-mono text-xs text-zinc-500">Target</dt>
              <dd className="text-sm font-semibold">48–72 hours after acceptance</dd>
            </div>
          </dl>
        </aside>

        <ul className="grid gap-px overflow-hidden rounded-lg border border-zinc-300 bg-zinc-300 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
          {trustSignals.map((signal, index) => (
            <li
              key={signal}
              className="flex items-center gap-3 bg-white px-5 py-4 text-sm font-semibold text-zinc-800"
            >
              <span className="font-mono text-xs text-blue-700">
                0{index + 1}
              </span>
              {signal}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
