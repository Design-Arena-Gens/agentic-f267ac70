'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { SiteSearch } from "./SiteSearch";

export function Header() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
        <div className="container flex flex-col gap-4 px-6 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-full border border-neutral-200 bg-white px-3 py-1 text-sm font-medium uppercase tracking-[0.18em] text-red-600 shadow-[0_1px_0_0_rgba(0,0,0,0.04)]"
            >
              <span className="grid h-6 w-6 place-items-center rounded-full bg-red-600 text-white">
                +
              </span>
              Swiss Confederation
            </Link>
            <span className="hidden text-xs uppercase tracking-[0.3em] text-neutral-500 lg:block">
              Federal Information Hub
            </span>
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-between gap-4 md:justify-end">
            <nav className="flex flex-wrap items-center gap-3">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      "group relative px-2 py-1 text-sm font-medium uppercase tracking-[0.14em] transition-colors",
                      active
                        ? "text-red-600"
                        : "text-neutral-500 hover:text-neutral-900",
                    ].join(" ")}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                    <span
                      className={[
                        "absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-red-600 transition-transform duration-200",
                        active ? "scale-x-100" : "group-hover:scale-x-100",
                      ].join(" ")}
                    />
                  </Link>
                );
              })}
            </nav>
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="group flex items-center gap-2 rounded-full border border-neutral-200 px-4 py-2 text-sm font-medium uppercase tracking-[0.18em] text-neutral-600 transition-colors hover:border-red-600 hover:text-red-600"
              >
                <span className="h-[10px] w-[10px] rounded-full border border-current transition-transform group-hover:scale-110" />
                Search
              </button>
            </div>
          </div>
        </div>
      </header>
      {searchOpen ? <SiteSearch onClose={() => setSearchOpen(false)} /> : null}
    </>
  );
}
