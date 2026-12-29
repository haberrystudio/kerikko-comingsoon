'use client';

import { useEffect, useRef, useState } from 'react';
import type { HomeText } from '@/content/home';
import { restoreDraft } from '@/lib/draft';
import type { Lang } from '@/lib/i18n';
import { contactOf, ROLES } from '@/lib/signup';
import { RouteFields } from './RouteFields';
import { ShareButton } from './ShareButton';
import { WhatsAppLink } from './WhatsAppLink';

type Problem = 'contactError' | 'saveError' | null;

export function WaitlistTicket({ lang, text }: { lang: Lang; text: HomeText['ticket'] }) {
  const [problem, setProblem] = useState<Problem>(null);
  const [busy, setBusy] = useState(false);
  const [joined, setJoined] = useState<{ trip: string } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const contact = useRef<HTMLInputElement>(null);
  const ticket = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (form.current) restoreDraft(form.current);
  }, []);

  useEffect(() => {
    if (!joined) return;
    done.current?.focus({ preventScroll: true });
    ticket.current?.scrollIntoView({ block: 'nearest' });
  }, [joined]);

  function refuseContact() {
    setProblem('contactError');
    contact.current?.focus();
  }

  async function join(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    if (!contactOf(data.contact)) return refuseContact();

    setProblem(null);
    setBusy(true);
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang }),
        signal: AbortSignal.timeout(15_000),
      });
      if (response.status === 422) return refuseContact();
      if (!response.ok) throw new Error(`status ${response.status}`);
      const from = data.from.trim();
      const to = data.to.trim();
      setJoined({ trip: from && to ? `${from} → ${to}` : '' });
    } catch {
      setProblem('saveError');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ticket" id="join" ref={ticket}>
      <div className="thead d">
        <span>{text.title}</span>
        <span>{text.comingSoon}</span>
      </div>
      {joined ? (
        <div className="done" tabIndex={-1} ref={done}>
          <div className="stamp d">{text.joined}</div>
          {joined.trip && <p className="trip d">{joined.trip}</p>}
          <p>{text.joinedText}</p>
          <p>{text.community}</p>
          <WhatsAppLink lang={lang} />
          <ShareButton text={text} />
        </div>
      ) : (
        // "post" keeps a contact out of the address bar if someone submits before the page is ready.
        <form noValidate method="post" onSubmit={join} ref={form}>
          <RouteFields lang={lang} text={text} />
          <div className="perf" />
          <fieldset>
            <legend>{text.iWantTo}</legend>
            <div className="seg">
              {ROLES.map((role) => (
                <label key={role}>
                  <input type="radio" name="role" value={role} defaultChecked={role === 'ride'} />
                  <span>{text.roles[role]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="contact">{text.contact}</label>
          <input
            type="text"
            id="contact"
            name="contact"
            ref={contact}
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            required
            aria-invalid={problem === 'contactError' || undefined}
            aria-describedby="err help"
            onBlur={(event) => {
              if (event.target.value.trim()) setProblem(contactOf(event.target.value) ? null : 'contactError');
            }}
            onChange={(event) => {
              if (problem && contactOf(event.target.value)) setProblem(null);
            }}
          />
          <p className="err" id="err" role="alert">
            {problem && text[problem]}
          </p>
          <p className="help" id="help">
            {text.contactHelp}
          </p>
          <div className="trap" aria-hidden="true">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <button className="btn" aria-disabled={busy || undefined}>
            {busy ? text.joining : text.join}
          </button>
          <noscript>
            <p className="err">{text.noScript}</p>
          </noscript>
        </form>
      )}
    </div>
  );
}
