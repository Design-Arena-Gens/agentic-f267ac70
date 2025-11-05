import Link from "next/link";
import { NAV_ITEMS } from "@/lib/navigation";

const HELPLINES = [
  { label: "Emergency", value: "112 / 144" },
  { label: "Civic Helpline", value: "+41 58 462 55 55" },
  { label: "Embassy Support", value: "+41 800 247 365" },
];

const RESOURCES = [
  { label: "National Portal", href: "/services" },
  { label: "Open Data Catalogue", href: "/laws-data" },
  { label: "Transparency Reports", href: "/laws-data" },
];

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="container grid gap-10 px-6 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-3 rounded-full border border-neutral-200 px-3 py-1 text-sm font-medium uppercase tracking-[0.2em] text-neutral-600 transition-colors hover:border-red-600 hover:text-red-600"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-neutral-900 text-sm font-semibold text-white">
              CH
            </span>
            Switzerland • Federal Hub
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-neutral-500">
            Trusted information, coordinated services, and transparent data from
            the Swiss Confederation. Designed for clarity across all cantons.
          </p>
          <div className="flex flex-wrap gap-3 text-xs font-medium uppercase tracking-[0.28em] text-neutral-400">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-red-600"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Helplines
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            {HELPLINES.map((helpline) => (
              <li
                key={helpline.label}
                className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2"
              >
                <span className="uppercase tracking-[0.28em] text-neutral-400">
                  {helpline.label}
                </span>
                <span className="text-neutral-900">{helpline.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Resources
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-neutral-600">
            {RESOURCES.map((resource) => (
              <li key={resource.label}>
                <Link
                  href={resource.href}
                  className="flex items-center justify-between rounded-xl border border-neutral-200 px-3 py-2 transition-colors hover:border-red-600 hover:text-red-600"
                >
                  {resource.label}
                  <span className="text-xs uppercase tracking-[0.3em]">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-200 bg-neutral-50 py-4 text-center text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
        © {new Date().getFullYear()} Swiss Confederation · Federal Chancellery
      </div>
    </footer>
  );
}
