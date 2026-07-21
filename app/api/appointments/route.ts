import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../lib/db';

// GET /api/appointments — list all appointments with patient info
export async function GET() {
  try {
    const appointments = await prisma.appointment.findMany({
      include: {
        patient: {
          select: { id: true, firstName: true, lastName: true, phone: true },
        },
      },
      orderBy: { date: 'asc' },
    });
    return NextResponse.json(appointments);
  } catch (error) {
    console.error('GET /api/appointments error:', error);
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
  }
}

// POST /api/appointments — create a new appointment
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { patientId, title, date, duration, status, notes } = body;

    const appointment = await prisma.appointment.create({
      data: {
        patientId,
        title,
        date: new Date(date),
        duration: duration ? Number(duration) : 30,
        status: status || 'Scheduled',
        notes: notes || null,
      },
      include: {
        patient: {
          select: { id: true, firstName: true, lastName: true },
        },
      },
    });

    return NextResponse.json(appointment, { status: 201 });
  } catch (error) {
    console.error('POST /api/appointments error:', error);
    return NextResponse.json({ error: 'Failed to create appointment' }, { status: 500 });
  }
}
