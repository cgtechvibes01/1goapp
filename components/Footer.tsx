'use client'

import Link from 'next/link'

const footerLinks = {
  perkhidmatan: [
    { label: 'Semua Perkhidmatan', href: '/semua-perkhidmatan' },
    { label: 'JPN - Pendaftaran Negara', href: '/perkhidmatan/jpn' },
    { label: 'JPJ - Pengangkutan', href: '/perkhidmatan/jpj' },
    { label: 'LHDN - Hasil Dalam Negeri', href: '/perkhidmatan/lhdn' },
    { label: 'KWSP - Simpanan Pekerja', href: '/perkhidmatan/epf' },
    { label: 'PERKESO - Insurans Sosial', href: '/perkhidmatan/socso' },
    { label: 'MOH - Kesihatan', href: '/perkhidmatan/moh' },
    { label: 'MOE - Pendidikan', href: '/perkhidmatan/moe' },
  ],
  bantuan: [
    { label: 'Pusat Bantuan', href: '/bantuan' },
    { label: 'Soalan Lazim (FAQ)', href: '/faq' },
    { label: 'Panduan Pengguna', href: '/panduan' },
    { label: 'Hubungi Kami', href: '/hubungi' },
    { label: 'Lapor Masalah Teknikal', href: '/lapor-masalah' },
    { label: 'Maklum Balas', href: '/maklum-balas' },
  ],
  undang: [
    { label: 'Terma Penggunaan', href: '/terma' },
    { label: 'Dasar Privasi', href: '/privasi' },
    { label: 'Dasar Kuki', href: '/kuki' },
    { label: 'Penyata Aksesibiliti', href: '/aksesibiliti' },
    { label: 'Dasar Keselamatan', href: '/keselamatan' },
  ],
}

const SocialIcons = {
  Facebook: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Twitter: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
  ),
  Instagram: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  ),
  YouTube: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
  ),
  GitHub: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
  ),
}

const socialLinks = [
  { href: 'https://facebook.com/1goapp', label: 'Facebook', icon: 'Facebook' },
  { href: 'https://twitter.com/1goapp', label: 'Twitter', icon: 'Twitter' },
  { href: 'https://instagram.com/1goapp', label: 'Instagram', icon: 'Instagram' },
  { href: 'https://youtube.com/1goapp', label: 'YouTube', icon: 'YouTube' },
  { href: 'https://github.com/cgtechvibes01/1goapp', label: 'GitHub', icon: 'GitHub' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="logo" style={{ fontSize: '1.5rem' }} aria-label="1GoApp - Laman Utama">
              <span className="logo-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </span>
              <span>1GoApp</span>
            </Link>
            <p>
              Portal perkhidmatan kerajaan terpusat Malaysia. Satu aplikasi untuk semua keperluan rakyat.
              Dibangunkan dengan ❤️ untuk rakyat Malaysia.
            </p>
          </div>

          <nav aria-label="Pautan Perkhidmatan">
            <h3 className="footer-title">Perkhidmatan</h3>
            <ul className="footer-links">
              {footerLinks.perkhidmatan.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Pautan Bantuan">
            <h3 className="footer-title">Bantuan</h3>
            <ul className="footer-links">
              {footerLinks.bantuan.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Pautan Undang-undang">
            <h3 className="footer-title">Undang-undang</h3>
            <ul className="footer-links">
              {footerLinks.undang.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {currentYear} 1GoApp. Hak cipta terpelihara. Dibangunkan oleh CG Tech Vibes untuk Kerajaan Malaysia.
          </p>
          <div className="social-links" role="list" aria-label="Media Sosial">
            {socialLinks.map((social) => {
              const Icon = SocialIcons[social.icon as keyof typeof SocialIcons]
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  style={{ display: 'flex' }}
                >
                  <Icon />
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}