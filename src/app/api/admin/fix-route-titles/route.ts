/**
 * POST /api/admin/fix-route-titles?secret=radhe2024
 * Finds all Route rows where seoTitle is under 30 chars
 * and regenerates their SEO using generateRouteSeo()
 */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateRouteSeo } from '@/lib/content-generator'

const SECRET = process.env.SEO_UPDATE_SECRET || 'radhe2024'

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  if (secret !== SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Find all routes with seoTitle set but under 30 chars
  const routes = await prisma.route.findMany({
    where: { seoTitle: { not: null } },
    select: {
      id: true,
      slug: true,
      seoTitle: true,
      distanceKm: true,
      originCity: { select: { name: true } },
      destinationCity: { select: { name: true } },
    },
  })

  const shortRoutes = routes.filter(r => (r.seoTitle?.trim().length ?? 0) < 30)

  const fixed: string[] = []

  for (const route of shortRoutes) {
    const seo = generateRouteSeo(
      route.originCity.name,
      route.destinationCity.name,
      route.distanceKm ? Number(route.distanceKm) : null,
      route.slug,
    )

    await prisma.route.update({
      where: { id: route.id },
      data: {
        seoTitle: seo.seoTitle,
        seoDescription: seo.seoDescription,
        seoKeywords: seo.seoKeywords,
      },
    })

    fixed.push(
      `${route.originCity.name} → ${route.destinationCity.name}: "${route.seoTitle}" → "${seo.seoTitle}"`
    )
  }

  return NextResponse.json({
    success: true,
    totalChecked: routes.length,
    fixed: fixed.length,
    routes: fixed,
    message: fixed.length > 0
      ? `Fixed ${fixed.length} short route titles`
      : 'No short route titles found',
  })
}
