/**
 * Single source of truth for package names, prices and delivery times.
 * Used by /pricing, the homepage cards, the scope builder, location pages,
 * trade landing pages, the contact form package picker and the JSON-LD data.
 *
 * Monthly plans are the default offer. One-off packages are unchanged
 * for people who would rather pay once.
 */

export const subscriptionPlans = [
  {
    id: 'essentials',
    name: 'Essentials',
    price: '£79',
    priceValue: 79,
    priceFrom: false,
    delivery: '1–2 weeks',
    period: '/month',
    billing: 'monthly',
    blurb: 'Nothing upfront. A phone-first site, on a domain in your name.',
    features: [
      '£0 down, then £79 a month',
      '12-month minimum term, then rolling monthly',
      'Phone-first website with click-to-call and a quote form',
      'Pages for your services, and for the towns you actually cover',
      'Hosting, SSL and a domain registered in your name',
      'Basic on-page SEO set-up',
      'Free mockup first, no obligation',
      'Typical delivery: 1–2 weeks after you approve the mockup and send photos',
    ],
    highlighted: true,
  },
  {
    id: 'plus',
    name: 'Plus',
    price: '£99',
    priceValue: 99,
    priceFrom: false,
    delivery: '1–2 weeks',
    period: '/month',
    billing: 'monthly',
    blurb: 'Everything in Essentials, plus your Google profile and monthly edits.',
    features: [
      'Everything in Essentials',
      '£0 down, then £99 a month',
      '12-month minimum term, then rolling monthly',
      'Google Business Profile set up, or a tidy-up of the one you already have',
      'Small monthly edits: text, photos, prices, opening hours',
      'The domain is still registered in your name',
      'Free mockup first, no obligation',
    ],
    highlighted: false,
  },
]

export const plans = [
  {
    id: 'core',
    name: 'Core Build',
    price: '£799',
    priceValue: 799,
    priceFrom: false,
    delivery: '1–2 weeks',
    period: 'one-off',
    billing: 'one-off',
    blurb: 'Pay once for a sharp single-page site, if you would rather not subscribe',
    features: [
      'Single-page / landing site',
      'Custom high-end design',
      'Mobile-first + contact form',
      'Basic on-page SEO',
      '1 revision round',
      'Delivery: 1–2 weeks',
    ],
    highlighted: false,
  },
  {
    id: 'growth',
    name: 'Growth Engine',
    price: '£1,499',
    priceValue: 1499,
    priceFrom: false,
    delivery: '1–2 weeks',
    period: 'one-off',
    billing: 'one-off',
    blurb: 'Most popular one-off package for Coventry & West Midlands SMEs',
    features: [
      'Up to 5 SEO-ready pages',
      'Lead & booking capture',
      'Google Business Profile setup',
      '3 months local SEO',
      'Conversion copy + proof section',
      'Delivery: 1–2 weeks',
    ],
    highlighted: false,
  },
  {
    id: 'scale',
    name: 'Enterprise Scale',
    price: '£2,999+',
    priceValue: 2999,
    priceFrom: true,
    delivery: '3–4 weeks',
    period: 'project',
    billing: 'one-off',
    blurb: 'A larger site — e-commerce, CRM and a longer SEO run',
    features: [
      'Everything in Growth Engine',
      'E-commerce / full online store',
      'Booking & CRM integration',
      '6 months SEO + content engine',
      'Review funnel',
      'Quarterly performance report',
      'Delivery: 3–4 weeks',
    ],
    highlighted: false,
  },
]

export const carePlans = [
  {
    name: 'Protect',
    price: '£99',
    period: '/month',
    for: 'For Core Build clients',
    blurb: 'The site keeps working and I never think about it',
    features: [
      'Managed hosting + backups',
      'Uptime & speed monitoring',
      'Security & dependency updates',
      '30 min edits per month',
      'Monthly health report',
    ],
    highlighted: false,
  },
  {
    name: 'Growth Care',
    price: '£299',
    period: '/month',
    for: 'For Growth Engine clients',
    blurb: 'Keeps the phone ringing',
    features: [
      'Everything in Protect',
      'Ongoing local SEO (GBP, citations, keyword tracking)',
      'Review funnel — ask & reply',
      '1 content piece per month',
      'Monthly performance report with ROI number',
    ],
    highlighted: true,
  },
  {
    name: 'Scale Care',
    price: '£499',
    period: '/month',
    for: 'For Enterprise Scale clients',
    blurb: 'Runs without me',
    features: [
      'Everything in Growth Care',
      'Content engine (2–3 posts/mo)',
      'Monthly CRO sprint',
      'Quarterly strategy + report',
      'Same-day priority SLA',
    ],
    highlighted: false,
  },
]


