import { useEffect, useRef, useState } from 'react';
import { SCROLLS, currentScroll } from './data/scrolls.ts';
import { dayKey, finishMatch, finishQuiz, finishRain, load, save, stamp, streak } from './utils/progress.ts';
import type { Progress } from './utils/progress.ts';
import { HomeScreen } from './components/HomeScreen.tsx';
import { Intro } from './components/Intro.tsx';
import { Learn } from './components/Learn.tsx';
import { Quiz } from './components/Quiz.tsx';
import { Match } from './components/Match.tsx';
import { Catch } from './components/Catch.tsx';

// 주소: #/ 지금 배우는 두루마리 · #/scroll/2 둘째 폭 · #/story 이야기 · #/learn/日 글자 배우기 · #/quiz/1 마무리 퀴즈 · #/match/1 짝 맞추기 · #/rain/1 먹방울 받기
type Route = { page: 'home' | 'story' } | { page: 'learn'; char: string } | { page: 'scroll' | 'quiz' | 'match' | 'rain'; id: number };

function readRoute(): Route {
  let hash = '';
  try {
    hash = decodeURIComponent(location.hash);
  } catch {
    // 망가진 주소는 처음 화면으로 가요
  }
  const [, page, x] = hash.match(/^#\/(\w+)(?:\/(.+))?$/) ?? [];
  const open = SCROLLS.filter((s) => s.ready);
  if (page === 'story') return { page };
  if (page === 'learn' && open.some((s) => s.chars.includes(x))) return { page, char: x };
  if ((page === 'scroll' || page === 'quiz' || page === 'match' || page === 'rain') && open.some((s) => String(s.id) === x)) return { page, id: Number(x) };
  return { page: 'home' };
}

export default function App() {
  const [progress, setProgress] = useState<Progress>(load);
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

  const keep = (next: Progress) => {
    save(next);
    setProgress(next);
  };

  const story = route.page === 'story' || (route.page === 'home' && !progress.intro);
  const scroll = route.page === 'learn'
    ? SCROLLS.find((s) => s.chars.includes(route.char))!
    : SCROLLS.find((s) => 'id' in route && s.id === route.id) ?? currentScroll(progress.seals);

  return (
    <div className="app">
      <header className="top">
        <a className="brand" href="#/"><img src="./icon.svg" alt="" width="38" height="38" />1you 한자교실</a>
        <ul className="stats" aria-label="내 기록">
          <li>연속 <b>{streak(progress.days)}</b>일</li>
          <li>오늘 <b>{progress.days[dayKey()] ?? 0}</b>번</li>
          <li>도장 <b>{Object.keys(progress.seals).length}</b>개</li>
        </ul>
      </header>
      <main ref={main} tabIndex={-1}>
        {story ? (
          <Intro onDone={() => {
            keep({ ...progress, intro: true });
            location.hash = '#/';
          }} />
        ) : route.page === 'learn' ? (
          <Learn key={route.char} char={route.char} scroll={scroll} seals={progress.seals} onStamp={() => keep(stamp(progress, route.char))} />
        ) : route.page === 'quiz' ? (
          <Quiz key={scroll.id} scroll={scroll} onFinish={(correct, solved) => keep(finishQuiz(progress, scroll.id, correct, solved))} />
        ) : route.page === 'match' ? (
          <Match key={scroll.id} scroll={scroll} best={progress.match[scroll.id]} onFinish={(tries, pairs) => keep(finishMatch(progress, scroll.id, tries, pairs))} />
        ) : route.page === 'rain' ? (
          <Catch key={scroll.id} scroll={scroll} best={progress.rain[scroll.id]} onFinish={(caught, total) => keep(finishRain(progress, scroll.id, caught, total))} />
        ) : (
          <HomeScreen scroll={scroll} progress={progress} />
        )}
      </main>
      <footer>
        <p>기록은 이 기기에만 저장돼요. · <a href="#/story">이야기 다시 보기</a></p>
        <p>획순 자료 <a href="https://github.com/skishore/makemeahanzi">Make Me a Hanzi</a> (<a href="./ARPHICPL.TXT">사용 조건</a>) · 만든 사람 <a href="https://www.1you.kr/">1you</a></p>
      </footer>
    </div>
  );
}
