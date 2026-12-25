// 선을 고르게 나누고 섞는 계산
import type { Pt } from '../data/scrolls.ts';

/** 따라 쓰는 길의 점 사이 (글자 칸 너비가 100) */
export const STEP = 2;

const far = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const lengthOf = (p: readonly Pt[]) => p.slice(1).reduce((n, q, i) => n + far(p[i], q), 0);

/** 선을 count개의 점으로 고르게 나눠요. count가 없으면 STEP 간격으로 나눠요. */
export function resample(p: readonly Pt[], count = Math.max(2, Math.round(lengthOf(p) / STEP) + 1)): Pt[] {
  const gap = lengthOf(p) / (count - 1);
  const out: Pt[] = [p[0]];
  let i = 0;
  let before = 0; // p[i]까지 온 길이
  for (let k = 1; k < count - 1; k++) {
    while (i < p.length - 2 && before + far(p[i], p[i + 1]) < gap * k) before += far(p[i], p[++i]);
    const t = (gap * k - before) / (far(p[i], p[i + 1]) || 1);
    out.push([p[i][0] + (p[i + 1][0] - p[i][0]) * t, p[i][1] + (p[i + 1][1] - p[i][1]) * t]);
  }
  out.push(p[p.length - 1]);
  return out;
}

/** a에서 b로 t(0~1)만큼 바뀐 선 */
export function blend(a: readonly Pt[], b: readonly Pt[], t: number, n = 28): Pt[] {
  const x = resample(a, n);
  const y = resample(b, n);
  return x.map((p, i) => [p[0] + (y[i][0] - p[0]) * t, p[1] + (y[i][1] - p[1]) * t]);
}

export const points = (p: readonly Pt[]): string => p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
