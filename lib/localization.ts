import fs from 'fs';
import path from 'path';
import { XMLParser } from 'fast-xml-parser';

let cachedLocales: Record<string, any> = {};

export function getLocalization(lang: 'en' | 'ar') {
  if (cachedLocales[lang]) {
    return cachedLocales[lang];
  }

  const fileName = lang === 'en' ? 'DMS.xml' : 'DMS-ar.xml';
  const filePath = path.join(process.cwd(), 'locales', fileName);

  try {
    const xmlData = fs.readFileSync(filePath, 'utf8');
    const parser = new XMLParser();
    const result = parser.parse(xmlData);
    
    cachedLocales[lang] = result.localization;
    return result.localization;
  } catch (error) {
    console.error(`Error loading localization for ${lang}:`, error);
    return null;
  }
}
