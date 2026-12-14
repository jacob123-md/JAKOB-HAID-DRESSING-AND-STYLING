export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return <a className={compact ? 'brand brand-compact' : 'brand'} href="/" aria-label="JAKOB Salon home">
    <svg className="brand-mark" viewBox="0 0 52 52" role="img" aria-label="JAKOB crowned J logo">
      <circle cx="26" cy="27" r="22.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M14 18.5 11.5 8.5l8 5 6.5-9 6.5 9 8-5L38 18.5H14Z" fill="currentColor" />
      <path d="M18 22h16v2.4h-6.2v12.1c0 4.1-2.3 6.4-6.3 6.4-2.8 0-5-1.1-6.4-3.2l2.1-1.8c1.1 1.6 2.5 2.4 4.2 2.4 2.4 0 3.6-1.3 3.6-4V24.4H18V22Z" fill="currentColor" />
      <circle cx="11.5" cy="8.5" r="1.8" fill="currentColor" /><circle cx="26" cy="4.5" r="1.8" fill="currentColor" /><circle cx="40.5" cy="8.5" r="1.8" fill="currentColor" />
    </svg>
    <span className="brand-wordmark"><span className="brand-name">JAKOB</span><span className="brand-subname">HAIRDRESSING &amp; STYLING</span></span>
  </a>
}
