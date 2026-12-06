export default function RoutesLoading() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <div style={{ background: '#0a1628', padding: '48px 24px 44px' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ height: 32, width: 240, borderRadius: 8, background: 'rgba(255,255,255,0.1)', margin: '0 auto 12px' }} />
          <div style={{ height: 14, width: 300, borderRadius: 4, background: 'rgba(255,255,255,0.07)', margin: '0 auto' }} />
        </div>
      </div>
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {Array.from({ length: 24 }, (_, i) => (
            <div key={i} style={{ height: 56, borderRadius: 10, background: '#fff', border: '1px solid #e2e8f0' }} />
          ))}
        </div>
      </div>
      <style>{`
        @keyframes shimmer { 0%{opacity:1}50%{opacity:.5}100%{opacity:1} }
        div { animation: shimmer 1.4s ease-in-out infinite; }
      `}</style>
    </div>
  )
}
