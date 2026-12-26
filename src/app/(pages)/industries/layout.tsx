import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Industries We Serve | Thakur Industries Ludhiana',
  description: 'Induction hardening and heat treatment job work for automotive, agricultural and industrial machinery components across Ludhiana and Punjab.',
  alternates: { canonical: '/industries' },
  openGraph: {
    title: 'Industries We Serve | Thakur Industries Ludhiana',
    description: 'Induction hardening and heat treatment job work for automotive, agricultural and industrial machinery components across Ludhiana and Punjab.',
    url: 'https://thakurindustries.in/industries',
    siteName: 'Thakur Industries',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
