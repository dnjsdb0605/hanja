import { HANJA, ORDER, SCROLLS, byChar, currentScroll, level, nameOf, quoted, type Scroll } from '../data/scrolls.ts';
import { faded } from '../utils/progress.ts';
import type { Progress } from '../utils/progress.ts';
import { Glyph, Seal } from './Glyph.tsx';
import { Ddorok } from './Ddorok.tsx';
import { ONE } from './paintings/1.tsx';
import { Stars } from './icons.tsx';

const OPEN = SCROLLS.filter((s) => s.ready);
const LEVELS = [
  { name: '8급', text: '먼저 배워요', list: OPEN.filter((s) => level(s.id) === '8급') },
  { name: '7급', text: '8급 다음에 배워요', list: OPEN.filter((s) => level(s.id) === '7급') },
  { name: '6급', text: '둘째 두루마리, 서울 잔치로 떠나는 길이에요', list: OPEN.filter((s) => level(s.id) === '6급') },
];
/** 한 폭을 배우는 순서 */
const STEPS = ['그림으로 만나기', '세 번 쓰기', '낱말 익히기', '도장 받기', '마무리 퀴즈'];

/** 처음 화면: 무엇을 어떤 순서로 배우는지 한눈에 보여요 */
export function IndexScreen({ progress }: { progress: Progress }) {
  const has = (c: string) => !!progress.seals[c];
  const got = OPEN.reduce((n, s) => n + s.chars.filter(has).length, 0);
  const now = currentScroll(progress.seals);
  const next = now.chars.find((c) => !has(c));
  const pale = faded(progress);
  const isNew = !progress.intro && got === 0;

  const card = (s: Scroll) => {
    const count = s.chars.filter(has).length;
    const here = !!next && s.id === now.id;
    return (
      <li key={s.id}>
        <a className={here ? 'fold here' : 'fold'} href={`#/scroll/${s.id}`}>
          <span className="fold-top"><small>{ORDER[s.id - 1]} 폭</small>{here && <em>{got ? '지금 배워요' : '여기부터 시작해요'}</em>}</span>
          <b>{s.title}</b>
          <span className="fold-chars" role="img" aria-label={`배울 글자 ${s.chars.map((c) => nameOf(byChar(c))).join(', ')}`}>
            {s.chars.map((c) => (has(c) ? <Seal key={c} char={c} pale={pale.includes(c)} /> : <Glyph key={c} char={c} />))}
          </span>
          {(count > 0 || !!progress.stars[s.id]) && <small className="fold-got">도장 {count} / {s.chars.length} <Stars n={progress.stars[s.id] ?? 0} /></small>}
        </a>
      </li>
    );
  };

  return (
    <div className="index">
      <section className="index-head">
        <div>
          <h1>그림이 살아나는 한자 {HANJA.length}글자</h1>
          <p>글자를 쓰면 하얗게 된 두루마리에 그림이 돌아와요. 한 폭에 열 글자씩, {ORDER[OPEN.length - 1].replace('째', '')} 폭을 차례대로 배워요.</p>
          <div className="actions">
            {isNew ? <a className="main-button" href="#/story">처음부터 시작하기</a>
              : next ? <a className="main-button" href={`#/learn/${next}`}>{quoted(byChar(next), '을', '를')} 배우기</a>
              : <a className="main-button" href="#/games">놀이마당 가기</a>}
            {pale.length > 0 && <a className="button" href="#/review">흐려진 글자 {pale.length}개 다시 쓰기</a>}
            {got > 0 && <p>도장 <b>{got}</b> / {HANJA.length}</p>}
          </div>
        </div>
        <a className="index-story" href="#/story">
          <svg className="painting" viewBox="0 0 1200 560" role="img" aria-label="해와 달, 산과 물이 있는 두루마리 그림">
            <g stroke="#22252A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">{ONE.map((p) => <g key={p.char} className="piece on">{p.art}</g>)}</g>
          </svg>
          <span>먹빛 두루마리 이야기 보기 →</span>
        </a>
      </section>

      <section className="way-to" aria-labelledby="way-title">
        <h2 id="way-title">한 폭을 이렇게 배워요</h2>
        <ol>{STEPS.map((x) => <li key={x}>{x}</li>)}</ol>
      </section>

      <div className="levels">
        {LEVELS.map((l) => (
          <section key={l.name} className={`lv${l.name[0]}`} aria-labelledby={`level-${l.name}`}>
            <h2 id={`level-${l.name}`}>{l.name} <small>{l.list.length * 10}글자 · {l.text}</small></h2>
            <ul>
              {l.list.map(card)}
              {l.name === '6급' && <li><a className="fold second-story" href="#/story/2"><b>둘째 두루마리 이야기</b><span>또록이와 함께 서울까지 가요. 무슨 일이 생겼는지 볼까요?</span><small>이야기 보기 →</small></a></li>}
              {l.name === '6급' && l.list.every((s) => s.chars.every(has)) && <li><a className="fold second-story" href="#/story/3"><b>끝맺는 이야기</b><span>서울 잔치에 모두 모였어요. 마지막 장을 펼쳐 볼까요?</span><small>이야기 보기 →</small></a></li>}
            </ul>
          </section>
        ))}
      </div>

      <a className="to-games" href="#/games">
        <Ddorok mood="wow" />
        <span><b>놀이마당</b>닮은 글자 탐정, 글자 더하기, 낱말 찾기 같은 놀이 여덟 가지가 있어요</span>
        <i aria-hidden="true">놀러 가기 →</i>
      </a>
      <a className="to-games to-print" href="#/chart">
        <span><b>급수별 한자표</b>{HANJA.length}글자를 한눈에 보고, 누르면 소리와 쓰는 차례가 나와요</span>
        <i aria-hidden="true">펼쳐 보기 →</i>
      </a>
      <a className="to-games to-print" href="#/print">
        <span><b>선생님 인쇄 자료</b>따라 쓰기 학습지, 한자 카드, 빙고판을 A4로 인쇄해요</span>
        <i aria-hidden="true">고르러 가기 →</i>
      </a>
    </div>
  );
}
