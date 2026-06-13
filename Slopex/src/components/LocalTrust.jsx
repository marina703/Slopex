import React from 'react'
import { MapPin, MessageCircle } from 'lucide-react'

export default function LocalTrust() {
  return (
    <section id="trust" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(201,132,122,0.08)', border: '1px solid rgba(201,132,122,0.18)',
          borderRadius: 100, padding: '6px 14px', marginBottom: 28,
          fontSize: 12, color: 'var(--accent)', fontWeight: 500
        }}>
          <MapPin size={12} />
          Nipomo, CA · SLO County
        </div>

        <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, marginBottom: 20, lineHeight: 1.2 }}>
          Local business.<br />
          <span style={{ color: 'var(--accent)' }}>Real person behind it.</span>
        </h2>

        <p style={{ color: 'var(--text2)', fontSize: 17, lineHeight: 1.75, maxWidth: 520, margin: '0 auto 40px' }}>
          We're not an agency. We're a lean, AI-assisted operation based right here on the Central Coast — built to deliver agency-quality work at a fraction of the cost.
        </p>

        <a href="#booking" style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'transparent', color: 'var(--accent)',
          border: '1px solid rgba(201,132,122,0.35)',
          padding: '12px 24px', borderRadius: 10,
          fontSize: 14, fontWeight: 600,
          transition: 'all 0.2s'
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,132,122,0.08)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}>
          <MessageCircle size={15} /> Let's Talk
        </a>
      </div>
    </section>
  )
}
