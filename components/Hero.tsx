'use client'

import Link from 'next/link'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-content">
          <div>
            <span className="badge badge-primary" style={{ marginBottom: '20px', display: 'inline-block' }}>
              Baru: Portal Kerajaan Terpusat
            </span>
            <h1 id="hero-title" className="hero-title">
              Satu Aplikasi, <br />
              <span>Semua Perkhidmatan Kerajaan</span>
            </h1>
            <p className="hero-description">
              Tiada keperluan memuat turun puluhan aplikasi kerajaan. Akses semua perkhidmatan
              kerajaan Malaysia dalam satu platform PWA yang ringan, selamat, dan mudah.
            </p>
            <div className="hero-buttons">
              <Link href="#daftar" className="btn btn-primary btn-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
                Mulakan Sekarang
              </Link>
              <Link href="#perkhidmatan" className="btn btn-outline btn-lg">
                Lihat Perkhidmatan
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--success)' }} aria-hidden="true">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span>Tiada Pemasangan Diperlukan</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--success)' }} aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
                <span>PWA - Pasang Seperti Aplikasi</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: 'var(--success)' }} aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Keselamatan Tertinggi</span>
              </div>
            </div>
          </div>
          <div className="hero-image" aria-hidden="true">
            <div className="hero-illustration">
              <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0056a0" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#007b3f" stopOpacity="0.1" />
                  </linearGradient>
                  <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="10" stdDeviation="20" floodColor="#0056a0" floodOpacity="0.15" />
                  </filter>
                </defs>
                <rect x="50" y="50" width="400" height="400" rx="40" fill="url(#grad1)" filter="url(#shadow)" />
                <circle cx="250" cy="180" r="80" fill="#0056a0" fillOpacity="0.1" />
                <path d="M250 140V220M210 180H290" stroke="#0056a0" strokeWidth="8" strokeLinecap="round" />
                <rect x="120" y="300" width="100" height="80" rx="12" fill="#0056a0" fillOpacity="0.1" />
                <rect x="200" y="300" width="100" height="80" rx="12" fill="#007b3f" fillOpacity="0.1" />
                <rect x="280" y="300" width="100" height="80" rx="12" fill="#ffb800" fillOpacity="0.1" />
                <path d="M145 335H195M150 340V330M190 340V330" stroke="#0056a0" strokeWidth="4" strokeLinecap="round" />
                <path d="M225 335H275M230 340V330M270 340V330" stroke="#007b3f" strokeWidth="4" strokeLinecap="round" />
                <path d="M305 335H355M310 340V330M350 340V330" stroke="#b8860b" strokeWidth="4" strokeLinecap="round" />
                <circle cx="250" cy="380" r="40" fill="#e8f2fa" />
                <path d="M230 380L245 395L270 365" stroke="#0056a0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}