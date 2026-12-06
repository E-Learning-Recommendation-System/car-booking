/**
 * Update SEO keywords for all routes based on origin-destination combinations
 * Adds: "Origin to Destination Cab Service, Taxi Booking, One Way Cab, Outstation Taxi"
 * Run: node scripts/update-route-seo-keywords.mjs
 */
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

function generateKeywords(origin, destination) {
  return [
    `${origin} to ${destination} Cab Service`,
    `${origin} to ${destination} Taxi Booking`,
    `${origin} to ${destination} One Way Cab`,
    `${origin} to ${destination} Outstation Taxi`,
    `${destination} to ${origin} Cab Service`,
    `${destination} to ${origin} Taxi Booking`,
    `${destination} to ${origin} One Way Cab`,
    `${destination} to ${origin} Outstation Taxi`,
    `${origin} to ${destination} taxi`,
    `${origin} ${destination} cab`,
    `${origin} to ${destination} cab booking`,
    `${origin} ${destination} one way taxi`,
  ].join(', ')
}

async function main() {
  console.log('Loading routes...')

  const routes = await prisma.route.findMany({
    include: {
      originCity: { select: { name: true } },
      destinationCity: { select: { name: true } },
    },
    orderBy: [
      { originCity: { name: 'asc' } },
      { destinationCity: { name: 'asc' } },
    ],
  })

  console.log(`Total routes: ${routes.length}`)

  let updated = 0
  let skipped = 0

  // Process in batches of 100
  const BATCH = 100
  for (let i = 0; i < routes.length; i += BATCH) {
    const batch = routes.slice(i, i + BATCH)

    await Promise.all(
      batch.map(async (route) => {
        const origin = route.originCity.name
        const dest = route.destinationCity.name
        const keywords = generateKeywords(origin, dest)

        await prisma.route.update({
          where: { id: route.id },
          data: { seoKeywords: keywords },
        })
        updated++
      })
    )

    process.stdout.write(`\r  Progress: ${Math.min(i + BATCH, routes.length)}/${routes.length} routes updated`)
  }

  console.log(`\n\n✅ Done!`)
  console.log(`   Routes updated: ${updated}`)
  console.log(`   Skipped: ${skipped}`)
}

main()
  .catch(e => { console.error('\n❌ Error:', e.message); process.exit(1) })
  .finally(() => prisma.$disconnect())
