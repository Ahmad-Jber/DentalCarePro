/**
 * Tests for Patient CRUD API Routes
 * These tests mock the Prisma client to test route logic in isolation.
 */

// Mock Prisma
const mockCreate = jest.fn();
const mockFindMany = jest.fn();
const mockFindUnique = jest.fn();
const mockUpdate = jest.fn();
const mockDelete = jest.fn();
const mockCount = jest.fn();

jest.mock('../lib/db', () => ({
  __esModule: true,
  default: {
    patient: {
      create: (args: any) => mockCreate(args),
      findMany: (args: any) => mockFindMany(args),
      findUnique: (args: any) => mockFindUnique(args),
      update: (args: any) => mockUpdate(args),
      delete: (args: any) => mockDelete(args),
      count: (args: any) => mockCount(args),
      groupBy: jest.fn().mockResolvedValue([]),
    },
  },
}));

// Mock next/server
jest.mock('next/server', () => {
  class NextResponse {
    body: any; status: number;
    constructor(body: any, init?: { status?: number }) {
      this.body = body;
      this.status = init?.status ?? 200;
    }
    static json(data: any, init?: { status?: number }) {
      const r = new NextResponse(JSON.stringify(data), init);
      (r as any).json = async () => data;
      return r;
    }
  }
  return { NextResponse };
});

import { GET as listPatients, POST as createPatient } from '../app/api/patients/route';
import { GET as getPatient, PUT as updatePatient, DELETE as deletePatient } from '../app/api/patients/[id]/route';

const mockPatient = {
  id: 'test-uuid-123',
  firstName: 'John',
  lastName: 'Doe',
  dateOfBirth: new Date('1990-01-15'),
  gender: 'Male',
  phone: '+1234567890',
  email: 'john.doe@example.com',
  address: '123 Main St',
  notes: 'Regular checkup needed',
  dentalHistory: 'Wisdom teeth removed 2020',
  createdAt: new Date(),
  updatedAt: new Date(),
};

function makeRequest(body?: any, params?: Record<string, string>): Request {
  return {
    json: async () => body,
    nextUrl: { searchParams: new URLSearchParams(params) },
  } as any;
}

// ── CREATE ────────────────────────────────────────────────────────────────────

describe('POST /api/patients — Create Patient', () => {
  beforeEach(() => jest.clearAllMocks());

  it('creates a patient and returns 201', async () => {
    mockCreate.mockResolvedValue(mockPatient);
    const req = makeRequest({
      firstName: 'John', lastName: 'Doe', dateOfBirth: '1990-01-15',
      gender: 'Male', phone: '+1234567890',
    });
    const res = await createPatient(req as any);
    expect(res.status).toBe(201);
    expect(mockCreate).toHaveBeenCalledTimes(1);
    const data = await (res as any).json();
    expect(data.firstName).toBe('John');
  });

  it('returns 500 on DB error', async () => {
    mockCreate.mockRejectedValue(new Error('DB Error'));
    const req = makeRequest({ firstName: 'Jane' });
    const res = await createPatient(req as any);
    expect(res.status).toBe(500);
  });
});

// ── READ LIST ─────────────────────────────────────────────────────────────────

describe('GET /api/patients — List Patients', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns a list of patients', async () => {
    mockFindMany.mockResolvedValue([mockPatient]);
    const res = await listPatients();
    expect(res.status).toBe(200);
    const data = await (res as any).json();
    expect(data).toHaveLength(1);
    expect(data[0].lastName).toBe('Doe');
  });

  it('returns empty array when no patients', async () => {
    mockFindMany.mockResolvedValue([]);
    const res = await listPatients();
    const data = await (res as any).json();
    expect(data).toEqual([]);
  });

  it('returns 500 on DB error', async () => {
    mockFindMany.mockRejectedValue(new Error('DB Error'));
    const res = await listPatients();
    expect(res.status).toBe(500);
  });
});

// ── READ SINGLE ───────────────────────────────────────────────────────────────

describe('GET /api/patients/[id] — Get Single Patient', () => {
  beforeEach(() => jest.clearAllMocks());

  it('returns the patient when found', async () => {
    mockFindUnique.mockResolvedValue(mockPatient);
    const res = await getPatient(makeRequest() as any, { params: { id: 'test-uuid-123' } });
    expect(res.status).toBe(200);
    const data = await (res as any).json();
    expect(data.id).toBe('test-uuid-123');
  });

  it('returns 404 when not found', async () => {
    mockFindUnique.mockResolvedValue(null);
    const res = await getPatient(mockRequest, { params: Promise.resolve({ id: 'non-existent' }) });
    expect(res.status).toBe(404);
  });
});

// ── UPDATE ────────────────────────────────────────────────────────────────────

describe('PUT /api/patients/[id] — Update Patient', () => {
  beforeEach(() => jest.clearAllMocks());

  it('updates and returns the patient', async () => {
    const updated = { ...mockPatient, phone: '+9876543210' };
    mockUpdate.mockResolvedValue(updated);
    const req = makeRequest({ phone: '+9876543210' });
    const res = await updatePatient(req as any, { params: Promise.resolve({ id: 'test-uuid-123' }) });
    expect(res.status).toBe(200);
    const data = await (res as any).json();
    expect(data.phone).toBe('+9876543210');
    expect(mockUpdate).toHaveBeenCalledWith(expect.objectContaining({
      where: { id: 'test-uuid-123' },
    }));
  });

  it('returns 500 on DB error', async () => {
    mockUpdate.mockRejectedValue(new Error('DB Error'));
    const res = await updatePatient(makeRequest({}) as any, { params: Promise.resolve({ id: 'x' }) });
    expect(res.status).toBe(500);
  });
});

// ── DELETE ────────────────────────────────────────────────────────────────────

describe('DELETE /api/patients/[id] — Delete Patient', () => {
  beforeEach(() => jest.clearAllMocks());
  const mockRequest = makeRequest() as any;

  it('deletes the patient and returns 204', async () => {
    mockDelete.mockResolvedValue(mockPatient);
    const res = await deletePatient(mockRequest, { params: Promise.resolve({ id: 'test-uuid-123' }) });
    expect(res.status).toBe(204);
    expect(mockDelete).toHaveBeenCalledWith({ where: { id: 'test-uuid-123' } });
  });

  it('returns 500 on DB error', async () => {
    mockDelete.mockRejectedValue(new Error('DB Error'));
    const res = await deletePatient(mockRequest, { params: Promise.resolve({ id: '1' }) });
    expect(res.status).toBe(500);
  });
});
