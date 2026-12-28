// 놀이마당의 문제를 만들어요. 화면과 상관없는 계산만 있어요.
import { HANJA, SCROLLS, byChar, level } from '../data/scrolls.ts';
import type { Pt, Word } from '../data/scrolls.ts';
import { CHAIN_WORDS, LOOKALIKES, RECIPES, UNSURE_ORDER } from '../data/games.ts';
import type { Recipe } from '../data/games.ts';
import { glyph } from '../data/strokes.ts';
import { shuffle } from './deck.ts';

/** 어떤 글자로 놀지: 8급 50글자, 7급 100글자, 모두(6급까지). 6급만 고르는 것은 글자가 더 모이면 더해요 */
export type Scope = '8' | '7' | 'all';

const OPEN = SCROLLS.filter((s) => s.ready);
const POOL: Record<Scope, string[]> = {
  8: OPEN.filter((s) => level(s.id) === '8급').flatMap((s) => s.chars),
  7: OPEN.filter((s) => level(s.id) === '7급').flatMap((s) => s.chars),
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
const inScope = (list: Word[], scope: Scope): Word[] =>
  list.filter((w) => (scope === '7' ? [...w.hanja].some((c) => POOL[7].includes(c)) : [...w.hanja].every((c) => POOL[scope].includes(c))));
export const wordsOf = (scope: Scope): Word[] => inScope(WORDS, scope);

export interface Board { words: Word[]; tiles: string[] }
/** 낱말 여섯 개와, 그 글자를 흩어 놓은 글자판 */
export function makeBoard(scope: Scope): Board {
  const words = take(wordsOf(scope), 6, (w) => w.hanja);
  return { words, tiles: shuffle(words.flatMap((w) => [...w.hanja])) };
}

// ── 낱말 잇기 ──
const LINKS: Word[] = [...WORDS, ...CHAIN_WORDS.map(([hanja, ko, means]) => ({ hanja, ko, means }))];
export const linksOf = (scope: Scope): Word[] => inScope(LINKS, scope);
export const headOf = (w: Word): string => [...w.hanja][0];
export const tailOf = (w: Word): string => [...w.hanja][1];

export interface Link {
  answer: Word;
  /** 낱말 네 개. 앞 낱말의 끝 글자로 시작하는 것은 답 하나뿐이에요. */
  choices: Word[];
  /** 앞쪽은 한자를 보고, 뒤쪽은 한글과 뜻을 보고 이어요 */
  by: 'hanja' | 'means';
}
export interface Chain { first: Word; links: Link[] }
/** 한 판에 잇는 횟수 */
export const JOINS = 10;

/** 낱말 열한 개가 끝까지 이어지는 길을 찾아요. 막히면 되돌아가요. 잇는 글자는 한 번씩만 나와요. */
function path(words: Word[]): Word[] {
  const go = (way: Word[], used: string[]): Word[] | null => {
    if (way.length > JOINS) return way;
    const c = tailOf(way[way.length - 1]);
    if (used.includes(c)) return null;
    for (const w of shuffle(words.filter((x) => headOf(x) === c && !way.includes(x)))) {
      const found = go([...way, w], [...used, c]);
      if (found) return found;
    }
    return null;
  };
  for (const w of shuffle(words)) {
    const found = go([w], []);
    if (found) return found;
  }
  throw new Error('이어지는 낱말이 모자라요');
}

export function makeChain(scope: Scope): Chain {
  const words = linksOf(scope);
  const way = path(words);
  const links = way.slice(1).map((answer, i): Link => {
    const c = headOf(answer);
    const rest = shuffle(words.filter((w) => headOf(w) !== c && w.ko !== answer.ko && !way.includes(w)));
    // 소리가 같은 글자(校와 敎), 닮은 글자나 그 글자로 끝나는 낱말을 하나씩 섞어서 잘 살펴보게 해요
    const same = rest.filter((w) => byChar(headOf(w)).eum === byChar(c).eum).slice(0, 1);
    const like = rest.filter((w) => tailOf(w) === c || LOOKALIKES.some((p) => p.includes(c) && p.includes(headOf(w)))).slice(0, 1);
    const choices = [answer];
    for (const w of [...same, ...like, ...rest]) {
      if (choices.length < 4 && choices.every((x) => headOf(x) !== headOf(w) && x.ko !== w.ko)) choices.push(w);
    }
    return { answer, choices: shuffle(choices), by: i < JOINS / 2 ? 'hanja' : 'means' };
  });
  return { first: way[0], links };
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

