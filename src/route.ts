import { SCROLLS } from './data/scrolls.ts';

const GAMES = ['spot', 'add', 'words', 'chain', 'race', 'duel'] as const;
type Game = (typeof GAMES)[number];

// 주소: #/ 한눈에 보는 처음 화면 · #/scroll/2 둘째 폭 · #/story 이야기 · #/story/2 둘째 두루마리 이야기 · #/story/3 끝맺는 이야기 · #/learn/日 글자 배우기 · #/quiz/1 마무리 퀴즈 · #/match/1 짝 맞추기 · #/rain/1 먹방울 받기 · #/review 흐려진 글자 다시 쓰기 · #/review/1 첫째 폭만 다시 쓰기 · #/games 놀이마당 · #/game/spot 놀이 · #/keep/1 완성한 그림 저장·인쇄 · #/chart 급수별 한자표 · #/print 인쇄 자료 · #/print/2 둘째 폭 인쇄 자료
export type Route = { page: 'home' | 'games' | 'chart' } | { page: 'story'; part: 1 | 2 | 3 } | { page: 'print' | 'review'; id?: number } | { page: 'game'; game: Game } | { page: 'learn'; char: string } | { page: 'scroll' | 'quiz' | 'match' | 'rain' | 'keep'; id: number };

export function readRoute(): Route {
  let hash = '';
  try {
    hash = decodeURIComponent(location.hash);
  } catch {
    // 망가진 주소는 처음 화면으로 가요
  }
  const [, page, x] = hash.match(/^#\/(\w+)(?:\/(.+))?$/) ?? [];
  const open = SCROLLS.filter((s) => s.ready);
  if (page === 'story') return { page, part: x === '2' ? 2 : x === '3' ? 3 : 1 };
  if (page === 'games' || page === 'chart') return { page };
  if (page === 'print' || page === 'review') return { page, id: open.find((s) => String(s.id) === x)?.id };
  if (page === 'game' && GAMES.includes(x as Game)) return { page, game: x as Game };
  if (page === 'learn' && open.some((s) => s.chars.includes(x))) return { page, char: x };
  if ((page === 'scroll' || page === 'quiz' || page === 'match' || page === 'rain' || page === 'keep') && open.some((s) => String(s.id) === x)) return { page, id: Number(x) };
  return { page: 'home' };
}
