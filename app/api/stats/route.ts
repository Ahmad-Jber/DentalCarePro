import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET() {
  try {
    const total = await prisma.patient.count();

    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const newThisWeek = await prisma.patient.count({
      where: { createdAt: { gte: startOfWeek } },
    });

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const newThisMonth = await prisma.patient.count({
      where: { createdAt: { gte: startOfMonth } },
    });

    // Monthly registrations for the last 6 months
    const monthlyData: { month: string; count: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const next = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
      const count = await prisma.patient.count({
        where: { createdAt: { gte: d, lt: next } },
      });
      monthlyData.push({
        month: d.toLocaleString('default', { month: 'short' }),
        count,
      });
    }

    // Gender distribution
    const genderGroups = await prisma.patient.groupBy({
      by: ['gender'],
      _count: { gender: true },
    });
    const genderData = genderGroups.map(g => ({ name: g.gender, value: g._count.gender }));

    return NextResponse.json({ total, newThisWeek, newThisMonth, monthlyData, genderData });
  } catch (error) {
    console.error('Stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
