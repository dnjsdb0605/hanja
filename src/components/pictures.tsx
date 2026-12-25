// 글자마다 그림 하나 (100 칸). scrolls.ts의 lines가 이 그림의 선을 따라가요. 이모지는 쓰지 않아요.
import type { ReactNode } from 'react';

const INK = '#22252A';

const chick = (x: number, y: number) => (
  <g key={x} transform={`translate(${x} ${y})`}>
    <path d="M-3 7v4M3 7v4" stroke="#D07A1E" strokeWidth="1.6" />
    <ellipse rx="9" ry="8" fill="#F5C93B" />
    <path d="M8-1l5 1.500-5 2z" fill="#D8432B" stroke="none" />
    <circle cx="4" cy="-2.500" r="1.300" fill={INK} stroke="none" />
    <path d="M-6 1q3 4 6 0" fill="none" strokeWidth="1.200" />
  </g>
);

export const PICTURES: Record<string, ReactNode> = {
  日: (
    <>
      <circle cx="50" cy="50" r="30" fill="#D8432B" />
      <path d="M50 6v8M50 86v8M6 50h8M86 50h8M19 19l6 6M75 75l6 6M81 19l-6 6M25 75l-6 6" stroke="#D8432B" strokeWidth="4" />
      <circle cx="50" cy="50" r="6" fill="#F08A5D" stroke="none" />
    </>
  ),
  月: (
    <>
      <circle cx="50" cy="50" r="46" fill="#22496B" stroke="none" />
      <path d="M60 14C24 20 14 70 64 86Q74 84 78 76C46 70 40 34 60 14Z" fill="#FFF6D8" />
      <path d="M74 30v8M70 34h8M84 52v5M81.500 54.500h5" stroke="#FFF6D8" strokeWidth="2" />
    </>
  ),
  火: (
    <>
      <path d="M52 10C46 30 27 46 27 68C27 80 34 88 50 88S73 80 73 68C73 48 58 34 52 10Z" fill="#E4572E" />
      <path d="M51 44C46 56 38 62 39 72C40 80 45 83 50 83S61 80 61 71C61 62 53 56 51 44Z" fill="#F5C93B" stroke="none" />
      <path d="M20 42q6 8 3 14q-7-4-3-14zM82 36q-7 8-5 16q8-6 5-16z" fill="#E4572E" />
      <path d="M22 94L78 84M22 84L78 94" stroke="#7A4A2A" strokeWidth="6" />
    </>
  ),
  水: (
    <>
      <path d="M10 8H90C84 26 96 40 88 56S94 78 88 94H12C18 78 6 66 13 50S6 26 10 8Z" fill="#8CC4DA" stroke="none" />
      <path d="M50 10C38 26 60 44 46 66Q44 80 52 90M26 18C38 36 18 54 28 82M77 12C66 24 82 34 76 50S72 68 80 84" fill="none" stroke="#2F6F8F" strokeWidth="5" />
      <path d="M36 14q6 12 0 24M62 60q-6 12 2 26M88 30q-4 8 0 16" fill="none" stroke="#fff" strokeWidth="3" />
    </>
  ),
  木: (
    <>
      <path d="M50 88C38 90 28 84 20 92M50 88C62 90 72 84 80 92" fill="none" stroke="#9A4B33" strokeWidth="6" />
      <path d="M50 14V90" stroke="#9A4B33" strokeWidth="9" />
      <path d="M50 50Q30 46 18 28M50 50Q70 46 82 28" fill="none" stroke="#9A4B33" strokeWidth="6" />
      <path d="M50 4c12 0 18 7 18 14s-8 12-18 12-18-5-18-12S38 4 50 4zM17 16c10 0 15 5 15 11s-6 10-15 10S3 33 3 27s4-11 14-11zM83 16c10 0 14 5 14 11s-6 10-14 10-15-4-15-10 5-11 15-11z" fill="#3E8567" />
    </>
  ),
  金: (
    <>
      <path d="M18 40V88M82 40V88" stroke="#C63D28" strokeWidth="6" />
      <path d="M50 6L94 36Q82 34 78 42H22Q18 34 6 36Z" fill="#2B4A57" />
      <path d="M50 42v6" strokeWidth="3" />
      <path d="M42 47Q50 43 58 47C68 56 69 66 73 76H27C31 66 32 56 42 47Z" fill="#E9B43C" />
      <path d="M33 65H67M29.500 71H70.500" strokeWidth="1.800" />
      <circle cx="50" cy="80" r="4" fill="#E9B43C" />
      <path d="M8 86H92V94H8Z" fill="#B9854F" />
    </>
  ),
  土: (
    <>
      <path d="M20 80C26 62 36 34 50 32S74 62 80 80Z" fill="#B9793F" />
      <path d="M4 80H96V92H4Z" fill="#8A5A33" />
      <path d="M40 54h5M54 46h4M60 64h6M34 70h5M50 68h3" stroke="#6E4425" strokeWidth="3" />
      <path d="M12 80q-1-8-6-10M12 80q1-9 6-11M88 80q-1-7-5-9M88 80q1-8 5-10" fill="none" stroke="#3E8567" strokeWidth="3" />
    </>
  ),
  山: (
    <>
      <path d="M4 86Q18 50 25 40Q40 56 44 86ZM56 86Q62 54 75 40Q88 56 96 86Z" fill="#4E9A7B" />
      <path d="M22 86C32 60 42 22 50 14C58 22 68 60 78 86Z" fill="#2F6F8F" />
      <path d="M38 48L44 42L50 50L56 42L62 48Q54 20 50 14Q46 20 38 48Z" fill="#fff" />
    </>
  ),
  大: (
    <>
      <path d="M50 44L30 92M50 44L70 92" stroke="#8CC4DA" strokeWidth="15" />
      <path d="M8 36Q30 44 50 42T92 36" fill="none" stroke="#E9B43C" strokeWidth="12" />
      <path d="M36 34H64L68 66H32Z" fill="#E9B43C" />
      <path d="M50 38v26M50 48l-7 12" fill="none" stroke="#D8432B" strokeWidth="3.500" />
      <circle cx="7" cy="35" r="6" fill="#F2C9A2" /><circle cx="93" cy="35" r="6" fill="#F2C9A2" />
      <circle cx="50" cy="20" r="15" fill="#F2C9A2" />
      <path d="M35 18Q36 3 50 3T65 18Q50 8 35 18Z" fill={INK} />
      <circle cx="50" cy="3.500" r="4" fill={INK} />
      <path d="M44 21v2M56 21v2M45 28q5 4 10 0" fill="none" strokeWidth="2" />
      <path d="M22 93h14M64 93h14" stroke={INK} strokeWidth="6" />
    </>
  ),
  小: (
    <>
      <path d="M12 78q38-8 76 0" fill="none" stroke="#C9B68C" strokeWidth="2.500" />
      {chick(50, 30)}{chick(27, 64)}{chick(73, 64)}
    </>
  ),
};

