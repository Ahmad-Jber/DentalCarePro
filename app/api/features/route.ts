import { NextResponse } from 'next/server';
import prisma from '@/prisma.config';

const DEFAULT_FEATURES = {
  appointments: true,
  dentalHistory: true,
  registration: true,
  deletion: true,
  analytics: true,
  multilang: true,
};

export async function GET() {
  try {
    const settings = await prisma.setting.findMany({
      where: { key: { startsWith: 'feature_' } }
    });

    const features = { ...DEFAULT_FEATURES };

    settings.forEach(setting => {
      const featureKey = setting.key.replace('feature_', '') as keyof typeof DEFAULT_FEATURES;
      if (featureKey in features) {
        features[featureKey] = setting.value === 'true';
      }
    });

    return NextResponse.json(features);
  } catch (error) {
    console.error('Failed to fetch features:', error);
    return NextResponse.json(DEFAULT_FEATURES, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const updates = await req.json();
    
    // updates should be an object like { appointments: true, dentalHistory: false }
    const updatePromises = Object.entries(updates).map(([key, value]) => {
      return prisma.setting.upsert({
        where: { key: `feature_${key}` },
        update: { value: String(value) },
        create: { key: `feature_${key}`, value: String(value) }
      });
    });

    await prisma.$transaction(updatePromises);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to update features:', error);
    return NextResponse.json({ error: 'Failed to update features' }, { status: 500 });
  }
}
