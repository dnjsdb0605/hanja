import { useEffect, useId, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { nameOf } from '../data/scrolls.ts';
import type { Pt } from '../data/scrolls.ts';
import { FIT, glyph } from '../data/strokes.ts';
import { points } from '../utils/shape.ts';
import { drag, lift, newTrace, press } from '../utils/trace.ts';
import type { StepProps } from './Learn.tsx';
import { Speaker } from './icons.tsx';
import { Seal } from './Glyph.tsx';
import { Picture } from './pictures.tsx';

const ROUNDS = [
  { name: '획순 보고 쓰기', slack: 1 },
  { name: '흐린 글자 위에 쓰기', slack: 1.15 },
  { name: '빈칸에 혼자 쓰기', slack: 1.4 },
];

/** 복습에서 이보다 많이 헷갈리면 도움을 받은 것으로 봐요 */
const MANY_MISSES = 3;

interface Props extends StepProps {
  onNext: () => void;
  /** 복습: 빈칸에 한 번만 써요. 다 쓰면 혼자 썼는지 알려 줘요. */
  onRewrite?: (alone: boolean) => void;
  nextName?: string;
}

/** 쓰기: 획순 보고 → 흐린 글자 위에 → 빈칸에, 세 번 써요 */
export function WriteStep({ h, say, title, onNext, onRewrite, nextName = '낱말 만나기' }: Props) {
  const review = !!onRewrite;
  const { outlines, paths } = glyph(h.char);
  const id = useId();
  const [round, setRound] = useState(review ? 2 : 0);
  const helped = useRef(false);
  const [alone, setAlone] = useState(false);
  const [trace, setTrace] = useState(newTrace);
  const [demo, setDemo] = useState<{ stroke: number; at: number } | null>(null);
  // 손가락이 빠르면 화면이 다시 그려지기 전에 다음 자리가 와요. 그래서 최신 값을 따로 들고 있어요.
  const now = useRef(trace);
  const frame = useRef(0);
  const next = useRef<HTMLButtonElement>(null);
  const { slack } = ROUNDS[round];
  const done = trace.stroke === paths.length;

  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  useEffect(() => {
    if (done) next.current?.focus({ preventScroll: true });
  }, [done]);

  const put = (t: typeof trace) => {
    now.current = t;
    setTrace(t);
  };
  const move = (t: typeof trace) => {
    if (t === now.current) return;
    put(t);
    if (t.stroke !== paths.length) return;
    say(nameOf(h));
    const self = !helped.current && t.misses <= MANY_MISSES;
    setAlone(self);
    onRewrite?.(self);
  };
  const stopDemo = () => {
    cancelAnimationFrame(frame.current);
    setDemo(null);
  };
  const open = (r: number) => {
    stopDemo();
    put(newTrace());
    setRound(r);
    title.current?.focus({ preventScroll: true });
  };

  const spot = (e: PointerEvent<SVGSVGElement>): Pt => {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse());
    return [p.x, p.y];
  };
  const onDown = (e: PointerEvent<SVGSVGElement>) => {
    if (done || !e.isPrimary || e.button !== 0) return;
    if (demo) stopDemo();
    e.currentTarget.setPointerCapture(e.pointerId);
    move(press(now.current, paths, spot(e), slack));
  };
  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    if (e.isPrimary && now.current.last) move(drag(now.current, paths, spot(e), slack));
  };
  const onUp = (e: PointerEvent<SVGSVGElement>) => {
    if (e.isPrimary && now.current.last) put(lift(now.current));
  };

  const showHow = () => {
    stopDemo();
    helped.current = true;
    let t0 = 0;
    const lengths = paths.map((s) => s.length + 14); // 획 사이에 조금 쉬어요
    const tick = (time: number) => {
      t0 ||= time;
      let n = Math.floor((time - t0) / 20);
      let stroke = 0;
      while (stroke < lengths.length && n >= lengths[stroke]) n -= lengths[stroke++];
      if (stroke === lengths.length) return setDemo(null);
      setDemo({ stroke, at: Math.min(n, paths[stroke].length - 1) });
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const cur = demo ?? trace;
  const s = paths[cur.stroke] as Pt[] | undefined;
  const head = s?.[cur.at];
  const tip = s?.[Math.min(cur.at + 6, s.length - 1)];
  const angle = head && tip ? (Math.atan2(tip[1] - head[1], tip[0] - head[0]) * 180) / Math.PI : 0;
  // 혼자 쓸 때는 헷갈렸을 때만 시작 점을 보여 줘요
  const dot = demo || round === 0 || trace.hint !== '' || (round === 1 && !trace.last);

  return (
    <div className={review ? 'step rewrite' : 'step'}>
      <div className="board">
        <svg
          className="write"
          viewBox="0 0 100 100"
          role="img"
          aria-label={`${nameOf(h)} 쓰는 칸`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <path className="grid" d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" />
          <g className="faint" transform={FIT} opacity={round === 0 ? 1 : round === 1 ? 0.65 : 0}>{outlines.map((d, i) => <path key={i} d={d} />)}</g>
          {outlines.map((d, i) => <clipPath key={i} id={`${id}${i}`}><path d={d} transform={FIT} /></clipPath>)}
          <g className="ink">
            {outlines.slice(0, cur.stroke).map((d, i) => <path key={i} d={d} transform={FIT} />)}
            {s && cur.at > 0 && <g clipPath={`url(#${id}${cur.stroke})`}><polyline points={points(s.slice(0, cur.at + 1))} /></g>}
          </g>
          {s && head && dot && (
            <>
              {(demo || round === 0) && <polyline className="way" points={points(s.slice(cur.at))} />}
              <g transform={`translate(${head[0]} ${head[1]})`}>
                {(demo || round === 0) && s.length - cur.at > 5 && <path className="arrow" transform={`rotate(${angle})`} d="M7 -4 13 0 7 4z" />}
                <circle className="dot" r="5.5" /><text className="dot-number" y="2.600" textAnchor="middle">{cur.stroke + 1}</text>
              </g>
            </>
          )}
        </svg>
      </div>
      <div className="side">
        <div className={review ? 'recall' : undefined}>
          {review && (done ? <div className="darken"><Seal char={h.char} /></div> : <Picture char={h.char} />)}
          <h2 ref={title} tabIndex={-1} className="name">{h.hun} <b>{h.eum}</b></h2>
        </div>
        {!review && <ol className="rounds" aria-label="세 번 쓰기">
          {ROUNDS.map((r, i) => <li key={r.name} className={i < round || (i === round && done) ? 'past' : i === round ? 'now' : ''} aria-current={i === round ? 'step' : undefined}>{r.name}</li>)}
        </ol>}
        <p className="status" role="status">
          {done && review ? (alone ? '혼자 떠올려 썼어요. 먹이 더 진해졌어요!' : '다시 진해졌어요. 이틀 뒤에 한 번 더 만나요.')
            : done ? (round < 2 ? '잘 썼어요!' : '혼자서도 썼어요! 멋져요.')
            : demo ? '이렇게 써요.'
            : trace.hint === 'start' ? '빨간 점에서 시작해요.'
            : trace.hint === 'lost' ? '붓이 길을 벗어났어요. 빨간 점부터 이어서 써요.'
            : review && trace.stroke === 0 && !trace.last ? '어떻게 쓰는지 떠올려서 빈칸에 써 봐요.'
            : `${trace.stroke + 1}번째 획이에요. 모두 ${paths.length}획이에요.`}
        </p>
        <div className="actions">
          {!done && <button type="button" className="button" onClick={showHow}>쓰는 법 보기</button>}
          {review && !done && round === 2 && <button type="button" className="button" onClick={() => { helped.current = true; open(1); }}>흐린 글자 보기</button>}
          <button type="button" className="button" onClick={() => say(nameOf(h))}><Speaker />소리 듣기</button>
        </div>
        {done && !review && round < 2 && <button ref={next} type="button" className="main-button" onClick={() => open(round + 1)}>{ROUNDS[round + 1].name}</button>}
        {done && (review || round === 2) && <button ref={next} type="button" className="main-button" onClick={onNext}>{nextName}</button>}
        {!done && <button type="button" className="skip" onClick={() => (!review && round < 2 ? open(round + 1) : onNext())}>{review ? '이 글자는 나중에 쓰기' : '건너뛰기'}</button>}
        {(!review || done) && <p className="print-form"><span className="hanja" lang="ko-Hani">{h.char}</span>책에서는 이런 모양으로 보여요.</p>}
      </div>
    </div>
  );
}
