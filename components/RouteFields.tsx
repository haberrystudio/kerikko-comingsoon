'use client';

import { useEffect, useRef, useState } from 'react';
import type { HomeText } from '@/content/home';
import type { Lang } from '@/lib/i18n';
import { findTowns, type Place, type Town } from '@/lib/towns';
import { Arrow } from './Arrow';

type Field = 'from' | 'to';

/** Built-in towns first, then map results that are not just the same town again. */
function merge(towns: Town[], found: Place[]): Place[] {
  const known = new Set(towns.map((town) => town.key.toLowerCase()));
  const repeats = (place: Place) => known.has(place.name.toLowerCase()) && place.area.split(', ').length < 2;
  return [...towns, ...found.filter((place) => !repeats(place))].slice(0, 7);
}

/** The From and To boxes, with address suggestions as you type. */
export function RouteFields({ lang, text }: { lang: Lang; text: HomeText['ticket'] }) {
  const [field, setField] = useState<Field | null>(null);
  const [places, setPlaces] = useState<Place[]>([]);
  const [active, setActive] = useState(-1);
  const [status, setStatus] = useState('');
  const fromInput = useRef<HTMLInputElement>(null);
  const toInput = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const request = useRef<AbortController>(null);

  function cancel() {
    clearTimeout(timer.current);
    request.current?.abort();
  }
  useEffect(() => cancel, []);

  useEffect(() => {
    if (active >= 0) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function hide() {
    cancel();
    setPlaces([]);
    setActive(-1);
  }

  function show(found: Place[], final: boolean) {
    setPlaces(found);
    if (final) setStatus(found.length ? text.placeCount.replace('{n}', String(found.length)) : text.noPlaces);
  }

  function suggest(name: Field, input: HTMLInputElement) {
    cancel();
    setField(name);
    setActive(-1);
    const query = input.value.trim();
    const towns = findTowns(query, lang);
    if (query.length < 3) {
      show(towns, query.length > 0);
      if (!query) setStatus('');
      return;
    }
    show(towns, false);
    timer.current = setTimeout(async () => {
      const controller = new AbortController();
      request.current = controller;
      let found: Place[] = [];
      try {
        const response = await fetch(`/api/places?q=${encodeURIComponent(query)}`, { signal: controller.signal });
        if (response.ok) found = (await response.json()).places;
      } catch {} // the built-in towns are enough
      if (controller.signal.aborted || document.activeElement !== input) return;
      show(merge(towns, found), true);
      setActive((index) => (index < towns.length ? index : -1));
    }, 350);
  }

  function pick(place: Place) {
    const input = field === 'from' ? fromInput : toInput;
    if (input.current) input.current.value = place.value;
    setStatus('');
    hide();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!places.length || event.nativeEvent.isComposing) return;
    const last = places.length - 1;
    if (event.key === 'ArrowDown') setActive(active === last ? 0 : active + 1);
    else if (event.key === 'ArrowUp') setActive(active <= 0 ? last : active - 1);
    else if (event.key === 'Enter' && active >= 0) pick(places[active]);
    else if (event.key === 'Escape') hide();
    else return;
    event.preventDefault();
  }

  const renderInput = (name: Field) => {
    const open = field === name && places.length > 0;
    return (
      <div>
        <label htmlFor={name}>
          <span>{text[name]}</span> <small>{text.optional}</small>
        </label>
        <input
          type="text"
          id={name}
          name={name}
          ref={name === 'from' ? fromInput : toInput}
          maxLength={120}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls="places"
          aria-activedescendant={open && active >= 0 ? `pl${active}` : undefined}
          onChange={(event) => suggest(name, event.currentTarget)}
          onFocus={() => {
            if (field !== name) {
              hide();
              setField(name);
            }
          }}
          onBlur={(event) => {
            if (!box.current?.contains(event.relatedTarget)) hide();
          }}
          onKeyDown={onKeyDown}
        />
      </div>
    );
  };

  return (
    <div className="route">
      {renderInput('from')}
      <Arrow />
      {renderInput('to')}
      <div
        className="places"
        ref={box}
        hidden={!places.length}
        onMouseDown={(event) => {
          if (!(event.target as Element).closest('a')) event.preventDefault();
        }}
        onBlur={hide}
      >
        <ul id="places" role="listbox" aria-label={text.places} ref={list}>
          {places.map((place, index) => (
            <li
              key={place.value}
              id={`pl${index}`}
              role="option"
              aria-selected={index === active}
              onClick={() => pick(place)}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="#c4471a"
                strokeWidth="2.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="4" cy="16" r="2.4" />
                <path d="M7 16h6a3.5 3.5 0 0 0 0-7H8a3.2 3.2 0 0 1 0-6.4h8" />
              </svg>
              <b>{place.name}</b>
              <small>{place.area}</small>
            </li>
          ))}
        </ul>
        <p className="osm">
          <span>{text.placeSearch}</span>{' '}
          <a href="https://www.openstreetmap.org/copyright" tabIndex={-1} target="_blank" rel="noopener">
            © OpenStreetMap
          </a>
        </p>
      </div>
      <p className="sr" role="status" id="pstat">
        {status}
      </p>
    </div>
  );
}
