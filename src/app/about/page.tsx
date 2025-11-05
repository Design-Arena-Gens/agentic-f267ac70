import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Switzerland’s identity, values, and long-term strategy as an innovative, inclusive confederation.",
};

const values = [
  {
    title: "Plurality & Unity",
    text: "Four national languages and 26 cantons shape a confederation that values consensus while respecting diversity.",
  },
  {
    title: "Direct Democracy",
    text: "Citizens engage directly through referenda and initiatives, influencing legislation and safeguarding trust.",
  },
  {
    title: "Innovation with Responsibility",
    text: "Switzerland invests deeply in research, sustainability, and data ethics to remain a global benchmark.",
  },
];

const milestones = [
  { year: 1848, highlight: "Federal Constitution establishes the modern Confederation." },
  { year: 1971, highlight: "Universal suffrage ensures national representation." },
  { year: 2002, highlight: "Switzerland joins the United Nations to amplify cooperation." },
  { year: 2025, highlight: "Digital Confederation initiative delivers unified civic services." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="The Swiss Confederation"
        intro="A nation built on precision, solidarity, and shared responsibility. Here you will find the values that guide Switzerland’s institutions and the programmes shaping its future."
        accent="Identity"
      />

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container mx-auto grid gap-6 px-6 py-16 lg:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-3xl border border-neutral-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:shadow-elevated"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.26em] text-neutral-500">
                {value.title}
              </h2>
              <p className="mt-4 text-sm text-neutral-600">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto grid gap-12 px-6 py-16 lg:grid-cols-[0.9fr_1fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              National Strategy
            </span>
            <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              Resilience, sustainability, and social cohesion
            </h2>
            <p className="text-sm text-neutral-600">
              The Federal Council coordinates long-term programmes on climate
              neutrality, digital transformation, health, and inclusive
              education. Progress indicators guide investment decisions across
              federal and cantonal bodies.
            </p>
            <p className="text-sm text-neutral-600">
              International cooperation builds on humanitarian tradition,
              promoting stability, science diplomacy, and global dialogue.
            </p>
          </div>
          <div className="grid gap-4">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="flex items-center gap-5 rounded-3xl border border-neutral-200 bg-neutral-50 px-6 py-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:bg-white hover:shadow-elevated"
              >
                <span className="text-3xl font-semibold text-neutral-400">
                  {milestone.year}
                </span>
                <p className="text-sm text-neutral-600">{milestone.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16">
        <div className="container mx-auto grid gap-8 px-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Cultural Commitment
            </h3>
            <p className="mt-4 text-sm text-neutral-600">
              Cultural promotion funds museums, theatres, and creative industries,
              ensuring every region can express its identity within the national
              narrative.
            </p>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
              Sustainability Compass
            </h3>
            <p className="mt-4 text-sm text-neutral-600">
              Switzerland’s Sustainable Development Strategy aligns climate
              neutrality with circular economy principles and biodiversity
              protection, monitored through transparent indicators.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
