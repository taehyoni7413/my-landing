import { useEffect, useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function useScrolledHeader() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8)

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  return isScrolled
}

function useScrollReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const targets = document.querySelectorAll('main > section, [data-reveal]')

    if (
      reducedMotion.matches ||
      !('IntersectionObserver' in window) ||
      targets.length === 0
    ) {
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return

          if (typeof target.animate === 'function') {
            target.animate(
              [
                { opacity: 0, transform: 'translateY(22px)' },
                { opacity: 1, transform: 'translateY(0)' },
              ],
              {
                duration: 680,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              },
            )
          }

          currentObserver.unobserve(target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' },
    )

    const stopRevealForReducedMotion = (event) => {
      if (!event.matches) return

      observer.disconnect()
      targets.forEach((target) => {
        target.getAnimations?.().forEach((animation) => animation.cancel())
      })
    }

    reducedMotion.addEventListener('change', stopRevealForReducedMotion)
    targets.forEach((target) => observer.observe(target))

    return () => {
      observer.disconnect()
      reducedMotion.removeEventListener('change', stopRevealForReducedMotion)
    }
  }, [])
}

function Icon({ name, className = '' }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4 4" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    compass: <><circle cx="12" cy="12" r="8.5" /><path d="m15.7 8.3-2.1 5.3-5.3 2.1 2.1-5.3 5.3-2.1Z" /></>,
    chart: <><path d="M4 19V5M4 19h16" /><path d="m7 15 3-4 3 2 5-7" /></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" /></>,
    bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    plane: <><path d="m3 11 18-8-8 18-2-8-8-2Z" /><path d="m11 13 5-5" /></>,
    trend: <><path d="M4 18 10 12l4 4 6-8" /><path d="M14 8h6v6" /></>,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    check: <path d="m5 12 4 4L19 6" />,
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function Header() {
  const isScrolled = useScrolledHeader()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#hero" aria-label={content.brand.name}>
          <span className="brand-mark" aria-hidden="true">ㅎ</span>
          <span className="brand-copy">
            <strong>{content.brand.name}</strong>
            <span>{content.brand.descriptor}</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label={content.brand.name}
        >
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-action" href="#waitlist">
          {content.hero.action}
          <Icon name="arrow" />
        </a>
      </div>
    </header>
  )
}

function MarketPreview() {
  const { chart } = content.hero

  return (
    <div className="market-card">
      <div className="market-card-header">
        <div>
          <p className="market-label">{chart.label}</p>
          <span className="market-period">{chart.history}</span>
        </div>
        <span className="demo-badge">{chart.demo}</span>
      </div>
      <div className="chart-area" aria-hidden="true">
        <div className="chart-grid" />
        <svg className="chart-svg" viewBox="0 0 520 230" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--primary)" stopOpacity=".19" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            className="forecast-area"
            d="M370 96 C405 86 425 110 452 97 S490 75 520 86 L520 151 C490 144 470 161 445 147 S405 153 370 140Z"
          />
          <path
            className="history-line"
            d="M0 164 C24 149 40 170 63 148 S98 121 119 138 S151 174 174 153 S206 126 227 140 S255 171 281 132 S311 116 331 127 S350 108 370 118"
          />
          <path
            className="forecast-line"
            d="M370 118 C405 102 421 132 450 120 S490 104 520 117"
          />
          <circle className="chart-dot" cx="370" cy="118" r="5" />
        </svg>
        <span className="chart-annotation">{chart.current}</span>
      </div>
      <div className="chart-legend">
        <span><i className="legend-history" />{chart.history}</span>
        <span><i className="legend-forecast" />{chart.forecast}</span>
      </div>
      <div className="market-card-footer">
        <span><Icon name="check" />{content.features.items[0].title}</span>
        <span>{content.features.items[2].title}<Icon name="arrow" /></span>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="hero-bubbles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="hero-inner page-container">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{content.hero.eyebrow}</p>
          <h1>{content.hero.title}</h1>
          <p className="hero-description">{content.hero.description}</p>
          <a className="primary-button" href="#waitlist">
            {content.hero.action}
            <Icon name="arrow" />
          </a>
          <div className="hero-footnote">
            <Icon name="check" />
            <span>{content.guidance.items[1].description}</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <MarketPreview />
          <div className="floating-note">
            <span className="floating-icon"><Icon name="chart" /></span>
            <span>{content.hero.chart.forecast}</span>
            <strong>{content.features.items[1].title}</strong>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#concerns" aria-label={content.navigation[1].label}>
        <span />
      </a>
    </section>
  )
}

