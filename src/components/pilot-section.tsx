export function PilotSection() {
  return (
    <section className="site-shell pb-24 sm:pb-32">
      <div className="rounded-2xl bg-blue-700 px-6 py-10 text-white sm:px-10 sm:py-14 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.18em] text-blue-200 uppercase">
            Pilot engagement
          </p>
          <h2 className="mt-5 text-3xl font-semibold tracking-[-0.045em] text-balance sm:text-5xl">
            Start with one qualified pilot issue.
          </h2>
        </div>
        <div className="mt-8 lg:mt-0">
          <p className="text-base leading-7 text-blue-50 sm:text-lg">
            For the first qualified pilot, there is no upfront payment. We review the
            issue, agree on a fixed quote, and you pay after the accepted delivery. If
            the issue is outside the sprint scope, we will say so before work begins.
          </p>
          <p className="mt-7 border-t border-white/25 pt-5 text-sm leading-6 text-blue-100">
            The 48–72 hour delivery target begins after scope acceptance and required
            access is available.
          </p>
        </div>
      </div>
    </section>
  );
}
