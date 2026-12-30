// 28폭 그림. 넓은 물가에서 모두 힘을 모아 다리를 놓아요.
import type { Piece } from './piece.ts';
import { PARTED, SHORT, SKIN, TOPKNOT, hand, head, limb, man, woman } from './people.tsx';

export const WATERSIDE = (
  <>
    <path d="M0 200Q180 130 380 186Q640 110 900 184Q1060 140 1200 180V260H0Z" fill="#BFD6C6" />
    <path d="M0 226H1200V420H0Z" fill="#A9D3E3" />
    <path d="M0 330Q120 316 210 360T420 410T800 412T1010 356T1200 330V560H0Z" fill="#E6D8B0" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYEIGHT: Piece[] = [
  {
    char: '洋', mark: [170, 190],
    art: <><path d="M90 236H250L230 270H112Z" fill="#B9793F" /><path d="M168 236V96" strokeWidth="6" /><path d="M162 102L98 222H162Z" fill="#FFFDF4" /><path d="M176 112L240 222H176Z" fill="#D8432B" /><path className="d" d="M30 290q18-12 36 0t36 0 36 0M190 306q18-12 36 0t36 0M1010 262q18-12 36 0t36 0 36 0M940 300q18-12 36 0t36 0" fill="none" stroke="#fff" strokeWidth="5" /></>,
  },
  {
    char: '成', mark: [600, 240],
    art: <><path d="M270 352Q600 110 930 352V396H850Q848 330 780 330T710 396H670Q668 290 600 290T530 396H490Q488 330 420 330T350 396H270Z" fill="#CFC7B4" /><path className="d" d="M366 312L386 326M470 262L484 286M600 232V262M730 262L716 286M834 312L814 326" /><path d="M270 332Q600 80 930 332" fill="none" stroke="#A6402F" strokeWidth="9" /><path className="d" d="M350 280V312M450 226V258M550 200V232M650 200V232M750 226V258M850 280V312" stroke="#A6402F" strokeWidth="6" /></>,
  },
  {
    char: '利', mark: [1040, 180],
    art: <><path d="M960 336L1030 90L1110 336M1030 90L1054 336" fill="none" stroke="#8A5A34" strokeWidth="10" /><circle cx="1030" cy="112" r="17" fill="#F5C93B" /><path d="M1014 112V210M1046 112L1130 250" fill="none" stroke="#97742E" strokeWidth="4" /><path d="M984 210H1044V256H984Z" fill="#A9A294" />{man(1146, 366, 0.8, '#6FB34F', '#4C5F6B', TOPKNOT, [-20, -145], [-6, -128])}</>,
  },
  {
    char: '社', mark: [160, 390],
    art: <><path d="M60 356V474M272 356V474" stroke="#8A5A34" strokeWidth="8" />{[[106, '#5FA3BF', SHORT], [166, '#F5C93B', PARTED], [226, '#D98BA0', TOPKNOT]].map(([x, f, h]) => <g key={x} transform={`translate(${x} 476)`}><path d="M-28 0Q-30-52 0-54T28 0Z" fill={`${f}`} />{head(0, -72, `${h}`)}</g>)}<path d="M166 296L300 366H32Z" fill="#D8432B" /><path className="d" d="M166 296L122 366H210Z" fill="#FFFDF4" /></>,
  },
  {
    char: '交', mark: [430, 450],
    art: <>{man(392, 508, 0.78, '#D8432B', '#4C5F6B', TOPKNOT, [-36, -62], [48, -80])}{man(468, 508, 0.78, '#5FA3BF', '#F4EFDF', SHORT, [-48, -80], [36, -62])}</>,
  },
  {
    char: '共', mark: [690, 440],
    art: <>{man(610, 500, 0.8, '#6FB34F', '#4C5F6B', SHORT, [-10, -66], [34, -66])}{man(770, 500, 0.8, '#E4822E', '#2F6F8F', TOPKNOT, [-34, -66], [10, -66])}<path d="M580 432H800V458H580Z" fill="#B9793F" /><ellipse cx="800" cy="445" rx="8" ry="13" fill="#F6E3BE" /></>,
  },
  {
    char: '業', mark: [960, 430],
    art: <>{man(930, 506, 0.86, '#F5C93B', '#4C5F6B', TOPKNOT, [-36, -62], [44, -118])}{limb(966, 410, 1000, 372, 8, '#D9A567')}<path d="M984 356L1018 384L1008 396L974 368Z" fill="#8F9A9E" /><path d="M968 456H1038V470H968ZM978 470V506M1028 470V506" fill="#8A5A34" /><path d="M1008 436H1018V456H1008Z" fill="#D5DDE0" /></>,
  },
  {
    char: '公', mark: [250, 524],
    art: <><path d="M130 520H350V532H130ZM146 532V554M334 532V554" fill="#B9793F" />{[180, 240, 300].map((x) => <g key={x}><path d={`M${x - 24} 510H${x + 24}L${x + 16} 520H${x - 16}Z`} fill="#FFFDF4" /><circle cx={x - 9} cy="501" r="9" fill="#D98BA0" /><circle cx={x + 9} cy="501" r="9" fill="#6FB34F" /></g>)}</>,
  },
  {
    char: '短', mark: [590, 536],
    art: <><path d="M470 524H550V546H470Z" fill="#D9A567" /><ellipse cx="550" cy="535" rx="7" ry="11" fill="#F6E3BE" /><path d="M580 524H620V546H580Z" fill="#D9A567" /><ellipse cx="620" cy="535" rx="7" ry="11" fill="#F6E3BE" /></>,
  },
  {
    char: '注', mark: [1080, 500],
    art: <>{woman(1140, 548, 0.8, '#D98BA0', '#8E4A8B', [-46, -92], [-40, -80])}{hand(1106, 474)}<path d="M1058 452Q1056 436 1076 434T1102 452Q1108 482 1080 484T1058 452Z" fill="#C98A55" /><path d="M1060 456L1044 450" strokeWidth="8" /><path d="M1042 452Q1030 470 1030 512" fill="none" stroke="#5FA3BF" strokeWidth="7" /><path d="M1008 512H1052L1046 540H1014Z" fill="#FFFDF4" /><path className="d" d="M1012 520H1048" stroke="#5FA3BF" strokeWidth="5" /><circle className="d" cx="1030" cy="512" r="3" fill={SKIN} /></>,
  },
];
