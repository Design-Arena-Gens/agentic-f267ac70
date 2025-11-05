import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Access federal digital services designed for residents, businesses, and international partners.",
};

const serviceClusters = [
  {
    title: "Identity & Civic Life",
    highlight: "Swiss e-ID",
    description:
      "Authenticate securely across all federal and cantonal portals. Manage voting credentials, residency certificates, and tax profile updates.",
    items: [
      "Digital identification wallet",
      "Voting enrolment & referenda",
      "Civil registry extracts",
    ],
  },
  {
    title: "Economy & Enterprise",
    highlight: "Business Connect",
    description:
      "Register companies, manage cross-border documentation, and review support programmes for innovation, trade, and sustainability.",
    items: [
      "Business registration",
      "Trade facilitation centre",
      "Innovation grants dashboard",
    ],
  },
  {
    title: "Mobility & Environment",
    highlight: "Swiss Mobility Gate",
    description:
      "Coordinate transport passes, environmental permits, and infrastructure projects with tracked sustainability metrics.",
    items: [
      "SwissPass management",
      "Emission reporting suite",
      "Infrastructure project tracker",
    ],
  },
];

const assistance = [
  {
    label: "Citizens abroad",
    text: "Direct access to consular assistance, security updates, and travel advisories for Swiss citizens worldwide.",
  },
  {
    label: "New residents",
    text: "Step-by-step personalisation for permits, healthcare enrolment, and language integration programmes.",
  },
  {
    label: "Businesses",
    text: "One-stop access to regulatory updates, funding opportunities, and sustainability incentives.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services for a Connected Switzerland"
        intro="Our digital services are engineered for clarity. From civic identity to economic acceleration, each portal follows shared standards of accessibility, data protection, and linguistic diversity."
        accent="Digital Access"
      />
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container mx-auto grid gap-6 px-6 py-16 lg:grid-cols-3">
          {serviceClusters.map((cluster) => (
            <div
              key={cluster.title}
              className="group flex h-full flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:shadow-elevated"
            >
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                  {cluster.title}
                </span>
                <h2 className="mt-4 text-lg font-semibold uppercase tracking-[0.16em] text-neutral-900 group-hover:text-red-600">
                  {cluster.highlight}
                </h2>
                <p className="mt-4 text-sm text-neutral-600">
                  {cluster.description}
                </p>
              </div>
              <ul className="mt-6 space-y-2 text-sm text-neutral-500">
                {cluster.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="block h-[2px] w-8 bg-red-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto grid gap-12 px-6 py-16 lg:grid-cols-[0.75fr_1fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Assistance
            </span>
            <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              Precision support tailored to your journey
            </h2>
            <p className="text-sm text-neutral-600">
              Each pathway assembles the relevant departments, documentation, and
              service links according to your profile. Choose a scenario to
              receive curated guidance.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-neutral-300 px-5 py-3 text-xs font-semibold uppercase tracking-[0.26em] text-neutral-600 transition-colors hover:border-red-600 hover:text-red-600"
            >
              Connect with service desk
              <span className="text-neutral-400">↗</span>
            </Link>
          </div>
          <div className="grid gap-4">
            {assistance.map((entry) => (
              <div
                key={entry.label}
                className="rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:bg-white hover:shadow-elevated"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  {entry.label}
                </h3>
                <p className="mt-3 text-sm text-neutral-600">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16">
        <div className="container mx-auto grid gap-8 px-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Service Standards
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-neutral-600">
              <li>
                <span className="font-semibold text-neutral-800">Availability</span>{" "}
                — guaranteed uptime monitored nationwide with transparent
                dashboards.
              </li>
              <li>
                <span className="font-semibold text-neutral-800">Data privacy</span>{" "}
                — engineered to comply with the Federal Act on Data Protection.
              </li>
              <li>
                <span className="font-semibold text-neutral-800">Language access</span>{" "}
                — content delivered in the Confederation’s official languages.
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Roadmap 2025
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-neutral-600">
              <li>
                Unified payment and notification layer across all service portals.
              </li>
              <li>
                AI-assisted accessibility for sign-language and screen readers.
              </li>
              <li>
                Secure data exchange API for cross-border administrative services.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
