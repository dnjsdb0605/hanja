// 5폭 그림. 왼쪽은 배움터, 가운데는 궁궐, 오른쪽은 마을 잔치예요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, SKIN, TOPKNOT, Woman, hand, head, limb } from './people.tsx';

/** 책상 앞에 앉은 아이 */
const pupil = (coat: string, hair: string) => (
  <>
    <path d="M-34 0Q-36-22-18-34H18Q36-22 34 0Z" fill={coat} />
    <path d="M-30-12Q-14-18 0-12Q14-18 30-12V6Q14 0 0 6Q-14 0-30 6Z" fill="#FFFDF3" />
    <path className="d" d="M0-12V6M-22-8h14M-22-2h14M8-8h14M8-2h14" strokeWidth="2" />
    <circle className="d" cx="-30" cy="-4" r="6" fill={SKIN} /><circle className="d" cx="30" cy="-4" r="6" fill={SKIN} />
    {head(0, -50, hair)}
  </>
);
const soldier = (
  <>
    {limb(38, -4, 38, -176, 6, '#B9793F')}<path d="M38-206Q50-190 41-174H35Q26-190 38-206Z" fill="#DCE6EA" /><path d="M41-172L64-162L41-152Z" fill="#D8432B" />
    <Man coat="#2F6F8F" pants="#F6EEDC" />
    <path className="d" d="M-28-72H28" stroke="#D8432B" strokeWidth="7" />
    {limb(-24, -98, -34, -68, 14, '#2F6F8F')}{hand(-35, -62)}{limb(24, -98, 36, -84, 14, '#2F6F8F')}{hand(38, -80)}
    {head(0, -130, SHORT)}
    <path d="M-34-140Q0-148 34-140Q32-132 0-134T-34-140ZM-18-143Q-16-164 0-164T18-143Q0-148-18-143Z" fill={INK} /><path className="d" d="M0-164Q12-176 20-164" stroke="#D8432B" strokeWidth="6" fill="none" />
  </>
);
const dancer = (who: React.ReactNode, coat: string, hair: string) => (
  <>
    {who}
    {limb(-22, -100, -52, -124, 14, coat)}{hand(-57, -128)}{limb(22, -100, 52, -118, 14, coat)}{hand(57, -122)}
    {head(0, -130, hair)}
  </>
);
const mugunghwa = (
  <>
    {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M0 0C-16-8-16-26 0-27C16-26 16-8 0 0Z" fill="#F4B6C2" transform={`rotate(${a})`} />)}
    <circle className="d" r="8" fill="#C2334D" stroke="none" /><path className="d" d="M0 0L7-10" stroke="#F5C93B" strokeWidth="5" />
  </>
);

export const NATION = (
  <>
    <path d="M0 262Q90 190 190 236Q300 150 420 226Q520 170 600 214Q720 160 830 224Q950 150 1060 226Q1130 190 1200 232V350H0Z" fill="#8CC9A6" />
    <path d="M0 330C300 318 900 318 1200 330V560H0Z" fill="#E6CFA0" />
    <path className="d" d="M560 376H760L840 560H480Z" fill="#F1E2C0" stroke="none" />
    <path d="M892 268H996V336H892Z" fill="#F3E3C3" /><path className="d" d="M930 336V292H958V336" fill="#7A4A2A" />
    <path d="M868 276Q880 226 944 220T1020 276Q944 290 868 276Z" fill="#E3BD6B" /><path className="d" d="M900 262Q908 242 926 234M944 262V230M988 262Q982 242 964 234" stroke="#A97F35" fill="none" />
    <path className="d" d="M24 548h30M868 548h34M1040 540h30M500 520h20" stroke="#B9955A" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const FIVE: Piece[] = [
  {
    char: '國', mark: [660, 176],
    art: (
      <>
        <path d="M452 352H868V378H452ZM478 328H842V354H478Z" fill="#CFC7B4" /><path className="d" d="M620 330H700V378H620ZM620 342H700M620 354H700M620 366H700" fill="#A9A294" />
        <path d="M500 232H820V330H500Z" fill="#8CC9A6" />
        <path className="d" d="M512 244H808V328H512Z" fill="#F3E3C3" /><path className="d" d="M566 250V326M626 250V326M694 250V326M754 250V326M512 262H808" stroke="#7A4A2A" strokeWidth="2" /><path className="d" d="M632 250H688V328H632Z" fill="#7A4A2A" />
        <path className="d" d="M508 236V328M562 236V328M622 236V328M698 236V328M758 236V328M812 236V328" stroke="#A9412F" strokeWidth="13" />
        <path d="M548 112H772Q800 176 878 206Q866 236 822 236H498Q454 236 442 206Q520 176 548 112Z" fill="#4C5F6B" />
        <path className="d" d="M572 122L522 224M616 122L596 224M660 122V224M704 122L724 224M748 122L798 224" stroke="#7F929C" /><path className="d" d="M540 110H780" strokeWidth="13" /><path className="d" d="M474 236H846" stroke="#4E9A7B" strokeWidth="9" />
      </>
    ),
  },
  {
    char: '校', mark: [348, 210],
    art: (
      <>
        <path d="M46 364H410V384H46Z" fill="#A9A294" /><path d="M66 250H392V366H66Z" fill="#F3E3C3" />
        <path className="d" d="M314 272H372V350H314Z" fill="#FFFDF3" /><path className="d" d="M343 272V350M314 298H372M314 324H372" stroke="#7A4A2A" />
        <path className="d" d="M74 254V364M150 254V364M296 254V364M384 254V364" stroke="#7A4A2A" strokeWidth="11" />
        <path d="M110 164H348Q372 222 432 244Q420 262 392 262H66Q38 262 26 244Q86 222 110 164Z" fill="#5B7F92" />
        <path className="d" d="M136 174L100 250M182 174L164 250M229 174V250M276 174L294 250M322 174L358 250" stroke="#8CB0C2" /><path className="d" d="M102 162H356" strokeWidth="11" />
      </>
    ),
  },
  {
    char: '室', mark: [223, 326],
    art: (
      <>
        <path d="M158 270H288V364H158Z" fill="#FFE08A" />
        <path d="M206 292H240L252 314H194Z" fill="#F5C93B" /><path className="d" d="M223 272V292" /><path className="d" d="M212 316Q223 326 234 316Z" fill="#FFFDF3" />
        <path d="M180 338H266V348H180Z" fill="#B9793F" /><path className="d" d="M190 348V362M256 348V362" stroke="#7A4A2A" strokeWidth="6" /><path className="d" d="M190 330h22v8h-22zM194 322h22v8h-22z" fill="#D8432B" />
      </>
    ),
  },
  { char: '軍', mark: [540, 424], art: <><g transform="translate(540 484) scale(.72)">{soldier}</g><g transform="translate(790 484) scale(.72)">{soldier}</g></> },
  {
    char: '王', mark: [660, 402],
    art: (
      <g transform="translate(660 474) scale(.92)">
        <path d="M-24-104Q0-114 24-104Q38-50 46-4Q0 6-46-4Q-38-50-24-104Z" fill="#D8432B" />
        {limb(-26, -92, -12, -62, 20, '#D8432B')}{limb(26, -92, 12, -62, 20, '#D8432B')}
        <circle className="d" cy="-76" r="13" fill="#F5C93B" /><path className="d" d="M-7-76q4-8 7 0t7 0" fill="none" stroke="#A9653A" /><path className="d" d="M-36-52Q0-42 36-52" stroke="#7A4A2A" strokeWidth="7" fill="none" /><path className="d" d="M-28-1h20M8-1h20" strokeWidth="8" />
        {head(0, -128, SHORT)}
        <path d="M-24-136Q-24-156-10-158Q-12-172 0-172T10-158Q24-156 24-136Q0-144-24-136Z" fill={INK} /><path className="d" d="M-10-158q-12-6-8-16M10-158q12-6 8-16" fill="none" strokeWidth="4" /><path className="d" d="M-6-112Q0-98 6-112Z" fill={INK} />
      </g>
    ),
  },
  {
    char: '敎', mark: [86, 470],
    art: (
      <g transform="translate(86 536) scale(.88)">
        <Man coat="#FFFDF3" pants="#DAD4C6" />
        {limb(-24, -98, -34, -68, 14, '#FFFDF3')}{hand(-35, -62)}{limb(58, -100, 116, -128, 5, '#7A4A2A')}{limb(24, -98, 52, -96, 14, '#FFFDF3')}{hand(58, -98)}
        {head(0, -130, SHORT)}
        <path className="d" d="M-9-116Q0-100 9-116Q0-120-9-116Z" fill="#DAD4C6" />
        <path d="M-42-144Q0-154 42-144Q0-134-42-144ZM-15-147L-13-174H13L15-147Q0-152-15-147Z" fill={INK} />
      </g>
    ),
  },
  { char: '學', mark: [312, 512], art: <><path d="M168 510L200 476H438L464 510V540H168Z" fill="#C98F55" /><g transform="translate(220 524) scale(.86)">{pupil('#F5C93B', PARTED)}</g><g transform="translate(312 524) scale(.86)">{pupil('#8CC9A6', TOPKNOT)}</g><g transform="translate(404 524) scale(.86)">{pupil('#D98BA0', PARTED)}</g></> },
  {
    char: '先', mark: [520, 520],
    art: (
      <g transform="translate(516 552) rotate(7) scale(.64)">
        <Woman coat="#F5C93B" skirt="#5FA3BF" />
        {limb(-22, -98, -52, -84, 14, '#F5C93B')}{hand(-57, -82)}{limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}
        <path className="d" d="M46-126L64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M59-168l9 4q6-12 2-28q-12 10-11 24z" fill={INK} />
        {head(0, -130, PARTED)}
      </g>
    ),
  },
  {
    char: '韓', mark: [1110, 300],
    art: (
      <g transform="translate(-18 0)">
        <path d="M1112 460Q1122 420 1118 376H1138Q1136 420 1148 460Z" fill="#8A6A4A" />
        <path d="M1056 384Q1026 362 1048 330Q1034 290 1072 276Q1084 236 1126 246Q1170 230 1182 270Q1212 292 1194 328Q1208 366 1172 384Q1148 402 1126 388Q1090 404 1056 384Z" fill="#4E9A7B" />
        {[[1080, 296], [1132, 276], [1172, 316], [1120, 334], [1072, 354], [1156, 366]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) scale(.9)`}>{mugunghwa}</g>)}
      </g>
    ),
  },
  {
    char: '民', mark: [1004, 484],
    art: (
      <>
        <g transform="translate(912 512) scale(.8) rotate(-4)">{dancer(<Man coat="#8CC9A6" pants="#F6EEDC" />, '#8CC9A6', TOPKNOT)}</g>
        <g transform="translate(1004 546) scale(.84)">{dancer(<Woman coat="#F5C93B" skirt="#D8432B" />, '#F5C93B', PARTED)}</g>
        <g transform="translate(1108 540) scale(.8) rotate(4)">{dancer(<Man coat="#8CC4DA" pants="#8A7560" />, '#8CC4DA', SHORT)}</g>
      </>
    ),
  },
];
