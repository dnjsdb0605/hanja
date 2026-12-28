// 급수별 한자표: 고르고, 줄 세우고, 묶어요.
import { HANJA, ORDER, SCROLLS, level, nameOf } from '../data/scrolls.ts';
import type { Hanja, Level as Grade } from '../data/scrolls.ts';
import { glyph } from '../data/strokes.ts';

export type Sort = 'order' | 'sound' | 'strokes';
export type Level = 'all' | Grade;
export interface Group { name: string; list: Hanja[] }

const FIRST = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const scrollOf = new Map(SCROLLS.flatMap((s) => s.chars.map((c) => [c, s] as const)));
export const strokesOf = (h: Hanja) => glyph(h.char).outlines.length;
export const levelOf = (h: Hanja) => level(scrollOf.get(h.char)!.id);

const flat = (s: string) => s.replace(/\s/g, '');
/** 한자, 뜻, 소리, ‘날 일’ 가운데 하나로 찾아요 */
const matches = (h: Hanja, q: string) => !q || q.includes(h.char) || flat(nameOf(h)).includes(q);

export function chart(lv: Level, sort: Sort, query = ''): Group[] {
  const q = flat(query);
  const list = SCROLLS.filter((s) => s.ready).flatMap((s) => s.chars)
    .map((c) => HANJA.find((h) => h.char === c)!)
    .filter((h) => (lv === 'all' || levelOf(h) === lv) && matches(h, q));
  if (sort === 'sound') list.sort((a, b) => a.eum.localeCompare(b.eum, 'ko') || a.hun.localeCompare(b.hun, 'ko'));
  if (sort === 'strokes') list.sort((a, b) => strokesOf(a) - strokesOf(b));
  const groupOf = (h: Hanja) => {
    if (sort === 'sound') return FIRST[Math.floor((h.eum.charCodeAt(0) - 0xac00) / 588)];
    if (sort === 'strokes') return `${strokesOf(h)}획`;
    const s = scrollOf.get(h.char)!;
    return `${level(s.id)} ${ORDER[s.id - 1]} 폭`;
  };
  const groups: Group[] = [];
  for (const h of list) {
    const name = groupOf(h);
    if (groups.at(-1)?.name !== name) groups.push({ name, list: [] });
    groups.at(-1)!.list.push(h);
  }
  return groups;
}
