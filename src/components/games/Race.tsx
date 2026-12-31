import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { byChar, nameOf } from '../../data/scrolls.ts';
import type { Pt } from '../../data/scrolls.ts';
import { FIT, glyph } from '../../data/strokes.ts';
import { raceChars, strokeAt } from '../../utils/games.ts';
import type { Scope } from '../../utils/games.ts';
import { makeDeck } from '../../utils/deck.ts';
import { points } from '../../utils/shape.ts';
import { Ddorok } from '../pictures.tsx';
import { Frame, Result, Title } from './Frame.tsx';
import type { GameProps } from './Frame.tsx';

const TIME = 60;
const CALM = 5;

/** 획순 달리기: 다음에 쓸 획을 차례대로 눌러요 */
export function Race({ best, onFinish }: GameProps) {
  const [timed, setTimed] = useState(true);
  const [phase, setPhase] = useState<'ready' | 'run' | 'over'>('ready');
  const [char, setChar] = useState('');
  const [stroke, setStroke] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);
  const [slips, setSlips] = useState(0);
  const [done, setDone] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [missed, setMissed] = useState<string[]>([]);
  const deal = useRef<() => string>(() => '');
  const end = useRef(0);
  const count = useRef(0);
  const pause = useRef(0);

  useEffect(() => () => clearTimeout(pause.current), []);

  const finish = () => {
    clearTimeout(pause.current);
    setPhase('over');
  };
  useEffect(() => {
    if (phase !== 'run' || !timed) return;
    const id = window.setInterval(() => {
      const rest = Math.max(0, Math.ceil((end.current - Date.now()) / 1000));
      setLeft(rest);
      if (rest === 0) {
        clearInterval(id);
        finish();
        if (count.current) onFinish(count.current, count.current);
      }
    }, 200);
    return () => clearInterval(id);
    // 한 판에 한 번만 시계를 켜요
  }, [phase, timed]);

  const start = (scope: Scope, clock: boolean) => {
    const deck = makeDeck(raceChars(scope));
    deal.current = () => deck(1)[0];
    count.current = 0;
    end.current = Date.now() + TIME * 1000;
    setTimed(clock);
    setLeft(TIME);
    setChar(deal.current());
    setStroke(0);
    setWrong(null);
    setSlips(0);
    setDone(0);
    setMissed([]);
    setPhase('run');
  };

  const paths = char ? glyph(char).paths : [];
  const whole = stroke === paths.length;
  const tap = (i: number) => {
    if (phase !== 'run' || whole || i < 0) return;
    if (i !== stroke) {
      setWrong(i);
      setSlips(slips + 1);
      if (!missed.includes(char)) setMissed([...missed, char]);
      return;
    }
    setWrong(null);
    setSlips(0);
    setStroke(stroke + 1);
    if (stroke + 1 < paths.length) return;
    count.current++;
    setDone(count.current);
    pause.current = window.setTimeout(() => {
      if (!timed && count.current === CALM) {
        finish();
        return;
      }
      setChar(deal.current());
      setStroke(0);
    }, 550);
  };
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    tap(strokeAt(paths, stroke, [p.x, p.y]));
  };

  const starts = (
    <div className="actions">
      <button type="button" className="main-button" onClick={() => start('8', true)}>8급 1분 달리기</button>
      <button type="button" className="button" onClick={() => start('7', true)}>7급 1분 달리기</button>
      <button type="button" className="button" onClick={() => start('6', true)}>6급 1분 달리기</button>
      <button type="button" className="button" onClick={() => start('all', true)}>모두 섞어 1분 달리기</button>
      <button type="button" className="button" onClick={() => start('8', false)}>시간 없이 {CALM}글자</button>
    </div>
  );
  if (phase === 'ready')
    return (
      <Frame>
        <Ddorok />
        <Title>획순 달리기</Title>
        <p>흐린 글자에서 다음에 쓸 획을 차례대로 눌러요. 한 획을 맞힐 때마다 또록이가 달려가고, 글자를 다 쓰면 결승선에 닿아요. 1분 동안 몇 글자나 쓸 수 있을까요?</p>
        {starts}
      </Frame>
    );
  if (phase === 'over')
    return (
      <Frame>
        <Result title={timed ? `1분 동안 ${done}글자를 썼어요` : `${done}글자를 모두 썼어요`} best={timed && best ? `가장 많이 쓴 기록은 ${best}글자예요.` : undefined} perfect={done > 0 && missed.length === 0} missed={missed.slice(0, 6)}>{starts}</Result>
      </Frame>
    );

  const { outlines } = glyph(char);
  const [sx, sy]: Pt = paths[Math.min(stroke, paths.length - 1)][0];
  return (
    <Frame className="race-game" top={<p className="count">{timed ? <>남은 시간 <b>{left}</b>초</> : <><b>{Math.min(done + 1, CALM)}</b> / {CALM}</>} · 쓴 글자 <b>{done}</b></p>}>
      <Title>{nameOf(byChar(char))}</Title>
      <div className="track" aria-hidden="true"><span style={{ left: `${(stroke / paths.length) * 100}%` }}><Ddorok mood={whole ? 'wow' : 'happy'} /></span></div>
      <div className="board">
        <svg className="write race" viewBox="0 0 100 100" role="group" aria-label={`${nameOf(byChar(char))}의 획`} onPointerDown={onDown}>
          <g transform={FIT}>
            {outlines.map((d, i) => (
              <path
                key={`${char}${i}`} d={d} className={i < stroke ? 'inked' : i === wrong ? 'slip' : 'wait'}
                {...(i >= stroke && { role: 'button', tabIndex: 0, 'aria-label': `남은 획 ${i + 1}`, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } } })}
              />
            ))}
          </g>
          {!whole && slips > 1 && <g className="cue"><polyline className="way" points={points(paths[stroke])} /><circle className="dot" cx={sx} cy={sy} r="5" /></g>}
        </svg>
      </div>
      <p className="status" role="status">{whole ? '결승선에 닿았어요!' : slips > 1 ? '빨간 점이 있는 획이에요.' : slips ? '그 획은 나중에 써요.' : `${stroke + 1}번째 획을 눌러요.`}</p>
    </Frame>
  );
}
