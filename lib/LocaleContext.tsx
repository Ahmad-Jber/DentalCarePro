"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Locale = 'en' | 'ar';

interface LocaleContextType {
  locale: Locale;
  t: Record<string, any>;
  toggleLocale: () => void;
}

const LocaleContext = createContext<LocaleContextType>({
  locale: 'en',
  t: {},
  toggleLocale: () => {},
});

async function fetchLocaleStrings(lang: Locale): Promise<Record<string, any>> {
  const res = await fetch(`/api/locales?lang=${lang}`);
  if (!res.ok) return {};
  return res.json();
}

async function fetchSavedLanguage(): Promise<Locale> {
  try {
    const res = await fetch('/api/settings');
    if (!res.ok) return 'en';
    const data = await res.json();
    if (data.language === 'ar' || data.language === 'en') return data.language;
  } catch {
    // fall through to default
  }
  return 'en';
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');
  const [t, setT] = useState<Record<string, any>>({});
  // null = still loading, true = fully ready
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Fire BOTH requests simultaneously so we never render with the wrong language
    fetchSavedLanguage().then(savedLang => {
      // Now fetch the locale strings for that language
      fetchLocaleStrings(savedLang).then(strings => {
        setLocale(savedLang);
        setT(strings);
        setReady(true);
      });
    });
  }, []);

  const toggleLocale = () => {
    setLocale(prev => {
      const newLocale = prev === 'en' ? 'ar' : 'en';
      // Load new locale strings and persist to database simultaneously
      fetchLocaleStrings(newLocale).then(setT);
      fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: 'language', value: newLocale }),
      }).catch(console.error);
      return newLocale;
    });
  };

  // Block ALL rendering until both the saved language and its strings are loaded.
  // This completely prevents any flash of the wrong/default language.
  if (!ready) {
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--bg-primary, #0d1b2a)',
          zIndex: 9999,
        }}
      >
        <div style={{ textAlign: 'center', color: 'var(--text-muted, #5a7fa8)' }}>
          <div style={{ marginBottom: '0.75rem' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '3rem', color: 'var(--primary)', animation: 'pulse 1.5s infinite' }}>dentistry</span>
          </div>
          <div
            style={{
              width: 40,
              height: 40,
              border: '3px solid rgba(0,150,199,0.2)',
              borderTop: '3px solid #0096c7',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite',
              margin: '0 auto',
            }}
          />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    );
  }

  return (
    <LocaleContext.Provider value={{ locale, t, toggleLocale }}>
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
