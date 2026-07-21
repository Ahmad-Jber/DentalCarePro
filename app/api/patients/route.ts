import { NextResponse } from 'next/server';
import prisma from '@/lib/db';

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const search = url.searchParams.get('search') || '';

    const whereClause = search ? {
      OR: [
        { firstName: { contains: search } },
        { lastName: { contains: search } },
        { phone: { contains: search } },
        { code: { contains: search } },
      ]
    } : {};

    const patients = await prisma.patient.findMany({
      where: whereClause,
      orderBy: { createdAt: 'desc' },
      take: 50, // Limit results for the dropdown performance
    });
    return NextResponse.json(patients);
  } catch (error) {
    console.error('Error fetching patients:', error);
    return NextResponse.json({ error: 'Failed to fetch patients' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Convert date string to Date object
    if (data.dateOfBirth) {
      data.dateOfBirth = new Date(data.dateOfBirth);
    }
    
    // Generate sequential patient code
    const lastPatient = await prisma.patient.findFirst({
      orderBy: { createdAt: 'desc' },
      select: { code: true }
    });
    
    let nextNum = 1001;
    if (lastPatient && lastPatient.code) {
      const parts = lastPatient.code.split('-');
      if (parts.length === 2 && !isNaN(Number(parts[1]))) {
        nextNum = Number(parts[1]) + 1;
      }
    }
    const code = `PT-${nextNum}`;
    
    const newPatient = await prisma.patient.create({
      data: { ...data, code },
    });
    
    return NextResponse.json(newPatient, { status: 201 });
  } catch (error) {
    console.error('Error creating patient:', error);
    return NextResponse.json({ error: 'Failed to create patient' }, { status: 500 });
  }
}
