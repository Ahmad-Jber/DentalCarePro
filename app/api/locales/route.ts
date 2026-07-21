import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { XMLParser } from 'fast-xml-parser';

export async function GET(req: NextRequest) {
  const lang = req.nextUrl.searchParams.get('lang') || 'en';
  const fileName = lang === 'ar' ? 'DMS-ar.xml' : 'DMS.xml';
  const filePath = path.join(process.cwd(), 'locales', fileName);

  try {
    const xml = fs.readFileSync(filePath, 'utf8');
    const parser = new XMLParser();
    const result = parser.parse(xml);
    return NextResponse.json(result.localization ?? {});
  } catch {
    return NextResponse.json({ error: 'Localization file not found' }, { status: 404 });
  }
}
