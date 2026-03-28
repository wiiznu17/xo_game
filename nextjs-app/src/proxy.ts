import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Simple in-memory rate limiting (Note: in serverless environments, this state resets per instance)
// For true distributed rate limiting, consider @upstash/ratelimit
const rateLimitMap = new Map<string, { count: number, resetTime: number }>();

export default function proxy(request: NextRequest) {
  // Only apply to API routes
  if (request.nextUrl.pathname.startsWith('/api')) {
    const ip = request.headers.get('x-forwarded-for') ?? '127.0.0.1';
    const now = Date.now();
    const windowMs = 60 * 1000; // 1 minute
    const maxRequests = 100; // 100 requests per minute

    let rateInfo = rateLimitMap.get(ip);
    
    if (!rateInfo || now > rateInfo.resetTime) {
      rateInfo = { count: 0, resetTime: now + windowMs };
    }

    if (rateInfo.count >= maxRequests) {
      return new NextResponse(
        JSON.stringify({ error: 'Too many requests' }),
        { status: 429, headers: { 'Content-Type': 'application/json' } }
      );
    }

    rateInfo.count++;
    rateLimitMap.set(ip, rateInfo);
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
