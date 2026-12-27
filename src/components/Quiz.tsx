import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf, quoted } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { starsFor } from '../utils/progress.ts';
import { makeRound } from '../utils/quiz.ts';
import type { Question } from '../utils/quiz.ts';
import { hush, speak } from '../utils/speech.ts';
import { Glyph } from './Glyph.tsx';
import { Marked } from './Learn.tsx';
import { Ddorok, Picture } from './pictures.tsx';
import { Speaker, Star } from './icons.tsx';

interface Props {
  scroll: Scroll;
  /** 마지막 문제를 풀면 한 번 불러요 */
  onFinish: (correct: number, solved: number, missed: string[]) => void;
}

const ASK = {
  picture: '그림에 맞는 글자를 골라요',
  read: '이 글자의 뜻과 소리를 골라요',
  listen: '소리를 듣고 글자를 골라요',
  word: '빈칸에 들어갈 글자를 골라요',
};

/** 먹방울 열 개로 보여 주는 진행 */
export const Drops = ({ marks, total }: { marks: boolean[]; total: number }) => (
  <ul className="drops" aria-hidden="true">{Array.from({ length: total }, (_, i) => <li key={i} className={marks[i] === undefined ? '' : marks[i] ? 'right' : 'wrong'} />)}</ul>
);

/** 틀린 글자를 다시 쓰러 가는 길 */
export const Missed = ({ chars }: { chars: string[] }) => chars.length === 0 ? <p>글자 열 개를 모두 알아요!</p> : (
  <>
    <p>먹이 흐려진 글자예요. 눌러서 다시 써 봐요.</p>
    <ul className="tiles few">{chars.map((c) => <li key={c}><a className="tile" href={`#/learn/${c}`}><Glyph char={c} /><span>{nameOf(byChar(c))}</span></a></li>)}</ul>
  </>
);

/** 폭 마무리 퀴즈: 10문제, 별 0~3개 */
export function Quiz({ scroll, onFinish }: Props) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const [silent, setSilent] = useState(false);
  const next = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);

  const q = questions[at] as Question | undefined;
  const picked = picks[at] as string | undefined;
  const marks = picks.map((x, i) => x === questions[i].answer);

  useEffect(() => hush, []);
  useEffect(() => {
    if (picked) next.current?.focus({ preventScroll: true });
    else title.current?.focus({ preventScroll: true });
  }, [at, picked, questions]);

  const say = (c: string) => speak(nameOf(byChar(c)), (ok) => setSilent(!ok));
  const start = () => {
    const list = makeRound(scroll);
    setQuestions(list);
    setAt(0);
    setPicks([]);
    if (list[0].kind === 'listen') say(list[0].answer);
  };
  const pick = (c: string) => {
    if (!q || picked) return;
    const all = [...picks, c];
    setPicks(all);
    say(q.answer);
    if (all.length === questions.length) {
      const missed = questions.map((x) => x.answer).filter((x, i) => x !== all[i]);
      onFinish(all.length - missed.length, all.length, missed);
    }
  };
  const go = () => {
    const following = questions[at + 1] as Question | undefined;
    setAt(at + 1);
    window.scrollTo(0, 0);
    if (following?.kind === 'listen') say(following.answer);
    else hush();
  };

  const back = <a className="button" href={`#/scroll/${scroll.id}`}>← 두루마리</a>;
  const noSound = silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 기기의 소리를 확인해 주세요.{q?.kind === 'listen' && !picked && ` 들려줄 소리는 ${quoted(byChar(q.answer), '이에요', '예요')}.`}</p>;

  if (!questions.length)
    return (
      <div className="play">
        <div className="play-top">{back}</div>
        <div className="step one">
          <Ddorok />
          <h1 ref={title} tabIndex={-1}>마무리 퀴즈</h1>
          <p>‘{scroll.title}’에서 배운 글자로 10문제를 풀어요. 6문제를 맞히면 별 1개, 8문제는 2개, 모두 맞히면 3개예요.</p>
          <button type="button" className="main-button" onClick={start}>시작해요</button>
        </div>
      </div>
    );

  if (!q) {
    const correct = marks.filter(Boolean).length;
    const stars = starsFor(correct);
    return (
      <div className="play">
        <div className="play-top">{back}<Drops marks={marks} total={questions.length} /></div>
        <div className="step one">
          <div className="big-stars" role="img" aria-label={`별 3개 가운데 ${stars}개`}>{[1, 2, 3].map((i) => <Star key={i} on={i <= stars} />)}</div>
          <h1 ref={title} tabIndex={-1}>{questions.length}문제 가운데 {correct}문제를 맞혔어요</h1>
          <Missed chars={questions.filter((_, i) => !marks[i]).map((x) => x.answer)} />
          <div className="actions">
            <button type="button" className="main-button" onClick={start}>한 번 더</button>
            <a className="button" href={`#/scroll/${scroll.id}`}>두루마리 보기</a>
          </div>
        </div>
      </div>
    );
  }

  const h = byChar(q.answer);
  const word = h.words[q.word];
  return (
    <div className="play">
      <div className="play-top">{back}<Drops marks={marks} total={questions.length} /><p className="count"><b>{at + 1}</b> / {questions.length}</p></div>
      <div className="step one">
        <h1 ref={title} tabIndex={-1} className="ask">{ASK[q.kind]}</h1>
        <div className="prompt">
          {q.kind === 'picture' && <Picture char={q.answer} label={`${h.hun} 그림`} />}
          {q.kind === 'read' && <Glyph char={q.answer} label={q.answer} />}
          {q.kind === 'listen' && <button type="button" className="listen" onClick={() => say(q.answer)}><Speaker />다시 듣기</button>}
          {q.kind === 'word' && <p className="blank-word"><Marked hanja={word.hanja} char={q.answer} blank={!picked} /><b>{word.ko}</b><span>{word.means}</span></p>}
        </div>
        <ul className={q.kind === 'read' ? 'choices names' : 'choices'}>
          {q.choices.map((c) => (
            <li key={c}>
              <button type="button" disabled={!!picked} className={`choice ${!picked ? '' : c === q.answer ? 'right' : c === picked ? 'wrong' : 'rest'}`} onClick={() => pick(c)}>
                {q.kind === 'read' ? nameOf(byChar(c)) : <Glyph char={c} label={c} />}
              </button>
            </li>
          ))}
        </ul>
        {noSound}
        <div className="answer">
          <p role="status">{picked && (picked === q.answer ? `맞았어요! ${quoted(h, '이에요', '예요')}.` : `먹이 번졌어요. 정답은 ${quoted(h, '이에요', '예요')}.`)}</p>
          {picked && <button ref={next} type="button" className="main-button" onClick={go}>{at + 1 < questions.length ? '다음 문제' : '결과 보기'}</button>}
        </div>
      </div>
    </div>
  );
}
