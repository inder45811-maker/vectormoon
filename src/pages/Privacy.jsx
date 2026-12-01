import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/ui/PageHero'
import { pageSeo } from '../data/seo'
import { openConsentSettings } from '../utils/consent'

const H2 = ({ children }) => <h2 className="mt-12 mb-3 text-xl font-bold text-white">{children}</h2>
const P = ({ children }) => <p className="mb-4 text-sm leading-relaxed text-text-secondary">{children}</p>
const UL = ({ children }) => (
  <ul className="mb-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text-secondary">{children}</ul>
)
const A = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-cyan underline">
    {children}
  </a>
)

export default function Privacy() {
  const seo = pageSeo({
    title: 'Privacy & Cookie Policy | VectorMoon',
    description:
      'How VectorMoon handles enquiries, Meta lead ads, MoonLine (our AI receptionist), and which third-party services the site uses.',
    path: '/privacy-policy/',
  })

  return (
    <>
      <Seo {...seo} />
      <PageHero eyebrow="Privacy" title="Privacy &" highlight="cookie policy." subtitle="Effective date: 1 December 2026" compact />
      <section className="section-pad pt-2" style={{ background: '#0B1020' }}>
        <article className="mx-auto max-w-[760px] px-5">
          <P>
            This policy explains what personal data VectorMoon collects when you visit{' '}
            <strong className="text-white">vectormoon.co.uk</strong>, send us an enquiry, or fill in a lead form on
            our Facebook or Instagram adverts, which services process it, and the choices you have. It also explains
            how MoonLine, our AI receptionist, handles calls. We follow the UK GDPR, the Data Protection Act 2018 and
            the Privacy and Electronic Communications Regulations (PECR).
          </P>

          <H2>1. Who we are</H2>
          <P>
            VectorMoon is a web design studio based in Coventry, West Midlands, working with businesses across the UK.
            We also provide MoonLine, an AI receptionist, and other automation work. We are the controller for personal data we
            collect about website visitors and enquirers, as described below. For the MoonLine service, the
            client business is the controller of caller data and we act as their processor (see section 6). Contact:{' '}
            <a href="mailto:indi@vectormoon.co.uk" className="text-cyan underline">indi@vectormoon.co.uk</a> ·{' '}
            <a href="tel:07341555160" className="text-cyan underline">07341 555160</a>.
          </P>

          <H2>2. Enquiries (contact form, email, phone)</H2>
          <P>
            When you use the enquiry form we receive your name, email address and message, plus anything you choose to
            add: phone number, current website and the package you&apos;re interested in. We use it only to reply,
            prepare a proposal and, if you go ahead, deliver the project. Lawful basis: steps taken at your request
            before entering into a contract, and our legitimate interest in answering enquiries.
          </P>
          <P>
            The form is delivered by <strong className="text-white">FormSubmit</strong> (formsubmit.co), a
            third-party form-to-email service. Your submission passes through FormSubmit&apos;s servers before it
            reaches our inbox. See <A href="https://formsubmit.co/privacy.html">FormSubmit&apos;s privacy policy</A>.
            Our email is hosted by Google Workspace.
          </P>

          <H2>3. Leads from Meta (Facebook and Instagram)</H2>
          <P>
            If you submit a lead form on one of our Facebook or Instagram adverts (an Instant Form), we receive the
            answers you give. That is typically your name, email address, phone number, and answers about your
            business and trade.
          </P>
          <P>
            We use this only to reply to your enquiry and, if you want to go further, to arrange a mockup or a demo.
            Lawful basis: steps taken at your request before entering into a contract, and our legitimate interest in
            answering enquiries from people who asked us to get in touch.
          </P>
          <P>
            The source of this data is <strong className="text-white">Meta Platforms Ireland Limited</strong>, which
            also acts as a processor when it collects the form and passes the lead to us. See{' '}
            <A href="https://www.facebook.com/privacy/policy/">Meta&apos;s privacy policy</A>.
          </P>
          <P>
            Leads that do not become projects are kept for up to 24 months, then deleted, in line with other
            enquiries (see section 8).
          </P>

          <H2>4. Cookies and similar technologies</H2>
          <P>
            Nothing non-essential loads until you choose. On your first visit we ask whether you accept cookies for
            the services below. Your choice is saved in your browser&apos;s local storage (key{' '}
            <code className="text-white/80">vm-consent-v1</code>). That is the only thing stored before you accept.
            You can change your mind at any time:{' '}
            <button type="button" onClick={openConsentSettings} className="text-cyan underline">
              open cookie settings
            </button>
            .
          </P>
          <UL>
            <li>
              <strong className="text-white">Google Analytics 4</strong> (Google, measurement ID G-66ZRT7NPNW), only if
              you accept. It records the pages you view, how you arrived (e.g. a search or a link in an email), device
              and browser type, approximate location (derived from your IP address, which GA4 does not store), and
              actions such as sending the enquiry form or tapping our phone number or email address. Cookies:{' '}
              <code className="text-white/80">_ga</code> and <code className="text-white/80">_ga_*</code>, up to 2
              years. Purpose: understanding which pages bring enquiries.
            </li>
            <li>
              <strong className="text-white">Google Ads conversion measurement</strong>, only if you accept. It runs
              through the same Google tag and tells us whether visits from our Google ads lead to enquiries. Cookies
              such as <code className="text-white/80">_gcl_au</code> (around 90 days). We use Google Consent Mode v2,
              so if you reject, Google tags are not loaded at all.
            </li>
            <li>
              <strong className="text-white">Tidio live chat</strong> (Tidio LLC). It is only loaded if you click
              &ldquo;Chat&rdquo; and either accepted cookies or confirm you&apos;re happy for chat to load. Tidio then
              processes the messages you type, any name or email you give, your IP address and device information, and
              stores identifiers in cookies/local storage to keep the conversation going. See{' '}
              <A href="https://www.tidio.com/privacy-policy/">Tidio&apos;s privacy policy</A>.
            </li>
          </UL>
          <P>
            Google&apos;s use of data is described at{' '}
            <A href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites that use its services</A>.
          </P>

          <H2>5. Other services that see technical data</H2>
          <UL>
            <li>
              <strong className="text-white">Hosting:</strong> the site is hosted on GitHub Pages (GitHub, Inc.), which
              processes IP addresses in server logs to deliver and secure the site.
            </li>
          </UL>

          <H2>6. MoonLine AI receptionist</H2>
          <P>
            This is a separate service we provide to client businesses, under the name MoonLine by Vector Moon.
            When someone rings a client who uses it, an AI assistant may answer the call. Callers are told at the
            start that they are speaking to an assistant, and that the call may be recorded.
          </P>
          <P>
            Calls may be recorded and transcribed for the client business, so they can see what was said. After the
            call we send the client a short summary by text message and/or email: who rang, their number, what they
            want, and whether a job was booked or a message was left. If a call is missed, the caller may get a short
            service text with a way to reach the business.
          </P>
          <P>
            The client business is the controller of this personal data. VectorMoon acts as their processor: we only
            use the recordings, transcripts and summaries to provide the service, as the client instructs us to.
          </P>
          <P>
            To run the service we use our voice AI and telephony providers, which process the audio, transcripts and
            the phone numbers involved, and may send the text messages. Some of those providers may be outside the UK
            (see section 7).
          </P>
          <P>
            We keep recordings, transcripts and summaries only as needed to provide the service, and as agreed with
            the client, then delete or return them when the service ends or the client asks us to.
          </P>

          <H2>7. Sharing and international transfers</H2>
          <P>
            We don&apos;t sell personal data and we don&apos;t send marketing emails unless you ask us to stay in touch.
            The providers above act as processors or independent controllers for their own services. Some of them
            (Google, GitHub, Tidio, FormSubmit, Meta Platforms Ireland, and our voice AI and telephony providers) may
            process data outside the UK. Where they do, they rely on UK adequacy regulations (including the UK–US data
            bridge where the provider is certified) or the UK International Data Transfer Addendum / standard
            contractual clauses. We may also share data with our accountant or legal advisers where the law requires
            it.
          </P>

          <H2>8. How long we keep data</H2>
          <UL>
            <li>Enquiries that don&apos;t become projects, including Meta lead-form enquiries: up to 24 months, then deleted.</li>
            <li>Client project and billing records: 6 years, for UK tax and accounting rules.</li>
            <li>Google Analytics data: retained for the period set in our GA4 account (maximum 14 months for event-level data).</li>
            <li>
              MoonLine recordings, transcripts and summaries: only as needed to provide the service, and as
              agreed with the client business, then deleted or returned.
            </li>
          </UL>

          <H2>9. Your rights</H2>
          <P>
            You can ask for a copy of your data, or ask us to correct it, delete it, restrict or object to its use, or
            move it to another provider. Where we rely on consent (analytics, ads, chat) you can withdraw it at any time
            in cookie settings. If your data was collected because you rang a client who uses MoonLine,
            please contact that business first, as they are the controller; we will help them if they ask us to.
            Email{' '}
            <a href="mailto:indi@vectormoon.co.uk" className="text-cyan underline">indi@vectormoon.co.uk</a> and
            we&apos;ll respond within one month. If you&apos;re unhappy with our response you can complain to the{' '}
            <A href="https://ico.org.uk/make-a-complaint/">Information Commissioner&apos;s Office (ICO)</A>.
          </P>

          <H2>10. Security</H2>
          <P>
            The site is served over HTTPS. Access to our email and business accounts is restricted and protected with
            strong authentication.
          </P>

          <H2>11. Changes</H2>
          <P>
            If we change how we use data (for example, adding or removing a service above), we&apos;ll update this
            page and its effective date.
          </P>

          <p className="mt-12 text-sm">
            <Link to="/contact/" className="text-cyan underline">
              Contact us
            </Link>
          </p>
        </article>
      </section>
    </>
  )
}
