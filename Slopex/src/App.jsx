import React, { useState, useEffect } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import ConsultFirst from './components/ConsultFirst.jsx'
import LocalTrust from './components/LocalTrust.jsx'
import IntakeSection from './components/IntakeSection.jsx'
import BookingSection from './components/BookingSection.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <Nav scrolled={scrolled} />
      <Hero />
      <Services />
      <ConsultFirst />
      <LocalTrust />
      <IntakeSection />
      <BookingSection />
      <Footer />
    </div>
  )
}
