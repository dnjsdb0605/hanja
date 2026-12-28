// 16폭 그림. 서울에서 온 초대장을 받고 아침 일찍 집을 나서요. 길은 오른쪽 끝에서 다음 폭으로 이어져요.
import type { Piece } from './piece.ts';
import { INK, Man, SHORT, TOPKNOT, hand, head, limb } from './people.tsx';

const pine = (x: number, y: number) => <g key={x}><path d={`M${x - 5} ${y - 20}H${x + 5}V${y}H${x - 5}Z`} fill="#8A5A34" /><path d={`M${x} ${y - 78}L${x + 28} ${y - 18}H${x - 28}Z`} fill="#4E9A7B" /></g>;

export const HOME = (
  <>
    <path d="M0 300Q180 200 380 270Q560 180 760 262Q960 190 1200 270V400H0Z" fill="#BFD6C6" />
    <path d="M0 380Q300 360 620 372T1200 350V560H0Z" fill="#C9D98A" />
    {pine(1020, 350)}{pine(1070, 354)}{pine(1156, 350)}
    <path d="M536 424H640Q690 452 850 440T1200 432V542Q1010 530 850 548T560 520Q500 480 536 424Z" fill="#EBD9AE" />
    <path d="M150 256H462V412H150Z" fill="#F3E3C3" /><path className="d" d="M150 256H164V412H150ZM272 256H284V412H272ZM448 256H462V412H448Z" fill="#7A4A2A" />
    <path d="M110 276Q150 192 190 172H422Q462 192 502 276Q306 238 110 276Z" fill="#4C5F6B" /><path className="d" d="M206 180L176 250M262 178L248 244M318 178V242M374 178L390 246M424 184L450 254" stroke="#8CA3AE" />
    <path className="d" d="M182 290H256V408H182Z" fill="#FFF8E4" /><path className="d" d="M219 290V408M182 330H256M182 368H256" stroke="#7A4A2A" />
    <path d="M136 408H478V428H136Z" fill="#A9A294" />
    <path d="M478 332H526V428H478ZM650 332H770V428H650Z" fill="#CFC7B4" /><path className="d" d="M484 362H520M494 394H526M656 362H706M722 380H764M670 402H716" stroke="#8F8875" />
    <path d="M472 318H530V336H472ZM646 318H780V336H646Z" fill="#4C5F6B" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const SIXTEEN: Piece[] = [
  {
    char: '朝', mark: [606, 186],
    art: <><path d="M544 226A60 60 0 0 1 664 230Q600 214 544 226Z" fill="#E4572E" /><path className="d" d="M604 148V116M556 166L534 140M652 166L676 140M532 200L500 188M680 202L712 190" fill="none" stroke="#F0A04B" strokeWidth="8" /></>,
  },
  {
    char: '明', mark: [1064, 98],
    art: <><circle cx="1064" cy="98" r="58" fill="#FFF3CF" /><path d="M1082 54Q1024 62 1026 104Q1032 146 1082 142Q1052 128 1052 98T1082 54Z" fill="#F5C93B" /><path className="d" d="M976 70v16M968 78h16M1150 128v14M1143 135h14M1132 48v12M1126 54h12" stroke="#E9B43C" strokeWidth="4" /></>,
  },
  {
    char: '今', mark: [868, 262],
    art: (
      <>
        <path d="M812 226H824V344H812ZM912 226H924V344H912Z" fill="#A9412F" /><path d="M784 234Q808 222 826 188H910Q928 222 952 234L946 246Q868 226 790 246Z" fill="#4C5F6B" /><path className="d" d="M846 194L834 228M868 192V226M890 194L902 228" stroke="#8CA3AE" /><path d="M796 340H940V356H796Z" fill="#A9A294" />
        <path d="M842 266Q842 246 868 246T894 266L902 322Q868 332 834 322Z" fill="#E9B43C" /><path className="d" d="M838 304Q868 314 898 304" fill="none" stroke="#8A5A34" strokeWidth="4" /><path className="d" d="M780 270q-12 18 0 38M956 270q12 18 0 38M766 262q-18 26 0 54M970 262q18 26 0 54" fill="none" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '窓', mark: [366, 336],
    art: (
      <>
        <path d="M318 296H414V376H318Z" fill="#FFE59A" /><path d="M318 292L292 282V388L318 378ZM414 292L440 282V388L414 378Z" fill="#B9793F" /><path className="d" d="M305 288V384M427 288V384" stroke="#7A4A2A" />
        <path d="M308 376H424V388H308Z" fill="#7A4A2A" /><path d="M352 376L348 350H384L380 376Z" fill="#C46A3F" /><path className="d" d="M366 350V326M366 340Q350 340 350 326Q364 326 366 340M366 338Q382 336 382 322Q368 324 366 338" fill="#6FB34F" /><circle className="d" cx="366" cy="318" r="9" fill="#D98BA0" />
      </>
    ),
  },
  {
    char: '開', mark: [588, 360],
    art: (
      <>
        <path className="d" d="M538 300H638V426H538Z" fill="#FFF3CF" /><path className="d" d="M538 398H638V426H538Z" fill="#EBD9AE" stroke="none" />
        <path d="M524 290H540V430H524ZM636 290H652V430H636Z" fill="#7A4A2A" /><path d="M540 304L566 316V414L540 428ZM636 304L610 316V414L636 428Z" fill="#A9412F" /><circle className="d" cx="558" cy="366" r="5" fill="#F5C93B" /><circle className="d" cx="618" cy="366" r="5" fill="#F5C93B" />
        <path d="M490 300Q520 274 536 252H640Q656 274 686 300Q588 280 490 300Z" fill="#4C5F6B" /><path className="d" d="M556 258L546 284M588 256V282M620 258L630 284" stroke="#8CA3AE" />
      </>
    ),
  },
  {
    char: '書', mark: [246, 462],
    art: (
      <>
        <path d="M150 486H166V526H150ZM334 486H350V526H334Z" fill="#7A4A2A" /><path d="M160 444H340L366 490H134Z" fill="#B9793F" />
        <path d="M194 448H300L312 482H182Z" fill="#FFFDF4" /><path className="d" d="M206 457H286M204 465H280M202 473H258" stroke={INK} /><path className="d" d="M282 466H298L301 478H284Z" fill="#D8432B" stroke="none" />
        <path d="M318 452L334 480L328 484L312 456Z" fill="#8A5A34" /><path className="d" d="M328 484L334 480L340 494Z" fill={INK} />
      </>
    ),
  },
  {
    char: '新', mark: [432, 490],
    art: (
      <>
        <path d="M396 520Q388 474 424 468T470 520Q432 530 396 520Z" fill="#2F6F8F" /><path d="M424 470Q408 448 420 444T430 466Q444 442 454 450T436 472Z" fill="#D8432B" /><path className="d" d="M402 500Q432 486 466 500" fill="none" stroke="#F5C93B" strokeWidth="5" />
        <path d="M482 526Q484 512 502 512T528 526Q506 534 482 526ZM500 544Q502 530 520 530T546 544Q524 552 500 544Z" fill="#E3BF6A" /><path className="d" d="M492 520L512 528M510 538L530 546" stroke="#97742E" />
      </>
    ),
  },
  {
    char: '信', mark: [740, 452],
    art: (
      <g transform="translate(740 530)">
        <Man coat="#8CC4DA" pants="#F6EEDC" />{limb(-24, -98, -48, -78, 14, '#8CC4DA')}{hand(-54, -74)}{limb(24, -98, 50, -112, 14, '#8CC4DA')}{hand(56, -116)}
        <path d="M48-152H92V-122H48Z" fill="#FFFDF4" /><path className="d" d="M48-152L70-134L92-152" fill="none" /><circle className="d" cx="70" cy="-134" r="6" fill="#D8432B" />
        {head(0, -130, SHORT)}<path d="M-40-138Q0-178 40-138Q0-128-40-138Z" fill="#E3BF6A" /><path className="d" d="M-22-68L22-90" stroke="#7A4A2A" strokeWidth="6" />
      </g>
    ),
  },
  {
    char: '始', mark: [1124, 408],
    art: (
      <>
        <path d="M1116 372H1132V478H1116Z" fill="#8A5A34" /><path d="M1070 366H1150L1184 392L1150 418H1070Z" fill="#E3BF6A" /><path className="d" d="M1090 392H1146M1130 378L1148 392L1130 406" fill="none" stroke="#7A4A2A" strokeWidth="6" />
        <path className="d" d="M1096 480q-14-4-14-20q16 2 14 20q-2-18 14-22q2 18-14 22M1152 482q-12-4-12-18q14 2 12 18q-2-16 12-20q2 16-12 20" fill="#6FB34F" />
      </>
    ),
  },
  {
    char: '行', mark: [930, 462],
    art: (
      <>
        <g transform="translate(906 540) scale(.92)">
          <path d="M-52-116Q-62-84-46-62Q-26-54-16-70V-108Q-34-126-52-116Z" fill="#D8432B" /><path className="d" d="M-54-90Q-36-98-18-88" fill="none" stroke="#F5C93B" strokeWidth="5" />
          <Man coat="#F5C93B" pants="#4E8A3A" />{limb(-22, -98, -34, -66, 14, '#F5C93B')}{hand(-36, -58)}{limb(24, -98, 46, -84, 14, '#F5C93B')}{hand(52, -82)}<path className="d" d="M54-128V-6" stroke="#8A5A34" strokeWidth="6" />{head(0, -130, TOPKNOT)}
        </g>
        <g transform="translate(1010 508)"><path d="M0-62Q26-30 26-8Q24 14 0 14T-26-8Q-26-30 0-62Z" fill={INK} /><circle className="d" cx="-9" cy="-10" r="6" fill="#fff" stroke="none" /><circle className="d" cx="9" cy="-10" r="6" fill="#fff" stroke="none" /><circle className="d" cx="-7" cy="-9" r="2.500" fill={INK} /><circle className="d" cx="11" cy="-9" r="2.500" fill={INK} /><path className="d" d="M-6 2q6 6 12 0" fill="none" stroke="#fff" strokeWidth="3" /><path d="M-24-34L-36-44M24-30L38-42" strokeWidth="5" /></g>
      </>
    ),
  },
];
