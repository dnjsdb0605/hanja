import { ORDER, level, SCROLLS, byChar, nameOf } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { faded } from '../utils/progress.ts';
import type { Progress } from '../utils/progress.ts';
import { Glyph, Seal } from './Glyph.tsx';
import { Painting } from './Painting.tsx';
import { Ddorok } from './pictures.tsx';
import { Stars } from './icons.tsx';


export function HomeScreen({ scroll: s, progress }: { scroll: Scroll; progress: Progress }) {
  const has = (c: string) => !!progress.seals[c];
  const count = s.chars.filter(has).length;
  const next = s.chars.find((c) => !has(c));
  const pale = faded(progress).filter((c) => s.chars.includes(c));
  // 이 폭을 다 배웠으면 아직 덜 배운 폭으로 이어 가요
  const onward = next ? undefined : SCROLLS.find((x) => x.ready && x.id !== s.id && !x.chars.every(has));

  return (
    <div className="home">
      <p className="to-index"><a className="button" href="#/">← 한눈에 보기</a></p>
      <section className="hang" aria-labelledby="scroll-title">
        <div className="paper">
          <div className="scroll-head">
            <h1 id="scroll-title"><small>{ORDER[s.id - 1]} 폭 · {level(s.id)}</small>{s.title}</h1>
            <div className="say-box">
              <Ddorok mood={next ? 'happy' : 'wow'} />
              <p>
                {count === 0 ? s.hello
                  : next ? `${count}개를 되살렸어요. ${s.chars.length - count}개 남았어요!`
                  : '그림이 모두 살아났어요! 마무리 퀴즈로 별을 받아 봐요.'}
              </p>
            </div>
          </div>
          <div className="unroll" tabIndex={0} role="group" aria-label="두루마리 그림">
            <Painting key={s.id} scroll={s.id} on={has} label={`두루마리 그림. ${s.chars.length}가지 가운데 ${count}가지가 살아났어요.`} onPick={(c) => { location.hash = `#/learn/${c}`; }} />
          </div>
          <ul className="tiles" aria-label="배울 글자">
            {s.chars.map((c) => (
              <li key={c}>
                <a className={has(c) ? 'tile done' : c === next ? 'tile next' : 'tile'} href={`#/learn/${c}`}>
                  {has(c) ? <Seal char={c} pale={pale.includes(c)} /> : <Glyph char={c} />}
                  <span>{nameOf(byChar(c))}</span>
                  {has(c) && <span className="hidden">{pale.includes(c) ? '도장 받음, 흐려졌어요' : '도장 받음'}</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="actions">
            {next && <a className="main-button" href={`#/learn/${next}`}>‘{nameOf(byChar(next))}’ 배우기</a>}
            {pale.length > 0 && <a className="button" href={`#/review/${s.id}`}>흐려진 글자 {pale.length}개 다시 쓰기</a>}
            <a className={next ? 'button' : 'main-button'} href={`#/quiz/${s.id}`}>
              마무리 퀴즈
              <Stars n={progress.stars[s.id] ?? 0} />
            </a>
            {!next && s.id === SCROLLS.at(-1)!.id && <a className="button" href="#/story/3">끝맺는 이야기</a>}
            {!next && <a className="button" href={`#/keep/${s.id}`}>그림 저장·인쇄</a>}
            <a className="button" href={`#/match/${s.id}`}>짝 맞추기</a>
            <a className="button" href={`#/rain/${s.id}`}>먹방울 받기</a>
            <a className="button" href={`#/print/${s.id}`}>학습지 인쇄</a>
            {onward && <a className="button" href={`#/scroll/${onward.id}`}>{ORDER[onward.id - 1]} 폭 펼치기</a>}
          </div>
        </div>
      </section>
      <a className="to-games" href="#/games">
        <Ddorok mood="wow" />
        <span><b>놀이마당</b>닮은 글자 탐정, 글자 더하기, 낱말 찾기 같은 놀이 여덟 가지가 있어요</span>
        <i aria-hidden="true">놀러 가기 →</i>
      </a>
      <section className="shelf" aria-labelledby="shelf-title">
        <h2 id="shelf-title">다른 두루마리</h2>
        <ul>
          {SCROLLS.filter((x) => x.id !== s.id).map((x) => (
            <li key={x.id}>
              {x.ready ? (
                <a href={`#/scroll/${x.id}`}>
                  <span className="rolled" aria-hidden="true" /><b>{ORDER[x.id - 1]} 폭</b><span className="go">{x.title}</span>
                  <small>도장 {x.chars.filter(has).length} / {x.chars.length} <Stars n={progress.stars[x.id] ?? 0} /></small>
                </a>
              ) : <><span className="rolled shut" aria-hidden="true" /><b>{ORDER[x.id - 1]} 폭</b>{x.title}<small>곧 나와요</small></>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
