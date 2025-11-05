import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Laws & Data",
  description:
    "Consult federal legislation, transparency dashboards, and open data catalogues that underpin Swiss governance.",
};

const legalCategories = [
  {
    title: "Legislation",
    list: [
      "Federal Constitution & amendments",
      "Acts & ordinances with multilingual access",
      "Referenda archives & explanatory notes",
    ],
  },
  {
    title: "Consultations",
    list: [
      "Open consultation dockets",
      "Stakeholder submissions",
      "Decision reports & implementation roadmaps",
    ],
  },
  {
    title: "Compliance",
    list: [
      "Regulatory obligations by sector",
      "Cross-border agreements",
      "Oversight authority findings",
    ],
  },
];

const dataAssets = [
  {
    name: "Transparency Dashboard",
    metric: "186 datasets",
    description:
      "Budget allocations, procurement details, and audit results presented with interactive filters and exports.",
  },
  {
    name: "Federal Statistics",
    metric: "42 thematic reports",
    description:
      "Population, labour, education, and sustainability indicators updated with cantonal granularity.",
  },
  {
    name: "Geospatial Commons",
    metric: "22 national layers",
    description:
      "Topography, infrastructure, and environmental monitoring data aligned with SwissTopo standards.",
  },
];

export default function LawsDataPage() {
  return (
    <>
      <PageHero
        title="Legislation, Insight, and Open Data"
        intro="Every act, dataset, and performance indicator is documented for public access. Switzerland’s legal architecture and data portals are continuously maintained to strengthen transparency."
        accent="Transparency"
      />

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container mx-auto grid gap-6 px-6 py-16 lg:grid-cols-3">
          {legalCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl border border-neutral-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:shadow-elevated"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.26em] text-neutral-500">
                {category.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-neutral-600">
                {category.list.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 block h-1 w-6 bg-red-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto grid gap-8 px-6 py-16 lg:grid-cols-[0.9fr_1fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Open Data
            </span>
            <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              Data assets curated with measurable trust
            </h2>
            <p className="text-sm text-neutral-600">
              From financial transparency to geospatial accuracy, the federal
              datasets are synchronised with cantonal submissions and industry
              partners, empowering research and innovation.
            </p>
            <p className="text-sm text-neutral-600">
              APIs provide structured access with versioning guarantees. Each
              dataset includes provenance, licensing, and quality indicators.
            </p>
          </div>
          <div className="grid gap-4">
            {dataAssets.map((asset) => (
              <div
                key={asset.name}
                className="rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:bg-white hover:shadow-elevated"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
                    {asset.name}
                  </h3>
                  <span className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
                    {asset.metric}
                  </span>
                </div>
                <p className="mt-4 text-sm text-neutral-600">
                  {asset.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16">
        <div className="container mx-auto grid gap-6 px-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Legislative Process Timeline
            </h3>
            <ol className="mt-5 space-y-4 text-sm text-neutral-600">
              <li>
                <span className="font-semibold text-neutral-800">1. Initiation</span>{" "}
                — Federal Council drafts legislation with advisory input.
              </li>
              <li>
                <span className="font-semibold text-neutral-800">
                  2. Consultation
                </span>{" "}
                — Cantons, parties, and civil society contribute feedback.
              </li>
              <li>
                <span className="font-semibold text-neutral-800">3. Parliament</span>{" "}
                — Bicameral deliberation with public session archives.
              </li>
              <li>
                <span className="font-semibold text-neutral-800">4. Referendum</span>{" "}
                — Optional popular vote ensures direct democratic legitimacy.
              </li>
            </ol>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Data Ethics & Governance
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-neutral-600">
              <li>Independent oversight by the Federal Data Protection authority.</li>
              <li>Open licenses enabling research, innovation, and civic tech.</li>
              <li>Bias monitoring and multilingual metadata for inclusive access.</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
