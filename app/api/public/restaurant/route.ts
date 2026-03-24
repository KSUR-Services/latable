import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const slug = request.nextUrl.searchParams.get("slug");
    if (!slug) {
      return NextResponse.json({ error: "Slug is required" }, { status: 400 });
    }

    const users = await sql`
      SELECT id, restaurant_name, cuisine_type, address, phone, description, tagline,
             hours, slug, hero_image, reservations_enabled, max_party_size,
             available_days, time_slots
      FROM users
      WHERE slug = ${slug} AND published = true
    `;

    if (users.length === 0) {
      return NextResponse.json({ error: "Restaurant not found" }, { status: 404 });
    }

    const restaurant = users[0];

    const menuItems = await sql`
      SELECT id, name, description, price, category, image_data, sort_order
      FROM menu_items WHERE user_id = ${restaurant.id}
      ORDER BY sort_order ASC, created_at ASC
    `;

    const photos = await sql`
      SELECT id, photo_type, image_data, caption, sort_order
      FROM photos WHERE user_id = ${restaurant.id}
      ORDER BY sort_order ASC, created_at ASC
    `;

    return NextResponse.json({
      restaurant: {
        name: restaurant.restaurant_name,
        cuisine_type: restaurant.cuisine_type,
        address: restaurant.address,
        phone: restaurant.phone,
        description: restaurant.description,
        tagline: restaurant.tagline,
        hours: restaurant.hours,
        slug: restaurant.slug,
        hero_image: restaurant.hero_image,
        reservations_enabled: restaurant.reservations_enabled,
        max_party_size: restaurant.max_party_size,
        available_days: restaurant.available_days,
        time_slots: restaurant.time_slots,
      },
      menu_items: menuItems,
      photos,
    });
  } catch (error) {
    console.error("[Public Restaurant GET]", error);
    return NextResponse.json({ error: "Failed to load restaurant" }, { status: 500 });
  }
}
