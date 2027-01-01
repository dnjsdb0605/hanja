import { useEffect, useRef, useState } from 'react';
import { dayKey, streak } from './utils/progress.ts';
import { useProgress } from './utils/useProgress.ts';
import { Account } from './components/Account.tsx';
import { IndexScreen } from './components/IndexScreen.tsx';
import { readRoute } from './route.ts';

export default function App() {
  const { user, progress, change, saveState, message, clearMessage, signOut } = useProgress();
  const [route, setRoute] = useState(readRoute);
  const main = useRef<HTMLElement>(null);
  // 나머지 화면과 둘째 두루마리의 획. 처음 화면을 먼저 보여 준 다음에 받아 둬요.
  const [more, setMore] = useState<typeof import('./Screens.tsx')>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    import('./Screens.tsx').then(setMore, () => setFailed(true));
  }, []);

  useEffect(() => {
    const onHash = () => {
      setRoute(readRoute());
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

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
        {route.page === 'home' ? <IndexScreen progress={progress} />
          : more ? <more.Screens route={route} progress={progress} change={change} />
          : failed ? (
            <div className="loading"><p>화면을 다 받지 못했어요. 인터넷 연결을 확인하고 다시 열어 주세요.</p><button type="button" className="main-button" onClick={() => location.reload()}>다시 열기</button></div>
          ) : <p className="loading" role="status">두루마리를 펼치고 있어요…</p>}
      </main>
      <footer>
        <p>{user ? '기록은 내 계정에 저장돼요.' : '기록은 이 기기에만 저장돼요. 만 14세부터는 로그인해서 다른 기기에서도 이어 할 수 있어요.'} · <a href="#/story">이야기 다시 보기</a></p>
        <p>획순 자료 <a href="https://github.com/skishore/makemeahanzi">Make Me a Hanzi</a> (<a href="./ARPHICPL.TXT">사용 조건</a>) · 만든 사람 <a href="https://www.1you.kr/">1you</a></p>
      </footer>
    </div>
  );
}
