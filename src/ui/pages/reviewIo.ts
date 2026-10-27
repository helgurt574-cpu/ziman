/** Tekrar kartlarının CSV biçimi (RFC 4180): front,back,kind,due,interval,ease,reps,lapses */
import type { ReviewCard } from '../../db/db';

const esc = (v: string | number) => {
  const s = String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function cardsToCsv(cards: ReviewCard[], face: (c: ReviewCard) => { front: string; back: string }): string {
  const header = 'front,back,kind,due,interval,ease,reps,lapses';
  const rows = cards.map((c) => {
    const f = face(c);
    return [f.front, f.back, c.kind, new Date(c.due).toISOString(), c.interval, c.ease.toFixed(2), c.reps, c.lapses].map(esc).join(',');
  });
  return '\uFEFF' + [header, ...rows].join('\r\n') + '\r\n';
}

export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  const s = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (quoted) {
      if (ch === '"' && s[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && s[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows.filter((r) => r.some((c) => c.trim()));
}

/** İlk iki sütun ön/arka yüz kabul edilir; "front" başlık satırı atlanır. */
export function cardsFromCsv(text: string): { front: string; back: string }[] {
  const rows = parseCsv(text);
  if (rows[0]?.[0]?.trim().toLowerCase() === 'front') rows.shift();
  return rows.filter((r) => r[0]?.trim()).map((r) => ({ front: r[0].trim().normalize('NFC'), back: (r[1] ?? '').trim().normalize('NFC') }));
}
