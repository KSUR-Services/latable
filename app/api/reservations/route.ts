import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { verifySession } from "@/lib/auth";

// Public: create a reservation (no auth needed)
export async function POST(request: NextRequest) {
  try {
    const { restaurant_slug, guest_name, guest_email, guest_phone, party_size, reservation_date, reservation_time, notes } = await request.json();

    if (!guest_name || !reservation_date || !reservation_time) {
      return NextResponse.json({ error: "Name, date, and time are required" }, { status: 400 });
    }

    // Find restaurant by slug
    const users = await sql`
      SELECT id, reservations_enabled, max_party_size, available_days, time_slots
      FROM users WHERE slug = ${restaurant_slug} AND published = true
    `;
    if (users.length === 0) {
      return NextResponse.json({ error: "Restaurant not found" }, { status: 404 });
    }

    const restaurant = users[0];
    if (!restaurant.reservations_enabled) {
      return NextResponse.json({ error: "Reservations are not enabled" }, { status: 400 });
    }

    if (party_size > restaurant.max_party_size) {
      return NextResponse.json({ error: `Maximum party size is ${restaurant.max_party_size}` }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO reservations (restaurant_user_id, guest_name, guest_email, guest_phone, party_size, reservation_date, reservation_time, notes)
      VALUES (${restaurant.id}, ${guest_name}, ${guest_email || null}, ${guest_phone || null}, ${party_size || 2}, ${reservation_date}, ${reservation_time}, ${notes || null})
      RETURNING id
    `;

    return NextResponse.json({ success: true, id: result[0].id }, { status: 201 });
  } catch (error) {
    console.error("[Reservations POST]", error);
    return NextResponse.json({ error: "Failed to create reservation" }, { status: 500 });
  }
}

// Dashboard: get reservations for restaurant owner
export async function GET() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const reservations = await sql`
      SELECT id, guest_name, guest_email, guest_phone, party_size, reservation_date, reservation_time, notes, status, created_at
      FROM reservations
      WHERE restaurant_user_id = ${session.userId}
      ORDER BY reservation_date DESC, reservation_time DESC
      LIMIT 100
    `;

    return NextResponse.json({ reservations });
  } catch (error) {
    console.error("[Reservations GET]", error);
    return NextResponse.json({ error: "Failed to load reservations" }, { status: 500 });
  }
}

// Dashboard: update reservation status
export async function PUT(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, status } = await request.json();
    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 });
    }

    const validStatuses = ["pending", "confirmed", "cancelled"];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    await sql`
      UPDATE reservations SET status = ${status}
      WHERE id = ${id} AND restaurant_user_id = ${session.userId}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Reservations PUT]", error);
    return NextResponse.json({ error: "Failed to update reservation" }, { status: 500 });
  }
}
