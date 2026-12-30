// 처음 화면이 아닌 모든 화면. 그림과 둘째 두루마리의 획까지 한 덩어리로, 처음 화면이 뜬 다음에 받아요 (App.tsx).
import './data/strokes-more.ts';
import { SCROLLS, SECOND, currentScroll } from './data/scrolls.ts';
import type { Progress } from './utils/progress.ts';
import { blur, finishGame, finishMatch, finishQuiz, finishRain, rewrite, stamp } from './utils/progress.ts';
import type { Route } from './route.ts';
import { HomeScreen } from './components/HomeScreen.tsx';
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

export function Screens({ route, progress, change }: { route: Route; progress: Progress; change: (f: (p: Progress) => Progress) => void }) {
  const scroll = route.page === 'learn'
    ? SCROLLS.find((s) => s.chars.includes(route.char))!
    : SCROLLS.find((s) => 'id' in route && s.id === route.id) ?? currentScroll(progress.seals);

  const Play = route.page === 'game' ? GAMES[route.game] : null;

  return route.page === 'story' ? (
      <Intro key={route.part} part={route.part} onDone={() => {
        if (route.part > 1) {
          location.hash = route.part === 2 ? `#/scroll/${SECOND}` : '#/';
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
    ) : (
      <HomeScreen scroll={scroll} progress={progress} />
    );
}
