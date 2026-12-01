import { Link } from 'react-router-dom'
import { openConsentSettings } from '../../utils/consent'

const nav = [
  { to: '/work/', label: 'Work' },
  { to: '/services/', label: 'Services' },
  { to: '/ai/', label: 'AI automation' },
  { to: '/ai/scorecard/', label: 'AI scorecard' },
  { to: '/moonline/', label: 'MoonLine AI Receptionist' },
  { to: '/web-design-for-plumbers/', label: 'Web design for plumbers' },
  { to: '/web-design-for-electricians/', label: 'Web design for electricians' },
  { to: '/web-design-for-builders/', label: 'Web design for builders' },
  { to: '/web-design-coventry/', label: 'Web Design Coventry' },
  { to: '/web-design-birmingham/', label: 'Web Design Birmingham' },
  { to: '/web-design-stratford-upon-avon/', label: 'Web Design Stratford-upon-Avon' },
  { to: '/web-design-wolverhampton/', label: 'Web Design Wolverhampton' },
  { to: '/web-design-bedworth/', label: 'Web Design Bedworth' },
  { to: '/web-design-nuneaton/', label: 'Web Design Nuneaton' },
  { to: '/web-design-warwick/', label: 'Web Design Warwick' },
  { to: '/web-design-leamington-spa/', label: 'Web Design Leamington Spa' },
  { to: '/pricing/', label: 'Pricing' },
  { to: '/contact/', label: 'Contact' },
  { to: '/privacy-policy/', label: 'Privacy' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] px-5 pt-14 pb-24 sm:pb-14" style={{ background: '#070a12' }}>
      <div className="mx-auto max-w-[1280px]">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <div className="mb-4 text-xl font-semibold">
              <span className="text-white">Vector</span>
              <span className="gradient-text">Moon</span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              Websites for UK trades and local businesses, from £79 a month with nothing upfront,
              plus MoonLine, an AI receptionist that can answer the calls you miss.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-cyan/80">
              Coventry · West Midlands · UK
            </p>
          </div>

          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">Explore</p>
            <ul className="space-y-2">
              {nav.map((item) =>
                item.external ? (
                  <li key={item.to}>
                    <a href={item.to} className="text-sm text-text-secondary transition hover:text-cyan">
                      {item.label}
                    </a>
                  </li>
                ) : (
                  <li key={item.to}>
                    <Link to={item.to} className="text-sm text-text-secondary transition hover:text-cyan">
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-text-secondary">Contact</p>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <a
                  href="mailto:indi@vectormoon.co.uk"
                  className="hover:text-cyan"
                >
                  indi@vectormoon.co.uk
                </a>
              </li>
              <li>
                <a
                  href="tel:07341555160"
                  className="hover:text-cyan"
                >
                  07341 555160
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/vectormoonstudios/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan"
                >
                  @vectormoonstudios
                </a>
              </li>
              {import.meta.env?.VITE_GBP_URL && (
                <li>
                  <a
                    href={import.meta.env.VITE_GBP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cyan hover:underline"
                  >
                    <span>Google Business Profile</span>
                    <span>↗</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-text-secondary">
            © 2026 VectorMoon. All rights reserved. ·{' '}
            <button type="button" onClick={openConsentSettings} className="underline hover:text-cyan">
              Cookie settings
            </button>
          </p>
          <p className="text-xs text-text-muted">Built for speed, SEO &amp; AI search visibility.</p>
        </div>
      </div>
    </footer>
  )
}
