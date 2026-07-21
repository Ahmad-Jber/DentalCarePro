import { NextRequest, NextResponse } from 'next/server';
import prisma from '../../../../lib/db';

// DELETE /api/dental-history/[historyId]
export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ historyId: string }> }
) {
  try {
    const { historyId } = await context.params;
    await prisma.dentalHistory.delete({ where: { id: historyId } });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('DELETE /api/dental-history/[historyId] error:', error);
    return NextResponse.json({ error: 'Failed to delete dental history entry' }, { status: 500 });
  }
}
