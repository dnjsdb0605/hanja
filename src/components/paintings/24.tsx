// 24폭 그림. 놀이패가 장구와 피리, 줄타기로 흥을 돋워요.
import type { Piece } from './piece.ts';
import { INK, SHORT, TOPKNOT, man, woman } from './people.tsx';

const flag = (x: number, fill: string) => <g key={x}><path d={`M${x} 90h8v300h-8Z`} fill="#8A5A34" /><path d={`M${x + 8} 98l70 20-70 22Z`} fill={fill} /></g>;

export const STAGE = (
  <>
    <path d="M0 260Q180 170 380 250Q620 150 840 246Q1020 170 1200 236V400H0Z" fill="#BFD6C6" /><path d="M0 350Q400 316 800 336T1200 330V560H0Z" fill="#C9D98A" />
    <path d="M60 470Q80 372 600 368T1140 470Q1120 548 600 550T60 470Z" fill="#EBD9AE" />
    {flag(30, '#D8432B')}{flag(1110, '#5FA3BF')}
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYFOUR: Piece[] = [
  {
    char: '術', mark: [600, 120],
    art: (
      <>
        <path d="M330 380L370 196L410 380M790 380L830 196L870 380" fill="none" stroke="#8A5A34" strokeWidth="9" /><path d="M240 384L370 200Q600 222 830 200L960 384" fill="none" stroke="#B08A3C" strokeWidth="6" />
        {man(600, 214, 0.86, '#D8432B', '#FFFDF4', TOPKNOT, [-62, -110], [60, -118])}<path d="M650 112L634 70Q664 56 690 82Z" fill="#F5C93B" />
      </>
    ),
  },
  {
    char: '才', mark: [470, 300],
    art: <>{man(470, 420, 0.86, '#6FB34F', '#F6EEDC', SHORT, [-38, -70], [40, -140])}<path d="M504 300V250" stroke="#B9793F" strokeWidth="6" /><path d="M462 240Q504 226 546 240Q530 256 504 256T462 240Z" fill="#FFFDF4" /><path className="d" d="M480 240Q504 234 528 240" fill="none" stroke="#5FA3BF" strokeWidth="4" /><path className="d" d="M452 226q8-12 24-12M556 226q-8-12-24-12" fill="none" stroke="#E4822E" strokeWidth="4" /></>,
  },
  {
    char: '特', mark: [730, 320],
    art: <><path d="M724 292Q640 230 700 214T820 260Q880 330 800 350" fill="none" stroke={INK} strokeWidth="13" /><path d="M724 292Q640 230 700 214T820 260Q880 330 800 350" fill="none" stroke="#FFFDF4" strokeWidth="8" />{man(724, 426, 0.86, '#FFFDF4', '#FFFDF4', SHORT, [-54, -120], [54, -84])}<path d="M698 306Q724 278 750 306Z" fill="#22252A" /><circle cx="724" cy="291" r="6" fill="#D8432B" /><path className="d" d="M706 340L744 376M742 340L706 376" stroke="#D8432B" strokeWidth="7" /></>,
  },
  {
    char: '音', mark: [230, 330],
    art: <>{man(230, 460, 0.95, '#5FA3BF', '#F6EEDC', TOPKNOT, [18, -96], [48, -88])}<path d="M234 344L300 380L296 388L230 352Z" fill="#D9A567" /><path d="M300 312V282L332 276V306" fill="none" strokeWidth="5" /><ellipse cx="294" cy="313" rx="9" ry="6" fill={INK} /><ellipse cx="326" cy="307" rx="9" ry="6" fill={INK} /></>,
  },
  {
    char: '樂', mark: [340, 490],
    art: <>{man(350, 540, 0.95, '#F5C93B', '#2F6F8F', SHORT, [-62, -80], [62, -80])}<path d="M296 452Q288 484 296 516L342 498V470ZM404 452Q412 484 404 516L358 498V470Z" fill="#D8432B" /><path d="M342 470H358V498H342Z" fill="#F5C93B" /><ellipse cx="296" cy="484" rx="9" ry="32" fill="#FFFDF4" /><ellipse cx="404" cy="484" rx="9" ry="32" fill="#FFFDF4" /><path className="d" d="M304 456L396 512M304 512L396 456" stroke="#FFFDF4" /></>,
  },
  {
    char: '和', mark: [900, 420],
    art: <>{woman(860, 476, 0.85, '#D98BA0', '#5FA3BF', [-40, -96], [46, -80])}{man(948, 476, 0.85, '#8DBA56', '#F6EEDC', TOPKNOT, [-46, -80], [42, -108])}</>,
  },
  {
    char: '聞', mark: [130, 500],
    art: <>{man(130, 552, 0.8, '#D98BA0', '#4E8A3A', SHORT, [-30, -66], [30, -128])}<path d="M160 436q14 10 8 26M176 428q20 16 10 42" fill="none" stroke="#5FA3BF" strokeWidth="4" /></>,
  },
  {
    char: '感', mark: [1060, 440],
    art: <>{woman(1060, 520, 0.85, '#F5C93B', '#D8432B', [-14, -84], [14, -84])}<path d="M1010 372Q986 356 994 342Q1004 334 1010 346Q1016 334 1026 342Q1034 356 1010 372ZM1078 356Q1052 340 1060 324Q1070 314 1078 328Q1086 314 1096 324Q1104 340 1078 356Z" fill="#D8432B" /></>,
  },
  {
    char: '童', mark: [566, 480],
    art: <>{man(560, 546, 0.72, '#E4822E', '#2F6F8F', SHORT, [-38, -70], [44, -110])}<circle cx="544" cy="440" r="7" fill={INK} /><circle cx="576" cy="440" r="7" fill={INK} /><path d="M592 466V500" stroke="#B9793F" strokeWidth="4" /><path d="M592 462V440L608 450ZM592 462L614 466L604 480ZM592 462V484L576 478ZM592 462L572 458L582 444Z" fill="#D8432B" /></>,
  },
  {
    char: '集', mark: [800, 530],
    art: <>{[['#5FA3BF', 670], ['#F5C93B', 736], ['#6FB34F', 802], ['#D98BA0', 868], ['#D8432B', 934]].map(([f, x], i) => <g key={x} transform={`translate(${x} ${i % 2 ? 560 : 566})`}><path d="M-34 0Q-34-34 0-34T34 0Z" fill={`${f}`} /><circle cy="-46" r="19" fill={INK} /><circle className="d" cx="0" cy="-68" r="7" fill={INK} /></g>)}</>,
  },
];
