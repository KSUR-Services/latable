import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.event_type === "checkout.session.completed") {
      const { amount_cents, customer_email, stripe_session_id } = body.payment;

      console.log(
        `[La Table] Payment received: $${(amount_cents / 100).toFixed(2)} from ${customer_email} (session: ${stripe_session_id})`
      );

      // Upgrade existing user to pro, or note the payment for later signup
      const existing = await sql`SELECT id FROM users WHERE email = ${customer_email.toLowerCase().trim()}`;

      if (existing.length > 0) {
        await sql`
          UPDATE users
          SET plan = 'pro', stripe_session_id = ${stripe_session_id}, updated_at = NOW()
          WHERE email = ${customer_email.toLowerCase().trim()}
        `;
        console.log(`[La Table] Upgraded ${customer_email} to Pro plan`);
      } else {
        // Store payment info so when they sign up, we can auto-upgrade them
        // For now, create a placeholder row they'll claim on signup
        await sql`
          INSERT INTO users (email, password_hash, plan, stripe_session_id)
          VALUES (${customer_email.toLowerCase().trim()}, '__pending__', 'pro', ${stripe_session_id})
          ON CONFLICT (email) DO UPDATE SET plan = 'pro', stripe_session_id = ${stripe_session_id}, updated_at = NOW()
        `;
        console.log(`[La Table] Created pending Pro account for ${customer_email}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
