import { NextResponse } from "next/server";
import { getDeleteSessionCookieOptions } from "@/lib/auth";

export async function POST() {
  const response = NextResponse.json({ success: true });
  response.cookies.set(getDeleteSessionCookieOptions());
  return response;
}
