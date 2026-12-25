// 10폭 그림. 낮과 저녁이 함께 있는 뜰에서 물시계가 다시 돌아가요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, TOPKNOT, Woman, hand, head, limb } from './people.tsx';

/** 물항아리. 바닥 가운데가 (0, 0) */
const jar = (w: number, h: number) => (
  <>
    <path d={`M${-w} ${-h}Q${-w - 10} ${-h * 0.4} ${-w * 0.7} 0H${w * 0.7}Q${w + 10} ${-h * 0.4} ${w} ${-h}Z`} fill="#8A5A34" /><path d={`M${-w - 7} ${-h - 10}H${w + 7}V${-h}H${-w - 7}Z`} fill="#B9793F" />
    <path className="d" d={`M${-w} ${-h * 0.55}Q0 ${-h * 0.4} ${w} ${-h * 0.55}`} fill="none" stroke="#E9B43C" strokeWidth="4" />
  </>
);
const bloom = (x: number, y: number, k = 1) => (
  <g key={x} transform={`translate(${x} ${y}) scale(${k})`}>
    <path className="d" d="M0 0V40M0 26Q14 24 18 12M0 32Q-14 28-18 18" fill="none" stroke="#2E6B54" strokeWidth="5" />
    <circle r="18" fill="#D8432B" /><path className="d" d="M0-18V-8M13-13L6-6M18 0H8M13 13L6 6M0 18V8M-13 13L-6 6M-18 0H-8M-13-13L-6-6" stroke="#8E2B22" /><circle className="d" r="6" fill="#F5C93B" />
  </g>
);

