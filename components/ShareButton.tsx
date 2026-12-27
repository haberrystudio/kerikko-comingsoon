'use client';

import { useEffect, useState } from 'react';
import type { HomeText } from '@/content/home';

export function ShareButton({ text }: { text: HomeText['ticket'] }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = location.origin + location.pathname;
    try {
      if (navigator.share) return await navigator.share({ title: 'Kerikko', text: text.shareText, url });
      await navigator.clipboard.writeText(`${text.shareText} ${url}`);
      setCopied(true);
    } catch {} // closed the share sheet
  }

  return (
    <button type="button" className="btn share" onClick={share}>
      {copied ? text.copied : text.share}
    </button>
  );
}
