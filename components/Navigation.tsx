"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '../lib/LocaleContext';
import { useFeatures } from '../lib/FeatureContext';

export default function Navigation() {
  const pathname = usePathname();
  const { t } = useLocale();
  const { features } = useFeatures();

  const links = [
    { href: '/',             label: t?.common?.dashboard || 'Dashboard' },
    { href: '/patients',     label: t?.common?.patients || 'Patients' },
  ];

  if (features.appointments) {
    links.push({ href: '/appointments', label: t?.common?.appointments || 'Appointments' });
  }

  links.push({ href: '/marketing', label: t?.common?.marketingPage || 'Marketing' });

  return (
    <nav className="nav-links">
      {links.map(link => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? 'active' : ''}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
