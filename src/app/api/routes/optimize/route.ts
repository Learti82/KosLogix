import { getSessionContext } from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";
import { optimizeRoutes } from "@/lib/route-optimizer";
import { optimizeRouteSchema } from "@/lib/validations";

export async function POST(request: Request) {
  const session = await getSessionContext();
  const limited = rateLimit(`${session.tenantId}:route-optimize`, 30);

  if (!limited.ok) {
    return Response.json({ error: "Rate limit exceeded" }, { status: 429 });
  }

  const payload = optimizeRouteSchema.safeParse(await request.json());

  if (!payload.success) {
    return Response.json({ error: "Invalid route request", issues: payload.error.flatten() }, { status: 400 });
  }

  const routes = optimizeRoutes(payload.data);

  return Response.json({
    tenantId: session.tenantId,
    algorithm: "greedy-capacity-assignment + 2-opt sequencing",
    generatedAt: new Date().toISOString(),
    routes,
  });
}