function Concerns() {
  return (
    <section className="concerns-section section-pad" id="concerns" data-reveal>
      <div className="page-container">
        <SectionHeading
          eyebrow={content.concerns.eyebrow}
          title={content.concerns.title}
          description={content.concerns.description}
          centered
        />
        <div className="concern-list">
          {content.concerns.items.map((item) => (
            <article className="concern-item" key={item.number} data-reveal>
              <span className="concern-number">{item.number}</span>
              <span className="icon-tile muted"><Icon name={item.icon} /></span>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="features-section section-pad" id="features" data-reveal>
      <div className="page-container">
        <SectionHeading
          eyebrow={content.features.eyebrow}
          title={content.features.title}
          description={content.features.description}
          centered
        />
        <div className="feature-grid">
          {content.features.items.map((item) => (
            <article className="feature-card" key={item.number} data-reveal>
              <div className="feature-card-top">
                <span className="icon-tile"><Icon name={item.icon} /></span>
                <span className="card-number">{item.number}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function UseCases() {
  return (
    <section className="use-cases-section section-pad" id="use-cases" data-reveal>
      <div className="page-container">
        <SectionHeading
          eyebrow={content.useCases.eyebrow}
          title={content.useCases.title}
          centered
        />
        <div className="use-case-grid">
          {content.useCases.items.map((item) => (
            <article
              className={`use-case-card use-case-${item.icon}`}
              key={item.label}
              data-reveal
            >
              <div className="use-case-icon"><Icon name={item.icon} /></div>
              <div className="use-case-content">
                <span className="use-case-label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <Icon className="use-case-decoration" name={item.icon} />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Guidance() {
  return (
    <section className="guidance-section section-pad" id="guidance" data-reveal>
      <div className="page-container guidance-inner">
        <div className="guidance-heading">
          <span className="guidance-icon"><Icon name="bell" /></span>
          <SectionHeading
            eyebrow={content.guidance.eyebrow}
            title={content.guidance.title}
          />
        </div>
        <div className="guidance-list">
          {content.guidance.items.map((item) => (
            <article className="guidance-item" key={item.title} data-reveal>
              <Icon name="check" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq() {
  return (
    <section className="faq-section section-pad" id="faq" data-reveal>
      <div className="page-container">
        <SectionHeading
          eyebrow={content.faq.eyebrow}
          title={content.faq.title}
          centered
        />
        <div className="faq-list">
          {content.faq.items.map((item) => (
            <details className="faq-item" key={item.question} data-reveal>
              <summary>
                <h3>{item.question}</h3>
                <Icon name="arrow" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <div>
          <a className="brand footer-brand" href="#hero">
            <span className="brand-mark" aria-hidden="true">ㅎ</span>
            <span className="brand-copy"><strong>{content.brand.name}</strong></span>
          </a>
          <p>{content.footer.description}</p>
          <small>{content.footer.copyright}</small>
        </div>
        <a className="back-to-top" href="#hero">
          {content.footer.backToTop}<span>↑</span>
        </a>
      </div>
    </footer>
  )
}

function App() {
  useScrollReveal()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Concerns />
        <Features />
        <UseCases />
        <Faq />
        <Guidance />
        <Waitlist />
      </main>
      <Footer />
    </>
  )
}

export default App
