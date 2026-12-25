import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf, quoted } from '../../data/scrolls.ts';
import { makeDuel } from '../../utils/games.ts';
import type { Duel as Question, Scope } from '../../utils/games.ts';
import { hush, speak } from '../../utils/speech.ts';
import { Glyph } from '../Glyph.tsx';
import { Ddorok } from '../pictures.tsx';
import { Frame, Result, Scopes, Title } from './Frame.tsx';

const TEAMS = ['해 모둠', '달 모둠'];

/** 두 모둠 대결: 전자칠판을 반으로 나눠 먼저 맞히는 모둠이 먹방울을 받아요 */
export function Duel() {
  const [list, setList] = useState<Question[]>([]);
  const [at, setAt] = useState(0);
  /** 모둠마다 이번 문제에서 고른 글자 */
  const [picks, setPicks] = useState<[string, string]>(['', '']);
  const [wins, setWins] = useState<number[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  // 두 모둠이 거의 함께 누르면 화면이 다시 그려지기 전에 둘 다 들어와요. 먼저 온 것만 세요.
  const now = useRef<[string, string]>(['', '']);
  const q = list[at] as Question | undefined;
  const over = !!q && wins.length > at;

  useEffect(() => hush, []);
  useEffect(() => {
    if (over) next.current?.focus({ preventScroll: true });
  }, [over]);

  const open = (qs: Question[], i: number) => {
    now.current = ['', ''];
    setPicks(['', '']);
    setAt(i);
    if (qs[i]) speak(nameOf(byChar(qs[i].answer)), () => {});
    else hush();
  };
  const start = (scope: Scope) => {
    const qs = makeDuel(scope);
    setList(qs);
    setWins([]);
    open(qs, 0);
  };
  const pick = (team: 0 | 1, c: string) => {
    if (!q || now.current[team] || now.current.includes(q.answer)) return;
    now.current = team ? [now.current[0], c] : [c, now.current[1]];
    setPicks(now.current);
    if (c === q.answer) setWins([...wins, team]);
    else if (now.current.every(Boolean)) setWins([...wins, -1]);
  };

  if (!list.length)
    return (
      <Frame>
        <Ddorok />
        <Title>두 모둠 대결</Title>
        <p>전자칠판에서 두 모둠이 함께 해요. 가운데에 나온 뜻과 소리를 보고, 우리 모둠 쪽에서 맞는 글자를 먼저 누르면 먹방울을 받아요. 틀리면 그 문제는 쉬어요. 모두 10문제예요.</p>
        <Scopes onStart={start} />
      </Frame>
    );
  const score = TEAMS.map((_, t) => wins.filter((w) => w === t).length);
  if (!q)
    return (
      <Frame>
        <Result title={score[0] === score[1] ? '비겼어요! 두 모둠 모두 멋져요' : `${TEAMS[score[0] > score[1] ? 0 : 1]}이 이겼어요!`} best={`${TEAMS[0]} ${score[0]}개, ${TEAMS[1]} ${score[1]}개를 받았어요.`} perfect missed={list.filter((_, i) => wins[i] === -1).map((x) => x.answer)}>
          <Scopes onStart={start} />
        </Result>
      </Frame>
    );
  const h = byChar(q.answer);
  const winner = wins[at];
  return (
    <Frame className="duel-game" top={<p className="count"><b>{at + 1}</b> / {list.length}</p>}>
      <Title key={at} className="name">{h.hun} <b>{h.eum}</b></Title>
      <div className="duel">
        {TEAMS.map((name, t) => (
          <section key={name} className={over && winner === t ? 'side-win' : ''} aria-label={name}>
            <h2>{name} <b>{score[t]}</b></h2>
            <ul>
              {q.choices.map((c) => {
                const mine = picks[t] === c;
                return (
                  <li key={c}>
                    <button type="button" className={`choice ${over && c === q.answer ? 'right' : mine ? 'wrong' : over || picks[t] ? 'rest' : ''}`} disabled={over || !!picks[t]} onPointerDown={() => pick(t as 0 | 1, c)} onClick={() => pick(t as 0 | 1, c)}><Glyph char={c} label={c} /></button>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <div className="answer">
        <p role="status">
          {!over ? (picks[0] ? `${TEAMS[0]}은 이번 문제를 쉬어요.` : picks[1] ? `${TEAMS[1]}은 이번 문제를 쉬어요.` : '먼저 찾는 모둠이 먹방울을 받아요.')
            : winner < 0 ? `아쉬워요. 정답은 ${quoted(h, '이에요', '예요')}.` : `${TEAMS[winner]}이 받았어요!`}
        </p>
        {over && <button ref={next} type="button" className="main-button" onClick={() => open(list, at + 1)}>{at + 1 < list.length ? '다음 문제' : '결과 보기'}</button>}
      </div>
    </Frame>
  );
}
