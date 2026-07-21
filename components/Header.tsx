"use client";

import React from 'react';
import Link from 'next/link';
import Navigation from './Navigation';
import LangToggle from './LangToggle';
import { useLocale } from '../lib/LocaleContext';
import { useFeatures } from '../lib/FeatureContext';

export default function Header() {
  const { t } = useLocale();
  const { features } = useFeatures();

  return (
    <header className="topbar">
      <Link href="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <div className="logo" style={{ cursor: 'pointer' }}>
          <div className="logo-icon">
            <span className="material-symbols-outlined" style={{ fontSize: '1.4rem' }}>dentistry</span>
          </div>
          {t?.appName || 'DentalCare Pro'}
        </div>
      </Link>
      <Navigation />
      {features.multilang && (
        <div className="topbar-right">
          <LangToggle />
        </div>
      )}
    </header>
  );
}
