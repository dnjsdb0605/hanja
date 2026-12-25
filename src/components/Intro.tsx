import { useEffect, useRef, useState } from 'react';
import { Painting } from './Painting.tsx';
import { Ddorok } from './pictures.tsx';

const SCENES = [
  { look: 'before', text: '오래된 두루마리 속에 먹빛 나라가 있었어요. 해와 달이 뜨고, 산과 강이 살아 숨 쉬었어요.' },
  { look: 'rain', text: '어느 날 큰비가 내렸어요. 먹이 모두 씻겨 나가고, 두루마리는 하얀 종이가 되었어요.' },
  { look: 'after', text: '남은 것은 작은 먹방울 또록이뿐이에요. “붓을 잡고 글자를 써 줄래요? 그 글자가 다시 그림이 될 거예요!”' },
];

/** 빗줄기 자리. 한 칸(560)을 내려가면 처음과 같은 모양이에요 */
const DROPS = Array.from({ length: 180 }, (_, i): [number, number] => [(i % 90 * 0.618034 % 1) * 1220, (i % 90 * 0.7548777 % 1) * 560 - (i < 90 ? 560 : 0)]);

export function Intro({ onDone }: { onDone: () => void }) {
  const [at, setAt] = useState(0);
  const text = useRef<HTMLParagraphElement>(null);
  const { look, text: line } = SCENES[at];
  const last = at === SCENES.length - 1;
  useEffect(() => {
    if (at) text.current?.focus({ preventScroll: true });
  }, [at]);

  return (
    <section className="intro">
      <h1 className="hidden">먹빛 두루마리 이야기</h1>
      <div className={`hang intro-scroll ${look}`}>
        <div className="paper">
          <Painting scroll={1} on={() => look === 'before'} fresh="" label={look === 'before' ? '해와 달, 산과 물, 소나무와 거인이 있는 그림' : '색이 모두 씻겨 나간 하얀 두루마리'} />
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
        <button type="button" className="main-button" onClick={() => (last ? onDone() : setAt(at + 1))}>{last ? '붓을 잡을래요' : '다음'}</button>
        {!last && <button type="button" className="button" onClick={onDone}>건너뛰기</button>}
      </div>
    </section>
  );
}
