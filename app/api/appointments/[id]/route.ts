import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../../lib/db';

// GET /api/appointments/[id]
export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        patient: { select: { id: true, firstName: true, lastName: true, phone: true } },
      },
    });
    if (!appointment) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(appointment);
  } catch (error) {
    console.error('GET /api/appointments/[id] error:', error);
    return NextResponse.json({ error: 'Failed to fetch appointment' }, { status: 500 });
  }
}

// PUT /api/appointments/[id]
export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = await req.json();
    const { patientId, title, date, duration, status, notes } = body;

    const appointment = await prisma.appointment.update({
      where: { id },
      data: {
        ...(patientId && { patientId }),
        ...(title && { title }),
        ...(date && { date: new Date(date) }),
        ...(duration !== undefined && { duration: Number(duration) }),
        ...(status && { status }),
        notes: notes ?? null,
      },
      include: {
        patient: { select: { id: true, firstName: true, lastName: true } },
      },
    });

    return NextResponse.json(appointment);
  } catch (error) {
    console.error('PUT /api/appointments/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update appointment' }, { status: 500 });
  }
}

// DELETE /api/appointments/[id]
export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await prisma.appointment.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('DELETE /api/appointments/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete appointment' }, { status: 500 });
  }
}
