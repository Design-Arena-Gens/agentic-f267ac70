import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach Swiss federal departments, emergency services, and support desks for citizens, businesses, and visitors.",
};

const contacts = [
  {
    title: "Federal Service Desk",
    detail: "Monday–Friday · 08:00–19:00 CET",
    phone: "+41 58 462 55 55",
    email: "service@ch.ch",
  },
  {
    title: "Consular Support",
    detail: "24/7 · Citizens abroad",
    phone: "+41 800 247 365",
    email: "helpline@eda.admin.ch",
  },
  {
    title: "Media Relations",
    detail: "Federal Chancellery · Accreditation support",
    phone: "+41 58 463 21 11",
    email: "media@bk.admin.ch",
  },
];

const regionalOffices = [
  {
    name: "Bern",
    address: "Bundeshaus West, 3003 Bern",
    hours: "Weekdays · 08:00–18:00",
  },
  {
    name: "Lausanne",
    address: "Avenue de la Gare 5, 1001 Lausanne",
    hours: "Weekdays · 08:30–17:30",
  },
  {
    name: "Lugano",
    address: "Via Cantonale 18, 6900 Lugano",
    hours: "Weekdays · 09:00–17:00",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Connect with the Confederation"
        intro="Find the right channel for your enquiry. Our teams respond promptly to citizens, businesses, and international partners."
        accent="Support"
      />
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container mx-auto grid gap-6 px-6 py-16 lg:grid-cols-3">
          {contacts.map((contact) => (
            <div
              key={contact.title}
              className="rounded-3xl border border-neutral-200 bg-white p-6 transition-transform duration-150 hover:-translate-y-2 hover:border-red-600 hover:shadow-elevated"
            >
              <h2 className="text-sm font-semibold uppercase tracking-[0.26em] text-neutral-500">
                {contact.title}
              </h2>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-neutral-400">
                {contact.detail}
              </p>
              <p className="mt-4 text-sm text-neutral-600">
                Phone:{" "}
                <Link href={`tel:${contact.phone}`} className="text-red-600">
                  {contact.phone}
                </Link>
              </p>
              <p className="mt-2 text-sm text-neutral-600">
                Email:{" "}
                <Link href={`mailto:${contact.email}`} className="text-red-600">
                  {contact.email}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto grid gap-10 px-6 py-16 lg:grid-cols-[0.9fr_1fr]">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">
              Request Assistance
            </span>
            <h2 className="text-3xl font-semibold uppercase tracking-[0.12em] text-neutral-900">
              Send us your enquiry
            </h2>
            <p className="text-sm text-neutral-600">
              Complete the form and we will direct your request to the relevant
              department. Responses follow within two working days.
            </p>
            <form className="grid gap-4 rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <div className="grid gap-2">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="First and last name"
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 outline-none transition-colors focus:border-red-600"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 outline-none transition-colors focus:border-red-600"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  Subject
                </label>
                <input
                  type="text"
                  placeholder="Topic of enquiry"
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 outline-none transition-colors focus:border-red-600"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-xs font-semibold uppercase tracking-[0.24em] text-neutral-500">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Provide details (no personal sensitive information)"
                  className="rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm text-neutral-700 outline-none transition-colors focus:border-red-600"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center rounded-full border border-neutral-900 bg-neutral-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white transition-transform hover:-translate-y-1 hover:bg-red-600"
              >
                Send Message
              </button>
            </form>
          </div>
          <div className="grid gap-6">
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
                Regional offices
              </h3>
              <ul className="mt-4 grid gap-3 text-sm text-neutral-600">
                {regionalOffices.map((office) => (
                  <li key={office.name} className="rounded-2xl border border-neutral-200 bg-white p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-neutral-400">
                      {office.name}
                    </p>
                    <p className="mt-2">{office.address}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.26em] text-neutral-400">
                      {office.hours}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-neutral-500">
                Emergency
              </h3>
              <p className="mt-3 text-sm text-neutral-600">
                Dial <span className="font-semibold text-neutral-900">112</span>{" "}
                for police, <span className="font-semibold text-neutral-900">118</span>{" "}
                for fire, and <span className="font-semibold text-neutral-900">144</span>{" "}
                for medical emergencies anywhere in Switzerland.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
