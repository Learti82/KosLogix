import { z } from "zod";

export const productSchema = z.object({
  sku: z.string().min(2),
  name: z.string().min(2),
  category: z.string().min(2),
  supplierId: z.string().optional(),
  cost: z.coerce.number().nonnegative(),
  price: z.coerce.number().nonnegative(),
  reorderPoint: z.coerce.number().int().nonnegative(),
  reorderQuantity: z.coerce.number().int().positive(),
  importLeadDays: z.coerce.number().int().positive(),
});

export const optimizeRouteSchema = z.object({
  origin: z.object({
    name: z.string(),
    latitude: z.number(),
    longitude: z.number(),
  }),
  vehicles: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        capacityKg: z.number().positive(),
        avgFuelLPer100: z.number().positive(),
      }),
    )
    .min(1),
  stops: z
    .array(
      z.object({
        id: z.string(),
        customerName: z.string(),
        city: z.string(),
        address: z.string(),
        latitude: z.number(),
        longitude: z.number(),
        demandKg: z.number().positive(),
        priority: z.number().int().min(1).max(5).default(3),
        windowStart: z.string().optional(),
        windowEnd: z.string().optional(),
      }),
    )
    .min(1),
});

