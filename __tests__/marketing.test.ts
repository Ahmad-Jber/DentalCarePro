/**
 * Marketing Page Test Cases
 * Tests for the DentalCare Pro marketing landing page functionality
 */

import path from 'path';
import fs from 'fs';

function parseXmlLocale(lang: 'en' | 'ar') {
  const { XMLParser } = require('fast-xml-parser');
  const fileName = lang === 'en' ? 'DMS.xml' : 'DMS-ar.xml';
  const filePath = path.join(process.cwd(), 'locales', fileName);
  const xml = fs.readFileSync(filePath, 'utf8');
  const parser = new XMLParser();
  return parser.parse(xml).localization;
}

describe('Marketing Page — Localization Keys', () => {
  const en = parseXmlLocale('en');
  const ar = parseXmlLocale('ar');

  test('English locale should have marketingPage key in common section', () => {
    expect(en.common.marketingPage).toBeDefined();
    expect(en.common.marketingPage).toBe('Marketing');
  });

  test('Arabic locale should have marketingPage key in common section', () => {
    expect(ar.common.marketingPage).toBeDefined();
    expect(ar.common.marketingPage).toBe('التسويق');
  });

  test('marketingPage key should be unique and not duplicated', () => {
    // Verify it exists only in common section
    const enKeys = Object.keys(en.common);
    const marketingKeyCount = enKeys.filter(k => k === 'marketingPage').length;
    expect(marketingKeyCount).toBe(1);
  });
});

describe('Marketing Page — File Structure', () => {
  test('Marketing page component file should exist', () => {
    const pagePath = path.join(process.cwd(), 'app', 'marketing', 'page.tsx');
    expect(fs.existsSync(pagePath)).toBe(true);
  });

  test('Marketing page should be a client component', () => {
    const pagePath = path.join(process.cwd(), 'app', 'marketing', 'page.tsx');
    const content = fs.readFileSync(pagePath, 'utf8');
    expect(content.startsWith('"use client"')).toBe(true);
  });

  test('Marketing hero image should exist in public directory', () => {
    const imagePath = path.join(process.cwd(), 'public', 'marketing-hero.jpg');
    expect(fs.existsSync(imagePath)).toBe(true);
  });

  test('Marketing social image should exist in public directory', () => {
    const imagePath = path.join(process.cwd(), 'public', 'marketing-social.jpg');
    expect(fs.existsSync(imagePath)).toBe(true);
  });

  test('Marketing features image should exist in public directory', () => {
    const imagePath = path.join(process.cwd(), 'public', 'marketing-features.jpg');
    expect(fs.existsSync(imagePath)).toBe(true);
  });
});

describe('Marketing Page — Content Validation', () => {
  let pageContent: string;

  beforeAll(() => {
    const pagePath = path.join(process.cwd(), 'app', 'marketing', 'page.tsx');
    pageContent = fs.readFileSync(pagePath, 'utf8');
  });

  test('Marketing page should contain Arabic marketing texts', () => {
    expect(pageContent).toContain('النظام الأذكى لإدارة عيادات الأسنان');
    expect(pageContent).toContain('إدارة ذكية للمرضى');
    expect(pageContent).toContain('جدولة مواعيد احترافية');
  });

  test('Marketing page should contain English marketing texts', () => {
    expect(pageContent).toContain('The Smartest Dental Clinic Management System');
    expect(pageContent).toContain('Smart Patient Management');
    expect(pageContent).toContain('Professional Appointment Scheduling');
  });

  test('Marketing page should contain social media post content', () => {
    expect(pageContent).toContain('#DentalCarePro');
    expect(pageContent).toContain('postContent');
  });

  test('Marketing page should have pricing section', () => {
    expect(pageContent).toContain('planBasicTitle');
    expect(pageContent).toContain('planProTitle');
    expect(pageContent).toContain('planClinicTitle');
  });

  test('Marketing page should have testimonials section', () => {
    expect(pageContent).toContain('testimonial1Text');
    expect(pageContent).toContain('testimonial2Text');
    expect(pageContent).toContain('testimonial3Text');
  });

  test('Marketing page should have social sharing buttons', () => {
    expect(pageContent).toContain('facebook');
    expect(pageContent).toContain('twitter');
    expect(pageContent).toContain('linkedin');
    expect(pageContent).toContain('whatsapp');
  });

  test('Marketing page should support RTL direction', () => {
    expect(pageContent).toContain("dir={isRtl ? 'rtl' : 'ltr'}");
  });

  test('Marketing page should have copy-to-clipboard functionality', () => {
    expect(pageContent).toContain('handleCopyPost');
    expect(pageContent).toContain('navigator.clipboard.writeText');
  });
});

describe('Marketing Page — Navigation Integration', () => {
  test('Navigation component should include marketing link', () => {
    const navPath = path.join(process.cwd(), 'components', 'Navigation.tsx');
    const navContent = fs.readFileSync(navPath, 'utf8');
    expect(navContent).toContain('/marketing');
    expect(navContent).toContain('marketingPage');
  });
});
