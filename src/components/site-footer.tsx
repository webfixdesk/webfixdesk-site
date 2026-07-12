import { demoLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-8 text-zinc-400">
      <div className="site-shell flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-semibold text-white">WebFixDesk</p>
          <p className="mt-1 text-sm">Next.js Repair Sprint</p>
        </div>
        <div className="text-sm sm:text-right">
          <a
            href={demoLinks.organization}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-300 hover:text-white"
          >
            github.com/webfixdesk <span aria-hidden="true">↗</span>
          </a>
          <p className="mt-3 max-w-xl text-xs leading-5 text-zinc-600">
            Do not include source code, credentials, secrets or customer data in the
            initial enquiry.
          </p>
        </div>
      </div>
    </footer>
  );
}
