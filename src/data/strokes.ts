// 획 모양과 획순. strokes/<폭>.json은 Make Me a Hanzi(graphics.txt)에서 그 폭의 글자만 뽑은 것이에요.
// 우리나라 획순과 다른 글자는 획의 순서만 바꿨어요 (README의 ‘획순 자료’에 모두 적었어요).
// 사용 조건: Arphic Public License (public/ARPHICPL.TXT). 글자 칸은 1024, 위아래가 뒤집혀 있어요.
import one from './strokes/1.json' with { type: 'json' };
import two from './strokes/2.json' with { type: 'json' };
import three from './strokes/3.json' with { type: 'json' };
import four from './strokes/4.json' with { type: 'json' };
import five from './strokes/5.json' with { type: 'json' };
import six from './strokes/6.json' with { type: 'json' };
import seven from './strokes/7.json' with { type: 'json' };
import eight from './strokes/8.json' with { type: 'json' };
import nine from './strokes/9.json' with { type: 'json' };
import ten from './strokes/10.json' with { type: 'json' };
import eleven from './strokes/11.json' with { type: 'json' };
import twelve from './strokes/12.json' with { type: 'json' };
import thirteen from './strokes/13.json' with { type: 'json' };
import fourteen from './strokes/14.json' with { type: 'json' };
import fifteen from './strokes/15.json' with { type: 'json' };
import type { Pt } from './scrolls.ts';
import { resample } from '../utils/shape.ts';

export interface Raw { strokes: string[]; medians: number[][][] }
const RAW = { ...one, ...two, ...three, ...four, ...five, ...six, ...seven, ...eight, ...nine, ...ten, ...eleven, ...twelve, ...thirteen, ...fourteen, ...fifteen } as Record<string, Raw>;

/** 둘째 두루마리(16폭부터)의 획을 더해요. strokes-more.ts가 불러요. */
export const addStrokes = (more: Record<string, Raw>) => { Object.assign(RAW, more); };
/** 이 글자의 획을 벌써 받았나요? */
export const hasStrokes = (c: string) => Object.hasOwn(RAW, c);

export interface Glyph {
  /** 획마다 붓글씨 테두리 (1024 칸) */
  outlines: string[];
  /** 획마다 붓이 지나는 길 (100 칸) */
  paths: Pt[][];
}

/** 테두리를 100 칸에 놓는 변환 */
export const FIT = 'scale(.09765625 -.09765625) translate(0 -900)';

const cache: Record<string, Glyph> = {};
export function glyph(c: string): Glyph {
  return (cache[c] ??= {
    outlines: RAW[c].strokes,
    paths: RAW[c].medians.map((m) => resample(m.map(([x, y]): Pt => [x / 10.24, (900 - y) / 10.24]))),
  });
}
