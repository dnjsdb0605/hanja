import { useEffect, useRef, useState } from 'react';
import { byChar, josa, nameOf, quoted } from '../data/scrolls.ts';
import type { Hanja, Scroll } from '../data/scrolls.ts';
import { glyph } from '../data/strokes.ts';
import { shuffle } from '../utils/deck.ts';
import { blend, points } from '../utils/shape.ts';
import { hush, speak } from '../utils/speech.ts';
import { Glyph, GlyphPaths, Seal } from './Glyph.tsx';
import { Painting } from './Painting.tsx';
import { Ddorok, PICTURES } from './pictures.tsx';
import { WriteStep } from './WriteStep.tsx';
import { Speaker } from './icons.tsx';

const STEPS = ['만나기', '쓰기', '낱말', '도장'];

interface Props {
  char: string;
  scroll: Scroll;
  seals: Record<string, number>;
  onStamp: () => void;
}

/** 낱말 속에서 배우는 글자를 진하게 보여 줘요 */
export const Marked = ({ hanja, char, blank }: { hanja: string; char: string; blank?: boolean }) => (
  <span className="hanja" lang="ko-Hani">
    {[...hanja].map((c, i) => (c === char ? <mark key={i}>{blank ? '□' : c}</mark> : c))}
  </span>
);

export function Learn({ char, scroll, seals, onStamp }: Props) {
  const h = byChar(char);
  const [step, setStep] = useState(0);
  const [silent, setSilent] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const say = (text: string) => speak(text, (ok) => setSilent(!ok));

  useEffect(() => hush, []);
  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    if (step) window.scrollTo(0, 0);
  }, [step]);

  const go = (n: number) => {
    hush();
    setStep(n);
  };
  const step_ = { h, say, title };

  return (
    <div className="play">
      <div className="play-top">
        <a className="button" href={`#/scroll/${scroll.id}`}>← 두루마리</a>
        <ol className="steps" aria-label="배우는 차례">
          {STEPS.map((name, i) => <li key={name} className={i < step ? 'past' : i === step ? 'now' : ''} aria-current={i === step ? 'step' : undefined}>{name}</li>)}
        </ol>
      </div>
      {step === 0 && <Meet {...step_} onNext={() => go(1)} />}
      {step === 1 && <WriteStep {...step_} onNext={() => go(2)} />}
      {step === 2 && <Words {...step_} onNext={() => go(3)} />}
      {step === 3 && <Stamp {...step_} scroll={scroll} seals={seals} onStamp={onStamp} />}
      {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 기기의 소리를 확인해 주세요. 글자는 그대로 배울 수 있어요.</p>}
    </div>
  );
}

export interface StepProps {
  h: Hanja;
  say: (text: string) => void;
  title: React.RefObject<HTMLHeadingElement | null>;
}

