import { useEffect, useRef, useState } from 'react';
import type { AnimationEvent } from 'react';
import { byChar, nameOf, quoted } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { makeRain } from '../utils/quiz.ts';
import type { Shower } from '../utils/quiz.ts';
import { hush, speak } from '../utils/speech.ts';
import { Glyph } from './Glyph.tsx';
import { Speaker } from './icons.tsx';
import { Ddorok } from './pictures.tsx';
import { Drops, Missed } from './Quiz.tsx';

/** 첫 먹방울과 마지막 먹방울이 떨어지는 시간(초). 'still'은 떨어지지 않아서 천천히 고를 수 있어요. */
const SPEED = { slow: [9, 6.5], fast: [5, 3] } as const;
type Pace = keyof typeof SPEED | 'still';
const LANES = ['왼쪽', '가운데', '오른쪽'];

/** 움직임을 줄이도록 설정한 기기에서는 떨어지지 않는 놀이만 열어요 */
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Props {
  scroll: Scroll;
  best?: number;
  onFinish: (caught: number, total: number, missed: string[]) => void;
}

/** 먹방울 받기: 뜻과 소리에 맞는 글자 먹방울을 벼루로 받아요 */
export function Catch({ scroll, best, onFinish }: Props) {
  const [showers, setShowers] = useState<Shower[]>([]);
  const [pace, setPace] = useState<Pace>('slow');
  const [game, setGame] = useState(0);
  const [at, setAt] = useState(0);
  const [stone, setStone] = useState(1);
  const [picks, setPicks] = useState<string[]>([]);
  const [silent, setSilent] = useState(false);
  const field = useRef<HTMLDivElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const timer = useRef(0);

  const now = showers[at] as Shower | undefined;
  const picked = picks[at] as string | undefined;
  const right = !!now && picked === now.answer;
  const falling = !!now && !picked;
  const marks = picks.map((c, i) => c === showers[i].answer);
  const over = showers.length > 0 && !now;

  const say = (c: string) => speak(nameOf(byChar(c)), (ok) => setSilent(!ok));
  const start = (p: Pace) => {
    const list = makeRain(scroll);
    setShowers(list);
    setPace(p);
    setGame(game + 1);
    setAt(0);
    setStone(1);
    setPicks([]);
    say(list[0].answer);
  };
  const go = () => {
    clearTimeout(timer.current);
    setAt(at + 1);
    const following = showers[at + 1] as Shower | undefined;
    if (following) say(following.answer);
    else hush();
  };
  /** 먹방울이 벼루 높이에 닿았어요 */
  const land = (lane: number) => {
    if (!now || picked) return;
    const all = [...picks, now.lanes[lane]];
    setPicks(all);
    if (all[at] !== now.answer) say(now.answer);
    if (all.length === showers.length) {
      const missed = showers.map((x) => x.answer).filter((x, i) => x !== all[i]);
      onFinish(all.length - missed.length, all.length, missed);
    }
  };
  /** 벼루를 옮겨요. 이미 그 자리에 있으면 먹방울이 빨리 떨어져요. */
  const move = (lane: number) => {
    if (!falling) return;
    setStone(lane);
    if (pace === 'still') land(lane);
    else if (lane === stone) {
      for (const a of field.current?.getAnimations({ subtree: true }) ?? []) if ((a as CSSAnimation).animationName === 'fall') a.playbackRate = 7;
    }
  };

  useEffect(() => () => {
    clearTimeout(timer.current);
    hush();
  }, []);
  useEffect(() => {
    if (!picked) title.current?.focus({ preventScroll: true });
    else if (right) timer.current = window.setTimeout(go, 1300);
    else next.current?.focus({ preventScroll: true });
    // 맞히면 잠깐 뒤에 저절로 넘어가요
  }, [at, picked, game]);
  useEffect(() => {
    if (!falling || pace === 'still') return;
    const onKey = (e: KeyboardEvent) => {
      const to = e.key === 'ArrowLeft' ? stone - 1 : e.key === 'ArrowRight' ? stone + 1 : e.key === 'ArrowDown' ? stone : -9;
      if (to === -9 || e.repeat) return;
      e.preventDefault();
      if (LANES[to]) move(to);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const back = <a className="button" href={`#/scroll/${scroll.id}`}>← 두루마리</a>;
  const starts = (
    <div className="actions">
      {!calm() && <button type="button" className="main-button" onClick={() => start('slow')}>천천히 받기</button>}
      {!calm() && <button type="button" className="button" onClick={() => start('fast')}>빠르게 받기</button>}
      <button type="button" className={calm() ? 'main-button' : 'button'} onClick={() => start('still')}>멈춰 놓고 고르기</button>
    </div>
  );

  if (!showers.length)
    return (
      <div className="play">
        <div className="play-top">{back}</div>
        <div className="step one">
          <Ddorok />
          <h1 ref={title} tabIndex={-1}>먹방울 받기</h1>
          <p>
            {calm() ? '뜻과 소리를 듣고, 맞는 글자가 든 먹방울을 눌러 벼루로 받아요. 이 기기는 움직임을 줄이도록 되어 있어서 먹방울이 떨어지지 않아요.'
              : '뜻과 소리를 듣고, 맞는 글자가 든 먹방울 아래로 벼루를 옮겨요. 자리를 누르거나 화살표 키로 옮길 수 있어요. 같은 자리를 한 번 더 누르면 먹방울이 빨리 떨어져요.'}
          </p>
          {starts}
        </div>
      </div>
    );

  if (over) {
    const caught = marks.filter(Boolean).length;
    return (
      <div className="play">
        <div className="play-top">{back}<Drops marks={marks} total={showers.length} /></div>
        <div className="step one">
          <Ddorok mood={caught === showers.length ? 'wow' : 'happy'} />
          <h1 ref={title} tabIndex={-1}>먹방울 {showers.length}개 가운데 {caught}개를 받았어요</h1>
          {!!best && <p>가장 많이 받은 기록은 {best}개예요.</p>}
          <Missed chars={showers.filter((_, i) => !marks[i]).map((x) => x.answer)} />
          {starts}
        </div>
      </div>
    );
  }

  const h = byChar(now!.answer);
  const [from, to] = pace === 'still' ? [0, 0] : SPEED[pace];
  const time = from + ((to - from) * at) / (showers.length - 1);
  return (
    <div className="play">
      <div className="play-top">{back}<Drops marks={marks} total={showers.length} /><p className="count"><b>{at + 1}</b> / {showers.length}</p></div>
      <div className="step one rain-game">
        <div className="call">
          <h1 ref={title} tabIndex={-1}>{nameOf(h)}</h1>
          <button type="button" className="button" onClick={() => say(h.char)}><Speaker />다시 듣기</button>
        </div>
        <div
          ref={field}
          className={`field ${pace === 'still' ? 'still' : ''} ${picked ? (right ? 'caught' : 'blotted') : ''}`}
          onAnimationEnd={(e: AnimationEvent) => e.animationName === 'fall' && land(stone)}
        >
          <ul key={`${game}-${at}`}>
            {now!.lanes.map((c, i) => (
              <li key={c}>
                <button type="button" disabled={!!picked} onClick={() => move(i)} aria-label={`${LANES[i]} ${c}`}>
                  <span className="fall" style={{ animationDuration: `${time}s` }}>
                    <span className={`ink-drop ${c === now!.answer ? 'yes' : ''} ${i === stone ? 'mine' : ''}`}>
                      <svg viewBox="0 0 120 130" aria-hidden="true"><path d="M60 3C64 28 104 48 104 84A44 44 0 0 1 16 84C16 48 56 28 60 3Z" /></svg>
                      <Glyph char={c} />
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <Inkstone lane={stone} full={marks.filter(Boolean).length / showers.length} />
        </div>
        <div className="answer">
          <p role="status">
            {!picked ? '' : right ? `받았어요! ${quoted(h, '이에요', '예요')}.` : `먹이 번졌어요. 벼루에 떨어진 글자는 ${quoted(byChar(picked), '이에요', '예요')}.`}
          </p>
          {picked && !right && <button ref={next} type="button" className="main-button" onClick={go}>{at + 1 < showers.length ? '다음 먹방울' : '결과 보기'}</button>}
        </div>
        {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 위에 적힌 뜻과 소리를 보고 받을 수 있어요.</p>}
      </div>
    </div>
  );
}

/** 벼루. 받은 만큼 먹물이 차올라요. */
const Inkstone = ({ lane, full }: { lane: number; full: number }) => (
  <div className="inkstone" style={{ transform: `translateX(${lane * 100}%)` }}>
    <svg viewBox="0 0 170 74" aria-hidden="true">
      <path d="M8 14H162L154 62Q152 70 142 70H28Q18 70 16 62Z" fill="#6E7780" stroke="#22252A" strokeWidth="4" strokeLinejoin="round" />
      <path d="M22 26H148L143 54Q142 60 134 60H36Q28 60 27 54Z" fill="#A9B2B8" />
      <path d="M22 26H148L143 54Q142 60 134 60H36Q28 60 27 54Z" fill="#22252A" style={{ clipPath: `inset(${(1 - full) * 100}% 0 0 0)`, transition: 'clip-path .4s' }} />
      <path d="M4 8H166V18H4Z" fill="#8B959D" stroke="#22252A" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  </div>
);
