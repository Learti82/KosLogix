import { PrismaClient, TenantPlan, UserRole } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const tenant = await prisma.tenant.upsert({
    where: { slug: "viva-fresh-kosova" },
    update: {},
    create: {
      name: "Viva Fresh Kosova",
      slug: "viva-fresh-kosova",
      country: "Kosovo",
      baseCurrency: "EUR",
      locale: "sq",
      plan: TenantPlan.PRO,
      clerkOrganizationId: "org_viva_fresh_demo",
    },
  });

  await prisma.user.upsert({
    where: { clerkUserId: "demo-admin" },
    update: {},
    create: {
      tenantId: tenant.id,
      clerkUserId: "demo-admin",
      email: "admin@koslogix.com",
      name: "Arta Krasniqi",
      role: UserRole.ADMIN,
    },
  });

  const supplier = await prisma.supplier.create({
    data: {
      tenantId: tenant.id,
      name: "Port of Durrës Import",
      country: "Albania",
      contactName: "Gentian Hoxha",
      email: "imports@durres.example",
      phone: "+355 69 000 000",
      leadTimeDays: 9,
      incoterms: "DAP Kosovo",
      reliability: 0.91,
    },
  });

  const warehouse = await prisma.warehouse.create({
    data: {
      tenantId: tenant.id,
      name: "Pristina Distribution Center",
      type: "DC",
      city: "Pristina",
      address: "Industrial Zone, Fushë Kosovë",
      latitude: 42.6629,
      longitude: 21.1655,
    },
  });

  const product = await prisma.product.create({
    data: {
      tenantId: tenant.id,
      supplierId: supplier.id,
      sku: "FRU-BAN-18",
      name: "Banana 18kg Box",
      category: "Fresh",
      unit: "box",
      cost: 17.5,
      price: 23.9,
      reorderPoint: 420,
      reorderQuantity: 620,
      shelfLifeDays: 10,
      importLeadDays: 8,
    },
  });

  await prisma.inventoryItem.create({
    data: {
      tenantId: tenant.id,
      productId: product.id,
      warehouseId: warehouse.id,
      batchNumber: "DUR-2026-05-18",
      expiresAt: new Date("2026-05-24T00:00:00.000Z"),
      quantity: 260,
      reserved: 88,
    },
  });

  await prisma.vehicle.createMany({
    data: [
      {
        tenantId: tenant.id,
        plateNumber: "01-123-AA",
        name: "Mercedes Atego 12t",
        capacityKg: 4200,
        capacityM3: 38,
        fuelType: "diesel",
        avgFuelLPer100: 18.5,
        homeCity: "Pristina",
        restrictions: ["city-center"],
      },
      {
        tenantId: tenant.id,
        plateNumber: "04-441-KS",
        name: "Iveco Daily Cold",
        capacityKg: 1800,
        capacityM3: 18,
        fuelType: "diesel",
        avgFuelLPer100: 12.7,
        homeCity: "Prizren",
        restrictions: ["cold-chain"],
      },
    ],
    skipDuplicates: true,
  });

  await prisma.notification.createMany({
    data: [
      {
        tenantId: tenant.id,
        title: "Low stock: Devolli oil 1L",
        body: "Mitrovica DC has 1.6 days of cover. Suggested reorder: 1,200 cases.",
        severity: "critical",
      },
      {
        tenantId: tenant.id,
        title: "Durrës shipment delayed",
        body: "Container MSCU-48219 moved from ETA May 18 to May 20 at Morinë customs.",
        severity: "warning",
      },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

