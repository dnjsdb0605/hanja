import { useRef, useState } from 'react';
import type { Ref } from 'react';
import { ORDER, byChar, level, nameOf } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { saveSvg } from '../utils/saveSvg.ts';
import { SealShape } from './Glyph.tsx';
import { Scene } from './Painting.tsx';
import { Title } from './games/Frame.tsx';
import { Ddorok } from './pictures.tsx';

const TITLE = "'Song Myung', serif";
const KO = "'Gothic A1', 'Malgun Gothic', sans-serif";

/** 간직할 그림 한 장. A4 가로와 같은 비율이고, 한 칸이 0.2mm예요. */
function Keepsake({ scroll: s, name, day, ref }: { scroll: Scroll; name: string; day: string; ref: Ref<SVGSVGElement> }) {
  return (
    <svg ref={ref} className="keepsake" viewBox="0 0 1485 1050" role="img" aria-label={`다 살아난 두루마리 그림, ${s.title}`}>
      <rect width="1485" height="1050" fill="#fff" />
      <path d="M60 60H1425V990H60Z" fill="#F6EEDC" />
      <path d="M60 60H1425V80H60ZM60 970H1425V990H60Z" fill="#2F6F8F" />
      {[36, 1413].map((x) => (
        <g key={x}>
          <rect x={x} y="42" width="36" height="966" rx="12" fill="#7A4A2A" /><rect x={x + 11} y="42" width="9" height="966" fill="#A56A3E" />
          <rect x={x} y="42" width="36" height="20" rx="8" fill="#22252A" /><rect x={x} y="988" width="36" height="20" rx="8" fill="#22252A" />
        </g>
      ))}
      <text x="104" y="124" fontSize="25" fontWeight="700" fontFamily={KO} fill="#5B5749">{`${ORDER[s.id - 1]} 폭 · ${level(s.id)}`}</text>
      <text x="102" y="186" fontSize="58" fontFamily={TITLE} fill="#22252A">{s.title}</text>
      {name
        ? <text x="1381" y="132" fontSize="36" fontWeight="700" fontFamily={KO} fill="#22252A" textAnchor="end">{name}</text>
        : <g className="only-print"><text x="1120" y="132" fontSize="25" fontWeight="700" fontFamily={KO} fill="#5B5749">이름</text><path d="M1176 138H1381" stroke="#22252A" strokeWidth="2" /></g>}
      <text x="1381" y="184" fontSize="25" fontFamily={KO} fill="#5B5749" textAnchor="end">{day}</text>
      <svg x="92" y="208" width="1301" height="607" viewBox="0 0 1200 560"><Scene scroll={s.id} /></svg>
      {s.chars.map((c, i) => {
        const x = 742.5 + (i - (s.chars.length - 1) / 2) * 130;
        return (
          <g key={c}>
            <g transform={`translate(${x - 41} 832) scale(.82)`}><SealShape char={c} /></g>
            <text x={x} y="947" fontSize="22" fontWeight="700" fontFamily={KO} fill="#22252A" textAnchor="middle">{nameOf(byChar(c))}</text>
          </g>
        );
      })}
      <text x="742.5" y="1032" fontSize="17" fontFamily={KO} fill="#5B5749" textAnchor="middle">1you 한자교실 · s.1you.kr/한자 · 획 자료 Make Me a Hanzi</text>
    </svg>
  );
}

/** 완성한 두루마리 그림을 저장하거나 인쇄해요 */
export function KeepScreen({ scroll: s, seals }: { scroll: Scroll; seals: Record<string, number> }) {
  const left = s.chars.filter((c) => !seals[c]);
  const [name, setName] = useState('');
  const [state, setState] = useState<'' | 'busy' | 'done' | 'failed'>('');
  const art = useRef<SVGSVGElement>(null);
  const day = new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
  const back = <a className="button" href={`#/scroll/${s.id}`}>← 두루마리</a>;

  if (left.length)
    return (
      <div className="play">
        <div className="play-top">{back}</div>
        <div className="step one">
          <Ddorok />
          <Title>그림이 아직 다 살아나지 않았어요</Title>
          <p>‘{s.title}’에서 글자 {left.length}개를 더 배우면 그림을 저장하고 인쇄할 수 있어요.</p>
          <a className="main-button" href={`#/learn/${left[0]}`}>‘{nameOf(byChar(left[0]))}’ 배우기</a>
        </div>
      </div>
    );

  const save = async () => {
    setState('busy');
    try {
      await saveSvg(art.current!, `한자교실 ${ORDER[s.id - 1]} 폭.png`);
      setState('done');
    } catch {
      setState('failed');
    }
  };

  return (
    <div className="print-page">
      <div className="play print-set">
        <div className="play-top">{back}</div>
        <Title>완성한 그림 간직하기</Title>
        <p>글자 열 개로 되살린 그림이에요. 그림 파일로 저장하거나 A4 종이에 가로로 인쇄해요.</p>
        <label className="find keep-name">그림에 넣을 이름
          <input type="text" value={name} maxLength={12} autoComplete="off" placeholder="쓰지 않아도 돼요" onChange={(e) => setName(e.target.value)} />
          <small>이름은 이 그림에만 들어가고, 어디에도 저장하거나 보내지 않아요.</small>
        </label>
        <div className="actions">
          <button type="button" className="main-button" disabled={state === 'busy'} onClick={save}>그림 저장하기</button>
          <button type="button" className="button keep-print" onClick={() => window.print()}>인쇄하기</button>
        </div>
        <p className="keep-state" role="status">
          {state === 'busy' ? '그림을 만들고 있어요…'
            : state === 'done' ? '그림을 저장했어요. 내려받은 파일이 안 보이면 ‘인쇄하기’를 눌러 PDF로 저장해요.'
            : state === 'failed' ? '그림을 만들지 못했어요. ‘인쇄하기’를 눌러 PDF로 저장해 주세요.' : ''}
        </p>
      </div>
      <div className="sheets keep-sheets" role="region" aria-label="그림 미리 보기">
        <Keepsake ref={art} scroll={s} name={name.trim()} day={day} />
      </div>
    </div>
  );
}
