'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#perkhidmatan', label: 'Perkhidmatan' },
  { href: '#ciri', label: 'Ciri-ciri' },
  { href: '#faq', label: 'Soalan Lazim' },
  { href: '#hubungi', label: 'Hubungi' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-content">
        <Link href="/" className="logo" aria-label="1GoApp - Laman Utama">
          <span className="logo-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </span>
          <span>1GoApp</span>
        </Link>

        <nav className="nav" role="navigation" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="#daftar" className="btn btn-outline" style={{ padding: '10px 20px', fontSize: '0.875rem' }}>
            Log Masuk
          </Link>
          <Link href="#daftar" className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.875rem' }}>
            Daftar Sekarang
          </Link>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
          style={{
            display: 'none',
            padding: '8px',
            borderRadius: '8px',
            background: 'var(--primary-light)',
            color: 'var(--primary)',
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="mobile-menu" style={{
          padding: '20px',
          background: 'white',
          borderTop: '1px solid var(--border)',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link" style={{ textAlign: 'center' }}>
              {link.label}
            </Link>
          ))}
          <Link href="#daftar" className="btn btn-primary" style={{ marginTop: '16px' }}>
            Daftar Sekarang
          </Link>
        </div>
      )}

      <style jsx>{`
        .mobile-menu-btn {
          display: none;
        }
        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: flex;
          }
        }
      `}</style>
    </header>
  )
}