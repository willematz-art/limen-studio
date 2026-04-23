import type { Metadata } from 'next';
import '@/styles/globals.css';

import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';

export const metadata: Metadata = {
  metadataBase: new URL('https://limen.studio'),
  title: {
    default: 'LIMEN — Digital experiences at the threshold of craft & technology',
    template: '%s · LIMEN',
  },
  description:
    'A design & technology studio building brands, products, and digital experiences with uncompromising craft. Based in Paris and Amsterdam.',
  keywords: ['design studio', 'brand identity', 'digital experience', 'web design', 'Paris', 'Amsterdam'],
  authors: [{ name: 'Limen Studio' }],
  openGraph: {
    title: 'LIMEN',
    description: 'A design & technology studio. Paris & Amsterdam.',
    url: 'https://limen.studio',
    siteName: 'LIMEN',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LIMEN',
    description: 'A design & technology studio. Paris & Amsterdam.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Limen Studio',
              url: 'https://limen.studio',
              logo: 'https://limen.studio/logo.svg',
              sameAs: [
                'https://instagram.com/limen.studio',
                'https://www.linkedin.com/company/limen-studio',
              ],
              address: [
                {
                  '@type': 'PostalAddress',
                  streetAddress: '[Street]',
                  addressLocality: 'Paris',
                  postalCode: '[PostalCode]',
                  addressCountry: 'FR',
                },
                {
                  '@type': 'PostalAddress',
                  streetAddress: '[Street]',
                  addressLocality: 'Amsterdam',
                  addressCountry: 'NL',
                },
              ],
            }),
          }}
        />
      </head>
      <body className="noise-overlay">
        <SmoothScroll>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
