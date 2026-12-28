import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { UNSURE_ORDER } from '../data/games.ts';
import { LEVELS, ORDER, SCROLLS, byChar, level, nameOf } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { FIT, glyph } from '../data/strokes.ts';
import { BINGO_SIZES, backOrder, chunk, fitSize, makeBingo } from '../utils/print.ts';
import { Glyph, GlyphPaths } from './Glyph.tsx';
import { Title } from './games/Frame.tsx';
import { Picture } from './pictures.tsx';

type Kind = 'write' | 'cards' | 'bingo';
const KINDS: { id: Kind; name: string; text: string }[] = [
  { id: 'write', name: '따라 쓰기 학습지', text: '획순을 보고 흐린 글자를 따라 쓴 다음, 빈칸에 혼자 써요. 한 쪽에 다섯 글자예요.' },
  { id: 'cards', name: '한자 카드', text: '앞면은 한자, 뒷면은 그림과 뜻이에요. 양면 인쇄에서 ‘긴 쪽으로 넘기기’를 고르고, 점선을 따라 잘라요.' },
  { id: 'bingo', name: '빙고판', text: '판마다 글자 자리가 달라요. 선생님이 뜻과 소리를 부르면 한자를 찾아 표시해요. 맨 뒤에 부르는 표가 있어요.' },
];
const COUNTS = [2, 10, 20, 24, 30];
const OPEN = SCROLLS.filter((s) => s.ready);

const Sheet = ({ title, name, children }: { title: string; name?: boolean; children: ReactNode }) => (
  <section className="sheet">
    <header><b>{title}</b>{name && <span>이름</span>}</header>
    {children}
    <footer>1you 한자교실 · s.1you.kr/한자<span>획 자료 Make Me a Hanzi</span></footer>
  </section>
);

/** 한 획씩 늘어나는 글자. 지금 쓰는 획이 진해요. */
const Order = ({ char }: { char: string }) => {
  if (UNSURE_ORDER.includes(char)) return <p className="ws-order ws-note">획순은 자전에서 찾아 써 보세요. {glyph(char).outlines.length}획이에요.</p>;
  const { outlines } = glyph(char);
  return (
    <ol className="ws-order" aria-label={`${outlines.length}획의 획순`}>
      {outlines.map((_, n) => (
        <li key={n}><svg viewBox="0 0 100 100" aria-hidden="true"><g transform={FIT}>{outlines.slice(0, n + 1).map((d, i) => <path key={i} d={d} fill={i === n ? '#22252A' : '#B4B4B4'} />)}</g></svg></li>
      ))}
    </ol>
  );
};

const Cell = ({ char, faint }: { char?: string; faint?: boolean }) => (
  <svg className={faint ? 'cell faint-cell' : 'cell'} viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 0V100M0 50H100" fill="none" stroke="#BDBDBD" strokeWidth=".8" strokeDasharray="3 3" />
    {char && <GlyphPaths char={char} />}
  </svg>
);

const WriteSheets = ({ scrolls }: { scrolls: Scroll[] }) => scrolls.flatMap((s) => chunk(s.chars, 5).map((page, i) => (
  <Sheet key={`${s.id}-${i}`} title={`${ORDER[s.id - 1]} 폭 · ${s.title}`} name>
    {page.map((c) => {
      const h = byChar(c);
      return (
        <article key={c} className="ws">
          <div className="ws-model"><Cell char={c} /><b>{nameOf(h)}</b></div>
          <div className="ws-body">
            <Order char={c} />
            <div className="ws-cells">{Array.from({ length: 20 }, (_, n) => <Cell key={n} char={n < 4 ? c : undefined} faint />)}</div>
            <p className="ws-words">{h.words.map((w) => <span key={w.ko}><span className="hanja" lang="ko-Hani">{w.hanja}</span> {w.ko}</span>)}</p>
          </div>
        </article>
      );
    })}
  </Sheet>
)));

const CardSheets = ({ scrolls }: { scrolls: Scroll[] }) => scrolls.flatMap((s) => [
  <section key={`${s.id}f`} className="sheet card-sheet" aria-label={`${ORDER[s.id - 1]} 폭 카드 앞면`}>
    {s.chars.map((c) => <div key={c} className="cut"><Glyph char={c} label={c} /></div>)}
  </section>,
  <section key={`${s.id}b`} className="sheet card-sheet" aria-label={`${ORDER[s.id - 1]} 폭 카드 뒷면`}>
    {backOrder(s.chars).map((c, i) => <div key={i} className="cut">{c && <><Picture char={c} /><b>{nameOf(byChar(c))}</b></>}</div>)}
  </section>,
]);

