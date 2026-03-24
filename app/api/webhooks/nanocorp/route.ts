import { NextRequest, NextResponse } from "next/server";
import sql from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    console.log(`[La Table] Webhook received: ${body.event_type}`);

    if (body.event_type === "checkout.session.completed") {
      const payment = body.payment;
      if (!payment || !payment.customer_email) {
        console.error("[La Table] Webhook missing payment data:", JSON.stringify(body));
        return NextResponse.json({ error: "Missing payment data" }, { status: 400 });
      }

      const { amount_cents, customer_email, stripe_session_id } = payment;
      const email = customer_email.toLowerCase().trim();

      console.log(
        `[La Table] Payment received: $${(amount_cents / 100).toFixed(2)} from ${email} (session: ${stripe_session_id})`
      );

      // Upgrade existing user to pro, or note the payment for later signup
      const existing = await sql`SELECT id, plan FROM users WHERE email = ${email}`;

      if (existing.length > 0) {
        await sql`
          UPDATE users
          SET plan = 'pro', stripe_session_id = ${stripe_session_id}, updated_at = NOW()
          WHERE email = ${email}
        `;
        console.log(`[La Table] Upgraded ${email} to Pro plan (was: ${existing[0].plan})`);
      } else {
        // Store payment info so when they sign up, we can auto-upgrade them
        await sql`
          INSERT INTO users (email, password_hash, plan, stripe_session_id)
          VALUES (${email}, '__pending__', 'pro', ${stripe_session_id})
          ON CONFLICT (email) DO UPDATE SET plan = 'pro', stripe_session_id = ${stripe_session_id}, updated_at = NOW()
        `;
        console.log(`[La Table] Created pending Pro account for ${email}`);
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("[La Table] Webhook error:", error);
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
  }
}
