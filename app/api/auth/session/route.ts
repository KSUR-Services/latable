import { NextResponse } from "next/server";
import { verifySession } from "@/lib/auth";
import sql from "@/lib/db";

export async function GET() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const [user] = await sql`
      SELECT id, email, restaurant_name, plan, created_at FROM users WHERE id = ${session.userId}
    `;

    if (!user) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        restaurantName: user.restaurant_name,
        plan: user.plan,
        createdAt: user.created_at,
      },
    });
  } catch {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
