// 18폭 그림. 하얀 과수원에 바람이 불고 열매가 익어요.
import type { Piece } from './piece.ts';

const apple = (x: number, y: number, fill: string, r = 11) => <g key={`${x}${y}`}><circle cx={x} cy={y} r={r} fill={fill} /><path className="d" d={`M${x} ${y - r}q1-6 6-8`} fill="none" /></g>;

export const ORCHARD = (
  <>
    <path d="M0 260Q200 150 420 240Q640 150 860 230Q1040 160 1200 220V400H0Z" fill="#BFD6C6" />
    <path d="M0 350Q300 320 620 336T1200 330V560H0Z" fill="#C9D98A" />
    <path d="M0 470Q260 452 560 476T1200 466V534Q900 546 600 536T0 540Z" fill="#EBD9AE" />
    <path d="M60 250H330V388H60Z" fill="#F3E3C3" /><path className="d" d="M60 250H74V388H60ZM184 250H198V388H184ZM316 250H330V388H316Z" fill="#7A4A2A" /><path className="d" d="M96 286H162V388H96Z" fill="#FFF8E4" /><path className="d" d="M129 286V388M96 320H162M96 354H162" stroke="#7A4A2A" /><path className="d" d="M224 296H290V344H224Z" fill="#FFE59A" /><path className="d" d="M257 296V344M224 320H290" stroke="#7A4A2A" />
    <path d="M14 272Q34 160 195 152T376 272Q195 236 14 272Z" fill="#E3BD6B" /><path className="d" d="M90 238Q100 196 130 174M195 230V160M300 238Q290 196 260 174" stroke="#A97F35" fill="none" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const EIGHTEEN: Piece[] = [
  {
    char: '風', mark: [380, 62],
    art: <g transform="translate(-70 -12)"><path d="M330 92H440Q476 90 472 64T432 52M360 122H520Q560 126 552 154T512 162M300 150H400" fill="none" stroke="#5FA3BF" strokeWidth="7" /><path className="d" d="M560 84q12-14 26-4q-10 14-26 4M598 130q12-14 26-4q-10 14-26 4M500 32q12-14 26-4q-10 14-26 4" fill="#8DBA56" /></g>,
  },
  {
    char: '朴', mark: [196, 190],
    art: (
      <>
        <path className="d" d="M50 240Q90 180 150 196T250 178Q310 190 344 238" fill="none" stroke="#4E8A3A" strokeWidth="6" /><path d="M104 180q-20-4-20-24q22 0 20 24M282 178q0-22 22-24q0 22-22 24M206 174q-14-14-4-30q16 12 4 30" fill="#6FB34F" />
        <circle cx="140" cy="206" r="25" fill="#F0EDB6" /><circle cx="244" cy="206" r="28" fill="#F0EDB6" /><path className="d" d="M128 194q-6 8-2 18M230 192q-8 8-3 22" fill="none" stroke="#fff" strokeWidth="5" />
      </>
    ),
  },
  {
    char: '根', mark: [584, 440],
    art: <><path d="M480 408H690Q700 520 584 526T480 408Z" fill="#B98552" /><path d="M560 404Q556 440 504 456M578 404Q576 460 548 500M592 404Q596 460 620 500M606 404Q612 440 664 456" fill="none" stroke="#F1D6A6" strokeWidth="10" /><path className="d" d="M530 446Q526 464 510 474M640 446Q644 464 660 474M566 462Q580 478 582 506" fill="none" stroke="#F1D6A6" strokeWidth="6" /></>,
  },
  {
    char: '樹', mark: [584, 216],
    art: (
      <>
        <path d="M556 290H612Q610 360 640 412H528Q558 360 556 290Z" fill="#8A5A34" /><path className="d" d="M574 320Q572 360 562 396M594 316Q596 360 606 396" fill="none" stroke="#5E3A1F" /><path d="M470 306Q404 296 420 240Q410 186 468 176Q492 116 560 130Q626 92 672 146Q742 148 736 210Q768 268 704 298Q640 334 584 308Q520 334 470 306Z" fill="#4E9A7B" />
        <path className="d" d="M472 230q16-16 32 0M548 184q16-16 32 0M632 200q16-16 32 0M560 260q16-16 32 0M650 262q16-16 32 0" fill="none" stroke="#2E6B54" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '果', mark: [880, 256],
    art: (
      <>
        <path d="M866 320H894L904 422H856Z" fill="#8A5A34" /><path d="M800 330Q760 296 790 256Q796 200 850 206Q890 172 932 206Q982 210 978 262Q998 310 952 332Q880 352 800 330Z" fill="#6FB34F" />
        {[[826, 254], [862, 230], [908, 240], [948, 272], [838, 306], [882, 290], [926, 314]].map(([x, y]) => apple(x, y, '#D8432B', 13))}
      </>
    ),
  },
  {
    char: '李', mark: [1086, 250],
    art: (
      <>
        <path d="M1074 312H1098L1106 418H1066Z" fill="#7A4A2A" /><path d="M1010 318Q980 280 1008 246Q1012 196 1064 200Q1100 170 1138 202Q1182 214 1172 262Q1186 308 1146 324Q1080 338 1010 318Z" fill="#8DBA56" />
        {[[1034, 250], [1070, 230], [1112, 226], [1146, 264], [1052, 290], [1092, 276], [1128, 304]].map(([x, y]) => apple(x, y, '#8E4A8B', 10))}
      </>
    ),
  },
  {
    char: '綠', mark: [440, 402],
    art: <><path d="M366 442Q344 420 366 402Q366 372 398 376Q420 350 446 372Q480 366 484 398Q506 420 482 442Q424 456 366 442Z" fill="#6FB34F" /><path className="d" d="M390 408q10-10 20 0M430 396q10-10 20 0M416 428q10-10 20 0M456 424q8-8 16 0" fill="none" stroke="#3F7A34" strokeWidth="4" /></>,
  },
  {
    char: '庭', mark: [210, 432],
    art: (
      <>
        <path d="M36 396H356Q376 430 350 462H40Q16 430 36 396Z" fill="#F4E6C4" />
        <path d="M70 420Q64 396 90 396T112 420Q116 450 90 450T70 420ZM118 426Q114 408 134 408T152 426Q154 450 134 450T118 426Z" fill="#7A4A2A" /><path d="M72 390H108V399H72ZM120 403H148V411H120Z" fill="#A9673F" />
        {[262, 304].map((x) => <g key={x}><circle cx={x} cy="434" r="13" fill="#F5C93B" /><path d={`M${x + 12} 430L${x + 22} 434L${x + 12} 438Z`} fill="#E4822E" /><path className="d" d={`M${x + 5} 431v2M${x - 4} 447v8M${x + 4} 447v8`} strokeWidth="4" /></g>)}
      </>
    ),
  },
  {
    char: '本', mark: [772, 408],
    art: <><path d="M728 452Q770 424 814 452Z" fill="#B98552" /><path d="M764 440V384H778V440Z" fill="#8A5A34" /><path d="M770 392Q738 386 738 354Q770 356 770 392ZM772 388Q776 350 808 352Q808 386 772 388ZM770 366Q756 340 772 322Q788 342 770 366Z" fill="#8DBA56" /><path d="M757 422H785V436H757Z" fill="#D8432B" /></>,
  },
  {
    char: '園', mark: [990, 446],
    art: (
      <>
        <path d="M830 432H1170V442H830ZM830 460H1170V470H830Z" fill="#B9793F" />
        {[836, 880, 924, 968, 1012, 1056, 1100, 1144].map((x) => <path key={x} d={`M${x} 484V424L${x + 10} 412L${x + 20} 424V484Z`} fill="#D9A567" />)}
        <path className="d" d="M868 484q-10-8-8-20q12 6 8 20M1090 484q-10-8-8-20q12 6 8 20" fill="#6FB34F" />
      </>
    ),
  },
];
