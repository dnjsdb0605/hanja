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

/** 테두리가 있는 도톰한 줄 (팔, 다리, 자루) */
const tube = (d: string, w: number, fill: string) => (
  <g fill="none">
    <path d={d} strokeWidth={w + 5} />
    <path d={d} stroke={fill} strokeWidth={w} />
  </g>
);

/** 책받침(辶)이 들어간 글자에 나오는 길 */
const way = <path d="M6 42Q24 48 16 72Q34 84 97 78V94Q50 100 4 92Q8 62 2 46Z" fill="#EBD9AE" />;

/** 작은 아이. 발밑이 (x, y)이고 키는 s가 1일 때 58이에요. */
const guy = (x: number, y: number, s: number, coat: string) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {tube('M-5 -18L-7 -2M5 -18L7 -2', 5, '#2F6F8F')}{tube('M-8 -34L-15 -22M8 -34L15 -22', 4, coat)}<path d="M-9-38H9L12-15H-12Z" fill={coat} />
    <circle cy="-47" r="11" fill="#F2C9A2" /><path d="M-11-46Q-12-59 0-59T11-46Q0-54-11-46Z" fill="#22252A" /><path d="M-4-46v1M4-46v1" strokeWidth="3" />
  </g>
);

/** 言이 들어간 글자에 나오는 훈장님. 왼쪽 반(2~48)을 써요. */
const teacher = (
  <>
    <path d="M6 30H44V80Q44 96 25 96T6 80Z" fill="#F2C9A2" />
    <path d="M12 22L15 9H35L38 22Z" fill="#4C5F6B" /><path d="M0 22Q25 13 50 22Q25 33 0 22Z" fill="#4C5F6B" /><path d="M24 4L34 11" stroke="#D8432B" strokeWidth="6" />
    <circle cx="16" cy="38" r="6" fill="#fff" /><circle cx="34" cy="38" r="6" fill="#fff" /><path d="M22 37H28M16 37v2M34 37v2" />
    <path d="M9 52Q18 43 25 47Q32 43 41 52Q32 53 25 50Q18 53 9 52Z" fill="#F4F1E8" />
    <path d="M10 59H40L37 88H14Z" fill="#8E2B22" /><path d="M15 61H36V66H15Z" fill="#fff" /><path d="M15 87Q18 77 26 78T36 87Z" fill="#E98A8A" />
  </>
);

/** 징검돌 */
const stone = (x: number, y: number, r: number) => (
  <g key={y} transform={`translate(${x} ${y})`}>
    <path d={`M${-r} 1Q${-r} -9 ${-r * 0.6} -10H${r * 0.55}Q${r} -9 ${r} 1Q${r} 9 ${r * 0.6} 10H${-r * 0.6}Q${-r} 9 ${-r} 1Z`} fill="#A9A294" />
    <path d={`M${-r * 0.6} -4H${-r * 0.1}M${r * 0.2} 4H${r * 0.55}`} stroke="#DAD4C6" strokeWidth="2.500" />
  </g>
);

