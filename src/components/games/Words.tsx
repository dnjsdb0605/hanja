import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf } from '../../data/scrolls.ts';
import type { Word } from '../../data/scrolls.ts';
import { makeBoard } from '../../utils/games.ts';
import type { Board, Scope } from '../../utils/games.ts';
import { hush, speak } from '../../utils/speech.ts';
import { Glyph } from '../Glyph.tsx';
import { Ddorok } from '../pictures.tsx';
import { Drops } from '../Quiz.tsx';
import { Frame, Result, Scopes, Title } from './Frame.tsx';
import type { GameProps } from './Frame.tsx';

/** 낱말 찾기: 글자판에서 두 글자를 차례로 골라 낱말을 만들어요 */
export function Words({ best, onFinish }: GameProps) {
  const [board, setBoard] = useState<Board | null>(null);
  const [at, setAt] = useState(0);
  const [first, setFirst] = useState<number | null>(null);
  const [gone, setGone] = useState<number[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const [missed, setMissed] = useState(false);
  const [marks, setMarks] = useState<boolean[]>([]);
  const timer = useRef(0);

  useEffect(() => () => {
    clearTimeout(timer.current);
    hush();
  }, []);

  const w = board?.words[at] as Word | undefined;
  const last = board?.words[at - 1] as Word | undefined;
  const start = (scope: Scope) => {
    clearTimeout(timer.current);
    setBoard(makeBoard(scope));
    setAt(0);
    setFirst(null);
    setGone([]);
    setWrong(null);
    setMissed(false);
    setMarks([]);
  };
  const pick = (i: number) => {
    if (!board || !w || gone.includes(i) || i === first) return;
    clearTimeout(timer.current);
    setWrong(null);
    const want = [...w.hanja][first === null ? 0 : 1];
    if (board.tiles[i] !== want) {
      setMissed(true);
      setWrong(i);
      timer.current = window.setTimeout(() => setWrong(null), 1600);
      return;
    }
    if (first === null) return setFirst(i);
    speak(w.ko, () => {});
    const all = [...marks, !missed];
    setMarks(all);
    setGone([...gone, first, i]);
    setFirst(null);
    setMissed(false);
    setAt(at + 1);
    if (all.length === board.words.length) onFinish(all.filter(Boolean).length, all.length);
  };

  if (!board)
    return (
      <Frame>
        <Ddorok />
        <Title>낱말 찾기</Title>
        <p>우리가 매일 쓰는 말에도 한자가 숨어 있어요. 글자판에서 글자 두 개를 차례대로 골라 낱말을 만들어요. 글자판을 깨끗이 비워 볼까요?</p>
        <Scopes onStart={start} />
      </Frame>
    );
  if (!w) {
    const n = marks.filter(Boolean).length;
    return (
      <Frame top={<Drops marks={marks} total={board.words.length} />}>
        <Result title={`낱말 ${board.words.length}개 가운데 ${n}개를 한 번에 찾았어요`} best={best ? `가장 잘한 기록은 ${best}개예요.` : undefined} perfect={n === board.words.length}>
          <ul className="found-words">{board.words.map((x) => <li key={x.hanja}><span className="hanja" lang="ko-Hani">{x.hanja}</span><b>{x.ko}</b><span>{x.means}</span></li>)}</ul>
          <Scopes onStart={start} />
        </Result>
      </Frame>
    );
  }
  return (
    <Frame className="word-game" top={<><Drops marks={marks} total={board.words.length} /><p className="count"><b>{at + 1}</b> / {board.words.length}</p></>}>
      <div className="word-ask">
        <Title>{w.ko}</Title><span>{w.means}</span>
        <span className="hanja" lang="ko-Hani" aria-hidden="true">{first === null ? '□□' : `${[...w.hanja][0]}□`}</span>
      </div>
      <p className="status" role="status">
        {wrong !== null ? `그 글자는 ‘${nameOf(byChar(board.tiles[wrong]))}’. ‘${[...w.ko][first === null ? 0 : 1]}’ 자리에 올 글자를 찾아봐요.`
          : first !== null ? `좋아요! 이제 ‘${[...w.ko][1]}’ 자리의 글자를 골라요.`
          : last ? `${last.hanja}, ${last.ko}! 다음 낱말이에요.`
          : `먼저 ‘${[...w.ko][0]}’ 자리의 글자를 골라요.`}
      </p>
      <ul className="letters">
        {board.tiles.map((c, i) => (
          <li key={i}>
            <button type="button" className={gone.includes(i) ? 'gone' : i === wrong ? 'missed' : i === first ? 'held' : ''} disabled={gone.includes(i)} aria-pressed={i === first} onClick={() => pick(i)}><Glyph char={c} label={c} /></button>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
