// 도장과 별은 이 기기(localStorage)에 저장해요. 키와 형식은 바꾸지 않고 더하기만 해요.
// 로그인하지 않은 진도는 hanja_v1, 로그인한 사람의 진도는 hanja_v1:<계정 번호>에 따로 둬요.
const KEY = 'hanja_v1';
const keyOf = (userId?: string) => (userId ? `${KEY}:${userId}` : KEY);

export interface Progress {
  v: 1;
  /** 첫 이야기를 봤어요 */
  intro: boolean;
  /** 도장을 찍은 글자마다 찍은 횟수 */
  seals: Record<string, number>;
  /** 폭마다 가장 많이 받은 별 (1~3) */
  stars: Record<string, number>;
  /** 폭마다 짝 맞추기에서 카드를 가장 적게 뒤집은 횟수 */
  match: Record<string, number>;
  /** 폭마다 먹방울 받기에서 가장 많이 받은 수 */
  rain: Record<string, number>;
  /** 놀이마당의 놀이마다 가장 좋은 기록. 모두 클수록 좋은 기록이에요. */
  games: Record<string, number>;
  /** 날짜(2026-12-25)마다 배운 글자와 푼 문제 수 */
  days: Record<string, number>;
}

export const blank = (): Progress => ({ v: 1, intro: false, seals: {}, stars: {}, match: {}, rain: {}, games: {}, days: {} });

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);
const numbers = (x: unknown): Record<string, number> =>
  isObj(x)
    ? Object.fromEntries(Object.entries(x).filter((e): e is [string, number] => Number.isFinite(e[1]) && (e[1] as number) > 0))
    : {};

/** 저장된 글을 읽어요. 모르는 값은 그대로 두고, 망가진 값은 빈 값으로 바꿔요. */
export function parse(raw: string | null): Progress {
  try {
    const x: unknown = JSON.parse(raw ?? '');
    if (!isObj(x)) return blank();
    return { ...x, v: 1, intro: x.intro === true, seals: numbers(x.seals), stars: numbers(x.stars), match: numbers(x.match), rain: numbers(x.rain), games: numbers(x.games), days: numbers(x.days) };
  } catch {
    return blank();
  }
}

export function load(userId?: string): Progress {
  try {
    return parse(localStorage.getItem(keyOf(userId)));
  } catch {
    return blank();
  }
}

export function save(p: Progress, userId?: string): void {
  try {
    localStorage.setItem(keyOf(userId), JSON.stringify(p));
  } catch {
    // 저장이 막힌 브라우저에서도 공부는 할 수 있어요.
  }
}

/** 로그아웃하면 그 사람의 진도를 이 기기에서 지워요. */
export function drop(userId: string): void {
  try {
    localStorage.removeItem(keyOf(userId));
  } catch {
    // 저장이 막힌 브라우저예요.
  }
}

const best = (pick: (...n: number[]) => number, a: Record<string, number>, b: Record<string, number>) => {
  const out = { ...a };
  for (const [k, n] of Object.entries(b)) out[k] = k in out ? pick(out[k], n) : n;
  return out;
};

/** 두 진도를 합쳐요. 늘 더 좋은 기록을 남겨서 여러 번 합쳐도 결과가 같아요. 짝 맞추기는 적게 뒤집은 쪽이 좋은 기록이에요. */
export const merge = (a: Progress, b: Progress): Progress => ({
  ...a, ...b,
  intro: a.intro || b.intro,
  seals: best(Math.max, a.seals, b.seals),
  stars: best(Math.max, a.stars, b.stars),
  match: best(Math.min, a.match, b.match),
  rain: best(Math.max, a.rain, b.rain),
  games: best(Math.max, a.games, b.games),
  days: best(Math.max, a.days, b.days),
});

/** 그 기기 시각으로 오늘 날짜 */
export const dayKey = (d = new Date()): string => d.toLocaleDateString('sv-SE');

const studied = (p: Progress, n: number, now: Date) => ({ ...p.days, [dayKey(now)]: (p.days[dayKey(now)] ?? 0) + n });

/** 연속으로 공부한 날. 오늘 아직 안 했으면 어제까지 세요. */
export function streak(days: Record<string, number>, now = new Date()): number {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  if (!days[dayKey(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days[dayKey(d)] > 0) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

/** 10문제 가운데 맞힌 수로 별을 정해요. */
export const starsFor = (correct: number): number => (correct >= 10 ? 3 : correct >= 8 ? 2 : correct >= 6 ? 1 : 0);

export const stamp = (p: Progress, c: string, now = new Date()): Progress => ({
  ...p, seals: { ...p.seals, [c]: (p.seals[c] ?? 0) + 1 }, days: studied(p, 1, now),
});

/** 마무리 퀴즈를 마치면 불러요. 별은 줄어들지 않아요. */
export function finishQuiz(p: Progress, scroll: number, correct: number, solved: number, now = new Date()): Progress {
  const s = Math.max(p.stars[scroll] ?? 0, starsFor(correct));
  return { ...p, stars: s ? { ...p.stars, [scroll]: s } : p.stars, days: studied(p, solved, now) };
}

export const finishMatch = (p: Progress, scroll: number, tries: number, pairs: number, now = new Date()): Progress => ({
  ...p, match: { ...p.match, [scroll]: Math.min(p.match[scroll] ?? Infinity, tries) }, days: studied(p, pairs, now),
});

export const finishRain = (p: Progress, scroll: number, caught: number, total: number, now = new Date()): Progress => ({
  ...p, rain: { ...p.rain, [scroll]: Math.max(p.rain[scroll] ?? 0, caught) }, days: studied(p, total, now),
});

export const finishGame = (p: Progress, game: string, score: number, solved: number, now = new Date()): Progress => ({
  ...p, games: score > (p.games[game] ?? 0) ? { ...p.games, [game]: score } : p.games, days: studied(p, solved, now),
});
