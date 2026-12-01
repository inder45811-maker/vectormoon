import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import BorderBeam from '../components/ui/BorderBeam'
import { receptionistPlans, receptionistDisclosure } from '../data/pricing'
import { pageSeo, businessJsonLd } from '../data/seo'

const BOOKING_URL = 'https://cal.com/vectormoon/chat'

const features = [
  {
    title: 'Answers calls 24/7',
    body: 'When you are on a job, or it is after hours, the assistant can pick up. It uses a script agreed with you: the work you take, the area you cover, and what must never be promised.',
  },
  {
    title: 'Books jobs into the calendar',
    body: 'If you want bookings, it can put a slot in your Google Calendar or Outlook, with buffers you set. You get a confirmation, and so does the caller.',
  },
  {
    title: 'A text summary after every call',
    body: 'When the call ends you get a short text: who rang, their number, what they want, and whether a job was booked or a message was left.',
  },
  {
    title: 'Missed-call text-back',
    body: 'If the call is not answered, or it drops almost immediately, the caller can get a short “sorry we missed you” text with a way to reach you. That text is a service message, not a sales offer.',
  },
]

const faqs = [
  {
    q: 'How much does MoonLine cost?',
    a: 'Starter is £99 a month for 100 minutes, Pro is £149 for 300 minutes, and Plus is £199 for 600 minutes. Founding offer: no setup fee for the first 10 clients, then £1,000 setup. Extra minutes are £0.45, £0.40 or £0.35 depending on the plan. The monthly fee runs for 90 days, then month to month.',
  },
  {
    q: 'What counts as a minute?',
    a: 'Minutes are inbound talk time with the assistant. Transfers through to your mobile can come out of the same allowance, so we are not arguing about legs. If a lot of calls are transferred, it is usually better to move up a tier.',
  },
  {
    q: 'Are callers told it is not a person?',
    a: 'Yes. Every caller is told they are speaking to an assistant, and that the call is recorded. That notice sits at the start of the call. We do not pretend it is a human receptionist.',
  },
  {
    q: 'Do you listen to every call yourself at 2am?',
    a: 'No. The assistant can answer at any hour. I deal with your questions on the next working day, unless we have agreed something else in writing.',
  },
  {
    q: 'What happens if the assistant gets something wrong?',
    a: 'You get the summary after the call, and we can change the script. Prices and rules only go on the line if you have given them. It will take a message rather than invent an answer.',
  },
  {
    q: 'Do I have to change the number on the van?',
    a: 'No. You keep your existing number. Missed calls and out-of-hours calls can divert to the assistant, or all calls, if you prefer.',
  },
  {
    q: 'Can I try it before I pay for setup?',
    a: 'Yes. Book a demo and you can hear how a call and the follow-up text work. The demo is not tied to your business until you agree to go ahead.',
  },
]

export default function AiReceptionist() {
  const seo = pageSeo({
    title: 'MoonLine AI Receptionist | From £99 a month — VectorMoon',
    description:
      'MoonLine by Vector Moon is an AI receptionist for UK trades: it answers calls 24/7, books the diary, texts you a summary, and sends a missed-call text-back. From £99 a month. Founding offer: no setup fee for the first 10 clients. Callers are told it is an assistant and that the call is recorded.',
    path: '/moonline',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: 'MoonLine by Vector Moon',
          description:
            'MoonLine by Vector Moon is an assistant that answers calls 24/7, books jobs into a calendar, texts a summary after every call, and can send a missed-call text-back. Callers are told it is an assistant and that the call is recorded.',
          provider: businessJsonLd,
          areaServed: { '@type': 'Country', name: 'United Kingdom' },
          offers: receptionistPlans.map((p) => ({
            '@type': 'Offer',
            name: p.name,
            price: String(p.priceValue),
            priceCurrency: 'GBP',
            description: `${p.blurb} ${p.minutes} minutes included. Setup: ${p.setup}.`,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map((f) => ({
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
        eyebrow="MoonLine"
        title="Never miss the call"
        highlight="while you are on the tools."
        subtitle="MoonLine by Vector Moon is an assistant that can answer 24/7, book a job into your calendar, and text you a summary when the call ends. Callers are told they are speaking to an assistant, and that the call is recorded."
        primaryCta={{ href: BOOKING_URL, label: 'Book a demo', external: true }}
        secondaryCta={{ to: '/contact/?plan=receptionist-pro#enquiry', label: 'Ask about a plan' }}
        compact
      />

      <section className="section-pad pt-4" style={{ background: '#0B1020' }}>
        <div className="mx-auto max-w-[1100px] px-5">
          <div className="grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-7">
                <h2 className="text-xl font-bold">{f.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{f.body}</p>
              </div>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-3xl rounded-xl border border-cyan/25 bg-cyan/5 px-5 py-4 text-sm leading-relaxed text-text-secondary">
            Every caller is told they are speaking to an assistant, and that the call is recorded.
            The assistant can pick up at any hour. I get back to you on the next working day, unless
            we have agreed something else in writing.
          </p>

          <div className="mt-20 text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-cyan">Plans</p>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Three monthly plans. <span className="gradient-text">Founding offer: no setup fee for the first 10 clients.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-text-secondary">
              {receptionistDisclosure}
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {receptionistPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  plan.highlighted
                    ? 'border-cyan/40 bg-satellite shadow-[0_0_50px_rgba(0,198,255,0.12)]'
                    : 'border-white/10 bg-nebula/70'
                }`}
              >
                {plan.highlighted && <BorderBeam duration={7} />}
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 z-20 -translate-x-1/2 rounded-full bg-cyan px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-void">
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
                  {plan.features.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-text-secondary">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0" fill="none" aria-hidden>
                        <path d="M3 8l3.5 3.5L13 4.5" stroke="#00C6FF" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      {item}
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
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full bg-cyan px-9 py-3.5 text-sm font-semibold text-void shadow-[0_0_30px_rgba(0,198,255,0.45)]"
            >
              Book a demo
            </a>
          </div>

          <div className="mx-auto mt-20 max-w-[800px]">
            <h2 className="mb-6 text-2xl font-bold">Questions before you book a demo</h2>
            <div className="space-y-4">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 open:border-cyan/30"
                >
                  <summary className="cursor-pointer list-none font-semibold text-white marker:content-none">
                    {f.q}
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-wrap justify-center gap-3 text-sm">
            <Link to="/pricing/" className="text-cyan hover:underline">
              Website pricing
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/web-design-for-plumbers/" className="text-cyan hover:underline">
              Websites for plumbers
            </Link>
            <span className="text-white/20">·</span>
            <Link to="/ai/" className="text-cyan hover:underline">
              Other AI services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
