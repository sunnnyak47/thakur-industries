import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bearing Hardening in Ludhiana | Thakur Industries',
  description: 'Induction hardening for bearing races and bearing components in Ludhiana, Punjab. Surface hardening job work — send your drawing for a quote.',
  alternates: { canonical: '/induction-heat-treatment/bearings' },
  openGraph: {
    title: 'Bearing Hardening in Ludhiana | Thakur Industries',
    description: 'Induction hardening for bearing races and bearing components in Ludhiana, Punjab. Surface hardening job work — send your drawing for a quote.',
    url: 'https://thakurindustries.in/induction-heat-treatment/bearings',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
