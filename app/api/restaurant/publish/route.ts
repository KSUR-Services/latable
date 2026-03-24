import { NextResponse } from "next/server";
import sql from "@/lib/db";
import { verifySession } from "@/lib/auth";

export async function POST() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check user has required info
    const rows = await sql`
      SELECT restaurant_name, slug FROM users WHERE id = ${session.userId}
    `;
    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const user = rows[0];
    if (!user.restaurant_name) {
      return NextResponse.json({ error: "Please set your restaurant name first" }, { status: 400 });
    }

    // Auto-generate slug if not set
    let slug = user.slug;
    if (!slug) {
      slug = user.restaurant_name
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "")
        .substring(0, 80);

      // Ensure unique
      const existing = await sql`SELECT id FROM users WHERE slug = ${slug} AND id != ${session.userId}`;
      if (existing.length > 0) {
        slug = `${slug}-${session.userId}`;
      }

      await sql`UPDATE users SET slug = ${slug} WHERE id = ${session.userId}`;
    }

    await sql`UPDATE users SET published = true, updated_at = now() WHERE id = ${session.userId}`;

    return NextResponse.json({ success: true, slug });
  } catch (error) {
    console.error("[Publish POST]", error);
    return NextResponse.json({ error: "Failed to publish" }, { status: 500 });
  }
}

export async function DELETE() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await sql`UPDATE users SET published = false, updated_at = now() WHERE id = ${session.userId}`;
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Unpublish DELETE]", error);
    return NextResponse.json({ error: "Failed to unpublish" }, { status: 500 });
  }
}
