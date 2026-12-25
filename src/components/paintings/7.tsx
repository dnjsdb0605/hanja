// 7폭 그림. 텅 빈 들에 풀과 꽃이 자라고, 밭과 마을과 고을이 살아나요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, Woman, hand, head, limb } from './people.tsx';

/** 초가집. 바닥 가운데가 (0, 0) */
const hut = (
  <>
    <path d="M-58-64H58V0H-58Z" fill="#F3E3C3" /><path className="d" d="M-16 0V-44H16V0Z" fill="#7A4A2A" /><path className="d" d="M30-44H48V-24H30ZM-48-44H-30V-24H-48Z" fill="#FFF1C4" />
    <path d="M-82-56Q-70-112 0-116T82-56Q0-42-82-56Z" fill="#E3BD6B" /><path className="d" d="M-46-70Q-38-92-20-102M0-70V-106M46-70Q38-92 20-102" stroke="#A97F35" fill="none" />
  </>
);
/** 고을의 기와집 */
const tiled = (roof: string) => (
  <>
    <path d="M-34-40H34V0H-34Z" fill="#F3E3C3" /><path className="d" d="M-22-28H-6V-12H-22ZM8-28H22V0H8Z" fill="#7A4A2A" />
    <path d="M-24-66H24Q34-46 50-38H-50Q-34-46-24-66Z" fill={roof} />
  </>
);
const tuft = (fill: string) => <path d="M-26 0Q-34-24-46-32Q-26-30-18-14Q-20-44-30-58Q-6-46-4-18Q0-52 10-68Q18-44 10-16Q20-40 38-48Q26-28 26 0Z" fill={fill} />;
const tulip = (fill: string) => (
  <>
    <path className="d" d="M0-18V20M0 10Q12 6 14-8M0 14Q-12 10-14-4" stroke="#2E6B54" strokeWidth="5" fill="none" />
    <path d="M-15-44L-6-34L0-48L6-34L15-44Q20-14 0-14T-15-44Z" fill={fill} />
  </>
);
const ox = (
  <>
    <path d="M-60-58Q-60-78-40-80H34Q54-80 54-58L56-20V0H40L36-28H-34L-38 0H-54V-26Q-62-40-60-58Z" fill="#C98F55" />
    <path className="d" d="M54-68Q70-56 64-30" fill="none" stroke="#7A4A2A" strokeWidth="5" /><path className="d" d="M-44-74Q-30-60-12-66M10-34h16" stroke="#A9753F" fill="none" />
    <path d="M-52-92Q-60-108-50-116Q-44-104-40-94ZM-82-88Q-96-98-94-110Q-82-106-74-94Z" fill="#F6EEDC" />
    <path d="M-44-92Q-70-104-88-84Q-104-60-94-46Q-80-38-66-48Q-46-56-44-92Z" fill="#C98F55" /><path className="d" d="M-94-48Q-80-38-68-48Q-70-60-86-62Q-96-58-94-48Z" fill="#F2C9A2" />
    <circle className="d" cx="-74" cy="-76" r="3.500" fill={INK} /><path className="d" d="M-86-52h.1M-78-50h.1" strokeWidth="5" />
  </>
);
const dog = (
  <>
    <path d="M-30-40H24Q44-58 52-66Q54-44 38-30L40 0H28L22-18H-18L-22 0H-34Z" fill="#FFFDF3" />
    <path d="M-28-66Q-54-72-62-52Q-66-34-50-30Q-28-28-24-42Z" fill="#FFFDF3" /><path d="M-40-68Q-26-76-18-60Q-20-44-30-46Z" fill="#B9793F" />
    <path className="d" d="M0-38Q12-26 24-38Z" fill="#B9793F" stroke="none" /><circle className="d" cx="-48" cy="-54" r="3" fill={INK} /><circle className="d" cx="-62" cy="-48" r="4" fill={INK} /><path className="d" d="M-56-38q6 4 10 0" fill="none" />
  </>
);
const hen = (
  <>
    <path className="d" d="M-6-6V4M8-6V4" stroke="#E9B43C" strokeWidth="5" />
    <path d="M-34-52Q-22-70-8-56Q-4-36 14-34Q30-38 38-54Q46-14 10-4Q-26-6-26-36Z" fill="#E4822E" /><path d="M-26-60Q-30-74-20-72Q-14-78-10-70Q-4-70-8-58Z" fill="#D8432B" />
    <path className="d" d="M-32-54L-44-48L-30-44Z" fill="#F5C93B" /><circle className="d" cx="-20" cy="-53" r="2.500" fill={INK} /><path className="d" d="M-4-22Q8-12 20-24" fill="none" />
  </>
);

