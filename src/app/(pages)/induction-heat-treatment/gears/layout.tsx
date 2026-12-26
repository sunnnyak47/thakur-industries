import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Gear Induction Hardening in Ludhiana | Thakur Industries',
  description: 'Gear induction hardening in Ludhiana, Punjab for pinions, ring gears and transmission gears. Surface hardening job work — get a quote.',
  alternates: { canonical: '/induction-heat-treatment/gears' },
  openGraph: {
    title: 'Gear Induction Hardening in Ludhiana | Thakur Industries',
    description: 'Gear induction hardening in Ludhiana, Punjab for pinions, ring gears and transmission gears. Surface hardening job work — get a quote.',
    url: 'https://thakurindustries.in/induction-heat-treatment/gears',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