export const PICTURES: Record<string, ReactNode> = {
  // 1폭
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
  // 2폭
  父: (
    <>
      <path d="M61 38L20 92" stroke="#7A4A2A" strokeWidth="9" />
      <path d="M51 5C66 8 84 22 82 38Q66 44 51 41T20 38C18 22 36 8 51 5Z" fill="#9AA5A8" />
      <path d="M51 5C44 14 42 26 46 38M66 14q-6 8-5 18" fill="none" stroke="#6E7780" />
      <path d="M50 42L66 34M48 36L64 44" stroke="#E9B43C" strokeWidth="4" />
      <path d="M58 58L92 82L84 98L46 70Z" fill="#2F6F8F" />
      <path d="M36 50Q46 42 58 54Q64 64 54 72Q42 74 34 62Z" fill="#F2C9A2" />
      <path d="M38 55l13 9M42 50l12 9" strokeWidth="1.600" />
    </>
  ),
  母: (
    <>
      <path d="M36 62C28 74 18 84 15 90Q50 98 85 90C82 84 72 74 64 62Z" fill="#D8432B" />
      <path d="M36 36Q50 30 64 36L72 64H28Z" fill="#8CC9A6" />
      <circle cx="50" cy="20" r="15" fill="#F2C9A2" />
      <path d="M35 20Q35 4 50 4T65 20Q58 12 50 10Q42 12 35 20Z" fill={INK} />
      <path d="M43 21q2 2 4 0M53 21q2 2 4 0M46 27q4 3 8 0" fill="none" strokeWidth="1.800" />
      <path d="M24 66Q30 52 50 54T80 66Q70 80 48 79T24 66Z" fill="#FFFDF3" />
      <circle cx="33" cy="65" r="9" fill="#F2C9A2" />
      <path d="M29 65q1.500 1.500 3 0M35 65q1.500 1.500 3 0" fill="none" strokeWidth="1.500" />
      <path d="M36 38C26 44 18 56 20 64Q24 72 34 77M64 38C74 44 82 56 80 64Q76 72 62 75" fill="none" stroke="#4E9A7B" strokeWidth="8" />
      <circle cx="37" cy="77" r="4" fill="#F2C9A2" /><circle cx="60" cy="75" r="4" fill="#F2C9A2" />
    </>
  ),
  兄: (
    <>
      <path d="M43 60L38 80L28 92M57 60L62 80L72 92" fill="none" stroke="#8CC4DA" strokeWidth="11" />
      <path d="M36 52H64L68 72H32Z" fill="#2F6F8F" />
      <path d="M20 93h14M66 93h16" stroke={INK} strokeWidth="6" />
      <path d="M34 10Q50 2 66 10Q78 22 74 36Q68 54 50 55T26 36Q22 22 34 10Z" fill="#F2C9A2" />
      <path d="M26 26Q28 4 50 4T74 26Q62 15 50 15T26 26Z" fill={INK} />
      <path d="M38 24v3M62 24v3" strokeWidth="3" />
      <path d="M37 33H63Q62 49 50 49T37 33Z" fill="#8E2A1E" /><path d="M43 45q7-6 14 0q-7 5-14 0z" fill="#F08A5D" stroke="none" />
      <path d="M82 30l9-4M83 39h10M81 48l9 5" stroke="#E9B43C" strokeWidth="3.500" />
    </>
  ),
  弟: (
    <>
      <path d="M50 20V94M50 24L33 6M50 24L67 6" stroke="#9A4B33" strokeWidth="9" fill="none" />
      <path d="M34 33L67 27M33 47L67 41M33 61L67 55M36 74L68 69" stroke="#E9B43C" strokeWidth="8" />
      <path d="M67 27Q74 34 67 41M33 47Q26 54 33 61M67 55Q74 62 68 69" fill="none" stroke="#C98A2B" strokeWidth="4" />
      <path d="M36 74Q28 82 16 84" fill="none" stroke="#E9B43C" strokeWidth="6" />
    </>
  ),
  女: (
    <>
      <path d="M38 56C32 70 20 82 16 90Q50 98 84 90C80 82 68 70 62 56Z" fill="#D8432B" />
      <path d="M50 60q-3 16-12 32M50 60q3 16 12 32" fill="none" stroke="#9E2F20" />
      <path d="M38 38Q50 32 62 38L66 58H34Z" fill="#E9B43C" />
      <path d="M40 40C28 42 20 48 18 54Q22 62 48 63M60 40C72 42 80 48 82 54Q78 62 52 63" fill="none" stroke="#E9B43C" strokeWidth="9" />
      <circle cx="50" cy="62" r="6" fill="#F2C9A2" />
      <path d="M62 26Q72 36 68 50" fill="none" stroke={INK} strokeWidth="6" /><path d="M64 50l8 0l-1 11l-4-4l-5 3z" fill="#2F6F8F" />
      <circle cx="50" cy="22" r="16" fill="#F2C9A2" />
      <path d="M34 23Q33 5 50 5T66 23Q60 14 50 8Q42 14 34 23Z" fill={INK} />
      <path d="M44 23v2M56 23v2M46 30q4 3 8 0" fill="none" strokeWidth="2" />
    </>
  ),
  人: (
    <>
      <path d="M48 58L62 72L74 90" fill="none" stroke="#6FA9C0" strokeWidth="11" />
      <path d="M46 58L38 74L25 90" fill="none" stroke="#8CC4DA" strokeWidth="11" />
      <path d="M42 34Q52 28 60 34L56 64H38Z" fill="#4E9A7B" />
      <path d="M50 38L44 54L32 62" fill="none" stroke="#8CC9A6" strokeWidth="8" />
      <circle cx="30" cy="63" r="4" fill="#F2C9A2" />
      <circle cx="50" cy="19" r="14" fill="#F2C9A2" /><path d="M36 19l-5 3l5 3" fill="#F2C9A2" />
      <path d="M42 7Q64 0 65 20Q64 30 56 32Q58 20 48 14Q42 12 42 7Z" fill={INK} />
      <path d="M41 18v2" strokeWidth="2.500" /><path d="M39 27q3 2 5 0" fill="none" strokeWidth="1.800" />
      <path d="M14 93h13M66 93h13" stroke={INK} strokeWidth="6" />
    </>
  ),
  外: (
    <>
      <circle cx="28" cy="47" r="23" fill="#FFE08A" />
      <circle cx="26" cy="48" r="5" fill="#E9B43C" stroke="none" /><circle cx="37" cy="36" r="3" fill="#E9B43C" stroke="none" /><circle cx="35" cy="60" r="3" fill="#E9B43C" stroke="none" />
      <path d="M64 8V93" stroke="#7A4A2A" strokeWidth="8" /><path d="M64 23H86" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M84 24v9" /><path d="M76 34H92Q99 47 92 60H76Q69 47 76 34Z" fill="#E4572E" />
      <path d="M80 38q-4 9 0 18M88 38q4 9 0 18" fill="none" stroke="#F5C93B" />
      <path d="M77 32h14M77 61h14M84 62v8" strokeWidth="3.500" />
      <path d="M52 94h26" stroke="#4E9A7B" strokeWidth="6" />
    </>
  ),
  寸: (
    <>
      <path d="M40 74H68V96H40Z" fill="#2F6F8F" />
      <path d="M42 74V58C34 54 22 46 13 40Q9 34 16 32Q26 34 36 42L35 18Q36 12 41 17L44 34L46 9Q50 3 54 9L55 33L61 12Q66 8 68 14L65 36L73 23Q79 20 79 27L70 50Q68 58 66 62V74Z" fill="#F2C9A2" />
      <path d="M42 58q10 6 22 2M44 46q10 5 20-2" fill="none" strokeWidth="1.600" />
      <circle cx="49" cy="67" r="4.500" fill="#D8432B" />
      <path d="M36 80h36" stroke="#8CC4DA" strokeWidth="5" />
    </>
  ),
  長: (
    <>
      <path d="M14 46V94" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M38 8C58 2 66 14 86 7Q80 16 88 19Q76 24 84 34C66 42 56 32 46 40Z" fill="#fff" />
      <path d="M50 14q16 4 26 0M52 23q14 5 24 0M50 31q12 5 22 2" fill="none" stroke="#9AA5A8" />
      <path d="M34 50H56C66 62 74 78 78 92H28Z" fill="#8CC4DA" />
      <path d="M44 56L30 60L16 57" fill="none" stroke="#5FA3BF" strokeWidth="9" /><circle cx="14" cy="57" r="5" fill="#F2C9A2" />
      <path d="M36 8Q26 14 28 24L23 29L28 31Q30 42 40 42Q52 38 51 24Q50 10 36 8Z" fill="#F2C9A2" />
      <path d="M36 8Q50 4 53 22L48 28Q46 16 34 15Q32 12 36 8Z" fill="#fff" />
      <path d="M27 34Q36 34 46 38Q46 56 36 72Q26 56 27 34Z" fill="#fff" /><path d="M34 42q3 10 2 20" fill="none" stroke="#9AA5A8" />
      <path d="M32 23v2" strokeWidth="2.500" /><path d="M30 19h6" stroke="#9AA5A8" strokeWidth="2.500" />
    </>
  ),
  生: (
    <>
      <path d="M4 85Q28 74 50 84Q74 74 96 85V95H4Z" fill="#8A5A33" />
      <path d="M50 12V84" stroke="#4E9A7B" strokeWidth="6" />
      <path d="M50 44C34 46 20 38 14 20C34 16 48 26 50 44ZM50 44C66 46 80 38 86 20C66 16 52 26 50 44Z" fill="#4E9A7B" />
      <path d="M50 70C40 74 30 70 24 58C36 54 48 58 50 70ZM50 70C60 74 70 70 76 58C64 54 52 58 50 70Z" fill="#8CC9A6" />
      <path d="M50 26C43 20 44 10 50 4C56 10 57 20 50 26Z" fill="#8CC9A6" />
      <path d="M46 40Q36 28 22 24M54 40Q64 28 78 24" fill="none" stroke="#2E6B54" />
    </>
  ),
  // 3폭: 그림 속 물건을 세면 그 수가 돼요
  一: <>{stone(50, 50, 44)}</>,
  二: <>{stone(50, 32, 28)}{stone(50, 69, 44)}</>,
  三: <>{stone(50, 20, 26)}{stone(50, 49, 23)}{stone(50, 79, 44)}</>,
  四: (
    <>
      <path d="M16 22H84V80H16Z" fill="#BFE1EC" />
      <path d="M40 58q0-8 8-8q4-8 12-3q9 0 8 8q-3 6-28 3z" fill="#fff" stroke="none" />
      <path d="M17 23H42Q39 48 23 60Q22 70 25 79H17ZM83 23H58Q61 48 77 60Q78 70 75 79H83Z" fill="#E9B43C" />
      <path d="M26 24Q26 42 20 56M34 24Q33 42 24 54M74 24Q74 42 80 56M66 24Q67 42 76 54" fill="none" stroke="#B9822A" />
      <path d="M16 22H84V80H16Z" fill="none" stroke="#7A4A2A" strokeWidth="7" />
      {[[16, 22], [84, 22], [16, 80], [84, 80]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#D8432B" />)}
    </>
  ),
  五: (
    <>
      <path d="M47 14L38 88M73 50L67 88" stroke="#9A4B33" strokeWidth="6" />
      <path d="M18 14H82M22 50H75M6 90H94" stroke="#B9793F" strokeWidth="7" />
      {[[31, 37], [61, 37], [22, 77], [52, 77], [82, 77]].map(([x, y]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <ellipse rx="10" ry="9" fill="#E4822E" /><path d="M-6-8Q0-4 6-8Q3-12 0-11Q-3-12-6-8Z" fill="#4E9A7B" strokeWidth="1.500" />
        </g>
      ))}
    </>
  ),
  六: (
    <>
      <path d="M33 46L15 92M67 46L85 92" stroke="#7A4A2A" strokeWidth="7" />
      <path d="M50 4V16" stroke="#7A4A2A" strokeWidth="6" />
      <path d="M50 12Q74 24 95 45Q50 50 5 45Q26 24 50 12Z" fill="#E3BD6B" />
      <path d="M50 18V40M38 24L28 41M62 24L72 41" stroke="#A97F35" />
      {[[50, 63], [42, 75], [58, 75], [34, 87], [50, 87], [66, 87]].map(([x, y]) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`}>
          <circle r="7.500" fill="#4E9A7B" /><path d="M-3-6Q-5 0-3 6M3-6Q5 0 3 6" fill="none" stroke="#1F4D3B" />
        </g>
      ))}
    </>
  ),
  七: (
    <>
      <path d="M12 2H88Q98 2 98 12V88Q98 98 88 98H12Q2 98 2 88V12Q2 2 12 2Z" fill="#22496B" />
      <path d="M10 52Q12 44 22 46Q30 38 42 42Q52 34 64 39Q78 30 90 36Q92 44 80 45Q64 50 48 50Q26 58 10 52Z" fill="#5C7F9C" stroke="none" />
      <path d="M36 12L40 29L42 46L44 66L56 83L81 79L75 60L44 66" fill="none" stroke="#FFF6D8" strokeWidth="1.500" strokeDasharray="3 3" />
      {[[36, 12], [40, 29], [42, 46], [44, 66], [56, 83], [81, 79], [75, 60]].map(([x, y]) => <path key={`${x}${y}`} transform={`translate(${x} ${y})`} d="M0-8L2.400-2.500L8-2L3.600 1.800L5 7.500L0 4.400L-5 7.500L-3.600 1.800L-8-2L-2.400-2.500Z" fill="#F5C93B" stroke="none" />)}
    </>
  ),
  八: (
    <>
      <path d="M38 42Q30 64 9 72M42 46Q36 74 19 86M46 48Q44 80 33 93M49 48Q50 80 45 95M62 42Q70 64 91 72M58 46Q64 74 81 86M54 48Q56 80 67 93M51 48Q50 80 55 95" fill="none" stroke="#C8472A" strokeWidth="7" />
      <path d="M50 4C70 4 76 18 73 30Q70 40 66 48Q50 56 34 48Q30 40 27 30C24 18 30 4 50 4Z" fill="#E4572E" />
      <circle cx="42" cy="30" r="5.500" fill="#fff" /><circle cx="58" cy="30" r="5.500" fill="#fff" /><circle cx="43" cy="31" r="2.500" fill={INK} stroke="none" /><circle cx="57" cy="31" r="2.500" fill={INK} stroke="none" />
      <ellipse cx="50" cy="42" rx="4" ry="3.500" fill="#F5C93B" />
    </>
  ),
  九: (
    <>
      <path d="M42 4Q42 60 7 94" fill="none" stroke="#7A4A2A" strokeWidth="7" />
      <path d="M41 14Q54 4 66 10Q56 22 41 14ZM24 74Q22 58 10 56Q8 70 24 74Z" fill="#4E9A7B" />
      {[[12, 40], [28, 37], [45, 34], [55, 40], [54, 57], [56, 73], [68, 84], [84, 79]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9.500" fill={i % 2 ? '#8CC9A6' : '#B9D66B'} />)}
      <path d="M83 52L79 43M90 52L93 43" /><circle cx="87" cy="61" r="11" fill="#F5C93B" />
      <path d="M83 59v2M91 59v2M84 66q3 2.500 6 0" fill="none" strokeWidth="2" />
    </>
  ),
  十: (
    <>
      <path d="M5 46H95M50 5V95" stroke="#7A4A2A" strokeWidth="5" />
      {[[12, 46], [24, 46], [36, 46], [64, 46], [76, 46], [88, 46], [50, 17], [50, 30], [50, 64], [50, 78]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6.500" fill={['#D8432B', '#F5C93B', '#4E9A7B', '#5FA3BF'][i % 4]} />)}
    </>
  ),
  // 4폭
  東: (
    <>
      <circle cx="50" cy="43" r="25" fill="#E4572E" />
      {tube('M48 60Q38 76 14 84M52 60Q62 76 86 84', 5, '#7A4A2A')}{tube('M50 7V94', 6, '#7A4A2A')}{tube('M31 18H69', 4, '#7A4A2A')}
      <path d="M50 2Q60 4 60 12H40Q40 4 50 2ZM16 20Q18 8 28 12Q38 10 38 20Q28 26 16 20ZM62 20Q62 10 72 12Q82 8 84 20Q72 26 62 20ZM2 88Q2 76 13 76Q19 66 30 70Q42 72 38 82Q24 94 2 88ZM98 88Q98 76 87 76Q81 66 70 70Q58 72 62 82Q76 94 98 88Z" fill="#4E9A7B" />
    </>
  ),
  西: (
    <>
      {tube('M43 32L42 48M57 32L58 48', 3, '#E9B43C')}
      <path d="M40 18Q24 4 8 10Q18 28 40 28ZM60 18Q76 4 92 10Q82 28 60 28Z" fill="#8CC4DA" />
      <ellipse cx="50" cy="22" rx="14" ry="15" fill="#5FA3BF" />
      <path d="M46 20L50 27L54 20Z" fill="#E9B43C" /><circle cx="44" cy="15" r="2" fill={INK} stroke="none" /><circle cx="56" cy="15" r="2" fill={INK} stroke="none" />
      <path d="M10 46Q50 38 90 46Q88 70 70 84Q50 90 30 84Q12 70 10 46Z" fill="#B9793F" />
      <path d="M20 54L44 62M40 50L70 58M62 66L82 54M26 68L52 76M54 74L74 70M36 82L58 80" stroke="#E3BD6B" />
    </>
  ),
  南: (
    <>
      <path d="M14 92V48Q50 26 86 48V92Z" fill="#FFF1C4" />
      <path d="M50 37V92M14 70H86" stroke="#E3CF92" />
      <path d="M48 60Q30 60 30 42Q46 44 50 58Q54 44 70 42Q70 60 52 60ZM50 72Q34 74 24 62Q42 56 50 70Q58 56 76 62Q66 74 50 72Z" fill="#8CC9A6" />
      <path d="M50 82Q34 86 22 76Q40 68 50 80Q60 68 78 76Q66 86 50 82Z" fill="#4E9A7B" />
      <path d="M50 56V86" stroke="#2E6B54" strokeWidth="4" /><path d="M39 83H61L58 95H42Z" fill="#D8432B" />
      <path d="M14 94V48Q50 26 86 48V94" fill="none" stroke="#7A4A2A" strokeWidth="7" />
      {tube('M50 5V34', 3, '#E9B43C')}<path d="M30 18L42 12V24ZM42 15H66V21H42ZM64 11H74V25H64Z" fill="#E9B43C" />
    </>
  ),
  北: (
    <>
      {tube('M38 72Q28 62 22 74L14 88M62 72Q72 62 78 74L86 88', 9, '#2F6F8F')}
      <path d="M48 36Q28 32 28 52L30 82H48Z" fill="#F5C93B" /><path d="M52 36Q72 32 72 52L70 82H52Z" fill="#D98BA0" />
      {tube('M37 46Q26 54 15 46', 7, '#F5C93B')}{tube('M63 46Q74 54 85 46', 7, '#D98BA0')}
      <circle cx="13" cy="45" r="4.500" fill="#F2C9A2" /><circle cx="87" cy="45" r="4.500" fill="#F2C9A2" />
      <circle cx="34" cy="22" r="14" fill="#F2C9A2" /><circle cx="66" cy="22" r="14" fill="#F2C9A2" />
      <path d="M26 10Q46 0 49 20Q50 32 42 35Q44 18 26 10ZM74 10Q54 0 51 20Q50 32 58 35Q56 18 74 10Z" fill={INK} />
      <path d="M27 21v2M73 21v2M24 28q4 3 7 1M76 28q-4 3-7 1" fill="none" />
    </>
  ),
  中: (
    <>
      {tube('M50 5V88', 5, '#7A4A2A')}
      <path d="M53 8H88L80 16L88 24H53Z" fill="#F5C93B" />
      <path d="M22 34Q50 26 78 34V60Q50 68 22 60Z" fill="#D8432B" />
      <path d="M36 32V63M64 32V63" stroke="#F5C93B" strokeWidth="3" />
      <ellipse cx="21" cy="47" rx="6" ry="14" fill="#FFFDF3" /><ellipse cx="79" cy="47" rx="6" ry="14" fill="#FFFDF3" />
      <circle cx="50" cy="47" r="9" fill="#5FA3BF" /><path d="M50 38a4.500 4.500 0 0 1 0 9a4.500 4.500 0 0 0 0 9" fill="none" />
      <path d="M34 95L46 84H54L66 95Z" fill="#A9A294" />
    </>
  ),
  門: (
    <>
      <path d="M15 14H47V90H15ZM53 14H85V90H53Z" fill="#B9793F" />
      <path d="M20 19H42V44H20ZM58 19H80V44H58Z" fill="#FFF1C4" /><path d="M20 30H42M58 30H80M31 19V44M69 19V44" stroke="#7A4A2A" />
      <path d="M20 52H42V84H20ZM58 52H80V84H58Z" fill="#A9653A" />
      <path d="M15 12V92M85 12V92" stroke="#7A4A2A" strokeWidth="7" /><path d="M6 10H94" stroke="#7A4A2A" strokeWidth="8" />
      <circle cx="43" cy="60" r="5" fill="none" stroke="#F5C93B" strokeWidth="3" /><circle cx="57" cy="60" r="5" fill="none" stroke="#F5C93B" strokeWidth="3" />
    </>
  ),
  靑: (
    <>
      <path d="M50 4Q58 10 54 20H46Q42 10 50 4ZM50 22Q38 26 28 16Q42 10 50 20Q58 10 72 16Q62 26 50 22ZM50 34Q34 40 22 28Q40 20 50 32Q60 20 78 28Q66 40 50 34Z" fill="#4FA8B8" />
      <path d="M50 48Q26 54 8 40Q34 30 50 45Q66 30 92 40Q74 54 50 48Z" fill="#2F7F9F" />
      <path d="M50 8V54" stroke="#1F5570" strokeWidth="4" />
      <path d="M28 54H72V92H28Z" fill="#C98F55" /><path d="M28 73H72M50 54V73" stroke="#7A4A2A" />
      <path d="M24 52H76" stroke="#7A4A2A" strokeWidth="7" />
    </>
  ),
  白: (
    <>
      <path d="M58 6Q42 8 42 28" fill="none" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M32 32H68Q80 44 79 58Q80 72 68 84H32Q20 72 21 58Q20 44 32 32Z" fill="#FFFFFF" />
      <path d="M25 45Q50 49 75 45M23 58Q50 62 77 58M25 71Q50 75 75 71" fill="none" stroke="#C9C2B2" />
      <path d="M34 25H66V34H34ZM34 82H66V90H34Z" fill="#7A4A2A" />
      <path d="M50 90v8M44 90v5M56 90v5" stroke="#5FA3BF" />
    </>
  ),
  年: (
    <>
      <path d="M4 90Q50 82 96 90V97H4Z" fill="#C9A24A" />
      {tube('M46 74V91M58 74V91', 7, '#8A7560')}
      <path d="M40 54Q52 48 64 54L68 78H36Z" fill="#5FA3BF" />
      {tube('M40 57L28 26M64 57L77 26', 6, '#5FA3BF')}
      <circle cx="52" cy="40" r="12" fill="#F2C9A2" /><path d="M40 38Q42 27 52 27T64 38Q52 32 40 38Z" fill={INK} /><path d="M47 41v2M57 41v2M48 47q4 3 8 0" fill="none" strokeWidth="2" />
      <path d="M22 8H88V25H22Q14 24 13 36Q3 34 6 22Q10 9 22 8Z" fill="#F0C24B" />
      <path d="M36 9V24M70 9V24" stroke="#A9653A" strokeWidth="4" /><path d="M42 14H64M42 20H64M76 14H88M76 20H88" stroke="#B98A25" />
      {[[24, 13], [15, 17], [22, 21], [9, 25], [17, 28], [8, 33], [14, 37]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="4" ry="3" fill="#E9A92E" strokeWidth="1.500" />)}
      <circle cx="28" cy="25" r="4.500" fill="#F2C9A2" /><circle cx="77" cy="25" r="4.500" fill="#F2C9A2" />
    </>
  ),
  萬: (
    <>
      {tube('M36 50L18 60L12 82M34 44L16 46L6 62M40 56L28 68L25 88M64 50L82 60L88 82M66 44L84 46L94 62M60 56L72 68L75 88', 2.5, '#C8742A')}
      {tube('M38 32L27 20M62 32L73 20', 5, '#C8742A')}
      <path d="M27 24Q12 24 8 8Q18 6 24 14Q22 6 28 2Q40 12 27 24ZM73 24Q88 24 92 8Q82 6 76 14Q78 6 72 2Q60 12 73 24Z" fill="#E4822E" />
      <path d="M50 27Q68 28 68 44Q66 58 50 60Q34 58 32 44Q32 28 50 27Z" fill="#E4822E" />
      <path d="M33 44Q50 48 67 44M37 54Q50 58 63 54M50 28V58" fill="none" stroke="#A9531B" />
      {[[50, 66, 7], [52, 77, 6.500], [59, 86, 6], [69, 87, 5.500]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill="#E4822E" />)}
      <path d="M71 86Q82 84 74 70Q68 76 68 83Z" fill="#7A4A2A" />
      <circle cx="44" cy="36" r="2.500" fill={INK} stroke="none" /><circle cx="56" cy="36" r="2.500" fill={INK} stroke="none" />
    </>
  ),
  // 5폭
  學: (
    <>
      {tube('M44 6L56 18M56 6L44 18', 2.5, '#E9B43C')}{tube('M44 21L56 33M56 21L44 33', 2.5, '#E9B43C')}
      {tube('M36 9Q18 10 20 18Q21 30 27 38M64 9Q82 10 80 18Q79 30 73 38', 6, '#5FA3BF')}
      {tube('M28 21H37M28 31H37M72 21H63M72 31H63', 4, '#F2C9A2')}
      <path d="M50 74L30 70Q22 74 26 80L44 84L42 97H58L56 84L74 80Q78 74 70 70Z" fill="#F5C93B" />
      <circle cx="50" cy="62" r="13" fill="#F2C9A2" /><path d="M37 61Q38 48 50 48T63 61Q56 54 37 61Z" fill={INK} />
      <path d="M45 64v2M55 64v2M46 70q4 3 8 0" fill="none" strokeWidth="2" />
      <path d="M14 40Q50 34 86 40L97 56H86L79 49H21L14 56H3Z" fill="#4C5F6B" />
    </>
  ),
  校: (
    <>
      <path d="M26 6Q44 6 44 24Q54 34 42 42H10Q-2 34 8 24Q8 6 26 6Z" fill="#6FB34F" />
      {tube('M26 30V92M25 44Q20 60 8 72M28 48L41 59M10 36H42', 4, '#8A6A4A')}
      {tube('M73 62Q66 78 51 91M63 62Q70 78 89 91', 6, '#2F6F8F')}{tube('M59 46L48 58M77 46L88 58', 6, '#F5C93B')}
      <path d="M58 42H78L80 66H56Z" fill="#F5C93B" />
      <circle cx="68" cy="31" r="13" fill="#F2C9A2" /><path d="M63 32v2M73 32v2M64 38q4 3 8 0" fill="none" strokeWidth="2" />
      <path d="M69 5Q78 12 82 24H54Q58 12 69 5Z" fill="#D8432B" /><path d="M48 24H88" stroke="#A9412F" strokeWidth="5" /><circle cx="68" cy="6" r="4" fill="#F5C93B" />
    </>
  ),
  敎: (
    <>
      {tube('M34 8L12 30M14 10L36 30', 3, '#E9B43C')}
      <path d="M6 36Q18 32 28 38Q38 32 50 34V46Q38 44 28 50Q18 44 6 48Z" fill="#FFFDF3" /><path d="M28 38V50" />
      <path d="M22 70H40L43 96H19Z" fill="#F5C93B" />{tube('M22 76L10 70L10 52M40 74L49 66L47 50', 4, '#F5C93B')}
      <circle cx="31" cy="62" r="11" fill="#F2C9A2" /><path d="M20 61Q21 50 31 50T42 61Q32 54 20 61Z" fill={INK} /><path d="M27 63v2M35 63v2M28 68q3 2 6 0" fill="none" strokeWidth="2" />
      <path d="M58 28L8 70" stroke="#7A4A2A" strokeWidth="3" />
      {tube('M80 60L60 90M72 62L92 90', 6, '#8A7560')}
      <path d="M66 36Q76 30 88 36L92 70H62Z" fill="#8CC4DA" />{tube('M70 38L58 29M86 40L93 52', 5, '#8CC4DA')}<circle cx="57" cy="28" r="4" fill="#F2C9A2" />
      <circle cx="77" cy="22" r="11" fill="#F2C9A2" /><path d="M73 22v2M81 22v2M74 28q3 2 6 0" fill="none" strokeWidth="2" /><path d="M72 33Q77 42 82 33Z" fill="#fff" strokeWidth="1.500" />
      <path d="M62 14H92" strokeWidth="4" /><path d="M69 13L71 2H83L85 13Z" fill={INK} />
    </>
  ),
  室: (
    <>
      <path d="M14 40H86V92H14Z" fill="#FFF1C4" />
      <path d="M30 37H70" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M50 38L34 57H67Z" fill="#F5C93B" /><path d="M44 58Q50 65 56 58Z" fill="#FFFDF3" />
      {tube('M50 72V90', 4, '#7A4A2A')}<path d="M22 67H78V74H22Z" fill="#B9793F" />
      <path d="M28 60H40V67H28ZM30 55H42V60H30Z" fill="#D8432B" /><path d="M64 67V61H74V67Z" fill="#5FA3BF" />
      <path d="M50 10Q82 18 97 46L88 48Q74 32 50 27Q26 32 12 48L3 46Q18 18 50 10Z" fill="#4C5F6B" />
      <path d="M46 3H54V14H46Z" fill="#A9412F" /><path d="M6 93H94" stroke="#A9A294" strokeWidth="6" />
    </>
  ),
  先: (
    <>
      {tube('M45 60L34 73L15 88M55 60L66 74L74 89L88 87', 7, '#2F6F8F')}
      {tube('M44 38L22 24M56 38L80 20', 6, '#F5C93B')}
      <path d="M46 30Q30 24 14 34Q20 38 15 46Q32 38 46 40Z" fill="#D8432B" />
      <path d="M40 36Q50 32 60 36L62 62H38Z" fill="#F5C93B" />
      <path d="M4 43Q50 50 96 43V52Q50 59 4 52Z" fill="#FFFDF3" />
      <circle cx="50" cy="20" r="14" fill="#F2C9A2" /><path d="M36 18Q38 4 50 4T64 18Q50 12 36 18Z" fill={INK} /><path d="M45 21v2M55 21v2M44 27q6 6 12 0Z" fill="#D8432B" strokeWidth="2" />
      <circle cx="21" cy="23" r="4.500" fill="#F2C9A2" /><circle cx="81" cy="19" r="4.500" fill="#F2C9A2" />
    </>
  ),
  王: (
    <>
      <path d="M36 50H64Q70 66 95 74Q84 97 50 97T5 74Q30 66 36 50Z" fill="#8CC9A6" />
      <path d="M9 77Q50 100 91 77" fill="none" stroke="#FFFDF3" strokeWidth="4" />
      {tube('M50 10V84', 6, '#7A4A2A')}<path d="M27 42H73V54H27ZM28 6H72V18H28Z" fill="#E9B43C" />
      <circle cx="50" cy="48" r="5" fill="#D8432B" /><circle cx="50" cy="12" r="4" fill="#D8432B" />
      <path d="M36 48h.1M64 48h.1" stroke="#A9653A" strokeWidth="4" />
    </>
  ),
  民: (
    <>
      <path d="M78 14V92" stroke="#7A4A2A" strokeWidth="5" /><path d="M75 12H95L96 20L76 21Z" fill="#7F929C" />
      {tube('M34 64L28 86L40 85M48 62Q58 80 72 84L88 88', 7, '#8A7560')}
      <path d="M30 35H54L56 66H27Z" fill="#8CC9A6" /><path d="M36 35L43 46L48 35" stroke="#F6EEDC" strokeWidth="3" fill="none" />
      {tube('M48 46Q60 54 76 46', 6, '#8CC9A6')}{tube('M33 44Q46 58 76 58', 6, '#8CC9A6')}<circle cx="77" cy="46" r="4.500" fill="#F2C9A2" /><circle cx="77" cy="58" r="4.500" fill="#F2C9A2" />
      <circle cx="43" cy="21" r="14" fill="#F2C9A2" /><path d="M29 19Q31 6 43 6T57 19Q44 12 29 19Z" fill={INK} /><path d="M29 18Q43 11 57 18" stroke="#FFFDF3" strokeWidth="4" fill="none" />
      <path d="M42 22v2M51 22v2M43 28q4 3 8 0" fill="none" strokeWidth="2" />
    </>
  ),
  國: (
    <>
      <path d="M12 12H88V90H12Z" fill="#C9D98A" /><path d="M12 12H88V90H12Z" fill="none" strokeWidth="13" /><path d="M12 12H88V90H12Z" fill="none" stroke="#B9B09C" strokeWidth="8" />
      <path d="M4 4H20V20H4ZM80 4H96V20H80ZM4 82H20V98H4ZM80 82H96V98H80Z" fill="#8F8875" />
      <path d="M22 74Q40 70 57 70" stroke="#E6CFA0" strokeWidth="6" />
      <path d="M27 36H49V60H27Z" fill="#F3E3C3" /><path d="M34 60V46H42V60" fill="#7A4A2A" /><path d="M38 22Q50 24 58 34H18Q26 24 38 22Z" fill="#4C5F6B" />
      <path d="M62 30Q64 58 78 76" fill="none" stroke="#7A4A2A" strokeWidth="4" /><path d="M61 32Q55 22 62 13Q69 22 65 31Z" fill="#DCE6EA" />
      <path d="M66 18L82 26L68 34Z" fill="#D8432B" />{tube('M80 42L58 66', 3, '#E9B43C')}
    </>
  ),
  軍: (
    <>
      {tube('M8 76H92', 4, '#7A4A2A')}
      <ellipse cx="11" cy="76" rx="7" ry="20" fill="#B9793F" /><ellipse cx="89" cy="76" rx="7" ry="20" fill="#B9793F" /><path d="M11 58V94M89 58V94" />
      {tube('M50 12V94', 4, '#7A4A2A')}
      <path d="M27 37H73L68 64H32Z" fill="#A9412F" /><path d="M30 50H70M50 38V63" stroke="#F5C93B" strokeWidth="4" />
      <path d="M32 28H68" stroke="#7A4A2A" strokeWidth="4" />
      <path d="M18 8Q50 0 82 8L90 30Q82 34 78 26Q74 20 68 22H32Q26 20 22 26Q18 34 10 30Z" fill="#D8432B" /><path d="M20 14Q50 7 80 14" stroke="#F5C93B" fill="none" strokeWidth="3" />
    </>
  ),
  韓: (
    <>
      {tube('M28 6V94M12 20H44M8 72H48', 4, '#A9412F')}
      <circle cx="28" cy="47" r="15" fill="#E4572E" /><path d="M16 47H40" stroke="#F5C93B" strokeWidth="3" />
      <circle cx="28" cy="6" r="4" fill="#F5C93B" />
      <path d="M59 26H83V34H59ZM57 40H85V58H57Z" fill="#DAD4C6" /><path d="M55 68H87V90H55Z" fill="#CFC7B4" /><path d="M65 90V74H77V90" fill="#7A4A2A" />
      <path d="M71 12L88 26H54ZM71 28L97 40H45ZM71 56L96 69H46Z" fill="#8F8875" /><path d="M71 3V13" strokeWidth="6" /><circle cx="71" cy="5" r="4" fill="#F5C93B" />
      <path d="M48 93H94" stroke="#A9A294" strokeWidth="6" />
    </>
  ),
  // 6폭
  天: (
    <>
      <path d="M12 20Q4 8 20 6Q30-2 44 4Q60-2 72 5Q92 2 92 14Q92 24 78 22H20Q14 24 12 20Z" fill="#8CC4DA" />
      {tube('M46 60Q38 78 20 89M54 60Q62 78 82 89', 7, '#2F6F8F')}{tube('M42 46L14 44M58 46L86 44', 6, '#F5C93B')}
      <path d="M40 42H60L62 66H38Z" fill="#F5C93B" /><circle cx="50" cy="33" r="12" fill="#F2C9A2" /><path d="M38 32Q40 20 50 20T62 32Q50 26 38 32Z" fill={INK} />
      <path d="M46 34v2M54 34v2M46 39q4 3 8 0" fill="none" strokeWidth="2" /><circle cx="12" cy="44" r="4.500" fill="#F2C9A2" /><circle cx="88" cy="44" r="4.500" fill="#F2C9A2" />
    </>
  ),
  地: (
    <>
      <path d="M2 84Q6 58 22 56Q38 58 42 84Z" fill="#A9753F" /><path d="M14 74h.1M24 68h.1M30 78h.1" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M22 58V30" stroke="#4E9A7B" strokeWidth="4" /><path d="M22 42Q8 44 6 30Q20 28 22 42ZM22 36Q36 38 38 24Q24 22 22 36Z" fill="#8CC9A6" />
      <path d="M44 46H88Q92 78 76 90H56Q42 78 44 46Z" fill="#C8742A" /><path d="M40 40H92V52H40Z" fill="#E4822E" />
      <path d="M62 42V20" stroke="#4E9A7B" strokeWidth="4" /><path d="M62 24Q46 24 46 8Q62 8 62 24ZM62 30Q80 30 82 14Q64 12 62 30Z" fill="#6FB34F" />
      <path d="M52 66q6-5 12 0t12 0" stroke="#F5C93B" fill="none" strokeWidth="3" /><path d="M2 92H98" stroke="#7A4A2A" strokeWidth="6" />
    </>
  ),
  春: (
    <>
      <circle cx="50" cy="77" r="19" fill="#E4572E" /><path d="M24 78H18M76 78H82M28 92l-5 3M72 92l5 3" stroke="#E9B43C" strokeWidth="4" />
      <path d="M48 46Q38 62 8 66Q20 44 48 42ZM52 46Q62 62 92 66Q80 44 52 42Z" fill="#6FB34F" /><path d="M50 48Q26 52 12 40Q34 32 50 44Q66 32 88 40Q74 52 50 48Z" fill="#8CC9A6" />
      <path d="M50 34Q36 38 26 26Q42 22 50 31Q58 22 74 26Q64 38 50 34ZM50 21Q40 24 32 14Q44 10 50 18Q56 10 68 14Q60 24 50 21Z" fill="#B9D66B" />
      <path d="M50 8V56" stroke="#2E6B54" strokeWidth="4" /><circle cx="50" cy="7" r="5" fill="#F4B6C2" />
    </>
  ),
  夏: (
    <>
      {tube('M42 64Q34 76 16 81M56 66Q50 84 32 93M52 68Q66 84 87 91', 6, '#2F6F8F')}
      <path d="M38 56H62L66 74Q50 80 34 74Z" fill="#8CC4DA" />
      <circle cx="50" cy="38" r="19" fill="#F2C9A2" />
      <path d="M33 29H48V36Q40 42 34 36ZM52 29H67L66 36Q60 42 52 36Z" fill={INK} /><path d="M42 47Q50 54 58 47Z" fill="#D8432B" strokeWidth="2" />
      <path d="M30 18Q32 2 50 2T70 18Z" fill="#F0C24B" /><path d="M31 13Q50 8 69 13" stroke="#D8432B" strokeWidth="5" fill="none" /><path d="M8 18Q50 8 92 18Q50 28 8 18Z" fill="#F5C93B" />
    </>
  ),
  秋: (
    <>
      <path d="M28 94Q28 50 28 22Q26 10 12 24" fill="none" stroke="#A97F35" strokeWidth="4" />
      <path d="M28 40Q14 42 6 38Q16 30 28 36ZM28 40Q40 42 48 34Q38 28 28 34ZM28 48Q22 62 6 72Q10 54 28 44ZM28 50Q38 62 46 60Q42 48 28 44Z" fill="#B9D66B" />
      {[[22, 13], [14, 18], [30, 15], [8, 25], [17, 26], [10, 33], [24, 22]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="4" ry="5" fill="#F0C24B" strokeWidth="1.500" />)}
      <path d="M70 6L76 26L92 22L84 40L97 56L78 58L74 72L68 60L50 62L58 46L46 30L62 30Z" fill="#E4572E" />
      <path d="M70 14L70 60Q68 78 46 90M70 50L88 28M69 52L52 36M71 56Q78 74 92 84" fill="none" stroke="#A9412F" strokeWidth="3" />
    </>
  ),
  冬: (
    <>
      <circle cx="50" cy="74" r="23" fill="#FFFFFF" /><circle cx="50" cy="32" r="17" fill="#FFFFFF" />
      <path d="M35 20Q36 6 52 3Q64 8 65 20Q50 13 35 20Z" fill="#2F6F8F" /><path d="M33 22Q50 14 67 22" stroke="#8CC4DA" strokeWidth="6" fill="none" /><circle cx="53" cy="4" r="4.500" fill="#fff" />
      <circle cx="44" cy="30" r="2.500" fill={INK} stroke="none" /><circle cx="56" cy="30" r="2.500" fill={INK} stroke="none" /><path d="M50 33L60 36L50 38Z" fill="#E4822E" strokeWidth="1.500" />
      {tube('M35 43Q50 50 66 42Q52 56 20 66M40 46Q58 54 82 66', 6, '#D8432B')}
      <circle cx="50" cy="67" r="4" fill={INK} /><circle cx="50" cy="83" r="4" fill={INK} />
      <path d="M12 20h.1M88 14h.1M84 40h.1M10 46h.1M92 86h.1M10 88h.1" stroke="#8CC4DA" strokeWidth="7" />
    </>
  ),
  江: (
    <>
      <path d="M12 8Q22 12 27 25Q12 24 12 8ZM6 32Q16 36 21 49Q6 48 6 32ZM30 54Q31 74 12 88Q4 88 6 80Q18 72 30 54Z" fill="#5FA3BF" />
      <path d="M34 66Q46 60 58 66T82 66T98 64V92H34Z" fill="#8CC4DA" /><path d="M42 78q6-4 12 0t12 0t12 0t12 0" stroke="#fff" fill="none" strokeWidth="3" />
      <path d="M59 32H73L77 70H55Z" fill="#A9A294" /><path d="M38 34Q50 34 56 52M94 34Q82 34 76 52" fill="none" stroke="#A9A294" strokeWidth="5" />
      <path d="M34 22H98V34H34Z" fill="#CFC7B4" /><path d="M38 22V12M52 22V12M66 22V12M80 22V12M94 22V12M36 12H96" stroke="#7A4A2A" strokeWidth="3" />
    </>
  ),
  海: (
    <>
      <path d="M12 8Q22 12 27 25Q12 24 12 8ZM6 32Q16 36 21 49Q6 48 6 32ZM30 54Q31 74 12 88Q4 88 6 80Q18 72 30 54Z" fill="#5FA3BF" />
      <path d="M66 14V84" stroke="#7A4A2A" strokeWidth="5" /><path d="M64 4L44 12L64 20Z" fill="#D8432B" />
      <path d="M48 24H86Q92 48 84 72H44Q50 48 48 24Z" fill="#FFFDF3" /><path d="M47 40H88M49 56H88" stroke="#E4822E" strokeWidth="5" />
      <path d="M30 78H98Q94 94 82 94H46Q34 94 30 78Z" fill="#B9793F" /><circle cx="52" cy="86" r="3" fill="#FFF1C4" /><circle cx="64" cy="86" r="3" fill="#FFF1C4" /><circle cx="76" cy="86" r="3" fill="#FFF1C4" />
      <path d="M28 96q6-5 12 0t12 0t12 0t12 0t12 0t12 0" stroke="#2F6F8F" fill="none" strokeWidth="4" />
    </>
  ),
  川: (
    <>
      <path d="M2 95Q2 50 8 30Q16 6 28 14Q40 -2 52 10Q64 -2 76 12Q92 8 94 32Q98 60 98 95Z" fill="#6FB34F" />
      <path d="M22 16Q34 16 32 34Q28 52 32 62Q30 80 20 95H4Q12 78 18 62Q14 48 20 36ZM46 14Q58 12 57 32Q52 48 58 64Q54 82 58 95H41Q46 80 42 62Q46 46 44 32ZM70 16Q82 14 80 34Q80 50 86 62Q86 80 96 95H78Q72 78 72 62Q66 48 70 34Z" fill="#8CC4DA" />
      <path d="M26 24Q24 36 25 46M26 60Q24 76 14 90M51 22Q50 34 50 44M51 58Q48 74 50 90M75 24Q74 36 76 46M79 60Q80 76 86 90" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M36 76h.1M65 84h.1M37 40h.1M64 52h.1" stroke="#4E9A7B" strokeWidth="6" />
    </>
  ),
  林: (
    <>
      <path d="M26 4Q44 4 44 22Q52 32 42 40H10Q0 32 8 22Q8 4 26 4Z" fill="#6FB34F" /><path d="M72 4Q90 4 90 22Q98 32 88 40H56Q46 32 54 22Q54 4 72 4Z" fill="#4E9A7B" />
      {tube('M26 24V92M25 42Q20 60 7 72M28 45L41 57M72 24V92M71 42Q64 60 49 72M74 43Q80 60 94 72', 4.5, '#8A6A4A')}{tube('M9 33H43M53 33H91', 3, '#8A6A4A')}
      <path d="M10 95H90" stroke="#C9D98A" strokeWidth="7" />
    </>
  ),
  // 7폭
  草: (
    <>
      <path d="M36 34Q34 18 18 12Q32 8 38 16Q38 6 34 2Q46 4 46 20Q50 8 62 2Q58 12 58 18Q68 8 84 12Q68 18 64 34Z" fill="#6FB34F" />
      {tube('M12 75L44 73M88 75L56 73', 6, '#F5C93B')}{tube('M43 88V94M57 88V94', 6, '#2F6F8F')}<path d="M40 64H60L65 88H35Z" fill="#F5C93B" />
      <circle cx="50" cy="48" r="20" fill="#C9D98A" /><circle cx="42" cy="46" r="2.500" fill={INK} stroke="none" /><circle cx="58" cy="46" r="2.500" fill={INK} stroke="none" /><path d="M43 54q7 6 14 0" fill="none" />
      <path d="M34 54h4M62 54h4" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  花: (
    <>
      <path d="M33 26Q30 60 32 95M69 26Q58 64 66 95" fill="none" stroke="#4E9A7B" strokeWidth="5" />
      <path d="M32 72Q22 54 4 76Q20 88 32 72ZM62 62Q74 40 94 44Q88 66 62 66ZM66 92Q84 98 96 70Q74 68 66 86Z" fill="#6FB34F" />
      {[0, 72, 144, 216, 288].map((a) => <g key={a}><path d="M33 20C22 14 24 2 33 2S44 14 33 20Z" fill="#D98BA0" transform={`rotate(${a} 33 20)`} /><path d="M69 18C58 12 60 0 69 0S80 12 69 18Z" fill="#E4572E" transform={`rotate(${a} 69 18)`} /></g>)}
      <circle cx="33" cy="20" r="6" fill="#F5C93B" /><circle cx="69" cy="18" r="6" fill="#F5C93B" />
    </>
  ),
  植: (
    <>
      <path d="M26 6Q44 6 44 24Q54 34 42 42H10Q-2 34 8 24Q8 6 26 6Z" fill="#6FB34F" />
      {tube('M26 28V92M25 44Q20 60 7 72M28 48L42 59M10 36H42', 4, '#8A6A4A')}
      <path d="M68 40V10" stroke="#4E9A7B" strokeWidth="4" /><path d="M68 28Q50 32 46 18Q62 14 68 24ZM68 28Q86 32 90 18Q74 14 68 24ZM68 14Q60 8 68 1Q76 8 68 14Z" fill="#8CC9A6" />
      <path d="M50 38H86V84H50Z" fill="#C98F55" /><path d="M50 50H86M50 61H86M50 72H86" stroke="#7A4A2A" /><path d="M46 36H90V44H46Z" fill="#B9793F" />
      <path d="M42 89H96" stroke="#A9753F" strokeWidth="7" />
    </>
  ),
  農: (
    <>
      <path d="M42 14Q34 8 38 1Q44 3 43 10Q50 -2 52 6Q50 12 44 14ZM58 14Q50 10 52 2Q58 2 58 10Q66 0 68 7Q64 13 60 14Z" fill="#6FB34F" />
      {tube('M42 68Q34 78 16 91M56 68Q68 84 88 92', 6, '#8A7560')}{tube('M42 62L20 68M58 62L80 67', 6, '#8CC9A6')}
      <path d="M40 58H60L64 78H36Z" fill="#8CC9A6" /><circle cx="50" cy="51" r="11" fill="#F2C9A2" /><path d="M46 52v2M54 52v2M47 57q3 2 6 0" fill="none" strokeWidth="2" /><circle cx="19" cy="68" r="4.500" fill="#F2C9A2" /><circle cx="81" cy="67" r="4.500" fill="#F2C9A2" />
      <path d="M24 12H76L69 38H31Z" fill="#C98F55" /><path d="M28 25H72M42 13L44 37M58 13L56 37" stroke="#7A4A2A" /><path d="M25 43Q50 34 75 43Q50 50 25 43Z" fill="#F5C93B" />
    </>
  ),
  村: (
    <>
      <path d="M26 6Q44 6 44 24Q54 34 42 42H10Q-2 34 8 24Q8 6 26 6Z" fill="#6FB34F" />
      {tube('M26 28V92M25 44Q20 60 7 72M28 48L42 59M10 36H42', 4, '#8A6A4A')}
      {tube('M74 8V92', 5, '#7A4A2A')}<path d="M46 18H86L97 28L86 38H46Z" fill="#E9B43C" /><path d="M54 28H82" stroke="#7A4A2A" />
      <path d="M56 38V46" /><path d="M48 46H64Q69 56 64 66H48Q43 56 48 46Z" fill="#E4572E" /><path d="M53 48q-3 8 0 16M59 48q3 8 0 16" fill="none" stroke="#F5C93B" /><path d="M50 67h12M56 68v6" />
      <path d="M62 93H88" stroke="#4E9A7B" strokeWidth="6" />
    </>
  ),
  里: (
    <>
      <path d="M50 56V90" stroke="#7A4A2A" strokeWidth="6" /><path d="M4 96Q20 84 36 84H64Q80 84 96 96Z" fill="#A9753F" /><path d="M24 74Q50 62 76 74Q50 82 24 74Z" fill="#C98F55" />
      <path d="M18 8H82V56H18Z" fill="#B9D66B" /><path d="M50 8H82V32H50ZM18 32H50V56H18Z" fill="#E9B43C" /><path d="M18 8H82V56H18ZM18 32H82M50 8V56" fill="none" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M28 24v-6M34 26v-8M40 24v-6M60 48v-6M66 50v-8M72 48v-6" stroke="#4E9A7B" strokeWidth="3" /><path d="M58 20h16M26 44h16M58 25h16M26 49h16" stroke="#A97F35" />
    </>
  ),
  邑: (
    <>
      <path d="M24 44Q18 70 28 88Q58 98 88 88L93 68" fill="none" strokeWidth="13" /><path d="M24 44Q18 70 28 88Q58 98 88 88L93 68" fill="none" stroke="#F1E2C0" strokeWidth="8" />
      <path d="M26 44H76V68H26Z" fill="#CFC7B4" /><path d="M49 45V67M26 56H76" stroke="#8F8875" /><path d="M20 40H82V48H20Z" fill="#4C5F6B" /><path d="M33 68V60Q38 54 43 60V68M57 68V60Q62 54 67 60V68" fill="#7A4A2A" />
      <path d="M33 18H62V38H33Z" fill="#F3E3C3" /><path d="M42 38V28H53V38" fill="#A9412F" /><path d="M47 6Q56 14 72 18H22Q38 14 47 6Z" fill="#4C5F6B" /><path d="M47 7V1L60 4L47 8" fill="#D8432B" />
    </>
  ),
  洞: (
    <>
      <path d="M12 8Q22 12 27 25Q12 24 12 8ZM6 32Q16 36 21 49Q6 48 6 32ZM30 54Q31 74 12 88Q4 88 6 80Q18 72 30 54Z" fill="#5FA3BF" />
      <path d="M33 94Q32 40 44 22Q54 4 66 5Q82 6 90 24Q99 44 98 94Z" fill="#A9A294" /><path d="M45 94Q42 50 52 34Q66 20 80 34Q90 52 87 94Z" fill="#3A4750" />
      <path d="M54 32L58 44L62 28M70 28L73 42L78 33" fill="#A9A294" /><path d="M50 58H81V84H50Z" fill="#C98F55" /><path d="M50 68H81" stroke="#7A4A2A" /><path d="M49 58Q65 46 82 58Z" fill="#B9793F" /><circle cx="65" cy="69" r="4" fill="#F5C93B" />
      <path d="M40 60q4 6 0 12M94 56q-4 8 0 14" fill="none" stroke="#7F7869" />
    </>
  ),
  然: (
    <>
      <path d="M12 96Q4 84 20 70Q24 80 22 96ZM34 96Q28 84 38 70Q48 82 46 96ZM54 96Q52 82 60 70Q70 82 66 96ZM78 96Q74 82 78 70Q96 82 90 96Z" fill="#E4572E" /><path d="M14 95Q13 88 18 82Q20 90 19 95ZM37 95Q35 88 39 82Q43 90 42 95ZM57 95Q56 88 60 82Q64 90 62 95ZM82 95Q79 88 81 82Q88 90 86 95Z" fill="#F5C93B" stroke="none" />
      <path d="M36 6Q48 18 38 40Q26 62 12 64Q4 56 12 34Q22 10 36 6Z" fill="#8F4A6B" /><path d="M26 22L35 30M18 38L27 46" stroke="#F5C93B" strokeWidth="4" />
      {tube('M62 50Q58 58 46 64M70 50Q78 58 91 64', 5, '#2F6F8F')}{tube('M60 38L48 37M74 38L88 35', 5, '#8CC4DA')}<path d="M57 34H76L79 52H55Z" fill="#8CC4DA" />
      <circle cx="67" cy="23" r="12" fill="#F2C9A2" /><path d="M55 21Q56 10 67 10T79 21Q67 15 55 21Z" fill={INK} /><path d="M76 13L86 9L88 20L79 20Z" fill="#D8432B" /><path d="M63 24v2M71 24v2M64 30q3 2 6 0" fill="none" strokeWidth="2" />
    </>
  ),
  活: (
    <>
      <path d="M12 8Q22 12 27 25Q12 24 12 8ZM6 32Q16 36 21 49Q6 48 6 32ZM30 54Q31 74 12 88Q4 88 6 80Q18 72 30 54Z" fill="#5FA3BF" />
      <path d="M64 56Q62 40 50 44Q38 48 36 38Q46 30 56 34Q46 26 48 18Q58 16 63 28Q64 12 76 6Q80 18 70 30Q82 28 94 38Q90 48 78 44Q66 40 66 56Z" fill="#8CC4DA" />
      <path d="M36 74Q38 58 64 56Q90 58 90 74Q90 94 64 95Q38 94 36 74Z" fill="#2F6F8F" /><path d="M38 80Q64 88 89 80Q84 94 64 95Q44 94 38 80Z" fill="#FFFDF3" />
      <circle cx="50" cy="72" r="3" fill="#fff" /><circle cx="76" cy="72" r="3" fill="#fff" /><path d="M58 77q6 4 11 0" fill="none" stroke="#fff" />
    </>
  ),
  // 8폭
  口: (
    <>
      <circle cx="50" cy="50" r="46" fill="#F2C9A2" /><path d="M5 42Q8 4 50 4T95 42Q80 18 50 17T5 42Z" fill={INK} />
      <circle cx="32" cy="29" r="3.500" fill={INK} stroke="none" /><circle cx="68" cy="29" r="3.500" fill={INK} stroke="none" /><path d="M14 46h6M80 46h6" stroke="#E4822E" strokeWidth="6" />
      <path d="M26 42H74L71 84H30Z" fill="#8E2B22" /><path d="M32 43H68V51H32Z" fill="#fff" /><path d="M31 83Q36 66 50 68T70 83Z" fill="#E98A8A" />
    </>
  ),
  手: (
    <>
      {tube('M50 66L49 15M46 66L29 27M56 66L73 25M44 70L11 51M58 70L90 48', 11, '#F2C9A2')}
      <path d="M36 58Q50 50 65 58L64 78H38Z" fill="#F2C9A2" stroke="none" /><path d="M42 66Q50 72 60 65" fill="none" />
      <path d="M36 78H66L70 96H32Z" fill="#5FA3BF" /><path d="M34 85H68" stroke="#fff" strokeWidth="4" />
    </>
  ),
  足: (
    <>
      {tube('M50 74L31 62L14 88', 9, '#2F6F8F')}{tube('M52 74L66 82L88 86', 9, '#2F6F8F')}{tube('M52 52L78 52M50 52L34 46', 7, '#F2C9A2')}
      <path d="M43 40H60L62 76H42Z" fill="#E4822E" /><path d="M31 12Q48 6 67 12L64 38Q48 44 35 38Z" fill="#F2C9A2" /><path d="M29 22Q30 4 50 4T69 20Q50 12 29 22Z" fill={INK} />
      <path d="M42 24v3M56 24v3M44 32q5 4 10 0" fill="none" /><path d="M4 86L16 82L22 92Q14 98 4 94ZM80 80L96 82Q98 92 92 94H78Z" fill="#D8432B" />
    </>
  ),
  面: (
    <>
      <path d="M14 38H86L81 90Q50 96 19 90Z" fill="#C98F55" /><path d="M6 20Q50 6 94 20Q50 28 6 20Z" fill="#4C5F6B" /><path d="M30 14Q32 2 50 2T70 14Q50 10 30 14Z" fill="#4C5F6B" /><path d="M28 22Q30 36 24 38H76Q70 36 72 22" fill="#7A4A2A" />
      <path d="M40 40H61V70Q50 76 40 70Z" fill="#DDA76E" /><path d="M22 54Q30 46 37 54M63 54Q70 46 78 54" fill="none" strokeWidth="4" /><circle cx="29" cy="68" r="5" fill="#D8432B" stroke="none" /><circle cx="71" cy="68" r="5" fill="#D8432B" stroke="none" />
      <path d="M36 78Q50 74 64 78Q50 90 36 78Z" fill="#8E2B22" />
    </>
  ),
  心: (
    <>
      <path d="M50 86Q20 62 24 42Q30 26 50 40Q70 26 76 42Q80 62 50 86Z" fill="#E4572E" /><path d="M32 44Q34 38 40 40" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M42 54v3M58 54v3M43 63q7 6 14 0" fill="none" />
      <path d="M22 38Q24 56 8 70Q6 52 22 38ZM40 10Q56 12 58 30Q42 28 40 10ZM80 24Q94 30 93 48Q80 42 80 24Z" fill="#F5C93B" />
    </>
  ),
  力: (
    <>
      {tube('M44 52Q34 74 16 90M42 60Q50 78 44 93', 9, '#2F6F8F')}
      {tube('M20 36L46 36L76 36Q78 56 66 72L52 72', 10, '#F2C9A2')}
      <path d="M35 32H60L55 64H34Z" fill="#D8432B" /><circle cx="47" cy="19" r="14" fill="#F2C9A2" /><path d="M33 17Q34 4 47 4T61 17Q47 10 33 17Z" fill={INK} /><path d="M33 14Q47 8 61 14" stroke="#F5C93B" strokeWidth="4" fill="none" />
      <path d="M42 20v2M52 20v2M43 26q4 3 8 0" fill="none" /><path d="M6 24H14V48H6ZM24 24H32V48H24Z" fill="#6E7780" /><path d="M14 36h10" strokeWidth="5" />
    </>
  ),
  氣: (
    <>
      {tube('M36 6Q32 22 17 31M36 15Q54 18 72 10M34 27Q48 30 64 23', 6, '#CFE4EC')}{tube('M22 39Q46 34 64 38Q68 62 80 84Q90 92 94 76', 7, '#8CC4DA')}
      <path d="M14 62Q18 44 38 44T62 62Z" fill="#FFFFFF" /><path d="M28 54h4M40 50h4M46 57h4M34 59h3" stroke="#CDBE9C" />
      <path d="M6 62H70Q68 88 52 93H24Q8 88 6 62Z" fill="#B9793F" /><path d="M10 72Q38 78 66 72" stroke="#F5C93B" strokeWidth="4" fill="none" />
    </>
  ),
  命: (
    <>
      <path d="M49 6L95 46L84 48V94H16V48L5 46Z" fill="#F3E3C3" /><path d="M49 4L96 46Q72 44 49 30Q28 44 4 46Z" fill="#D8432B" /><path d="M36 36H63" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M18 50H43L40 78H22Z" fill="#E9B43C" /><path d="M19 58H42M21 70H41" stroke="#7A4A2A" /><path d="M56 46V95" stroke="#7A4A2A" strokeWidth="5" /><path d="M57 48H80L74 58L79 69H57Z" fill="#2F6F8F" />
    </>
  ),
  老: (
    <>
      {tube('M76 10L12 84', 5, '#7A4A2A')}<path d="M36 40H58L82 90H38Z" fill="#8F9AA0" />
      {tube('M12 46L48 44M52 44L88 42', 8, '#A9B2B8')}{tube('M74 58L50 65', 7, '#A9B2B8')}
      <circle cx="46" cy="24" r="15" fill="#F2C9A2" /><path d="M30 24Q30 6 46 5T62 24Q56 14 46 14T30 24Z" fill="#F4F1E8" /><path d="M36 32Q46 28 56 32L46 52Z" fill="#F4F1E8" /><path d="M41 23v2M51 23v2" />
      <path d="M36 92h12M70 92h14" strokeWidth="6" />
    </>
  ),
  少: (
    <>
      <ellipse cx="50" cy="26" rx="8" ry="19" fill="#FFFFFF" /><ellipse cx="21" cy="35" rx="6" ry="12" fill="#FFFFFF" transform="rotate(28 21 35)" /><ellipse cx="79" cy="34" rx="6" ry="12" fill="#FFFFFF" transform="rotate(-30 79 34)" />
      {tube('M50 73L12 92', 7, '#A9B2B8')}<path d="M44 68Q60 46 84 48Q90 60 74 72Q58 82 44 78Z" fill="#A9B2B8" /><path d="M54 68Q64 56 80 54Q80 62 70 68Q62 73 54 68Z" fill="#8B959D" />
      <ellipse cx="66" cy="62" rx="3" ry="6" fill="#fff" transform="rotate(50 66 62)" />
    </>
  ),
  // 9폭
  上: (
    <>
      <path d="M2 96Q8 78 30 78H70Q92 78 98 96Z" fill="#6FB34F" /><path d="M47 14V80" stroke="#7A4A2A" strokeWidth="6" /><circle cx="47" cy="10" r="6" fill="#F5C93B" />
      <path d="M50 24Q66 32 84 24L78 38L86 52Q66 58 50 50Z" fill="#D8432B" /><path d="M60 46V34L54 38M60 34L67 38" fill="none" stroke="#fff" strokeWidth="4" />
      <path d="M16 78l3-9l3 9M76 80l3-9l3 9" fill="none" stroke="#4E9A7B" strokeWidth="3" />
    </>
  ),
  下: (
    <>
      <path d="M2 18H98V97H2Z" fill="#B98552" /><path d="M2 14H98V24H2Z" fill="#6FB34F" />
      <path d="M48 20Q36 14 34 3Q46 4 50 14Q52 4 64 2Q64 14 52 20Z" fill="#4E9A7B" /><path d="M38 24Q50 18 62 24Q60 62 50 95Q40 62 38 24Z" fill="#E4822E" /><path d="M42 38h8M52 50h6M46 62h6" stroke="#A9572A" />
      {tube('M60 37Q72 36 72 45T82 53', 6, '#F2A9A0')}<circle cx="82" cy="51" r="1.500" fill={INK} /><path d="M16 44h.1M22 72h.1M78 78h.1M30 88h.1" stroke="#7A4A2A" strokeWidth="6" />
    </>
  ),
  左: (
    <>
      {tube('M42 48Q34 68 12 87', 10, '#2F6F8F')}{tube('M18 34L78 32', 8, '#F2C9A2')}<path d="M34 28H58L54 58H32Z" fill="#8CC9A6" />
      <circle cx="46" cy="17" r="13" fill="#F2C9A2" /><path d="M33 15Q34 3 46 3T59 15Q46 9 33 15Z" fill={INK} /><path d="M41 18v2M51 18v2M42 24q4 3 8 0" fill="none" />
      <path d="M40 50H78V61H67V76H88V89H32V76H51V61H40Z" fill="#8B959D" /><path d="M16 40l-6-6l6-6" fill="none" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  右: (
    <>
      {tube('M42 48Q34 68 12 87', 10, '#2F6F8F')}{tube('M14 35L84 32', 8, '#F2C9A2')}<path d="M34 28H58L54 58H32Z" fill="#F5C93B" />
      <circle cx="46" cy="17" r="13" fill="#F2C9A2" /><path d="M33 15Q34 3 46 3T59 15Q46 9 33 15Z" fill={INK} /><path d="M41 18v2M51 18v2M42 24q4 3 8 0" fill="none" />
      <path d="M40 56H84L78 86H46Z" fill="#E4572E" /><path d="M44 66H81" stroke="#F5C93B" strokeWidth="4" /><path d="M42 56Q48 44 56 50Q62 42 70 49Q78 44 82 56Z" fill="#fff" /><path d="M86 40l6-6l-6-6" fill="none" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  前: (
    <>
      <path d="M12 30H88V93H12Z" fill="#F3E3C3" /><path d="M4 32L14 19H86L96 32Q50 38 4 32Z" fill="#2F6F8F" />
      <path d="M41 20L33 4M58 20L67 4" stroke="#7A4A2A" strokeWidth="4" /><path d="M33 4L20 8L36 14ZM67 4L80 8L64 14Z" fill="#D8432B" />
      <path d="M20 40H52V84H20Z" fill="#8CC4DA" /><path d="M20 54H52M20 69H52" stroke="#7A4A2A" strokeWidth="4" /><path d="M20 40H52V84H20Z" fill="none" stroke="#7A4A2A" strokeWidth="4" />
      <path d="M60 40H82V93H60Z" fill="#B9793F" /><path d="M60 40H66V72H60Z" fill="#E9B43C" /><circle cx="76" cy="66" r="2.500" fill="#F5C93B" />
    </>
  ),
  後: (
    <>
      {tube('M28 44Q20 52 9 61M26 46V88', 7, '#4C5F6B')}<path d="M18 30H34L32 60H20Z" fill="#8F9AA0" /><circle cx="26" cy="21" r="10" fill="#F2C9A2" /><path d="M14 20Q16 6 30 8T38 20Q26 16 14 20Z" fill="#7A4A2A" />
      {tube('M58 60L66 64L56 78L40 90M60 60L72 78L91 88', 7, '#2F6F8F')}{tube('M58 48Q50 60 39 68M70 40L82 47', 6, '#F2C9A2')}
      <path d="M52 34H74L72 62H52Z" fill="#E4822E" /><path d="M72 36H84V56H72Z" fill="#6FB34F" /><circle cx="62" cy="22" r="13" fill="#F2C9A2" /><path d="M49 20Q50 7 62 7T75 20Q62 14 49 20Z" fill={INK} /><path d="M56 23v2M65 23v2M57 29q4 3 7 0" fill="none" />
    </>
  ),
  內: (
    <>
      <path d="M8 24H92V95H8Z" fill="#C98F55" /><path d="M18 32H82V95H18Z" fill="#FFE59A" /><path d="M2 26L16 8H84L98 26Z" fill="#4C5F6B" />
      {tube('M48 56L31 84M51 56L68 84', 9, '#2F6F8F')}<path d="M38 44H61L58 64H41Z" fill="#D8432B" />{tube('M38 48L28 58M61 48L70 58', 6, '#F2C9A2')}
      <circle cx="49" cy="35" r="12" fill="#F2C9A2" /><path d="M37 34Q38 22 49 22T61 34Z" fill={INK} />
    </>
  ),
  間: (
    <>
      <path d="M4 4H96V96H4Z" fill="#8CC4DA" /><path d="M36 48L20 96H80L64 48Z" fill="#FFF1C4" stroke="none" />
      <circle cx="50" cy="66" r="15" fill="#F5C93B" /><path d="M50 46V42M31 66H26M69 66h5M36 52l-4-4M64 52l4-4" stroke="#E4822E" strokeWidth="4" />
      <path d="M8 6H24V94H8ZM76 6H92V94H76Z" fill="#B9793F" /><path d="M8 8H42V42H8ZM58 8H92V42H58Z" fill="#C98F55" /><path d="M13 14H37V22H13ZM13 29H37V37H13ZM63 14H87V22H63ZM63 29H87V37H63Z" fill="#FFF1C4" />
      <circle cx="19" cy="60" r="3" fill="#E9B43C" /><circle cx="81" cy="60" r="3" fill="#E9B43C" />
    </>
  ),
  方: (
    <>
      {tube('M44 56Q36 74 17 88', 9, '#2F6F8F')}{tube('M52 52L68 54Q70 74 52 82', 9, '#2F6F8F')}{tube('M9 37L46 36M54 36L91 34', 8, '#8CC9A6')}
      <path d="M38 32H62L60 60H38Z" fill="#8CC9A6" /><circle cx="49" cy="18" r="13" fill="#F2C9A2" /><path d="M36 17Q38 4 49 4T62 17Q49 10 36 17Z" fill={INK} /><path d="M44 19v2M54 19v2M45 25q4 3 8 0" fill="none" />
      <circle cx="8" cy="37" r="5" fill="#F2C9A2" /><circle cx="92" cy="34" r="5" fill="#F2C9A2" /><path d="M74 58H96V82H74Z" fill="#E9B43C" /><path d="M85 58V82M74 70H96" />
    </>
  ),
  平: (
    <>
      <path d="M30 94H70L62 84H38Z" fill="#7A4A2A" />{tube('M50 14V86', 6, '#B9793F')}{tube('M28 13H72', 5, '#B9793F')}{tube('M9 52H91', 5, '#7A4A2A')}
      <path d="M8 45H42V50H8ZM58 45H92V50H58Z" fill="#E9B43C" />
      <path d="M25 44Q12 42 14 31Q17 23 25 27Q33 23 36 31Q38 42 25 44ZM75 44Q62 42 64 31Q67 23 75 27Q83 23 86 31Q88 42 75 44Z" fill="#E4572E" /><path d="M25 27Q24 21 29 18M75 27Q74 21 79 18" fill="none" stroke="#4E9A7B" strokeWidth="4" />
    </>
  ),
  // 10폭
  時: (
    <>
      <path d="M4 14H40V82H4Z" fill="#B9793F" /><path d="M10 20H34V76H10Z" fill="#8CC4DA" /><path d="M10 47H34" stroke="#7A4A2A" strokeWidth="4" /><circle cx="22" cy="33" r="8" fill="#F5C93B" />
      <path d="M50 38H86V95H50Z" fill="#C98F55" /><path d="M42 40Q56 36 58 16H78Q80 36 96 40Z" fill="#D8432B" /><path d="M67 16V3" stroke="#7A4A2A" strokeWidth="4" /><path d="M48 22H86" stroke="#7A4A2A" strokeWidth="4" />
      <circle cx="68" cy="62" r="16" fill="#FFFDF3" /><path d="M68 62L74 48M68 62L58 66" strokeWidth="4" /><path d="M68 49v2M81 62h-2M68 75v-2M55 62h2" strokeWidth="2.500" /><path d="M58 95V84Q68 78 78 84V95" fill="#7A4A2A" />
    </>
  ),
  午: (
    <>
      <path d="M12 54H88Q86 74 70 80L74 95H26L30 80Q14 74 12 54Z" fill="#A9753F" /><ellipse cx="50" cy="54" rx="40" ry="8" fill="#C98F55" /><ellipse cx="50" cy="54" rx="30" ry="5" fill="#FFFDF3" />
      {tube('M50 12V52', 9, '#E9B43C')}<path d="M42 40H60L58 56H44Z" fill="#E9B43C" />{tube('M34 23L76 22', 6, '#7A4A2A')}
      <path d="M40 5Q42 24 24 36Q22 18 40 5Z" fill="#D8432B" /><path d="M24 76Q50 84 76 76" fill="none" stroke="#7A4A2A" />
    </>
  ),
  夕: (
    <>
      <path d="M44 4Q88 12 82 50Q74 88 14 96Q56 76 56 46Q56 22 44 4Z" fill="#F5C93B" /><path d="M66 34v3M76 36v3M68 46q5 4 9 0" fill="none" />
      <path d="M44 38L47 45L54 46L49 51L51 58L44 54L37 58L39 51L34 46L41 45Z" fill="#FFF1C4" /><path d="M20 20h.1M24 72h.1M10 50h.1M92 78h.1" stroke="#8CC4DA" strokeWidth="7" />
    </>
  ),
  每: (
    <>
      <path d="M22 26Q20 4 50 4T78 26Q78 38 70 38H30Q22 38 22 26Z" fill={INK} /><circle cx="50" cy="24" r="14" fill="#F2C9A2" /><path d="M36 22Q42 12 50 12T64 22Q56 16 50 16T36 22Z" fill={INK} /><path d="M45 25v2M55 25v2M46 31q4 3 8 0" fill="none" />
      {tube('M34 11L80 10', 4, '#E9B43C')}<circle cx="82" cy="10" r="5" fill="#D8432B" /><path d="M36 4Q36 20 20 28Q18 12 36 4Z" fill="#D98BA0" />
      {tube('M8 58L36 50M64 50L92 57', 7, '#F5C93B')}<path d="M34 40H68L74 94H24Z" fill="#D8432B" /><path d="M34 40H68L70 58H31Z" fill="#F5C93B" /><circle cx="50" cy="47" r="3" fill="#D8432B" /><circle cx="49" cy="68" r="3" fill="#F5C93B" /><path d="M36 64L32 92M62 64L66 92" stroke="#A9412F" />
    </>
  ),
  世: (
    <>
      <path d="M25 50V20M47 50V14M69 50V16" stroke="#4E9A7B" strokeWidth="5" />
      <path d="M25 32Q10 32 8 18Q22 16 25 28ZM47 26Q32 24 32 10Q46 10 47 22ZM47 30Q60 28 60 14Q48 14 47 26ZM69 28Q84 28 88 12Q72 10 69 24Z" fill="#6FB34F" /><path d="M25 14Q18 8 25 2Q32 8 25 14ZM69 12Q62 6 69 1Q76 6 69 12Z" fill="#8CC9A6" />
      <path d="M12 48H88L80 90H20Z" fill="#E4822E" /><path d="M6 42H94V54H6Z" fill="#E9B43C" /><path d="M28 68q8-6 15 0t15 0t14 0" fill="none" stroke="#FFF1C4" strokeWidth="4" />
    </>
  ),
  來: (
    <>
      <path d="M49 94V20" stroke="#A97F35" strokeWidth="5" /><path d="M48 58Q36 78 8 86Q18 60 46 50ZM52 58Q68 78 94 84Q80 60 53 50Z" fill="#B9D66B" />
      <path d="M48 24Q30 22 24 40M52 24Q66 20 74 38" fill="none" stroke="#A97F35" strokeWidth="4" />
      {[[49, 8], [43, 16], [56, 16], [43, 27], [56, 27], [24, 34], [17, 43], [28, 45], [20, 54], [32, 53], [74, 33], [66, 42], [78, 44], [70, 52], [84, 53]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="5" ry="6.500" fill="#F0C24B" />)}
      <path d="M49 3V-1M40 8L36 3M58 8L62 3" stroke="#A97F35" />
    </>
  ),
  百: (
    <>
      <path d="M20 34Q30 34 34 24H66Q70 34 80 34Q84 60 78 94H22Q16 60 20 34Z" fill="#DCEFF4" /><path d="M20 48H80Q82 72 78 94H22Q18 72 20 48Z" fill="#F6D9DE" stroke="none" />
      {[[30, 84, 0], [43, 85, 1], [57, 84, 2], [70, 85, 3], [35, 72, 2], [50, 73, 3], [65, 72, 0], [29, 60, 3], [43, 60, 0], [57, 61, 1], [71, 60, 2], [36, 49, 1], [64, 49, 3], [50, 49, 2]].map(([x, y, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6.500" fill={['#D8432B', '#F5C93B', '#6FB34F', '#8CC4DA'][c]} />)}
      <path d="M20 34Q30 34 34 24H66Q70 34 80 34Q84 60 78 94H22Q16 60 20 34Z" fill="none" /><path d="M24 8H76V24H24Z" fill="#E4572E" /><path d="M24 15H76" stroke="#F5C93B" strokeWidth="4" />
    </>
  ),
  千: (
    <>
      {tube('M50 62V92', 9, '#7A4A2A')}<path d="M36 40H65L70 72Q50 80 31 72Z" fill="#8CC9A6" />{tube('M10 50L42 46M58 46L90 48', 8, '#8CC9A6')}
      <circle cx="8" cy="50" r="5" fill="#F2C9A2" /><circle cx="92" cy="48" r="5" fill="#F2C9A2" /><circle cx="50" cy="30" r="13" fill="#F2C9A2" /><path d="M45 31v2M55 31v2M46 37q4 3 8 0" fill="none" />
      <path d="M20 26Q48 8 80 8Q60 28 20 26Z" fill="#4C5F6B" /><path d="M36 18Q34 4 48 2Q60 0 62 10Q50 12 36 18Z" fill="#4C5F6B" /><path d="M50 46L46 68M40 94h22" stroke="#fff" /><path d="M38 94H64" strokeWidth="6" />
    </>
  ),
  數: (
    <>
      <path d="M31 14V4" stroke="#7A4A2A" strokeWidth="4" /><path d="M12 14H50V40H12ZM12 42H50V64H12Z" fill="#C98F55" /><path d="M12 28H50M31 14V64" stroke="#7A4A2A" strokeWidth="3" />
      {[[21, 21, 0], [41, 21, 1], [21, 34, 2], [41, 34, 3], [21, 53, 1], [41, 53, 0]].map(([x, y, c]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.500" fill={['#D8432B', '#F5C93B', '#6FB34F', '#8CC4DA'][c]} />)}
      {tube('M44 72L12 92M20 72L50 92', 4, '#7A4A2A')}<path d="M4 66H58V75H4Z" fill="#B9793F" />
      {tube('M78 58L72 74L60 90M76 58L84 74L94 88', 6, '#2F6F8F')}<path d="M66 32H84L82 62H66Z" fill="#D8432B" />{tube('M68 40L60 44M80 40L94 34', 5, '#F2C9A2')}<path d="M62 46L54 24" stroke="#7A4A2A" strokeWidth="4" />
      <circle cx="74" cy="20" r="12" fill="#F2C9A2" /><path d="M62 18Q63 6 74 6T86 18Q74 12 62 18Z" fill={INK} /><path d="M69 21v2M78 21v2M70 27q3 2 7 0" fill="none" />
    </>
  ),
  算: (
    <>
      <path d="M34 2Q36 16 16 26Q16 8 34 2ZM32 14Q46 6 56 13Q46 20 32 14ZM36 15Q48 18 46 28Q36 26 36 15ZM64 2Q66 16 46 26Q46 8 64 2ZM62 14Q76 6 88 13Q76 20 62 14ZM66 15Q78 18 76 28Q66 26 66 15Z" fill="#6FB34F" />
      <path d="M22 28H78V64H22Z" fill="#7A4A2A" /><path d="M29 34H71V58H29Z" fill="#F3E3C3" /><path d="M29 41H71M29 50H71M29 58H71" stroke="#A97F35" />
      {[[36, 41], [44, 41], [64, 41], [36, 50], [56, 50], [64, 50], [44, 58], [52, 58]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="4" ry="3" fill="#D8432B" strokeWidth="1.500" />)}
      {tube('M34 72L24 94M68 72V94', 5, '#B9793F')}<path d="M4 64H96V73H4Z" fill="#C98F55" />
    </>
  ),
  // 11폭
  家: (
    <>
      <path d="M44 14V2H56V14" fill="#A9753F" /><path d="M4 42L18 18Q50 8 82 18L96 42Q50 26 4 42Z" fill="#4C5F6B" /><path d="M34 16L28 30M50 13V27M66 16L72 30" stroke="#8CA3AE" />
      {tube('M36 78V92M48 80V92M66 80V92M76 74V90', 6, '#E9A6A0')}<path d="M24 60Q28 42 54 42T86 62Q84 84 54 84T24 60Z" fill="#F2B6B0" /><path d="M86 58Q96 58 92 68Q88 70 88 64" fill="none" strokeWidth="3" />
      <path d="M30 48L28 36L40 42Z" fill="#E9A6A0" /><ellipse cx="28" cy="66" rx="10" ry="8" fill="#E9A6A0" /><path d="M25 66h.1M31 66h.1" strokeWidth="4" /><path d="M36 56v2" strokeWidth="4" />
      <path d="M6 95H94" stroke="#C9D98A" strokeWidth="6" />
    </>
  ),
  男: (
    <>
      {tube('M44 72Q38 82 18 92M50 74Q58 82 58 90', 8, '#2F6F8F')}{tube('M36 60L20 60L28 42M62 60L78 58L74 42', 7, '#F2C9A2')}<path d="M36 56H64L60 80H38Z" fill="#E4822E" />
      <circle cx="50" cy="50" r="12" fill="#F2C9A2" /><path d="M45 50v2M55 50v2M46 55q4 3 8 0" fill="none" />
      <path d="M22 4H78V44H22Z" fill="#B9D66B" /><path d="M50 4H78V25H50ZM22 25H50V44H22Z" fill="#C98F55" /><path d="M22 4H78V44H22ZM22 25H78M50 4V44" fill="none" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M31 19v-6M40 19v-6M59 39v-6M68 39v-6" stroke="#4E9A7B" strokeWidth="3" /><path d="M56 12h16M56 18h16M28 32h16M28 38h16" stroke="#8A5A34" />
    </>
  ),
  子: (
    <>
      {tube('M42 52L10 53M60 51L90 51', 8, '#F2C9A2')}<path d="M36 40H66Q74 60 66 80Q60 96 44 92Q32 86 36 68Q32 54 36 40Z" fill="#F5C93B" /><path d="M36 56Q50 66 70 58M36 74Q50 84 68 76" fill="none" stroke="#E4822E" strokeWidth="4" />
      <circle cx="50" cy="24" r="21" fill="#F2C9A2" /><path d="M50 4Q44 10 52 12Q58 12 55 8" fill="none" strokeWidth="4" /><path d="M42 24v3M58 24v3M44 32q6 5 12 0" fill="none" /><path d="M35 31h4M61 31h4" stroke="#E4822E" strokeWidth="5" />
    </>
  ),
  祖: (
    <>
      {tube('M26 40V88', 5, '#7A4A2A')}{tube('M14 50L6 72M34 50L44 70', 5, '#B9793F')}<path d="M2 32H48V42H2Z" fill="#B9793F" /><path d="M14 32Q12 18 25 20Q38 18 36 32Z" fill="#E4572E" /><path d="M14 16H34" stroke="#4E9A7B" strokeWidth="5" /><path d="M14 90H38" stroke="#7A4A2A" strokeWidth="6" />
      <path d="M54 56H84V76H54Z" fill="#F3E3C3" /><path d="M54 36H84V56H54Z" fill="#D98BA0" /><path d="M54 16H84V36H54Z" fill="#B9D66B" /><path d="M60 26h.1M69 26h.1M78 26h.1M60 46h.1M69 46h.1M78 46h.1M60 66h.1M69 66h.1M78 66h.1" stroke="#7A4A2A" strokeWidth="5" />
      <path d="M44 74H97V82H44Z" fill="#7A4A2A" /><path d="M52 82L48 95M88 82L92 95" stroke="#7A4A2A" strokeWidth="5" />
    </>
  ),
  夫: (
    <>
      {tube('M46 74L34 80L15 93M54 74L68 80L87 93', 8, '#F6EEDC')}{tube('M12 54L42 52M58 52L88 54', 8, '#DCE8E4')}<path d="M38 46H63L68 80H33Z" fill="#DCE8E4" /><path d="M43 47L51 60L58 47M51 60L48 74" fill="none" stroke="#2F6F8F" strokeWidth="3" />
      <circle cx="50" cy="34" r="14" fill="#F2C9A2" /><path d="M45 33v2M55 33v2M44 40q3-3 6 0q3-3 6 0" fill="none" /><path d="M48 44h4" strokeWidth="4" />
      <path d="M36 22L39 4H61L64 22Z" fill="#4C5F6B" /><path d="M14 24Q50 14 86 24Q50 32 14 24Z" fill="#4C5F6B" /><circle cx="10" cy="54" r="5" fill="#F2C9A2" /><circle cx="90" cy="54" r="5" fill="#F2C9A2" />
    </>
  ),
  孝: (
    <>
      {tube('M80 6L10 78', 5, '#7A4A2A')}{tube('M10 38L46 34M54 34L90 36', 7, '#A9B2B8')}<path d="M34 28H64L68 48H32Z" fill="#8F9AA0" />
      <circle cx="49" cy="17" r="13" fill="#F2C9A2" /><path d="M35 17Q35 2 49 2T63 17Q56 8 49 8T35 17Z" fill="#F4F1E8" /><path d="M41 23Q49 20 57 23L49 38Z" fill="#F4F1E8" /><path d="M45 16v2M54 16v2" />
      {tube('M50 82L42 93M56 82L62 94', 6, '#2F6F8F')}{tube('M46 71L22 71M60 70L84 70', 6, '#F2C9A2')}<path d="M42 64H64L62 86H44Z" fill="#D8432B" /><circle cx="53" cy="55" r="12" fill="#F2C9A2" /><path d="M41 53Q42 43 53 43T65 53Q53 47 41 53Z" fill={INK} /><path d="M48 56v2M58 56v2M49 61q4 3 8 0" fill="none" />
    </>
  ),
  姓: (
    <>
      <path d="M18 44H36L46 90H8Z" fill="#D98BA0" />{tube('M5 48L20 46M34 45L46 42', 6, '#F5C93B')}<path d="M17 34H37L38 50H16Z" fill="#F5C93B" /><circle cx="27" cy="20" r="13" fill="#F2C9A2" /><path d="M14 20Q13 6 27 6T40 20Q34 16 27 10Q20 16 14 20Z" fill={INK} /><circle cx="27" cy="5" r="4" fill={INK} /><path d="M22 21v2M31 21v2M23 27q4 3 8 0" fill="none" />
      <path d="M70 84V14" stroke="#7A4A2A" strokeWidth="5" /><path d="M70 42Q58 44 48 34Q60 24 70 36Q80 24 92 34Q82 44 70 42ZM70 63Q58 65 50 55Q60 46 70 57Q80 46 90 55Q82 65 70 63Z" fill="#6FB34F" /><path d="M70 22Q58 16 70 3Q82 16 70 22Z" fill="#D8432B" /><path d="M46 96Q50 82 70 82T96 96Z" fill="#A9753F" />
    </>
  ),
  名: (
    <>
      <path d="M42 2Q74 10 68 34Q56 66 4 78Q36 56 40 38Q46 18 42 2Z" fill="#F5C93B" /><path d="M36 28L38 33L43 34L39 38L40 43L36 40L31 43L32 38L29 34L34 33Z" fill="#FFF1C4" />
      <path d="M36 74Q36 42 67 42T98 74Q96 97 67 97T36 74Z" fill="#F2C9A2" /><path d="M36 70Q36 40 67 40T98 70Q84 52 67 52T36 70Z" fill={INK} />
      <path d="M46 62H88L85 90H49Z" fill="#8E2B22" /><path d="M51 63H83V69H51Z" fill="#fff" /><path d="M50 89Q56 78 67 79T84 89Z" fill="#E98A8A" />
    </>
  ),
  主: (
    <>
      <g transform="translate(0 0) scale(1 1)"><path d="M50 2Q66 16 58 30H42Q34 16 50 2Z" fill="#E4572E" /><path d="M50 12Q58 20 54 30H46Q42 20 50 12Z" fill="#F5C93B" stroke="none" /><path d="M20 30H80Q76 44 60 44H40Q24 44 20 30Z" fill="#E9B43C" /><path d="M45 44H55V80H45Z" fill="#B9793F" /><path d="M32 54H68V64H32Z" fill="#C98F55" /><path d="M6 94L16 78H84L94 94Z" fill="#B9793F" /></g>
    </>
  ),
  住: (
    <>
      <g transform="translate(39 0) scale(0.57 1)"><path d="M50 2Q66 16 58 30H42Q34 16 50 2Z" fill="#E4572E" /><path d="M50 12Q58 20 54 30H46Q42 20 50 12Z" fill="#F5C93B" stroke="none" /><path d="M20 30H80Q76 44 60 44H40Q24 44 20 30Z" fill="#E9B43C" /><path d="M45 44H55V80H45Z" fill="#B9793F" /><path d="M32 54H68V64H32Z" fill="#C98F55" /><path d="M6 94L16 78H84L94 94Z" fill="#B9793F" /></g>
      {tube('M26 60V92M24 44L9 55', 7, '#2F6F8F')}<path d="M17 34H35L36 68H16Z" fill="#8CC9A6" />{tube('M32 44L44 50', 6, '#8CC9A6')}<circle cx="26" cy="21" r="14" fill="#F2C9A2" /><path d="M12 19Q13 6 26 6T40 19Q26 13 12 19Z" fill={INK} /><path d="M21 22v2M31 22v2M22 28q4 3 8 0" fill="none" />
    </>
  ),
  // 12폭
  文: (
    <>
      {tube('M60 72Q72 82 88 92M40 72Q28 84 12 92', 9, '#7A4A2A')}<path d="M34 28H66L74 78H26Z" fill="#8CC4DA" />{tube('M8 34L36 32M64 32L92 34', 9, '#8CC4DA')}<circle cx="6" cy="34" r="5" fill="#F2C9A2" /><circle cx="94" cy="34" r="5" fill="#F2C9A2" />
      <path d="M68 36Q50 62 30 74M32 38Q50 62 70 74" fill="none" stroke="#D8432B" strokeWidth="7" /><circle cx="50" cy="55" r="6" fill="#F5C93B" />
      <circle cx="50" cy="19" r="13" fill="#F2C9A2" /><path d="M37 18Q38 6 50 6T63 18Q50 10 37 18Z" fill={INK} /><path d="M46 1L58 10" stroke={INK} strokeWidth="7" /><path d="M45 20v2M55 20v2M46 26q4 3 8 0" fill="none" />
    </>
  ),
  字: (
    <>
      <path d="M46 2H54V14H46Z" fill="#A9753F" /><path d="M3 42L16 16Q50 6 84 16L97 42Q90 42 82 32Q50 22 18 32Q10 42 3 42Z" fill="#4C5F6B" /><path d="M32 14L26 27M50 11V24M68 14L74 27" stroke="#8CA3AE" />
      {tube('M12 66L42 64M60 64L88 66', 8, '#F5C93B')}<circle cx="9" cy="66" r="5" fill="#F2C9A2" /><circle cx="91" cy="66" r="5" fill="#F2C9A2" /><path d="M38 58H64Q70 78 60 92Q50 100 40 92Q32 78 38 58Z" fill="#F5C93B" /><path d="M36 70Q50 78 65 70M37 84Q50 90 63 84" fill="none" stroke="#E4822E" strokeWidth="4" />
      <circle cx="51" cy="46" r="14" fill="#F2C9A2" /><path d="M50 32Q46 38 53 39" fill="none" strokeWidth="4" /><path d="M46 46v2M57 46v2M47 52q4 4 9 0" fill="none" />
    </>
  ),
  語: (
    <>
      {teacher}
      <path d="M52 16H92V48H52Z" fill="#7A4A2A" /><path d="M56 20H88V32H56ZM56 36H88V48H56Z" fill="#F3E3C3" stroke="none" />{tube('M66 21L61 45', 5, '#D8432B')}<path d="M72 18H78V31H72ZM80 18H86V31H80Z" fill="#6FB34F" /><path d="M70 40H88V47H70Z" fill="#8CC4DA" /><path d="M52 33H88" stroke="#7A4A2A" strokeWidth="4" />
      <path d="M46 9H98V18H46ZM44 46H99V55H44Z" fill="#B9793F" /><path d="M54 62H90V95H54Z" fill="#C98F55" /><path d="M60 68H84V88H60Z" fill="#E9B43C" /><circle cx="72" cy="78" r="4" fill="#7A4A2A" /><path d="M60 55V62M84 55V62" stroke="#7A4A2A" strokeWidth="5" />
    </>
  ),
  話: (
    <>
      {teacher}
      <path d="M50 38H94V78Q94 96 72 96T50 78Z" fill="#F2C9A2" /><path d="M54 34Q56 18 72 18T90 34Z" fill="#6FB34F" /><path d="M72 18V32" stroke="#2E6B54" strokeWidth="5" /><path d="M44 31H99V40H44Z" fill="#4E9A7B" /><path d="M94 3Q88 20 58 22Q64 6 94 3Z" fill="#D8432B" />
      <path d="M60 47v4M85 47v4" strokeWidth="5" /><path d="M72 43V55" stroke="#C98F6A" strokeWidth="5" /><path d="M54 62H91L87 91H58Z" fill="#8E2B22" /><path d="M60 64H85V70H60Z" fill="#fff" /><path d="M59 90Q64 78 73 79T86 90Z" fill="#E98A8A" />
    </>
  ),
  問: (
    <>
      <path d="M4 4H96V96H4Z" fill="#FFF1C4" /><path d="M24 96Q26 88 50 88T76 96Z" fill="#E4822E" /><circle cx="50" cy="66" r="26" fill="#F2C9A2" /><path d="M24 64Q24 38 50 38T76 64Q66 48 50 48T24 64Z" fill={INK} /><path d="M41 54v3M59 54v3" strokeWidth="4" />
      <path d="M34 61H66L62 88H38Z" fill="#8E2B22" /><path d="M39 62H61V67H39Z" fill="#fff" /><path d="M39 87Q42 78 50 79T61 87Z" fill="#E98A8A" />
      <path d="M6 6H18V95H6ZM82 6H94V95H82Z" fill="#B9793F" /><path d="M8 8H42V43H8ZM58 8H92V43H58Z" fill="#C98F55" /><path d="M14 14H37V23H14ZM14 29H37V38H14ZM63 14H86V23H63ZM63 29H86V38H63Z" fill="#8CC4DA" />
    </>
  ),
  答: (
    <>
      <path d="M22 66L50 42L78 66V72H22Z" fill="#F3E3C3" /><path d="M50 27L99 66L92 74L50 41L8 74L1 66Z" fill="#4C5F6B" /><path d="M32 55H68V64H32Z" fill="#E9B43C" />
      <path d="M34 2Q36 16 16 26Q16 8 34 2ZM32 14Q46 6 56 13Q46 20 32 14ZM36 15Q48 18 46 28Q36 26 36 15ZM64 2Q66 16 46 26Q46 8 64 2ZM62 14Q76 6 88 13Q76 20 62 14ZM66 15Q78 18 76 28Q66 26 66 15Z" fill="#6FB34F" />
      <path d="M28 70H72V97H28Z" fill="#D8432B" /><path d="M42 64H58V82H42Z" fill="#FFFDF3" /><path d="M46 70h8M46 75h8" stroke="#A9A294" /><path d="M36 82H64" strokeWidth="6" />
    </>
  ),
  記: (
    <>
      {teacher}
      {tube('M55 24H84V45H55V76Q56 88 68 88H92V72', 12, '#FFFDF3')}<path d="M60 24h4M69 24h4M78 24h2M84 33v4M62 45h4M72 45h4M55 55v4M55 66v4M64 88h4M75 88h4" stroke="#7F8B92" strokeWidth="4" />
      <path d="M86 66H98V78H86Z" fill="#D8432B" />{tube('M92 62L96 34', 4, '#B9793F')}<path d="M87 60Q90 72 88 80Q98 72 97 62Z" fill={INK} />
    </>
  ),
  紙: (
    <>
      <path d="M26 3Q4 14 16 28Q4 44 26 62Q48 48 36 28Q46 12 26 3Z" fill="#D8432B" /><path d="M20 10Q30 18 36 27M15 20Q28 32 38 44M13 34Q20 46 32 56" fill="none" stroke="#F6D9DE" /><path d="M14 27H38" stroke="#F5C93B" strokeWidth="6" />{tube('M18 64L11 84M26 65V86M34 63L42 80', 5, '#D8432B')}
      <path d="M45 30L83 6Q76 52 97 80L95 95Q72 90 63 64L52 80Q46 56 45 30Z" fill="#FFFDF3" /><path d="M54 48L74 45M54 38L72 28M78 45L90 43M68 58L80 56" stroke="#A9A294" /><path d="M63 64Q58 58 52 80" fill="#DCD3BC" />
    </>
  ),
  歌: (
    <>
      <path d="M8 4H58V12H8ZM1 45H60V53H1Z" fill="#7A4A2A" />{tube('M46 12V44M46 54V90L34 88', 5, '#B9793F')}<path d="M16 18H39L36 40H19ZM13 58H36L33 82H16Z" fill="#D8432B" /><path d="M17 24H38M15 65H35M18 35H37M17 76H33" stroke="#F5C93B" strokeWidth="3" /><path d="M27 12V18M25 53V58" />
      {tube('M72 62L64 76L53 91M76 62L84 76L94 90', 6, '#2F6F8F')}{tube('M68 44L58 40M82 44L95 36', 5, '#F2C9A2')}<path d="M65 38H85L87 66H62Z" fill="#8CC9A6" />
      <circle cx="75" cy="23" r="16" fill="#F2C9A2" /><path d="M59 22Q58 5 75 5T91 22Q76 12 59 22Z" fill={INK} /><path d="M69 22v2M81 22v2" /><ellipse cx="75" cy="31" rx="5" ry="5" fill="#8E2B22" />
    </>
  ),
  色: (
    <>
      <g fill="none"><path d="M27 56V74Q28 90 46 90H72Q88 90 88 68" strokeWidth="24" /><path d="M27 56V74Q28 90 46 90H72Q88 90 88 68" stroke="#D8432B" strokeWidth="19" /><path d="M27 56V74Q28 90 46 90H72Q88 90 88 68" stroke="#F5C93B" strokeWidth="12" /><path d="M27 56V74Q28 90 46 90H72Q88 90 88 68" stroke="#5FA3BF" strokeWidth="5" /></g>
      <path d="M40 10H70L58 34H32Z" fill="#8CC9A6" /><path d="M22 32H76V62H22Z" fill="#B9793F" /><path d="M29 38H45V55H29Z" fill="#D8432B" /><path d="M53 38H69V55H53Z" fill="#5FA3BF" />
      {tube('M42 7L30 24', 5, '#E9B43C')}<path d="M34 20Q30 34 18 36Q18 26 27 17Z" fill={INK} />
    </>
  ),
  // 13폭
  市: (
    <>
      <path d="M16 36H84V94H16Z" fill="#F3E3C3" />{tube('M50 30V92', 6, '#7A4A2A')}<path d="M26 40H46V74H26ZM54 40H74V74H54Z" fill="#8CC4DA" /><path d="M32 42V72M40 42V72M60 42V72M68 42V72" stroke="#5B7F92" />
      <path d="M2 34L16 12H84L98 34Q90 42 82 34Q74 42 66 34Q58 42 50 34Q42 42 34 34Q26 42 18 34Q10 42 2 34Z" fill="#D8432B" /><path d="M28 13L20 34H34L40 13ZM60 13L66 34H80L72 13Z" fill="#FFF1C4" stroke="none" /><circle cx="50" cy="8" r="6" fill="#F5C93B" />
      <path d="M10 82H90V95H10Z" fill="#B9793F" /><circle cx="24" cy="80" r="6" fill="#D8432B" /><circle cx="36" cy="80" r="6" fill="#E4822E" /><circle cx="64" cy="80" r="6" fill="#6FB34F" /><circle cx="76" cy="80" r="6" fill="#F5C93B" />
    </>
  ),
  車: (
    <>
      {tube('M50 5V95', 6, '#7A4A2A')}<path d="M20 9H80V23H20Z" fill="#8A5A34" /><path d="M2 69H98V83H2Z" fill="#8A5A34" /><path d="M32 9v14M44 9v14M56 9v14M68 9v14M18 69v14M34 69v14M66 69v14M82 69v14" stroke="#C98F55" />
      <path d="M22 27H78V64H22Z" fill="#E9B43C" /><path d="M29 34H46V42H29ZM54 34H71V42H54ZM29 49H46V57H29ZM54 49H71V57H54Z" fill="#6FB34F" /><path d="M50 27V64M22 45H78" stroke="#B9793F" strokeWidth="5" /><circle cx="50" cy="16" r="4" fill="#F5C93B" /><circle cx="50" cy="76" r="4" fill="#F5C93B" />
    </>
  ),
  工: (
    <>
      <path d="M10 13H90L82 30H18Z" fill="#7F8B92" /><path d="M41 30H59L64 74H36Z" fill="#A9B2B8" /><path d="M4 74H96V92H4Z" fill="#B9793F" /><path d="M14 83H40M60 83H84" stroke="#7A4A2A" /><path d="M20 18H60" stroke="#DCE3EC" strokeWidth="4" />
      {tube('M76 66L92 40', 4, '#C98F55')}<path d="M82 30L98 40L92 50L76 40Z" fill="#D8432B" /><path d="M14 40l8 6M10 52h10M24 34l4 8" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  物: (
    <>
      <path d="M8 36Q8 20 28 20T48 36L42 76H14Z" fill="#C98F55" /><path d="M14 24Q2 20 8 6Q14 16 20 20ZM42 24Q50 18 44 6Q38 14 36 20Z" fill="#F3E3C3" /><path d="M10 38Q0 44 0 32Q4 28 12 32ZM46 38Q54 44 54 32Q50 28 44 32Z" fill="#8A5A34" /><path d="M28 22V52" stroke="#F3E3C3" strokeWidth="6" />
      <path d="M8 66Q8 58 28 58T48 66Q50 92 28 92T8 66Z" fill="#F2B6B0" /><path d="M20 76h.1M36 76h.1" strokeWidth="6" /><path d="M18 42v4M38 42v4" strokeWidth="5" /><path d="M22 86q6 4 12 0" fill="none" />
      <path d="M60 14H92Q100 40 92 84Q86 96 72 92H58Q52 90 54 80Q50 40 60 14Z" fill="#8CC9A6" /><path d="M70 22L55 54M84 22L58 78M94 34L68 88" stroke="#4E9A7B" strokeWidth="6" /><path d="M64 14Q60 4 68 4T76 8Q84 0 88 6T86 14Z" fill="#D8432B" /><path d="M58 18H92" stroke="#F5C93B" strokeWidth="5" />
    </>
  ),
  食: (
    <>
      <path d="M30 40H70V72H30Z" fill="#F6EEDC" /><path d="M30 40H70V52H30Z" fill="#FFFFFF" /><path d="M30 54H70M30 66H70" stroke="#5FA3BF" strokeWidth="4" />{tube('M36 74L34 90L50 86', 6, '#B9793F')}{tube('M54 72L70 83L90 93', 6, '#B9793F')}{tube('M84 61L72 72', 4, '#A9B2B8')}<ellipse cx="88" cy="56" rx="8" ry="6" fill="#DCE3EC" transform="rotate(-40 88 56)" />
      <path d="M50 2L98 46L92 54Q50 24 8 54L2 46Z" fill="#D8432B" /><path d="M50 14L82 42Q50 24 18 42Z" fill="#E98A5A" stroke="none" /><circle cx="50" cy="28" r="6" fill="#F5C93B" />
    </>
  ),
  道: (
    <>
      {tube('M8 46H27Q22 62 25 78', 9, '#E6CFA0')}<path d="M2 96Q20 72 34 78Q60 86 98 84V97Q60 100 32 90Q18 88 2 96Z" fill="#E6CFA0" /><ellipse cx="23" cy="12" rx="9" ry="6" fill="#A9A294" transform="rotate(40 23 12)" /><ellipse cx="15" cy="28" rx="9" ry="6" fill="#A9A294" transform="rotate(40 15 28)" /><path d="M46 88h8M66 91h8M84 91h8" stroke="#B9793F" />
      {tube('M55 74V84M70 74V84', 6, '#2F6F8F')}<path d="M44 34H82V68Q82 78 63 78T44 68Z" fill="#F2C9A2" /><path d="M36 21H90V31Q63 24 36 31Z" fill={INK} /><path d="M44 30H82V42Q63 30 44 42Z" fill={INK} />{tube('M47 7L54 18M73 5L66 18', 7, INK)}<path d="M50 20h8M64 20h8" stroke="#D8432B" strokeWidth="5" />
      <path d="M54 49v3M72 49v3" strokeWidth="5" /><path d="M55 62q8 7 16 0" fill="none" /><path d="M50 58h.1M76 58h.1" stroke="#E98A8A" strokeWidth="7" />
    </>
  ),
  旗: (
    <>
      {tube('M22 58L16 70L6 82M27 58L36 64L34 78', 7, '#7A4A2A')}{tube('M18 34L5 33M30 34L46 31', 6, '#F5C93B')}<path d="M15 28H33L36 60H12Z" fill="#F5C93B" /><circle cx="24" cy="17" r="12" fill="#F2C9A2" /><path d="M12 16Q12 4 24 4T36 16Q24 9 12 16Z" fill={INK} /><path d="M20 18v2M29 18v2M21 23q3 2 6 0" fill="none" /><path d="M14 40H34" stroke="#D8432B" strokeWidth="4" />
      {tube('M57 6L47 28', 4, '#7A4A2A')}<path d="M54 11H97V20H54Z" fill="#7A4A2A" /><path d="M54 24H84V64H54Z" fill="#D8432B" /><path d="M44 29H97V38H44Z" fill="#F5C93B" /><path d="M54 43H84V53H54Z" fill="#5FA3BF" />{tube('M59 68L44 92M77 68L94 91', 5, '#B9793F')}<path d="M41 59H99V69H41Z" fill="#C98F55" />
    </>
  ),
  場: (
    <>
      <path d="M2 78Q24 56 46 66V84Q20 82 2 88Z" fill="#C98F55" />{tube('M24 11V66', 6, '#7A4A2A')}<path d="M4 28H38L46 36L38 44H4Z" fill="#E9B43C" /><path d="M12 36h18" strokeWidth="3" />
      <path d="M44 48H98V60Q90 98 60 98H36Q34 74 44 48Z" fill="#F0D79C" /><path d="M57 50L38 70M92 58Q88 88 72 90M67 58L42 86M79 58L53 94" fill="none" stroke="#E4822E" strokeWidth="5" />
      <path d="M50 3H84V38H50Z" fill="#8CC4DA" /><circle cx="67" cy="20" r="11" fill="#F5C93B" /><path d="M50 20H84M50 36H84" stroke="#5B7F92" /><circle cx="67" cy="20" r="10" fill="#F5C93B" stroke="none" /><path d="M42 41H99V50H42Z" fill="#6FB34F" />
    </>
  ),
  便: (
    <>
      {tube('M25 62V90', 8, '#2F6F8F')}{tube('M22 42L8 54', 6, '#8CC4DA')}<path d="M16 34H34L36 68H14Z" fill="#8CC4DA" /><circle cx="26" cy="19" r="14" fill="#F2C9A2" /><path d="M12 18Q12 4 26 4T40 18Q26 10 12 18Z" fill={INK} /><path d="M21 20v2M31 20v2M21 26q5 4 10 0" fill="none" />
      {tube('M66 60Q62 78 38 93M50 64Q66 82 93 92', 6, '#7A4A2A')}{tube('M66 14V32', 6, '#7A4A2A')}<path d="M39 8H93V19H39Z" fill="#E9B43C" /><path d="M41 28H91V63H41Z" fill="#6FB34F" /><path d="M66 28V63M41 45H91" stroke="#2E6B54" strokeWidth="4" /><path d="M48 36h8M76 36h8M48 54h8M76 54h8" stroke="#F5C93B" strokeWidth="5" />
    </>
  ),
  所: (
    <>
      <path d="M10 20H45V94H10Z" fill="#C98F55" /><path d="M4 18L42 3L46 14L8 24Z" fill="#4C5F6B" /><path d="M16 28H41V53H16Z" fill="#FFF1C4" /><path d="M28 28V53M16 40H41" stroke="#7A4A2A" /><path d="M15 20V60L6 90" fill="none" stroke="#7A4A2A" strokeWidth="6" /><circle cx="36" cy="70" r="4" fill="#E9B43C" />
      {tube('M57 32V60L47 91', 6, '#6FB34F')}{tube('M78 38V95', 8, '#B9793F')}<path d="M54 14L94 2L99 44H58Q52 30 54 14Z" fill="#A9B2B8" /><path d="M60 40H97" stroke="#F6EEDC" strokeWidth="5" /><path d="M66 18L88 12" stroke="#DCE3EC" strokeWidth="4" />
    </>
  ),
  // 14폭
  立: (
    <>
      <path d="M2 86H98V97H2Z" fill="#6FB34F" />{tube('M40 58L36 68L30 82M60 58L64 68L70 82', 9, '#2F6F8F')}{tube('M14 37L40 35M60 35L86 37', 8, '#E4822E')}<circle cx="10" cy="37" r="5" fill="#F2C9A2" /><circle cx="90" cy="37" r="5" fill="#F2C9A2" /><path d="M36 30H64L67 62H33Z" fill="#E4822E" /><path d="M35 52H65" stroke="#F5C93B" strokeWidth="5" />
      <circle cx="50" cy="19" r="14" fill="#F2C9A2" /><path d="M36 18Q36 4 50 4T64 18Q50 9 36 18Z" fill={INK} /><path d="M45 1L55 9" stroke={INK} strokeWidth="6" /><path d="M45 20v2M55 20v2M45 26q5 4 10 0" fill="none" />
    </>
  ),
  出: (
    <>
      {tube('M50 10V60', 5, '#4E9A7B')}<path d="M50 24Q34 24 32 8Q48 6 50 20ZM50 20Q52 4 68 6Q68 22 50 24Z" fill="#6FB34F" />
      <path d="M20 56H80V84H20Z" fill="#7A4A2A" /><path d="M16 22H30V42H70V22H84L78 58H22Z" fill="#E9B43C" /><path d="M26 32v18M74 32v18" stroke="#B9793F" /><path d="M6 58H22V82H78V58H94L88 97H12Z" fill="#E4822E" /><path d="M22 90h12M44 90h12M66 90h12" stroke="#F5C93B" strokeWidth="4" /><path d="M50 58V82" stroke="#4E9A7B" strokeWidth="5" />
    </>
  ),
  入: (
    <>
      <path d="M46 26L8 94H94Z" fill="#7A4A2A" />{tube('M48 32Q36 62 9 90', 11, '#D8432B')}{tube('M34 8Q54 44 92 90', 11, '#D8432B')}<path d="M34 8L8 2V20Z" fill="#F5C93B" /><path d="M42 42l4 3M30 60l5 4M18 76l5 5M56 42l5-4M66 57l5-4M78 73l5-4" stroke="#FFF1C4" strokeWidth="4" />
      <path d="M40 94Q40 72 50 72T60 94Z" fill="#8CC4DA" /><circle cx="50" cy="66" r="10" fill={INK} /><path d="M2 95H98" stroke="#6FB34F" strokeWidth="6" />
    </>
  ),
  登: (
    <>
      {tube('M40 14L26 34M62 20L76 38', 10, '#2F6F8F')}{tube('M22 14H40', 6, '#2F6F8F')}<path d="M28 30Q24 46 6 54Q0 46 8 40L16 32Z" fill="#D8432B" /><path d="M74 32Q80 44 98 50Q100 42 92 38L84 28Z" fill="#D8432B" /><path d="M16 24L26 32M68 6L56 16M84 14L68 26" stroke="#F5C93B" strokeWidth="6" />
      <path d="M26 37H74V48H26Z" fill="#E9B43C" /><path d="M26 50H74L69 76H31Z" fill="#C98F55" /><path d="M34 57H65L63 69H36Z" fill="#F3E3C3" />{tube('M34 78L39 88M66 78L61 88', 5, '#7A4A2A')}<path d="M4 87H96V97H4Z" fill="#B9793F" />
    </>
  ),
  動: (
    <>
      <path d="M8 30H52V66H8Z" fill="#C98F55" /><path d="M10 48H50M31 30V66" stroke="#7A4A2A" strokeWidth="4" /><path d="M2 21H59V32H2Z" fill="#E9B43C" /><path d="M10 12L48 1L52 11L14 22Z" fill="#8CC9A6" /><path d="M6 68H56V78H6Z" fill="#B9793F" />{tube('M31 78V84', 5, '#7A4A2A')}<path d="M1 83L58 79V90L1 94Z" fill="#7F8B92" />
      {tube('M76 64Q72 82 58 92', 8, '#2F6F8F')}{tube('M84 62L90 76L78 90', 8, '#2F6F8F')}<path d="M68 34H92L90 66H70Z" fill="#D8432B" />{tube('M80 44H60', 7, '#F2C9A2')}<circle cx="79" cy="20" r="13" fill="#F2C9A2" /><path d="M66 18Q66 6 79 6T92 18Q80 10 66 18Z" fill={INK} /><path d="M72 21v2M81 21v2M72 27q4 3 8 0" fill="none" />
    </>
  ),
  休: (
    <>
      <path d="M68 44Q60 66 42 80M68 44Q78 66 94 80" fill="none" stroke="#9A4B33" strokeWidth="6" /><path d="M62 30H74L77 96H59Z" fill="#9A4B33" /><path d="M68 2Q86 2 86 16Q99 18 99 32Q99 46 84 44H52Q37 46 37 32Q37 18 50 16Q50 2 68 2Z" fill="#6FB34F" /><path d="M40 36H96" stroke="#4E9A7B" strokeWidth="5" /><path d="M56 18q6 5 12 0M74 24q6 5 12 0" fill="none" stroke="#2E6B54" />
      {tube('M24 66V91', 9, '#2F6F8F')}{tube('M22 44L8 58', 6, '#F5C93B')}<path d="M16 38H33L35 70H14Z" fill="#F5C93B" /><circle cx="26" cy="24" r="13" fill="#F2C9A2" /><path d="M13 23Q13 10 26 10T39 23Q26 15 13 23Z" fill={INK} /><path d="M19 26q3-3 5 0M28 26q3-3 5 0M23 31q3 2 6 0" fill="none" />
    </>
  ),
  育: (
    <>
      <path d="M28 50H72L74 95H26Z" fill="#8CC4DA" /><path d="M29 67H71M28 80H72" stroke="#FFFDF3" strokeWidth="6" />{tube('M30 56L16 70M70 56L84 70', 7, '#8CC4DA')}<circle cx="13" cy="73" r="5" fill="#F2C9A2" /><circle cx="87" cy="73" r="5" fill="#F2C9A2" />
      <circle cx="50" cy="36" r="19" fill="#F2C9A2" /><path d="M42 33v3M58 33v3M43 43q7 6 14 0" fill="none" /><path d="M37 40h.1M63 40h.1" stroke="#E98A8A" strokeWidth="7" /><path d="M24 22Q26 8 50 8T76 22Z" fill="#F5C93B" /><path d="M4 17H96V27H4Z" fill="#E4822E" /><circle cx="50" cy="7" r="6" fill="#D8432B" />
    </>
  ),
  自: (
    <>
      <path d="M18 24H82V88Q82 97 72 97H28Q18 97 18 88Z" fill="#F2C9A2" /><path d="M18 24Q50 14 82 24V36Q50 28 18 36Z" fill={INK} />{tube('M53 5L40 22', 8, INK)}
      <circle cx="34" cy="46" r="9" fill="#fff" /><circle cx="66" cy="46" r="9" fill="#fff" /><path d="M43 46H57M18 45H25M75 45H82" strokeWidth="4" /><path d="M34 45v3M66 45v3" strokeWidth="5" /><path d="M50 50Q34 70 42 72T58 72Q66 70 50 50Z" fill="#E9A97C" /><path d="M46 69h.1M54 69h.1" strokeWidth="4" /><path d="M24 68H36M64 68H76" stroke="#E98A8A" strokeWidth="5" /><path d="M34 86Q50 94 66 86" fill="none" strokeWidth="4" />
    </>
  ),
  同: (
    <>
      <circle cx="28" cy="91" r="8" fill={INK} /><circle cx="72" cy="91" r="8" fill={INK} /><path d="M8 14Q8 4 18 4H82Q92 4 92 14V90H8Z" fill="#6FB34F" /><path d="M30 18H70V32H30Z" fill="#F5C93B" /><path d="M38 25H62" strokeWidth="4" /><path d="M24 36H76V72H24Z" fill="#DCEFF4" />
      <path d="M28 72Q28 62 38 62T48 72ZM52 72Q52 62 62 62T72 72Z" fill="#D8432B" /><circle cx="38" cy="53" r="9" fill="#F2C9A2" /><circle cx="62" cy="53" r="9" fill="#F2C9A2" /><path d="M29 52Q29 43 38 43T47 52Q38 47 29 52ZM53 52Q53 43 62 43T71 52Q62 47 53 52Z" fill={INK} /><path d="M35 54v1M41 54v1M59 54v1M65 54v1M35 58q3 2 6 0M59 58q3 2 6 0" fill="none" strokeWidth="2" />
      <path d="M14 82h10M76 82h10" stroke="#F5C93B" strokeWidth="7" /><path d="M40 80H60" strokeWidth="4" />
    </>
  ),
  有: (
    <>
      {tube('M48 8Q42 40 9 70', 11, '#F2C9A2')}{tube('M12 24H90', 12, '#F2C9A2')}<path d="M78 14H99V35H78Z" fill="#5FA3BF" />
      <path d="M34 40Q56 34 78 42Q82 70 76 94Q54 98 30 95Q40 70 34 40Z" fill="#E98A8A" /><path d="M41 58Q56 54 73 58M40 74Q56 70 72 74" fill="none" stroke="#FFF1E8" strokeWidth="7" /><circle cx="57" cy="85" r="4" fill="#FFF1E8" />
    </>
  ),
  // 15폭
  安: (
    <>
      <path d="M12 26H88V96H12Z" fill="#F3E3C3" /><path d="M50 58Q40 62 28 82Q18 96 34 96H80Q90 94 78 84Q62 74 58 58Z" fill="#D8432B" />{tube('M50 58L6 60M54 58L94 60', 7, '#F5C93B')}<path d="M40 50H62L64 66H37Z" fill="#F5C93B" /><circle cx="5" cy="60" r="5" fill="#F2C9A2" /><circle cx="95" cy="60" r="5" fill="#F2C9A2" /><path d="M62 66Q50 82 22 92M40 68Q50 84 74 92" fill="none" stroke="#9E2F20" />
      <circle cx="50" cy="40" r="13" fill="#F2C9A2" /><path d="M37 40Q36 27 50 27T63 40Q57 32 50 30Q43 32 37 40Z" fill={INK} /><path d="M43 41q2-2 4 0M53 41q2-2 4 0M46 46q4 3 8 0" fill="none" />
      <path d="M45 2H55V14H45Z" fill="#A9753F" /><path d="M2 42L14 16Q50 6 86 16L98 42Q88 40 82 30Q50 20 18 30Q12 40 2 42Z" fill="#4C5F6B" />
    </>
  ),
  全: (
    <>
      <path d="M24 44H76V88H24Z" fill="#F3E3C3" />{tube('M50 50V86', 5, '#7A4A2A')}<path d="M24 47H76V57H24ZM26 64H74V74H26Z" fill="#B9793F" /><circle cx="36" cy="60" r="6" fill="#8CC9A6" /><circle cx="64" cy="60" r="6" fill="#8CC9A6" /><circle cx="36" cy="79" r="6" fill="#4E9A7B" /><circle cx="64" cy="79" r="6" fill="#4E9A7B" /><path d="M10 84H90V96H10Z" fill="#7A4A2A" />
      <path d="M49 1L99 46L92 54Q49 26 8 54L1 46Z" fill="#D8432B" /><path d="M49 13L80 40Q49 24 19 40Z" fill="#E98A5A" stroke="none" /><circle cx="49" cy="29" r="7" fill="#6FB34F" />
    </>
  ),
  正: (
    <>
      <path d="M2 82H98V95H2Z" fill="#6FB34F" />{tube('M50 16V82', 6, '#7A4A2A')}<path d="M10 7H90V24H10Z" fill="#D8432B" /><path d="M18 11H28V20H18ZM38 11H48V20H38ZM58 11H68V20H58ZM78 11H86V20H78Z" fill="#fff" stroke="none" /><path d="M53 36H92L84 45L92 54H53Z" fill="#F5C93B" />
      {tube('M24 60V82', 7, '#2F6F8F')}<path d="M14 40H35L36 66H12Z" fill="#8CC4DA" /><circle cx="24" cy="38" r="12" fill="#F2C9A2" /><path d="M12 37Q12 25 24 25T36 37Q24 30 12 37Z" fill={INK} /><path d="M19 40v2M29 40v2M20 45q4 3 8 0" fill="none" />
    </>
  ),
  直: (
    <>
      {tube('M50 5V30', 5, '#7A4A2A')}<path d="M14 9H82L90 15L82 21H14L20 15Z" fill="#D8432B" /><path d="M24 26H76V88H24Z" fill="#C98F55" /><path d="M30 34H70V46H30Z" fill="#fff" /><circle cx="50" cy="40" r="5" fill="#2F6F8F" /><path d="M30 50H70V59H30ZM30 63H70V72H30ZM30 76H70V84H30Z" fill="#F3E3C3" /><path d="M24 48H76M24 61H76M24 74H76" stroke="#7A4A2A" strokeWidth="4" /><path d="M2 86H98V97H2Z" fill="#7F8B92" />
    </>
  ),
  不: (
    <>
      {tube('M50 38V95', 6, '#4E9A7B')}<path d="M50 78Q66 78 72 64Q54 62 50 74Z" fill="#6FB34F" /><path d="M16 14Q14 2 28 4Q34 -2 42 5Q50 -2 58 5Q66 -2 72 4Q86 2 84 14Q76 36 50 40Q24 36 16 14Z" fill="#D8432B" /><path d="M30 12Q38 28 48 34M70 12Q62 28 52 34M50 8V32" fill="none" stroke="#F2B6B0" strokeWidth="4" />
      <path d="M56 16Q50 50 6 78Q14 46 42 30ZM52 32Q82 40 94 78Q66 66 50 40Z" fill="#6FB34F" /><path d="M54 20Q42 48 12 72M58 40Q76 50 90 72" fill="none" stroke="#2E6B54" /><path d="M8 15H92" stroke="#F5C93B" strokeWidth="6" />
    </>
  ),
  事: (
    <>
      <path d="M22 20H78V44H22Z" fill="#D8432B" /><path d="M24 40H76" stroke="#F5C93B" strokeWidth="5" />{tube('M50 5V92L37 87', 7, '#B9793F')}{tube('M10 15H90', 6, '#7A4A2A')}<circle cx="50" cy="5" r="5" fill="#F5C93B" />
      {tube('M2 65H98', 9, '#8CC4DA')}<path d="M24 48H70Q80 50 78 60Q80 82 70 83H28Q20 82 22 72Q18 56 24 48Z" fill="#F2C9A2" /><path d="M28 57H68M28 66H66M28 75H66" stroke="#C98F6A" strokeWidth="4" />
    </>
  ),
  空: (
    <>
      <path d="M2 96Q0 40 14 22Q30 6 50 6T88 22Q100 42 98 96Z" fill="#8F8875" /><path d="M46 2Q56 0 58 12H42Z" fill="#6FB34F" /><path d="M18 96V60Q32 54 38 34H60Q66 50 82 58V96Z" fill="#3B3A40" /><path d="M38 34Q34 52 18 60M60 34Q68 50 82 58" fill="none" stroke="#DAD4C6" strokeWidth="6" /><path d="M14 40L20 26M86 40L80 26" stroke="#DAD4C6" strokeWidth="4" />
      {tube('M50 68V88', 6, '#B9793F')}<path d="M28 61H72V71H28Z" fill="#E9B43C" /><path d="M4 87H96V97H4Z" fill="#6FB34F" />
    </>
  ),
  重: (
    <>
      <path d="M10 71H90V83H10Z" fill="#C98F55" /><path d="M2 86H98V97H2Z" fill="#7F8B92" /><path d="M20 34Q50 28 80 34Q86 52 78 68Q50 74 22 68Q14 52 20 34Z" fill="#E9B43C" /><path d="M22 51H78M26 64H74" stroke="#B9793F" strokeWidth="5" />{tube('M50 28V84', 5, '#7A4A2A')}<path d="M2 23H98V33H2Z" fill="#B9793F" />
      <circle cx="50" cy="16" r="11" fill="#F2C9A2" /><path d="M26 20Q46 2 78 3Q66 16 26 20Z" fill="#4C5F6B" /><path d="M45 18h3M54 17h3M47 23h7" />
    </>
  ),
  電: (
    <>
      <path d="M18 14Q18 1 34 4Q48 -4 60 4Q80 0 82 14Q98 16 94 30Q92 44 76 44H22Q6 44 5 30Q4 16 18 14Z" fill="#7F8B92" /><path d="M24 28L33 31M23 37L32 40M66 28L75 31M65 37L74 40" stroke="#8CC4DA" strokeWidth="6" /><path d="M54 6L40 27H49L45 45L62 22H52Z" fill="#F5C93B" />
      {tube('M49 80Q50 91 62 91H92V80', 5, INK)}<path d="M16 48H82V83H16Z" fill="#D8432B" /><path d="M22 53H44V62H22ZM54 53H76V62H54ZM22 68H44V77H22ZM54 68H76V77H54Z" fill="#FFF1C4" /><path d="M86 66H98V80H86ZM89 58V66M95 58V66" fill="#F5C93B" />
    </>
  ),
  漢: (
    <>
      <path d="M8 8Q30 14 28 27Q16 30 8 8ZM1 33Q24 38 22 50Q10 52 1 33ZM30 52Q32 78 6 96Q0 78 30 52Z" fill="#5FA3BF" />
      {tube('M64 72Q58 88 38 94M70 78L82 88L95 94', 7, '#2F6F8F')}<path d="M46 60H86L90 84H42Z" fill="#D8432B" />{tube('M34 80H97', 6, '#E9B43C')}<path d="M44 68H88" stroke="#F5C93B" strokeWidth="5" />
      <path d="M40 34H92V56Q92 64 66 64T40 56Z" fill="#F2C9A2" /><path d="M56 45v3M77 45v3M60 55q6 4 12 0" fill="none" /><path d="M46 20H88V38Q66 30 46 38Z" fill="#4C5F6B" /><path d="M34 13H98V23H34Z" fill="#4C5F6B" />{tube('M52 7V30M80 6V30', 5, '#F5C93B')}<path d="M53 32H79" stroke="#D8432B" strokeWidth="6" />
    </>
  ),
  // 16폭
  信: (
    <>
      {tube('M24 34L9 50', 7, '#5FA3BF')}<path d="M14 30H36L38 66H12Z" fill="#5FA3BF" /><path d="M14 66H24V90H14ZM26 66H36V90H26Z" fill="#F6EEDC" /><circle cx="8" cy="52" r="4" fill="#F2C9A2" /><circle cx="25" cy="19" r="10" fill="#F2C9A2" /><path d="M8 15Q25 -4 42 15Q25 20 8 15Z" fill="#4C5F6B" /><path d="M21 21v2M29 21v2" />
      <path d="M40 22H90V58H40Z" fill="#FFFDF4" /><path d="M36 18H94V26H36Z" fill="#B9793F" /><path d="M56 6L65 16" stroke="#D8432B" strokeWidth="6" /><path d="M48 40H76M48 50H76" stroke="#22252A" strokeWidth="3" />{tube('M38 38L46 34', 5, '#5FA3BF')}
      <path d="M45 65H79V87H45Z" fill="#F5C93B" /><path d="M45 65L62 78L79 65" fill="none" /><circle cx="62" cy="78" r="4" fill="#D8432B" />
    </>
  ),
  書: (
    <>
      <path d="M8 56H92V64H8Z" fill="#B98552" /><path d="M26 66H72V96H26Z" fill="#2F6F8F" /><path d="M33 72H65V90H33Z" fill="#FFFDF4" /><path d="M38 78H60M38 84H54" />
      {tube('M47 5V42', 6, '#B9793F')}<path d="M42 42H52L51 54Q50 60 47 62Q44 60 43 54Z" fill="#22252A" />
      <path d="M64 20H97V42H64Z" fill="#D8432B" /><path d="M30 16Q28 14 34 14H62Q68 15 67 24V40Q66 50 56 50H34Q28 50 30 44Q26 42 29 37Q25 34 28 30Q24 26 28 22Q27 18 30 16Z" fill="#F2C9A2" /><path d="M30 26H52M30 38H52" fill="none" />
    </>
  ),
  開: (
    <>
      <path d="M12 10H88V20H12Z" fill="#7A4A2A" /><path d="M2 12Q50 -4 98 12L94 4Q50 -6 6 4Z" fill="#4C5F6B" /><path d="M14 18H24V95H14ZM76 18H86V95H76Z" fill="#7A4A2A" />
      <path d="M24 20L42 26V84L24 92Z" fill="#A9412F" /><path d="M76 20L58 26V84L76 92Z" fill="#A9412F" /><path d="M42 26H58V84H42Z" fill="#FFF3CF" /><path d="M29 34L37 36M29 74L37 71M71 34L63 36M71 74L63 71" stroke="#F5C93B" strokeWidth="4" />
      {tube('M6 90L38 58', 9, '#E4822E')}{tube('M94 90L62 58', 9, '#E4822E')}<path d="M26 47H74V56H26Z" fill="#C9A24C" /><circle cx="42" cy="54" r="6" fill="#F2C9A2" /><circle cx="58" cy="54" r="6" fill="#F2C9A2" />
    </>
  ),
  窓: (
    <>
      <path d="M12 28H88V74H12Z" fill="#F3E3C3" /><path d="M46 2H56V16H46Z" fill="#A9412F" /><path d="M2 34Q14 12 32 10H68Q86 12 98 34Q50 20 2 34Z" fill="#4C5F6B" />
      <circle cx="50" cy="50" r="19" fill="#FFE59A" /><path d="M50 31V69M31 50H69" stroke="#B9793F" strokeWidth="4" /><circle cx="50" cy="50" r="19" fill="none" stroke="#7A4A2A" strokeWidth="4" />
      <path d="M22 78q-8-6-4-14q8 4 4 14M50 80q-7-6-3-14q9 4 3 14M80 78q-4-9 5-14q5 9-5 14" fill="#6FB34F" /><circle cx="20" cy="70" r="6" fill="#D98BA0" /><circle cx="50" cy="73" r="6" fill="#F5C93B" /><circle cx="83" cy="70" r="6" fill="#D98BA0" /><path d="M8 78H92L86 96H14Z" fill="#B9793F" />
    </>
  ),
  明: (
    <>
      <path d="M46 6H94V94H28Q46 60 46 6Z" fill="#22496B" /><path d="M80 14Q50 24 56 56Q62 80 84 82Q92 80 92 74Q72 68 70 46Q70 26 80 14Z" fill="#FFF6D8" />
      <path d="M27 15V7M27 67V75M4 41H1M12 25L6 19M12 57L6 63" stroke="#E4822E" strokeWidth="4" /><circle cx="28" cy="41" r="18" fill="#F5A03B" /><circle cx="28" cy="41" r="7" fill="#F9C97A" stroke="none" />
    </>
  ),
  朝: (
    <>
      <path d="M60 10H94V94H44Q60 60 60 10Z" fill="#BCD9E8" /><path d="M84 18Q62 26 65 52Q68 74 84 80Q90 78 91 74Q76 66 75 48Q74 30 84 18Z" fill="#FFF6D8" />
      <path d="M32 23V6M20 27L13 12M44 27L51 12M12 38L3 31M9 52H1" stroke="#F0A04B" strokeWidth="4" /><circle cx="32" cy="48" r="18" fill="#E4572E" /><path d="M20 47q3 4 7 0M37 47q3 4 7 0M27 54q5 5 10 0" fill="none" />
      <path d="M2 68Q30 60 60 68V96H2Z" fill="#8DBA56" /><path d="M14 82q-6-3-7-11M14 82q0-7 2-12M14 82q5-3 8-9M34 92q-6-3-7-13M34 92q0-9 2-15M34 92q6-3 9-11M52 82q-5-3-6-9M52 82q1-6 4-10" fill="none" stroke="#3F7A34" strokeWidth="3" />
    </>
  ),
  今: (
    <>
      <path d="M50 30V44" strokeWidth="4" /><circle cx="42" cy="66" r="24" fill="#E9B43C" /><circle cx="42" cy="66" r="13" fill="#F5D67A" /><path d="M38 40L50 34L54 44" fill="none" strokeWidth="3" />
      {tube('M80 62L58 92', 5, '#B9793F')}<path d="M68 54Q74 46 82 50T88 64Q82 72 74 68T68 54Z" fill="#D8432B" /><path d="M8 46q-6 10-4 22M94 78q4 8 0 16" fill="none" strokeWidth="3" />
      <path d="M50 2L98 50L90 58L50 22L10 58L2 50Z" fill="#4C5F6B" /><path d="M22 36L30 42M36 22L43 28M64 22L57 28M78 36L70 42" stroke="#8CA3AE" strokeWidth="3" />
    </>
  ),
  新: (
    <>
      <path d="M26 56H36V96H26Z" fill="#8A5A34" /><path d="M31 3L48 26H42L56 46H48L58 66H4L14 46H6L20 26H14Z" fill="#4E9A7B" /><path d="M36 74L50 68L44 82Z" fill="#F5E0B0" />
      {tube('M80 14V93', 7, '#B9793F')}<path d="M88 12V44H72Q62 50 52 62Q54 34 58 22L72 14Z" fill="#B8C4CA" /><path d="M58 24Q55 40 54 56" fill="none" stroke="#fff" strokeWidth="4" />
    </>
  ),
  始: (
    <>
      <path d="M20 46H32Q44 64 46 94H4Q8 64 20 46Z" fill="#D8432B" /><path d="M16 28H34L38 50H12Z" fill="#F5C93B" />{tube('M16 32L6 46M34 32L50 46', 6, '#F5C93B')}<circle cx="25" cy="17" r="11" fill="#F2C9A2" /><path d="M14 18Q12 4 25 4T36 18Q30 12 25 10Q20 14 14 18Z" fill="#22252A" /><path d="M21 19v2M29 19v2" />
      <path d="M72 62Q69 44 71 30" fill="none" stroke="#4E8A3A" strokeWidth="5" /><path d="M71 32Q50 32 52 12Q72 12 71 32ZM71 38Q74 20 94 22Q92 42 71 38Z" fill="#8DBA56" /><path d="M56 68H88L84 94H60Z" fill="#C46A3F" /><path d="M52 58H92V70H52Z" fill="#D98757" />
    </>
  ),
  行: (
    <>
      <path d="M4 4H96V96H4Z" fill="#A9CC7C" /><path d="M36 4H64V37H96V63H64V96H36V63H4V37H36Z" fill="#EBD9AE" /><path d="M50 10V30M50 70V90M10 50H30M70 50H90" stroke="#C4A96A" strokeWidth="3" strokeDasharray="6 7" />
      <path d="M10 14H26V28H10Z" fill="#F3E3C3" /><path d="M6 16L18 6L30 16Z" fill="#4C5F6B" /><circle cx="82" cy="18" r="10" fill="#4E9A7B" /><circle cx="17" cy="82" r="10" fill="#4E9A7B" /><circle cx="84" cy="80" r="8" fill="#4E9A7B" />
      {tube('M47 62L42 72M52 62L58 71', 4, '#2F6F8F')}<path d="M42 46H57L58 63H41Z" fill="#E4822E" /><circle cx="50" cy="38" r="9" fill="#F2C9A2" /><path d="M41 38Q41 28 50 28T59 38Q50 32 41 38Z" fill="#22252A" />
    </>
  ),
  // 17폭
  路: (
    <>
      <path d="M2 4H98V96H2Z" fill="#A9CC7C" /><path d="M46 96Q42 74 64 60T62 34Q58 20 66 4H82Q74 22 80 34Q92 54 78 68T86 96Z" fill="#EBD9AE" /><path d="M66 90Q62 76 74 64T72 38Q69 24 73 12" fill="none" stroke="#C4A96A" strokeWidth="3" strokeDasharray="6 7" />
      <path d="M14 26Q14 14 22 14T30 28L28 44Q22 50 16 44Z" fill="#F2C9A2" /><circle cx="14" cy="11" r="4" fill="#F2C9A2" /><circle cx="21" cy="8" r="3.5" fill="#F2C9A2" /><circle cx="27" cy="9" r="3" fill="#F2C9A2" /><circle cx="32" cy="12" r="3" fill="#F2C9A2" /><path d="M18 68Q18 56 26 56T34 70L32 86Q26 92 20 86Z" fill="#F2C9A2" /><circle cx="18" cy="53" r="4" fill="#F2C9A2" /><circle cx="25" cy="50" r="3.5" fill="#F2C9A2" /><circle cx="31" cy="51" r="3" fill="#F2C9A2" /><circle cx="36" cy="54" r="3" fill="#F2C9A2" />
    </>
  ),
  遠: (
    <>
      <path d="M34 44L56 8L70 30L78 20L97 46V62H34Z" fill="#A9C7B6" /><path d="M34 54Q64 44 97 54V76H34Z" fill="#C9D98A" /><path d="M66 40H76V50H66Z" fill="#F3E3C3" /><path d="M62 41L71 31L80 41Z" fill="#D8432B" /><path d="M69 50Q62 58 70 64T62 78H76Q82 66 75 60T73 50Z" fill="#EBD9AE" strokeWidth="1.500" />
      {way}{guy(18, 84, 0.8, '#F5C93B')}
    </>
  ),
  近: (
    <>
      <path d="M50 34H92V78H50Z" fill="#F3E3C3" /><path d="M62 50H78V78H62Z" fill="#7A4A2A" /><path d="M40 38Q52 12 70 10T98 38Q70 28 40 38Z" fill="#E3BD6B" />
      {way}{guy(34, 82, 0.95, '#F5C93B')}<path d="M44 66H56M51 61L57 66L51 71" fill="none" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  向: (
    <>
      <path d="M16 38H84V94H16Z" fill="#F3E3C3" /><path d="M6 40L46 8L94 40Z" fill="#4C5F6B" /><path d="M36 50H64V70H36Z" fill="#FFE59A" /><path d="M50 50V70M36 60H64" stroke="#7A4A2A" strokeWidth="3" />
      <path d="M24 78H66V72L84 83L66 94V88H24Z" fill="#D8432B" />
    </>
  ),
  速: (
    <>
      {way}<path d="M2 22H26M8 34H30M34 62H46" stroke="#5FA3BF" strokeWidth="4" />
      {tube('M60 56L44 62L38 74M62 56L74 64L72 78', 7, '#2F6F8F')}{tube('M60 34L46 44M64 34L78 44L86 36', 6, '#F2C9A2')}<path d="M54 30Q62 26 70 30L68 58H54Z" fill="#E4822E" /><circle cx="68" cy="17" r="12" fill="#F2C9A2" /><path d="M56 18Q50 14 44 16M56 14Q54 3 68 4T80 14Q68 10 56 18Z" fill="#22252A" /><path d="M73 17v2" strokeWidth="3" />
    </>
  ),
  急: (
    <>
      <path d="M26 52Q24 14 50 12T74 52Q50 64 26 52Z" fill="#F2C9A2" /><path d="M26 34Q22 6 50 6T74 34Q62 18 50 18T26 34Z" fill="#22252A" /><path d="M36 30L44 33M64 30L56 33M39 38v2M61 38v2" strokeWidth="3" /><ellipse cx="50" cy="49" rx="6" ry="5" fill="#D8432B" /><path d="M82 14Q90 26 82 30Q74 26 82 14ZM14 20Q22 32 14 36Q6 32 14 20Z" fill="#5FA3BF" />
      <path d="M50 96Q26 82 30 70Q36 60 50 70Q64 60 70 70Q74 82 50 96Z" fill="#D8432B" /><path d="M20 68L10 62M18 80H6M80 68L90 62M82 80H94" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  高: (
    <>
      <path d="M34 28H66V46H34Z" fill="#F3E3C3" /><path d="M42 32H58V46H42Z" fill="#7A4A2A" /><path d="M14 30Q32 20 38 12H62Q68 20 86 30Q50 20 14 30Z" fill="#4C5F6B" /><path d="M50 3V12" strokeWidth="5" />
      <path d="M22 58H78V95H22Z" fill="#CFC7B4" /><path d="M38 95V76Q50 60 62 76V95Z" fill="#7A4A2A" /><path d="M10 60Q26 54 32 46H68Q74 54 90 60Q50 52 10 60Z" fill="#4C5F6B" /><path d="M24 70H34M66 70H76M24 84H34M66 84H76" stroke="#8F8875" strokeWidth="3" />
    </>
  ),
  石: (
    <>
      <path d="M22 8H92L84 22H54Q44 52 10 78L4 60Q26 44 32 24H18Z" fill="#8F9A84" /><path d="M36 54Q48 44 66 48T82 66Q84 84 70 86H40Q28 84 30 70Z" fill="#B8B2A2" /><path d="M44 58Q52 54 60 56M42 74L52 70L58 78M70 62L74 72" fill="none" stroke="#7E7868" strokeWidth="3" /><path d="M4 90H96" stroke="#6FB34F" strokeWidth="6" />
    </>
  ),
  通: (
    <>
      <path d="M32 76V34Q36 8 64 8T96 34V76Z" fill="#A9A294" /><path d="M46 76V44Q48 24 64 24T82 44V76Z" fill="#FFF3CF" /><path d="M58 76L62 54H68L72 76Z" fill="#EBD9AE" /><path d="M38 36L46 40M44 20L51 27M64 9V23M84 20L77 27M91 36L82 40M34 56H46M82 56H95" stroke="#6F6A5C" strokeWidth="3" /><circle cx="65" cy="42" r="7" fill="#F5A03B" />
      {way}<path d="M22 86H72M64 80L73 86L64 92" fill="none" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  別: (
    <>
      <path d="M6 30Q6 12 25 14T44 30Q44 46 25 48T6 30Z" fill="#8DBA56" /><path d="M25 14Q26 8 32 5" fill="none" strokeWidth="4" /><path d="M4 76Q4 60 25 60T46 76Q46 92 25 92T4 76Z" fill="#E4822E" /><path d="M12 60L22 62L25 54L28 62L38 60L31 68H19Z" fill="#6FB34F" />
      <path d="M72 4Q88 16 86 60H70Z" fill="#D5DDE0" /><path d="M68 60H88V67H68Z" fill="#F5C93B" /><path d="M73 67H83V96H73Z" fill="#7A4A2A" /><path d="M56 6V94" stroke="#D8432B" strokeWidth="4" strokeDasharray="7 8" />
    </>
  ),
  // 18폭
  樹: (
    <>
      <path d="M40 58H58Q56 78 66 95H32Q42 78 40 58Z" fill="#8A5A34" /><path d="M20 60Q2 56 8 40Q4 24 22 22Q30 2 50 8Q70 2 78 22Q96 24 92 42Q96 58 78 60Q50 72 20 60Z" fill="#4E9A7B" /><path d="M26 34q8-8 16 0M52 26q8-8 16 0M44 48q8-8 16 0" fill="none" stroke="#2E6B54" strokeWidth="3" /><path d="M4 95H96" stroke="#6FB34F" strokeWidth="6" />
    </>
  ),
  根: (
    <>
      <path d="M2 40H98V97H2Z" fill="#B98552" /><path d="M2 40H98" stroke="#6FB34F" strokeWidth="7" /><path d="M42 40Q42 20 26 6Q22 26 42 40ZM52 40Q46 18 54 3Q62 20 52 40ZM58 40Q62 22 80 8Q82 28 58 40Z" fill="#6FB34F" />
      <path d="M36 38H64Q70 56 54 74Q52 84 50 92Q48 84 46 74Q30 56 36 38Z" fill="#FFFDF4" /><path d="M36 38H64V46Q50 52 35 46Z" fill="#8DBA56" /><path d="M36 60Q24 62 18 72M42 72Q32 76 30 88M62 60Q76 62 82 72M57 72Q68 76 70 88" fill="none" stroke="#FFFDF4" strokeWidth="4" />
    </>
  ),
  綠: (
    <>
      <path d="M8 14H38V24H8ZM8 66H38V76H8Z" fill="#B9793F" /><path d="M12 24H34V66H12Z" fill="#6FB34F" /><path d="M12 34L34 30M12 44L34 40M12 54L34 50M12 63L34 60" stroke="#3F7A34" strokeWidth="3" /><path d="M34 62Q50 88 72 78" fill="none" stroke="#6FB34F" strokeWidth="5" />
      <path d="M70 94Q66 60 70 34" fill="none" stroke="#3F7A34" strokeWidth="5" /><path d="M70 38Q54 22 70 4Q88 22 70 38ZM69 60Q46 58 46 38Q68 38 69 60ZM71 60Q96 58 96 38Q72 38 71 60ZM70 84Q52 82 52 66Q68 68 70 84ZM72 84Q90 82 92 68Q74 68 72 84Z" fill="#8DBA56" />
    </>
  ),
  果: (
    <>
      <path d="M44 50H57L60 95H41Z" fill="#8A5A34" /><path d="M46 62L16 78M55 62L88 78" stroke="#8A5A34" strokeWidth="6" /><path d="M16 50Q8 30 24 18Q38 4 52 8Q74 4 82 22Q92 40 80 52Q48 60 16 50Z" fill="#6FB34F" /><circle cx="34" cy="26" r="9" fill="#D8432B" /><circle cx="62" cy="22" r="9" fill="#D8432B" /><circle cx="48" cy="42" r="9" fill="#D8432B" /><circle cx="74" cy="42" r="9" fill="#D8432B" /><circle cx="14" cy="82" r="8" fill="#D8432B" /><circle cx="86" cy="82" r="8" fill="#D8432B" />
    </>
  ),
  李: (
    <>
      <path d="M44 6H53V44H44Z" fill="#8A5A34" /><path d="M4 30Q10 6 34 10Q50 -2 66 10Q92 6 96 32Q74 44 50 36Q24 44 4 30Z" fill="#6FB34F" /><path d="M20 34V42M78 34V42M34 36V44" strokeWidth="3" /><circle cx="20" cy="47" r="8" fill="#8E4A8B" /><circle cx="78" cy="47" r="8" fill="#8E4A8B" /><circle cx="34" cy="20" r="7" fill="#8E4A8B" /><circle cx="66" cy="20" r="7" fill="#8E4A8B" />
      {tube('M44 72L30 56M56 72L72 58', 5, '#F2C9A2')}{guy(50, 97, 0.8, '#F5C93B')}
    </>
  ),
  朴: (
    <>
      <path d="M26 6V90" stroke="#4E8A3A" strokeWidth="5" /><path d="M26 34Q4 34 6 14Q26 16 26 34ZM26 62Q6 64 4 44Q24 42 26 62ZM26 30Q42 30 46 14Q28 12 26 30Z" fill="#6FB34F" /><path d="M26 22Q50 24 62 36" fill="none" stroke="#4E8A3A" strokeWidth="4" />
      <path d="M62 36Q38 40 36 64T64 94T94 64Q92 38 62 36Z" fill="#E6E6A8" /><path d="M50 48Q44 56 46 70" fill="none" stroke="#fff" strokeWidth="5" /><path d="M58 38Q62 26 70 28" fill="none" stroke="#4E8A3A" strokeWidth="5" />
    </>
  ),
  風: (
    <>
      <path d="M26 14Q66 4 78 14Q74 50 92 78Q56 74 14 82Q30 50 26 14Z" fill="#F6EEDC" /><path d="M26 32Q52 24 78 32M24 52Q52 44 83 52" fill="none" stroke="#C4A96A" strokeWidth="3" /><path d="M20 6V96" stroke="#8A5A34" strokeWidth="6" />
      <path d="M2 40H42Q56 40 54 30T42 28M2 58H58Q72 60 68 70T56 70M2 74H30" fill="none" stroke="#5FA3BF" strokeWidth="5" />
    </>
  ),
  庭: (
    <>
      <path d="M8 60H92V96H8Z" fill="#EBD9AE" /><path d="M24 32H80V62H24Z" fill="#F3E3C3" /><path d="M44 40H60V62H44Z" fill="#7A4A2A" /><path d="M6 36Q22 12 36 10H68Q84 12 98 36Q50 24 6 36Z" fill="#4C5F6B" />
      <path d="M14 66Q12 58 22 58T30 66Q32 82 22 82T14 66Z" fill="#7A4A2A" /><path d="M15 56H29V61H15Z" fill="#A9673F" /><circle cx="60" cy="80" r="8" fill="#F5C93B" /><path d="M67 78L74 80L67 83Z" fill="#E4822E" /><path d="M63 78v1M58 88v5M63 88v5" strokeWidth="3" /><path d="M84 90q-8-4-6-14q8 4 6 14q-1-12 8-14q2 10-8 14" fill="#6FB34F" />
    </>
  ),
  園: (
    <>
      <path d="M12 12H88V90H12Z" fill="#C9D98A" /><path d="M46 44H54V66H46Z" fill="#8A5A34" /><circle cx="50" cy="34" r="17" fill="#4E9A7B" /><path d="M26 70q-6-6-3-14q8 4 3 14M74 70q-6-6-3-14q8 4 3 14" fill="#6FB34F" /><circle cx="25" cy="54" r="6" fill="#D98BA0" /><circle cx="74" cy="54" r="6" fill="#F5C93B" />
      <path d="M8 18H92M8 80H92" stroke="#B9793F" strokeWidth="6" /><path d="M8 10H18V94H8ZM82 10H92V94H82Z" fill="#D9A567" /><path d="M28 72H36V94H28ZM46 72H54V94H46ZM64 72H72V94H64Z" fill="#D9A567" />
    </>
  ),
  本: (
    <>
      <path d="M40 34H56L60 80H36Z" fill="#8A5A34" /><path d="M46 78Q30 88 12 90M48 80V97M52 78Q68 88 88 90" fill="none" stroke="#8A5A34" strokeWidth="6" /><path d="M8 46Q8 26 28 24Q34 4 50 6T72 24Q92 26 92 46Q70 56 48 48Q28 56 8 46Z" fill="#6FB34F" />
      <path d="M24 70Q48 82 72 70" fill="none" stroke="#D8432B" strokeWidth="7" /><path d="M92 66H78M84 60L77 66L84 72" fill="none" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  // 19폭
  雪: (
    <>
      <path d="M22 36Q4 34 8 20Q12 8 28 12Q40 -4 58 8Q78 2 84 16Q98 20 92 32Q86 38 74 36Z" fill="#DCE8EE" /><path d="M26 46V58M20 49L32 55M32 49L20 55M50 46V58M44 49L56 55M56 49L44 55M74 46V58M68 49L80 55M80 49L68 55" stroke="#5FA3BF" strokeWidth="3" />
      <path d="M4 96Q10 74 32 76Q46 62 62 74Q88 70 96 96Z" fill="#FFFFFF" /><circle cx="54" cy="70" r="11" fill="#fff" /><path d="M50 68v2M58 68v2" strokeWidth="3" /><path d="M54 73L62 75" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  野: (
    <>
      <path d="M2 4H98V50H2Z" fill="#CFE6EE" /><path d="M2 44Q50 34 98 44V96H2Z" fill="#8DBA56" /><path d="M8 40V26H34V40Z" fill="#F3E3C3" /><path d="M2 28Q20 6 40 28Z" fill="#E3BD6B" /><path d="M46 42L30 96M58 42L58 96M70 42L88 96" stroke="#4E8A3A" strokeWidth="4" />
      <path d="M14 62q-6-5-4-13q7 4 4 13q0-9 8-12q0 8-8 12M76 76q-6-5-4-13q7 4 4 13q0-9 8-12q0 8-8 12M44 84q-6-5-4-13q7 4 4 13q0-9 8-12q0 8-8 12" fill="#D9E8A4" /><circle cx="82" cy="18" r="9" fill="#F5C93B" />
    </>
  ),
  陽: (
    <>
      <path d="M2 96V30Q12 8 26 22Q40 40 46 64Q60 80 98 84V96Z" fill="#6FB34F" /><path d="M66 6V-1M66 58V66M40 32H33M92 32H100M48 14L42 8M84 14L90 8M48 50L42 56M84 50L90 56" stroke="#E4822E" strokeWidth="4" /><circle cx="66" cy="32" r="20" fill="#F5A03B" />
      <path d="M60 72L52 82M72 72V84M84 70L92 82" stroke="#F5C93B" strokeWidth="5" /><path d="M20 60q-6-6-3-14q8 4 3 14q0-10 8-12q1 8-8 12" fill="#D9E8A4" />
    </>
  ),
  溫: (
    <>
      <path d="M20 14Q30 24 24 30Q14 32 14 24ZM14 38Q24 46 18 53Q8 54 8 46ZM22 62Q30 72 22 78Q12 78 14 70Z" fill="#5FA3BF" />
      <path d="M46 34q-7-8 0-15t0-14M62 30q-7-8 0-15t0-14M78 34q-7-8 0-15t0-14" fill="none" stroke="#E4822E" strokeWidth="4" /><circle cx="60" cy="48" r="12" fill="#F2C9A2" /><path d="M48 46Q48 34 60 34T72 46Q60 38 48 46Z" fill="#22252A" /><path d="M55 48q2 3 4 0M62 48q2 3 4 0" fill="none" /><path d="M34 58H90V68H34Z" fill="#8CC4DA" /><path d="M30 64H94L88 94H36Z" fill="#B9793F" /><path d="M33 78H91" stroke="#F5C93B" strokeWidth="5" />
    </>
  ),
  淸: (
    <>
      <path d="M18 8Q28 18 22 25Q12 26 12 18ZM12 34Q22 42 16 49Q6 50 6 42Z" fill="#5FA3BF" /><path d="M30 6H98V96H6V70Q30 62 30 6Z" fill="#A9DCEC" /><path d="M42 22q8-7 16 0t16 0t16 0M36 84q8-7 16 0t16 0t16 0" fill="none" stroke="#fff" strokeWidth="5" />
      <path d="M44 52Q58 36 78 52L90 42V64L78 54Q58 70 44 52Z" fill="#E4822E" /><path d="M53 50v1" strokeWidth="4" /><path d="M64 45Q60 52 64 60" fill="none" /><circle cx="38" cy="42" r="4" fill="#fff" /><circle cx="34" cy="31" r="3" fill="#fff" />
    </>
  ),
  光: (
    <>
      <path d="M48 26V2M34 30L22 12M62 30L76 12M28 42L8 34M70 42L92 34" stroke="#F0A04B" strokeWidth="6" /><path d="M36 48Q30 30 48 18Q66 30 60 48Z" fill="#F5C93B" /><path d="M43 46Q42 36 48 30Q55 38 53 46Z" fill="#E4572E" />
      <path d="M14 48H86V58H14Z" fill="#C9A24C" /><path d="M36 58H46Q42 82 14 92L10 86Q32 74 36 58ZM52 58H62V80Q64 88 76 86T84 72H90Q92 96 72 95T52 80Z" fill="#C9A24C" />
    </>
  ),
  消: (
    <>
      <path d="M18 10Q28 20 22 27Q12 28 12 20ZM12 34Q22 42 16 49Q6 50 6 42ZM18 60Q28 70 22 78Q10 80 12 70Z" fill="#5FA3BF" /><path d="M58 40q-12-9 0-18t0-20M74 36q-10-8 0-15t0-14" fill="none" stroke="#8F9A9E" strokeWidth="5" />
      <path d="M60 74Q46 66 54 52Q58 58 62 44Q80 58 72 72Z" fill="#E4822E" /><path d="M30 44Q46 46 52 62M28 58Q40 60 46 72" fill="none" stroke="#5FA3BF" strokeWidth="6" />
      <path d="M36 74L88 88M88 74L36 88" stroke="#8A5A34" strokeWidth="9" />
    </>
  ),
  夜: (
    <>
      <path d="M2 2H98V98H2Z" fill="#22496B" /><path d="M66 10Q42 18 46 44T80 66Q92 62 94 56Q70 56 64 38Q60 22 66 10Z" fill="#F5C93B" /><path d="M20 12v10M15 17h10M34 36v8M30 40h8M86 18v10M81 23h10" stroke="#FFF6D8" strokeWidth="3" />
      <path d="M14 70H54V94H14Z" fill="#4C5F6B" /><path d="M6 72L34 48L62 72Z" fill="#33424C" /><path d="M26 76H42V88H26Z" fill="#FFE59A" /><path d="M2 95H98" stroke="#14304A" strokeWidth="6" />
    </>
  ),
  晝: (
    <>
      <path d="M2 2H98V88H2Z" fill="#BFE3F0" /><circle cx="50" cy="28" r="17" fill="#F5C93B" /><path d="M50 4V-1M24 28H16M76 28H84M32 10L26 4M68 10L74 4M32 46L26 52M68 46L74 52" stroke="#E4822E" strokeWidth="4" /><path d="M4 30Q4 22 12 24Q18 16 24 26Q28 34 18 34H8Q4 34 4 30ZM74 56Q74 48 82 50Q90 44 94 54Q96 60 88 60H78Q74 60 74 56Z" fill="#fff" />
      <path d="M2 80Q50 70 98 80V98H2Z" fill="#8DBA56" />{guy(34, 92, 0.75, '#D8432B')}{guy(64, 92, 0.75, '#5FA3BF')}<circle cx="49" cy="86" r="6" fill="#fff" />
    </>
  ),
  昨: (
    <>
      <path d="M6 16H50V70H6Z" fill="#FFFDF4" /><path d="M6 16H50V30H6Z" fill="#D8432B" /><path d="M16 10V21M40 10V21" strokeWidth="5" /><path d="M16 40L40 62M40 40L16 62" stroke="#D8432B" strokeWidth="6" />
      <path d="M58 30H98V76H58Z" fill="#FFFDF4" /><path d="M58 30H98V42H58Z" fill="#5FA3BF" /><path d="M66 25V34M90 25V34" strokeWidth="4" /><circle cx="78" cy="59" r="8" fill="#F5C93B" /><path d="M80 84Q56 98 32 82M42 78L30 80L34 93" fill="none" stroke="#E4822E" strokeWidth="5" />
    </>
  ),
  // 20폭
  米: (
    <>
      <path d="M46 44Q38 24 46 4Q56 24 52 44ZM38 46Q20 40 16 20Q34 26 42 42ZM60 46Q78 40 82 20Q64 26 56 42Z" fill="#FFFDF4" /><path d="M10 48H88V56Q92 80 76 95H22Q6 80 10 56Z" fill="#D9A567" /><path d="M14 50Q50 30 84 50Q50 60 14 50Z" fill="#FFFDF4" /><path d="M10 68Q50 78 88 68" fill="none" stroke="#97742E" strokeWidth="5" /><path d="M34 49h5M50 45h5M62 50h5M46 53h5" stroke="#B8B2A2" strokeWidth="3" />
    </>
  ),
  飮: (
    <>
      <path d="M42 96Q42 68 66 66T96 96Z" fill="#5FA3BF" /><circle cx="68" cy="40" r="24" fill="#F2C9A2" /><path d="M46 32Q48 10 70 12T93 42Q86 28 70 26Q56 26 46 32Z" fill="#22252A" /><path d="M58 38q4 4 8 0M76 38q4 4 8 0" fill="none" strokeWidth="3" />
      <path d="M8 30L52 46Q50 66 32 64T8 30Z" fill="#C46A3F" /><path d="M10 32L50 47L46 52Q26 48 10 32Z" fill="#8CC4DA" />{tube('M50 82L34 66', 8, '#5FA3BF')}<circle cx="32" cy="66" r="6" fill="#F2C9A2" /><path d="M18 74Q26 84 20 90Q10 90 12 82Z" fill="#5FA3BF" />
    </>
  ),
  油: (
    <>
      <path d="M20 12Q30 22 24 30Q14 32 14 22ZM12 36Q22 46 16 53Q6 54 6 46ZM20 64Q30 76 24 84Q12 86 12 76Z" fill="#E9B43C" /><path d="M50 22H72V38H50Z" fill="#A9673F" /><path d="M46 14H76V24H46Z" fill="#8A5A34" /><path d="M50 36H72Q94 46 88 70Q86 88 76 94H46Q36 88 34 70Q28 46 50 36Z" fill="#7A4A2A" /><path d="M60 48Q74 64 66 74Q60 80 52 74Q46 64 60 48Z" fill="#F5C93B" /><path d="M42 52Q36 62 40 72" fill="none" stroke="#C98F55" strokeWidth="4" />
    </>
  ),
  苦: (
    <>
      <path d="M48 32Q20 32 16 10Q42 8 48 32ZM50 32Q42 12 52 0Q62 14 50 32ZM52 32Q58 8 84 10Q80 32 52 32Z" fill="#4E8A3A" /><path d="M49 30V44" stroke="#4E8A3A" strokeWidth="5" />
      <circle cx="48" cy="66" r="29" fill="#F2C9A2" /><path d="M28 54L40 60L28 65M68 54L56 60L68 65" fill="none" strokeWidth="4" /><path d="M34 78Q48 68 62 78Z" fill="#8E2B22" /><path d="M42 76H56V84Q49 92 42 84Z" fill="#E98A8A" /><path d="M84 46Q92 56 84 61Q76 56 84 46Z" fill="#5FA3BF" />
    </>
  ),
  分: (
    <>
      <path d="M36 14Q8 20 8 50Q20 56 34 50Z" fill="#F6EEDC" /><path d="M60 14Q90 20 92 46Q78 54 62 48Z" fill="#F6EEDC" /><path d="M14 40Q24 44 34 40M62 38Q76 42 88 36" fill="none" stroke="#D98BA0" strokeWidth="5" />
      <path d="M44 6Q58 14 56 56H42Z" fill="#D5DDE0" /><path d="M38 56H60V64H38Z" fill="#F5C93B" /><path d="M43 64H55V94H43Z" fill="#7A4A2A" /><path d="M26 68L12 82M12 70V82H24M72 66L88 80M88 68V80H76" fill="none" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  半: (
    <>
      <path d="M46 8A42 42 0 0 0 46 92Z" fill="#4E8A3A" /><path d="M46 16A34 34 0 0 0 46 84Z" fill="#FFFDF4" /><path d="M46 21A29 29 0 0 0 46 79Z" fill="#E4572E" /><path d="M30 38v5M36 58v5M26 54v5M39 32v5" strokeWidth="4" /><path d="M56 8A42 42 0 0 1 56 92Z" fill="#fff" stroke="#8F8875" strokeDasharray="6 7" strokeWidth="3" /><path d="M51 0V100" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  多: (
    <>
      {[[50, 16], [36, 36], [64, 36], [22, 57], [50, 57], [78, 57]].map(([x, y]) => <g key={`${x}${y}`}><path d={`M${x - 14} ${y + 6}Q${x - 14} ${y - 12} ${x} ${y - 12}T${x + 14} ${y + 6}Q${x} ${y + 13} ${x - 14} ${y + 6}Z`} fill="#FFFDF4" /><path d={`M${x - 5} ${y - 5}L${x} ${y}L${x + 5} ${y - 5}`} fill="none" stroke="#C4A96A" /></g>)}
      <path d="M4 68H96L88 80H12Z" fill="#D9A567" /><path d="M26 80H74V94H26Z" fill="#B9793F" />
    </>
  ),
  合: (
    <>
      <path d="M44 12Q44 4 50 4T56 12Z" fill="#C9A24C" /><path d="M8 44Q10 14 50 12T92 44Z" fill="#F0E6CE" /><path d="M22 34Q32 22 46 22" fill="none" stroke="#fff" strokeWidth="5" /><path d="M8 44H92V50H8Z" fill="#C9A24C" />
      <path d="M12 62H88Q86 92 62 94H38Q14 92 12 62Z" fill="#F0E6CE" /><path d="M12 62H88V69H12Z" fill="#5FA3BF" /><path d="M2 44V62M-1 57L2 62L6 57M98 62V46M95 51L98 46L101 51" fill="none" stroke="#D8432B" strokeWidth="3" />
    </>
  ),
  待: (
    <>
      <path d="M2 88H98V96H2Z" fill="#EBD9AE" /><path d="M18 26H28V90H18Z" fill="#8A5A34" /><path d="M4 32Q0 10 22 6Q46 8 42 30Q24 42 4 32Z" fill="#4E9A7B" /><path d="M34 72H92V79H34Z" fill="#B9793F" /><path d="M40 79V90M86 79V90" strokeWidth="5" />
      {tube('M58 68L74 70V86', 7, '#2F6F8F')}<path d="M46 44H66L68 72H46Z" fill="#F5C93B" /><circle cx="58" cy="32" r="13" fill="#F2C9A2" /><path d="M45 30Q45 17 58 17T71 30Q58 22 45 30Z" fill="#22252A" /><path d="M58 32v2M66 32v2" strokeWidth="3" />{tube('M62 50L72 44L68 38', 5, '#F5C93B')}<path d="M80 12q2-8 9-5t1 11v4M90 30v.1" fill="none" stroke="#D8432B" strokeWidth="5" />
    </>
  ),
  席: (
    <>
      <path d="M8 34Q50 6 92 34V42H8Z" fill="#4C5F6B" /><path d="M14 42H22V72H14ZM78 42H86V72H78Z" fill="#7A4A2A" /><path d="M20 62H80L98 94H2Z" fill="#E3BF6A" /><path d="M34 62L24 94M50 62V94M66 62L76 94" stroke="#B08A3C" strokeWidth="3" /><path d="M20 62H80L82 67H18ZM5 88H95L98 94H2Z" fill="#D8432B" /><path d="M32 74Q32 70 50 70T68 74Q70 82 50 82T32 74Z" fill="#8E4A8B" />
    </>
  ),
  // 21폭
  病: (
    <>
      <path d="M4 20H12V94H4Z" fill="#7A4A2A" /><path d="M8 76H96V88H8Z" fill="#B9793F" /><path d="M14 58Q14 50 26 50H40V76H14Z" fill="#FFFDF4" /><path d="M40 52Q70 40 94 58V78H36Z" fill="#5FA3BF" /><path d="M40 52L48 78" stroke="#fff" strokeWidth="6" />
      <circle cx="30" cy="44" r="16" fill="#F2C9A2" /><path d="M14 42Q14 27 30 27T46 42Q38 40 30 40T14 42Z" fill="#FFFDF4" /><path d="M22 47q3 3 5 0M33 47q3 3 5 0M27 54q3-3 6 0" fill="none" /><path d="M60 28H92Q90 44 76 44T60 28Z" fill="#7A4A2A" /><path d="M70 21q-5-5 0-9t0-8M82 21q-5-5 0-9t0-8" fill="none" stroke="#8F9A9E" strokeWidth="4" />
    </>
  ),
  醫: (
    <>
      <path d="M16 66Q50 48 84 66L88 97H12Z" fill="#FFFDF4" /><path d="M42 58L50 74L58 58" fill="none" stroke="#5FA3BF" strokeWidth="5" /><circle cx="50" cy="40" r="20" fill="#F2C9A2" /><path d="M36 48Q50 74 64 48Q50 56 36 48Z" fill="#F4F1E8" /><path d="M43 38v3M57 38v3" strokeWidth="3" />
      <path d="M36 26L40 6H60L64 26Z" fill="#4C5F6B" /><path d="M20 28Q50 18 80 28Q50 38 20 28Z" fill="#4C5F6B" /><path d="M66 76H92V96H66Z" fill="#B9793F" /><path d="M72 76V70H86V76" fill="none" strokeWidth="4" /><path d="M79 80V92M73 86H85" stroke="#D8432B" strokeWidth="5" />
    </>
  ),
  藥: (
    <>
      <path d="M50 26Q30 24 28 4Q48 6 50 26ZM50 26Q52 6 74 4Q72 24 50 26Z" fill="#6FB34F" /><path d="M24 40Q50 22 76 40Z" fill="#FFFDF4" /><path d="M46 28H54V34H46Z" fill="#7A4A2A" /><path d="M14 42H86Q92 70 74 84H26Q8 70 14 42Z" fill="#7A4A2A" /><path d="M86 50H98V60H88Z" fill="#B9793F" /><path d="M10 40H90V48H10Z" fill="#A9673F" />
      <path d="M30 58H70V74H30Z" fill="#FFF3CF" /><path d="M50 60V72M43 66H57" stroke="#D8432B" strokeWidth="5" /><path d="M24 97Q22 88 32 86Q36 92 42 85Q50 92 58 85Q64 92 70 86Q80 90 74 97Z" fill="#E4822E" />
    </>
  ),
  身: (
    <>
      <circle cx="50" cy="16" r="13" fill="#F2C9A2" /><path d="M37 15Q37 2 50 2T63 15Q50 6 37 15Z" fill="#22252A" /><path d="M46 17v1M56 17v1" strokeWidth="3" /><path d="M36 32H60Q78 52 70 72H34Z" fill="#F5C93B" />{tube('M38 38L24 58L40 66', 7, '#F5C93B')}{tube('M42 74V94M60 74V94', 8, '#2F6F8F')}<path d="M82 26V94M76 26H88M76 94H88" stroke="#D8432B" strokeWidth="3" />
    </>
  ),
  體: (
    <>
      {tube('M44 40L22 14M56 40L78 14', 7, '#E4822E')}{tube('M44 66L26 94M56 66L74 94', 8, '#2F6F8F')}<path d="M38 36H62L64 68H36Z" fill="#E4822E" /><circle cx="50" cy="22" r="13" fill="#F2C9A2" /><path d="M37 21Q37 8 50 8T63 21Q50 12 37 21Z" fill="#22252A" /><path d="M46 23v1M55 23v1" strokeWidth="3" /><circle cx="21" cy="12" r="5" fill="#F2C9A2" /><circle cx="79" cy="12" r="5" fill="#F2C9A2" /><path d="M6 34q-6 12 0 24M94 34q6 12 0 24" fill="none" stroke="#5FA3BF" strokeWidth="4" />
    </>
  ),
  頭: (
    <>
      <path d="M38 78H62V96H38Z" fill="#F2C9A2" /><path d="M20 44Q20 12 50 12T80 44Q80 84 50 84T20 44Z" fill="#F2C9A2" /><path d="M18 46Q14 6 50 6T82 46Q74 26 50 26T18 46Z" fill="#22252A" /><path d="M38 46v5M62 46v5" strokeWidth="5" /><path d="M42 66q8 6 16 0" fill="none" strokeWidth="3" /><path d="M20 48Q10 46 12 56T22 62M80 48Q90 46 88 56T78 62" fill="#F2C9A2" /><path d="M94 6L84 14M97 22H87M80 2L76 6" stroke="#D8432B" strokeWidth="4" />
    </>
  ),
  目: (
    <>
      <path d="M4 52Q50 6 96 52Q50 98 4 52Z" fill="#FFFFFF" /><circle cx="50" cy="52" r="22" fill="#8A5A34" /><circle cx="50" cy="52" r="11" fill="#22252A" /><circle cx="57" cy="44" r="5" fill="#fff" stroke="none" /><path d="M16 30L8 20M34 18L30 6M50 14V2M66 18L70 6M84 30L92 20" strokeWidth="4" />
    </>
  ),
  弱: (
    <>
      <path d="M8 76Q50 62 92 76Q84 97 50 97T8 76Z" fill="#B9793F" /><path d="M16 84Q50 74 84 84" fill="none" stroke="#7A4A2A" strokeWidth="4" /><ellipse cx="50" cy="58" rx="23" ry="21" fill="#F5C93B" /><circle cx="50" cy="32" r="17" fill="#F5C93B" /><path d="M28 52Q10 46 10 62Q20 72 30 64ZM72 52Q90 46 90 62Q80 72 70 64Z" fill="#F9DD7C" /><path d="M44 36H56L50 44Z" fill="#E4822E" /><path d="M39 28l6 2M61 28l-6 2" strokeWidth="3" /><path d="M46 15q-2-8 4-10M52 15q2-6 8-7" fill="none" strokeWidth="3" /><path d="M76 20Q84 30 76 35Q68 30 76 20Z" fill="#5FA3BF" />
    </>
  ),
  死: (
    <>
      <path d="M50 58Q50 34 34 22Q22 16 16 28" fill="none" stroke="#97742E" strokeWidth="6" /><path d="M16 26Q4 36 12 50Q26 46 16 26Z" fill="#C4A96A" /><path d="M42 32Q56 30 58 46Q44 48 42 32Z" fill="#C4A96A" /><path d="M66 56q-4-6 2-9q10 2 6 9Z" fill="#C4A96A" /><path d="M28 64H72L66 94H34Z" fill="#C46A3F" /><path d="M24 56H76V66H24Z" fill="#D98757" /><path d="M78 88q4-7 13-5q-2 9-13 5" fill="#C4A96A" /><path d="M86 14Q94 25 86 31Q78 25 86 14Z" fill="#5FA3BF" />
    </>
  ),
  幸: (
    <>
      <path d="M50 92Q48 76 52 60" fill="none" stroke="#4E8A3A" strokeWidth="6" /><path d="M50 46Q20 44 24 20Q40 8 50 26Q60 8 76 20Q80 44 50 46Z" fill="#6FB34F" /><path d="M48 48Q30 30 14 42Q4 60 20 66Q24 82 42 74Q52 62 48 48ZM52 48Q70 30 86 42Q96 60 80 66Q76 82 58 74Q48 62 52 48Z" fill="#8DBA56" /><path d="M50 46L36 26M50 46L64 26M48 52L24 56M52 52L76 56" stroke="#3F7A34" strokeWidth="2" /><path d="M10 12v10M5 17h10M90 8v10M85 13h10M88 84v10M83 89h10" stroke="#E9B43C" strokeWidth="4" />
    </>
  ),
  // 22폭
  衣: (
    <>
      <path d="M50 2Q58 2 56 9L50 14M50 14L12 26M50 14L88 26" fill="none" strokeWidth="4" /><path d="M36 20L3 58L20 74L32 56V74H68V56L80 74L97 58L64 20L50 34Z" fill="#D98BA0" /><path d="M36 20L50 50L64 20" fill="none" stroke="#FFFDF4" strokeWidth="7" /><path d="M50 50Q38 66 42 94M50 50Q62 62 58 86" fill="none" stroke="#D8432B" strokeWidth="6" />
    </>
  ),
  服: (
    <>
      <path d="M34 8L4 42L19 56L32 38V46H68V38L81 56L96 42L66 8L50 22Z" fill="#F5C93B" /><path d="M34 8L50 32L66 8" fill="none" stroke="#FFFDF4" strokeWidth="6" /><path d="M32 44H68L90 96H10Z" fill="#D8432B" /><path d="M42 46L34 94M50 46V95M58 46L66 94" strokeWidth="2" /><path d="M50 30Q42 44 46 62M50 30Q58 42 56 56" fill="none" stroke="#5FA3BF" strokeWidth="6" />
    </>
  ),
  美: (
    <>
      <path d="M16 97Q18 72 50 72T84 97Z" fill="#D98BA0" /><path d="M20 46Q14 14 50 14T80 46Q82 66 70 74H30Q18 66 20 46Z" fill="#22252A" /><circle cx="50" cy="50" r="23" fill="#F2C9A2" /><path d="M27 46Q34 30 50 28Q66 30 73 46Q60 40 50 30Q40 40 27 46Z" fill="#22252A" /><path d="M40 50q3 3 6 0M54 50q3 3 6 0M44 61q6 5 12 0" fill="none" strokeWidth="3" /><circle cx="35" cy="57" r="3" fill="#E98A8A" stroke="none" /><circle cx="65" cy="57" r="3" fill="#E98A8A" stroke="none" />
      <circle cx="66" cy="12" r="7" fill="#D8432B" /><circle cx="78" cy="20" r="7" fill="#D8432B" /><circle cx="64" cy="26" r="7" fill="#D8432B" /><circle cx="70" cy="19" r="6" fill="#F5C93B" /><path d="M8 16v12M2 22h12M92 48v10M87 53h10" stroke="#E9B43C" strokeWidth="4" />
    </>
  ),
  黃: (
    <>
      <path d="M6 10H94V20H6Z" fill="#7A4A2A" /><path d="M20 14H80V84Q70 96 60 84T40 84T20 84Z" fill="#F5C93B" /><path d="M36 20V84M52 20V82M66 20V84" stroke="#D9A21E" strokeWidth="4" /><path d="M10 34v10M5 39h10M90 60v10M85 65h10" stroke="#E9B43C" strokeWidth="4" />
    </>
  ),
  銀: (
    <>
      <circle cx="32" cy="62" r="25" fill="#D5DDE0" /><circle cx="32" cy="62" r="14" fill="#FFFDF4" /><path d="M20 34L32 24L44 34L32 44Z" fill="#F2F6F7" /><circle cx="70" cy="68" r="23" fill="#D5DDE0" /><circle cx="70" cy="68" r="13" fill="#FFFDF4" /><path d="M14 56Q16 46 24 42M54 62Q56 54 62 50" fill="none" stroke="#fff" strokeWidth="4" /><path d="M58 24L94 8L97 16L62 32Z" fill="#D5DDE0" /><circle cx="58" cy="28" r="8" fill="#D5DDE0" /><path d="M12 10v12M6 16h12M88 34v10M83 39h10" stroke="#8CA3AE" strokeWidth="4" />
    </>
  ),
  線: (
    <>
      <path d="M8 10H48V22H8ZM8 72H48V84H8Z" fill="#B9793F" /><path d="M12 22H44V72H12Z" fill="#D8432B" /><path d="M12 34L44 29M12 46L44 41M12 58L44 53M12 70L44 65" stroke="#8E2B22" strokeWidth="3" /><path d="M44 66Q60 90 66 60T84 40Q96 44 88 62T74 92" fill="none" strokeWidth="7" /><path d="M44 66Q60 90 66 60T84 40Q96 44 88 62T74 92" fill="none" stroke="#D8432B" strokeWidth="4" /><path d="M74 4L92 34" stroke="#22252A" strokeWidth="6" /><path d="M75 6L91 32" stroke="#D5DDE0" strokeWidth="3" />
    </>
  ),
  表: (
    <>
      <path d="M50 6L94 50L50 94L6 50Z" fill="#FFFDF4" /><path d="M50 6L94 50L50 94L6 50L20 36L42 56L36 22Z" fill="#D8432B" /><path d="M20 36L36 22L42 56Z" fill="#F6EEDC" /><circle cx="62" cy="38" r="7" fill="#F5C93B" /><circle cx="74" cy="54" r="7" fill="#F5C93B" /><circle cx="54" cy="70" r="7" fill="#F5C93B" /><path d="M70 14Q84 6 92 18M84 20L93 20L93 10" fill="none" stroke="#5FA3BF" strokeWidth="4" />
    </>
  ),
  形: (
    <>
      <circle cx="27" cy="27" r="20" fill="#D8432B" /><path d="M54 8H92V46H54Z" fill="#F5C93B" /><path d="M27 54L48 92H6Z" fill="#5FA3BF" /><path d="M73 52L79 66L94 67L82 77L86 92L73 84L60 92L64 77L52 67L67 66Z" fill="#6FB34F" />
    </>
  ),
  用: (
    <>
      <path d="M54 6L60 50L50 60L42 52Z" fill="#D5DDE0" /><path d="M30 10L58 50L50 60L40 56Z" fill="#D5DDE0" /><circle cx="50" cy="54" r="4" fill="#8F9A9E" /><path d="M44 56Q24 58 22 76T38 90Q52 84 50 62M54 60Q74 58 78 74T64 92Q48 88 50 62" fill="none" strokeWidth="11" /><path d="M44 56Q24 58 22 76T38 90Q52 84 50 62M54 60Q74 58 78 74T64 92Q48 88 50 62" fill="none" stroke="#D8432B" strokeWidth="6" /><path d="M84 6H96V94H84Z" fill="#E3BF6A" /><path d="M84 18H90M84 32H92M84 46H90M84 60H92M84 74H90" strokeWidth="3" />
    </>
  ),
  作: (
    <>
      <path d="M8 96Q8 60 32 58T56 96Z" fill="#5FA3BF" /><circle cx="32" cy="38" r="19" fill="#F2C9A2" /><path d="M13 36Q12 17 32 17T51 36Q42 26 32 24Q22 26 13 36Z" fill="#22252A" /><path d="M32 40v2M42 40v2M34 49q4 3 7 0" fill="none" strokeWidth="3" /><path d="M52 64L94 58L97 92L58 96Z" fill="#F5C93B" /><path d="M60 72L90 68" stroke="#D8432B" strokeWidth="4" strokeDasharray="6 5" />{tube('M42 72L62 78', 8, '#5FA3BF')}<circle cx="66" cy="78" r="6" fill="#F2C9A2" /><path d="M68 76L90 30" strokeWidth="4" /><path d="M88 34Q70 20 76 6T96 12" fill="none" stroke="#D8432B" strokeWidth="3" />
    </>
  ),
  // 23폭
  讀: (
    <>
      <circle cx="50" cy="32" r="22" fill="#F2C9A2" /><path d="M28 30Q26 8 50 8T72 30Q62 20 50 18Q38 20 28 30Z" fill="#22252A" /><path d="M40 34v3M60 34v3" strokeWidth="4" /><ellipse cx="50" cy="46" rx="5" ry="4" fill="#D8432B" /><path d="M20 97Q22 62 50 60T80 97Z" fill="#6FB34F" /><path d="M6 60Q28 52 50 64Q72 52 94 60V90Q72 82 50 94Q28 82 6 90Z" fill="#FFFDF4" /><path d="M50 64V94M16 68L38 72M16 78L38 82M62 72L84 68M62 82L84 78" strokeWidth="3" /><path d="M80 34q6-6 0-12M88 40q12-12 0-24" fill="none" stroke="#5FA3BF" strokeWidth="4" />
    </>
  ),
  章: (
    <>
      <path d="M8 4H92V14H8ZM8 86H92V96H8Z" fill="#7A4A2A" /><path d="M16 14H84V86H16Z" fill="#FFFDF4" /><path d="M72 24V72M58 24V76M44 24V70M30 24V56" strokeWidth="5" strokeDasharray="9 5" /><path d="M23 62H38V77H23Z" fill="#D8432B" />
    </>
  ),
  言: (
    <>
      <path d="M12 6H88Q96 6 96 16V44Q96 52 88 52H60L50 64L42 52H12Q4 52 4 44V16Q4 6 12 6Z" fill="#FFFDF4" /><path d="M20 20H80M20 34H62" stroke="#5FA3BF" strokeWidth="6" /><path d="M22 76Q36 64 50 71Q64 64 78 76Q66 96 50 96T22 76Z" fill="#D8432B" /><path d="M28 77Q50 84 72 77Q50 72 28 77Z" fill="#fff" />
    </>
  ),
  訓: (
    <>
      {teacher}{tube('M42 70L58 52', 6, '#8E2B22')}<path d="M58 54L92 18" strokeWidth="5" />{guy(76, 96, 0.85, '#F5C93B')}<path d="M62 4H98V30H62Z" fill="#FFFDF4" /><path d="M70 12H90M70 21H84" strokeWidth="3" />
    </>
  ),
  習: (
    <>
      <path d="M44 34Q28 2 6 8Q8 38 38 48ZM56 34Q72 2 94 8Q92 38 62 48Z" fill="#8CC4DA" /><path d="M16 14Q24 30 38 40M84 14Q76 30 62 40" fill="none" /><ellipse cx="50" cy="56" rx="19" ry="23" fill="#5FA3BF" /><circle cx="43" cy="46" r="3" fill="#22252A" /><circle cx="57" cy="46" r="3" fill="#22252A" /><path d="M45 53H55L50 61Z" fill="#F5C93B" /><path d="M44 78V88M56 78V88" stroke="#E4822E" strokeWidth="4" /><path d="M6 90H94" stroke="#8A5A34" strokeWidth="8" /><path d="M10 54q-6 8 0 16M90 54q6 8 0 16" fill="none" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  題: (
    <>
      <path d="M12 6H76V94H12Z" fill="#FFFDF4" /><path d="M20 14H68V28H20Z" fill="#F5C93B" /><path d="M28 21H60" strokeWidth="4" /><path d="M32 48Q32 38 44 38T56 48Q56 54 44 60V66M44 77v.1" fill="none" stroke="#D8432B" strokeWidth="8" /><path d="M84 28L96 32L82 82L74 88L73 78Z" fill="#6FB34F" /><path d="M74 88L73 78L80 81Z" fill="#22252A" />
    </>
  ),
  第: (
    <>
      <path d="M2 12H98" stroke="#7A4A2A" strokeWidth="7" /><path d="M18 14V26M50 14V26M82 14V26" strokeWidth="3" /><path d="M6 26H30V88H6ZM38 26H62V88H38ZM70 26H94V88H70Z" fill="#E3BF6A" /><circle cx="18" cy="56" r="5" fill="#D8432B" /><circle cx="50" cy="48" r="5" fill="#D8432B" /><circle cx="50" cy="64" r="5" fill="#D8432B" /><circle cx="82" cy="42" r="5" fill="#D8432B" /><circle cx="82" cy="57" r="5" fill="#D8432B" /><circle cx="82" cy="72" r="5" fill="#D8432B" />
    </>
  ),
  科: (
    <>
      <path d="M10 70H78V92H10Z" fill="#D8432B" /><path d="M16 48H84V70H16Z" fill="#5FA3BF" /><path d="M8 26H74V48H8Z" fill="#6FB34F" /><path d="M20 70V92M26 48V70M18 26V48" stroke="#fff" strokeWidth="5" /><path d="M48 76V88M42 82H54M52 54L64 65M64 54L52 65" stroke="#fff" strokeWidth="4" /><circle cx="46" cy="37" r="6" fill="#F5C93B" /><path d="M80 4H92M83 4V18L72 38Q72 44 80 44H94Q100 44 98 38L89 18V4" fill="#E4F1F5" /><path d="M77 32H95L98 40Q96 44 90 44H80Q72 44 74 38Z" fill="#8E4A8B" />
    </>
  ),
  級: (
    <>
      <path d="M2 96V78H26V60H50V42H74V24H98V96Z" fill="#CFC7B4" /><path d="M26 78V94M50 60V94M74 42V94" strokeWidth="2" />{guy(38, 60, 0.75, '#F5C93B')}<path d="M86 24V2" strokeWidth="4" /><path d="M86 3L66 9L86 15Z" fill="#D8432B" /><path d="M6 60L20 46M12 44L21 45L21 54" fill="none" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  意: (
    <>
      <path d="M30 8Q40 -2 52 6Q68 0 74 12Q90 14 88 28Q90 44 72 44H28Q10 44 14 28Q12 12 30 8Z" fill="#FFFDF4" /><path d="M50 40Q32 28 36 18Q44 10 50 20Q56 10 64 18Q68 28 50 40Z" fill="#D8432B" /><circle cx="38" cy="52" r="4" fill="#FFFDF4" /><circle cx="50" cy="74" r="17" fill="#F2C9A2" /><path d="M33 72Q32 55 50 55T67 72Q60 64 50 62Q40 64 33 72Z" fill="#22252A" /><path d="M42 74q3-3 6 0M53 74q3-3 6 0M46 83q4 3 8 0" fill="none" /><path d="M28 98Q32 90 50 90T72 98Z" fill="#5FA3BF" />
    </>
  ),
  // 24폭
  音: (
    <>
      <path d="M22 56Q8 50 10 36Q18 22 34 28Q52 34 54 54Q50 72 36 70Z" fill="#F5C93B" /><circle cx="26" cy="42" r="3" fill="#22252A" /><path d="M10 38L-1 32L8 47Z" fill="#E4822E" transform="translate(2 0)" /><path d="M50 50Q74 40 82 56Q66 74 40 70Z" fill="#E9B43C" /><path d="M36 70V84M46 69V84" stroke="#E4822E" strokeWidth="4" /><path d="M4 88H96" stroke="#8A5A34" strokeWidth="8" /><path d="M62 28V6L84 2V24" fill="none" strokeWidth="5" /><ellipse cx="56" cy="29" rx="7" ry="5" fill="#D8432B" /><ellipse cx="78" cy="25" rx="7" ry="5" fill="#D8432B" />
    </>
  ),
  樂: (
    <>
      <path d="M10 20Q0 46 10 72L44 56V36ZM90 20Q100 46 90 72L56 56V36Z" fill="#D8432B" /><path d="M44 36H56V56H44Z" fill="#F5C93B" /><ellipse cx="10" cy="46" rx="8" ry="28" fill="#FFFDF4" /><ellipse cx="90" cy="46" rx="8" ry="28" fill="#FFFDF4" /><path d="M16 24L84 68M16 68L84 24" stroke="#FFFDF4" strokeWidth="3" /><path d="M20 92L42 74M80 92L60 74" stroke="#B9793F" strokeWidth="6" /><path d="M50 18V4M34 20L28 8M66 20L72 8" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  聞: (
    <>
      <circle cx="56" cy="50" r="32" fill="#F2C9A2" /><path d="M26 42Q26 12 58 12T90 50Q82 30 58 30Q40 30 26 42Z" fill="#22252A" /><path d="M58 50v4M76 50v4M62 66q6 5 12 0" fill="none" strokeWidth="4" /><path d="M34 44Q14 36 14 56T34 70Z" fill="#F2C9A2" /><path d="M30 50Q20 50 24 62" fill="none" strokeWidth="3" /><path d="M4 74Q10 88 24 84L36 72Q30 66 20 72Z" fill="#F2C9A2" /><path d="M10 26Q2 36 4 46M18 16Q10 20 6 26" fill="none" stroke="#5FA3BF" strokeWidth="5" /><path d="M30 98Q34 84 56 84T84 98Z" fill="#F5C93B" />
    </>
  ),
  感: (
    <>
      <circle cx="50" cy="36" r="27" fill="#F2C9A2" /><path d="M23 34Q20 6 50 6T77 34Q66 22 50 20Q34 22 23 34Z" fill="#22252A" /><path d="M34 38q4-5 8 0M58 38q4-5 8 0" fill="none" strokeWidth="4" /><path d="M42 49Q50 60 58 49Z" fill="#D8432B" /><path d="M34 45q-5 8 0 10q5-2 0-10M66 45q-5 8 0 10q5-2 0-10" fill="#5FA3BF" /><path d="M50 97Q24 84 28 72Q36 60 50 74Q64 60 72 72Q76 84 50 97Z" fill="#D8432B" /><path d="M16 66L6 60M14 80H2M84 66L94 60M86 80H98" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  和: (
    <>
      {guy(26, 86, 1.15, '#F5C93B')}{guy(74, 86, 1.15, '#D98BA0')}{tube('M38 50L50 58L62 50', 6, '#F2C9A2')}<path d="M50 24Q38 16 41 8Q46 3 50 10Q54 3 59 8Q62 16 50 24Z" fill="#D8432B" /><path d="M2 90H98V97H2Z" fill="#8DBA56" />
    </>
  ),
  才: (
    <>
      <path d="M22 14Q54 2 86 14Q70 28 54 28T22 14Z" fill="#FFFDF4" /><path d="M36 15Q54 8 72 15" fill="none" stroke="#5FA3BF" strokeWidth="4" /><path d="M54 28V62" stroke="#B9793F" strokeWidth="6" /><path d="M12 24Q6 14 14 6M94 24Q100 14 94 4" fill="none" stroke="#E4822E" strokeWidth="4" />{tube('M46 74L54 60', 6, '#6FB34F')}{guy(42, 98, 0.75, '#6FB34F')}
    </>
  ),
  術: (
    <>
      <path d="M8 60V96M92 60V96" stroke="#8A5A34" strokeWidth="8" /><path d="M4 62Q50 72 96 62" fill="none" stroke="#E9B43C" strokeWidth="5" />{tube('M45 50L38 66M55 50L62 66', 5, '#FFFDF4')}{tube('M42 32L18 28M58 32L82 26', 5, '#D8432B')}<path d="M40 28H60L62 52H38Z" fill="#D8432B" /><circle cx="50" cy="17" r="11" fill="#F2C9A2" /><path d="M39 16Q39 5 50 5T61 16Q50 9 39 16Z" fill="#22252A" /><path d="M46 18v1M54 18v1" strokeWidth="3" /><path d="M82 26L74 6L98 12Z" fill="#F5C93B" />
    </>
  ),
  童: (
    <>
      <circle cx="42" cy="34" r="23" fill="#F2C9A2" /><path d="M19 32Q18 10 42 10T65 32Q54 24 42 22Q30 24 19 32Z" fill="#22252A" /><circle cx="18" cy="18" r="8" fill="#22252A" /><circle cx="66" cy="18" r="8" fill="#22252A" /><path d="M34 36v3M50 36v3M36 46q6 5 12 0" fill="none" strokeWidth="4" /><path d="M24 60H60L68 90H16Z" fill="#F5C93B" />{tube('M30 90V97M54 90V97', 7, '#2F6F8F')}{tube('M60 66L78 60', 6, '#F5C93B')}<path d="M82 36V80" stroke="#B9793F" strokeWidth="4" /><path d="M82 36L82 16L96 26ZM82 36L99 40L92 52ZM82 36L80 54L68 48ZM82 36L66 34L72 20Z" fill="#D8432B" />
    </>
  ),
  特: (
    <>
      <circle cx="18" cy="60" r="13" fill="#D5DDE0" /><circle cx="82" cy="60" r="13" fill="#D5DDE0" /><circle cx="18" cy="86" r="10" fill="#D5DDE0" /><circle cx="82" cy="86" r="10" fill="#D5DDE0" /><path d="M50 6L62 32L92 36L70 56L76 86L50 71L24 86L30 56L8 36L38 32Z" fill="#F5C93B" /><path d="M42 46v5M58 46v5M43 59q7 6 14 0" fill="none" strokeWidth="4" /><path d="M14 8v12M8 14h12M88 8v12M82 14h12" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  集: (
    <>
      <path d="M46 56H56L60 97H42Z" fill="#8A5A34" /><path d="M50 62L10 50M52 66L92 54" stroke="#8A5A34" strokeWidth="8" /><path d="M50 58V34" stroke="#8A5A34" strokeWidth="7" />{[[20, 38, '#F5C93B'], [42, 22, '#5FA3BF'], [72, 40, '#D8432B'], [88, 40, '#6FB34F']].map(([x, y, f]) => <g key={x}><path d={`M${+x - 12} ${+y + 2}Q${+x - 10} ${+y - 14} ${+x + 2} ${+y - 10}Q${+x + 12} ${+y - 4} ${+x + 11} ${+y + 12}Q${+x - 8} ${+y + 14} ${+x - 12} ${+y + 2}Z`} fill={`${f}`} /><path d={`M${+x - 3} ${+y - 3}v1`} strokeWidth="4" /><path d={`M${+x - 11} ${+y - 3}l-6 4 6 2Z`} fill="#E4822E" /></g>)}
    </>
  ),
  // 25폭
  強: (
    <>
      <path d="M12 96V74Q10 50 24 40L30 14Q32 4 44 8L54 14Q58 22 50 26L42 30L44 46Q56 30 74 38Q94 48 90 70Q84 92 56 96Z" fill="#F2C9A2" /><path d="M52 44Q56 54 50 62M42 16L48 26" fill="none" strokeWidth="3" /><path d="M8 82H54V98H8Z" fill="#D8432B" /><path d="M72 26L78 12M84 32L96 22M94 46L100 44" stroke="#E4822E" strokeWidth="5" />
    </>
  ),
  勇: (
    <>
      <path d="M34 44Q8 60 10 92L36 84Z" fill="#D8432B" /><path d="M66 44Q92 60 90 92L64 84Z" fill="#D8432B" />{tube('M42 76L36 96M58 76L64 96', 8, '#2F6F8F')}{tube('M38 50L24 64L36 70M62 50L76 64L64 70', 7, '#5FA3BF')}<path d="M36 44H64L62 78H38Z" fill="#5FA3BF" /><circle cx="50" cy="26" r="19" fill="#F2C9A2" /><path d="M31 24Q30 4 50 4T69 24Q60 12 50 12T31 24Z" fill="#22252A" /><path d="M31 18H69V24H31Z" fill="#D8432B" /><path d="M40 29v3M59 29v3M36 25l8 1M64 25l-8 1M44 38q6 4 12 0" fill="none" strokeWidth="3" />
    </>
  ),
  勝: (
    <>
      <path d="M26 14Q6 10 8 28Q10 44 30 46M74 14Q94 10 92 28Q90 44 70 46" fill="none" strokeWidth="8" /><path d="M26 14Q6 10 8 28Q10 44 30 46M74 14Q94 10 92 28Q90 44 70 46" fill="none" stroke="#E9B43C" strokeWidth="4" /><path d="M24 6H76Q78 50 56 60V74H44V60Q22 50 24 6Z" fill="#F5C93B" /><path d="M34 14Q34 34 42 46" fill="none" stroke="#fff" strokeWidth="5" /><path d="M32 74H68V82H32Z" fill="#E9B43C" /><path d="M22 82H78V96H22Z" fill="#7A4A2A" /><path d="M52 16L56 25L66 26L58 32L61 41L52 36L44 41L46 32L39 26L48 25Z" fill="#D8432B" />
    </>
  ),
  戰: (
    <>
      <path d="M2 84Q50 72 98 84V97H2Z" fill="#E9D3A0" />{tube('M34 58L20 72L24 88M36 60L44 74L38 88', 8, '#F2C9A2')}{tube('M66 58L80 72L76 88M64 60L56 74L62 88', 8, '#F2C9A2')}<path d="M24 36Q34 26 50 38L46 60H26Z" fill="#5FA3BF" /><path d="M76 36Q66 26 50 38L54 60H74Z" fill="#D8432B" />{tube('M36 42L62 56M64 42L38 56', 6, '#F2C9A2')}<circle cx="36" cy="22" r="13" fill="#F2C9A2" /><circle cx="64" cy="22" r="13" fill="#F2C9A2" /><path d="M23 20Q22 6 36 6T49 18Q36 10 23 20ZM51 18Q52 6 64 6T77 20Q64 10 51 18Z" fill="#22252A" /><path d="M42 22v2M58 22v2" strokeWidth="3" /><path d="M8 20L2 14M10 34H2M92 20L98 14M90 34H98" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  失: (
    <>
      <path d="M16 2H44L62 26Q66 36 56 36L42 26V34Q36 42 30 32Q22 36 20 26Q12 22 16 2Z" fill="#F2C9A2" /><path d="M10 -4H50V8H10Z" fill="#5FA3BF" /><path d="M50 46V56M34 44V52M66 44V52" stroke="#8F9A9E" strokeWidth="4" /><path d="M38 66L50 94L64 64Z" fill="#D9A567" transform="rotate(20 50 80)" /><circle cx="56" cy="64" r="12" fill="#D98BA0" /><path d="M78 88q8-6 14 2M14 90q8-6 14 2" fill="none" strokeWidth="3" /><path d="M80 14Q74 4 84 4T92 16Q92 22 84 24M84 33v.1" fill="none" stroke="#D8432B" strokeWidth="5" />
    </>
  ),
  球: (
    <>
      <circle cx="54" cy="44" r="38" fill="#FFFDF4" /><path d="M54 26L70 38L64 56H44L38 38Z" fill="#22252A" /><path d="M54 26V7M70 38L90 32M64 56L76 74M44 56L32 74M38 38L18 32" strokeWidth="4" /><path d="M44 8L54 14L64 8M90 30V52L84 64M18 30V52L24 64M36 78L54 74L72 78" fill="none" strokeWidth="4" /><path d="M8 94H90" stroke="#6FB34F" strokeWidth="6" /><path d="M4 70L14 62M2 84L16 76" stroke="#5FA3BF" strokeWidth="4" />
    </>
  ),
  運: (
    <>
      <path d="M34 20H58V44H34Z" fill="#D9A567" /><path d="M60 8H86V44H60Z" fill="#B9793F" /><path d="M46 20V44M73 8V44" stroke="#7A4A2A" strokeWidth="3" /><path d="M28 44H94V54H28Z" fill="#7A4A2A" /><path d="M94 48L100 38" strokeWidth="6" /><circle cx="60" cy="64" r="17" fill="#E3BF6A" /><circle cx="60" cy="64" r="5" fill="#7A4A2A" /><path d="M60 48V80M44 64H76" strokeWidth="3" />{way}<path d="M10 22H26M6 34H22" stroke="#5FA3BF" strokeWidth="4" />
    </>
  ),
  功: (
    <>
      <path d="M28 2H46L56 42H42ZM72 2H54L44 42H58Z" fill="#5FA3BF" /><circle cx="50" cy="66" r="29" fill="#F5C93B" /><circle cx="50" cy="66" r="20" fill="#E9B43C" /><path d="M50 50L55 61L67 62L58 70L61 81L50 75L39 81L42 70L33 62L45 61Z" fill="#FFFDF4" /><path d="M12 48L4 42M10 66H0M88 48L96 42M90 66H100" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  番: (
    <>
      {guy(20, 72, 0.95, '#D8432B')}{guy(50, 72, 0.95, '#F5C93B')}{guy(80, 72, 0.95, '#5FA3BF')}<path d="M4 74H34V96H4ZM36 74H64V96H36ZM66 74H96V96H66Z" fill="#FFFDF4" /><circle cx="19" cy="85" r="4" fill="#D8432B" /><circle cx="45" cy="85" r="4" fill="#D8432B" /><circle cx="55" cy="85" r="4" fill="#D8432B" /><circle cx="73" cy="85" r="4" fill="#D8432B" /><circle cx="81" cy="85" r="4" fill="#D8432B" /><circle cx="89" cy="85" r="4" fill="#D8432B" /><path d="M88 6H12M20 0L10 6L20 13" fill="none" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  等: (
    <>
      <path d="M8 4L16 26L-1 20Z" fill="#F5C93B" transform="translate(4 0)" />{[[22, 40, '#D8432B'], [50, 34, '#5FA3BF'], [78, 40, '#6FB34F'], [34, 62, '#F5C93B'], [66, 62, '#D98BA0']].map(([x, y, f]) => <g key={x}><path d={`M${+x - 16} ${+y + 34}Q${+x - 16} ${+y + 12} ${x} ${+y + 12}T${+x + 16} ${+y + 34}Z`} fill={`${f}`} /><circle cx={x} cy={y} r="13" fill="#F2C9A2" /><path d={`M${+x - 13} ${+y - 1}Q${+x - 13} ${+y - 14} ${x} ${+y - 14}T${+x + 13} ${+y - 1}Q${x} ${+y - 9} ${+x - 13} ${+y - 1}Z`} fill="#22252A" /><path d={`M${+x - 5} ${+y + 1}v1M${+x + 5} ${+y + 1}v1M${+x - 3} ${+y + 7}q3 3 6 0`} fill="none" strokeWidth="3" /></g>)}<path d="M50 14V4M34 16L30 8M66 16L70 8" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  // 26폭
  親: (
    <>
      {guy(28, 96, 1.3, '#D98BA0')}{guy(74, 96, 0.9, '#6FB34F')}{tube('M40 52L62 64', 6, '#D98BA0')}<path d="M54 30Q40 20 44 10Q50 4 54 12Q58 4 64 10Q68 20 54 30Z" fill="#D8432B" /><path d="M76 34L82 26M88 42L96 38" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  族: (
    <>
      <path d="M10 46L50 10L90 46" fill="none" stroke="#7A4A2A" strokeWidth="9" />{guy(24, 94, 0.95, '#5FA3BF')}{guy(76, 94, 0.95, '#D98BA0')}{guy(50, 94, 0.65, '#F5C93B')}<path d="M4 95H96" strokeWidth="4" />
    </>
  ),
  孫: (
    <>
      <circle cx="34" cy="34" r="19" fill="#F2C9A2" /><path d="M15 32Q14 12 34 12T53 32Q44 24 34 24T15 32Z" fill="#E8E8E2" /><path d="M22 42Q34 36 46 42Q46 62 34 66Q22 62 22 42Z" fill="#FFFDF4" /><path d="M28 34v2M40 34v2" strokeWidth="4" /><path d="M8 97Q8 66 34 64T60 97Z" fill="#8CC4DA" />{guy(78, 97, 0.95, '#F5C93B')}{tube('M52 76L66 78', 6, '#F2C9A2')}
    </>
  ),
  愛: (
    <>
      <path d="M50 90Q4 58 12 30Q26 6 50 30Q74 6 88 30Q96 58 50 90Z" fill="#D8432B" /><path d="M24 36Q28 24 38 28" fill="none" stroke="#fff" strokeWidth="5" /><path d="M38 48v4M62 48v4M42 60q8 8 16 0" fill="none" strokeWidth="4" /><path d="M8 72q10 16 28 14M92 72q-10 16-28 14" fill="none" stroke="#F2C9A2" strokeWidth="8" />
    </>
  ),
  禮: (
    <>
      <path d="M4 84H96V96H4Z" fill="#8E4A8B" /><path d="M36 82Q34 46 64 44Q92 46 92 82Z" fill="#5FA3BF" /><path d="M46 82Q50 60 64 56L70 66Q58 72 58 82Z" fill="#8CC4DA" /><circle cx="28" cy="62" r="17" fill="#F2C9A2" /><path d="M14 54Q18 42 32 45T45 62Q40 70 36 70Q38 54 14 54Z" fill="#22252A" /><path d="M20 66q4 3 7 0" fill="none" strokeWidth="3" /><path d="M8 80H50" stroke="#F2C9A2" strokeWidth="8" /><path d="M20 26L14 16M34 24V12" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  古: (
    <>
      <path d="M36 14H64V24Q90 36 84 62Q80 84 66 92H34Q20 84 16 62Q10 36 36 24Z" fill="#C98A55" /><path d="M32 6H68V16H32Z" fill="#B9793F" /><path d="M18 46Q50 56 83 46M17 62Q50 72 84 62" fill="none" stroke="#7A4A2A" strokeWidth="4" /><path d="M62 24L56 36L66 42L60 52" fill="none" strokeWidth="3" /><path d="M4 26L14 20M4 26L10 34M88 12h8M92 8v8" stroke="#8F9A9E" strokeWidth="3" />
    </>
  ),
  代: (
    <>
      <path d="M50 24V46M24 56V46H76V56M24 74V80M76 74V80" fill="none" stroke="#8A5A34" strokeWidth="5" /><circle cx="50" cy="16" r="13" fill="#F2C9A2" /><path d="M37 14Q38 2 50 2T63 14Q50 7 37 14Z" fill="#E8E8E2" /><circle cx="24" cy="64" r="13" fill="#F2C9A2" /><circle cx="76" cy="64" r="13" fill="#F2C9A2" /><path d="M11 62Q12 50 24 50T37 62Q24 55 11 62ZM63 62Q64 50 76 50T89 62Q76 55 63 62Z" fill="#22252A" /><path d="M6 97Q8 80 24 80T42 97ZM58 97Q60 80 76 80T94 97Z" fill="#6FB34F" /><path d="M45 17v1M55 17v1M20 65v1M28 65v1M72 65v1M80 65v1" strokeWidth="3" />
    </>
  ),
  使: (
    <>
      {tube('M40 74L28 95M50 74L64 92', 8, '#2F6F8F')}<path d="M34 42H58L56 78H34Z" fill="#E4822E" />{tube('M54 50L74 52', 7, '#E4822E')}<circle cx="46" cy="24" r="17" fill="#F2C9A2" /><path d="M29 22Q28 5 46 5T63 22Q54 12 46 12T29 22Z" fill="#22252A" /><path d="M48 26v2M57 26v2M48 34q5 3 9 0" fill="none" strokeWidth="3" /><path d="M64 54H98V60H64Z" fill="#7A4A2A" /><circle cx="73" cy="47" r="7" fill="#FFFDF4" /><circle cx="88" cy="47" r="7" fill="#6FB34F" /><path d="M6 50H22M2 64H18M8 78H18" stroke="#5FA3BF" strokeWidth="4" />
    </>
  ),
  例: (
    <>
      <path d="M6 6H94V60H6Z" fill="#FFFDF4" /><path d="M6 6H94V16H6Z" fill="#6FB34F" /><path d="M16 50L30 26L44 50Z" fill="#F5C93B" /><path d="M50 38H60M56 33L61 38L56 43" fill="none" stroke="#E4822E" strokeWidth="4" /><path d="M66 50V32L76 24L86 32V50Z" fill="#5FA3BF" /><path d="M14 94L28 70L42 94Z" fill="#F5C93B" /><path d="M48 82H58M54 77L59 82L54 87" fill="none" stroke="#E4822E" strokeWidth="4" /><path d="M64 94V76L74 68L84 76V94Z" fill="#5FA3BF" strokeDasharray="6 4" />
    </>
  ),
  者: (
    <>
      <circle cx="50" cy="32" r="23" fill="#F2C9A2" /><path d="M27 30Q26 7 50 7T73 30Q62 18 50 18T27 30Z" fill="#22252A" /><circle cx="41" cy="34" r="7" fill="#FFFDF4" /><circle cx="59" cy="34" r="7" fill="#FFFDF4" /><path d="M48 34H52M41 34v1M59 34v1M44 47q6 4 12 0" fill="none" strokeWidth="3" /><path d="M14 97Q14 58 50 58T86 97Z" fill="#8E4A8B" /><path d="M20 68Q38 62 50 72Q62 62 80 68V92Q62 86 50 96Q38 86 20 92Z" fill="#F5C93B" /><path d="M50 72V96" strokeWidth="3" />
    </>
  ),
  // 27폭
  圖: (
    <>
      <path d="M4 16L34 8L66 16L96 8V84L66 92L34 84L4 92Z" fill="#F1DFAE" /><path d="M34 8V84M66 16V92" strokeWidth="2" /><path d="M12 50L22 30L32 50Z" fill="#6FB34F" /><path d="M96 28Q70 34 72 52T50 88" fill="none" stroke="#5FA3BF" strokeWidth="7" /><path d="M14 72L26 66L38 70L48 56L56 44" fill="none" stroke="#D8432B" strokeWidth="4" strokeDasharray="6 6" /><path d="M56 24L64 32M64 24L56 32" stroke="#D8432B" strokeWidth="5" />
    </>
  ),
  畫: (
    <>
      <path d="M20 92L38 60M80 92L62 60" stroke="#8A5A34" strokeWidth="7" /><path d="M10 6H80V70H10Z" fill="#FFFDF4" /><circle cx="28" cy="24" r="9" fill="#D8432B" /><path d="M10 70V56Q26 40 42 54Q58 34 80 52V70Z" fill="#6FB34F" />{tube('M66 46L92 16', 5, '#B9793F')}<path d="M70 38L74 44Q66 60 54 58Q62 50 62 44Z" fill="#5FA3BF" />
    </>
  ),
  郡: (
    <>
      <path d="M0 96Q50 74 100 96Z" fill="#8DBA56" /><path d="M10 54H38V82H10ZM60 58H90V84H60Z" fill="#FFFDF4" /><path d="M4 56L24 36L44 56ZM54 60L75 40L96 60Z" fill="#B9793F" /><path d="M18 64H30V82H18ZM69 68H81V84H69Z" fill="#7A4A2A" /><path d="M34 62H66V92H34Z" fill="#FFF1D2" /><path d="M26 64L50 42L74 64Z" fill="#4C5F6B" /><path d="M44 74H56V92H44Z" fill="#7A4A2A" /><path d="M50 42V6" strokeWidth="4" /><path d="M50 7L74 14L50 22Z" fill="#D8432B" />
    </>
  ),
  區: (
    <>
      <path d="M6 6H94V94H6Z" fill="#FFFDF4" /><path d="M6 6H46V44H6Z" fill="#D8432B" /><path d="M54 6H94V44H54Z" fill="#F5C93B" /><path d="M6 52H46V94H6Z" fill="#6FB34F" /><path d="M54 52H94V94H54Z" fill="#5FA3BF" /><path d="M26 16V34M17 25H35M74 16L84 34H64Z" stroke="#fff" fill="none" strokeWidth="4" /><circle cx="26" cy="73" r="9" fill="none" stroke="#fff" strokeWidth="4" /><path d="M65 64H83V82H65Z" fill="none" stroke="#fff" strokeWidth="4" />
    </>
  ),
  界: (
    <>
      <path d="M2 20H50V94H2Z" fill="#8DBA56" /><path d="M50 20H98V94H50Z" fill="#E9B43C" /><path d="M10 38H36M10 54H36M10 70H36M64 38H90M64 54H90M64 70H90" strokeWidth="3" /><path d="M50 4V22M50 32V46M50 56V70M50 80V96" stroke="#D8432B" strokeWidth="7" /><path d="M40 4H60V26H40Z" fill="#CFC7B4" /><path d="M34 88L22 88M66 88L78 88M26 84L21 88L26 92M74 84L79 88L74 92" fill="none" strokeWidth="3" />
    </>
  ),
  部: (
    <>
      <path d="M6 34H36Q28 18 42 18T48 34H66V56Q82 48 82 62T66 70V94H6Z" fill="#8CC4DA" /><path d="M66 6H96V36H84Q92 48 80 48T76 36H66V26Q54 30 54 20T66 16Z" fill="#F5C93B" /><path d="M20 78L34 54L48 78Z" fill="#6FB34F" />
    </>
  ),
  各: (
    <>
      {guy(20, 96, 0.95, '#D8432B')}{guy(50, 96, 0.95, '#F5C93B')}{guy(80, 96, 0.95, '#5FA3BF')}<path d="M8 4H32V26H8Z" fill="#D8432B" /><circle cx="50" cy="15" r="12" fill="#F5C93B" /><path d="M80 3L94 27H66Z" fill="#5FA3BF" /><path d="M20 30V34M50 30V34M80 30V34" strokeWidth="4" />
    </>
  ),
  角: (
    <>
      <path d="M36 46Q14 40 12 8M20 32L4 26M64 46Q86 40 88 8M80 32L96 26M16 20L26 12M84 20L74 12" fill="none" stroke="#8A5A34" strokeWidth="7" /><path d="M30 54L8 48Q10 64 30 64ZM70 54L92 48Q90 64 70 64Z" fill="#C98A55" /><path d="M30 46Q50 36 70 46L64 80Q50 100 36 80Z" fill="#D9A567" /><circle cx="41" cy="60" r="3" fill="#22252A" /><circle cx="59" cy="60" r="3" fill="#22252A" /><ellipse cx="50" cy="82" rx="8" ry="6" fill="#22252A" />
    </>
  ),
  計: (
    <>
      <path d="M4 14H96V88H4Z" fill="#8A5A34" /><path d="M12 22H88V80H12Z" fill="#F6E3BE" /><path d="M24 22V80M42 22V80M60 22V80M78 22V80M12 42H88" strokeWidth="3" />{[[24, 32], [24, 56], [24, 68], [42, 32], [42, 54], [60, 32], [60, 56], [60, 70], [78, 32], [78, 70]].map(([x, y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="8" ry="5" fill={y < 42 ? '#D8432B' : '#F5C93B'} />)}
    </>
  ),
  度: (
    <>
      <path d="M6 64Q6 14 50 14T94 64Z" fill="#BFE0EC" /><path d="M32 64Q34 42 50 42T68 64Z" fill="#FFFBF0" /><path d="M50 14V24M20 34L28 40M80 34L72 40M8 54H18M92 54H82" strokeWidth="3" /><path d="M50 62L76 24" stroke="#D8432B" strokeWidth="4" /><path d="M4 74H96V94H4Z" fill="#F5C93B" /><path d="M14 74V84M26 74V82M38 74V84M50 74V82M62 74V84M74 74V82M86 74V84" strokeWidth="3" />
    </>
  ),
  // 28폭
  洋: (
    <>
      <path d="M0 66Q12 56 25 66T50 66T75 66T100 66V98H0Z" fill="#5FA3BF" /><path d="M4 82Q14 74 26 82T50 82T74 82T96 82" fill="none" stroke="#fff" strokeWidth="4" /><path d="M20 52H82L72 70H30Z" fill="#B9793F" /><path d="M50 4V52" strokeWidth="5" /><path d="M46 8L18 44H46Z" fill="#FFFDF4" /><path d="M54 12L84 44H54Z" fill="#D8432B" /><path d="M80 12q5-6 9 0q5-6 9 0" fill="none" strokeWidth="3" />
    </>
  ),
  公: (
    <>
      <path d="M50 14V80" stroke="#8A5A34" strokeWidth="7" /><path d="M12 22H88" stroke="#8A5A34" strokeWidth="6" /><circle cx="50" cy="14" r="7" fill="#F5C93B" /><path d="M18 24L6 54M18 24L32 54M82 24L68 54M82 24L94 54" strokeWidth="3" /><path d="M2 54H36Q34 70 19 70T2 54ZM64 54H98Q96 70 81 70T64 54Z" fill="#E9B43C" /><circle cx="19" cy="46" r="8" fill="#D98BA0" /><circle cx="81" cy="46" r="8" fill="#D98BA0" /><path d="M26 82H74V94H26Z" fill="#7A4A2A" />
    </>
  ),
  共: (
    <>
      {guy(20, 96, 1.05, '#D8432B')}{guy(80, 96, 1.05, '#5FA3BF')}{tube('M28 58L34 40M72 58L66 40', 6, '#F2C9A2')}<path d="M22 14H78V40H22Z" fill="#D9A567" /><path d="M50 14V40M22 27H78" stroke="#D8432B" strokeWidth="5" />
    </>
  ),
  業: (
    <>
      <path d="M4 70H96V80H4Z" fill="#B9793F" /><path d="M14 80V97M86 80V97" stroke="#7A4A2A" strokeWidth="7" />{tube('M30 60L66 18', 6, '#D9A567')}<path d="M52 4L86 32L76 44L42 16Z" fill="#8F9A9E" /><path d="M72 52H84L80 70H76Z" fill="#D5DDE0" /><path d="M12 60H36V70H12Z" fill="#F5C93B" /><path d="M90 48L98 42M92 60H100M66 54L60 48" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  交: (
    <>
      <path d="M0 34L24 28V74L0 80Z" fill="#D8432B" /><path d="M100 34L76 28V74L100 80Z" fill="#5FA3BF" /><path d="M24 36L46 34Q56 34 58 42L74 58Q76 66 68 66L62 72Q56 78 50 72L24 64Z" fill="#F2C9A2" /><path d="M76 36L58 34Q48 34 44 44Q46 52 54 48L72 64L76 62Z" fill="#E3B189" /><path d="M50 20V8M36 22L30 12M64 22L70 12" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  利: (
    <>
      <path d="M30 96Q34 50 24 14M44 96Q42 50 50 14" fill="none" stroke="#97742E" strokeWidth="4" /><path d="M24 14Q10 12 8 32M50 14Q38 14 36 30" fill="none" stroke="#E9B43C" strokeWidth="9" strokeDasharray="1 11" /><path d="M66 92L78 66L86 70L74 96Z" fill="#8A5A34" /><path d="M80 68Q104 34 60 14Q88 40 74 64Z" fill="#D5DDE0" /><path d="M18 72H56" stroke="#D8432B" strokeWidth="7" />
    </>
  ),
  成: (
    <>
      <path d="M0 62H100V98H0Z" fill="#8CC4DA" /><path d="M2 46Q50 8 98 46V72H84Q84 54 70 54T56 72H44Q44 54 30 54T16 72H2Z" fill="#CFC7B4" /><path d="M4 38Q50 0 96 38" fill="none" stroke="#D8432B" strokeWidth="6" /><path d="M10 84H30M44 90H64M74 82H92" stroke="#fff" strokeWidth="4" />
    </>
  ),
  注: (
    <>
      <path d="M22 14L60 6L68 38L36 48Q22 44 20 30Z" fill="#B9793F" /><path d="M36 48L22 56L18 44" fill="#B9793F" /><path d="M62 14Q84 8 82 26Q80 36 68 34" fill="none" strokeWidth="6" /><path d="M20 54Q14 64 18 78" fill="none" stroke="#5FA3BF" strokeWidth="8" /><path d="M4 70H44L38 96H10Z" fill="#E4F1F5" /><path d="M6 80H42L38 96H10Z" fill="#5FA3BF" /><path d="M54 70q-7 10 0 13q7-3 0-13M66 56q-6 9 0 12q6-3 0-12" fill="#5FA3BF" />
    </>
  ),
  社: (
    <>
      <path d="M50 4L96 34H4Z" fill="#D8432B" /><path d="M50 4L36 34H64Z" fill="#FFFDF4" /><path d="M8 34V94M92 34V94" stroke="#8A5A34" strokeWidth="5" />{guy(28, 94, 0.85, '#F5C93B')}{guy(50, 94, 0.85, '#6FB34F')}{guy(72, 94, 0.85, '#8E4A8B')}
    </>
  ),
  短: (
    <>
      <path d="M8 12L22 4L92 4V24H22Z" fill="#F5C93B" /><path d="M8 12L22 4V24Z" fill="#F2C9A2" /><path d="M80 4V24" strokeWidth="4" /><path d="M8 46L22 38H46V58H22Z" fill="#D8432B" /><path d="M8 46L22 38V58Z" fill="#F2C9A2" /><path d="M36 38V58" strokeWidth="4" /><path d="M8 74H46M14 68L7 74L14 80M40 68L47 74L40 80" fill="none" stroke="#5FA3BF" strokeWidth="4" /><path d="M64 48q6 5 0 10M74 44q10 9 0 18" fill="none" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  // 29폭
  發: (
    <>
      <path d="M50 58V98" stroke="#6FB34F" strokeWidth="6" /><path d="M50 88Q30 90 26 74Q44 72 50 88ZM50 88Q70 90 74 74Q56 72 50 88Z" fill="#6FB34F" /><path d="M50 62Q20 62 8 34Q30 30 50 62ZM50 62Q80 62 92 34Q70 30 50 62Z" fill="#E9A9B9" /><path d="M50 62Q26 44 32 12Q50 24 50 62ZM50 62Q74 44 68 12Q50 24 50 62Z" fill="#D98BA0" /><path d="M50 64Q34 40 50 8Q66 40 50 64Z" fill="#F3C6D0" /><path d="M10 14L16 20M90 14L84 20" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  放: (
    <>
      <path d="M50 22Q34 4 14 12Q22 34 44 36ZM54 24Q62 2 86 6Q82 30 62 36Z" fill="#8CC4DA" /><path d="M36 32Q52 22 66 34Q64 48 50 48T36 32Z" fill="#FFFDF4" /><path d="M64 32L76 36L66 40Z" fill="#E4822E" /><circle cx="59" cy="33" r="2" fill="#22252A" /><path d="M20 98L14 78Q12 68 20 68L44 80L48 98ZM80 98L86 78Q88 68 80 68L56 80L52 98Z" fill="#F2C9A2" /><path d="M36 64V54M64 64V54M50 68V56" stroke="#8F9A9E" strokeWidth="4" />
    </>
  ),
  現: (
    <>
      <path d="M58 6L68 30L94 33L74 50L80 76L58 62L36 76L42 50L22 33L48 30Z" fill="#F5C93B" /><path d="M50 40v4M66 40v4M53 52q5 4 10 0" fill="none" strokeWidth="4" /><path d="M14 92Q0 90 4 76Q8 64 22 68Q28 54 44 60Q54 64 54 72Q70 70 70 82Q70 92 58 92Z" fill="#D5DDE0" /><path d="M8 40L2 36M16 14L10 8" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  神: (
    <>
      <path d="M6 94Q-2 80 14 76Q20 62 38 70Q52 58 66 70Q84 62 88 78Q100 82 92 94Z" fill="#E4F1F5" /><path d="M28 78Q30 46 50 44T72 78Z" fill="#FFFDF4" /><circle cx="50" cy="28" r="18" fill="#F2C9A2" /><path d="M32 26Q32 8 50 8T68 26Q50 14 32 26Z" fill="#E8E8E2" /><circle cx="50" cy="6" r="6" fill="#E8E8E2" /><path d="M36 34Q50 28 64 34Q64 58 50 68Q36 58 36 34Z" fill="#FFFFFF" /><path d="M43 26v2M57 26v2M46 38q4 3 8 0" fill="none" strokeWidth="3" /><path d="M84 76V26Q84 16 92 18Q98 22 92 28" fill="none" stroke="#8A5A34" strokeWidth="6" /><path d="M20 18L8 34H18L10 50" fill="none" stroke="#E9B43C" strokeWidth="5" />
    </>
  ),
  太: (
    <>
      <circle cx="50" cy="42" r="37" fill="#F5C93B" /><circle cx="38" cy="30" r="6" fill="#E9B43C" stroke="none" /><circle cx="64" cy="54" r="8" fill="#E9B43C" stroke="none" /><circle cx="60" cy="24" r="4" fill="#E9B43C" stroke="none" /><path d="M4 97Q26 78 50 88T96 97Z" fill="#6FB34F" /><path d="M20 74H36V92H20Z" fill="#FFFDF4" /><path d="M13 76L28 62L43 76Z" fill="#B9793F" />
    </>
  ),
  永: (
    <>
      <path d="M2 36L24 10L42 36ZM56 36L78 6L98 36Z" fill="#6FB34F" /><path d="M0 36H100V98H0Z" fill="#C9D98A" /><path d="M46 36H54Q76 46 48 56T34 76T64 98H18Q-4 76 22 62T46 36Z" fill="#5FA3BF" /><path d="M46 48Q50 54 38 60M20 74Q18 82 28 90" fill="none" stroke="#fff" strokeWidth="4" />
    </>
  ),
  反: (
    <>
      <path d="M0 50H100V98H0Z" fill="#8CC4DA" /><path d="M50 4L74 40H26Z" fill="#6FB34F" /><path d="M46 40H54V50H46Z" fill="#8A5A34" /><path d="M50 96L74 60H26Z" fill="#4E8A6E" /><path d="M46 50H54V60H46Z" fill="#6B5140" /><path d="M2 50H98" strokeWidth="4" /><path d="M8 72H20M80 72H92M12 86H26M74 86H88" stroke="#fff" strokeWidth="4" /><path d="M84 18Q96 26 88 38M82 34L87 40L94 36" fill="none" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  省: (
    <>
      <path d="M62 62L90 92" strokeWidth="13" /><path d="M64 64L89 91" stroke="#B9793F" strokeWidth="7" /><circle cx="42" cy="42" r="34" fill="#E4F1F5" strokeWidth="5" /><path d="M16 42Q42 16 68 42Q42 66 16 42Z" fill="#fff" /><circle cx="42" cy="41" r="12" fill="#7A4A2A" /><circle cx="42" cy="41" r="6" fill="#22252A" /><circle cx="46" cy="37" r="3" fill="#fff" stroke="none" />
    </>
  ),
  理: (
    <>
      <path d="M6 6H94V94H6Z" fill="#B9793F" /><path d="M14 14H86V46H14ZM14 54H86V86H14Z" fill="#F6E3BE" /><path d="M18 20H28V46H18Z" fill="#D8432B" /><path d="M29 20H39V46H29Z" fill="#F5C93B" /><path d="M40 20H50V46H40Z" fill="#6FB34F" /><path d="M51 20H61V46H51Z" fill="#5FA3BF" /><circle cx="74" cy="36" r="9" fill="#D98BA0" /><path d="M20 66H42V86H20Z" fill="#8CC4DA" /><path d="M50 62H78V86H50Z" fill="#FFFDF4" /><path d="M58 72H70" strokeWidth="4" />
    </>
  ),
  在: (
    <>
      <path d="M0 88H100V98H0Z" fill="#8DBA56" /><path d="M16 44H84V90H16Z" fill="#FFFDF4" /><path d="M6 48L50 8L94 48Z" fill="#4C5F6B" /><path d="M28 54H72V84H28Z" fill="#F5C93B" /><path d="M36 84Q36 72 50 72T64 84Z" fill="#7A4A2A" /><circle cx="50" cy="64" r="8" fill="#7A4A2A" /><path d="M2 60L10 64M98 60L90 64" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  // 30폭
  京: (
    <>
      <path d="M4 66H96V96H4Z" fill="#CFC7B4" /><path d="M36 96V82Q36 72 50 72T64 82V96Z" fill="#7A4A2A" /><path d="M20 48H80V66H20Z" fill="#A6402F" /><path d="M4 50Q14 46 18 36H82Q86 46 96 50Z" fill="#4C5F6B" /><path d="M30 24H70V36H30Z" fill="#A6402F" /><path d="M14 26Q26 20 30 8H70Q74 20 86 26Z" fill="#4C5F6B" /><path d="M36 48V66M50 48V66M64 48V66" stroke="#F5C93B" strokeWidth="3" /><path d="M14 78H26M74 78H86M12 88H24M76 88H88" strokeWidth="2" />
    </>
  ),
  堂: (
    <>
      <path d="M6 82H94V96H6Z" fill="#CFC7B4" /><path d="M16 44H84V82H16Z" fill="#FFF1D2" /><path d="M2 46Q16 36 20 14H80Q84 36 98 46Z" fill="#4C5F6B" /><path d="M20 46V82M40 46V82M60 46V82M80 46V82" stroke="#A6402F" strokeWidth="6" /><path d="M36 26H64V38H36Z" fill="#F5C93B" /><path d="M44 32H56" strokeWidth="4" /><path d="M40 82H60V96H40Z" fill="#E8E1D0" />
    </>
  ),
  會: (
    <>
      <ellipse cx="50" cy="66" rx="40" ry="20" fill="#B9793F" /><ellipse cx="50" cy="62" rx="40" ry="19" fill="#D9A567" />{[[50, 20, '#D8432B'], [20, 34, '#5FA3BF'], [80, 34, '#6FB34F']].map(([x, y, f]) => <g key={x}><path d={`M${+x - 15} ${+y + 26}Q${+x - 14} ${+y + 8} ${x} ${+y + 8}T${+x + 15} ${+y + 26}Z`} fill={`${f}`} /><circle cx={x} cy={y} r="12" fill="#F2C9A2" /><path d={`M${+x - 12} ${y}Q${+x - 12} ${+y - 13} ${x} ${+y - 13}T${+x + 12} ${y}Q${x} ${+y - 8} ${+x - 12} ${y}Z`} fill="#22252A" /><path d={`M${+x - 4} ${+y + 2}v1M${+x + 4} ${+y + 2}v1`} strokeWidth="3" /></g>)}<circle cx="36" cy="62" r="7" fill="#FFFDF4" /><circle cx="64" cy="62" r="7" fill="#FFFDF4" /><circle cx="50" cy="70" r="7" fill="#F5C93B" />
    </>
  ),
  式: (
    <>
      <path d="M38 40H62L84 98H16Z" fill="#D8432B" /><path d="M43 40L28 98M57 40L72 98" stroke="#F5C93B" strokeWidth="4" /><path d="M10 6V84M90 6V84" stroke="#8A5A34" strokeWidth="5" /><path d="M10 12Q50 40 90 12" fill="none" stroke="#6FB34F" strokeWidth="4" /><path d="M24 20L30 34L38 26ZM44 27L50 42L56 27ZM62 26L70 34L76 20Z" fill="#F5C93B" /><circle cx="10" cy="6" r="5" fill="#F5C93B" /><circle cx="90" cy="6" r="5" fill="#F5C93B" />
    </>
  ),
  班: (
    <>
      <path d="M46 26A34 34 0 1 0 46 94Z" fill="#F5C93B" /><path d="M58 26A34 34 0 0 1 58 94Z" fill="#F5C93B" /><circle cx="28" cy="48" r="5" fill="#D8432B" /><circle cx="32" cy="74" r="5" fill="#6FB34F" /><circle cx="74" cy="46" r="5" fill="#6FB34F" /><circle cx="72" cy="74" r="5" fill="#D8432B" /><path d="M48 2H58V24H48Z" fill="#7A4A2A" /><path d="M46 24H60V60Q52 64 46 74Z" fill="#D5DDE0" />
    </>
  ),
  對: (
    <>
      {guy(20, 97, 1.05, '#D8432B')}{guy(80, 97, 1.05, '#5FA3BF')}<path d="M6 4H46V26H36L30 34L26 26H6Z" fill="#FFFDF4" /><path d="M54 4H94V26H74L70 34L64 26H54Z" fill="#FFFDF4" /><path d="M14 12H38M14 19H30" stroke="#D8432B" strokeWidth="3" /><path d="M62 12H86M62 19H78" stroke="#5FA3BF" strokeWidth="3" /><path d="M40 70H60M45 65L39 70L45 75M55 65L61 70L55 75" fill="none" stroke="#E4822E" strokeWidth="4" />
    </>
  ),
  號: (
    <>
      <path d="M14 58L58 40V72L14 66Z" fill="#E9B43C" /><path d="M58 40L84 18V92L58 72Z" fill="#F5C93B" /><ellipse cx="84" cy="55" rx="8" ry="37" fill="#C98A1E" /><path d="M4 56H14V68H4Z" fill="#D8432B" /><path d="M30 68L34 88H46L42 70" fill="#D8432B" /><path d="M30 30q6-10 0-20M44 26q8-12 0-24" fill="none" stroke="#5FA3BF" strokeWidth="5" />
    </>
  ),
  英: (
    <>
      <path d="M50 56V98" stroke="#6FB34F" strokeWidth="6" /><path d="M50 90Q28 92 22 74Q42 70 50 90ZM50 84Q70 86 78 68Q58 64 50 84Z" fill="#6FB34F" /><circle cx="50" cy="16" r="13" fill="#D8432B" /><circle cx="70" cy="30" r="13" fill="#D8432B" /><circle cx="63" cy="52" r="13" fill="#D8432B" /><circle cx="37" cy="52" r="13" fill="#D8432B" /><circle cx="30" cy="30" r="13" fill="#D8432B" /><circle cx="50" cy="36" r="11" fill="#F5C93B" />
    </>
  ),
  定: (
    <>
      <path d="M8 34H70V88H8Z" fill="#FFFDF4" /><path d="M8 34H70V48H8Z" fill="#D8432B" /><path d="M22 28V38M56 28V38" strokeWidth="5" /><path d="M18 60H26M35 60H43M52 60H60M18 74H26M52 74H60" strokeWidth="5" /><circle cx="39" cy="74" r="9" fill="none" stroke="#D8432B" strokeWidth="4" /><circle cx="76" cy="26" r="20" fill="#6FB34F" /><path d="M66 26L74 34L87 18" fill="none" stroke="#fff" strokeWidth="6" />
    </>
  ),
  由: (
    <>
      <path d="M4 70Q26 60 50 70T96 70V97H4Z" fill="#8A5A34" /><path d="M50 72V34" stroke="#6FB34F" strokeWidth="7" /><path d="M50 40Q22 42 16 16Q46 12 50 40ZM50 48Q78 48 86 24Q56 20 50 48Z" fill="#6FB34F" /><ellipse cx="50" cy="82" rx="9" ry="7" fill="#E9B43C" /><path d="M42 90L34 96M58 90L66 96" stroke="#F6E3BE" strokeWidth="4" /><path d="M50 14V4M36 10L32 4M64 12L68 4" stroke="#E4822E" strokeWidth="4" />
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

export { Ddorok } from './Ddorok.tsx';
