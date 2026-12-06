/**
 * GET /api/admin/db-status?secret=radhe2024
 * Returns DB size, table sizes, route count, and SEO keyword status.
 */

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

const SECRET = process.env.SEO_UPDATE_SECRET || 'radhe2024'

export async function GET(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  if (secret !== SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // DB size
    const sizeResult = await prisma.$queryRaw<{ db_size: string; bytes: bigint }[]>`
      SELECT 
        pg_size_pretty(pg_database_size(current_database())) as db_size,
        pg_database_size(current_database()) as bytes
    `
    const bytes = Number(sizeResult[0].bytes)
    const mb = (bytes / 1024 / 1024).toFixed(2)
    const gb = (bytes / 1024 / 1024 / 1024).toFixed(4)

    // Table sizes
    const tables = await prisma.$queryRaw<{ table_name: string; total_size: string }[]>`
      SELECT 
        relname as table_name,
        pg_size_pretty(pg_total_relation_size(relid)) as total_size,
        pg_total_relation_size(relid) as size_bytes
      FROM pg_catalog.pg_statio_user_tables
      ORDER BY pg_total_relation_size(relid) DESC
      LIMIT 10
    `

    // Route count
    const totalRoutes = await prisma.route.count()
    const withKeywords = await prisma.route.count({ where: { seoKeywords: { not: null } } })
    const withoutKeywords = totalRoutes - withKeywords

    // Sample keyword
    const sample = await prisma.route.findFirst({
      where: { seoKeywords: { not: null } },
      select: {
        seoKeywords: true,
        originCity: { select: { name: true } },
        destinationCity: { select: { name: true } },
      },
    })

    return NextResponse.json({
      database: {
        size: sizeResult[0].db_size,
        mb: `${mb} MB`,
        gb: `${gb} GB`,
        neonFreeLimit: '512 MB',
        safe: bytes < 512 * 1024 * 1024,
      },
      tables: tables.map((t) => ({ name: t.table_name, size: t.total_size })),
      seoKeywords: {
        totalRoutes,
        routesWithKeywords: withKeywords,
        routesWithoutKeywords: withoutKeywords,
        keywordsAdded: withKeywords === totalRoutes,
        sample: sample
          ? {
              route: `${sample.originCity.name} → ${sample.destinationCity.name}`,
              keywords: sample.seoKeywords,
            }
          : null,
      },
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
