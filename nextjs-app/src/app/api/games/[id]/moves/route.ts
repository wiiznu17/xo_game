import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { position, symbol, moveOrder } = body;

    const move = await prisma.move.create({
      data: {
        gameId: id,
        position,
        symbol,
        moveOrder,
      },
    });

    return NextResponse.json(move, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add move' }, { status: 500 });
  }
}
