import { alerts } from "@/data/mock";
import { getSessionContext } from "@/lib/auth";

export async function GET() {
  const session = await getSessionContext();

  return Response.json({
    tenantId: session.tenantId,
    notifications: alerts.map((alert, index) => ({
      id: `alert-${index + 1}`,
      ...alert,
      channel: index % 2 === 0 ? "IN_APP" : "EMAIL",
      readAt: null,
    })),
  });
}

export async function POST(request: Request) {
  const session = await getSessionContext();
  const body = await request.json();

  return Response.json(
    {
      id: crypto.randomUUID(),
      tenantId: session.tenantId,
      title: body.title,
      body: body.body,
      channel: body.channel ?? "IN_APP",
      severity: body.severity ?? "info",
      createdBy: session.email,
    },
    { status: 201 },
  );
}

