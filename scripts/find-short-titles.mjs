import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // Find routes with seoTitle set in DB that are under 30 chars
  const routes = await prisma.route.findMany({
    where: {
      seoTitle: { not: null },
    },
    select: {
      id: true,
      slug: true,
      seoTitle: true,
      originCity: { select: { name: true } },
      destinationCity: { select: { name: true } },
    },
  })

  const short = routes.filter(r => (r.seoTitle?.trim().length ?? 0) < 30)
  console.log(`Total routes with seoTitle: ${routes.length}`)
  console.log(`Routes with title under 30 chars: ${short.length}`)
  for (const r of short) {
    console.log(`  [${r.id}] "${r.seoTitle}" (${r.seoTitle?.length} chars) — ${r.originCity.name} → ${r.destinationCity.name}`)
  }
}

main().catch(e => console.error(e.message)).finally(() => prisma.$disconnect())
