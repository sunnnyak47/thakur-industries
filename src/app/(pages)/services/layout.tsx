import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Heat Treatment Services in Ludhiana | Thakur Industries',
  description: 'Induction hardening, case hardening and surface hardening job work in Ludhiana, Punjab for gears, shafts, crankshafts and steel components.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Heat Treatment Services in Ludhiana | Thakur Industries',
    description: 'Induction hardening, case hardening and surface hardening job work in Ludhiana, Punjab for gears, shafts, crankshafts and steel components.',
    url: 'https://thakurindustries.in/services',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
