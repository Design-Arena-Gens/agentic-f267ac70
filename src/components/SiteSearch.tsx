'use client';

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { NAV_ITEMS } from "@/lib/navigation";

type SiteSearchProps = {
  onClose: () => void;
};

const RESOURCE_LINKS = [
  {
    title: "Federal Portal Login",
    href: "/services",
    category: "Digital Service",
  },
  {
    title: "Swiss Federal Council Agenda",
    href: "/government",
    category: "Government",
  },
  {
    title: "National Statistics Dashboard",
    href: "/laws-data",
    category: "Data",
  },
  {
    title: "Diplomatic Missions Abroad",
    href: "/contact",
    category: "Contact",
  },
];

export function SiteSearch({ onClose }: SiteSearchProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const listener = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [onClose]);

  const results = useMemo(() => {
    const normalizedQuery = query.toLowerCase().trim();
    if (!normalizedQuery) {
      return [...NAV_ITEMS, ...RESOURCE_LINKS];
    }

    return [...NAV_ITEMS, ...RESOURCE_LINKS].filter((item) => {
      const label = "label" in item ? item.label : item.title;
      const descriptor = "description" in item ? item.description : item.category;
      return (
        label.toLowerCase().includes(normalizedQuery) ||
        descriptor.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [query]);

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm">
      <div className="absolute inset-x-0 top-28 mx-auto w-full max-w-3xl rounded-3xl border border-neutral-200 bg-white shadow-2xl shadow-red-600/10">
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            Search Confederation
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400 transition-colors hover:text-red-600"
          >
            Close ✕
          </button>
        </div>
        <div className="space-y-6 px-6 py-6">
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 focus-within:border-red-600 focus-within:ring-2 focus-within:ring-red-300">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-red-600">
              ⌕
            </span>
            <input
              autoFocus
              placeholder="Type to search institutions, services, or data"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="flex-1 bg-transparent text-base font-medium text-neutral-900 outline-none"
            />
          </div>
          <ul className="grid gap-3">
            {results.map((item) => {
              if ("label" in item) {
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-4 transition-transform duration-150 hover:-translate-y-1 hover:border-red-600 hover:shadow-lg hover:shadow-red-500/10"
                    >
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-neutral-600 group-hover:text-red-600">
                          {item.label}
                        </p>
                        <p className="text-sm text-neutral-500">
                          {item.description}
                        </p>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400 group-hover:text-red-600">
                        Page ↗
                      </span>
                    </Link>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-4 transition-transform duration-150 hover:-translate-y-1 hover:border-red-600 hover:bg-white hover:shadow-lg hover:shadow-red-500/10"
                  >
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.26em] text-neutral-600 group-hover:text-red-600">
                        {item.category}
                      </p>
                      <p className="text-sm text-neutral-500">
                        {item.title}
                      </p>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400 group-hover:text-red-600">
                      Resource ↗
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
