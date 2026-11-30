
import './globals.css';
import type { Metadata } from 'next';
import ConditionalSiteLayout from '@/components/ConditionalSiteLayout';
import { business } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    default: 'Vegh Motors | Multi-Brand Motorcycle Service in Bengaluru',
    template: '%s | Vegh Motors',
  },
  description:
    'Book motorcycle servicing, repairs, maintenance, diagnostics, brake work, electrical repairs, and more at Vegh Motors in Sivanchetti Gardens, Bengaluru.',
  openGraph: {
    title: 'Vegh Motors | Multi-Brand Motorcycle Service in Bengaluru',
    description:
      'Independent multi-brand motorcycle service and repair in Bengaluru.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ConditionalSiteLayout>
          {children}
        </ConditionalSiteLayout>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'MotorcycleRepair',
              name: business.name,
              description: business.tagline,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Bengaluru',
                addressRegion: 'Karnataka',
                addressCountry: 'IN',
              },
              areaServed: 'Bengaluru',
            }),
          }}
        />
      </body>
    </html>
  );
}
