import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (body.event_type === "checkout.session.completed") {
      const { amount_cents, customer_email, stripe_session_id } = body.payment;

      console.log(
        `[La Table] Payment received: $${(amount_cents / 100).toFixed(2)} from ${customer_email} (session: ${stripe_session_id})`
      );

      // TODO: Provision the customer's restaurant website
      // - Create their account
      // - Send welcome email with login instructions
      // - Set up their subdomain
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