/** 뜻을 나타내는 그림. label이 없으면 꾸밈 그림으로 봐요. */
export function Picture({ char, label }: { char: string; label?: string }) {
  return (
    <svg className="picture" viewBox="0 0 100 100" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{PICTURES[char]}</g>
    </svg>
  );
}

/** 먹방울 또록이 */
export function Ddorok({ mood = 'happy' }: { mood?: 'happy' | 'sad' | 'wow' }) {
  return (
    <svg className={`ddorok ${mood}`} viewBox="0 0 120 130" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M92 84L108 40" stroke="#B9793F" strokeWidth="6" />
        <path d="M105 44l7 2c1-8 0-14-1-22c-5 6-9 12-6 20z" fill="#22252A" />
        <path d="M56 6C60 30 94 48 94 82A40 40 0 0 1 14 82C14 50 50 34 56 6Z" fill="#22252A" />
        <path d="M26 74q3-14 14-22" fill="none" stroke="#6E7780" strokeWidth="5" />
        <ellipse cx="41" cy="80" rx="9" ry="11" fill="#fff" /><ellipse cx="69" cy="80" rx="9" ry="11" fill="#fff" />
        <circle cx="43" cy={mood === 'sad' ? 85 : 81} r="5" fill="#22252A" /><circle cx="67" cy={mood === 'sad' ? 85 : 81} r="5" fill="#22252A" />
        <ellipse cx="29" cy="96" rx="6" ry="4" fill="#D8432B" /><ellipse cx="81" cy="96" rx="6" ry="4" fill="#D8432B" />
        {mood === 'wow'
          ? <ellipse cx="55" cy="101" rx="6" ry="7" fill="#F08A5D" />
          : <path d={mood === 'sad' ? 'M46 104q9-8 18 0' : 'M45 98q10 11 20 0'} fill="none" stroke="#fff" strokeWidth="4" />}
        <path d="M88 92q6 0 6-8" fill="none" stroke="#22252A" strokeWidth="8" />
      </g>
    </svg>
  );
}
