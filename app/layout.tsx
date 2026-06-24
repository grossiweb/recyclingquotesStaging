import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { JsonLd, organizationSchema, webSiteSchema } from '@/lib/schema';
import './globals.css';
import LayoutShell from '@/components/layout/LayoutShell';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Recycling Quotes — Free Recycling Quotes for Businesses Nationwide',
    template: '%s | Recycling Quotes',
  },
  description: 'Get free recycling quotes for electronics, metals, paper, plastics, pallets and more. Certified recycling services nationwide with free pickup.',
  metadataBase: new URL('https://recyclingquotes.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://recyclingquotes.com',
    siteName: 'Recycling Quotes',
    title: 'Recycling Quotes — Free Recycling Quotes for Businesses Nationwide',
    description: 'Get free recycling quotes for electronics, metals, paper, plastics, pallets and more. Certified recycling services nationwide with free pickup.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: 'https://recyclingquotes.com' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        <link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/favicon-16x16.png" sizes="16x16" type="image/png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined" rel="stylesheet" />
        <JsonLd data={organizationSchema} />
        <JsonLd data={webSiteSchema} />
        <script dangerouslySetInnerHTML={{ __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-M3QNC9R');` }} />
      </head>
      <body>
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M3QNC9R" height="0" width="0" style={{ display: 'none', visibility: 'hidden' }} /></noscript>
        <LayoutShell>
          {children}
        </LayoutShell>
      </body>
    </html>
  );
}
