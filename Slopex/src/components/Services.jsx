import React, { useState } from 'react'
import { Globe, Zap, BarChart2, MessageSquare, Check, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Globe,
    title: 'Web Presence',
    price: '$149',
    period: 'one-time',
    tagline: 'Your digital storefront.',
    description: 'A fast, mobile-ready website built with the same conversion principles Fortune 500 brands pay agencies tens of thousands for.',
    deliverables: [
      '5-page conversion-optimized site',
      'Google Business Profile setup',
      'Mobile-first + contact form'
    ],
    cta: 'Get Started',
    href: '#booking',
    highlight: false
  },
  {
    icon: Zap,
    title: 'Lead Capture',
    price: '$199',
    period: 'one-time',
    tagline: 'Automate your pipeline.',
    description: 'The same automated intake and follow-up systems enterprise sales teams run — set up for your business in days, not months.',
    deliverables: [
      'AI-assisted intake form',
      'Automated follow-up sequence',
      'Booking calendar integration'
    ],
    cta: 'Get Started',
    href: '#booking',
    highlight: false
  },
  {
    icon: BarChart2,
    title: 'Growth Bundle',
    price: '$349',
    period: 'one-time',
    tagline: 'The full enterprise stack.',
    description: 'Web presence, lead automation, and local SEO — the complete system that levels the playing field against big box competition.',
    deliverables: [
      'Web Presence + Lead Capture',
      'Local SEO + citation building',
      '60-day priority support'
    ],
    cta: 'Get the Bundle',
    href: '#booking',
    highlight: true,
    badge: 'Most Popular'
  },
  {
    icon: MessageSquare,
    title: 'Ongoing Support',
    price: '$79',
    period: '/mo',
    tagline: 'Stay ahead, always.',
    description: 'Monthly updates, trend monitoring, and a real person in your corner — so your business never falls behind the curve.',
    deliverables: [
      'Content & copy updates',
      'Trend alerts + recommendations',
      'Priority support line'
    ],
    cta: 'Add Support',
    href: '#booking',
    highlight: false
  }
]

export default function Services() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="services" style={{ padding: '70px 24px' }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ color: 'var(--accent)', fontSize: 12, fontWeight: 600, letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 12 }}>
            What We Deploy
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4.5vw, 44px)', fontWeight: 700, marginBottom: 12, letterSpacing: '-0.5px' }}>
            Pick your weapon.
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: 16, maxWidth: 440, margin: '0 auto' }}>
            Every service is AI-assisted and done-for-you. No tech knowledge required.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 18,
          alignItems: 'start'
        }}>
          {services.map((s, i) => {
            const Icon = s.icon
            const isHovered = hovered === i
            return (
              <div key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  background: s.highlight
                    ? 'linear-gradient(160deg, rgba(201,132,122,0.1) 0%, rgba(201,132,122,0.03) 100%)'
                    : 'var(--surface)',
                  border: s.highlight
                    ? '1px solid rgba(201,132,122,0.38)'
                    : isHovered
                      ? '1px solid rgba(201,132,122,0.22)'
                      : '1px solid var(--border)',
                  borderRadius: 18,
                  padding: '28px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
                  boxShadow: isHovered ? '0 16px 48px rgba(0,0,0,0.3)' : 'none',
                }}>

                {s.badge && (
                  <div style={{
                    position: 'absolute', top: -13, left: 24,
                    background: 'var(--accent)', color: '#141820',
                    padding: '4px 12px', borderRadius: 100,
                    fontSize: 11, fontWeight: 700, letterSpacing: 0.5
                  }}>
                    {s.badge}
                  </div>
                )}

                <div style={{
                  width: 40, height: 40, borderRadius: 11,
                  background: 'rgba(201,132,122,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 18
                }}>
                  <Icon size={18} color="var(--accent)" />
                </div>

                <p style={{ fontSize: 11, color: 'var(--accent)', fontWeight: 600, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 5 }}>
                  {s.tagline}
                </p>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 9, fontFamily: 'Playfair Display, serif' }}>
                  {s.title}
                </h3>
                <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.65, marginBottom: 18 }}>
                  {s.description}
                </p>

                <div style={{ marginBottom: 20 }}>
                  {s.deliverables.map((d, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 9, marginBottom: 7 }}>
                      <Check size={12} color="var(--accent)" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{d}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, marginBottom: 18, marginTop: 'auto' }}>
                  <span style={{ fontSize: 34, fontWeight: 700, color: 'var(--text)', fontFamily: 'Playfair Display, serif', letterSpacing: '-1px' }}>
                    {s.price}
                  </span>
                  <span style={{ fontSize: 13, color: 'var(--text3)' }}>{s.period}</span>
                </div>

                <a href={s.href} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  background: s.highlight ? 'var(--accent)' : 'transparent',
                  color: s.highlight ? '#141820' : 'var(--accent)',
                  border: s.highlight ? 'none' : '1px solid rgba(201,132,122,0.38)',
                  padding: '11px 18px', borderRadius: 10,
                  fontSize: 13, fontWeight: 600,
                  transition: 'all 0.2s'
                }}
                  onMouseEnter={e => {
                    if (!s.highlight) e.currentTarget.style.background = 'rgba(201,132,122,0.08)'
                    else e.currentTarget.style.opacity = '0.88'
                  }}
                  onMouseLeave={e => {
                    if (!s.highlight) e.currentTarget.style.background = 'transparent'
                    else e.currentTarget.style.opacity = '1'
                  }}>
                  {s.cta} <ArrowRight size={13} />
                </a>
              </div>
            )
          })}
        </div>

        <p style={{ textAlign: 'center', color: 'var(--text3)', fontSize: 14, marginTop: 28 }}>
          Not sure which fits? <a href="#booking" style={{ color: 'var(--accent)', borderBottom: '1px solid rgba(201,132,122,0.35)' }}>Book a free strategy call</a> — we'll tell you honestly what you need.
        </p>
      </div>
    </section>
  )
}
