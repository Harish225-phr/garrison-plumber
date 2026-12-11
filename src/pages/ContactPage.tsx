import { Phone, Clock, ShieldCheck } from 'lucide-react';
import { useSeo, SITE_ORIGIN } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FinalCta } from '@/components/sections';
import { CallButton } from '@/components/CallButton';
import { BUSINESS, PHONE_DISPLAY, PHONE_TEL } from '@/data/business';

export default function ContactPage() {
  useSeo({
    title: `Contact Us | Pittsboro, NC Plumber — Call ${PHONE_DISPLAY}`,
    description: `Contact us by phone at ${PHONE_DISPLAY}. Based in ${BUSINESS.city}, ${BUSINESS.state}. Direct calls only — no forms, no email.`,
    canonical: `${SITE_ORIGIN}/contact`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Plumber',
      telephone: '+19193511356',
      url: `${SITE_ORIGIN}/contact`,
      image: `${SITE_ORIGIN}/favicon.svg`,
    },
  });

  return (
    <>
      <section className="border-b border-navy-100 bg-navy-50/40">
        <div className="container-wide py-10 md:py-14">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="mt-6 max-w-3xl">
            <span className="eyebrow">Contact</span>
            <h1 className="mt-3 font-display text-4xl font-bold text-navy-950 md:text-5xl text-balance">
              Contact Us
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-charcoal-600 text-pretty">
              The fastest way to reach us is a direct phone call. There are no forms, no email, and no chat — just a
              real person on the other end of the line.
            </p>
            <div className="mt-7">
              <CallButton size="lg" ctaLabel={`Call us at ${PHONE_DISPLAY}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-wide">
          <div className="grid gap-10 md:grid-cols-2 md:items-start lg:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-navy-100 md:p-8">
              <h2 className="font-display text-2xl font-bold text-navy-950">Call us</h2>
              <p className="mt-2 text-charcoal-600">
                One call reaches us directly. Describe what you are seeing and we will help you decide whether a visit
                makes sense.
              </p>
              <a
                href={PHONE_TEL}
                aria-label={`Call us at ${PHONE_DISPLAY}`}
                className="btn-primary btn-lg mt-5 w-full sm:w-auto"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-navy-100 md:p-8">
              <h2 className="font-display text-2xl font-bold text-navy-950">Service area</h2>
              <ul className="mt-4 space-y-4 text-charcoal-700">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 text-accent-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy-900">Phone</p>
                    <a href={PHONE_TEL} className="link-callout">{PHONE_DISPLAY}</a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-accent-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy-900">License</p>
                    <p>Fully licensed and insured — credentials available on request.</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 text-accent-700" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-navy-900">Hours</p>
                    <p>Call to confirm current hours and availability.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-navy-950 p-6 text-white md:p-8 md:col-span-2 lg:col-span-1">
              <h2 className="font-display text-2xl font-bold text-white">Where we work</h2>
              <p className="mt-2 text-navy-200">
                We are based in {BUSINESS.city}, {BUSINESS.state} and serve {BUSINESS.city} plus the surrounding
                areas — see the Service Areas page for confirmed coverage.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
