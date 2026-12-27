import Link from 'next/link';
import type { Lang, Localized } from '@/lib/i18n';

export function Chips({
  places,
  lang,
  page = '',
}: {
  places: { id: string; name: Localized }[];
  lang: Lang;
  page?: string;
}) {
  return (
    <ul className="chips">
      {places.map(({ id, name }) => (
        <li key={id}>
          {page ? (
            <Link href={`${page}#${id}`} prefetch={false}>
              {name[lang]}
            </Link>
          ) : (
            <a href={`#${id}`}>{name[lang]}</a>
          )}
        </li>
      ))}
    </ul>
  );
}
