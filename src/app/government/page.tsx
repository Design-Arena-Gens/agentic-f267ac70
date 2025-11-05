import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Government",
  description:
    "Discover the structure, priorities, and coordination methods of the Swiss federal government.",
};

const councilMembers = [
  {
    name: "Federal Council",
    focusAreas: ["Strategic leadership", "International relations", "Security"],
    cadence: "Weekly sessions · Federal Palace, Bern",
  },
  {
    name: "Federal Departments",
    focusAreas: ["Policy delivery", "Digital services", "Public coordination"],
    cadence: "Distributed across 7 departments",
  },
  {
    name: "Federal Chancellery",
    focusAreas: ["Intelligence & planning", "Parliament liaison", "Communications"],
    cadence: "Precision communication hub",
  },
];

const collaborationGrid = [
  {
    title: "Confederation ↔ Cantons",
    detail:
      "Framework agreements ensure coherence between national strategies and cantonal execution, supported by shared data infrastructure.",
  },
  {
    title: "Confederation ↔ Parliament",
    detail:
      "Bicameral structure with Council of States and National Council, aligned via legislative dashboards and transparent voting records.",
  },
  {
    title: "Confederation ↔ Citizens",
    detail:
      "Federal initiatives enter public consultation phases, reinforcing direct democracy and ensuring precise implementation.",
  },
];

const programmes = [
  {
    label: "Innovation Switzerland 2035",
    description:
      "Invests in applied research, climate tech, and interoperability standards to strengthen the knowledge economy.",
  },
  {
    label: "Inclusive Switzerland",
    description:
      "National programme for accessibility, multilingual services, and digital participation across all cantons.",
  },
  {
    label: "Security & Resilience",
    description:
      "Coordinated preparedness for civil protection, cybersecurity, and emergency communications.",
  },
];

export default function GovernmentPage() {
  return (
    <>
      <PageHero
        title="Governance in Concert"
        intro="Switzerland’s federal system is a living collaboration between people, cantons, and the Confederation. Explore how the Federal Council, Parliament, and the Chancellery align national priorities with local precision."
        accent="Institutional Overview"
      />

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container mx-auto grid gap-8 px-6 py-16 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-[0_30px_80px_-60px_rgba(0,0,0,0.35)]">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Federal Council
            </span>
            <h2 className="mt-4 text-2xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              Strategic leadership with collective responsibility
            </h2>
            <p className="mt-4 text-sm text-neutral-600">
              Seven councillors representing the major political forces,
              rotating annually through the Presidency. Decisions are taken
              collegially to ensure stable, balanced governance.
            </p>
          </div>
          <div className="grid gap-4">
            {councilMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-3xl border border-neutral-200 bg-white px-6 py-6 transition-transform duration-150 hover:-translate-y-1 hover:border-red-600 hover:shadow-elevated"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  {member.name}
                </h3>
                <p className="mt-3 text-xs uppercase tracking-[0.28em] text-neutral-400">
                  {member.cadence}
                </p>
                <ul className="mt-4 grid gap-2 text-sm text-neutral-600">
                  {member.focusAreas.map((focus) => (
                    <li key={focus} className="flex items-center gap-2">
                      <span className="block h-1 w-6 bg-red-600" />
                      {focus}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto grid gap-6 px-6 py-16 lg:grid-cols-3">
          {collaborationGrid.map((entry) => (
            <div
              key={entry.title}
              className="group rounded-3xl border border-neutral-200 bg-neutral-50 p-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:bg-white hover:shadow-elevated"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.26em] text-neutral-500 group-hover:text-red-600">
                {entry.title}
              </h3>
              <p className="mt-4 text-sm text-neutral-600">{entry.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-50 py-16">
        <div className="container mx-auto grid gap-10 px-6 lg:grid-cols-[0.9fr_1fr]">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Programmes
            </span>
            <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              National programmes guided by the Federal Council
            </h2>
            <p className="text-sm text-neutral-600">
              With every programme, the Confederation brings together cantonal
              expertise, research institutions, and civic feedback to ensure
              policy responds precisely to emerging needs.
            </p>
          </div>
          <div className="grid gap-4">
            {programmes.map((programme) => (
              <div
                key={programme.label}
                className="rounded-3xl border border-neutral-200 bg-white px-6 py-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:shadow-elevated"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  {programme.label}
                </h3>
                <p className="mt-3 text-sm text-neutral-600">
                  {programme.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
