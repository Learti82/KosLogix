import { NextRequest } from "next/server";
import { inventory } from "@/data/mock";
import { getSessionContext } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { productSchema } from "@/lib/validations";

export async function GET(request: NextRequest) {
  const session = await getSessionContext();
  const limited = rateLimit(`${session.tenantId}:inventory:get`);

  if (!limited.ok) {
    return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const query = request.nextUrl.searchParams.get("q")?.toLowerCase();
  const rows = query
    ? inventory.filter((item) => `${item.sku} ${item.name} ${item.supplier}`.toLowerCase().includes(query))
    : inventory;

  return Response.json({ tenantId: session.tenantId, rows });
}

export async function POST(request: Request) {
  const session = await getSessionContext();
  const limited = rateLimit(`${session.tenantId}:inventory:post`, 20);

  if (!limited.ok) {
    return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const payload = productSchema.safeParse(await request.json());

  if (!payload.success) {
    return Response.json({ error: "Invalid product", issues: payload.error.flatten() }, { status: 400 });
  }

  return Response.json(
    {
      tenantId: session.tenantId,
      product: payload.data,
      audit: { action: "product.created", actor: session.email },
    },
    { status: 201 },
  );
}

