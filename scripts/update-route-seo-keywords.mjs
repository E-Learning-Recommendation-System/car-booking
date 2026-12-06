/**
 * Add 4 new SEO keyword phrases to each route WITHOUT removing existing keywords.
 * New phrases added: "[Origin] to [Destination] Cab Service/Taxi Booking/One Way Cab/Outstation Taxi"
 * Existing seoKeywords are preserved — new ones are appended (duplicates skipped).
 * Run: node scripts/update-route-seo-keywords.mjs
 */
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

function newPhrases(origin, destination) {
  return [
    `${origin} to ${destination} Cab Service`,
    `${origin} to ${destination} Taxi Booking`,
    `${origin} to ${destination} One Way Cab`,
    `${origin} to ${destination} Outstation Taxi`,
  ]
}

function mergeKeywords(existing, toAdd) {
  // Split existing into individual trimmed phrases
  const existingSet = new Set(
    (existing || '')
      .split(',')
      .map(k => k.trim())
      .filter(Boolean)
  )

  // Add new phrases only if not already present
  for (const phrase of toAdd) {
    existingSet.add(phrase)
  }

  return [...existingSet].join(', ')
}

async function main() {
  console.log('Loading all routes...')

  const routes = await prisma.route.findMany({
    select: {
      id: true,
      seoKeywords: true,
      originCity: { select: { name: true } },
      destinationCity: { select: { name: true } },
    },
    orderBy: [
      { originCity: { name: 'asc' } },
      { destinationCity: { name: 'asc' } },
    ],
  })

  console.log(`Total routes found: ${routes.length}`)
  console.log('Merging and updating SEO keywords...\n')

  let updated = 0
  let alreadyHad = 0

  // Process in batches of 100
  const BATCH = 100
  for (let i = 0; i < routes.length; i += BATCH) {
    const batch = routes.slice(i, i + BATCH)

    await Promise.all(
      batch.map(async (route) => {
        const origin = route.originCity.name
        const dest = route.destinationCity.name
        const toAdd = newPhrases(origin, dest)
        const merged = mergeKeywords(route.seoKeywords, toAdd)

        // Only write to DB if something actually changed
        if (merged === (route.seoKeywords || '').trim()) {
          alreadyHad++
          return
        }

        await prisma.route.update({
          where: { id: route.id },
          data: { seoKeywords: merged },
        })
        updated++
      })
    )

    process.stdout.write(`\r  Progress: ${Math.min(i + BATCH, routes.length)}/${routes.length} routes processed`)
  }

  console.log(`\n\n✅ Done!`)
  console.log(`   Routes updated (new keywords added): ${updated}`)
  console.log(`   Routes already had all 4 phrases:   ${alreadyHad}`)
  console.log(`\n   Example merged keywords for Ahmedabad → Surat:`)
  console.log(`   ${mergeKeywords('Ahmedabad to Surat Cab, Ahmedabad Surat taxi', newPhrases('Ahmedabad', 'Surat'))}`)
}

main()
  .catch(e => { console.error('\n❌ Error:', e.message); process.exit(1) })
  .finally(() => prisma.$disconnect())
