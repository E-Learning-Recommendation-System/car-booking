export default function RouteLoading() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      {/* Hero skeleton */}
      <div style={{ background: '#0a1628', padding: '40px 24px 36px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
            {[60, 50, 80, 90].map(w => (
              <div key={w} style={{ height: 12, width: w, borderRadius: 4, background: 'rgba(255,255,255,0.08)' }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div style={{ height: 32, width: 300, borderRadius: 8, background: 'rgba(255,255,255,0.1)', marginBottom: 14 }} />
              <div style={{ display: 'flex', gap: 16 }}>
                {[80, 90, 100].map(w => (
                  <div key={w} style={{ height: 14, width: w, borderRadius: 4, background: 'rgba(255,255,255,0.07)' }} />
                ))}
              </div>
            </div>
            {/* Fare box */}
            <div style={{ width: 220, height: 130, borderRadius: 12, background: 'rgba(255,255,255,0.07)' }} />
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '40px 24px' }}>
        {/* Vehicle table */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', overflow: 'hidden', marginBottom: 28 }}>
          <div style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9' }}>
            <div style={{ height: 16, width: 180, borderRadius: 4, background: '#f1f5f9' }} />
          </div>
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 24px', borderBottom: '1px solid #f8fafc' }}>
              <div style={{ height: 14, width: 140, borderRadius: 4, background: '#f1f5f9' }} />
              <div style={{ height: 14, width: 80, borderRadius: 4, background: '#f1f5f9' }} />
              <div style={{ height: 14, width: 70, borderRadius: 4, background: '#f1f5f9' }} />
              <div style={{ height: 28, width: 55, borderRadius: 8, background: '#f0fdf4' }} />
            </div>
          ))}
        </div>

        {/* Two boxes */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20, marginBottom: 28 }}>
          {[1, 2].map(i => (
            <div key={i} style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: 24, height: 200 }}>
              <div style={{ height: 16, width: 120, borderRadius: 4, background: '#f1f5f9', marginBottom: 18 }} />
              {[1, 2, 3, 4, 5].map(j => (
                <div key={j} style={{ height: 11, width: `${60 + j * 8}%`, borderRadius: 4, background: '#f8fafc', marginBottom: 10 }} />
              ))}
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
        div { animation: shimmer 1.5s ease-in-out infinite; }
      `}</style>
    </div>
  )
}
