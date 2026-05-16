import Stripe from "stripe";
import { getSessionContext } from "@/lib/auth";

function getStripe() {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return null;
  return new Stripe(secret);
}

export async function POST(request: Request) {
  const session = await getSessionContext();
  const stripe = getStripe();
  const { plan = "pro" } = await request.json().catch(() => ({ plan: "pro" }));

  if (!stripe) {
    return Response.json({
      mode: "demo",
      url: `/settings?billing=${plan}`,
      message: "Set STRIPE_SECRET_KEY and STRIPE_PRICE_PRO/ENTERPRISE to enable Checkout.",
    });
  }

  const price =
    plan === "enterprise" ? process.env.STRIPE_PRICE_ENTERPRISE : process.env.STRIPE_PRICE_PRO;

  if (!price) {
    return Response.json({ error: "Missing Stripe price id" }, { status: 500 });
  }

  const checkout = await stripe.checkout.sessions.create({
    mode: "subscription",
    line_items: [{ price, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?billing=success`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/settings?billing=cancelled`,
    client_reference_id: session.tenantId,
    customer_email: session.email,
    metadata: { tenantId: session.tenantId, plan },
  });

  return Response.json({ url: checkout.url });
}

