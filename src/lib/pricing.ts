import { prisma } from './prisma'

function toNum(d: unknown): number | null {
  if (d == null) return null
  return Number(String(d))
}

/**
 * Distance-wise Extra Charge Slabs.
 * Below 100 km → ₹0 extra charge.
 * For distances between slabs, the next higher slab applies.
 */
const EXTRA_CHARGE_SLABS: Array<{ upToKm: number; charge: number }> = [
  { upToKm: 100,  charge: 1000 },
  { upToKm: 125,  charge: 1500 },
  { upToKm: 150,  charge: 2000 },
  { upToKm: 200,  charge: 2500 },
  { upToKm: 250,  charge: 2700 },
  { upToKm: 300,  charge: 3000 },
  { upToKm: 350,  charge: 3300 },
  { upToKm: 400,  charge: 3600 },
  { upToKm: 450,  charge: 4000 },
  { upToKm: 500,  charge: 4500 },
  { upToKm: 550,  charge: 5000 },
  { upToKm: 600,  charge: 6000 },
  { upToKm: 700,  charge: 6500 },
  { upToKm: 800,  charge: 7000 },
  { upToKm: 900,  charge: 8000 },
  { upToKm: 1000, charge: 9000 },
  { upToKm: 1100, charge: 10000 },
]

/**
 * Returns the extra charge for a given distance.
 * Below 100 km → 0. Above 1100 km → 10000 (highest slab).
 */
export function getExtraCharge(distanceKm: number): number {
  if (distanceKm < 100) return 0
  for (const slab of EXTRA_CHARGE_SLABS) {
    if (distanceKm <= slab.upToKm) return slab.charge
  }
  // Beyond the last slab, apply the highest charge
  return EXTRA_CHARGE_SLABS[EXTRA_CHARGE_SLABS.length - 1].charge
}

export interface FareEstimate {
  vehicleId: number
  vehicleName: string
  /** Minimum fare = basic calculated fare (not shown publicly) */
  oneWayFare: number | null
  /** Maximum fare = basic fare + extra charge (not shown publicly) */
  maxFare: number | null
  roundTripFare: number | null
  source: 'route-override' | 'calculated' | 'unknown'
  distanceKm: number | null
}

export async function getFareEstimates(routeId: number): Promise<FareEstimate[]> {
  const route = await prisma.route.findUnique({
    where: { id: routeId },
    include: { priceOverrides: true },
  })
  if (!route) return []

  const vehicles = await prisma.vehicle.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' },
  })

  const distanceKm = toNum(route.distanceKm)
  const extraCharge = distanceKm !== null ? getExtraCharge(distanceKm) : 0

  return vehicles.map((vehicle) => {
    const override = route.priceOverrides.find((p) => p.vehicleId === vehicle.id)

    if (override) {
      const baseFare = toNum(override.oneWayFare)
      return {
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        oneWayFare: baseFare,
        maxFare: baseFare !== null ? baseFare + extraCharge : null,
        roundTripFare: toNum(override.roundTrip),
        source: 'route-override' as const,
        distanceKm,
      }
    }

    if (distanceKm !== null) {
      const perKmRate = toNum(vehicle.perKmRate)!
      const minimumFare = toNum(vehicle.minimumFare)!
      const minimumBillableKm = toNum(vehicle.minimumBillableKm)
      const billableKm =
        minimumBillableKm ? Math.max(distanceKm, minimumBillableKm) : distanceKm
      const baseFare = Math.ceil(Math.max(billableKm * perKmRate, minimumFare))
      const multiplier = toNum(vehicle.roundTripRateMultiplier) ?? 1.9
      return {
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        oneWayFare: baseFare,
        maxFare: baseFare + extraCharge,
        roundTripFare: Math.ceil(baseFare * multiplier),
        source: 'calculated' as const,
        distanceKm,
      }
    }

    return {
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      oneWayFare: null,
      maxFare: null,
      roundTripFare: null,
      source: 'unknown' as const,
      distanceKm: null,
    }
  })
}
