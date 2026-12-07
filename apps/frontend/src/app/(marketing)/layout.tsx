import type { Metadata } from 'next';
import '../global.scss';

export const metadata: Metadata = {
  title: 'Buzzly — All your social media. One place.',
  description: 'Plan, publish and manage your social media from one clear workspace with Buzzly.',
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
