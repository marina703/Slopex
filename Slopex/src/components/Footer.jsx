import React from 'react'
import { MapPin, Mail, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '56px 24px 32px'
    }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 40,
          marginBottom: 48
        }}>
          {/* Brand */}
          <div style={{ maxWidth: 260 }}>
            <p style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 700, color: 'var(--accent)', marginBottom: 12 }}>
              Slopex
            </p>
            <p style={{ color: 'var(--text3)', fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>
              Enterprise-grade digital tools for Central Coast small businesses. AI-first. Human-backed. No lock-in.
            </p>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              background: 'rgba(201,132,122,0.07)', border: '1px solid rgba(201,132,122,0.15)',
              borderRadius: 100, padding: '5px 12px',
              fontSize: 11, color: 'var(--accent)', fontWeight: 500
            }}>
              <MapPin size={10} />
              Nipomo, CA · Central Coast
            </div>
          </div>

          <div style={{ display: 'flex', gap: 56, flexWrap: 'wrap' }}>
            {/* Nav links */}
            <div>
              <p style={{ fontWeight: 600, marginBottom: 16, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, color: 'var(--text3)' }}>
                Navigate
              </p>
              {[
                ['Services', '#services'],
                ['How It Works', '#consult'],
                ['About Us', '#trust'],
                ['Book a Call', '#booking']
              ].map(([label, href]) => (
                <a key={href} href={href} style={{
                  display: 'block', color: 'var(--text3)', fontSize: 13,
                  marginBottom: 10, transition: 'color 0.2s'
                }}
                  onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.target.style.color = 'var(--text3)'}>
                  {label}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div>
              <p style={{ fontWeight: 600, marginBottom: 16, fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, color: 'var(--text3)' }}>
                Contact
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={13} color="var(--accent)" />
                  <span style={{ color: 'var(--text3)', fontSize: 13 }}>Nipomo, CA 93444</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Mail size={13} color="var(--accent)" />
                  <a href="mailto:hello@slopex.co" style={{
                    color: 'var(--text3)', fontSize: 13, transition: 'color 0.2s'
                  }}
                    onMouseEnter={e => e.target.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text3)'}>
                    hello@slopex.co
                  </a>
                </div>
              </div>

              <a href="#booking" style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                marginTop: 20,
                background: 'var(--accent)', color: '#141820',
                padding: '9px 18px', borderRadius: 8,
                fontSize: 13, fontWeight: 600,
                transition: 'opacity 0.2s'
              }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                Book Free Call <ArrowUpRight size={13} />
              </a>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: 20,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 8
        }}>
          <p style={{ color: 'var(--text3)', fontSize: 12 }}>© 2025 Slopex. All rights reserved.</p>
          <p style={{ color: 'var(--text3)', fontSize: 12 }}>Nipomo, CA · Serving the Central Coast</p>
        </div>
      </div>
    </footer>
  )
}
