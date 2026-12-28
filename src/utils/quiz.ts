// 폭 마무리 퀴즈: 글자 10개를 한 번씩, 네 가지 모양의 문제로 내요.
import { byChar } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { shuffle } from './deck.ts';

export type Kind = 'picture' | 'read' | 'listen' | 'word';

export interface Question {
  kind: Kind;
  /** 정답 글자 */
  answer: string;
  /** 보기 글자 네 개. 'read'에서는 뜻과 소리로 보여 줘요. */
  choices: string[];
  /** 'word'에서 쓰는 낱말 번호 */
  word: 0 | 1;
}

const PLAN: Kind[] = ['picture', 'picture', 'picture', 'read', 'read', 'read', 'listen', 'listen', 'word', 'word'];

export function makeRound(s: Scroll): Question[] {
  const kinds = shuffle(PLAN);
  return shuffle(s.chars).map((answer, i) => {
    const word = Math.random() < 0.5 ? 0 : 1;
    // 낱말에 함께 나오는 글자(大小)는 보기로 내지 않아요.
    const seen = kinds[i] === 'word' ? [...byChar(answer).words[word].hanja] : [answer];
    // 뜻이 같은 글자(衣와 服)도 그림이나 뜻으로는 가릴 수 없어서 함께 내지 않아요.
    const others = shuffle(s.chars.filter((c) => byChar(c).hun !== byChar(answer).hun && !seen.includes(c))).slice(0, 3);
    return { kind: kinds[i], answer, choices: shuffle([answer, ...others]), word };
  });
}

/** 먹방울 받기 한 번: 정답 글자와, 왼쪽부터 떨어지는 글자 세 개 */
export interface Shower { answer: string; lanes: string[] }

export const makeRain = (s: Scroll): Shower[] =>
  shuffle(s.chars).map((answer) => ({ answer, lanes: shuffle([answer, ...shuffle(s.chars.filter((c) => c !== answer)).slice(0, 2)]) }));
