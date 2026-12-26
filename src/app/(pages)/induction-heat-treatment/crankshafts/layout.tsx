import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Crankshaft Hardening in Ludhiana | Thakur Industries',
  description: 'Induction hardening for crankshaft journals and fillets in Ludhiana, Punjab. Heat treatment job work for automotive and tractor crankshafts.',
  alternates: { canonical: '/induction-heat-treatment/crankshafts' },
  openGraph: {
    title: 'Crankshaft Hardening in Ludhiana | Thakur Industries',
    description: 'Induction hardening for crankshaft journals and fillets in Ludhiana, Punjab. Heat treatment job work for automotive and tractor crankshafts.',
    url: 'https://thakurindustries.in/induction-heat-treatment/crankshafts',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
