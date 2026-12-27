// Changing language opens another page. This carries over anything already typed, once.
const KEY = 'kerikko-form';
const FIELDS = ['from', 'to', 'contact', 'role'];

type Field = HTMLInputElement | RadioNodeList | null;

export function saveDraft() {
  const form = document.querySelector<HTMLFormElement>('#join form');
  if (!form) return;
  const data = new FormData(form);
  try {
    sessionStorage.setItem(KEY, JSON.stringify(FIELDS.map((name) => data.get(name) ?? '')));
  } catch {}
}

export function restoreDraft(form: HTMLFormElement) {
  try {
    const values: string[] | null = JSON.parse(sessionStorage.getItem(KEY) ?? 'null');
    sessionStorage.removeItem(KEY);
    values?.forEach((value, index) => {
      const field = form.elements.namedItem(FIELDS[index]) as Field;
      if (value && field) field.value = value;
    });
  } catch {}
}
