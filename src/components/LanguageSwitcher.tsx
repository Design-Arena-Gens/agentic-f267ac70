'use client';

import { useState } from "react";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "de", label: "Deutsch" },
  { code: "fr", label: "Français" },
  { code: "it", label: "Italiano" },
  { code: "rm", label: "Rumantsch" },
];

export function LanguageSwitcher() {
  const [language, setLanguage] = useState("en");

  return (
    <label className="flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-neutral-600 transition-colors hover:border-red-600 hover:text-red-600">
      Lang
      <select
        className="min-w-[90px] bg-transparent text-[0.8rem] font-medium uppercase tracking-[0.18em] text-neutral-800 outline-none"
        value={language}
        onChange={(event) => setLanguage(event.target.value)}
        aria-label="Select language"
      >
        {LANGUAGES.map((languageOption) => (
          <option key={languageOption.code} value={languageOption.code}>
            {languageOption.label}
          </option>
        ))}
      </select>
    </label>
  );
}
