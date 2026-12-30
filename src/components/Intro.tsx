import { useEffect, useRef, useState } from 'react';
import { SCROLLS, SECOND } from '../data/scrolls.ts';
import { Painting } from './Painting.tsx';
import { Ddorok } from './pictures.tsx';

const FIRST = [
  { look: 'before', text: '오래된 두루마리 속에 먹빛 나라가 있었어요. 해와 달이 뜨고, 산과 강이 살아 숨 쉬었어요.' },
  { look: 'rain', text: '어느 날 큰비가 내렸어요. 먹이 모두 씻겨 나가고, 두루마리는 하얀 종이가 되었어요.' },
  { look: 'after', text: '남은 것은 작은 먹방울 또록이뿐이에요. “붓을 잡고 글자를 써 줄래요? 그 글자가 다시 그림이 될 거예요!”' },
];

/** 둘째 두루마리(6급): 서울 잔치로 떠나는 길 */
const NEXT = [
  { look: 'before', text: '그림을 되찾은 먹빛 나라에 편지가 한 통 날아왔어요. “서울에서 큰 잔치를 열어요. 모두 오세요!”' },
  { look: 'blank', text: '그런데 두루마리를 더 펼치자, 서울로 가는 길이 하얗게 비어 있었어요.' },
  { look: 'after', text: '또록이가 붓을 들고 말했어요. “우리가 글자를 쓰면서 가면, 길이 다시 이어질 거예요!”' },
];

/** 끝맺는 이야기: 서른 폭을 모두 되살린 뒤 */
const END = [
  { look: 'before', text: '마지막 글자를 쓰자 잔치 마당에 색이 가득 찼어요. 덩덩 덕쿵덕! 길에서 만난 친구들이 모두 와 있었어요.' },
  { look: 'back', text: '집을 나서던 아침이 생각나요. 하얗게 비어 있던 길이 이제 처음부터 끝까지 이어졌어요.' },
  { look: 'after', text: '또록이가 활짝 웃었어요. “글자를 쓰는 친구가 있으면 먹빛 나라는 사라지지 않아요. 글자가 흐려지면 또 놀러 와서 써 줘요!”' },
];
const LAST = SCROLLS.at(-1)!.id;

/** 빗줄기 자리. 한 칸(560)을 내려가면 처음과 같은 모양이에요 */
const DROPS = Array.from({ length: 180 }, (_, i): [number, number] => [(i % 90 * 0.618034 % 1) * 1220, (i % 90 * 0.7548777 % 1) * 560 - (i < 90 ? 560 : 0)]);

/** part: 1 처음 이야기, 2 둘째 두루마리 이야기, 3 끝맺는 이야기 */
export function Intro({ part, onDone }: { part: 1 | 2 | 3; onDone: () => void }) {
  const scenes = [FIRST, NEXT, END][part - 1];
  const [at, setAt] = useState(0);
  const text = useRef<HTMLParagraphElement>(null);
  const { look, text: line } = scenes[at];
  const last = at === scenes.length - 1;
  useEffect(() => {
    if (at) text.current?.focus({ preventScroll: true });
  }, [at]);

  return (
    <section className="intro">
      <h1 className="hidden">{['먹빛 두루마리 이야기', '둘째 두루마리 이야기', '끝맺는 이야기'][part - 1]}</h1>
      <div className={`hang intro-scroll ${look}`}>
        <div className="paper">
          {part === 3
            ? <Painting key={look} scroll={look === 'back' ? SECOND : LAST} on={() => true} label={look === 'back' ? '아침 일찍 집을 나서는 그림' : '대궐 앞마당에서 모두 모여 잔치하는 그림'} />
            : part === 2
            ? <Painting key={look} scroll={look === 'before' ? SECOND - 1 : SECOND} on={() => look === 'before'} label={look === 'before' ? '비가 그치고 무지개가 뜬 마을 그림' : '길이 하얗게 비어 있는 두루마리'} />
            : <Painting scroll={1} on={() => look === 'before'} fresh="" label={look === 'before' ? '해와 달, 산과 물, 소나무와 거인이 있는 그림' : '색이 모두 씻겨 나간 하얀 두루마리'} />}
          {look === 'rain' && <div className="washing" aria-hidden="true"><Painting scroll={1} on={() => true} label="" /></div>}
          {look === 'rain' && (
            <svg className="downpour" viewBox="0 0 1200 560" aria-hidden="true">
              <g>{DROPS.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}l-10 46`} />)}</g>
            </svg>
          )}
          {last && <Ddorok />}
        </div>
      </div>
      <p ref={text} tabIndex={-1} className="intro-text">{line}</p>
      <div className="actions">
        <button type="button" className="main-button" onClick={() => (last ? onDone() : setAt(at + 1))}>{last ? ['붓을 잡을래요', '길을 떠날래요', '한눈에 보기'][part - 1] : '다음'}</button>
        {!last && <button type="button" className="button" onClick={onDone}>건너뛰기</button>}
      </div>
    </section>
  );
}
