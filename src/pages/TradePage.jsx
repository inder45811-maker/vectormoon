import { Link, Navigate } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import { getTrade, trades } from '../data/trades'
import { subscriptionPlans, plans, subscriptionDisclosure } from '../data/pricing'
import { pageSeo, businessJsonLd } from '../data/seo'

export default function TradePage({ slug }) {
  const trade = getTrade(slug)
  if (!trade) return <Navigate to="/" replace />

  const others = trades.filter((t) => t.slug !== trade.slug)

  const seo = pageSeo({
    title: trade.title,
    description: trade.description,
    path: `/web-design-for-${trade.slug}`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: `Web design for ${trade.trade}`,
          description: trade.description,
          provider: businessJsonLd,
          areaServed: { '@type': 'Country', name: 'United Kingdom' },
          offers: subscriptionPlans.map((p) => ({
            '@type': 'Offer',
            name: p.name,
            price: String(p.priceValue),
            priceCurrency: 'GBP',
            description: `${p.blurb} Billed ${p.period}.`,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: trade.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
      ],
    },
  })

  return (
    <>
      <Seo {...seo} />
      <PageHero
        eyebrow={trade.eyebrow}
        title={trade.heroTitle}
        highlight={trade.highlight}
        subtitle={trade.subtitle}
        primaryCta={{ to: '/contact/?plan=essentials#enquiry', label: 'Get a free mockup' }}
        secondaryCta={{ to: '/pricing/', label: 'See pricing' }}
        compact
      />

      <section className="section-pad pt-4" style={{ background: '#0B1020' }}>
        <div className="mx-auto max-w-[900px] px-5">
          <h2 className="text-2xl font-bold md:text-3xl">
            Built for {trade.trade}, <span className="gradient-text">not a generic template</span>
          </h2>
          <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-text-secondary">
            {trade.intro.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-bold mb-6">What goes on the site</h2>
            <ul className="space-y-3">
              {trade.includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-text-secondary">
                  <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none" aria-hidden>
                    <path d="M3 8l3.5 3.5L13 4.5" stroke="#00C6FF" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Pricing for {trade.tradeSingular} websites</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {subscriptionPlans.map((p) => (
                <div
                  key={p.id}
                  className={`rounded-xl border p-5 ${
                    p.highlighted ? 'border-cyan/40 bg-satellite' : 'border-white/10 bg-nebula/60'
                  }`}
                >
                  <p className="text-sm text-text-secondary">{p.name}</p>
                  <p className="mt-1 text-2xl font-bold gradient-text">
                    {p.price}
                    <span className="ml-1 text-sm font-medium text-text-secondary">{p.period}</span>
                  </p>
                  <p className="mt-2 text-xs text-text-secondary">{p.blurb}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-text-secondary">
              Prefer to pay once? One-off sites start at {plans[0].price}.
            </p>
            <p className="mt-3 text-sm text-text-secondary">{subscriptionDisclosure}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact/?plan=essentials#enquiry"
                className="inline-flex rounded-full bg-cyan px-7 py-3 text-sm font-semibold text-void"
              >
                Get a free mockup
              </Link>
              <Link to="/pricing/" className="inline-flex rounded-full border border-electric/50 px-7 py-3 text-sm font-medium text-white">
                Full pricing
              </Link>
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Questions {trade.trade} usually ask</h2>
            <div className="space-y-4">
              {trade.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:border-cyan/30"
                >
                  <summary className="cursor-pointer list-none font-semibold text-white marker:content-none">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-4">Also built for other trades</h2>
            <div className="flex flex-wrap gap-3">
              {others.map((t) => (
                <Link
                  key={t.slug}
                  to={`/web-design-for-${t.slug}/`}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-text-secondary transition hover:border-cyan/40 hover:text-cyan"
                >
                  Web design for {t.trade}
                </Link>
              ))}
              <Link
                to="/web-design-coventry/"
                className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-text-secondary transition hover:border-cyan/40 hover:text-cyan"
              >
                Web design in Coventry
              </Link>
              <Link
                to="/moonline/"
                className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-sm text-text-secondary transition hover:border-cyan/40 hover:text-cyan"
              >
                MoonLine AI receptionist
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
