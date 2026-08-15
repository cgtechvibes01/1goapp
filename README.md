# 1GoApp - Portal Kerajaan Terpusat Malaysia

> **Satu Aplikasi, Semua Perkhidmatan Kerajaan**

1GoApp adalah Progressive Web App (PWA) yang menyatukan 500+ perkhidmatan daripada 50+ agensi kerajaan Malaysia dalam satu platform. Rakyat tidak perlu lagi memuat turun puluhan aplikasi berbeza dari Play Store atau App Store.

## 🎯 Visi

Menghapuskan keperluan rakyat memuat turun banyak aplikasi kerajaan yang memenuhi storan telefon, serta mengurangkan kos pembangunan & penyelenggaraan aplikasi berasingan untuk kerajaan.

## ✨ Ciri-ciri Utama

- **🌐 Progressive Web App** - Pasang ke skrin utama seperti aplikasi biasa, kerja offline, muat cepat
- **🔐 Keselamatan Tertinggi** - Enkripsi end-to-end, 2FA, patuhi standard MAMPU
- **📱 Lintas Peranti** - iOS, Android, Windows, macOS - satu kod untuk semua
- **⚡ Masa Nyata** - Data terkini sentiasa terkini, notifikasi push untuk status permohonan
- **💰 Penjimatan** - Rakyat jimat masa & kos perjalanan, kerajaan jimat kos pembangunan 50+ app
- **👤 Profil Digital Terpusat** - Isi sekali, guna berulang untuk semua transaksi kerajaan

## 🏛️ Agensi Termasuk (Contoh)

| Agensi | Perkhidmatan Utama |
|--------|-------------------|
| **JPN** | Kad Pengenalan, Sertifikat Kelahiran/Perkahwinan/Kematian |
| **JPJ** | Lesen Memandu, Roadtax, Bayaran Saman |
| **LHDN** | e-Filing, Bayaran Cukai, Semakan Status |
| **KWSP** | Semakan Simpanan, Pengeluaran, i-Akaun |
| **PERKESO** | Insurans Sosial, EIS, Kemalangan Kerja |
| **MOH** | Temujanji Kesihatan, Rekod Kesihatan, MySejahtera |
| **MOE** | Pendaftaran Sekolah, Biasiswa, PTPTN |
| **PDRM** | Laporan Polis, Saman, Sijil Baik |
| **Imigresen** | Pasport, Visa, Permit Kerja |
| **SPA** | Jawatan Kosong Kerajaan, Permohonan Online |

## 🛠️ Teknologi

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Variables + Custom Properties (No external CSS framework)
- **PWA**: next-pwa (Workbox)
- **Icons**: SVG (Inline)
- **Fonts**: Inter (Google Fonts)

## 🚀 Mulakan

### Prasyarat
- Node.js 18+
- npm 9+

### Pemasangan

```bash
# Clone repository
git clone https://github.com/cgtechvibes01/1goapp.git
cd 1goapp

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di pelayar.

### Build untuk Production

```bash
npm run build
npm run start
```

## 📁 Struktur Projek

```
1goapp/
├── app/                    # Next.js App Router
│   ├── globals.css         # Global styles & CSS variables
│   ├── layout.tsx          # Root layout dengan PWA meta
│   └── page.tsx            # Homepage
├── components/             # React Components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Services.tsx
│   ├── Features.tsx
│   ├── CTA.tsx
│   ├── Footer.tsx
│   └── InstallPrompt.tsx
├── public/                 # Static assets
│   ├── manifest.json       # PWA Manifest
│   ├── sw.js               # Service Worker
│   └── icons/              # PWA Icons (SVG)
├── next.config.js          # Next.js + PWA config
├── tsconfig.json           # TypeScript config
└── package.json
```

## 📱 PWA Features

- **Install Prompt** - Auto prompt untuk pasang ke home screen
- **Offline Support** - Cache strategi untuk static assets & API
- **Push Notifications** - Notifikasi status permohonan, tempoh tamat
- **Background Sync** - Sync data apabila online kembali
- **App Shortcuts** - Akses cepat ke JPN, JPJ, LHDN, KWSP

## 🎨 Design System

### Warna Utama
```css
--primary: #0056a0;      /* Biru Kerajaan */
--secondary: #007b3f;    /* Hijau Kerajaan */
--accent: #ffb800;       /* Emas Malaysia */
```

### Tipografi
- **Font**: Inter (400, 500, 600, 700, 800)
- **Scale**: Fluid typography dengan clamp()

### Border Radius
- **Default**: 12px
- **Buttons**: 12px
- **Cards**: 12px

## ♿ Aksesibiliti (WCAG 2.1 AA)

- Semantic HTML5
- ARIA labels & roles
- Focus management
- Color contrast ratio ≥ 4.5:1
- Keyboard navigation
- Screen reader support
- Reduced motion support

## 🌐 Bahasa

- **Default**: Bahasa Malaysia (ms)
- **Sokongan**: English (en) - *akan datang*

## 🔒 Keselamatan

- Content Security Policy (CSP)
- Strict Transport Security (HSTS)
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: geolocation=(), microphone=(), camera=()

## 📊 Analytics & Monitoring

- Google Analytics 4 (GA4)
- Google Tag Manager (GTM)
- Web Vitals monitoring
- Error tracking (Sentry - *akan datang*)

## 🤝 Menyumbang

1. Fork repository
2. Buat branch baru (`git checkout -b feature/nama-fitur`)
3. Commit perubahan (`git commit -m 'feat: tambah ciri baru'`)
4. Push ke branch (`git push origin feature/nama-fitur`)
5. Buka Pull Request

## 📄 Lesen

Hak Cipta © 2024 CG Tech Vibes. Semua hak terpelihara.

Projek ini dibangunkan untuk tujuan demonstrasi konsep portal kerajaan terpusat.

## 📞 Hubungi

- **Website**: [1goapp.gov.my](https://1goapp.gov.my)
- **Email**: hello@1goapp.gov.my
- **GitHub**: [github.com/cgtechvibes01/1goapp](https://github.com/cgtechvibes01/1goapp)

---

**Dibangunkan dengan ❤️ untuk Rakyat Malaysia** 🇲🇾