import { useEffect, useState } from 'react';
import { byChar, josa, quoted } from '../../data/scrolls.ts';
import type { Word } from '../../data/scrolls.ts';
import { headOf, makeChain, tailOf } from '../../utils/games.ts';
import type { Chain as Round, Scope } from '../../utils/games.ts';
import { hush, speak } from '../../utils/speech.ts';
import { Ddorok } from '../pictures.tsx';
import { Drops } from '../Quiz.tsx';
import { Frame, Result, Scopes, Title } from './Frame.tsx';
import type { GameProps } from './Frame.tsx';

const Hanja = ({ children }: { children: string }) => <span className="hanja" lang="ko-Hani">{children}</span>;

/** 낱말 잇기: 앞 낱말의 끝 글자로 시작하는 낱말을 골라 이어요 */
export function Chain({ best, onFinish }: GameProps) {
  const [round, setRound] = useState<Round | null>(null);
  const [wrong, setWrong] = useState<Word[]>([]);
  const [marks, setMarks] = useState<boolean[]>([]);

  useEffect(() => hush, []);

  const start = (scope: Scope) => {
    const next = makeChain(scope);
    setRound(next);
    setWrong([]);
    setMarks([]);
    speak(next.first.ko, () => {});
  };

  if (!round)
    return (
      <Frame>
        <Ddorok />
        <Title>낱말 잇기</Title>
        <p>끝말잇기처럼 한자로 낱말을 이어요. 앞 낱말의 끝 글자로 시작하는 낱말을 골라요. 처음 다섯 번은 한자를 보고, 다음 다섯 번은 뜻을 보고 이어요.</p>
        <Scopes onStart={start} />
      </Frame>
    );

  const at = marks.length;
  const total = round.links.length;
  const words = [round.first, ...round.links.map((l) => l.answer)];
  if (at === total) {
    const n = marks.filter(Boolean).length;
    return (
      <Frame top={<Drops marks={marks} total={total} />}>
        <Result title={`${total}번 가운데 ${n}번을 한 번에 이었어요`} best={best ? `가장 잘한 기록은 ${best}번이에요.` : undefined} perfect={n === total} missed={round.links.filter((_, i) => !marks[i]).map((l) => headOf(l.answer))}>
          <p>내가 이은 낱말이에요.</p>
          <ol className="found-words">{words.map((w) => <li key={w.hanja}><Hanja>{w.hanja}</Hanja><b>{w.ko}</b><span>{w.means}</span></li>)}</ol>
          <Scopes onStart={start} />
        </Result>
      </Frame>
    );
  }

  const now = words[at];
  const link = round.links[at];
  const key = byChar(tailOf(now));
  const head = byChar(headOf(now));
  const last = wrong.at(-1);
  const pick = (w: Word) => {
    if (wrong.includes(w)) return;
    if (w !== link.answer) return setWrong([...wrong, w]);
    const all = [...marks, wrong.length === 0];
    speak(w.ko, () => {});
    setMarks(all);
    setWrong([]);
    if (all.length === total) onFinish(all.filter(Boolean).length, total);
  };

  return (
    <Frame className="chain-game" top={<><Drops marks={marks} total={total} /><p className="count"><b>{at + 1}</b> / {total}</p></>}>
      <ol className="chain-trail" aria-label="지금까지 이은 낱말">{words.slice(Math.max(0, at - 3), at).map((w) => <li key={w.hanja}><Hanja>{w.hanja}</Hanja></li>)}</ol>
      <div className="chain-now">
        <span className="hanja" lang="ko-Hani">{head.char}<em>{key.char}</em></span>
        <b>{now.ko}</b><span>{now.means}</span>
      </div>
      <Title key={at} className="ask">{quoted(key, '이', '가')} 앞에 오는 낱말은?</Title>
      <p className="status" role="status">
        {last ? `${last.ko}(${last.hanja})의 앞 글자는 ${quoted(byChar(headOf(last)), '이에요', '예요')}. 다시 찾아봐요.`
          : now.ko[0] !== head.eum ? `${head.char}의 원래 소리는 ‘${head.eum}’, 이 낱말에서 읽는 소리는 ‘${now.ko[0]}’${josa(now.ko[0], '이에요', '예요').slice(1)}.`
          : at === total / 2 ? '이제 뜻을 보고 이어요. 소리가 같아도 다른 글자일 수 있어요.'
          : at ? '이었어요! 다음 낱말도 찾아봐요.' : '빨간 글자로 시작하는 낱말을 골라요.'}
      </p>
      <ul className="chain-picks">
        {link.choices.map((w) => (
          <li key={w.hanja}>
            <button type="button" className={wrong.includes(w) ? 'missed' : ''} aria-disabled={wrong.includes(w)} onClick={() => pick(w)}>
              {link.by === 'hanja' ? <Hanja>{w.hanja}</Hanja> : <><b>{w.ko}</b><span>{w.means}</span></>}
            </button>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
