// 놀이마당의 문제를 만들어요. 화면과 상관없는 계산만 있어요.
import { HANJA, SCROLLS } from '../data/scrolls.ts';
import type { Pt, Word } from '../data/scrolls.ts';
import { LOOKALIKES, RECIPES, UNSURE_ORDER } from '../data/games.ts';
import type { Recipe } from '../data/games.ts';
import { glyph } from '../data/strokes.ts';
import { shuffle } from './deck.ts';

/** 어떤 글자로 놀지: 8급 50글자, 7급 100글자, 모두 */
export type Scope = '8' | '7' | 'all';

const OPEN = SCROLLS.filter((s) => s.ready);
const POOL: Record<Scope, string[]> = {
  8: OPEN.filter((s) => s.id <= 5).flatMap((s) => s.chars),
  7: OPEN.filter((s) => s.id > 5).flatMap((s) => s.chars),
  all: OPEN.flatMap((s) => s.chars),
};
export const pool = (scope: Scope): string[] => POOL[scope];

/** 목록에서 앞에 나온 글자와 겹치지 않게 n개를 골라요 */
function take<T>(list: T[], n: number, key: (x: T) => string): T[] {
  const seen = new Set<string>();
  return shuffle(list).filter((x) => !seen.has(key(x)) && !!seen.add(key(x))).slice(0, n);
}

// ── 닮은 글자 탐정 ──
export interface Spot {
  answer: string;
  /** 답을 둘러싼 닮은 글자 */
  other: string;
  /** 한 줄에 놓는 글자 수 */
  size: number;
  /** 답이 숨은 자리 */
  place: number;
}
const SIZES = [3, 3, 3, 4, 4, 4, 4, 5, 5, 5];

export function makeSpots(scope: Scope): Spot[] {
  const both = LOOKALIKES.flatMap(([a, b]) => [[a, b], [b, a]]).filter(([a]) => POOL[scope].includes(a));
  return take(both, SIZES.length, ([a]) => a).map(([answer, other], i) => ({
    answer, other, size: SIZES[i], place: Math.floor(Math.random() * SIZES[i] ** 2),
  }));
}

// ── 글자 더하기 ──
export interface Sum extends Recipe {
  /** 고를 수 있는 조각 여섯 개 */
  tiles: string[];
}
const PARTS = [...new Set(RECIPES.flatMap((r) => r.parts))];

export const makeSums = (): Sum[] =>
  take(RECIPES, 8, (r) => r.char).map((r) => ({
    ...r,
    tiles: shuffle([...r.parts, ...shuffle(PARTS.filter((p) => !r.parts.includes(p) && p !== r.char)).slice(0, 6 - r.parts.length)]),
  }));

/** 고른 조각이 맞는지. 순서는 상관없어요. */
export const sameParts = (a: string[], b: string[]): boolean => [...a].sort().join('') === [...b].sort().join('');

// ── 낱말 찾기 ──
/** 한자 두 글자가 모두 배우는 글자인 낱말 */
const WORDS: Word[] = [...new Map(HANJA.flatMap((h) => h.words)
  .filter((w) => [...w.hanja].length === 2 && [...w.hanja].every((c) => POOL.all.includes(c)))
  .map((w) => [w.hanja, w])).values()];
export const wordsOf = (scope: Scope): Word[] =>
  WORDS.filter((w) => (scope === '7' ? [...w.hanja].some((c) => POOL[7].includes(c)) : [...w.hanja].every((c) => POOL[scope].includes(c))));

export interface Board { words: Word[]; tiles: string[] }
/** 낱말 여섯 개와, 그 글자를 흩어 놓은 글자판 */
export function makeBoard(scope: Scope): Board {
  const words = take(wordsOf(scope), 6, (w) => w.hanja);
  return { words, tiles: shuffle(words.flatMap((w) => [...w.hanja])) };
}

// ── 획순 달리기 ──
/** 획이 3~8개이고 획순을 확인한 글자 */
export const raceChars = (scope: Scope): string[] =>
  POOL[scope].filter((c) => !UNSURE_ORDER.includes(c) && glyph(c).paths.length >= 3 && glyph(c).paths.length <= 8);

const away = (path: Pt[], p: Pt) => Math.min(...path.map(([x, y]) => Math.hypot(x - p[0], y - p[1])));
/** 누른 자리의 획 번호. 획이 겹친 곳에서는 쓸 차례인 획으로 봐요. 아무 획도 가깝지 않으면 -1 */
export function strokeAt(paths: Pt[][], next: number, p: Pt): number {
  const d = paths.map((s, i) => (i < next ? Infinity : away(s, p)));
  const best = Math.min(...d);
  if (best > 14) return -1;
  return d[next] <= best + 4 ? next : d.indexOf(best);
}

// ── 두 모둠 대결 ──
export interface Duel { answer: string; choices: string[] }
export const makeDuel = (scope: Scope): Duel[] =>
  shuffle(POOL[scope]).slice(0, 10).map((answer) => {
    // 닮은 글자가 있으면 하나를 보기에 넣어서 끝까지 살펴보게 해요
    const like = shuffle(LOOKALIKES.filter((p) => p.includes(answer)).map(([a, b]) => (a === answer ? b : a))).slice(0, 1);
    const rest = shuffle(POOL[scope].filter((c) => c !== answer && !like.includes(c)));
    return { answer, choices: shuffle([answer, ...like, ...rest].slice(0, 4)) };
  });

