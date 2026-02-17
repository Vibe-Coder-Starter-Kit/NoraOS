import { NextResponse } from "next/server";

// ============================================================
// Rewards API - Scaffold for future backend integration
// ============================================================

export async function GET() {
  return NextResponse.json({
    message: "Rewards API endpoint ready",
    status: "scaffold",
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    message: "Reward creation endpoint ready",
    received: body,
    status: "scaffold",
  });
}
