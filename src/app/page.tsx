import Link from "next/link";

export default function Home() {
  const announcements = [
    {
      title: "Federal Digital Services Refresh",
      date: "12 March 2025",
      summary:
        "A phased update brings unified access to identification, taxation, and health portals with stronger privacy guarantees.",
      tag: "Digital",
    },
    {
      title: "Climate Transition Progress 2025",
      date: "8 March 2025",
      summary:
        "New quarterly reports confirm a 17% reduction in public sector emissions with precision monitoring tools deployed across cantons.",
      tag: "Climate",
    },
    {
      title: "Federal Council Communiqué",
      date: "4 March 2025",
      summary:
        "Key resolutions on infrastructure resilience, European cooperation, and strategic innovation programmes.",
      tag: "Council",
    },
  ];

  const quickLinks = [
    {
      label: "Digital Identity",
      description: "Secure access to federal services with the Swiss e-ID.",
      href: "/services",
    },
    {
      label: "Open Data Atlas",
      description: "Explore national statistics, geodata, and transparency sets.",
      href: "/laws-data",
    },
    {
      label: "Parliament Live",
      description: "Watch debates and follow legislative progress in real time.",
      href: "/government",
    },
    {
      label: "Citizen Support",
      description: "Guidance for residency, permits, taxation, and mobility.",
      href: "/contact",
    },
  ];

  const focusAreas = [
    {
      name: "Collaborative Governance",
      copy: "Federal, cantonal, and communal authorities coordinate through synchronized digital platforms designed for shared accountability.",
    },
    {
      name: "Precision Services",
      copy: "Infrastructure, health, mobility, and cultural services powered by reliable datasets and privacy-first engineering.",
    },
    {
      name: "Transparent Data",
      copy: "Legislation, budgets, and performance indicators remain open to scrutiny, creating participation grounded in trust.",
    },
  ];

  return (
    <div className="relative isolate overflow-hidden">
      <div className="precision-orbit pointer-events-none absolute left-1/2 top-32 hidden h-[540px] w-[540px] -translate-x-1/2 rounded-full blur-[80px] sm:block" />
      <section className="hero-accent border-b border-neutral-200">
        <div className="container mx-auto px-6 pb-16 pt-20">
          <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="space-y-8">
              <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.4em] text-neutral-500">
                <span className="h-px w-12 bg-neutral-300" />
                Switzerland · Federal Hub
              </div>
              <h1 className="text-4xl font-semibold uppercase leading-tight tracking-[0.08em] text-neutral-900 sm:text-5xl lg:text-6xl">
                Precision, Trust, and Service for the Swiss Confederation.
              </h1>
              <p className="max-w-xl text-lg text-neutral-600">
                The official platform for civic updates, institutional insight,
                and digital services. Designed around Swiss clarity—structured
                information, intelligent access, and international reliability.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="rounded-full border border-neutral-900 bg-neutral-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-white transition-transform hover:-translate-y-1 hover:bg-red-600"
                >
                  Explore Services
                </Link>
                <Link
                  href="/government"
                  className="rounded-full border border-neutral-300 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-700 transition-transform hover:-translate-y-1 hover:border-red-600 hover:text-red-600"
                >
                  Government Overview
                </Link>
              </div>
            </div>
            <div className="grid gap-6 rounded-3xl border border-neutral-200 bg-white p-8 shadow-[0_30px_80px_-60px_rgba(0,0,0,0.35)]">
              <div className="grid gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">
                  National Highlights · 2025
                </span>
                <div className="grid gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                  {focusAreas.map((area) => (
                    <div
                      key={area.name}
                      className="group flex items-start gap-4"
                    >
                      <span className="mt-1 block h-2 w-2 rounded-full bg-red-600 transition-transform group-hover:scale-125" />
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.26em] text-neutral-700 group-hover:text-red-600">
                          {area.name}
                        </h3>
                        <p className="mt-2 text-sm text-neutral-600">
                          {area.copy}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-3 rounded-2xl border border-neutral-200 bg-white p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500">
                  Realtime Indicators
                </span>
                <dl className="grid gap-4 text-sm text-neutral-600 sm:grid-cols-2">
                  <div className="rounded-xl border border-neutral-200 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                      Digital Service uptime
                    </dt>
                    <dd className="mt-2 text-2xl font-semibold text-neutral-900">
                      99.98%
                    </dd>
                  </div>
                  <div className="rounded-xl border border-neutral-200 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                      Citizen satisfaction
                    </dt>
                    <dd className="mt-2 text-2xl font-semibold text-neutral-900">
                      92/100
                    </dd>
                  </div>
                  <div className="rounded-xl border border-neutral-200 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                      Legislative transparency
                    </dt>
                    <dd className="mt-2 text-2xl font-semibold text-neutral-900">
                      186 Datasets
                    </dd>
                  </div>
                  <div className="rounded-xl border border-neutral-200 p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                      Climate investment
                    </dt>
                    <dd className="mt-2 text-2xl font-semibold text-neutral-900">
                      CHF 1.4B
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b border-neutral-200 bg-white">
        <div className="pointer-events-none absolute inset-0 grid-backdrop opacity-60" />
        <div className="relative container mx-auto px-6 py-16">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-neutral-500">
              Announcements
            </h2>
            <Link
              href="/government"
              className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-500 transition-colors hover:text-red-600"
            >
              View all ↗
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {announcements.map((announcement) => (
              <article
                key={announcement.title}
                className="group flex h-full flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_60px_-45px_rgba(0,0,0,0.4)] transition-transform duration-150 hover:-translate-y-2 hover:shadow-elevated"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center rounded-full border border-red-600 bg-red-50 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-red-600">
                    {announcement.tag}
                  </span>
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {announcement.title}
                  </h3>
                  <p className="text-sm text-neutral-600">
                    {announcement.summary}
                  </p>
                </div>
                <div className="mt-6 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.28em] text-neutral-400">
                  <span>{announcement.date}</span>
                  <span className="text-neutral-500 group-hover:text-red-600">
                    Read brief ↗
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container mx-auto px-6 py-16">
          <div className="grid gap-8 lg:grid-cols-[0.6fr_1fr]">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
                Quick Access to Essential Portals
              </h2>
              <p className="text-sm text-neutral-600">
                Navigate the most requested services with confidence. Each
                pathway reflects Switzerland’s commitment to accuracy,
                accessibility, and bilingual clarity.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 rounded-full border border-neutral-300 px-5 py-3 text-xs font-semibold uppercase tracking-[0.26em] text-neutral-600 transition-colors hover:border-red-600 hover:text-red-600"
              >
                Browse full directory
                <span className="text-neutral-400">↗</span>
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group flex h-full flex-col justify-between rounded-3xl border border-neutral-200 bg-white px-5 py-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:shadow-elevated"
                >
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                      {link.label}
                    </span>
                    <p className="mt-3 text-sm text-neutral-600">
                      {link.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500 transition-colors group-hover:text-red-600">
                    Access
                    <span>↗</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20">
        <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              A Creative Lens on Swiss Precision
            </h2>
            <p className="max-w-xl text-sm text-neutral-600">
              The Orbit visual articulates federal collaboration in motion. Each
              ring highlights a national pillar: community, innovation, and
              resilience. Hover to reveal focal points distributed across the
              orbit—subtle, precise, and unmistakably Swiss.
            </p>
            <div className="grid gap-3 text-sm text-neutral-500">
              <span className="font-semibold uppercase tracking-[0.26em] text-neutral-400">
                Layers
              </span>
              <p>Outer ring · Cantonal partnerships synchronised.</p>
              <p>Middle ring · Federal programmes and innovation labs.</p>
              <p>Core · Citizen well-being, security, and trust.</p>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="relative h-[320px] w-[320px] rounded-full border border-neutral-200 bg-neutral-50">
              <div className="absolute inset-6 animate-[float_8s_ease-in-out_infinite] rounded-full border border-neutral-200" />
              <div className="absolute inset-12 animate-[float_9s_ease-in-out_infinite] rounded-full border border-neutral-200" />
              <div className="absolute inset-24 grid place-items-center rounded-full border border-red-600 bg-red-600/10">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-700">
                  Swiss Core
                </span>
              </div>
              <span className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-neutral-500 shadow">
                Cantons
              </span>
              <span className="absolute right-3 top-1/3 rounded-full bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-neutral-500 shadow">
                Innovation
              </span>
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-neutral-500 shadow">
                Citizens
              </span>
            </div>
            <div className="absolute -left-10 top-1/4 hidden w-32 -rotate-12 rounded-2xl border border-neutral-200 bg-white p-3 text-[0.65rem] uppercase tracking-[0.25em] text-neutral-500 shadow lg:block">
              Federal Cohesion
            </div>
            <div className="absolute -right-10 bottom-12 hidden w-36 rotate-6 rounded-2xl border border-neutral-200 bg-white p-3 text-[0.65rem] uppercase tracking-[0.25em] text-neutral-500 shadow lg:block">
              Global Partnerships
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
