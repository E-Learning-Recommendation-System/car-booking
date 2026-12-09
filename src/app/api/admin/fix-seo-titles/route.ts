/**
 * POST /api/admin/fix-seo-titles?secret=radhe2024
 * Updates all SeoSettings rows whose title is under 30 chars
 * with the current PAGE_SEO_DEFAULTS values from site.ts
 */
import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { PAGE_SEO_DEFAULTS } from '@/lib/site'

const SECRET = process.env.SEO_UPDATE_SECRET || 'radhe2024'

export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get('secret')
  if (secret !== SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const updated: string[] = []

  for (const [pageKey, defaults] of Object.entries(PAGE_SEO_DEFAULTS)) {
    const existing = await prisma.seoSettings.findUnique({ where: { pageKey } })
    if (!existing) continue

    if ((existing.title?.trim().length ?? 0) < 30) {
      await prisma.seoSettings.update({
        where: { pageKey },
        data: {
          title: defaults.title,
          description: defaults.description,
          keywords: defaults.keywords.join(', '),
          ogTitle: defaults.title,
          ogDesc: defaults.description,
        },
      })
      updated.push(`${pageKey}: "${existing.title}" → "${defaults.title}"`)
    }
  }

  return NextResponse.json({
    success: true,
    fixed: updated.length,
    updated,
    message: updated.length > 0
      ? `Fixed ${updated.length} short titles`
      : 'No short titles found in DB',
  })
}
