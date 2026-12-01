import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import BorderBeam from '../components/ui/BorderBeam'
import { subscriptionPlans, plans, carePlans, subscriptionDisclosure, receptionistPlans, receptionistDisclosure } from '../data/pricing'
import { businessJsonLd } from '../data/seo'
import { pageSeo } from '../data/seo'

export default function Pricing() {
  const seo = pageSeo({
    title: 'Website Design Pricing UK | From £79 a month — VectorMoon',
    description:
      'Websites for UK trades from £79 a month, nothing upfront, or pay once from £799. AI receptionist from £99 a month. Founding offer: no setup fee for the first 10 clients. Free mockup first.',
    path: '/pricing',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'VectorMoon website design packages',
      serviceType: 'Web design and development',
      provider: { '@id': businessJsonLd['@id'], '@type': 'ProfessionalService', name: 'VectorMoon' },
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      hasOfferCatalog: businessJsonLd.hasOfferCatalog,
    },
  })

  return (
    <>
      <Seo {...seo} />
      <PageHero
        eyebrow="Pricing"
        title="Nothing upfront."
        highlight="See the mockup first."
        subtitle="Pay monthly from £79, or buy a site outright from £799. The domain is registered in your name. An AI receptionist is available from £99 a month."
        compact
      />

      <section className="section-pad pt-4" style={{ background: '#0B1020' }}>
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">Pay monthly</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Websites from <span className="gradient-text">£79 a month</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-text-secondary md:text-base">
              {subscriptionDisclosure}
            </p>
          </div>
          <div className="mx-auto grid max-w-[800px] gap-6 md:grid-cols-2">
            {subscriptionPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                  plan.highlighted
                    ? 'border-cyan/40 bg-satellite shadow-[0_0_50px_rgba(0,198,255,0.12)]'
                    : 'border-white/10 bg-nebula/70'
                }`}
              >
                {plan.highlighted && <BorderBeam duration={7} />}
                {plan.highlighted && (
                  <span className="absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 rounded-full bg-cyan px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-void">
                    Default offer
                  </span>
                )}
                <h2 className="text-lg font-bold">{plan.name}</h2>
                <p className="mt-1 text-xs text-text-secondary">{plan.blurb}</p>
                <p className="mt-5 text-4xl font-bold gradient-text">
                  {plan.price}
                  <span className="ml-1 text-sm font-medium text-text-secondary">{plan.period}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-text-secondary">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none" aria-hidden>
                        <path d="M3 8l3.5 3.5L13 4.5" stroke="#00C6FF" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact/?plan=${plan.id}#enquiry`}
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                    plan.highlighted
                      ? 'bg-cyan text-void shadow-[var(--shadow-glow-cyan)]'
                      : 'border border-electric/50 text-white hover:bg-electric/10'
                  }`}
                >
                  Get a free mockup
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad pt-4" style={{ background: '#0B1020' }}>
        <div className="mx-auto max-w-[1100px] mb-10 text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">Pay once</p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            One-off sites, <span className="gradient-text">if you prefer</span>
          </h2>
        </div>
        <div className="mx-auto grid max-w-[1100px] gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'border-cyan/40 bg-satellite shadow-[0_0_50px_rgba(0,198,255,0.12)]'
                  : 'border-white/10 bg-nebula/70'
              }`}
            >
              {plan.highlighted && <BorderBeam duration={7} />}
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 rounded-full bg-cyan px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-void shadow-[0_2px_12px_rgba(0,198,255,0.5)]">
                  Recommended
                </span>
              )}
              <h2 className="text-lg font-bold">{plan.name}</h2>
              <p className="mt-1 text-xs text-text-secondary">{plan.blurb}</p>
              <p className="mt-5 text-4xl font-bold gradient-text">
                {plan.price}
                <span className="ml-1 text-sm font-medium text-text-secondary">{plan.period}</span>
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm text-text-secondary">
                    <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none">
                      <path d="M3 8l3.5 3.5L13 4.5" stroke="#00C6FF" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to={`/contact/?plan=${plan.id}#enquiry`}
                className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                  plan.highlighted
                    ? 'bg-cyan text-void shadow-[var(--shadow-glow-cyan)]'
                    : 'border border-electric/50 text-white hover:bg-electric/10'
                }`}
              >
                Get started with {plan.name}
              </Link>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-xl text-center text-sm text-text-secondary">
          One-off prices are agreed in writing before work starts.
        </p>
      </section>

      <section className="section-pad pt-4" style={{ background: '#0B1020' }}>
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">AI receptionist</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              An assistant on the phone, <span className="gradient-text">from £99 a month</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-text-secondary md:text-base">
              {receptionistDisclosure}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {receptionistPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  plan.highlighted
                    ? 'border-cyan/40 bg-satellite shadow-[0_0_50px_rgba(0,198,255,0.12)]'
                    : 'border-white/10 bg-nebula/70'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-void">
                    Usual plan
                  </span>
                )}
                <h3 className="text-lg font-bold">{plan.shortName}</h3>
                <p className="mt-1 text-xs text-text-secondary">{plan.blurb}</p>
                <p className="mt-5 text-4xl font-bold gradient-text">
                  {plan.price}
                  <span className="ml-1 text-sm font-medium text-text-secondary">{plan.period}</span>
                </p>
                <p className="mt-2 text-sm text-text-secondary">{plan.minutes} minutes included</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-text-secondary">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none" aria-hidden>
                        <path d="M3 8l3.5 3.5L13 4.5" stroke="#00C6FF" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact/?plan=${plan.id}#enquiry`}
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                    plan.highlighted
                      ? 'bg-cyan text-void shadow-[var(--shadow-glow-cyan)]'
                      : 'border border-electric/50 text-white hover:bg-electric/10'
                  }`}
                >
                  Ask about {plan.shortName}
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link to="/ai-receptionist/" className="text-sm font-semibold text-cyan hover:underline">
              Full AI receptionist details and demo →
            </Link>
          </div>
        </div>
      </section>

      <section className="section-pad pt-4" style={{ background: '#0B1020' }}>
        <div className="mx-auto max-w-[1100px]">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">Care plans</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Keep it working <span className="gradient-text">after launch</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-text-secondary md:text-base">
              Rankings, reviews and content are the parts that keep paying off long after the build —
              a VectorMoon care plan handles the upkeep so you don&apos;t have to. Care plans for
              one-off sites start at £99/mo and can be cancelled any time. This is separate from the
              12-month website subscription. Growth Engine includes your first 3 months of SEO.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {carePlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  plan.highlighted
                    ? 'border-cyan/40 bg-satellite shadow-[0_0_50px_rgba(0,198,255,0.12)]'
                    : 'border-white/10 bg-nebula/70'
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-cyan px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-void">
                    Most popular
                  </span>
                )}
                <span className="mb-3 inline-block w-fit rounded-full border border-white/10 px-3 py-0.5 text-[11px] text-text-secondary">
                  {plan.for}
                </span>
                <h3 className="text-lg font-bold">{plan.name}</h3>
                <p className="mt-1 text-xs text-text-secondary">{plan.blurb}</p>
                <p className="mt-5 text-4xl font-bold gradient-text">
                  {plan.price}
                  <span className="ml-1 text-sm font-medium text-text-secondary">{plan.period}</span>
                </p>
                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2 text-sm text-text-secondary">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none">
                        <path d="M3 8l3.5 3.5L13 4.5" stroke="#00C6FF" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/contact/?plan=care&care=${encodeURIComponent(plan.name)}#enquiry`}
                  className={`mt-8 block rounded-full py-3 text-center text-sm font-semibold transition ${
                    plan.highlighted
                      ? 'bg-cyan text-void shadow-[var(--shadow-glow-cyan)]'
                      : 'border border-electric/50 text-white hover:bg-electric/10'
                  }`}
                >
                  Talk to us
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
