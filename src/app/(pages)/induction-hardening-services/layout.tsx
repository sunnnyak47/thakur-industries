import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Induction Hardening Services | Thakur Industries',
  description: 'Induction hardening services in Ludhiana, Punjab for gears, shafts, bearings and crankshafts. Send your drawing for a job work quote.',
  alternates: { canonical: '/induction-hardening-services' },
  openGraph: {
    title: 'Induction Hardening Services | Thakur Industries',
    description: 'Induction hardening services in Ludhiana, Punjab for gears, shafts, bearings and crankshafts. Send your drawing for a job work quote.',
    url: 'https://thakurindustries.in/induction-hardening-services',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