export const FIELDS = (
  <>
    <path d="M200 330Q300 190 420 262Q520 170 640 240Q760 160 860 250Q980 170 1090 240Q1150 210 1200 236V350H200Z" fill="#A9C7B6" />
    <path d="M0 324Q300 304 600 316T1200 320V560H0Z" fill="#C9D98A" />
    <path className="d" d="M860 330Q840 420 700 470T560 560H700Q740 510 830 474T950 330Z" fill="#F1E2C0" stroke="none" />
    <path className="d" d="M570 132Q540 128 552 108Q562 92 586 100Q600 74 632 84Q658 68 678 94Q712 88 716 112Q716 132 694 132ZM1010 82Q986 78 996 62Q1006 50 1024 56Q1036 36 1062 44Q1084 36 1096 56Q1120 54 1120 70Q1118 82 1102 82ZM226 104Q204 100 214 86Q222 76 240 80Q252 62 276 70Q298 62 308 80Q330 78 330 92Q328 104 312 104Z" fill="#FFFFFF" stroke="none" />
    <path className="d" d="M330 180q16-14 28 2q14-16 30-2M960 120q14-12 25 2q12-14 27-2" fill="none" strokeWidth="4" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const SEVEN: Piece[] = [
  {
    char: '邑', mark: [606, 262],
    art: (
      <>
        <g transform="translate(520 292)">{tiled('#5B7F92')}</g><g transform="translate(690 292)">{tiled('#4E9A7B')}</g><g transform="translate(606 292) scale(1.350)">{tiled('#4C5F6B')}</g>
        <path d="M456 286H568V314H456ZM644 286H756V314H644Z" fill="#CFC7B4" /><path className="d" d="M480 288V312M512 288V312M544 288V312M668 288V312M700 288V312M732 288V312" stroke="#8F8875" />
      </>
    ),
  },
  {
    char: '洞', mark: [142, 336],
    art: (
      <>
        <path d="M0 214Q50 162 116 178Q190 160 232 226Q296 262 306 382H0Z" fill="#A9A294" /><path className="d" d="M40 232q14-14 28-2M206 262q14-6 22 10M250 330q12-6 20 8M30 320q10-10 22-2" fill="none" stroke="#7F7869" />
        <path d="M80 382Q74 300 108 270Q142 246 178 272Q212 304 204 382Z" fill="#3A4750" /><path d="M104 274L114 300L124 262ZM146 257L154 286L166 264Z" fill="#A9A294" />
        <path className="d" d="M124 382Q142 360 160 382Z" fill="#5FA3BF" />
      </>
    ),
  },
  {
    char: '里', mark: [486, 358],
    art: (
      <>
        <path d="M430 332H606V382H405ZM614 388H819L850 454H614Z" fill="#B9D66B" /><path d="M614 332H790L815 382H614ZM401 388H606V454H370Z" fill="#B98552" />
        <path className="d" d="M446 372l4-12l4 12M486 372l4-12l4 12M526 372l4-12l4 12M566 372l4-12l4 12M466 352l4-12l4 12M508 352l4-12l4 12M550 352l4-12l4 12M640 418l4-12l4 12M690 418l4-12l4 12M740 418l4-12l4 12M664 442l4-12l4 12M716 442l4-12l4 12M768 442l4-12l4 12" stroke="#4E9A7B" fill="none" /><path className="d" d="M628 346H784M628 360H792M628 372H798M400 406H594M392 422H594M384 438H594" stroke="#8A5A34" />
      </>
    ),
  },
  { char: '村', mark: [1006, 262], art: <><g transform="translate(880 340) scale(.8)">{hut}</g><g transform="translate(1126 344) scale(.86)">{hut}</g><g transform="translate(1006 372) scale(1.050)">{hut}</g></> },
  {
    char: '農', mark: [520, 414],
    art: (
      <>
        <path className="d" d="M566 404L640 398" stroke="#7A4A2A" strokeWidth="5" />
        <g transform="translate(520 450) scale(.82)">{ox}</g>
        <g transform="translate(654 462) scale(.7)">
          <Man coat="#8CC9A6" pants="#F6EEDC" />{limb(-24, -98, -44, -86, 14, '#8CC9A6')}{hand(-48, -84)}{limb(24, -98, 0, -82, 14, '#8CC9A6')}{hand(-6, -82)}{head(0, -130, PARTED)}
          <path d="M-40-138Q0-176 40-138Q0-128-40-138Z" fill="#F5C93B" />
        </g>
      </>
    ),
  },
  { char: '活', mark: [900, 436], art: <><g transform="translate(900 464)">{dog}</g><g transform="translate(1010 458)">{hen}</g><g transform="translate(1066 466) scale(.6)">{hen}</g></> },
  {
    char: '草', mark: [152, 500],
    art: <>{[[70, 470, 1], [236, 462, 0.9], [330, 480, 0.8], [44, 546, 1.2], [152, 540, 1.4], [264, 548, 1.2], [360, 550, 1]].map(([x, y, k], i) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>{tuft(i % 2 ? '#6FB34F' : '#4E9A7B')}</g>)}</>,
  },
  {
    char: '植', mark: [452, 518],
    art: (
      <>
        <path d="M514 552V482H522V552Z" fill="#8A6A4A" /><path d="M518 498Q486 500 482 472Q500 468 510 478Q504 452 518 442Q532 452 526 478Q538 466 556 472Q550 500 518 498Z" fill="#6FB34F" /><path d="M484 556Q518 534 552 556Z" fill="#A9753F" />
        <g transform="translate(450 554) scale(.62)">
          <Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(22, -98, 58, -80, 14, '#F5C93B')}{hand(63, -78)}{limb(-22, -98, -46, -128, 14, '#F5C93B')}{hand(-50, -134)}
          <path className="d" d="M-46-126L-64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M-59-168l-9 4q-6-12-2-28q12 10 11 24z" fill={INK} />{head(0, -130, PARTED)}
        </g>
      </>
    ),
  },
  {
    char: '然', mark: [760, 516],
    art: (
      <>
        <path d="M728 536Q706 506 734 478Q738 494 746 496Q742 466 766 446Q768 474 782 484Q788 476 786 466Q814 500 792 536Z" fill="#E4572E" /><path className="d" d="M744 536Q734 516 752 500Q760 484 764 474Q768 498 778 508Q786 524 776 536Z" fill="#F5C93B" stroke="none" />
        <path d="M704 530L810 542L808 554L702 542ZM816 530L710 542L712 554L818 542Z" fill="#8A6A4A" />
      </>
    ),
  },
  { char: '花', mark: [1040, 514], art: <>{[[876, 518], [930, 534], [984, 514], [1040, 536], [1092, 514], [1144, 534], [1178, 502]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}>{tulip(['#D8432B', '#F5C93B', '#D98BA0', '#E4822E'][i % 4])}</g>)}</> },
];
