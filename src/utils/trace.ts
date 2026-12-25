// 획을 바르게 따라 긋는지 살펴봐요. 화면과 상관없는 계산만 있어요.
import { STEP } from './shape.ts';
import type { Pt } from '../data/scrolls.ts';

/** 시작할 곳에서 이만큼 안쪽을 눌러야 해요 (글자 칸 너비가 100) */
export const START_NEAR = 16;
/** 길에서 이만큼 안쪽이면 따라간 것으로 봐요 */
export const PATH_NEAR = 13;
/** 이보다 멀어지면 길을 벗어난 것이에요 */
export const PATH_LOST = 22;
/** 한 번에 앞을 내다보는 점의 수. 길을 건너뛰지 못하게 막아요 */
const LOOK = 8;
/** 끝에서 이만큼 남았으면 다 그은 것으로 봐요 */
const END_NEAR = 6;

export interface Trace {
  /** 지금 긋는 획 */
  stroke: number;
  /** 그 획에서 지나온 점 */
  at: number;
  /** 잘못 시작했거나 길을 벗어난 횟수 */
  misses: number;
  /** 누르고 있는 동안 마지막 자리 */
  last: Pt | null;
  hint: '' | 'start' | 'lost';
}

export const newTrace = (): Trace => ({ stroke: 0, at: 0, misses: 0, last: null, hint: '' });

const far = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

const closeStroke = (t: Trace, strokes: Pt[][]): Trace =>
  (strokes[t.stroke].length - 1 - t.at) * STEP <= END_NEAR ? { ...t, stroke: t.stroke + 1, at: 0, last: null } : t;

/** slack: 안내 없이 혼자 쓸 때는 1보다 크게 해서 넉넉하게 봐요 */
export function press(t: Trace, strokes: Pt[][], p: Pt, slack = 1): Trace {
  const s = strokes[t.stroke];
  if (!s) return t;
  if (far(p, s[t.at]) > START_NEAR * slack) return { ...t, last: null, hint: 'start', misses: t.misses + (t.at === 0 ? 1 : 0) };
  const next: Trace = { ...t, last: p, hint: '' };
  return s.length === 1 ? closeStroke(next, strokes) : next;
}

export function drag(t: Trace, strokes: Pt[][], p: Pt, slack = 1): Trace {
  const s = strokes[t.stroke];
  if (!s || !t.last) return t;
  // 빠르게 그으면 자리가 띄엄띄엄 와요. 사이를 채워서 살펴봐요.
  const from = t.last;
  const n = Math.max(1, Math.ceil(far(from, p) / STEP));
  let at = t.at;
  for (let k = 1; k <= n; k++) {
    const q: Pt = [from[0] + ((p[0] - from[0]) * k) / n, from[1] + ((p[1] - from[1]) * k) / n];
    let best = at;
    for (let i = at + 1; i <= Math.min(at + LOOK, s.length - 1); i++) if (far(q, s[i]) < far(q, s[best])) best = i;
    const d = far(q, s[best]);
    if (d > PATH_LOST * slack) return { ...t, at, last: null, hint: 'lost', misses: t.misses + 1 };
    if (d <= PATH_NEAR * slack) at = best;
    const now = closeStroke({ ...t, at, last: q }, strokes);
    if (now.stroke > t.stroke) return now;
  }
  return { ...t, at, last: p };
}

export const lift = (t: Trace): Trace => ({ ...t, last: null });

