import Stripe from "stripe";

function getStripe() {
  const secret = process.env.STRIPE_SECRET_KEY;
  if (!secret) return null;
  return new Stripe(secret);
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const rawBody = await request.text();

  if (!stripe || !signature || !webhookSecret) {
    return Response.json({ received: true, mode: "demo" });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Invalid signature" }, { status: 400 });
  }

  return Response.json({ received: true, type: event.type });
}

