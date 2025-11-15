import { NextResponse } from "next/server";

/**
 * Health check for uptime probes.
 */
export const GET = () => {
  return NextResponse.json({ status: "ok" }, { status: 200 });
};
