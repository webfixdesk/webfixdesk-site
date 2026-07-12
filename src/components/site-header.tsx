import { navigation } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-[#f4f4f1]/92 backdrop-blur-xl">
      <div className="site-shell flex min-h-16 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
        <a
          href="#main-content"
          className="flex items-center gap-3 font-semibold tracking-[-0.02em] text-zinc-950"
          aria-label="WebFixDesk home"
        >
          <span className="grid size-8 place-items-center rounded-md bg-zinc-950 font-mono text-xs text-white">
            WF
          </span>
          WebFixDesk
        </a>
        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-xs font-medium text-zinc-600 sm:gap-x-6 sm:text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <a className="hover:text-zinc-950" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
