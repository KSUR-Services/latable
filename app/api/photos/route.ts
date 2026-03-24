import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { verifySession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const photos = await sql`
      SELECT id, photo_type, image_data, caption, sort_order
      FROM photos
      WHERE user_id = ${session.userId}
      ORDER BY sort_order ASC, created_at ASC
    `;

    return NextResponse.json({ photos });
  } catch (error) {
    console.error("[Photos GET]", error);
    return NextResponse.json({ error: "Failed to load photos" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { photo_type, image_data, caption } = await request.json();

    if (!image_data) {
      return NextResponse.json({ error: "Image data is required" }, { status: 400 });
    }

    if (image_data.length > 2800000) {
      return NextResponse.json({ error: "Image too large. Max 2MB." }, { status: 400 });
    }

    const maxOrder = await sql`
      SELECT COALESCE(MAX(sort_order), -1) as max_order FROM photos WHERE user_id = ${session.userId}
    `;

    const result = await sql`
      INSERT INTO photos (user_id, photo_type, image_data, caption, sort_order)
      VALUES (${session.userId}, ${photo_type || "dish"}, ${image_data}, ${caption || ""}, ${(maxOrder[0].max_order || 0) + 1})
      RETURNING id, photo_type, image_data, caption, sort_order
    `;

    return NextResponse.json({ photo: result[0] }, { status: 201 });
  } catch (error) {
    console.error("[Photos POST]", error);
    return NextResponse.json({ error: "Failed to upload photo" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { reorder, items } = await request.json();

    if (reorder && Array.isArray(items)) {
      for (const item of items) {
        await sql`
          UPDATE photos SET sort_order = ${item.sort_order}
          WHERE id = ${item.id} AND user_id = ${session.userId}
        `;
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  } catch (error) {
    console.error("[Photos PUT]", error);
    return NextResponse.json({ error: "Failed to reorder" }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await request.json();
    await sql`DELETE FROM photos WHERE id = ${id} AND user_id = ${session.userId}`;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Photos DELETE]", error);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
