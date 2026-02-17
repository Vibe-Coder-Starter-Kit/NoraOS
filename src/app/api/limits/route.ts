import { NextResponse } from "next/server";

// ============================================================
// Device Limits API - Scaffold for Android app integration
// The companion Android app will call these endpoints to:
// - Fetch current device limits and schedules
// - Report usage time back to the dashboard
// - Receive lock/unlock commands
// ============================================================

export async function GET() {
  return NextResponse.json({
    message: "Device limits API endpoint ready",
    status: "scaffold",
    note: "Android companion app will integrate with this endpoint.",
    endpoints: {
      "GET /api/limits": "Fetch all device limits",
      "POST /api/limits": "Create a new device limit",
      "PUT /api/limits/:id": "Update a device limit",
      "POST /api/limits/:id/report": "Report usage from device",
      "POST /api/limits/:id/lock": "Lock an app on device",
      "POST /api/limits/:id/unlock": "Unlock an app on device",
    },
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  return NextResponse.json({
    message: "Device limit creation endpoint ready",
    received: body,
    status: "scaffold",
  });
}
