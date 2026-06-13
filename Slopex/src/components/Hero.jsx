import React, { useEffect, useRef } from 'react'
import { ArrowRight, MapPin, Zap } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    setTimeout(() => {
      el.style.opacity = '1'
      el.style.transform = 'translateY(0)'
    }, 80)
  }, [])

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '120px 24px 60px',
      position: 'relative',
      overflow: 'hidden',
      textAlign: 'center'
    }}>
      {/* Ambient glow */}
      <div style={{
        position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
        width: 800, height: 600,
        background: 'radial-gradient(ellipse, rgba(201,132,122,0.07) 0%, transparent 65%)',
        pointerEvents: 'none'
      }} />

      <div ref={ref} style={{
        maxWidth: 700, margin: '0 auto',
        opacity: 0, transform: 'translateY(24px)',
        transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1)'
      }}>

        {/* Pills row */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 32 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(201,132,122,0.1)', border: '1px solid rgba(201,132,122,0.22)',
            borderRadius: 100, padding: '6px 14px',
            fontSize: 13, color: 'var(--accent)', fontWeight: 500
          }}>
            <MapPin size={12} />
            Nipomo, CA · Central Coast
          </div>

          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: 'rgba(201,132,122,0.06)', border: '1px solid rgba(201,132,122,0.15)',
            borderRadius: 100, padding: '6px 14px',
            fontSize: 13, color: 'var(--text2)', fontWeight: 500
          }}>
            <Zap size={12} color="var(--accent)" />
            AI-First · Human-Backed
          </div>
        </div>

        <h1 style={{
          fontSize: 'clamp(36px, 6.5vw, 66px)',
          fontWeight: 700, lineHeight: 1.08,
          marginBottom: 22, letterSpacing: '-2px',
          color: 'var(--text)'
        }}>
          Enterprise weapons.{' '}
          <span style={{
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
          }}>
            Local prices.
          </span>
        </h1>

        <p style={{
          fontSize: 'clamp(16px, 2.2vw, 19px)',
          color: 'var(--text2)', lineHeight: 1.75,
          maxWidth: 520, margin: '0 auto 14px'
        }}>
          Fortune 500 companies pay consultants $500/hr to deploy the same tools we set up for your business — starting at $149.
        </p>

        <p style={{
          fontSize: 15,
          color: 'var(--text3)', lineHeight: 1.7,
          maxWidth: 460, margin: '0 auto 40px'
        }}>
          AI-powered websites, automated lead systems, and local SEO — built for Central Coast small businesses ready to outrun the big box competition.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href="#booking" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--accent)', color: '#141820',
            padding: '13px 26px', borderRadius: 10,
            fontSize: 15, fontWeight: 600,
            transition: 'all 0.2s', boxShadow: '0 4px 24px rgba(201,132,122,0.28)'
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(201,132,122,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(201,132,122,0.28)' }}>
            Get Your Free Strategy Call <ArrowRight size={16} />
          </a>
          <a href="#services" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'transparent', color: 'var(--text2)',
            padding: '13px 26px', borderRadius: 10,
            fontSize: 15, fontWeight: 500,
            border: '1px solid var(--border)',
            transition: 'all 0.2s'
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,132,122,0.35)'; e.currentTarget.style.color = 'var(--text)' }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)' }}>
            See What We Deploy
          </a>
        </div>

        <p style={{ marginTop: 32, fontSize: 13, color: 'var(--text3)' }}>
          No retainers. No lock-in. No agency markup. &nbsp;·&nbsp; Flat-rate, done-for-you.
        </p>
      </div>
    </section>
  )
}
