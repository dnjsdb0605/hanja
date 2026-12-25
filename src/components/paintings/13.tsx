// 13폭 그림. 텅 비었던 장터에 가게와 수레, 사람들이 돌아와요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, SKIN, TOPKNOT, Woman, hand, head, limb } from './people.tsx';

const wheel = (x: number, y: number, r: number) => (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#8A5A34" /><circle className="d" r={r - 8} fill="#E6CFA0" /><path className="d" d={`M${-r + 8} 0H${r - 8}M0 ${-r + 8}V${r - 8}M${-r * 0.55} ${-r * 0.55}L${r * 0.55} ${r * 0.55}M${r * 0.55} ${-r * 0.55}L${-r * 0.55} ${r * 0.55}`} stroke="#7A4A2A" strokeWidth="4" /><circle r="6" fill="#7A4A2A" /></g>
);
const pot = (x: number, y: number, k: number, fill: string) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`}><path d="M-16-44H16Q38-24 18 0H-18Q-38-24-16-44Z" fill={fill} /><path d="M-20-52H20V-44H-20Z" fill={fill} /><path className="d" d="M-22-26Q0-16 22-26" fill="none" stroke="#F3E3C3" strokeWidth="4" /></g>;

export const MARKET = (
  <>
    <path d="M0 296Q160 190 340 284Q520 204 700 270Q880 176 1040 262Q1130 226 1200 250V400H0Z" fill="#BFD6C6" />
    <path d="M0 356Q300 336 600 344T1200 340V560H0Z" fill="#EBD5A6" /><path className="d" d="M54 404h34M700 396h40M930 420h30M1140 440h34" stroke="#C9A96B" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const THIRTEEN: Piece[] = [
  {
    char: '所', mark: [840, 230],
    art: (
      <>
        <path d="M740 306H940V324H740ZM756 324H776V346H756ZM904 324H924V346H904Z" fill="#A9753F" /><path d="M758 186H774V306H758ZM906 186H922V306H906Z" fill="#A9412F" /><path className="d" d="M774 276H906M800 276V306M826 276V306M854 276V306M880 276V306" stroke="#A9412F" strokeWidth="5" />
        <path d="M704 196Q770 176 800 118H880Q910 176 976 196L966 206Q840 176 714 206Z" fill="#4C5F6B" /><path className="d" d="M816 126L790 178M840 124V178M864 126L890 178" stroke="#8CA3AE" /><circle cx="840" cy="108" r="11" fill="#E9B43C" />
      </>
    ),
  },
  {
    char: '道', mark: [664, 400],
    art: <><path d="M690 300Q640 330 676 366Q712 404 610 452Q520 500 500 560H792Q770 500 782 458Q800 400 740 362Q706 334 730 300Z" fill="#F6E8C4" /><path className="d" d="M704 330v10M706 372l8 12M690 420l-10 10M662 470l-6 14M650 520v16" stroke="#C9A96B" strokeWidth="6" /></>,
  },
  {
    char: '旗', mark: [196, 160],
    art: (
      <>
        {[[178, 92, '#D8432B'], [268, 126, '#5FA3BF']].map(([x, y, c]) => <g key={x as number}><path d={`M${x} ${y as number - 14}H${x as number + 8}V400H${x}Z`} fill="#7A4A2A" /><path d={`M${x as number + 8} ${y}Q${x as number + 40} ${y as number - 16} ${x as number + 78} ${y as number + 4}Q${x as number + 60} ${y as number + 60} ${x as number + 74} ${y as number + 116}Q${x as number + 40} ${y as number + 100} ${x as number + 8} ${y as number + 118}Z`} fill={c as string} /><path className="d" d={`M${x as number + 8} ${y as number + 40}Q${x as number + 40} ${y as number + 24} ${x as number + 68} ${y as number + 44}V${y as number + 70}Q${x as number + 40} ${y as number + 54} ${x as number + 8} ${y as number + 72}Z`} fill="#F5C93B" /><circle cx={x as number + 4} cy={y as number - 20} r="8" fill="#F5C93B" /></g>)}
      </>
    ),
  },
  {
    char: '市', mark: [500, 164],
    art: (
      <>
        <path d="M386 210H398V404H386ZM602 210H614V404H602Z" fill="#7A4A2A" /><path d="M398 220H602V344H398Z" fill="#F3E3C3" />
        <path d="M360 214L396 122H604L640 214Q620 236 600 214Q580 236 560 214Q540 236 520 214Q500 236 480 214Q460 236 440 214Q420 236 400 214Q380 236 360 214Z" fill="#D8432B" /><path className="d" d="M438 124L400 214Q420 232 440 214L468 124ZM500 124L480 214Q500 232 520 214L532 124ZM562 124L560 214Q580 232 600 214L590 124Z" fill="#FFF1C4" />
        <g transform="translate(500 404)"><path d="M-25-104Q0-116 25-104L31-54H-31Z" fill="#5FA3BF" />{limb(-24, -96, -50, -112, 14, '#5FA3BF')}{hand(-56, -116)}{limb(24, -96, 46, -72, 14, '#5FA3BF')}{head(0, -130, TOPKNOT)}<path className="d" d="M-22-136Q0-146 22-136" fill="none" stroke="#D8432B" strokeWidth="6" /></g>
        <path d="M372 344H628V410H372Z" fill="#B9793F" /><path className="d" d="M372 362H628" stroke="#7A4A2A" />
      </>
    ),
  },
  { char: '物', mark: [440, 388], art: <>{pot(404, 416, 1, '#8A5A34')}{pot(462, 420, .8, '#4E9A7B')}{pot(512, 420, .8, '#5FA3BF')}<path d="M546 396H620L612 424H554Z" fill="#E9B43C" /><path className="d" d="M552 404h64M555 413h58" stroke="#B9793F" />{[[562, 388], [582, 386], [602, 388], [572, 374], [592, 374]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="#E4822E" />)}</> },
  {
    char: '工', mark: [1106, 350],
    art: (
      <>
        <path d="M994 236H1006V396H994ZM1160 236H1172V396H1160Z" fill="#7A4A2A" /><path d="M966 240L1006 186H1158L1192 240Z" fill="#C9A24C" /><path className="d" d="M1000 200L980 238M1040 190L1026 238M1086 190V238M1130 190L1142 238" stroke="#97742E" />
        <g transform="translate(1050 410) scale(.92)"><Man coat="#A9B2B8" pants="#4C5F6B" />{limb(24, -98, 46, -128, 14, '#A9B2B8')}{hand(50, -134)}<path className="d" d="M46-136L76-150" stroke="#B9793F" strokeWidth="7" /><path className="d" d="M68-170L84-138L72-132L56-164Z" fill="#7F8B92" />{limb(-24, -98, 34, -70, 14, '#A9B2B8')}{head(0, -130, SHORT)}</g>
        <path d="M1078 352H1152Q1146 372 1130 374V396H1146V412H1084V396H1100V374Q1082 370 1078 352Z" fill="#7F8B92" /><path className="d" d="M1122 340l6-14M1138 342l12-10M1104 340l-4-12" stroke="#E4822E" strokeWidth="5" />
      </>
    ),
  },
  {
    char: '車', mark: [120, 452],
    art: (
      <>
        <path d="M60 446Q56 382 96 374Q140 356 180 378Q214 390 208 446Z" fill="#E9B43C" /><path className="d" d="M84 440Q90 400 116 388M124 440Q126 400 140 380M164 440Q170 410 164 384" fill="none" stroke="#B9793F" strokeWidth="4" /><path d="M36 442H276V458H36Z" fill="#B9793F" />{wheel(120, 486, 42)}
        <g transform="translate(290 536) scale(.85)"><Man coat="#D98BA0" pants="#4C5F6B" />{limb(-24, -98, -42, -92, 14, '#D98BA0')}{limb(24, -98, -20, -88, 14, '#D98BA0')}{hand(-26, -88)}{head(0, -130, TOPKNOT)}</g>
      </>
    ),
  },
  {
    char: '食', mark: [424, 520],
    art: (
      <>
        <g transform="translate(378 548) scale(.82)"><path d="M-46 0Q-50-22-24-34V-62Q0-74 24-62V-34Q50-22 46 0Q0 12-46 0Z" fill="#8CC9A6" />{limb(24, -54, 44, -72, 13, '#8CC9A6')}{hand(50, -76)}<path className="d" d="M50-78L28-88" stroke="#A9B2B8" strokeWidth="5" />{head(0, -94, SHORT)}</g>
        <path d="M400 512H506V524H400ZM412 524H424V554H412ZM482 524H494V554H482Z" fill="#B9793F" /><path d="M428 486H484Q482 512 466 512H446Q430 512 428 486Z" fill="#F6EEDC" /><path className="d" d="M428 486H484" stroke="#D8432B" strokeWidth="6" /><path className="d" d="M444 474q-6-10 2-18M464 474q-6-10 2-18" fill="none" stroke="#A9A294" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '場', mark: [826, 520],
    art: (
      <>
        <ellipse cx="826" cy="506" rx="146" ry="46" fill="#F0C98A" /><ellipse className="d" cx="826" cy="506" rx="124" ry="35" fill="none" stroke="#C98F55" strokeWidth="5" />
        <g transform="translate(772 520) scale(.92)"><Man coat="#FFFFFF" pants="#FFFFFF" /><path className="d" d="M-22-104L20-58M22-104L-20-58" stroke="#D8432B" strokeWidth="8" />{limb(-24, -98, -48, -118, 14, '#FFFFFF')}{hand(-52, -124)}{limb(24, -98, 46, -118, 14, '#FFFFFF')}{hand(50, -124)}{head(0, -130, SHORT)}<path d="M-26-140Q0-172 26-140Z" fill={INK} /><path className="d" d="M0-158Q30-196 70-176Q104-158 84-128" fill="none" stroke="#5FA3BF" strokeWidth="7" /></g>
        <g transform="translate(888 524) scale(.8)"><Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(-22, -98, -46, -120, 14, '#F5C93B')}{hand(-50, -126)}{limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}<path className="d" d="M48-130L66-170" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M60-168l12 3q6-14 0-28q-12 10-12 25z" fill={INK} />{head(0, -130, PARTED)}</g>
      </>
    ),
  },
  {
    char: '便', mark: [1124, 528],
    art: (
      <>
        <g transform="translate(1080 500)"><path d="M-40 0Q-44-20-22-34V-56Q0-68 22-56V-34Q44-20 40 0Q0 10-40 0Z" fill="#B7A3C4" />{limb(20, -48, 46, -52, 12, '#B7A3C4')}{hand(50, -54)}<path className="d" d="M46-52L70-72" stroke="#B9793F" strokeWidth="5" /><path className="d" d="M64-72Q62-104 90-102Q112-84 76-64Z" fill="#8CC9A6" /><circle cx="0" cy="-104" r="10" fill="#FFFFFF" /><circle cy="-82" r="21" fill={SKIN} /><path className="d" d="M-21-82Q-23-105 0-105T21-82Q12-88 0-98Q-12-88-21-82Z" fill="#FFFFFF" /><path className="d" d="M-11-80q3-4 6 0M5-80q3-4 6 0M-6-72q6 5 12 0" fill="none" strokeWidth="3" /></g>
        <path d="M1010 500H1188V518H1010ZM1022 518H1036V552H1022ZM1162 518H1176V552H1162Z" fill="#C98F55" /><path className="d" d="M1010 509H1188" stroke="#7A4A2A" />
      </>
    ),
  },
];