export const COURT = (
  <>
    <path d="M0 300Q140 220 300 286Q460 210 620 280Q800 206 940 280Q1080 226 1200 284V350H0Z" fill="#A9C7B6" />
    <path d="M0 330H1200V404H0Z" fill="#E6CFA0" /><path className="d" d="M0 356H1200M0 380H1200" stroke="#CBB27C" /><path d="M0 316H1200V334H0Z" fill="#4C5F6B" />
    <path d="M0 404H1200V560H0Z" fill="#EFE0BC" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TEN: Piece[] = [
  { char: '午', mark: [330, 104], art: <><circle cx="330" cy="104" r="52" fill="#F5C93B" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M324 38L330 18L336 38Z" fill="#E4822E" transform={`rotate(${i * 45} 330 104)`} />)}</> },
  {
    char: '夕', mark: [1010, 104],
    art: <><path d="M996 36Q1072 44 1066 108Q1056 168 976 166Q1026 146 1026 100Q1026 62 996 36Z" fill="#F5C93B" /><path d="M914 70L920 84L935 85L923 95L927 110L914 102L901 110L905 95L893 85L908 84ZM1130 150L1135 161L1147 162L1138 170L1141 182L1130 176L1119 182L1122 170L1113 162L1125 161Z" fill="#F5C93B" /><path className="d" d="M860 150h.1M960 196h.1M1120 66h.1M826 62h.1" stroke="#E9B43C" strokeWidth="9" /></>,
  },
  {
    char: '每', mark: [146, 262],
    art: (
      <>
        <path d="M98 262Q66 250 62 210Q74 178 104 200Q124 216 144 214Q168 208 170 170Q170 144 192 146Q214 148 210 176Q214 232 188 270Q160 296 126 290Q104 282 98 262Z" fill="#E4822E" />
        <path d="M60 214Q40 176 70 164Q56 196 84 208Q66 168 98 168Q82 196 108 208L98 236Q76 238 60 214Z" fill="#2F6F8F" /><path d="M178 148Q170 126 186 130Q190 114 200 128Q216 122 208 148Z" fill="#D8432B" />
        <path className="d" d="M210 160L230 166L210 176Z" fill="#F5C93B" /><circle className="d" cx="196" cy="162" r="4" fill={INK} /><path className="d" d="M202 176Q212 196 200 200Q190 192 196 178Z" fill="#D8432B" /><path className="d" d="M112 240Q138 262 162 236" fill="none" />
        <path className="d" d="M132 290V316M156 288V316M124 316h14M148 316h14" stroke="#E9B43C" strokeWidth="6" /><path className="d" d="M244 148l16-8M248 168h18M244 186l16 8" />
      </>
    ),
  },
  {
    char: '時', mark: [560, 256],
    art: (
      <>
        <path d="M440 216H540V452H440ZM540 292H630V452H540ZM630 366H700V452H630Z" fill="#B9793F" /><path className="d" d="M440 250H540M440 330H540M440 400H540M540 330H630M540 400H630M630 400H700" stroke="#7A4A2A" />
        <g transform="translate(490 214)">{jar(42, 84)}</g><g transform="translate(588 290)">{jar(34, 62)}</g><g transform="translate(666 364)">{jar(26, 48)}</g>
        <path className="d" d="M526 196Q560 194 566 224M622 276Q652 276 654 308M692 352Q722 354 726 392" fill="none" stroke="#5FA3BF" strokeWidth="7" />
        <path d="M708 392H756V452H708Z" fill="#5FA3BF" /><path d="M700 380H764V394H700Z" fill="#B9793F" /><path d="M727 300H737V382H727Z" fill="#E9B43C" /><path className="d" d="M737 316h8M737 334h8M737 352h8M737 370h8" /><path d="M712 262H752L744 302H720Z" fill="#D8432B" /><circle cx="732" cy="256" r="8" fill="#F5C93B" />
      </>
    ),
  },
  {
    char: '世', mark: [904, 330],
    art: (
      <>
        <path d="M842 452L858 420H950L966 452ZM892 382H916V424H892Z" fill="#A9753F" /><circle cx="904" cy="320" r="74" fill="#F5C93B" /><circle cx="904" cy="320" r="60" fill="#FFFDF3" />
        <path className="d" d="M904 252Q864 320 904 388Q944 320 904 252ZM836 320Q904 284 972 320Q904 356 836 320Z" fill="none" stroke="#B9793F" strokeWidth="7" /><path className="d" d="M858 268L950 372" stroke="#B9793F" strokeWidth="5" />
        <circle className="d" cx="904" cy="320" r="17" fill="#5FA3BF" /><path className="d" d="M894 312q8-6 14 2q8 0 8 8q-10 8-18 2z" fill="#6FB34F" stroke="none" />
      </>
    ),
  },
  {
    char: '來', mark: [310, 392],
    art: (
      <g transform="translate(300 474)">
        <Man coat="#DCE8E4" pants="#8F9AA0" />{limb(24, -98, 50, -114, 14, '#DCE8E4')}{hand(56, -118)}{limb(-24, -98, -36, -80, 14, '#DCE8E4')}{hand(-38, -72)}
        <path d="M-42-108Q-62-112-60-90Q-58-68-34-72Z" fill="#D98BA0" />{head(0, -130, TOPKNOT)}<path d="M-46-142Q0-158 46-142Q0-132-46-142ZM-20-146L-17-172H17L20-146Z" fill="#4C5F6B" />
      </g>
    ),
  },
  {
    char: '千', mark: [1090, 422],
    art: (
      <>
        <path d="M1146 384Q1190 380 1184 444Q1168 430 1150 410Z" fill="#7A4A2A" />
        <path d="M1056 384Q1100 392 1138 380Q1160 386 1156 420L1160 492H1144L1136 442H1078L1072 492H1056L1054 436Q1040 424 1044 400L1020 346L988 356Q974 352 978 338L1014 306L1022 292L1032 304Q1056 330 1056 384Z" fill="#F6EEDC" />
        <path d="M1032 304Q1072 318 1070 386L1056 384Q1056 330 1026 302Z" fill="#7A4A2A" /><circle className="d" cx="1014" cy="324" r="4" fill={INK} /><path className="d" d="M986 346h.1" strokeWidth="5" />
        <path className="d" d="M1086 386H1126V416H1086Z" fill="#D8432B" /><path className="d" d="M1086 408H1126" stroke="#F5C93B" strokeWidth="5" /><path className="d" d="M1004 350L1024 330M1000 340Q1040 372 1088 392" fill="none" stroke="#D8432B" strokeWidth="4" />
        <path className="d" d="M1054 492h20v8h-20zM1142 492h20v8h-20z" fill={INK} />
      </>
    ),
  },
  { char: '百', mark: [122, 470], art: <>{bloom(40, 452, 1.1)}{bloom(96, 430, 1)}{bloom(166, 446, 1.2)}{bloom(70, 506, 1.1)}{bloom(132, 510, 1.2)}{bloom(200, 508, 1.1)}</> },
  {
    char: '數', mark: [430, 510],
    art: (
      <>
        <g transform="translate(400 554) scale(.72)">
          <Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(22, -98, 48, -76, 14, '#F5C93B')}{hand(53, -72)}{limb(-22, -98, -46, -128, 14, '#F5C93B')}{hand(-50, -134)}
          <path className="d" d="M-46-126L-64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M-59-168l-9 4q-6-12-2-28q12 10 11 24z" fill={INK} />{head(0, -130, PARTED)}
        </g>
        {[['#D8432B', 462, 542], ['#F5C93B', 490, 542], ['#6FB34F', 518, 542], ['#5FA3BF', 546, 542], ['#E4822E', 476, 518], ['#D98BA0', 504, 518], ['#8CC9A6', 532, 518], ['#D8432B', 574, 542]].map(([c, x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" fill={c as string} />)}
      </>
    ),
  },
  {
    char: '算', mark: [786, 516],
    art: (
      <>
        <g transform="translate(760 556) scale(.85)"><Man coat="#8CC9A6" pants="#4E9A7B" />{limb(-24, -98, -46, -74, 14, '#8CC9A6')}{limb(24, -98, 48, -74, 14, '#8CC9A6')}{head(0, -130, SHORT)}</g>
        <path d="M690 496H890V514H690ZM704 514H718V556H704ZM862 514H876V556H862Z" fill="#B9793F" /><path className="d" d="M714 490h34M758 482v12M768 482v12M778 482v12M796 490h34M842 482v12M852 482v12" stroke="#F5C93B" strokeWidth="5" />
      </>
    ),
  },
];