/** 만나기: 그림이 천천히 글자로 바뀌어요 */
function Meet({ h, say, title, onNext }: StepProps & { onNext: () => void }) {
  const [t, setT] = useState(0);
  const [seen, setSeen] = useState(false);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const put = (v: number) => {
    setT(v);
    if (v >= 1) setSeen(true);
  };
  const run = () => {
    say(nameOf(h));
    cancelAnimationFrame(frame.current);
    const from = t >= 1 ? 0 : t;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return put(1);
    let t0 = 0;
    const tick = (time: number) => {
      t0 ||= time;
      const v = Math.min(1, from + (time - t0) / 2200);
      put(v);
      if (v < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  const ease = t * t * (3 - 2 * t);
  const paths = glyph(h.char).paths;
  const full = Math.max(0, (t - 0.85) / 0.15); // 끝에서 붓글씨 모양이 나타나요

  return (
    <div className="step">
      <div className="board meet">
        <svg viewBox="0 0 100 100" role="img" aria-label={t < 0.5 ? `${h.hun} 그림` : `한자 ${h.char}`}>
          <g opacity={Math.max(0, 1 - t * 1.6)} stroke="#22252A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{PICTURES[h.char]}</g>
          <g className="morph" opacity={Math.min(1, t * 8) * (1 - full)} strokeWidth={3 + ease * 4}>
            {h.lines.map((l, i) => <polyline key={i} points={points(blend(l, paths[i], ease))} />)}
          </g>
          <g opacity={full}><GlyphPaths char={h.char} /></g>
        </svg>
        <label className="slider">
          <span>그림</span>
          <input type="range" min="0" max="100" value={Math.round(t * 100)} aria-label="그림을 글자로 바꾸기" onChange={(e) => {
            cancelAnimationFrame(frame.current);
            put(Number(e.target.value) / 100);
          }} />
          <span>글자</span>
        </label>
      </div>
      <div className="side">
        <h2 ref={title} tabIndex={-1} className="name">{seen ? <>{h.hun} <b>{h.eum}</b></> : '이 그림이 글자가 돼요'}</h2>
        {seen ? (
          <>
            <p><b className="tag">{h.kind === 'origin' ? '글자 이야기' : '이렇게 외워요'}</b>{h.story}</p>
            <p>뜻은 <b>{h.hun}</b>, 소리는 <b>{h.eum}</b>{josa(h.eum, '이에요', '예요').slice(1)}. 듣고 큰 소리로 따라 말해요.</p>
            <div className="actions">
              <button type="button" className="button" onClick={() => say(nameOf(h))}><Speaker />소리 듣기</button>
              <button type="button" className="button" onClick={run}>다시 바꾸기</button>
            </div>
            <button type="button" className="main-button" onClick={onNext}>붓으로 쓰기</button>
          </>
        ) : (
          <>
            <p>아래 막대를 밀거나 버튼을 눌러 봐요. 그림이 어떤 글자가 될까요?</p>
            <button type="button" className="main-button" onClick={run}>글자로 바꾸기</button>
          </>
        )}
      </div>
    </div>
  );
}

/** 낱말: 아는 낱말 속에서 다시 만나요 */
function Words({ h, say, title, onNext }: StepProps & { onNext: () => void }) {
  return (
    <div className="step one">
      <h2 ref={title} tabIndex={-1}>{quoted(h, '이', '가')} 들어간 낱말이에요</h2>
      <ul className="words">
        {h.words.map((w) => (
          <li key={w.ko}>
            <button type="button" onClick={() => say(`${w.ko}. ${w.means}`)}>
              <Marked hanja={w.hanja} char={h.char} />
              <b>{w.ko}</b>
              <span>{w.means}</span>
              <Speaker />
            </button>
          </li>
        ))}
      </ul>
      <p>낱말을 누르면 읽어 줘요. 빨간 글자가 오늘 배우는 글자예요.</p>
      <button type="button" className="main-button" onClick={onNext}>도장 찍으러 가기</button>
    </div>
  );
}

/** 도장: 짧은 문제를 맞히면 도장을 찍고 그림이 살아나요 */
function Stamp({ h, say, title, scroll, seals, onStamp }: StepProps & Pick<Props, 'scroll' | 'seals' | 'onStamp'>) {
  const [choices] = useState(() => shuffle([h.char, ...shuffle(scroll.chars.filter((c) => c !== h.char)).slice(0, 2)]));
  const [wrong, setWrong] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const following = scroll.chars.find((c) => c !== h.char && !seals[c]);
  const left = scroll.chars.filter((c) => !seals[c]).length;

  useEffect(() => {
    if (done) title.current?.focus({ preventScroll: true });
  }, [done, title]);

  const pick = (c: string) => {
    if (c !== h.char) return setWrong([...wrong, c]);
    say(nameOf(h));
    setDone(true);
    onStamp();
  };

  if (done)
    return (
      <div className="step one bloom">
        <h2 ref={title} tabIndex={-1}>{h.alive}</h2>
        <div className="hang small">
          <div className="paper">
            <Painting scroll={scroll.id} on={(c) => c === h.char || !!seals[c]} fresh={h.char} label={`두루마리 그림. ${h.alive}`} />
            <div className="stamped"><Seal char={h.char} /></div>
          </div>
        </div>
        {left === 5 && <p>벌써 다섯 글자를 배웠어요. 잠깐 쉬었다가 해도 좋아요.</p>}
        <div className="actions">
          {following
            ? <a className="main-button" href={`#/learn/${following}`}>다음 글자 ‘{nameOf(byChar(following))}’</a>
            : <a className="main-button" href={`#/quiz/${scroll.id}`}>마무리 퀴즈 풀기</a>}
          {!following && <a className="button" href={`#/keep/${scroll.id}`}>완성한 그림 간직하기</a>}
          <a className="button" href={`#/scroll/${scroll.id}`}>두루마리 보기</a>
        </div>
      </div>
    );

  return (
    <div className="step one">
      <h2 ref={title} tabIndex={-1}>{quoted(h, '은', '는')} 어느 글자일까요?</h2>
      <ul className="choices three">
        {choices.map((c) => (
          <li key={c}>
            <button type="button" className={wrong.includes(c) ? 'choice wrong' : 'choice'} disabled={wrong.includes(c)} onClick={() => pick(c)}><Glyph char={c} label={c} /></button>
          </li>
        ))}
      </ul>
      <div className="say-box" role="status">
        {wrong.length > 0 && <><Ddorok mood="sad" /><p>앗, 먹이 번졌어요. 그 글자는 {quoted(byChar(wrong.at(-1)!), '이에요', '예요')}. 다시 골라 봐요.</p></>}
      </div>
    </div>
  );
}
