import { NextResponse } from "next/server";

// ============================================================
// Parent Feedback API - Scaffold for future backend
// ============================================================

export async function GET() {
  return NextResponse.json({
    message: "Feedback API endpoint ready",
    status: "scaffold",
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    message: "Feedback submission endpoint ready",
    received: body,
    status: "scaffold",
  });
}
