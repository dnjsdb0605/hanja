// 인쇄 자료: 쪽 나누기와 빙고판 만들기
import { shuffle } from './deck.ts';

export const chunk = <T>(list: T[], n: number): T[][] =>
  Array.from({ length: Math.ceil(list.length / n) }, (_, i) => list.slice(i * n, i * n + n));

/** 카드 뒷면 차례. 종이를 긴 쪽으로 넘기면 왼쪽과 오른쪽이 바뀌어서, 줄마다 두 장을 서로 바꿔 놓아요. */
export const backOrder = <T>(page: T[]): (T | undefined)[] => chunk(page, 2).flatMap(([a, b]) => [b, a]);

export const BINGO_SIZES = [3, 4, 5];
/** 고른 글자로 만들 수 있는 가장 큰 빙고판까지만 만들어요 */
export const fitSize = (want: number, letters: number): number => Math.min(want, Math.floor(Math.sqrt(letters)));

export const makeBingo = (chars: string[], size: number, count: number): string[][] =>
  Array.from({ length: count }, () => shuffle(chars).slice(0, size * size));
