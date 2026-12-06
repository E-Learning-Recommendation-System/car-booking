/**
 * POST /api/admin/update-seo-keywords
 * Merges 4 SEO keyword phrases into every route's seoKeywords field.
 * Existing keywords are NEVER deleted — new ones are appended (duplicates skipped).
 *
 * Usage: POST with JSON body { secret: "radhe2024" }
 */

import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

const SECRET = process.env.SEO_UPDATE_SECRET || 'radhe2024'

function newPhrases(origin: string, destination: string): string[] {
  return [
    `${origin} to ${destination} Cab Service`,
    `${origin} to ${destination} Taxi Booking`,
    `${origin} to ${destination} One Way Cab`,
    `${origin} to ${destination} Outstation Taxi`,
  ]
}

function mergeKeywords(existing: string | null, toAdd: string[]): string {
  const existingSet = new Set(
    (existing || '')
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean)
  )
  for (const phrase of toAdd) {
    existingSet.add(phrase)
  }
  return [...existingSet].join(', ')
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}))
    if (body.secret !== SECRET) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Load all routes
    const routes = await prisma.route.findMany({
      select: {
        id: true,
        seoKeywords: true,
        originCity: { select: { name: true } },
        destinationCity: { select: { name: true } },
      },
    })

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
          const toAdd = newPhrases(origin, dest)
          const merged = mergeKeywords(route.seoKeywords, toAdd)

          if (merged === (route.seoKeywords || '').trim()) {
            skipped++
            return
          }

          await prisma.route.update({
            where: { id: route.id },
            data: { seoKeywords: merged },
          })
          updated++
        })
      )
    }

    return NextResponse.json({
      success: true,
      total: routes.length,
      updated,
      skipped,
      message: `✅ Done! ${updated} routes updated, ${skipped} already had all 4 phrases.`,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
