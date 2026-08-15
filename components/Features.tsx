'use client'

const features = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    title: 'Satu Aplikasi Untuk Semua',
    description: 'Tiada keperluan memuat turun 50+ aplikasi berbeza. Semua perkhidmatan kerajaan dalam satu platform yang terpusat dan mudah diakses.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12V7H5V6H5a2 2 0 00-2 2v7a2 2 0 002 2h7" />
        <path d="M3 5v14" />
        <path d="M17 21v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4" />
      </svg>
    ),
    title: 'Teknologi PWA Moden',
    description: 'Progressive Web App - pasang ke skrin utama seperti aplikasi biasa, kerja offline, muat cepat, dan tidak memakan ruang storan besar.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Keselamatan & Privasi Tertinggi',
    description: 'Menggunakan enkripsi end-to-end, autentikasi dua faktor (2FA), dan mematuhi standard keselamatan kerajaan Malaysia (MAMPU).',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </svg>
    ),
    title: 'Lintas Peranti & Platform',
    description: 'Berfungsi lancar di telefon pintar, tablet, desktop - iOS, Android, Windows, macOS. Satu kod, kesemuanya.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    ),
    title: 'Kemaskini Masa Nyata',
    description: 'Maklumat terkini sentiasa terkini tanpa perlu kemas kini manual. Notifikasi push untuk tempoh tamat, status permohonan, dan pengumuman.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: 'Penjimatan Masa & Kos',
    description: 'Rakyat jimat masa antre pejabat, kos perjalanan, dan storan telefon. Kerajaan jimat kos pembangunan & penyelenggaraan 50+ aplikasi.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Profil Digital Terpusat',
    description: 'Satu profil digital untuk semua transaksi kerajaan. Isi sekali, guna berulang. Tiada perlu mengisi borang berulang kali.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    ),
    title: 'Integrasi Sistem Terkini',
    description: 'Terhubung langsung dengan sistem backend agensi (JPJ, LHDN, JPN, KWSP, dll) melalui API selamat untuk transaksi masa nyata.',
  },
]

export default function Features() {
  return (
    <section id="ciri" className="section features" aria-labelledby="features-title">
      <div className="container">
        <div className="section-header">
          <h2 id="features-title" className="section-title">Mengapa 1GoApp?</h2>
          <p className="section-subtitle">
            Dibina dengan teknologi moden untuk memberi pengalaman terbaik kepada rakyat dan kecekapan kepada kerajaan.
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {features.map((feature, index) => (
            <article key={index} className="feature-item">
              <div className="feature-icon" aria-hidden="true">
                {feature.icon}
              </div>
              <div className="feature-content">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}