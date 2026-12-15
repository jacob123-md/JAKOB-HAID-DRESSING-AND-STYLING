import { useEffect, useState } from 'react'
import {
  ArrowDown, ArrowRight, Check, Clock3, Instagram,
  MapPin, Menu, Scissors, Sparkles, X,
} from 'lucide-react'
import BrandLogo from './BrandLogo'

const services = [
  { number: '01', title: 'The Signature Cut', detail: 'A tailored cut, finished to fit your style.', price: 'From $25', image: 'photo-1503951914875-452162b0f3f1' },
  { number: '02', title: 'Fresh Fade', detail: 'Clean lines and a seamless fade, every time.', price: 'From $20', image: 'photo-1621605815971-fbc98d665033' },
  { number: '03', title: 'Braids & Locs', detail: 'Protective styles with care in every detail.', price: 'From $45', image: 'photo-1529139574466-a303027c1d8b' },
]
const img = (id: string, width = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
const routeHref = (path: string) => `/JAKOB-HAID-DRESSING-AND-STYLING/#${path}`

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  return <header className="header">
    <span onClick={closeMenu}><BrandLogo /></span>
    <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>
      {menuOpen ? <X /> : <Menu />}
    </button>
    <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
      <a href={routeHref('/services')} onClick={closeMenu}>Services</a>
      <a href={routeHref('/story')} onClick={closeMenu}>Our story</a>
      <a href={routeHref('/visit')} onClick={closeMenu}>Visit us</a>
      <a className="nav-book" href="https://wa.me/256770760336" onClick={closeMenu}>Book an appointment <ArrowRight size={15} /></a>
    </nav>
  </header>
}

function Footer() {
  return <footer className="footer"><BrandLogo compact /><span className="footer-tag">LOOK GOOD. FEEL CONFIDENT. BE YOURSELF.</span><a className="social" href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a><span className="copyright">© 2025 JAKOB SALON</span></footer>
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <div className="intro-label"><span>{number}</span><span className="label-line" /> {children}</div>
}

function ServiceCards() {
  return <div className="service-grid">{services.map((service) => <article className="service-card" key={service.number}>
    <div className="service-photo" style={{ backgroundImage: `url(${img(service.image, 850)})` }}><span className="service-number">{service.number}</span><a className="service-arrow" href="https://wa.me/256770760336" aria-label={`Book ${service.title}`}><ArrowRight size={19} /></a></div>
    <div className="service-info"><div><h3>{service.title}</h3><p>{service.detail}</p></div><span className="price">{service.price}</span></div>
  </article>)}</div>
}

function HomePage() {
  return <>
    <section className="hero" id="home"><div className="hero-image" /><div className="hero-shade" />
      <div className="hero-content"><div className="eyebrow"><span /> YOUR STYLE, OUR PRIORITY</div>
        <h1>Look good.<br /><em>Feel confident.</em></h1>
        <p>Good hair has a way of changing everything.<br className="desktop-break" /> Come in as you are. Leave feeling like yourself.</p>
        <div className="hero-actions"><a className="button button-gold" href="https://wa.me/256770760336">Book your chair <ArrowRight size={16} /></a><a className="text-link" href={routeHref('/services')}>Explore services <ArrowDown size={15} /></a></div>
      </div><div className="hero-note"><Scissors size={16} /> GOOD HAIR. GOOD ENERGY.</div><div className="hero-index"><span>01</span> — 03</div>
    </section>
    <section className="intro home-intro"><SectionLabel number="01">A LITTLE ABOUT US</SectionLabel><div className="intro-copy">
      <h2>More than a haircut.<br /><em>A feeling.</em></h2><div className="intro-right"><p>At JAKOB, great grooming starts with feeling welcome. We bring skilled hands, thoughtful care and a little extra confidence to every chair — for every style, every texture, every you.</p><a href={routeHref('/story')} className="under-link">Meet JAKOB <ArrowRight size={16} /></a></div>
    </div></section>
    <section className="brand-essence"><div className="essence-motto"><span>OUR MOTTO</span><h2>Look good.<br /><em>Feel confident.</em><br />Be yourself.</h2></div><div className="essence-divider" /><div className="essence-purpose"><span>OUR MISSION</span><p>To deliver welcoming, quality hairdressing and grooming with care, creativity and professionalism for everyone.</p></div><div className="essence-divider" /><div className="essence-vision"><span>OUR VISION</span><p>To be the leading salon in our community and beyond, known for care, creativity and helping every person feel their best.</p><a className="under-link" href={routeHref('/story')}>The JAKOB story <ArrowRight size={16} /></a></div></section>
    <section className="home-services"><div><SectionLabel number="02">THE GOOD STUFF</SectionLabel><h2>Find your <em>fresh look.</em></h2><p>Thoughtful cuts and styling, tailored to you.</p></div><a className="button button-gold" href={routeHref('/services')}>Explore all services <ArrowRight size={16} /></a></section>
    <section className="home-visit"><div><SectionLabel number="03">YOUR CHAIR IS WAITING</SectionLabel><h2>Come on <em>in.</em></h2><p>Good people, good music and a great cut. We’d love to see you.</p></div><a className="under-link" href={routeHref('/visit')}>Plan your visit <ArrowRight size={16} /></a></section>
  </>
}

