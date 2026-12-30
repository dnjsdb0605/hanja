// 두루마리 그림. 폭마다 그림은 paintings/에 있어요.
// 도장을 찍은 글자의 그림만 색이 살아나요. 아직인 것은 흐린 선과 글자 자리로 보여요.
import type { ReactNode } from 'react';
import { GlyphPaths } from './Glyph.tsx';
import type { Piece } from './paintings/piece.ts';
import { ONE } from './paintings/1.tsx';
import { HOUSE, TWO } from './paintings/2.tsx';
import { STREAM, THREE } from './paintings/3.tsx';
import { FORT, FOUR } from './paintings/4.tsx';
import { NATION, FIVE } from './paintings/5.tsx';
import { SEASONS, SIX } from './paintings/6.tsx';
import { FIELDS, SEVEN } from './paintings/7.tsx';
import { PADDY, EIGHT } from './paintings/8.tsx';
import { HILLS, NINE } from './paintings/9.tsx';
import { COURT, TEN } from './paintings/10.tsx';
import { YARD, ELEVEN } from './paintings/11.tsx';
import { ROOM, TWELVE } from './paintings/12.tsx';
import { MARKET, THIRTEEN } from './paintings/13.tsx';
import { FIELD, FOURTEEN } from './paintings/14.tsx';
import { VILLAGE, FIFTEEN } from './paintings/15.tsx';
import { HOME, SIXTEEN } from './paintings/16.tsx';
import { FORK, SEVENTEEN } from './paintings/17.tsx';
import { ORCHARD, EIGHTEEN } from './paintings/18.tsx';
import { SNOWFIELD, NINETEEN } from './paintings/19.tsx';
import { INN, TWENTY } from './paintings/20.tsx';
import { PHARMACY, TWENTYONE } from './paintings/21.tsx';
import { SILK, TWENTYTWO } from './paintings/22.tsx';
import { SEOWON, TWENTYTHREE } from './paintings/23.tsx';
import { STAGE, TWENTYFOUR } from './paintings/24.tsx';
import { RING, TWENTYFIVE } from './paintings/25.tsx';
import { KINHOUSE, TWENTYSIX } from './paintings/26.tsx';
import { MAPTABLE, TWENTYSEVEN } from './paintings/27.tsx';
import { WATERSIDE, TWENTYEIGHT } from './paintings/28.tsx';
import { NIGHT, TWENTYNINE } from './paintings/29.tsx';
import { FEAST, THIRTY } from './paintings/30.tsx';

/** base는 글자가 아닌 바탕 그림이에요. 그 폭의 첫 도장을 찍으면 색이 살아나요. */
export const SCENES: Record<number, { base?: ReactNode; pieces: Piece[] }> = {
  1: { pieces: ONE },
  2: { base: HOUSE, pieces: TWO },
  3: { base: STREAM, pieces: THREE },
  4: { base: FORT, pieces: FOUR },
  5: { base: NATION, pieces: FIVE },
  6: { base: SEASONS, pieces: SIX },
  7: { base: FIELDS, pieces: SEVEN },
  8: { base: PADDY, pieces: EIGHT },
  9: { base: HILLS, pieces: NINE },
  10: { base: COURT, pieces: TEN },
  11: { base: YARD, pieces: ELEVEN },
  12: { base: ROOM, pieces: TWELVE },
  13: { base: MARKET, pieces: THIRTEEN },
  14: { base: FIELD, pieces: FOURTEEN },
  15: { base: VILLAGE, pieces: FIFTEEN },
  16: { base: HOME, pieces: SIXTEEN },
  17: { base: FORK, pieces: SEVENTEEN },
  18: { base: ORCHARD, pieces: EIGHTEEN },
  19: { base: SNOWFIELD, pieces: NINETEEN },
  20: { base: INN, pieces: TWENTY },
  21: { base: PHARMACY, pieces: TWENTYONE },
  22: { base: SILK, pieces: TWENTYTWO },
  23: { base: SEOWON, pieces: TWENTYTHREE },
  24: { base: STAGE, pieces: TWENTYFOUR },
  25: { base: RING, pieces: TWENTYFIVE },
  26: { base: KINHOUSE, pieces: TWENTYSIX },
  27: { base: MAPTABLE, pieces: TWENTYSEVEN },
  28: { base: WATERSIDE, pieces: TWENTYEIGHT },
  29: { base: NIGHT, pieces: TWENTYNINE },
  30: { base: FEAST, pieces: THIRTY },
};

/** 모두 살아난 그림. 1200×560 칸 안에 그려요. */
export const Scene = ({ scroll }: { scroll: number }) => (
  <g stroke="#22252A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {SCENES[scroll].base}
    {SCENES[scroll].pieces.map((p) => <g key={p.char}>{p.art}</g>)}
  </g>
);

interface Props {
  /** 폭 번호 */
  scroll: number;
  /** 색이 살아난 글자 */
  on: (char: string) => boolean;
  /** 방금 살아난 글자 */
  fresh?: string;
  label: string;
  /** 그림을 눌러 글자를 배우러 가요 */
  onPick?: (char: string) => void;
}

export function Painting({ scroll, on, fresh, label, onPick }: Props) {
  const { base, pieces } = SCENES[scroll];
  const lit = pieces.some((p) => on(p.char));
  return (
    <svg className={onPick ? 'painting pick' : 'painting'} viewBox="0 0 1200 560" role="img" aria-label={label}>
      <g stroke="#22252A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {base && <g className={lit ? 'on' : 'off'}>{base}</g>}
        {pieces.map((p) => (
          <g key={p.char} className={`piece ${on(p.char) ? 'on' : 'off'}`} onClick={onPick && (() => onPick(p.char))}>
            {p.char === fresh ? <><g className="ghost">{p.art}</g><g className="fresh">{p.art}</g></> : p.art}
          </g>
        ))}
      </g>
      {pieces.filter((p) => !on(p.char)).map((p) => (
        <g key={p.char} className="spot" transform={`translate(${p.mark[0]} ${p.mark[1]})`} onClick={onPick && (() => onPick(p.char))}>
          <circle r="25" /><g transform="translate(-18 -18) scale(.36)"><GlyphPaths char={p.char} /></g>
        </g>
      ))}
    </svg>
  );
}
