import React from 'react'
import { Phone, FileText, Rocket } from 'lucide-react'

const steps = [
  {
    icon: Phone,
    step: '01',
    title: 'Free Strategy Call',
    desc: 'We learn your business, your goals, and your competition. No pitch — just an honest 30-minute conversation about what will actually move the needle.'
  },
  {
    icon: FileText,
    step: '02',
    title: 'We Build It For You',
    desc: 'Using AI tools and vetted specialists, we deploy your system fast. You get enterprise-grade output without the enterprise price tag or the wait.'
  },
  {
    icon: Rocket,
    step: '03',
    title: 'You Own It. We Support It.',
    desc: "Everything is yours — no lock-in, no subscriptions you didn't ask for. And if you want us to keep it running and evolving, we're here for that too."
  }
]

export default function ConsultFirst() {
  return (
    <section id="consult" style={{ padding: '100px 24px', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ color: 'var(--accent)', fontSize: 12, fontWeight: 600, letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 14 }}>
            How It Works
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, marginBottom: 14, letterSpacing: '-0.5px' }}>
            AI does the heavy lifting.{' '}
            <span style={{ color: 'var(--accent)' }}>You get the results.</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: 17, maxWidth: 480, margin: '0 auto' }}>
            We use the same AI tools Fortune 500 teams pay $500/hr to deploy — and pass the savings directly to you.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 2,
          background: 'var(--border)',
          borderRadius: 16,
          overflow: 'hidden'
        }}>
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <div key={i} style={{
                background: 'var(--surface)',
                padding: '40px 32px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', letterSpacing: 1 }}>{s.step}</span>
                  <div style={{
                    width: 36, height: 36, borderRadius: 10,
                    background: 'rgba(201,132,122,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                  }}>
                    <Icon size={17} color="var(--accent)" />
                  </div>
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ color: 'var(--text2)', fontSize: 14, lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            )
          })}
        </div>

        {/* AI transparency callout */}
        <div style={{
          marginTop: 40,
          padding: '24px 32px',
          background: 'rgba(201,132,122,0.04)',
          border: '1px solid rgba(201,132,122,0.15)',
          borderRadius: 14,
          display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap'
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, flexShrink: 0,
            background: 'rgba(201,132,122,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Rocket size={16} color="var(--accent)" />
          </div>
          <div>
            <p style={{ fontWeight: 600, fontSize: 14, marginBottom: 6 }}>Why we're upfront about using AI</p>
            <p style={{ color: 'var(--text2)', fontSize: 13, lineHeight: 1.7, maxWidth: 560 }}>
              AI lets us deliver faster, cheaper, and more consistently than traditional agencies. We're not hiding it — we're proud of it. The result is the same quality output at a fraction of the cost, with a real human reviewing everything before it reaches you.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