function ServicesPage() {
  return <div className="inner-page services-page"><div className="page-heading"><SectionLabel number="01">THE JAKOB SERVICE MENU</SectionLabel><h1>Find your <em>fresh look.</em></h1><p>From a quick clean-up to a whole new look, find the service that feels right for you.</p></div>
    <ServiceCards />
    <div className="service-note"><Scissors size={20} /><p>Not sure what to book? Tell us the look you have in mind and we’ll help you choose.</p><a className="under-link" href="https://wa.me/256770760336">Let’s talk <ArrowRight size={16} /></a></div>
  </div>
}

function StoryPage() {
  return <div className="inner-page story-page"><div className="story-hero"><div className="story-hero-image" /><div className="story-hero-copy"><SectionLabel number="02">OUR STORY</SectionLabel><h1>Every style<br />has a <em>story.</em></h1><p>JAKOB is a place to feel seen, feel welcome and leave feeling like your best self.</p></div></div>
    <section className="story-body"><h2>Good grooming<br /><em>starts with care.</em></h2><div><p>We believe a salon visit should feel as good as the result. That means a warm welcome, a careful listen and skilled hands that respect your personal style.</p><p>From modern cuts and fades to braids, locs and everyday grooming, we make space for every texture and every expression. You bring your ideas; we’ll bring the care and craft.</p></div></section>
    <section className="values-row story-values"><div className="value"><span className="value-icon"><Sparkles size={19} /></span><div><strong>Care in every detail</strong><small>Thoughtful service, start to finish.</small></div></div><div className="value"><span className="value-icon"><Scissors size={19} /></span><div><strong>Made for your style</strong><small>Looks that feel like you.</small></div></div><div className="value"><span className="value-icon"><Check size={19} /></span><div><strong>Good vibes, always</strong><small>A friendly seat is waiting.</small></div></div></section>
    <section className="purpose-grid"><div className="vision-panel"><span>OUR MISSION</span><p>To deliver welcoming, quality hairdressing and grooming with care, creativity and professionalism for everyone.</p></div><div className="vision-panel"><span>OUR VISION</span><p>To be the leading salon in our community and beyond, known for care, creativity and helping every person feel their best.</p></div></section>
    <div className="story-cta"><p>Come as you are.<br /><em>Leave feeling like you.</em></p><a className="button button-gold" href={routeHref('/visit')}>Come meet us <ArrowRight size={16} /></a></div>
  </div>
}

function VisitPage() {
  return <div className="inner-page visit-page"><div className="visit-page-photo" /><div className="visit-page-content"><SectionLabel number="03">YOUR CHAIR IS WAITING</SectionLabel><h1>Ready for a<br /><em>fresh start?</em></h1><p>Good people, good music and a great cut. Get in touch and we’ll save you a seat.</p>
    <a className="button button-gold" href="https://wa.me/256770760336">Book on WhatsApp <ArrowRight size={16} /></a>
    <div className="visit-details"><div><MapPin size={18} /><span>Find us at the salon<br /><small>Jakob Hairdressing & Styling</small></span></div><div><Clock3 size={18} /><span>Walk-ins welcome<br /><small>Appointments recommended</small></span></div></div>
    <p className="visit-contact">Call or message <a href="tel:+256770760336">+256 770 760336</a></p>
  </div></div>
}

function App() {
  const [path, setPath] = useState(() => window.location.hash.slice(1) || '/')
  useEffect(() => {
    const updatePath = () => setPath(window.location.hash.slice(1) || '/')
    window.addEventListener('hashchange', updatePath)
    return () => window.removeEventListener('hashchange', updatePath)
  }, [])
  const page = path === '/services' ? <ServicesPage /> : path === '/story' ? <StoryPage /> : path === '/visit' ? <VisitPage /> : <HomePage />
  return <main className={path === '/' ? 'site home-site' : 'site inner-site'}><Header />{page}<Footer /></main>
}

export default App
