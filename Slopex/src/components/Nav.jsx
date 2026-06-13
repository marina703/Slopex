import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Nav({ scrolled }) {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'Our Approach', href: '#consult' },
    { label: 'Local Trust', href: '#trust' },
    { label: 'Contact', href: '#intake' },
  ]

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 28px',
      background: scrolled ? 'rgba(20,24,32,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.3s ease',
      height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between'
    }}>
      <a href="#" style={{
        fontFamily: 'Playfair Display, serif',
        fontSize: 28,
        fontWeight: 700,
        color: 'var(--accent)',
        letterSpacing: '-0.5px'
      }}>
        Slopex
      </a>

      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }} className="desktop-nav">
        {links.map(l => (
          <a key={l.href} href={l.href} style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 500, transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--text)'}
            onMouseLeave={e => e.target.style.color = 'var(--text2)'}>
            {l.label}
          </a>
        ))}
        <a href="#booking" style={{
          background: 'var(--accent)', color: '#141820', padding: '8px 20px',
          borderRadius: 8, fontSize: 14, fontWeight: 600, transition: 'opacity 0.2s'
        }}
          onMouseEnter={e => e.target.style.opacity = '0.85'}
          onMouseLeave={e => e.target.style.opacity = '1'}>
          Book a Call
        </a>
      </div>

      <button onClick={() => setOpen(!open)} style={{ background: 'none', color: 'var(--text)', display: 'none' }} className="mobile-menu-btn">
        {open ? <X size={24} /> : <Menu size={24} />}
      </button>

      {open && (
        <div style={{
          position: 'fixed', top: 64, left: 0, right: 0,
          background: 'rgba(20,24,32,0.98)', backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
          padding: '24px',
          display: 'flex', flexDirection: 'column', gap: 20
        }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ fontSize: 18, color: 'var(--text)', fontWeight: 500 }}>
              {l.label}
            </a>
          ))}
          <a href="#booking" onClick={() => setOpen(false)} style={{
            background: 'var(--accent)', color: '#141820', padding: '12px 24px',
            borderRadius: 8, fontSize: 16, fontWeight: 600, textAlign: 'center'
          }}>
            Book a Call
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
