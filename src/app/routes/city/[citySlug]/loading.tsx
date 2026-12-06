export default function CityRoutesLoading() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {/* Hero skeleton */}
      <div style={{ background: '#0a1628', padding: '36px 24px 32px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            {[50, 55, 80].map(w => (
              <div key={w} style={{ height: 12, width: w, borderRadius: 4, background: 'rgba(255,255,255,0.08)' }} />
            ))}
          </div>
          <div style={{ height: 28, width: 260, borderRadius: 8, background: 'rgba(255,255,255,0.1)', marginBottom: 10 }} />
          <div style={{ height: 14, width: 180, borderRadius: 4, background: 'rgba(255,255,255,0.07)' }} />
        </div>
      </div>

      {/* Route list skeleton */}
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ height: 13, width: 160, borderRadius: 4, background: '#e2e8f0', marginBottom: 14 }} />
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #f8fafc' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ height: 12, width: 20, borderRadius: 3, background: '#f1f5f9' }} />
                <div style={{ height: 14, width: 140 + (i % 4) * 20, borderRadius: 4, background: '#f1f5f9' }} />
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ height: 26, width: 64, borderRadius: 6, background: '#f0fdf4' }} />
                <div style={{ height: 26, width: 54, borderRadius: 6, background: '#dcfce7' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { opacity: 1 }
          50% { opacity: 0.5 }
          100% { opacity: 1 }
        }
        div { animation: shimmer 1.4s ease-in-out infinite; }
      `}</style>
    </div>
  )
}
