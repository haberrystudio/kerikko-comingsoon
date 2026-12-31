import type { Lang } from '@/lib/i18n';
import { WHATSAPP } from '@/lib/seo';

export const WHATSAPP_LABEL: Record<Lang, string> = {
  en: 'Follow our WhatsApp channel',
  ml: 'WhatsApp ചാനൽ ഫോളോ ചെയ്യൂ',
};

const BUTTON: Record<Lang, string> = {
  en: 'Follow on WhatsApp',
  ml: 'WhatsApp-ൽ ഫോളോ ചെയ്യൂ',
};

export function WhatsAppLink({ lang }: { lang: Lang }) {
  return (
    <a className="btn wa" href={WHATSAPP} target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.8-.4-1.5-.8-2.1-1.5-.6-.6-1-1.3-1.3-1.8-.1-.3 0-.4.1-.5l.4-.5.3-.5v-.4L9.6 7.5c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.8.8-1 1.9-.6 3 .6 1.6 1.6 2.9 2.9 4 1.4 1.2 2.8 1.9 4.3 2.1.8.1 1.6-.2 2.2-.8.4-.4.5-.9.5-1.3 0-.1-.2-.2-.5-.3Z" />
      </svg>
      {BUTTON[lang]}
    </a>
  );
}
