/**
 * Comprehensive Localization Integration & Key Parity Tests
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

function getAllKeys(obj: any, prefix = ''): string[] {
  let keys: string[] = [];
  for (const k of Object.keys(obj)) {
    const keyPath = prefix ? `${prefix}.${k}` : k;
    if (typeof obj[k] === 'object' && obj[k] !== null) {
      keys = keys.concat(getAllKeys(obj[k], keyPath));
    } else {
      keys.push(keyPath);
    }
  }
  return keys;
}

describe('Localization — DMS.xml (English)', () => {
  let t: any;
  beforeAll(() => { t = parseXmlLocale('en'); });

  it('loads without error', () => { expect(t).toBeDefined(); });
  it('has appName', () => { expect(t.appName).toBeTruthy(); });
  it('has common section', () => {
    expect(t.common).toBeDefined();
    expect(t.common.dashboard).toBe('Dashboard');
    expect(t.common.patients).toBe('Patients');
    expect(t.common.appointments).toBe('Appointments');
    expect(t.common.noResultsFound).toBe('No results found');
  });
  it('has dashboard section', () => {
    expect(t.dashboard).toBeDefined();
    expect(t.dashboard.title).toBeTruthy();
    expect(t.dashboard.totalPatients).toBeTruthy();
    expect(t.dashboard.addPatient).toBeTruthy();
  });
  it('has patientForm section', () => {
    expect(t.patientForm).toBeDefined();
    expect(t.patientForm.firstName).toBeTruthy();
    expect(t.patientForm.firstNameRequired).toBeTruthy();
    expect(t.patientForm.notes).toBeTruthy();
    expect(t.patientForm.dentalHistory).toBeTruthy();
  });
  it('has patientDetail section', () => {
    expect(t.patientDetail).toBeDefined();
    expect(t.patientDetail.personalInfo).toBeTruthy();
  });
  it('has appointmentForm section', () => {
    expect(t.appointmentForm).toBeDefined();
    expect(t.appointmentForm.createTitle).toBeTruthy();
    expect(t.appointmentForm.titleRequired).toBeTruthy();
  });
  it('has appointments section', () => {
    expect(t.appointments).toBeDefined();
    expect(t.appointments.title).toBeTruthy();
  });
  it('has tableHeaders section', () => { expect(t.tableHeaders).toBeDefined(); });
  it('has actions section', () => {
    expect(t.actions).toBeDefined();
    expect(t.actions.delete).toBeTruthy();
    expect(t.actions.confirmDelete).toBeTruthy();
  });
});

describe('Localization — DMS-ar.xml (Arabic)', () => {
  let t: any;
  beforeAll(() => { t = parseXmlLocale('ar'); });

  it('loads without error', () => { expect(t).toBeDefined(); });
  it('has appName in Arabic', () => { expect(t.appName).toBeTruthy(); });
  it('has Arabic characters in appName', () => {
    expect(/[\u0600-\u06FF]/.test(t.appName)).toBe(true);
  });
  it('has common section in Arabic', () => {
    expect(t.common.dashboard).toBe('لوحة القيادة');
    expect(t.common.patients).toBe('المرضى');
    expect(t.common.appointments).toBe('المواعيد');
    expect(t.common.noResultsFound).toBe('لا يوجد نتائج');
  });
});

describe('Localization — Key Parity & Symmetry', () => {
  it('has 100% key parity between English and Arabic files', () => {
    const en = parseXmlLocale('en');
    const ar = parseXmlLocale('ar');

    const enKeys = getAllKeys(en).sort();
    const arKeys = getAllKeys(ar).sort();

    expect(enKeys).toEqual(arKeys);
  });
});
