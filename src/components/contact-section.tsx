type ContactSectionProps = {
  email?: string;
};

const subject = "Next.js repair request";
const enquiryBody = [
  "Brief issue description:",
  "",
  "Expected behaviour:",
  "",
  "Reproduction steps:",
  "",
  "Repository and hosting stack:",
  "",
  "Deadline, if relevant:",
].join("\n");

export function ContactSection({ email }: ContactSectionProps) {
  const href = email
    ? `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(enquiryBody)}`
    : undefined;

  return (
    <section id="contact" className="scroll-mt-24 bg-zinc-950 py-24 text-white sm:py-32">
      <div className="site-shell grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-300 uppercase">
            Send an issue
          </p>
          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-balance sm:text-6xl">
            Have one issue blocking a delivery?
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
            Send a short description and we will confirm whether it fits the repair sprint.
          </p>
        </div>
        <div className="lg:min-w-72">
          {href ? (
            <a
              href={href}
              className="inline-flex min-h-13 w-full items-center justify-center rounded-md bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-500"
            >
              Send an issue for review
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="min-h-13 w-full cursor-not-allowed rounded-md border border-zinc-700 bg-zinc-900 px-6 text-sm font-semibold text-zinc-500"
            >
              Send an issue for review
            </button>
          )}
          <p className="mt-4 text-sm leading-6 text-zinc-500">
            {href
              ? "Start with context only. Do not send access credentials."
              : "Contact channel will be available before launch."}
          </p>
        </div>
      </div>
    </section>
  );
}
