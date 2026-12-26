import type { Metadata } from 'next';

const TITLE = 'Contact Thakur Industries Ludhiana | Call & WhatsApp';
const DESCRIPTION =
  'Contact Thakur Industries, Ludhiana for heat treatment job work. Call 98158 22721 or WhatsApp your drawing — Mon–Sat 6 AM–11:30 PM, quote in 24 hours.';
const URL = 'https://thakurindustries.in/contact';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'induction hardening rate per kg',
    'heat treatment enquiry Ludhiana',
    'contact heat treatment company',
    'heat treatment quote Ludhiana',
    'induction hardening quote',
    'contact Thakur Industries',
    'induction hardening job work Ludhiana',
  ],
  alternates: { canonical: '/contact' },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
