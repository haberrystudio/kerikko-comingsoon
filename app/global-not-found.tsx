import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { GoogleTag } from '@/components/GoogleTag';
import { Header } from '@/components/Header';
import { PaperTitle } from '@/components/PaperTitle';
import './globals.css';

export const metadata: Metadata = {
  title: 'Page not found | Kerikko',
  robots: { index: false },
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
};

export default function NotFound() {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div className="sub">
          <Header lang="en" />
          <main>
            <div className="wrap lite">
              <div>
                <PaperTitle lines={['Wrong turn.', 'No road here.']} />
                <p className="lead">This page does not exist. Go back to the start, or see where Kerikko is headed.</p>
                <p className="lead" lang="ml">
                  ഈ പേജ് നിലവിലില്ല. തുടക്കത്തിലേക്ക് മടങ്ങാം.
                </p>
                <ul className="chips">
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li>
                    <a href="/ml" lang="ml">
                      മലയാളം
                    </a>
                  </li>
                  <li>
                    <Link href="/kerala">Kerala</Link>
                  </li>
                  <li>
                    <Link href="/india">India</Link>
                  </li>
                </ul>
              </div>
              <div className="ride">
                <div className="check" />
                <Image
                  src="/img/bike.webp"
                  width={520}
                  height={528}
                  alt="Kerikko motorcycle illustration"
                  loading="eager"
                />
              </div>
            </div>
          </main>
        </div>
        <GoogleTag />
      </body>
    </html>
  );
}
