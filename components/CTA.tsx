'use client'

import Link from 'next/link'

export default function CTA() {
  return (
    <section id="daftar" className="section cta" aria-labelledby="cta-title">
      <div className="container">
        <div className="section-header">
          <h2 id="cta-title" className="section-title">Sedia Untuk Memulakan?</h2>
          <p className="section-subtitle">
            Sertai jutaan rakyat Malaysia yang sudah menikmati kemudahan perkhidmatan kerajaan di hujung jari.
          </p>
        </div>
        <div style={{ maxWidth: '600px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <Link href="/daftar" className="btn btn-primary btn-lg" style={{ width: '100%', maxWidth: '320px' }}>
            Daftar Percuma Sekarang
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link href="#perkhidmatan" className="btn btn-outline btn-lg" style={{ width: '100%', maxWidth: '320px', borderColor: 'white', color: 'white' }}>
            Teruskan Tanpa Daftar
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.875rem', marginTop: '8px', textAlign: 'center' }}>
            Dengan mendaftar, anda bersetuju dengan <Link href="/terma" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Terma Penggunaan</Link> dan <Link href="/privasi" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>Dasar Privasi</Link>
          </p>
        </div>
      </div>
    </section>
  )
}