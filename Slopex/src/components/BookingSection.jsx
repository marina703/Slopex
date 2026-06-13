import React from 'react'
import { Calendar, Clock, Shield } from 'lucide-react'

export default function BookingSection() {
  return (
    <section id="booking" style={{ padding: '100px 24px' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ color: 'var(--accent)', fontSize: 13, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 12 }}>
          Book a Call
        </p>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, marginBottom: 16 }}>
          Schedule Your Free Discovery Call
        </h2>
        <p style={{ color: 'var(--text2)', fontSize: 17, marginBottom: 16 }}>
          Pick a time that works for you. 30 minutes. No pressure, no pitch — just a real conversation about your business.
        </p>

        {/* Trust signals */}
        <div style={{ display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          {[
            { icon: Clock, label: '30 min · Free' },
            { icon: Shield, label: 'No obligation' },
            { icon: Calendar, label: 'Pick your time' }
          ].map(({ icon: Icon, label }, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text3)' }}>
              <Icon size={13} color="var(--accent)" />
              {label}
            </div>
          ))}
        </div>

        {/* SimplyBook.me embed placeholder */}
        <div style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 16,
          padding: '48px 32px',
          textAlign: 'center'
        }}>
          <div style={{
            width: 64, height: 64, borderRadius: 16,
            background: 'rgba(201,132,122,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px'
          }}>
            <Calendar size={28} color="var(--accent)" />
          </div>
          <p style={{ color: 'var(--text2)', fontSize: 15, marginBottom: 24 }}>
            Your SimplyBook.me calendar will appear here once configured.
          </p>
          <a href="https://simplybook.me" target="_blank" rel="noopener noreferrer" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--accent)', color: '#141820',
            padding: '12px 28px', borderRadius: 10,
            fontSize: 15, fontWeight: 600,
            transition: 'opacity 0.2s',
            boxShadow: '0 4px 20px rgba(201,132,122,0.28)'
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <Calendar size={16} /> Book a Time
          </a>
          <p style={{ color: 'var(--text3)', fontSize: 12, marginTop: 20 }}>
            Replace this block with your SimplyBook.me embed in <code style={{ color: 'var(--accent)' }}>BookingSection.jsx</code>
          </p>
        </div>
      </div>
    </section>
  )
}
