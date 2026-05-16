import { auth, currentUser } from "@clerk/nextjs/server";

export type Role =
  | "ADMIN"
  | "SUPPLY_CHAIN_MANAGER"
  | "LOGISTICS_MANAGER"
  | "DRIVER"
  | "VIEWER";

const roleAccess: Record<Role, Role[]> = {
  ADMIN: ["ADMIN", "SUPPLY_CHAIN_MANAGER", "LOGISTICS_MANAGER", "DRIVER", "VIEWER"],
  SUPPLY_CHAIN_MANAGER: ["SUPPLY_CHAIN_MANAGER", "VIEWER"],
  LOGISTICS_MANAGER: ["LOGISTICS_MANAGER", "DRIVER", "VIEWER"],
  DRIVER: ["DRIVER"],
  VIEWER: ["VIEWER"],
};

export function canAccess(role: Role, required: Role) {
  return roleAccess[role]?.includes(required) ?? false;
}

export async function getSessionContext() {
  try {
    const session = await auth();
    const user = await currentUser();
    const orgId = session.orgId ?? "org_viva_fresh_demo";

    return {
      clerkUserId: session.userId ?? "demo-user",
      tenantId: orgId,
      role: ((session.sessionClaims?.metadata as { role?: Role } | undefined)?.role ??
        "ADMIN") as Role,
      email: user?.primaryEmailAddress?.emailAddress ?? "admin@koslogix.com",
      name: user?.fullName ?? "Arta Krasniqi",
    };
  } catch {
    return {
      clerkUserId: "demo-user",
      tenantId: "org_viva_fresh_demo",
      role: "ADMIN" as Role,
      email: "admin@koslogix.com",
      name: "Arta Krasniqi",
    };
  }
}

