import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import sql from "@/lib/db";
import { createSession, getSessionCookieOptions } from "@/lib/auth";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, restaurantName } = body;

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // Check for existing user
    const existing = await sql`SELECT id, password_hash FROM users WHERE email = ${email.toLowerCase().trim()}`;

    const passwordHash = await bcrypt.hash(password, 12);
    let user;

    if (existing.length > 0) {
      // If there's a pending account from payment webhook, claim it
      if (existing[0].password_hash === "__pending__") {
        [user] = await sql`
          UPDATE users
          SET password_hash = ${passwordHash}, restaurant_name = ${restaurantName || null}, updated_at = NOW()
          WHERE email = ${email.toLowerCase().trim()}
          RETURNING id, email
        `;
      } else {
        return NextResponse.json(
          { error: "An account with this email already exists. Please sign in instead." },
          { status: 409 }
        );
      }
    } else {
      [user] = await sql`
        INSERT INTO users (email, password_hash, restaurant_name, plan)
        VALUES (${email.toLowerCase().trim()}, ${passwordHash}, ${restaurantName || null}, 'free')
        RETURNING id, email
      `;
    }

    // Create session
    const token = await createSession({ userId: user.id, email: user.email });
    const response = NextResponse.json(
      { success: true, user: { id: user.id, email: user.email } },
      { status: 201 }
    );

    response.cookies.set(getSessionCookieOptions(token));
    return response;
  } catch (error) {
    console.error("[Auth] Signup error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
