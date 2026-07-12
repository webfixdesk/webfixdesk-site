import Image from "next/image";
import { caseStudySteps, demoLinks } from "@/lib/site-data";
import { SectionHeading } from "./section-heading";

const proofLinks = [
  { label: "View pull request", href: demoLinks.pullRequest },
  { label: "View issue", href: demoLinks.issue },
  { label: "View CI run", href: demoLinks.ci },
] as const;

export function CaseStudySection() {
  return (
    <section id="case-study" className="scroll-mt-24 bg-zinc-950 py-24 sm:py-32">
      <div className="site-shell">
        <SectionHeading
          eyebrow="Evidence, not promises"
          title="Demo case study: every valid contact submission failed"
          description="This is a transparent demonstration project, not a claim about a live customer engagement."
          inverse
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-xl border border-zinc-800 bg-zinc-800 lg:grid-cols-5">
          {caseStudySteps.map((step, index) => (
            <li key={step} className="bg-zinc-900 p-5 text-sm leading-6 text-zinc-300">
              <span className="font-mono text-xs text-blue-300">0{index + 1}</span>
              <p className="mt-5">{step}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
            <div className="border-b border-zinc-800 px-5 py-4 text-sm font-semibold text-zinc-200">
              Before — valid submissions were rejected
            </div>
            <Image
              src="/case-study/contact-form-before.png"
              alt="Contact form filled with valid details showing a red submission error message"
              width={1265}
              height={890}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </figure>
          <figure className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
            <div className="border-b border-zinc-800 px-5 py-4 text-sm font-semibold text-zinc-200">
              After — valid submissions succeed
            </div>
            <Image
              src="/case-study/contact-form-after.png"
              alt="Contact form after a valid submission showing a green success message"
              width={1265}
              height={870}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="h-auto w-full"
            />
          </figure>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {proofLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-zinc-700 px-4 py-2.5 text-sm font-semibold text-zinc-200 hover:border-blue-400 hover:text-white"
            >
              {link.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
