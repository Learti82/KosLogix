import type { z } from "zod";
import type { optimizeRouteSchema } from "@/lib/validations";

type OptimizeInput = z.infer<typeof optimizeRouteSchema>;
type Stop = OptimizeInput["stops"][number];

function distanceKm(a: { latitude: number; longitude: number }, b: { latitude: number; longitude: number }) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const earthRadius = 6371;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const lat1 = toRad(a.latitude);
  const lat2 = toRad(b.latitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * earthRadius * Math.asin(Math.sqrt(h));
}

function routeDistance(origin: OptimizeInput["origin"], stops: Stop[]) {
  if (stops.length === 0) return 0;
  let total = distanceKm(origin, stops[0]);
  for (let index = 0; index < stops.length - 1; index += 1) {
    total += distanceKm(stops[index], stops[index + 1]);
  }
  total += distanceKm(stops[stops.length - 1], origin);
  return total;
}

function twoOpt(origin: OptimizeInput["origin"], stops: Stop[]) {
  let best = [...stops];
  let improved = true;

  while (improved) {
    improved = false;
    for (let i = 1; i < best.length - 1; i += 1) {
      for (let k = i + 1; k < best.length; k += 1) {
        const candidate = [...best.slice(0, i), ...best.slice(i, k + 1).reverse(), ...best.slice(k + 1)];
        if (routeDistance(origin, candidate) < routeDistance(origin, best)) {
          best = candidate;
          improved = true;
        }
      }
    }
  }

  return best;
}

export function optimizeRoutes(input: OptimizeInput) {
  const sortedStops = [...input.stops].sort((a, b) => a.priority - b.priority);
  const vehicleLoads = input.vehicles.map((vehicle) => ({
    vehicle,
    stops: [] as Stop[],
    loadKg: 0,
  }));

  for (const stop of sortedStops) {
    const candidate = vehicleLoads
      .filter((route) => route.loadKg + stop.demandKg <= route.vehicle.capacityKg)
      .sort((a, b) => a.loadKg - b.loadKg)[0];

    if (candidate) {
      candidate.stops.push(stop);
      candidate.loadKg += stop.demandKg;
    }
  }

  return vehicleLoads
    .filter((route) => route.stops.length > 0)
    .map((route) => {
      const orderedStops = twoOpt(input.origin, route.stops);
      const totalDistanceKm = routeDistance(input.origin, orderedStops);
      const fuelLiters = (totalDistanceKm * route.vehicle.avgFuelLPer100) / 100;

      return {
        vehicleId: route.vehicle.id,
        vehicleName: route.vehicle.name,
        loadKg: route.loadKg,
        totalDistanceKm: Number(totalDistanceKm.toFixed(1)),
        estimatedMinutes: Math.round((totalDistanceKm / 52) * 60 + orderedStops.length * 14),
        fuelLiters: Number(fuelLiters.toFixed(1)),
        co2Kg: Number((fuelLiters * 2.68).toFixed(1)),
        stops: orderedStops.map((stop, index) => ({
          ...stop,
          sequence: index + 1,
        })),
      };
    });
}

