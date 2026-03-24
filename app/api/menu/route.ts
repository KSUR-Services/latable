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

    // Get max sort_order for category
    const maxOrder = await sql`
      SELECT COALESCE(MAX(sort_order), -1) as max_order FROM menu_items
      WHERE user_id = ${session.userId} AND category = ${category || "Main"}
    `;

    const result = await sql`
      INSERT INTO menu_items (user_id, name, description, price, category, image_data, sort_order)
      VALUES (${session.userId}, ${name.trim()}, ${description || ""}, ${price || ""}, ${category || "Main"}, ${image_data || null}, ${(maxOrder[0].max_order || 0) + 1})
      RETURNING id, name, description, price, category, image_data, sort_order
    `;

    return NextResponse.json({ item: result[0] }, { status: 201 });
  } catch (error) {
    console.error("[Menu POST]", error);
    return NextResponse.json({ error: "Failed to add menu item" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // Reorder endpoint
    if (body.reorder && Array.isArray(body.items)) {
      for (const item of body.items) {
        await sql`
          UPDATE menu_items SET sort_order = ${item.sort_order}
          WHERE id = ${item.id} AND user_id = ${session.userId}
        `;
      }
      return NextResponse.json({ success: true });
    }

    // Edit single item
    const { id, name, description, price, category, image_data } = body;
    if (!id || !name?.trim()) {
      return NextResponse.json({ error: "ID and name are required" }, { status: 400 });
    }

    const result = await sql`
      UPDATE menu_items SET
        name = ${name.trim()},
        description = ${description || ""},
        price = ${price || ""},
        category = ${category || "Main"},
        image_data = ${image_data === undefined ? sql`image_data` : image_data},
        updated_at = now()
      WHERE id = ${id} AND user_id = ${session.userId}
      RETURNING id, name, description, price, category, image_data, sort_order
    `;

    if (result.length === 0) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    return NextResponse.json({ item: result[0] });
  } catch (error) {
    console.error("[Menu PUT]", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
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
