import { useEffect, useId, useRef, useState } from 'react';
import { UNSURE_ORDER } from '../data/games.ts';
import { LEVELS as GRADES, byChar, nameOf } from '../data/scrolls.ts';
import type { Hanja } from '../data/scrolls.ts';
import { FIT, glyph } from '../data/strokes.ts';
import { chart, levelOf, strokesOf } from '../utils/chart.ts';
import type { Level, Sort } from '../utils/chart.ts';
import { points } from '../utils/shape.ts';
import { hush, speak } from '../utils/speech.ts';
import { useDemo } from '../utils/useDemo.ts';
import { Glyph } from './Glyph.tsx';
import { Title } from './games/Frame.tsx';
import { Marked } from './Learn.tsx';
import { Speaker } from './icons.tsx';

const LEVELS: [Level, string][] = [['all', '모두'], ...GRADES.map((x): [Level, string] => [x, x])];
const SORTS: [Sort, string][] = [['order', '배우는 차례'], ['sound', '가나다'], ['strokes', '획수']];

const Picks = <T extends string>({ name, list, value, onPick }: { name: string; list: [T, string][]; value: T; onPick: (v: T) => void }) => (
  <fieldset>
    <legend>{name}</legend>
    <div className="picks">
      {list.map(([id, text]) => (
        <label key={id} className="pick-one"><input type="radio" name={name} checked={value === id} onChange={() => onPick(id)} />{text}</label>
      ))}
    </div>
  </fieldset>
);

/** 급수별 한자표: 글자를 누르면 소리와 획순이 나와요 */
export function ChartScreen() {
  const [lv, setLv] = useState<Level>('all');
  const [sort, setSort] = useState<Sort>('order');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<string | null>(null);
  const [silent, setSilent] = useState(false);
  const box = useRef<HTMLDialogElement>(null);

  const groups = chart(lv, sort, query);
  const list = groups.flatMap((g) => g.list);
  const at = list.findIndex((h) => h.char === open);

  useEffect(() => hush, []);
  const say = (h: Hanja) => speak(nameOf(h), (ok) => setSilent(!ok));
  const show = (h: Hanja) => {
    setOpen(h.char);
    say(h);
    if (!box.current!.open) box.current!.showModal();
  };
  const step = (n: number) => list[at + n] && show(list[at + n]);

  return (
    <div className="play chart">
      <div className="play-top"><a className="button" href="#/">← 처음 화면</a></div>
      <Title>급수별 한자표</Title>
      <p>글자를 누르면 소리가 나고, 쓰는 차례를 크게 볼 수 있어요.</p>
      <div className="chart-set">
        <Picks name="급수" list={LEVELS} value={lv} onPick={setLv} />
        <Picks name="줄 세우기" list={SORTS} value={sort} onPick={setSort} />
        <label className="find">찾기<input type="search" value={query} placeholder="예: 날 일, 학, 山" onChange={(e) => setQuery(e.target.value)} /></label>
      </div>
      <p className="chart-count" role="status">{list.length ? `${list.length}글자` : '찾는 글자가 이 표에 없어요. 뜻이나 소리를 바꿔서 찾아 봐요.'}</p>
      {groups.map((g) => (
        <section key={g.name} aria-label={g.name}>
          <h2>{g.name}</h2>
          <ul>
            {g.list.map((h) => <li key={h.char}><button type="button" aria-haspopup="dialog" onClick={() => show(h)}><Glyph char={h.char} label={h.char} /><span>{nameOf(h)}</span></button></li>)}
          </ul>
        </section>
      ))}
      <dialog
        ref={box}
        className="login char-box"
        aria-labelledby="char-title"
        onClose={() => {
          // 닫자마자 다른 글자를 열었으면 그대로 둬요
          if (box.current!.open) return;
          hush();
          setOpen(null);
        }}
        onClick={(e) => { if (e.target === box.current) box.current!.close(); }}
        onKeyDown={(e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}
      >
        {open && (
          <div className="char-in">
            <Strokes key={open} char={open} />
            <Detail h={byChar(open)} onSay={say} />
            {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 기기의 소리를 확인해 주세요.</p>}
            <div className="char-nav">
              <button type="button" className="button" disabled={at < 1} onClick={() => step(-1)}>← 앞으로</button>
              <button type="button" className="button" disabled={at >= list.length - 1} onClick={() => step(1)}>다음 →</button>
              <button type="button" className="main-button" onClick={() => box.current!.close()}>닫기</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

const Detail = ({ h, onSay }: { h: Hanja; onSay: (h: Hanja) => void }) => (
  <div className="char-side">
    <h2 id="char-title" className="name">{h.hun} <b>{h.eum}</b></h2>
    <p>{levelOf(h)} · 모두 {strokesOf(h)}획</p>
    <ul className="char-words">{h.words.map((w) => <li key={w.ko}><Marked hanja={w.hanja} char={h.char} /><span><b>{w.ko}</b> {w.means}</span></li>)}</ul>
    <div className="actions">
      <button type="button" className="button" onClick={() => onSay(h)}><Speaker />소리 듣기</button>
      <a className="button" href={`#/learn/${h.char}`}>이 글자 배우기</a>
    </div>
  </div>
);

/** 쓰는 차례를 움직여 보여 줘요. 획순을 확인 중인 글자는 모양만 보여요. */
function Strokes({ char }: { char: string }) {
  const { outlines, paths } = glyph(char);
  const id = useId();
  const { demo, play } = useDemo(paths);
  const unsure = UNSURE_ORDER.includes(char);

  useEffect(() => {
    if (!unsure && !matchMedia('(prefers-reduced-motion: reduce)').matches) play();
  }, []);

  const full = demo ? demo.stroke : outlines.length;
  return (
    <div className="char-board">
      <div className="board">
        <svg viewBox="0 0 100 100" role="img" aria-label={`한자 ${char}`}>
          <path className="grid" d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" />
          <g className="faint" transform={FIT}>{outlines.map((d, i) => <path key={i} d={d} />)}</g>
          {demo && <clipPath id={id}><path d={outlines[demo.stroke]} transform={FIT} /></clipPath>}
          <g className="ink">
            <g transform={FIT}>{outlines.slice(0, full).map((d, i) => <path key={i} d={d} />)}</g>
            {demo && demo.at > 0 && <g clipPath={`url(#${id})`}><polyline points={points(paths[demo.stroke].slice(0, demo.at + 1))} /></g>}
          </g>
        </svg>
      </div>
      {unsure ? <p>쓰는 차례는 확인하고 있어요. 자전에서 찾아봐 주세요.</p>
        : <div className="char-play"><b>{demo ? demo.stroke + 1 : outlines.length} / {outlines.length}획</b><button type="button" className="button" onClick={play}>쓰는 차례 다시 보기</button></div>}
    </div>
  );
}
