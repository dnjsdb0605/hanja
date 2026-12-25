import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf, quoted } from '../../data/scrolls.ts';
import { makeSums, sameParts } from '../../utils/games.ts';
import type { Sum } from '../../utils/games.ts';
import { hush, speak } from '../../utils/speech.ts';
import { Glyph } from '../Glyph.tsx';
import { Ddorok } from '../pictures.tsx';
import { Drops } from '../Quiz.tsx';
import { Frame, Result, Title } from './Frame.tsx';
import type { GameProps } from './Frame.tsx';

/** 글자 더하기: 조각 글자를 골라 새 글자를 만들어요 */
export function Add({ best, onFinish }: GameProps) {
  const [sums, setSums] = useState<Sum[]>([]);
  const [at, setAt] = useState(0);
  /** 고른 조각의 자리 */
  const [picks, setPicks] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const [marks, setMarks] = useState<boolean[]>([]);
  const next = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const s = sums[at] as Sum | undefined;
  const chosen = s ? picks.map((i) => s.tiles[i]) : [];
  const full = !!s && picks.length === s.parts.length;
  const made = full && sameParts(chosen, s.parts);

  useEffect(() => () => {
    clearTimeout(timer.current);
    hush();
  }, []);
  useEffect(() => {
    if (made) next.current?.focus({ preventScroll: true });
  }, [made]);

  const start = () => {
    setSums(makeSums());
    setAt(0);
    setPicks([]);
    setMisses(0);
    setMarks([]);
  };
  const pick = (i: number) => {
    if (!s || full) return;
    if (picks.includes(i)) return setPicks(picks.filter((x) => x !== i));
    const now = [...picks, i];
    setPicks(now);
    if (now.length < s.parts.length) return;
    if (sameParts(now.map((x) => s.tiles[x]), s.parts)) {
      speak(nameOf(byChar(s.char)), () => {});
      const all = [...marks, misses === 0];
      setMarks(all);
      if (all.length === sums.length) onFinish(all.filter(Boolean).length, all.length);
    } else {
      setMisses(misses + 1);
      timer.current = window.setTimeout(() => setPicks([]), 900);
    }
  };
  const go = () => {
    setAt(at + 1);
    setPicks([]);
    setMisses(0);
    hush();
  };

  if (!sums.length)
    return (
      <Frame>
        <Ddorok />
        <Title>글자 더하기</Title>
        <p>작은 글자를 더하면 새 글자가 돼요. 나무 목(木) 두 그루를 더하면 수풀 림(林)이 돼요! 글자의 모양을 더해 보는 놀이라서, 글자가 생긴 진짜 유래와는 다를 수 있어요.</p>
        <button type="button" className="main-button" onClick={start}>시작해요</button>
      </Frame>
    );
  if (!s) {
    const n = marks.filter(Boolean).length;
    return (
      <Frame top={<Drops marks={marks} total={sums.length} />}>
        <Result title={`글자 ${sums.length}개 가운데 ${n}개를 한 번에 만들었어요`} best={best ? `가장 잘한 기록은 ${best}개예요.` : undefined} perfect={n === sums.length} missed={sums.filter((_, i) => !marks[i]).map((x) => x.char)}>
          <button type="button" className="main-button" onClick={start}>한 번 더</button>
        </Result>
      </Frame>
    );
  }
  const h = byChar(s.char);
  return (
    <Frame className="add-game" top={<><Drops marks={marks} total={sums.length} /><p className="count"><b>{at + 1}</b> / {sums.length}</p></>}>
      <Title key={at} className="ask">{quoted(h, '을', '를')} 만들어요</Title>
      <div className={`sum ${full && !made ? 'shake' : ''}`}>
        {s.parts.map((_, i) => (
          <span key={i} className="slot-box">{i > 0 && <b aria-hidden="true">+</b>}<span className={chosen[i] ? 'slot on' : 'slot'}>{chosen[i] && <Glyph char={chosen[i]} label={chosen[i]} />}</span></span>
        ))}
        <span className="slot-box"><b aria-hidden="true">=</b><span className={made ? 'slot made' : misses ? 'slot peek' : 'slot'}>{made || misses ? <Glyph char={s.char} label={made ? s.char : `${nameOf(h)}의 흐린 모양`} /> : <i aria-hidden="true">?</i>}</span></span>
      </div>
      <div className="answer">
        <p role="status">
          {made ? `${nameOf(h)}! ${s.note ?? `${s.parts.join(' + ')} = ${s.char}`}`
            : full ? '이 조각들로는 만들 수 없어요.'
            : misses ? '흐린 글자를 잘 보고 조각을 찾아봐요.'
            : `조각 ${s.parts.length}개를 골라요.`}
        </p>
        {made && <button ref={next} type="button" className="main-button" onClick={go}>{at + 1 < sums.length ? '다음 글자' : '결과 보기'}</button>}
      </div>
      {!made && (
        <ul className="parts">
          {s.tiles.map((c, i) => (
            <li key={`${at}-${i}`}><button type="button" className="tile" aria-pressed={picks.includes(i)} disabled={full} onClick={() => pick(i)}><Glyph char={c} /><span>{nameOf(byChar(c))}</span></button></li>
          ))}
        </ul>
      )}
    </Frame>
  );
}
