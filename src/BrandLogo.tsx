import emblem from './assets/jakob-emblem.png'

export default function BrandLogo({ compact = false }: { compact?: boolean }) {
  return <a className={compact ? 'brand brand-compact' : 'brand'} href="/JAKOB-HAID-DRESSING-AND-STYLING/" aria-label="JAKOB Salon home">
    <img className="brand-mark" src={emblem} alt="JAKOB Salon crowned scissors and hair emblem" />
  </a>
}
