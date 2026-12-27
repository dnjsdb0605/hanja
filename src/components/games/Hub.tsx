import type { ReactNode } from 'react';
import type { Scroll } from '../../data/scrolls.ts';
import type { Progress } from '../../utils/progress.ts';
import { Glyph } from '../Glyph.tsx';
import { Title } from './Frame.tsx';
import { Ddorok, Picture } from '../pictures.tsx';

const Art = ({ name, children }: { name: string; children: ReactNode }) => <span className={`art ${name}`} aria-hidden="true">{children}</span>;
const G = ({ c }: { c: string }) => <Glyph char={c} />;

/** 놀이마당: 놀이를 한곳에 모았어요 */
export function Hub({ progress, scroll }: { progress: Progress; scroll: Scroll }) {
  const g = progress.games;
  const list: { to: string; name: string; text: string; best?: string; art: ReactNode }[] = [
    { to: '#/game/spot', name: '닮은 글자 탐정', text: '닮은 글자 사이에 숨은 하나를 찾아요', best: g.spot ? `최고 ${g.spot}번` : '', art: <Art name="a-spot">{[...'大大大大夫大'].map((c, i) => <G key={i} c={c} />)}</Art> },
    { to: '#/game/add', name: '글자 더하기', text: '조각 글자를 더해 새 글자를 만들어요', best: g.add ? `최고 ${g.add}개` : '', art: <Art name="a-add"><G c="木" /><b>+</b><G c="木" /></Art> },
    { to: '#/game/words', name: '낱말 찾기', text: '글자판에서 두 글자를 골라 낱말을 만들어요', best: g.words ? `최고 ${g.words}개` : '', art: <Art name="a-words"><G c="火" /><G c="山" /></Art> },
    { to: '#/game/chain', name: '낱말 잇기', text: '앞 낱말의 끝 글자로 다음 낱말을 이어요', best: g.chain ? `최고 ${g.chain}번` : '', art: <Art name="a-chain">{[...'學校長'].map((c) => <G key={c} c={c} />)}</Art> },
    { to: '#/game/race', name: '획순 달리기', text: '1분 동안 획을 차례대로 눌러요', best: g.race ? `최고 ${g.race}글자` : '', art: <Art name="a-race"><Ddorok mood="wow" /><G c="川" /></Art> },
    { to: '#/game/duel', name: '두 모둠 대결', text: '전자칠판에서 두 모둠이 겨뤄요', art: <Art name="a-duel"><Picture char="日" /><Picture char="月" /></Art> },
    { to: `#/match/${scroll.id}`, name: '짝 맞추기', text: '그림과 글자의 짝을 찾아요', art: <Art name="a-match"><span><Picture char="山" /></span><span><G c="山" /></span></Art> },
    { to: `#/rain/${scroll.id}`, name: '먹방울 받기', text: '떨어지는 글자를 벼루로 받아요', art: <Art name="a-rain">{[...'水火'].map((c) => <span key={c} className="ink-drop"><svg viewBox="0 0 120 130"><path d="M60 3C64 28 104 48 104 84A44 44 0 0 1 16 84C16 48 56 28 60 3Z" /></svg><G c={c} /></span>)}</Art> },
  ];
  return (
    <div className="hub">
      <div className="hub-head"><Ddorok mood="wow" /><div><Title>놀이마당</Title><p>배운 글자로 신나게 놀아요. 아직 배우지 않은 글자도 놀면서 만날 수 있어요.</p></div></div>
      <ul>
        {list.map((x) => (
          <li key={x.name}><a href={x.to}>{x.art}<b>{x.name}</b><span>{x.text}</span>{x.best && <small>{x.best}</small>}</a></li>
        ))}
      </ul>
      <a className="button" href="#/">← 처음 화면</a>
    </div>
  );
}
