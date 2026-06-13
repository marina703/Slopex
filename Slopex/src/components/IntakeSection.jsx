import React from 'react'
import { ClipboardList } from 'lucide-react'

export default function IntakeSection() {
  return (
    <section id="intake" style={{ padding: '100px 24px', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ color: 'var(--accent)', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
          Get in Touch
        </p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, marginBottom: 16 }}>
          Tell Us About Your Business
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 17, marginBottom: 48 }}>
          Fill out the quick form below and we'll reach out within 1 business day to schedule your free discovery call.
        </p>

        {/* Tally form embed placeholder */}
        <div style={{
          background: 'var(--surface2)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '48px 32px',
          textAlign: 'center'
        }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'rgba(201,132,122,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <ClipboardList size={24} color="var(--accent)" />
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 15, marginBottom: 8 }}>
            Your Tally intake form will appear here once configured.
          </p>
          <p style={{ color: 'var(--text3)', fontSize: 12 }}>
            Replace this block with your Tally embed code in <code style={{ color: 'var(--accent)' }}>IntakeSection.jsx</code>
          </p>
        </div>
      </div>
    </section>
  )
}
