import { useEffect, useRef, useState } from 'react';
import { SCROLLS, SECOND, currentScroll } from './data/scrolls.ts';
import { blur, dayKey, finishGame, finishMatch, finishQuiz, finishRain, rewrite, stamp, streak } from './utils/progress.ts';
import { useProgress } from './utils/useProgress.ts';
import { Account } from './components/Account.tsx';
import { HomeScreen } from './components/HomeScreen.tsx';
import { IndexScreen } from './components/IndexScreen.tsx';
import { Intro } from './components/Intro.tsx';
import { ChartScreen } from './components/ChartScreen.tsx';
import { KeepScreen } from './components/KeepScreen.tsx';
import { PrintScreen } from './components/PrintScreen.tsx';
import { Review } from './components/Review.tsx';
import { Learn } from './components/Learn.tsx';
import { Quiz } from './components/Quiz.tsx';
import { Match } from './components/Match.tsx';
import { Catch } from './components/Catch.tsx';
import { Hub } from './components/games/Hub.tsx';
import { Spot } from './components/games/Spot.tsx';
import { Add } from './components/games/Add.tsx';
import { Words } from './components/games/Words.tsx';
import { Chain } from './components/games/Chain.tsx';
import { Race } from './components/games/Race.tsx';
import { Duel } from './components/games/Duel.tsx';

const GAMES = { spot: Spot, add: Add, words: Words, chain: Chain, race: Race, duel: Duel };
type Game = keyof typeof GAMES;

// 주소: #/ 한눈에 보는 처음 화면 · #/scroll/2 둘째 폭 · #/story 이야기 · #/story/2 둘째 두루마리 이야기 · #/learn/日 글자 배우기 · #/quiz/1 마무리 퀴즈 · #/match/1 짝 맞추기 · #/rain/1 먹방울 받기 · #/review 흐려진 글자 다시 쓰기 · #/review/1 첫째 폭만 다시 쓰기 · #/games 놀이마당 · #/game/spot 놀이 · #/keep/1 완성한 그림 저장·인쇄 · #/chart 급수별 한자표 · #/print 인쇄 자료 · #/print/2 둘째 폭 인쇄 자료
type Route = { page: 'home' | 'games' | 'chart' } | { page: 'story'; second: boolean } | { page: 'print' | 'review'; id?: number } | { page: 'game'; game: Game } | { page: 'learn'; char: string } | { page: 'scroll' | 'quiz' | 'match' | 'rain' | 'keep'; id: number };

function readRoute(): Route {
  let hash = '';
  try {
    hash = decodeURIComponent(location.hash);
  } catch {
    // 망가진 주소는 처음 화면으로 가요
  }
  const [, page, x] = hash.match(/^#\/(\w+)(?:\/(.+))?$/) ?? [];
  const open = SCROLLS.filter((s) => s.ready);
  if (page === 'story') return { page, second: x === '2' };
  if (page === 'games' || page === 'chart') return { page };
  if (page === 'print' || page === 'review') return { page, id: open.find((s) => String(s.id) === x)?.id };
  if (page === 'game' && Object.hasOwn(GAMES, x ?? '')) return { page, game: x as Game };
  if (page === 'learn' && open.some((s) => s.chars.includes(x))) return { page, char: x };
  if ((page === 'scroll' || page === 'quiz' || page === 'match' || page === 'rain' || page === 'keep') && open.some((s) => String(s.id) === x)) return { page, id: Number(x) };
  return { page: 'home' };
}

export default function App() {
  const { user, progress, change, saveState, message, clearMessage, signOut } = useProgress();
  const [route, setRoute] = useState(readRoute);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const scroll = route.page === 'learn'
    ? SCROLLS.find((s) => s.chars.includes(route.char))!
    : SCROLLS.find((s) => 'id' in route && s.id === route.id) ?? currentScroll(progress.seals);

  const Play = route.page === 'game' ? GAMES[route.game] : null;

  return (
    <div className="app">
      <header className="top">
        <a className="brand" href="#/"><img src="./icon.svg" alt="" width="38" height="38" />1you 한자교실</a>
        <div className="top-right">
        <ul className="stats" aria-label="내 기록">
          <li>연속 <b>{streak(progress.days)}</b>일</li>
          <li>오늘 <b>{progress.days[dayKey()] ?? 0}</b>번</li>
          <li>도장 <b>{Object.keys(progress.seals).length}</b>개</li>
        </ul>
        <Account user={user} saveState={saveState} streak={streak(progress.days)} message={message} onClose={clearMessage} onSignOut={signOut} />
        </div>
      </header>
      <main ref={main} tabIndex={-1}>
        {route.page === 'story' ? (
          <Intro key={String(route.second)} second={route.second} onDone={() => {
            if (route.second) {
              location.hash = `#/scroll/${SECOND}`;
              return;
            }
            change((p) => ({ ...p, intro: true }));
            // 처음 온 친구는 바로 첫 글자가 있는 폭으로 가요
            location.hash = progress.intro ? '#/' : `#/scroll/${currentScroll(progress.seals).id}`;
          }} />
        ) : route.page === 'learn' ? (
          <Learn key={route.char} char={route.char} scroll={scroll} seals={progress.seals} onStamp={() => change((p) => stamp(p, route.char))} />
        ) : route.page === 'quiz' ? (
          <Quiz key={scroll.id} scroll={scroll} onFinish={(correct, solved, missed) => change((p) => blur(finishQuiz(p, scroll.id, correct, solved), missed))} />
        ) : route.page === 'match' ? (
          <Match key={scroll.id} scroll={scroll} best={progress.match[scroll.id]} onFinish={(tries, pairs) => change((p) => finishMatch(p, scroll.id, tries, pairs))} />
        ) : route.page === 'rain' ? (
          <Catch key={scroll.id} scroll={scroll} best={progress.rain[scroll.id]} onFinish={(caught, total, missed) => change((p) => blur(finishRain(p, scroll.id, caught, total), missed))} />
        ) : route.page === 'games' ? (
          <Hub progress={progress} scroll={scroll} />
        ) : route.page === 'game' && Play ? (
          <Play key={route.game} best={progress.games[route.game]} onFinish={(score, solved) => change((p) => finishGame(p, route.game, score, solved))} />
        ) : route.page === 'keep' ? (
          <KeepScreen key={scroll.id} scroll={scroll} seals={progress.seals} />
        ) : route.page === 'chart' ? (
          <ChartScreen />
        ) : route.page === 'review' ? (
          <Review key={route.id ?? 0} scroll={route.id ? scroll : undefined} progress={progress} onRewrite={(c, alone) => change((p) => rewrite(p, c, alone))} />
        ) : route.page === 'print' ? (
          <PrintScreen key={scroll.id} scroll={scroll} />
        ) : route.page === 'home' ? (
          <IndexScreen progress={progress} />
        ) : (
          <HomeScreen scroll={scroll} progress={progress} />
        )}
      </main>
      <footer>
        <p>{user ? '기록은 내 계정에 저장돼요.' : '기록은 이 기기에만 저장돼요. 로그인하면 다른 기기에서도 이어서 해요.'} · <a href="#/story">이야기 다시 보기</a></p>
        <p>획순 자료 <a href="https://github.com/skishore/makemeahanzi">Make Me a Hanzi</a> (<a href="./ARPHICPL.TXT">사용 조건</a>) · 만든 사람 <a href="https://www.1you.kr/">1you</a></p>
      </footer>
    </div>
  );
}
