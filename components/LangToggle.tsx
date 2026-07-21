"use client";

import React from 'react';
import { useLocale } from '../lib/LocaleContext';

export default function LangToggle() {
  const { locale, toggleLocale } = useLocale();
  return (
    <button className="lang-toggle" onClick={toggleLocale}>
      <span className="material-symbols-outlined" style={{ verticalAlign: 'middle', marginRight: '0.25rem', fontSize: '1.2rem' }}>language</span>
      {locale === 'en' ? 'العربية' : 'English'}
    </button>
  );
}
