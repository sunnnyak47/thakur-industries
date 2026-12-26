import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bearing Race Hardening in Ludhiana | Thakur Industries',
  description: 'Bearing race induction hardening in Ludhiana, Punjab for automotive and industrial bearings. Surface hardening job work — get a quote today.',
  alternates: { canonical: '/induction-heat-treatment/induction-hardening-bearings-ludhiana' },
  openGraph: {
    title: 'Bearing Race Hardening in Ludhiana | Thakur Industries',
    description: 'Bearing race induction hardening in Ludhiana, Punjab for automotive and industrial bearings. Surface hardening job work — get a quote today.',
    url: 'https://thakurindustries.in/induction-heat-treatment/induction-hardening-bearings-ludhiana',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
