import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shaft Induction Hardening in Ludhiana | Thakur Industries',
  description: 'Shaft induction hardening in Ludhiana, Punjab for drive shafts, axle shafts and PTO shafts. Heat treatment job work — send your drawing.',
  alternates: { canonical: '/induction-heat-treatment/shafts' },
  openGraph: {
    title: 'Shaft Induction Hardening in Ludhiana | Thakur Industries',
    description: 'Shaft induction hardening in Ludhiana, Punjab for drive shafts, axle shafts and PTO shafts. Heat treatment job work — send your drawing.',
    url: 'https://thakurindustries.in/induction-heat-treatment/shafts',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
