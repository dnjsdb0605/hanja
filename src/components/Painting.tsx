// 1폭 그림. 우리 옛 그림 '일월오봉도'처럼 해와 달, 다섯 봉우리, 물결, 소나무가 있어요.
// 도장을 찍은 글자의 그림만 색이 살아나요. 아직인 것은 흐린 선과 글자 자리로 보여요.
import type { ReactNode } from 'react';
import { GlyphPaths } from './Glyph.tsx';

const peak = (x: number, w: number, top: number) =>
  `M${x - w} 440C${x - w * 0.6} 400 ${x - w * 0.44} ${top + 80} ${x - w * 0.2} ${top + 18}Q${x} ${top - 20} ${x + w * 0.2} ${top + 18}C${x + w * 0.44} ${top + 80} ${x + w * 0.6} 400 ${x + w} 440Z`;

function Peak({ x, w, top }: { x: number; w: number; top: number }) {
  const inner = (s: number) => `translate(${x} ${top + 14}) scale(${s}) translate(${-x} ${-top})`;
  return (
    <g>
      <path d={peak(x, w, top)} fill="#2F6F8F" />
      <path className="d" d={peak(x, w, top)} fill="#4E9A7B" transform={inner(0.76)} />
      <path className="d" d={peak(x, w, top)} fill="#8CC9A6" transform={inner(0.46)} />
      <path className="d" d={peak(x, w, top)} fill="#F6EEDC" transform={inner(0.2)} />
    </g>
  );
}

