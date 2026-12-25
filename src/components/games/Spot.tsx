import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf, quoted } from '../../data/scrolls.ts';
import { makeSpots } from '../../utils/games.ts';
import type { Scope, Spot as Round } from '../../utils/games.ts';
import { hush, speak } from '../../utils/speech.ts';
import { Glyph } from '../Glyph.tsx';
import { Ddorok } from '../pictures.tsx';
import { Drops } from '../Quiz.tsx';
import { Frame, Result, Scopes, Title } from './Frame.tsx';
import type { GameProps } from './Frame.tsx';

/** 닮은 글자 탐정: 닮은 글자 사이에 하나만 숨은 글자를 찾아요 */
export function Spot({ best, onFinish }: GameProps) {
  const [rounds, setRounds] = useState<Round[]>([]);
  const [at, setAt] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const [marks, setMarks] = useState<boolean[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const r = rounds[at] as Round | undefined;

  useEffect(() => hush, []);
  useEffect(() => {
    if (found) next.current?.focus({ preventScroll: true });
  }, [found]);

  const say = (c: string) => speak(nameOf(byChar(c)), () => {});
  const start = (scope: Scope) => {
    const list = makeSpots(scope);
    setRounds(list);
    setAt(0);
    setWrong([]);
    setFound(false);
    setMarks([]);
    say(list[0].answer);
  };
  const pick = (i: number) => {
    if (!r || found || wrong.includes(i)) return;
    if (i !== r.place) return setWrong([...wrong, i]);
    const all = [...marks, wrong.length === 0];
    setMarks(all);
    setFound(true);
    if (all.length === rounds.length) onFinish(all.filter(Boolean).length, all.length);
  };
  const go = () => {
    setAt(at + 1);
    setWrong([]);
    setFound(false);
    if (rounds[at + 1]) say(rounds[at + 1].answer);
    else hush();
  };

  if (!rounds.length)
    return (
      <Frame>
        <Ddorok />
        <Title>닮은 글자 탐정</Title>
        <p>모양이 닮은 글자들 사이에 다른 글자가 딱 하나 숨어 있어요. 뜻과 소리를 보고 찾아봐요. 뒤로 갈수록 글자가 많아져요.</p>
        <Scopes onStart={start} />
      </Frame>
    );
  if (!r) {
    const n = marks.filter(Boolean).length;
    return (
      <Frame top={<Drops marks={marks} total={rounds.length} />}>
        <Result title={`${rounds.length}번 가운데 ${n}번을 한 번에 찾았어요`} best={best ? `가장 잘한 기록은 ${best}번이에요.` : undefined} perfect={n === rounds.length} missed={rounds.filter((_, i) => !marks[i]).map((x) => x.answer)}>
          <Scopes onStart={start} />
        </Result>
      </Frame>
    );
  }
  return (
    <Frame className="spot-game" top={<><Drops marks={marks} total={rounds.length} /><p className="count"><b>{Math.min(at + 1, rounds.length)}</b> / {rounds.length}</p></>}>
      <Title key={at} className="ask">{quoted(byChar(r.answer), '을', '를')} 찾아요</Title>
      {found ? (
        <div className="versus">
          {[r.answer, r.other].map((c, i) => <figure key={c} className={i ? 'dim' : ''}><Glyph char={c} /><figcaption>{nameOf(byChar(c))}</figcaption></figure>)}
        </div>
      ) : (
        <ul className="spots" style={{ gridTemplateColumns: `repeat(${r.size}, 1fr)` }}>
          {Array.from({ length: r.size ** 2 }, (_, i) => {
            const c = i === r.place ? r.answer : r.other;
            return (
              <li key={i}>
                <button type="button" className={wrong.includes(i) ? 'missed' : wrong.length > 2 && i === r.place ? 'hint' : ''} onClick={() => pick(i)}><Glyph char={c} label={c} /></button>
              </li>
            );
          })}
        </ul>
      )}
      <div className="answer">
        <p role="status">
          {found ? '찾았어요! 두 글자가 어디가 다른지 견줘 봐요.' : wrong.length ? `그 글자는 ${quoted(byChar(r.other), '이에요', '예요')}. 다른 모양을 찾아봐요.` : '모양이 다른 글자 하나를 눌러요.'}
        </p>
        {found && <button ref={next} type="button" className="main-button" onClick={go}>{at + 1 < rounds.length ? '다음 글자' : '결과 보기'}</button>}
      </div>
    </Frame>
  );
}
