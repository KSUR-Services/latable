import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { verifySession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const items = await sql`
      SELECT id, name, description, price, category, image_data, sort_order
      FROM menu_items
      WHERE user_id = ${session.userId}
      ORDER BY sort_order ASC, created_at ASC
    `;

    return NextResponse.json({ items });
  } catch (error) {
    console.error("[Menu GET]", error);
    return NextResponse.json({ error: "Failed to load menu" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, description, price, category, image_data } = await request.json();

    if (!name || !name.trim()) {
      return NextResponse.json({ error: "Name is required" }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO menu_items (user_id, name, description, price, category, image_data)
      VALUES (${session.userId}, ${name.trim()}, ${description || ""}, ${price || ""}, ${category || "Main"}, ${image_data || null})
      RETURNING id, name, description, price, category, image_data, sort_order
    `;

    return NextResponse.json({ item: result[0] }, { status: 201 });
  } catch (error) {
    console.error("[Menu POST]", error);
    return NextResponse.json({ error: "Failed to add menu item" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await request.json();
    await sql`DELETE FROM menu_items WHERE id = ${id} AND user_id = ${session.userId}`;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Menu DELETE]", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
