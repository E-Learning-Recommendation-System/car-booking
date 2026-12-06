import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

// New per-km rates and passenger capacity from user input
const UPDATES = [
  { nameMatch: 'swift',   perKmRate: 11, passengerCapacity: 4 },
  { nameMatch: 'ertiga',  perKmRate: 13, passengerCapacity: 6 },
  { nameMatch: 'carens',  perKmRate: 16, passengerCapacity: 6 },
  { nameMatch: 'innova crysta', perKmRate: 20, passengerCapacity: 6 },
  { nameMatch: 'innova',  perKmRate: 18, passengerCapacity: 6 },
]

async function main() {
  const vehicles = await prisma.vehicle.findMany({ orderBy: { displayOrder: 'asc' } })
  console.log('\nCurrent vehicles:')
  vehicles.forEach(v => console.log(`  [${v.id}] ${v.name} — ₹${v.perKmRate}/km, ${v.passengerCapacity} seats`))

  console.log('\nApplying updates...')
  for (const upd of UPDATES) {
    // Find by name match (case-insensitive, partial)
    const match = vehicles.find(v => v.name.toLowerCase().includes(upd.nameMatch))
    if (!match) { console.log(`  ⚠️  No vehicle found for "${upd.nameMatch}" — skipping`); continue }

    await prisma.vehicle.update({
      where: { id: match.id },
      data: { perKmRate: upd.perKmRate, passengerCapacity: upd.passengerCapacity },
    })
    console.log(`  ✅ ${match.name}: ₹${match.perKmRate} → ₹${upd.perKmRate}/km, seats ${match.passengerCapacity} → ${upd.passengerCapacity}`)
  }

  console.log('\nUpdated vehicles:')
  const updated = await prisma.vehicle.findMany({ orderBy: { displayOrder: 'asc' } })
  updated.forEach(v => console.log(`  [${v.id}] ${v.name} — ₹${v.perKmRate}/km, ${v.passengerCapacity} seats`))
  console.log('\n✅ Done! Fares will recalculate automatically on next route page load.')
}

main()
  .catch(e => { console.error('Error:', e.message); process.exit(1) })
  .finally(() => prisma.$disconnect())
