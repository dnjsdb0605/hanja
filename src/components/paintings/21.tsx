// 21폭 그림. 산 아래 약방에 불이 켜지고, 아픈 아이가 기운을 되찾아요.
import type { Piece } from './piece.ts';
import { SHORT, SKIN, INK, TOPKNOT, head, man } from './people.tsx';

export const PHARMACY = (
  <>
    <path d="M0 0H1200V400H0Z" fill="#F3E3C3" /><path d="M0 400H1200V560H0Z" fill="#D9A567" />
    <path className="d" d="M0 440H1200M0 484H1200M0 530H1200M240 400V440M620 400V440M980 400V440M120 440V484M480 440V484M840 440V484M300 484V530M700 484V530M1080 484V530" stroke="#B98552" />
    <path d="M0 0H1200V34H0Z" fill="#7A4A2A" /><path className="d" d="M396 34H414V400H396ZM808 34H826V400H808Z" fill="#7A4A2A" />
    <path className="d" d="M440 34V70M500 34V60M760 34V66" stroke="#7A4A2A" /><path className="d" d="M440 66q-18 16-10 46q10 8 20 0q8-30-10-46M500 56q-18 16-10 46q10 8 20 0q8-30-10-46M760 62q-18 16-10 46q10 8 20 0q8-30-10-46" fill="#8DBA56" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYONE: Piece[] = [
  {
    char: '藥', mark: [160, 210],
    art: (
      <>
        <path d="M30 90H296V400H30Z" fill="#B9793F" /><path d="M20 76H306V94H20Z" fill="#7A4A2A" />
        {[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].map((c) => <g key={`${r}${c}`}><path d={`M${44 + c * 61} ${108 + r * 70}h54v58h-54Z`} fill="#D9A567" /><circle className="d" cx={71 + c * 61} cy={146 + r * 70} r="5" fill="#F5C93B" /><path className="d" d={`M${58 + c * 61} ${124 + r * 70}h26`} stroke="#7A4A2A" strokeWidth="5" /></g>))}
      </>
    ),
  },
  {
    char: '身', mark: [610, 160],
    art: (
      <>
        <path d="M546 70H674V84H546ZM546 262H674V276H546Z" fill="#7A4A2A" /><path d="M554 84H666V262H554Z" fill="#FFFDF4" /><circle className="d" cx="610" cy="112" r="16" fill={SKIN} /><path className="d" d="M592 132H628L642 186L632 190L624 160V200L632 246H616L610 206L604 246H588L596 200V160L588 190L578 186Z" fill={SKIN} />
        {[[610, 146], [602, 170], [618, 182], [604, 226], [622, 226]].map(([x, y]) => <circle className="d" key={`${x}${y}`} cx={x} cy={y} r="4" fill="#D8432B" />)}
      </>
    ),
  },
  {
    char: '目', mark: [744, 200],
    art: <><path d="M694 156H794V244H694Z" fill="#FFFDF4" /><path d="M704 200Q744 162 784 200Q744 238 704 200Z" fill="#fff" /><circle cx="744" cy="200" r="17" fill="#8A5A34" /><circle className="d" cx="744" cy="200" r="8" fill={INK} /><path className="d" d="M744 156V146" strokeWidth="5" /></>,
  },
  {
    char: '幸', mark: [880, 118],
    art: <><path d="M880 34V72" stroke="#D8432B" strokeWidth="5" /><path d="M852 84Q880 62 908 84Q934 118 916 148Q880 164 844 148Q826 118 852 84Z" fill="#D8432B" /><path d="M852 84Q880 96 908 84" fill="none" stroke="#F5C93B" strokeWidth="6" /><path className="d" d="M880 104Q864 98 864 114Q868 124 880 132Q892 124 896 114Q896 98 880 104Z" fill="#F5C93B" /><path className="d" d="M866 156l-6 22M894 156l6 22" stroke="#F5C93B" strokeWidth="5" /></>,
  },
  {
    char: '頭', mark: [470, 330],
    art: <><path d="M424 366H516V400H424Z" fill="#8A5A34" /><path d="M456 344H484V366H456Z" fill="#F6EEDC" /><path d="M438 306Q438 270 470 270T502 306Q502 350 470 350T438 306Z" fill="#F6EEDC" /><path className="d" d="M458 308v4M482 308v4M464 328q6 4 12 0" fill="none" strokeWidth="4" />{[[470, 282], [454, 290], [486, 290], [446, 312], [494, 312]].map(([x, y]) => <circle className="d" key={x} cx={x} cy={y} r="3.500" fill="#D8432B" />)}<path d="M470 270L476 246M492 278L508 260" strokeWidth="4" /></>,
  },
  {
    char: '死', mark: [1120, 300],
    art: <><path d="M1082 342H1160L1150 400H1092Z" fill="#C46A3F" /><path d="M1074 328H1168V346H1074Z" fill="#D98757" /><path d="M1114 328Q1112 270 1092 230M1118 300Q1130 270 1152 256" fill="none" stroke="#8A5A34" strokeWidth="10" /><path d="M1092 232Q1066 228 1066 202Q1094 204 1092 232ZM1096 236Q1092 206 1116 194Q1126 220 1096 236ZM1152 258Q1150 230 1176 224Q1180 250 1152 258ZM1110 280Q1086 282 1080 262Q1104 258 1110 280Z" fill="#8DBA56" /></>,
  },
  {
    char: '病', mark: [670, 420],
    art: (
      <>
        <path d="M560 440H880V474H560Z" fill="#5FA3BF" /><path d="M572 414Q572 402 600 402H650V442H572Z" fill="#FFFDF4" />
        <g transform="translate(622 404) rotate(-90) translate(0 130)">{head(0, -130, SHORT)}</g>
        <path d="M644 402Q750 372 868 410Q886 430 880 456H652Q640 430 644 402Z" fill="#D98BA0" /><path className="d" d="M668 398Q660 430 672 456" fill="none" stroke="#fff" strokeWidth="14" /><path className="d" d="M730 414q10-10 20 0M800 420q10-10 20 0M760 440q10-10 20 0" fill="none" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '醫', mark: [480, 470],
    art: <>{man(490, 546, 1, '#FFFDF4', '#8CC4DA', SHORT, [-44, -70], [62, -98])}<g transform="translate(490 546)"><path d="M-18-150L-14-176H14L18-150Z" fill="#4C5F6B" /><path d="M-40-150Q0-162 40-150Q0-136-40-150Z" fill="#4C5F6B" /><path className="d" d="M-12-118Q0-86 12-118Q0-112-12-118Z" fill="#F4F1E8" /></g></>,
  },
  {
    char: '弱', mark: [220, 470],
    art: (
      <>
        <path d="M166 500H282V544H166Z" fill="#8F8875" /><path d="M200 540V514Q224 500 248 514V540Z" fill="#4C3A2A" /><path d="M214 540Q208 526 224 518Q240 526 234 540Z" fill="#E4822E" /><path d="M176 446H272Q278 484 256 500H192Q170 484 176 446Z" fill="#7A4A2A" /><path d="M170 438H278V450H170Z" fill="#A9673F" /><path d="M186 438Q224 414 262 438Z" fill="#FFFDF4" /><path d="M272 456H306V468H272Z" fill="#B9793F" />
        <path d="M200 412q-10-12 0-22t0-20M244 412q-10-12 0-22t0-20" fill="none" stroke="#8F9A9E" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '體', mark: [1000, 420],
    art: man(990, 540, 1.05, '#F5C93B', '#2F6F8F', TOPKNOT, [-54, -146], [54, -146]),
  },
];
