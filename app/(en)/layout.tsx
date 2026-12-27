import type { Viewport } from 'next';
import { preload } from 'react-dom';
import { GoogleTag } from '@/components/GoogleTag';
import '../globals.css';

export const viewport: Viewport = { themeColor: '#f3e6cd' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // The headline font for this language, so the first screen appears in one go.
  preload('/fonts/baloo-chettan-2-latin-800-normal.woff2', {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  });
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {children}
        <GoogleTag />
      </body>
    </html>
  );
}
