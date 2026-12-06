import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
  // DB total size
  const sizeResult = await prisma.$queryRaw`
    SELECT 
      pg_size_pretty(pg_database_size(current_database())) as db_size,
      pg_database_size(current_database()) as bytes
  `
  console.log('=== DATABASE SIZE ===')
  console.log('Size:', sizeResult[0].db_size)
  const mb = (Number(sizeResult[0].bytes) / 1024 / 1024).toFixed(2)
  const gb = (Number(sizeResult[0].bytes) / 1024 / 1024 / 1024).toFixed(4)
  console.log(`MB: ${mb} MB`)
  console.log(`GB: ${gb} GB`)
  console.log(`Neon free limit: 512 MB (0.5 GB)`)
  console.log(`Your mentioned limit: 10 GB`)

  // Table sizes
  const tables = await prisma.$queryRaw`
    SELECT 
      relname as table_name,
      pg_size_pretty(pg_total_relation_size(relid)) as total_size,
      pg_total_relation_size(relid) as bytes
    FROM pg_catalog.pg_statio_user_tables
    ORDER BY pg_total_relation_size(relid) DESC
    LIMIT 10
  `
  console.log('\n=== TOP 10 TABLES BY SIZE ===')
  for (const t of tables) {
    console.log(`  ${t.table_name}: ${t.total_size}`)
  }

  // Route count
  const routeCount = await prisma.route.count()
  console.log(`\n=== ROUTE COUNT ===`)
  console.log(`Total routes: ${routeCount}`)

  // Keywords already set?
  const withKeywords = await prisma.route.count({ where: { seoKeywords: { not: null } } })
  const withoutKeywords = await prisma.route.count({ where: { seoKeywords: null } })
  console.log(`\n=== SEO KEYWORDS STATUS ===`)
  console.log(`Routes WITH seoKeywords: ${withKeywords}`)
  console.log(`Routes WITHOUT seoKeywords: ${withoutKeywords}`)
  
  // Sample existing keywords
  const sample = await prisma.route.findFirst({
    where: { seoKeywords: { not: null } },
    select: { seoKeywords: true, originCity: { select: { name: true } }, destinationCity: { select: { name: true } } }
  })
  if (sample) {
    console.log(`\nSample route: ${sample.originCity.name} → ${sample.destinationCity.name}`)
    console.log(`Keywords: ${sample.seoKeywords}`)
  }
}

main()
  .catch(e => console.error('Error:', e.message))
  .finally(() => prisma.$disconnect())