const needles = (x: number, y: number, r: number) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${r})`}>
    <path d="M-44 10C-52-8-30-22-18-16C-10-32 14-32 20-16C38-22 52-6 44 10C30 18-30 18-44 10Z" fill="#2E6B54" />
    <path className="d" d="M-30 6q6-14 14-4M-6 4q6-16 14-4M18 6q6-14 14-4" fill="none" stroke="#8CC9A6" strokeWidth="3" />
  </g>
);

const Pine = ({ at }: { at: string }) => (
  <g transform={at}>
    <path d="M-14 250C-4 190-26 150-6 90C0 70-4 50 0 30H10C10 54 14 72 8 96C-8 150 16 190 16 250Z" fill="#B4513A" />
    <path d="M-4 130C-30 120-44 110-56 96M8 100C34 92 46 80 56 62" fill="none" stroke="#B4513A" strokeWidth="9" className="d" />
    {needles(4, 22, 1.15)}{needles(-56, 92, 0.95)}{needles(58, 62, 0.9)}
  </g>
);

const chick = (x: number, y: number) => (
  <g key={x} transform={`translate(${x} ${y})`}>
    <path className="d" d="M-4 11v7M4 11v7" stroke="#D07A1E" strokeWidth="2.500" />
    <path d="M-15-2C-15-16 14-20 15-2C16 14-14 16-15-2Z" fill="#F5C93B" />
    <path className="d" d="M14-4l8 3-8 3z" fill="#D8432B" /><circle className="d" cx="7" cy="-5" r="2" fill="#22252A" />
  </g>
);

const WAVES = Array.from({ length: 5 }, (_, r) =>
  Array.from({ length: 16 }, (_, i) => [i * 80 + (r % 2) * 40 - 20, 446 + r * 30] as const)).flat();

interface Piece { char: string; mark: [number, number]; art: ReactNode }

// 뒤에 있는 것부터 차례로 그려요.
export const PIECES: Piece[] = [
  { char: '月', mark: [262, 96], art: <><circle cx="262" cy="96" r="50" fill="#FFFDF3" /><circle className="d" cx="262" cy="96" r="41" fill="none" stroke="#C9B68C" /></> },
  { char: '日', mark: [938, 96], art: <><circle cx="938" cy="96" r="50" fill="#D8432B" /><circle className="d" cx="938" cy="96" r="41" fill="none" stroke="#F6EEDC" /></> },
  {
    char: '山', mark: [600, 190],
    art: <><Peak x={250} w={190} top={250} /><Peak x={950} w={190} top={250} /><Peak x={415} w={180} top={170} /><Peak x={785} w={180} top={170} /><Peak x={600} w={210} top={70} /></>,
  },
  {
    char: '水', mark: [600, 500],
    art: (
      <>
        <path d="M478 292C492 340 462 380 470 446H524C512 390 522 340 502 292ZM698 292C680 340 690 390 676 446H730C738 380 708 340 722 292Z" fill="#BFE1EC" />
        <path className="d" d="M490 306C500 350 484 390 494 440M710 306C700 350 716 390 706 440" fill="none" stroke="#fff" strokeWidth="5" />
        <path d="M0 436H1200V560H0Z" fill="#5FA3BF" />
        <g className="d waves">
          {WAVES.map(([x, y]) => (
            <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
              <path d="M-40 30A40 34 0 0 1 40 30Z" fill="#3E86A6" /><path d="M-28 30A28 23 0 0 1 28 30M-15 30A15 12 0 0 1 15 30" fill="none" stroke="#E6F4F8" strokeWidth="3.500" />
            </g>
          ))}
        </g>
      </>
    ),
  },
  {
    char: '土', mark: [1010, 530],
    art: (
      <>
        <path d="M0 560V448C80 418 210 420 300 452C366 476 392 520 400 560ZM1200 560V448C1120 418 990 420 900 452C834 476 808 520 800 560Z" fill="#C08B52" />
        <path className="d" d="M0 502C90 480 220 484 310 520M1200 502C1110 480 980 484 890 520" fill="none" stroke="#8A5A33" strokeWidth="5" />
        <path className="d" d="M0 448C80 418 210 420 300 452M1200 448C1120 418 990 420 900 452" fill="none" stroke="#4E9A7B" strokeWidth="11" />
      </>
    ),
  },
  { char: '木', mark: [66, 220], art: <><Pine at="translate(66 196)" /><Pine at="translate(1140 196) scale(-1 1)" /></> },
  {
    char: '大', mark: [205, 400],
    art: (
      <g transform="translate(205 0)">
        <path d="M-20 396L-52 496H-18L0 436L18 496H52L20 396Z" fill="#8CC4DA" />
        <path d="M-34 326C-70 330-96 318-112 300L-124 318C-104 344-70 356-40 354V412H40V354C70 356 104 344 124 318L112 300C96 318 70 330 34 326Z" fill="#E9B43C" />
        <path className="d" d="M0 330V404M0 352L-14 384" fill="none" stroke="#D8432B" strokeWidth="6" />
        <circle className="d" cx="-120" cy="304" r="13" fill="#F2C9A2" /><circle className="d" cx="120" cy="304" r="13" fill="#F2C9A2" />
        <circle cx="0" cy="296" r="34" fill="#F2C9A2" />
        <path className="d" d="M-34 292Q-32 258 0 258T34 292Q0 268-34 292ZM-9 256a9 9 0 0 1 18 0z" fill="#22252A" />
        <path className="d" d="M-12 298v4M12 298v4M-10 313q10 8 20 0" fill="none" strokeWidth="4" />
        <path className="d" d="M-60 498h42M18 498h42" stroke="#22252A" strokeWidth="11" />
      </g>
    ),
  },
  {
    char: '火', mark: [352, 480],
    art: (
      <g transform="translate(352 0)">
        <g className="flame">
          <path d="M2 416C-4 440-30 456-30 484C-30 504-16 514 0 514S30 504 30 484C30 458 10 444 2 416Z" fill="#E4572E" />
          <path className="d" d="M1 456C-4 470-14 476-13 490C-12 502-6 508 0 508S13 502 13 489C13 478 4 470 1 456Z" fill="#F5C93B" />
        </g>
        <path className="d" d="M-32 524L32 510M-32 510L32 524" stroke="#7A4A2A" strokeWidth="9" />
      </g>
    ),
  },
  {
    char: '金', mark: [900, 420],
    art: (
      <g transform="translate(900 0)">
        <path className="d" d="M-46 380V486M46 380V486" stroke="#C63D28" strokeWidth="11" />
        <path d="M0 316L84 372Q58 366 52 386H-52Q-58 366-84 372Z" fill="#2B4A57" />
        <path className="d" d="M0 386v10" strokeWidth="4" />
        <path d="M-14 396Q0 388 14 396C30 412 30 432 38 450H-38C-30 432-30 412-14 396Z" fill="#E9B43C" />
        <path className="d" d="M-29 428H29M-34 440H34" /><circle className="d" cx="0" cy="457" r="6" fill="#E9B43C" />
        <path d="M-70 484H70V500H-70Z" fill="#9A8B76" />
      </g>
    ),
  },
  { char: '小', mark: [1040, 482], art: <>{chick(1010, 480)}{chick(1052, 496)}{chick(1078, 466)}</> },
];

interface Props {
  /** 색이 살아난 글자 */
  on: (char: string) => boolean;
  /** 방금 살아난 글자 */
  fresh?: string;
  label: string;
  /** 그림을 눌러 글자를 배우러 가요 */
  onPick?: (char: string) => void;
}

export function Painting({ on, fresh, label, onPick }: Props) {
  return (
    <svg className={onPick ? 'painting pick' : 'painting'} viewBox="0 0 1200 560" role="img" aria-label={label}>
      <g stroke="#22252A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {PIECES.map((p) => (
          <g key={p.char} className={`piece ${on(p.char) ? 'on' : 'off'}`} onClick={onPick && (() => onPick(p.char))}>
            {p.char === fresh ? <><g className="ghost">{p.art}</g><g className="fresh">{p.art}</g></> : p.art}
          </g>
        ))}
      </g>
      {PIECES.filter((p) => !on(p.char)).map((p) => (
        <g key={p.char} className="spot" transform={`translate(${p.mark[0]} ${p.mark[1]})`} onClick={onPick && (() => onPick(p.char))}>
          <circle r="25" /><g transform="translate(-18 -18) scale(.36)"><GlyphPaths char={p.char} /></g>
        </g>
      ))}
    </svg>
  );
}
