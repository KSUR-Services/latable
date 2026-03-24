import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const { email, locale, source } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }

    await sql`
      INSERT INTO email_captures (email, locale, source)
      VALUES (${email.toLowerCase().trim()}, ${locale || "en"}, ${source || "popup"})
    `;

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("[Email Capture]", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