export const receptionistBrand = 'MoonLine'
export const receptionistLockup = 'MoonLine by Vector Moon'

export const receptionistPlans = [
  {
    id: 'receptionist-starter',
    name: 'MoonLine Starter',
    shortName: 'Starter',
    price: '£99',
    priceValue: 99,
    priceFrom: false,
    period: '/month',
    billing: 'monthly',
    minutes: 100,
    overage: '£0.45 / min',
    setup: 'Founding offer: no setup fee for the first 10 clients, then £1,000',
    setupFrom: 0,
    blurb: 'For quieter firms, or overflow and out-of-hours calls only.',
    features: [
      'Answers calls 24/7',
      '100 minutes of inbound talk time a month',
      'Books jobs into your calendar',
      'Texts you a summary after every call',
      'Missed-call text-back to the caller',
      'Extra minutes at £0.45 each',
      'Founding offer: no setup fee for the first 10 clients, then £1,000',
    ],
    highlighted: false,
  },
  {
    id: 'receptionist-pro',
    name: 'MoonLine Pro',
    shortName: 'Pro',
    price: '£149',
    priceValue: 149,
    priceFrom: false,
    period: '/month',
    billing: 'monthly',
    minutes: 300,
    overage: '£0.40 / min',
    setup: 'Founding offer: no setup fee for the first 10 clients, then £1,000',
    setupFrom: 0,
    blurb: 'The usual fit for a trades firm diverting missed and out-of-hours calls.',
    features: [
      'Everything in Starter',
      '300 minutes of inbound talk time a month',
      'Extra minutes at £0.40 each',
      'Founding offer: no setup fee for the first 10 clients, then £1,000',
    ],
    highlighted: true,
  },
  {
    id: 'receptionist-plus',
    name: 'MoonLine Plus',
    shortName: 'Plus',
    price: '£199',
    priceValue: 199,
    priceFrom: false,
    period: '/month',
    billing: 'monthly',
    minutes: 600,
    overage: '£0.35 / min',
    setup: 'Founding offer: no setup fee for the first 10 clients, then £1,000',
    setupFrom: 0,
    blurb: 'For busier lines, or when almost every call is answered by the assistant.',
    features: [
      'Everything in Pro',
      '600 minutes of inbound talk time a month',
      'Extra minutes at £0.35 each',
      'Founding offer: no setup fee for the first 10 clients, then £1,000',
    ],
    highlighted: false,
  },
]

export const receptionistDisclosure =
  'MoonLine by Vector Moon. Monthly after the first 90 days. Minutes are inbound talk time. Founding offer: no setup fee for the first 10 clients, then £1,000 setup. Every caller is told they are speaking to an assistant, and that the call is recorded.'

export const subscriptionDisclosure =
  'Nothing upfront. Essentials is £79 a month, Plus is £99 a month. Both have a 12-month minimum term, then roll month to month. The domain is registered in your name. If you would rather pay once, one-off sites still start at £799.'

/** @deprecated use subscriptionDisclosure — kept so older imports do not break */
export const careDisclosure = subscriptionDisclosure

const allSellablePlans = [...subscriptionPlans, ...plans, ...receptionistPlans]

/** Find a plan from a ?plan= value (id, legacy id or name). */
export function findPlan(value) {
  if (!value) return null
  const v = String(value).toLowerCase().replace(/[^a-z]/g, '')
  const alias = {
    enterprise: 'scale',
    ecommerce: 'scale',
    enterprisescale: 'scale',
    corebuild: 'core',
    growthengine: 'growth',
    essential: 'essentials',
    monthly: 'essentials',
    essentialplus: 'plus',
    growthmonthly: 'plus',
    aireceptionist: 'receptionist-pro',
    receptionist: 'receptionist-pro',
    receptioniststarter: 'receptionist-starter',
    receptionistpro: 'receptionist-pro',
    receptionistplus: 'receptionist-plus',
  }
  const id = alias[v] || v
  return allSellablePlans.find((p) => p.id === id || p.name.toLowerCase().replace(/[^a-z]/g, '') === id) || null
}

export const formatGBP = (n) => `£${Number(n).toLocaleString('en-GB')}`
