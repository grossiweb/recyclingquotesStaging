import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Recycling Locations — 52+ US Cities',
  description: 'Free recycling pickup in 52+ US cities. Find certified recycling services near you.',
  alternates: { canonical: 'https://recyclingquotes.com/locations' },
};

export default function LocationsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
