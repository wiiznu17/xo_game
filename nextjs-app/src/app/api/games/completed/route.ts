import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    const [games, total] = await Promise.all([
      prisma.game.findMany({
        where: { status: 'finished' },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { moves: true },
      }),
      prisma.game.count({
        where: { status: 'finished' },
      }),
    ]);

    return NextResponse.json({
      games,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        page,
        limit,
      },
    });
  } catch (error) {
    console.error('Failed to fetch completed games:', error);
    return NextResponse.json(
      { error: 'Failed to fetch completed games' },
      { status: 500 }
    );
  }
}
