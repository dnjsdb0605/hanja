import { SCROLLS, byChar, nameOf } from '../data/scrolls.ts';
import type { Progress } from '../utils/progress.ts';
import { Glyph, Seal } from './Glyph.tsx';
import { Painting } from './Painting.tsx';
import { Ddorok } from './pictures.tsx';
import { Star } from './icons.tsx';

const ORDER = ['첫째', '둘째', '셋째', '넷째', '다섯째'];

export function HomeScreen({ progress }: { progress: Progress }) {
  const s = SCROLLS[0];
  const has = (c: string) => !!progress.seals[c];
  const count = s.chars.filter(has).length;
  const next = s.chars.find((c) => !has(c));
  const stars = progress.stars[s.id] ?? 0;

  return (
    <div className="home">
      <section className="hang" aria-labelledby="scroll-title">
        <div className="paper">
          <div className="scroll-head">
            <h1 id="scroll-title"><small>{ORDER[0]} 폭</small>{s.title}</h1>
            <div className="say-box">
              <Ddorok mood={next ? 'happy' : 'wow'} />
              <p>
                {count === 0 ? '글자를 쓰면 그림이 살아나요. 나랑 같이 써 볼래요?'
                  : next ? `${count}개를 되살렸어요. ${s.chars.length - count}개 남았어요!`
                  : '그림이 모두 살아났어요! 마무리 퀴즈로 별을 받아 봐요.'}
              </p>
            </div>
          </div>
          <div className="unroll" tabIndex={0} role="group" aria-label="두루마리 그림">
            <Painting on={has} label={`두루마리 그림. ${s.chars.length}가지 가운데 ${count}가지가 살아났어요.`} onPick={(c) => { location.hash = `#/learn/${c}`; }} />
          </div>
          <ul className="tiles" aria-label="배울 글자">
            {s.chars.map((c) => (
              <li key={c}>
                <a className={has(c) ? 'tile done' : c === next ? 'tile next' : 'tile'} href={`#/learn/${c}`}>
                  {has(c) ? <Seal char={c} /> : <Glyph char={c} />}
                  <span>{nameOf(byChar(c))}</span>
                  {has(c) && <span className="hidden">도장 받음</span>}
                </a>
              </li>
            ))}
          </ul>
          <div className="actions">
            {next && <a className="main-button" href={`#/learn/${next}`}>‘{nameOf(byChar(next))}’ 배우기</a>}
            <a className={next ? 'button' : 'main-button'} href={`#/quiz/${s.id}`}>
              마무리 퀴즈
              <span className="stars" role="img" aria-label={`별 3개 가운데 ${stars}개`}>{[1, 2, 3].map((i) => <Star key={i} on={i <= stars} />)}</span>
            </a>
            <a className="button" href={`#/match/${s.id}`}>짝 맞추기</a>
          </div>
        </div>
      </section>
      <section className="shelf" aria-labelledby="shelf-title">
        <h2 id="shelf-title">아직 말려 있는 두루마리</h2>
        <ul>
          {SCROLLS.filter((x) => !x.ready).map((x) => (
            <li key={x.id}><span className="rolled" aria-hidden="true" /><b>{ORDER[x.id - 1]} 폭</b>{x.title}<small>곧 나와요</small></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
