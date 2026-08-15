'use client'

import Link from 'next/link'

const services = [
  {
    id: 'jpn',
    name: 'Jabatan Pendaftaran Negara (JPN)',
    icon: '📋',
    description: 'Permohonan kad pengenalan, sertifikat kelahiran, perkahwinan, dan kematian.',
    services: ['Kad Pengenalan', 'Sertifikat Kelahiran', 'Sertifikat Perkahwinan', 'Sertifikat Kematian'],
    color: '#0056a0',
  },
  {
    id: 'jpj',
    name: 'Jabatan Pengangkutan Jalan (JPJ)',
    icon: '🚗',
    description: 'Lesen memandu, lesen kenderaan, roadtax, dan bayaran saman.',
    services: ['Lesen Memandu', 'Lesen Kenderaan', 'Roadtax', 'Bayaran Saman'],
    color: '#007b3f',
  },
  {
    id: 'lhdn',
    name: 'Lembaga Hasil Dalam Negeri (LHDN)',
    icon: '💰',
    description: 'Penyata cukai, e-Filing, bayaran cukai, dan semakan status.',
    services: ['e-Filing', 'Bayaran Cukai', 'Saman Cukai', 'Semakan Status'],
    color: '#b8860b',
  },
  {
    id: 'kpwkm',
    name: 'KPWKM',
    icon: '👨‍👩‍👧‍👦',
    description: 'Bantuan Sara Hidup, OKU, kanak-kanak, dan warga emas.',
    services: ['BSH/BPR', 'Kad OKU', 'Perlindungan Kanak-kanak', 'Aktiviti Warga Emas'],
    color: '#dc3545',
  },
  {
    id: 'moh',
    name: 'Kementerian Kesihatan (MOH)',
    icon: '🏥',
    description: 'Temujanji klinik/hospital, rekod kesihatan, vaksinasi, dan MySejahtera.',
    services: ['Temujanji Kesihatan', 'Rekod Kesihatan', 'Vaksinasi', 'MySejahtera'],
    color: '#20c997',
  },
  {
    id: 'moe',
    name: 'Kementerian Pendidikan (MOE)',
    icon: '🎓',
    description: 'Pendaftaran sekolah, biasiswa, PTPTN, dan pemeriksaan keputusan.',
    services: ['Pendaftaran Sekolah', 'Biasiswa', 'PTPTN', 'Keputusan Peperiksaan'],
    color: '#6f42c1',
  },
  {
    id: 'epf',
    name: 'Kumpulan Wang Simpanan (KWSP)',
    icon: '💼',
    description: 'Semakan simpanan, pengeluaran, i-Akaun, dan pelaburan.',
    services: ['Semakan Simpanan', 'Pengeluaran KWSP', 'i-Akaun', 'Pelaburan'],
    color: '#fd7e14',
  },
  {
    id: 'socso',
    name: 'PERKESO',
    icon: '🛡️',
    description: 'Insurans sosial, EIS, kemalangan kerja, dan penyakit pekerjaan.',
    services: ['Insurans Sosial', 'EIS', 'Kemalangan Kerja', 'Penyakit Pekerjaan'],
    color: '#0dcaf0',
  },
  {
    id: 'polis',
    name: 'Polis Diraja Malaysia (PDRM)',
    icon: '👮',
    description: 'Laporan polis, saman, lesen senjata, dan sijil baik.',
    services: ['Laporan Polis', 'Bayaran Saman', 'Lesen Senjata', 'Sijil Baik'],
    color: '#1a1a2e',
  },
  {
    id: 'imigresen',
    name: 'Jabatan Imigresen',
    icon: '🛂',
    description: 'Pasport, visa, permit kerja, dan semakan keluar/masuk.',
    services: ['Pasport', 'Visa/Permit', 'Kedudukan Imigresen', 'MyIdentity'],
    color: '#003d73',
  },
  {
    id: 'mkn',
    name: 'MAMPU / Portal Data Terbuka',
    icon: '📊',
    description: 'Data terbuka kerajaan, statistik, dan dashboard awam.',
    services: ['Data Terbuka', 'Statistik Kerajaan', 'Dashboard', 'API Awam'],
    color: '#007b3f',
  },
  {
    id: 'spa',
    name: 'Suruhanjaya Perkhidmatan Awam (SPA)',
    icon: '📝',
    description: 'Jawatan kosong kerajaan, permohonan online, dan temuduga.',
    services: ['Jawatan Kosong', 'Permohonan Aturcara', 'Temuduga', 'Keputusan'],
    color: '#6f42c1',
  },
]

export default function Services() {
  return (
    <section id="perkhidmatan" className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section-header">
          <h2 id="services-title" className="section-title">Perkhidmatan Kerajaan</h2>
          <p className="section-subtitle">
            Akses lebih 500+ perkhidmatan daripada 50+ agensi kerajaan dalam satu platform.
            Tiada keperluan memuat turun aplikasi berasingan.
          </p>
        </div>
        <div className="grid grid-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="card service-card"
              style={{ borderLeft: `4px solid ${service.color}` }}
            >
              <div className="service-icon" style={{ background: `linear-gradient(135deg, ${service.color}15, ${service.color}05)` }} aria-hidden="true">
                <span style={{ fontSize: '2.5rem' }}>{service.icon}</span>
              </div>
              <h3 className="service-title">{service.name}</h3>
              <p className="service-description">{service.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '20px' }}>
                {service.services.slice(0, 3).map((s) => (
                  <span key={s} className="badge badge-primary" style={{ fontSize: '0.7rem', padding: '4px 10px' }}>
                    {s}
                  </span>
                ))}
                {service.services.length > 3 && (
                  <span className="badge badge-primary" style={{ fontSize: '0.7rem', padding: '4px 10px' }}>
                    +{service.services.length - 3} lagi
                  </span>
                )}
              </div>
              <Link href={`/perkhidmatan/${service.id}`} className="btn btn-outline" style={{ width: '100%' }}>
                Lihat Semua Perkhidmatan
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link href="/semua-perkhidmatan" className="btn btn-secondary btn-lg">
            Lihat Semua 50+ Agensi
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}