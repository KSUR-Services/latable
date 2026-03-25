import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";
import { verifySession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const rows = await sql`
      SELECT id, email, restaurant_name, cuisine_type, address, phone, description, tagline,
             hours, slug, published, hero_image, reservations_enabled, max_party_size,
             available_days, time_slots, plan, page_layout, nav_sections
      FROM users WHERE id = ${session.userId}
    `;

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ restaurant: rows[0] });
  } catch (error) {
    console.error("[Restaurant GET]", error);
    return NextResponse.json({ error: "Failed to load restaurant" }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const session = await verifySession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const {
      restaurant_name, cuisine_type, address, phone, description, tagline,
      hours, slug, hero_image, reservations_enabled, max_party_size,
      available_days, time_slots, page_layout, nav_sections
    } = body;

    // Validate slug uniqueness if provided
    if (slug) {
      const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
      if (cleanSlug.length < 2) {
        return NextResponse.json({ error: "Slug must be at least 2 characters" }, { status: 400 });
      }
      const existing = await sql`SELECT id FROM users WHERE slug = ${cleanSlug} AND id != ${session.userId}`;
      if (existing.length > 0) {
        return NextResponse.json({ error: "This URL is already taken" }, { status: 409 });
      }

      await sql`
        UPDATE users SET
          restaurant_name = ${restaurant_name || null},
          cuisine_type = ${cuisine_type || null},
          address = ${address || null},
          phone = ${phone || null},
          description = ${description || null},
          tagline = ${tagline || null},
          hours = ${JSON.stringify(hours || {})},
          slug = ${cleanSlug},
          hero_image = ${hero_image || null},
          reservations_enabled = ${reservations_enabled ?? false},
          max_party_size = ${max_party_size ?? 10},
          available_days = ${JSON.stringify(available_days || [])},
          time_slots = ${JSON.stringify(time_slots || [])},
          page_layout = ${page_layout || 'classic'},
          nav_sections = ${JSON.stringify(nav_sections || [])},
          updated_at = now()
        WHERE id = ${session.userId}
      `;
    } else {
      await sql`
        UPDATE users SET
          restaurant_name = ${restaurant_name || null},
          cuisine_type = ${cuisine_type || null},
          address = ${address || null},
          phone = ${phone || null},
          description = ${description || null},
          tagline = ${tagline || null},
          hours = ${JSON.stringify(hours || {})},
          hero_image = ${hero_image || null},
          reservations_enabled = ${reservations_enabled ?? false},
          max_party_size = ${max_party_size ?? 10},
          available_days = ${JSON.stringify(available_days || [])},
          time_slots = ${JSON.stringify(time_slots || [])},
          page_layout = ${page_layout || 'classic'},
          nav_sections = ${JSON.stringify(nav_sections || [])},
          updated_at = now()
        WHERE id = ${session.userId}
      `;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[Restaurant PUT]", error);
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
