import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../../../lib/db';

// GET /api/patients/[id]/dental-history
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const histories = await prisma.dentalHistory.findMany({
      where: { patientId: id },
      orderBy: { visitDate: 'desc' },
    });
    return NextResponse.json(histories);
  } catch (error) {
    console.error('GET /api/patients/[id]/dental-history error:', error);
    return NextResponse.json({ error: 'Failed to fetch dental history' }, { status: 500 });
  }
}

// POST /api/patients/[id]/dental-history
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const { visitDate, title, description, treatment } = body;

    if (!visitDate || !title?.trim()) {
      return NextResponse.json(
        { error: 'visitDate and title are required' },
        { status: 400 }
      );
    }

    const history = await prisma.dentalHistory.create({
      data: {
        patientId: id,
        visitDate: new Date(visitDate),
        title: title.trim(),
        description: description?.trim() || null,
        treatment: treatment?.trim() || null,
      },
    });

    return NextResponse.json(history, { status: 201 });
  } catch (error) {
    console.error('POST /api/patients/[id]/dental-history error:', error);
    return NextResponse.json({ error: 'Failed to create dental history entry' }, { status: 500 });
  }
}
