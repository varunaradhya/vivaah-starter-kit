'use client';

import { useState } from 'react';

// Simple language selector – placeholder implementation
export default function LanguageSwitcher() {
  const [lang, setLang] = useState('en');
  const languages = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'ta', label: 'தமிழ்' },
  ];
  return (
    <div className="relative inline-block text-left">
      <select
        aria-label="Select language"
        value={lang}
        onChange={(e) => setLang(e.target.value)}
        className="rounded border border-[#d9c6ad] bg-white px-2 py-1 text-sm focus:outline-none"
      >
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
    </div>
  );
}
