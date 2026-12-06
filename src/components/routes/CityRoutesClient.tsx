'use client'

import Link from 'next/link'
import { MessageCircle, ChevronRight, IndianRupee } from 'lucide-react'
import { buildWAUrl, buildRouteBookingMessage } from '@/lib/whatsapp'

const WA = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919723097832'

interface RouteRow {
  id: number
  slug: string
  originName: string
  originSlug: string
  destinationName: string
  destinationSlug: string
  minFare?: number | null
}

export default function CityRoutesClient({ routes }: { routes: RouteRow[] }) {
  return (
    <div style={{ background: '#ffffff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
      {routes.map((route, idx) => {
        const waUrl = buildWAUrl(
          buildRouteBookingMessage({
            pickupCity: route.originName,
            dropCity: route.destinationName,
            minimumFare: route.minFare ?? null,
            source: 'City Routes Page',
            pageUrl: `/routes/city/${route.originSlug}`,
          }),
          WA,
        )

        return (
          <div
            key={route.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 16px',
              borderBottom: idx < routes.length - 1 ? '1px solid #f1f5f9' : 'none',
              background: '#ffffff',
              gap: 8,
            }}
          >
            {/* Left — route name (clickable) */}
            <Link
              href={`/routes/${route.slug}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                minWidth: 0,
                flex: 1,
                textDecoration: 'none',
              }}
            >
              <span style={{ fontSize: 12, color: '#cbd5e1', fontWeight: 600, width: 22, flexShrink: 0, textAlign: 'right' }}>
                {idx + 1}
              </span>
              <span style={{ fontSize: 14, fontWeight: 500, color: '#0f172a', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {route.originName}
                <span style={{ color: '#08a9ee', fontWeight: 700, margin: '0 5px' }}>→</span>
                {route.destinationName}
              </span>
            </Link>

            {/* Right — Fare + Book */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>

              {/* Fare badge */}
              {route.minFare != null ? (
                <Link
                  href={`/routes/${route.slug}`}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 2,
                    fontSize: 13, fontWeight: 700, color: '#0f172a',
                    background: '#f0fdf4', border: '1px solid #bbf7d0',
                    borderRadius: 6, padding: '4px 10px',
                    textDecoration: 'none', whiteSpace: 'nowrap',
                  }}
                >
                  <IndianRupee size={12} />
                  {route.minFare.toLocaleString('en-IN')}
                </Link>
              ) : (
                <Link
                  href={`/routes/${route.slug}`}
                  style={{
                    fontSize: 11, color: '#94a3b8',
                    background: '#f8fafc', border: '1px solid #e2e8f0',
                    borderRadius: 6, padding: '4px 10px',
                    textDecoration: 'none', whiteSpace: 'nowrap',
                  }}
                >
                  View Fare
                </Link>
              )}

              {/* WhatsApp Book button */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 5,
                  background: '#22c55e', color: '#ffffff',
                  fontWeight: 600, fontSize: 12,
                  padding: '5px 12px', borderRadius: 6,
                  textDecoration: 'none', whiteSpace: 'nowrap',
                }}
                onClick={e => e.stopPropagation()}
              >
                <MessageCircle size={12} />
                Book
              </a>

              <ChevronRight size={14} style={{ color: '#cbd5e1' }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
