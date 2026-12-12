import { prisma } from './prisma'

function toNum(d: unknown): number | null {
  if (d == null) return null
  return Number(String(d))
}

/* ──────────────────────────────────────────────────────────────────────────
 * DISTANCE-WISE FARE SLABS (per vehicle type)
 * ──────────────────────────────────────────────────────────────────────────
 * Each slab defines:  minKm, maxKm, minFare, maxFare
 * When distanceKm falls in a slab → use that slab's fare range.
 * Beyond the last slab → fall back to perKmRate × distance calculation.
 * ────────────────────────────────────────────────────────────────────────── */

export interface FareSlab {
  minKm: number
  maxKm: number
  minFare: number
  maxFare: number
}

export const VEHICLE_FARE_SLABS: Record<string, FareSlab[]> = {
  // Swift Dzire / Swift Desire (sedan)
  'swift': [
    { minKm: 50, maxKm: 99,  minFare: 1100, maxFare: 1700 },
  ],
  // Ertiga (6-seater MPV)
  'ertiga': [
    { minKm: 50, maxKm: 99,  minFare: 1500, maxFare: 2200 },
  ],
  // Kia Carens (6-seater)
  'kia': [
    { minKm: 50, maxKm: 99,  minFare: 2100, maxFare: 3300 },
  ],
  'carens': [
    { minKm: 50, maxKm: 99,  minFare: 2100, maxFare: 3300 },
  ],
  // Innova Crysta / Innova
  'innova': [
    { minKm: 50, maxKm: 99,  minFare: 3000, maxFare: 4500 },
  ],
  'crysta': [
    { minKm: 50, maxKm: 99,  minFare: 3000, maxFare: 4500 },
  ],
}

/**
 * Looks up a fare slab for a given vehicle name and distance.
 * Vehicle name is matched by keyword (case-insensitive).
 * Returns null if no slab matches.
 */
export function getSlabFare(
  vehicleName: string,
  distanceKm: number,
): { minFare: number; maxFare: number } | null {
  const nameLower = vehicleName.toLowerCase()

  // Find which vehicle group this name belongs to
  let slabs: FareSlab[] | null = null
  for (const [keyword, s] of Object.entries(VEHICLE_FARE_SLABS)) {
    if (nameLower.includes(keyword)) {
      slabs = s
      break
    }
  }
  if (!slabs) return null

  // Find matching distance slab
  for (const slab of slabs) {
    if (distanceKm >= slab.minKm && distanceKm <= slab.maxKm) {
      return { minFare: slab.minFare, maxFare: slab.maxFare }
    }
  }
  return null
}

/* ──────────────────────────────────────────────────────────────────────────
 * DISTANCE-WISE EXTRA CHARGE SLABS
 * ──────────────────────────────────────────────────────────────────────────
 * Below 100 KM  → ₹0 extra charge
 * From 100 KM   → apply the applicable slab
 * Between slabs → use the NEXT (higher) applicable slab
 * ────────────────────────────────────────────────────────────────────────── */
export const EXTRA_CHARGE_SLABS: { km: number; charge: number }[] = [
  { km: 100, charge: 1000 },
  { km: 125, charge: 1500 },
  { km: 150, charge: 2000 },
  { km: 200, charge: 2500 },
  { km: 250, charge: 2700 },
  { km: 300, charge: 3000 },
  { km: 350, charge: 3300 },
  { km: 400, charge: 3600 },
  { km: 450, charge: 4000 },
  { km: 500, charge: 4500 },
  { km: 550, charge: 5000 },
  { km: 600, charge: 6000 },
  { km: 700, charge: 6500 },
  { km: 800, charge: 7000 },
  { km: 900, charge: 8000 },
  { km: 1000, charge: 9000 },
  { km: 1100, charge: 10000 },
]

/**
 * Returns the applicable extra charge for a given distance.
 * - Below 100 KM → ₹0
 * - Otherwise    → the charge of the first slab whose KM >= distance
 *                  (i.e. the next higher slab for in-between distances)
 * - Beyond 1100 KM → the highest slab (₹10,000)
 */
export function getExtraCharge(distanceKm: number): number {
  if (!Number.isFinite(distanceKm) || distanceKm < 100) return 0
  for (const slab of EXTRA_CHARGE_SLABS) {
    if (distanceKm <= slab.km) return slab.charge
  }
  return EXTRA_CHARGE_SLABS[EXTRA_CHARGE_SLABS.length - 1].charge
}

export interface FareEstimate {
  vehicleId: number
  vehicleName: string
  perKmRate: number
  /** Minimum Fare = Total Distance × Selected Car Per KM Rate */
  minimumFare: number | null
  /** Maximum Fare = Minimum Fare + Applicable Extra Charge */
  maximumFare: number | null
  /** Distance-wise extra charge (added to minimum fare to get maximum) */
  extraCharge: number | null
  distanceKm: number | null
}

/**
 * Calculates the fare range for every active vehicle on a given route.
 *
 * Formula:
 *   Minimum Fare = distanceKm × vehicle.perKmRate
 *   Extra Charge = getExtraCharge(distanceKm)
 *   Maximum Fare = Minimum Fare + Extra Charge
 *
 * Pass `knownDistanceKm` to skip the route DB re-fetch when the caller
 * already has the route data (saves one sequential DB round-trip).
 */
export async function getFareEstimates(
  routeId: number,
  knownDistanceKm?: number | null,
): Promise<FareEstimate[]> {
  // If caller already knows the distance, skip the route re-fetch entirely.
  let distanceKm: number | null = knownDistanceKm !== undefined ? knownDistanceKm : null

  if (distanceKm === null) {
    const route = await prisma.route.findUnique({ where: { id: routeId } })
    if (!route) return []
    distanceKm = toNum(route.distanceKm)
  }

  const vehicles = await prisma.vehicle.findMany({
    where: { isActive: true },
    orderBy: { displayOrder: 'asc' },
  })

  return vehicles.map((vehicle) => {
    const perKmRate = toNum(vehicle.perKmRate) ?? 0

    if (distanceKm !== null && distanceKm > 0) {
      // 1. Check if a fixed slab applies for this vehicle + distance
      const slab = getSlabFare(vehicle.name, distanceKm)
      if (slab) {
        return {
          vehicleId: vehicle.id,
          vehicleName: vehicle.name,
          perKmRate,
          minimumFare: slab.minFare,
          maximumFare: slab.maxFare,
          extraCharge: slab.maxFare - slab.minFare,
          distanceKm,
        }
      }

      // 2. Fallback: perKmRate × distance + extra charge slab
      const minimumFare = Math.ceil(distanceKm * perKmRate)
      const extraCharge = getExtraCharge(distanceKm)
      const maximumFare = minimumFare + extraCharge
      return {
        vehicleId: vehicle.id,
        vehicleName: vehicle.name,
        perKmRate,
        minimumFare,
        maximumFare,
        extraCharge,
        distanceKm,
      }
    }

    return {
      vehicleId: vehicle.id,
      vehicleName: vehicle.name,
      perKmRate,
      minimumFare: null,
      maximumFare: null,
      extraCharge: null,
      distanceKm: null,
    }
  })
}
