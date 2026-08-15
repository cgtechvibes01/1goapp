'use client'

interface InstallPromptProps {
  onInstall: () => void
  onDismiss: () => void
}

export default function InstallPrompt({ onInstall, onDismiss }: InstallPromptProps) {
  return (
    <div className="install-prompt" role="dialog" aria-labelledby="install-title" aria-describedby="install-desc">
      <div className="install-prompt-content">
        <div className="install-prompt-icon" aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12V7H5V6H5a2 2 0 00-2 2v7a2 2 0 002 2h7" />
            <path d="M3 5v14" />
            <path d="M17 21v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4" />
          </svg>
        </div>
        <div className="install-prompt-text">
          <h4 id="install-title" className="install-prompt-title">Pasang 1GoApp</h4>
          <p id="install-desc" className="install-prompt-desc">
            Pasang ke skrin utama untuk akses pantas seperti aplikasi biasa. Tiada keperluan ke Play Store atau App Store.
          </p>
        </div>
        <div className="install-prompt-actions">
          <button
            onClick={onInstall}
            className="btn btn-primary"
            style={{ padding: '10px 20px', fontSize: '0.875rem' }}
          >
            Pasang Sekarang
          </button>
          <button
            onClick={onDismiss}
            className="btn btn-outline"
            style={{ padding: '10px 20px', fontSize: '0.875rem' }}
          >
            Nanti Saja
          </button>
        </div>
      </div>
      <button
        onClick={onDismiss}
        aria-label="Tutup promosi pemasangan"
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'var(--background)',
          border: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--text-secondary)',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}