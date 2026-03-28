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
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: { moves: true },
      }),
      prisma.game.count(),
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
    console.error('Failed to fetch games:', error);
    return NextResponse.json(
      { error: 'Failed to fetch games' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { gameType, boardSize, player1Name, player2Name, moves } = body;

    const game = await prisma.game.create({
      data: {
        gameType,
        boardSize: boardSize || 3,
        player1Name: player1Name || 'Player 1',
        player2Name: player2Name || 'Computer',
        status: 'active',
        moves: {
          create: moves || [],
        },
      },
      include: { moves: true },
    });

    return NextResponse.json(game, { status: 201 });
  } catch (error) {
    console.error('Failed to create game:', error);
    return NextResponse.json(
      { error: 'Failed to create game' },
      { status: 500 }
    );
  }
}
