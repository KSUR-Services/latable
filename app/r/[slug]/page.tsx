import sql from "@/lib/db";
import { notFound } from "next/navigation";
import RestaurantPageClient from "./client";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const users = await sql`
    SELECT restaurant_name, cuisine_type, description, tagline
    FROM users WHERE slug = ${slug} AND published = true
  `;
  if (users.length === 0) return { title: "Restaurant Not Found" };
  const r = users[0];
  return {
    title: `${r.restaurant_name} - ${r.cuisine_type || "Restaurant"}`,
    description: r.tagline || r.description || `Visit ${r.restaurant_name}`,
    openGraph: {
      title: `${r.restaurant_name} - ${r.cuisine_type || "Restaurant"}`,
      description: r.tagline || r.description || `Visit ${r.restaurant_name}`,
    },
  };
}

export default async function RestaurantPage({ params }: Props) {
  const { slug } = await params;

  const users = await sql`
    SELECT id, restaurant_name, cuisine_type, address, phone, description, tagline,
           hours, slug, hero_image, reservations_enabled, max_party_size,
           available_days, time_slots, page_layout, nav_sections
    FROM users WHERE slug = ${slug} AND published = true
  `;

  if (users.length === 0) notFound();

  const restaurant = users[0];

  // Safely parse JSONB fields that may have been double-encoded as strings
  const safeArray = (val: unknown): string[] => {
    if (Array.isArray(val)) return val;
    if (typeof val === "string") { try { const p = JSON.parse(val); if (Array.isArray(p)) return p; } catch {} }
    return [];
  };
  const safeObject = (val: unknown): Record<string, unknown> => {
    if (val && typeof val === "object" && !Array.isArray(val)) return val as Record<string, unknown>;
    if (typeof val === "string") { try { const p = JSON.parse(val); if (p && typeof p === "object") return p; } catch {} }
    return {};
  };

  const menuItems = await sql`
    SELECT id, name, description, price, category, image_data, sort_order
    FROM menu_items WHERE user_id = ${restaurant.id}
    ORDER BY sort_order ASC, created_at ASC
  `;

  const photos = await sql`
    SELECT id, image_data, caption, sort_order
    FROM photos WHERE user_id = ${restaurant.id}
    ORDER BY sort_order ASC, created_at ASC
  `;

  return (
    <RestaurantPageClient
      restaurant={{
        name: restaurant.restaurant_name,
        cuisine_type: restaurant.cuisine_type,
        address: restaurant.address,
        phone: restaurant.phone,
        description: restaurant.description,
        tagline: restaurant.tagline,
        hours: safeObject(restaurant.hours) as Record<string, { open: string; close: string; closed?: boolean }>,
        slug: restaurant.slug,
        hero_image: restaurant.hero_image,
        reservations_enabled: restaurant.reservations_enabled,
        max_party_size: restaurant.max_party_size || 10,
        available_days: safeArray(restaurant.available_days),
        time_slots: safeArray(restaurant.time_slots),
        page_layout: restaurant.page_layout || "classic",
        nav_sections: (Array.isArray(restaurant.nav_sections) ? restaurant.nav_sections : []) as { id: string; label_en: string; label_fr: string; active: boolean }[],
      }}
      menuItems={menuItems.map((i: Record<string, unknown>) => ({
        id: i.id as number,
        name: i.name as string,
        description: i.description as string,
        price: i.price as string,
        category: i.category as string,
        image_data: i.image_data as string | null,
      }))}
      photos={photos.map((p: Record<string, unknown>) => ({
        id: p.id as number,
        image_data: p.image_data as string,
        caption: p.caption as string,
      }))}
    />
  );
}
