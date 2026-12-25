// 11폭 그림. 비어 있던 큰집에 할아버지부터 아기까지 식구가 모여요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, SKIN, TOPKNOT, Woman, hand, head, limb } from './people.tsx';

const WHITE = 'M-22-2Q-24-24 0-24T22-2Q14-14 0-14T-22-2Z';

export const YARD = (
  <>
    <path d="M0 270Q140 150 300 230Q470 130 640 214Q820 130 960 216Q1090 160 1200 220V400H0Z" fill="#BFD6C6" />
    <path d="M0 404H1200V560H0Z" fill="#E6CFA0" /><path className="d" d="M60 520h40M960 446h34M700 548h44" stroke="#C9A96B" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const ELEVEN: Piece[] = [
  {
    char: '住', mark: [1074, 330],
    art: (
      <>
        <path d="M1128 214V150H1160V228Z" fill="#A9753F" /><path d="M1132 146Q1104 130 1126 112Q1112 84 1144 78Q1140 48 1172 52Q1196 62 1182 90Q1196 112 1170 122Q1176 142 1158 148Z" fill="#FFFFFF" />
        <path d="M984 286H1164V412H984Z" fill="#F3E3C3" /><path d="M956 290Q986 222 1004 206H1144Q1164 222 1194 290Q1074 268 956 290Z" fill="#5B7F92" /><path className="d" d="M1030 212L1010 272M1074 210V266M1118 212L1138 272" stroke="#9FB8C4" />
        <path className="d" d="M1006 312H1050V360H1006Z" fill="#FFE59A" /><path className="d" d="M1028 312V360M1006 336H1050" stroke="#7A4A2A" /><path className="d" d="M1096 312H1142V412H1096Z" fill="#7A4A2A" /><path d="M970 408H1178V424H970Z" fill="#A9A294" />
      </>
    ),
  },
  {
    char: '家', mark: [600, 128],
    art: (
      <>
        <path d="M340 188H860V400H340Z" fill="#F3E3C3" /><path className="d" d="M340 212H362V400H340ZM474 212H492V400H474ZM708 212H726V400H708ZM838 212H860V400H838Z" fill="#7A4A2A" />
        <path className="d" d="M378 258H460V400H378ZM740 258H824V400H740Z" fill="#FFF1C4" /><path className="d" d="M419 258V400M378 306H460M378 354H460M782 258V400M740 306H824M740 354H824" stroke="#7A4A2A" /><path className="d" d="M492 262H708V400H492Z" fill="#C98F55" />
        <path d="M278 214Q346 126 384 78H816Q854 126 922 214Q600 176 278 214Z" fill="#4C5F6B" /><path d="M370 64H830V82H370Z" fill="#22252A" /><path className="d" d="M446 84L396 188M524 84L494 180M600 84V178M676 84L706 180M754 84L804 188" stroke="#8CA3AE" />
        <path d="M312 396H888V430H312Z" fill="#B9793F" /><path className="d" d="M312 412H888" stroke="#7A4A2A" /><path d="M296 430H904V446H296Z" fill="#A9A294" />
      </>
    ),
  },
  { char: '名', mark: [600, 226], art: <><path d="M530 202H670V250H530Z" fill="#7A4A2A" /><path className="d" d="M538 210H662V242H538Z" fill="#E9B43C" /><text className="d" x="600" y="237" textAnchor="middle" fontSize="30" fontWeight="900" fill={INK} stroke="none">큰집</text></> },
  {
    char: '主', mark: [236, 318],
    art: (
      <>
        <path d="M230 262H242V446H230Z" fill="#7A4A2A" /><path d="M196 262H276V252H196Z" fill="#7A4A2A" /><path d="M206 280H266L260 318H212Z" fill="#D8432B" /><path d="M212 318H260L254 356H218Z" fill="#2F6F8F" /><path className="d" d="M236 262V280M226 356v14M236 356v18M246 356v14" stroke="#F5C93B" strokeWidth="4" />
        <path className="d" d="M236 300Q246 312 236 322Q226 312 236 300Z" fill="#F5C93B" /><path className="d" d="M184 300h-16M188 330l-14 8M288 300h16M284 330l14 8" stroke="#E9B43C" strokeWidth="5" />
      </>
    ),
  },
  {
    char: '祖', mark: [560, 372],
    art: (
      <>
        <path d="M514 414Q508 372 536 344H584Q612 372 606 414Q560 426 514 414Z" fill="#DCD3BC" /><path className="d" d="M526 402Q560 384 596 402" fill="none" stroke="#A9A294" strokeWidth="4" />
        <g transform="translate(560 320)"><circle r="22" fill={SKIN} /><path className="d" d={WHITE} fill="#FFFFFF" /><path className="d" d="M-8 0v3M8 0v3" strokeWidth="3.500" /><path className="d" d="M-13 10Q0 4 13 10Q8 40 0 46Q-8 40-13 10Z" fill="#FFFFFF" /><path d="M-24-12L-19-38Q0-46 19-38L24-12Q0-24-24-12Z" fill="#4C5F6B" /></g>
      </>
    ),
  },
  {
    char: '孝', mark: [668, 378],
    art: (
      <>
        <g transform="translate(702 410) scale(.62)"><Woman coat="#8CC9A6" skirt="#D8432B" />{limb(-22, -98, -58, -92, 14, '#8CC9A6')}{hand(-62, -90)}{limb(22, -98, 0, -84, 14, '#8CC9A6')}{head(0, -130, PARTED)}</g>
        <path d="M622 414Q616 376 642 350H682Q708 376 700 414Q660 426 622 414Z" fill="#B7A3C4" />
        <g transform="translate(662 332) scale(.92)"><circle cy="-24" r="10" fill="#FFFFFF" /><circle r="22" fill={SKIN} /><path className="d" d="M-22 0Q-24-24 0-24T22 0Q12-6 0-17Q-12-6-22 0Z" fill="#FFFFFF" /><path className="d" d="M-11 2q3-4 6 0M5 2q3-4 6 0M-6 10q6 5 12 0" fill="none" strokeWidth="3" /></g>
      </>
    ),
  },
  {
    char: '夫', mark: [118, 470],
    art: (
      <g transform="translate(118 548) scale(1.050)">
        <path d="M-52-150L-40-20H-32L-38-150ZM52-150L40-20H32L38-150Z" fill="#7A4A2A" /><path d="M-60-158Q0-216 60-158Q66-136 44-126H-44Q-66-136-60-158Z" fill="#B98552" /><path className="d" d="M-44-150L40-142M-36-168L30-160M-50-136L48-130" stroke="#7A4A2A" strokeWidth="5" />
        <Man coat="#F6EEDC" pants="#8F9AA0" />{limb(-24, -98, -44, -82, 14, '#F6EEDC')}{limb(24, -98, 44, -82, 14, '#F6EEDC')}{hand(-48, -78)}{hand(48, -78)}{head(0, -130, TOPKNOT)}<path className="d" d="M-22-136Q0-146 22-136" fill="none" stroke="#2F6F8F" strokeWidth="6" />
      </g>
    ),
  },
  {
    char: '姓', mark: [418, 498],
    art: (
      <>
        <path d="M376 516H470V528H376ZM386 528H396V556H386ZM450 528H460V556H450Z" fill="#7A4A2A" /><path d="M418 516Q396 494 366 504V476Q396 466 418 484Q440 466 472 476V504Q442 494 418 516Z" fill="#FFFDF3" /><path className="d" d="M418 484V514M380 484l24 2M380 494l24 2M432 486l26-3M432 496l26-3" />
        <g transform="translate(322 552) scale(.75)">
          <Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(-22, -98, -44, -78, 14, '#F5C93B')}{hand(-48, -74)}{limb(22, -98, 50, -92, 14, '#F5C93B')}{hand(56, -92)}
          <path className="d" d="M52-96L86-64" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M80-72l12 0q10 10 12 24q-16-2-24-16z" fill={INK} />{head(0, -130, PARTED)}
        </g>
      </>
    ),
  },
  {
    char: '子', mark: [620, 514],
    art: (
      <>
        <path d="M530 556L552 516H704L726 556Z" fill="#D98BA0" /><path className="d" d="M546 548H710M556 526H700" stroke="#F6D9DE" strokeWidth="4" />
        <path d="M600 516Q596 486 636 488Q682 484 686 520Q690 540 668 540H616Q600 536 600 516Z" fill="#F5C93B" /><circle cx="684" cy="534" r="9" fill={SKIN} />{limb(610, 516, 598, 536, 12, '#F5C93B')}<circle cx="594" cy="540" r="8" fill={SKIN} />
        <g transform="translate(592 490)"><circle r="26" fill={SKIN} /><path className="d" d="M0-26Q-8-18 2-15Q10-16 6-22" fill="none" strokeWidth="4" /><path className="d" d="M-10-2v3M6-2v3M-8 8q6 7 12 0" fill="none" strokeWidth="3.500" /><path className="d" d="M-18 8h.1M14 8h.1" stroke="#E98A8A" strokeWidth="9" /></g>
      </>
    ),
  },
  {
    char: '男', mark: [866, 488],
    art: (
      <>
        <g transform="translate(866 550) scale(.8)"><Man coat="#8CC4DA" pants="#7A4A2A" />{limb(-24, -98, -48, -112, 14, '#8CC4DA')}{hand(-53, -115)}{limb(24, -98, 56, -92, 14, '#8CC4DA')}{hand(62, -91)}<path className="d" d="M62-94L92-128" stroke="#B9793F" strokeWidth="6" />{head(0, -130, SHORT)}</g>
        <path className="d" d="M940 448Q1000 440 986 498" fill="none" strokeWidth="3" /><path d="M952 512H1010L984 552H978Z" fill="#D8432B" /><path d="M948 502H1014V514H948Z" fill="#F5C93B" /><path className="d" d="M930 546q-10-6-4-16M1030 546q10-6 4-16" fill="none" />
      </>
    ),
  },
];