function BingoSheets({ chars, size, boards }: { chars: string[]; size: number; boards: string[][] }) {
  return (
    <>
      {chunk(boards, 2).map((page, i) => (
        <Sheet key={i} title="한자 빙고">
          {page.map((b, n) => (
            <div key={n} className="bingo">
              <p>이름</p>
              <div className="bingo-board" style={{ gridTemplateColumns: `repeat(${size}, 1fr)` }}>{b.map((c) => <div key={c}><Glyph char={c} label={c} /></div>)}</div>
            </div>
          ))}
        </Sheet>
      ))}
      <Sheet title="선생님이 부르는 표">
        <ul className="calls">{chars.map((c) => <li key={c}><i /><Glyph char={c} label={c} />{nameOf(byChar(c))}</li>)}</ul>
      </Sheet>
    </>
  );
}

/** 선생님 자료: 학습지, 카드, 빙고판을 골라 인쇄해요 */
export function PrintScreen({ scroll }: { scroll: Scroll }) {
  const [kind, setKind] = useState<Kind>('write');
  const [ids, setIds] = useState([scroll.id]);
  const [want, setWant] = useState(3);
  const [count, setCount] = useState(24);
  const [mix, setMix] = useState(0);

  const scrolls = OPEN.filter((s) => ids.includes(s.id));
  const chars = useMemo(() => OPEN.filter((s) => ids.includes(s.id)).flatMap((s) => s.chars), [ids]);
  const size = fitSize(want, chars.length);
  const boards = useMemo(() => (size ? makeBingo(chars, size, count) : []), [chars, size, count, mix]);
  const pages = !ids.length ? 0 : kind === 'bingo' ? Math.ceil(count / 2) + 1 : ids.length * 2;
  const all = (list: Scroll[]) => list.every((s) => ids.includes(s.id));
  const toggle = (list: Scroll[]) => {
    const these = list.map((s) => s.id);
    setIds(all(list) ? ids.filter((x) => !these.includes(x)) : [...new Set([...ids, ...these])]);
  };

  return (
    <div className="print-page">
      <div className="play print-set">
        <div className="play-top"><a className="button" href="#/">← 처음 화면</a></div>
        <Title>선생님 인쇄 자료</Title>
        <fieldset>
          <legend>무엇을 인쇄할까요?</legend>
          <div className="picks">{KINDS.map((k) => <label key={k.id} className="pick-one"><input type="radio" name="kind" checked={kind === k.id} onChange={() => setKind(k.id)} />{k.name}</label>)}</div>
          <p>{KINDS.find((k) => k.id === kind)!.text}</p>
        </fieldset>
        <fieldset>
          <legend>어느 폭의 글자로 만들까요?</legend>
          {LEVELS.map((name) => {
            const list = OPEN.filter((s) => level(s.id) === name);
            return (
              <div key={name} className="pick-level">
                <label className="pick-one"><input type="checkbox" checked={all(list)} onChange={() => toggle(list)} /><b>{name} 모두</b></label>
                <div className="picks">{list.map((s) => <label key={s.id} className="pick-one"><input type="checkbox" checked={ids.includes(s.id)} onChange={() => toggle([s])} /><span>{ORDER[s.id - 1]} 폭 <small className="hanja" lang="ko-Hani">{s.chars.slice(0, 3).join('')}…</small></span></label>)}</div>
              </div>
            );
          })}
        </fieldset>
        {kind === 'bingo' && (
          <fieldset>
            <legend>빙고판을 정해요</legend>
            <div className="picks">
              {BINGO_SIZES.map((n) => <label key={n} className="pick-one"><input type="radio" name="size" disabled={chars.length < n * n} checked={size === n} onChange={() => setWant(n)} />{n}×{n}</label>)}
              <label className="pick-one">빙고판 <select value={count} onChange={(e) => setCount(Number(e.target.value))}>{COUNTS.map((n) => <option key={n} value={n}>{n}장</option>)}</select></label>
              <button type="button" className="button" onClick={() => setMix(mix + 1)}>글자 다시 섞기</button>
            </div>
            <p>4×4는 두 폭, 5×5는 세 폭 넘게 골라야 만들 수 있어요.</p>
          </fieldset>
        )}
        <div className="actions">
          <button type="button" className="main-button" disabled={!pages} onClick={() => window.print()}>인쇄하기</button>
          <p role="status">{pages ? `A4 ${pages}쪽이에요. 인쇄 창에서 PDF로 저장할 수도 있어요.` : '폭을 하나 넘게 골라 주세요.'}</p>
        </div>
      </div>
      {pages > 0 && (
        <div className="sheets" role="region" aria-label="인쇄할 모양 미리 보기">
          {kind === 'write' ? <WriteSheets scrolls={scrolls} /> : kind === 'cards' ? <CardSheets scrolls={scrolls} /> : <BingoSheets chars={chars} size={size} boards={boards} />}
        </div>
      )}
    </div>
  );
}
