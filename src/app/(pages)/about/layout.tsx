import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Thakur Industries | Heat Treatment in Ludhiana',
  description: 'Thakur Industries provides induction hardening and heat treatment job work in Ludhiana, Punjab for automotive, agricultural and industrial components.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Thakur Industries | Heat Treatment in Ludhiana',
    description: 'Thakur Industries provides induction hardening and heat treatment job work in Ludhiana, Punjab for automotive, agricultural and industrial components.',
    url: 'https://thakurindustries.in/about',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
