
import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin, Star, ShieldCheck, History, ArrowRight } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { AboutSection } from '@/components/home/AboutSection';
import { ServicesOverview } from '@/components/home/ServicesOverview';
import { IndustriesServed } from '@/components/home/IndustriesServed';
import { MaterialExpertise } from '@/components/home/MaterialExpertise';
import { ProcessSection } from '@/components/home/ProcessSection';
import { ServiceArea } from '@/components/home/ServiceArea';
import { CTASection } from '@/components/home/CTASection';
import { Testimonials } from '@/components/home/Testimonials';
import { Faq } from '@/components/home/Faq';
import { JsonLd } from '@/components/shared/JsonLd';
import { SITE_NAME, SITE_URL, SITE_PHONE_NUMBER } from '@/lib/constants';

const TITLE = 'Induction Hardening Job Work in Ludhiana | Thakur Industries';
const DESCRIPTION =
  'Induction hardening & heat treatment job work in Ludhiana — gears, shafts, crankshafts to 52–62 HRC. 4.7★ rated, since 2005. Send drawing for a free quote.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'induction hardening near me',
    'induction hardening manufacturers Ludhiana',
    'best induction hardening company Ludhiana',
    'induction hardening company in Ludhiana',
    'heat treatment Ludhiana',
    'induction hardening Ludhiana',
    'heat treatment job work Punjab',
    'gear hardening Ludhiana',
    'shaft hardening Punjab',
    'induction hardening job work',
    'case hardening Ludhiana',
    'heat treatment company Punjab',
    'induction heat treatment Ludhiana',
    'surface hardening Punjab',
    'bearing race hardening',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#localbusiness`,
  name: SITE_NAME,
  description:
    'Leading induction hardening company and heat treatment manufacturer in Ludhiana, Punjab — gear, shaft, crankshaft, bearing and case hardening job work for automotive and industrial OEMs.',
  url: SITE_URL,
  telephone: SITE_PHONE_NUMBER,
  foundingDate: '2005',
  sameAs: [
    'https://thakurindustries.in',
    'https://www.google.com/maps/place/?q=place_id:2457170314635238',
  ],
  image: `${SITE_URL}/og-image.jpg`,
  priceRange: '₹₹',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1486/5, Street Number 1, Harkrishan Nagar, Shimlapuri',
    addressLocality: 'Ludhiana',
    addressRegion: 'Punjab',
    postalCode: '141003',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 30.86077018,
    longitude: 75.86673827,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '06:00',
      closes: '23:30',
    },
  ],
  areaServed: [
    'Ludhiana',
    'Mandi Gobindgarh',
    'Khanna',
    'Jalandhar',
    'Patiala',
    'Phagwara',
    'Ambala',
    'Chandigarh',
    'Delhi NCR',
    'Punjab',
    'North India',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.7',
    bestRating: '5',
    reviewCount: '72',
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <Hero />
      <AboutSection />
      <ServicesOverview />
      <IndustriesServed />
      <Testimonials />
      <MaterialExpertise />
      <ProcessSection />
      <ServiceArea />

      {/* SEO / local-intent trust section — H2 (single H1 lives in Hero) */}
      <section className="bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6 py-20 md:py-24">
          <div className="max-w-4xl mx-auto text-center">
            <p className="section-label justify-center inline-flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5" /> // SERVING LUDHIANA &amp; NORTH INDIA //
            </p>
            <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-8 leading-none">
              The Best <span className="text-primary">Induction Hardening Company</span> in Ludhiana
            </h2>
            <div className="space-y-5 text-base md:text-lg text-muted-foreground font-medium leading-relaxed">
              <p>
                Searching for <strong>induction hardening near me</strong>? {SITE_NAME} is one of the most trusted{' '}
                <Link href="/induction-heat-treatment" className="text-primary hover:underline font-bold">
                  induction hardening manufacturers in Ludhiana
                </Link>
                , delivering precision heat treatment job work to automotive, tractor and heavy-engineering OEMs
                across Punjab and North India. From our Shimlapuri workshop we serve nearby industrial clusters with
                consistent, certified results.
              </p>
              <p>
                As a leading <strong>induction hardening company in Ludhiana</strong>, we specialise in{' '}
                <Link
                  href="/induction-heat-treatment/induction-hardening-gears-ludhiana"
                  className="text-primary hover:underline font-bold"
                >
                  gear hardening
                </Link>
                ,{' '}
                <Link
                  href="/induction-heat-treatment/induction-hardening-shafts-ludhiana"
                  className="text-primary hover:underline font-bold"
                >
                  shaft hardening
                </Link>
                ,{' '}
                <Link
                  href="/induction-heat-treatment/crankshafts-induction-hardening-ludhiana"
                  className="text-primary hover:underline font-bold"
                >
                  crankshaft hardening
                </Link>{' '}
                and{' '}
                <Link href="/case-hardening-heat-treatment" className="text-primary hover:underline font-bold">
                  case hardening
                </Link>
                . Browse{' '}
                <Link href="/our-work" className="text-primary hover:underline font-bold">
                  our work
                </Link>{' '}
                or{' '}
                <Link href="/contact" className="text-primary hover:underline font-bold">
                  contact us
                </Link>{' '}
                for a same-day quotation.
              </p>
              <p>
                Planning a job? See our{' '}
                <Link href="/heat-treatment-job-work" className="text-primary hover:underline font-bold">
                  heat treatment job work in Ludhiana
                </Link>
                , check how{' '}
                <Link href="/induction-hardening-cost" className="text-primary hover:underline font-bold">
                  induction hardening cost per kg
                </Link>{' '}
                is calculated, or{' '}
                <Link href="/get-quote" className="text-primary hover:underline font-bold">
                  send your drawing for a quote within 24 hours
                </Link>
                .
              </p>
            </div>

            {/* Trust strip — rating, ISO, experience */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {[
                { icon: Star, label: '4.7★ · 72 Google Reviews' },
                { icon: ShieldCheck, label: 'ISO 9001 Certified' },
                { icon: History, label: 'Since 2005' },
              ].map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-tight px-4 py-2 rounded-full"
                >
                  <badge.icon className="h-3.5 w-3.5" />
                  {badge.label}
                </span>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-black uppercase italic tracking-tight px-7 py-3.5 rounded-2xl hover:opacity-90 transition-opacity"
              >
                Get a Free Quote <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Faq />
      <CTASection />
    </>
  );
}
