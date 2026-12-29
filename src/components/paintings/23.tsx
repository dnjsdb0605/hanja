// 23폭 그림. 조용하던 서원에 책 읽는 소리가 돌아와요.
import type { Piece } from './piece.ts';
import { INK, SHORT, TOPKNOT, man } from './people.tsx';

export const SEOWON = (
  <>
    <path d="M0 240Q160 120 340 220Q600 110 860 214Q1040 140 1200 210V420H0Z" fill="#BFD6C6" /><path d="M0 400H1200V560H0Z" fill="#E6D9B0" />
    <path d="M230 120H970V384H230Z" fill="#FFF8E4" /><path className="d" d="M230 170H250V400H230ZM470 170H488V400H470ZM712 170H730V400H712ZM950 170H970V400H950Z" fill="#A9412F" />
    <path d="M150 184Q220 84 290 66H910Q980 84 1050 184Q600 130 150 184Z" fill="#4C5F6B" /><path className="d" d="M370 76L336 150M490 74L472 138M600 72V134M710 74L728 138M830 76L864 150" stroke="#8CA3AE" />
    <path d="M200 378H1000V404H200Z" fill="#B9793F" /><path d="M200 404H1000V432H200Z" fill="#A9A294" />
  </>
);

/** 책상다리로 앉은 아이. 바닥 가운데가 (x, y) */
const sit = (x: number, y: number, coat: string, k: string) => (
  <g key={k} transform={`translate(${x} ${y})`}><path d="M-34 0Q-36-18-14-20H14Q36-18 34 0Z" fill="#F6EEDC" /><path d="M-20-54Q0-62 20-54L24-14H-24Z" fill={coat} /><circle cy="-76" r="20" fill="#F2C9A2" /><path className="d" d="M-20-77Q-21-97 0-97T20-77Q11-88 0-89T-20-77Z" fill={INK} /><path className="d" d="M-7-76v3M7-76v3M-5-67q5 4 10 0" fill="none" strokeWidth="3.500" /></g>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYTHREE: Piece[] = [
  {
    char: '章', mark: [350, 244],
    art: <><path d="M290 176H420V186H290ZM290 316H420V326H290Z" fill="#7A4A2A" /><path d="M298 186H412V316H298Z" fill="#FFFDF4" /><path className="d" d="M394 198V300M372 198V304M350 198V296M328 198V270" strokeWidth="6" strokeDasharray="12 7" /><path className="d" d="M318 284H338V304H318Z" fill="#D8432B" /></>,
  },
  {
    char: '題', mark: [600, 226],
    art: <><path d="M540 174H662V288H540Z" fill="#FFFDF4" /><path className="d" d="M552 184H650V204H552Z" fill="#F5C93B" /><path className="d" d="M588 230Q588 216 601 216T614 230Q614 238 601 246V254M601 270v.1" fill="none" stroke="#D8432B" strokeWidth="8" /></>,
  },
  {
    char: '第', mark: [840, 226],
    art: <><path d="M746 180H936V188H746Z" fill="#7A4A2A" />{[1, 2, 3, 4, 5].map((n) => <g key={n}><path className="d" d={`M${736 + n * 35} 188V200`} /><path d={`M${723 + n * 35} 200h26v78h-26Z`} fill="#E3BF6A" />{Array.from({ length: n }, (_, i) => <circle className="d" key={i} cx={736 + n * 35} cy={214 + i * 12} r="4" fill="#D8432B" />)}</g>)}</>,
  },
  {
    char: '科', mark: [900, 350],
    art: <><path d="M830 356H944V378H830Z" fill="#D8432B" /><path d="M838 334H940V356H838Z" fill="#5FA3BF" /><path d="M832 312H930V334H832Z" fill="#6FB34F" /><path d="M842 292H934V312H842Z" fill="#8E4A8B" /><path className="d" d="M846 356V378M854 334V356M848 312V334M858 292V312" stroke="#fff" strokeWidth="6" /></>,
  },
  {
    char: '讀', mark: [340, 370],
    art: <>{sit(300, 380, '#F5C93B', 'a')}{sit(392, 380, '#6FB34F', 'b')}<path d="M276 344Q288 338 300 346Q312 338 324 344V368Q312 362 300 370Q288 362 276 368ZM368 344Q380 338 392 346Q404 338 416 344V368Q404 362 392 370Q380 362 368 368Z" fill="#FFFDF4" /><path className="d" d="M300 346V370M392 346V370" /></>,
  },
  {
    char: '言', mark: [150, 300],
    art: <><path d="M60 246H216Q232 246 232 262V326Q232 342 216 342H200L236 368L166 342H60Q44 342 44 326V262Q44 246 60 246Z" fill="#FFFDF4" /><path className="d" d="M66 270H208M66 294H190M66 318H150" stroke="#5FA3BF" strokeWidth="8" /></>,
  },
  {
    char: '級', mark: [600, 470],
    art: <><path d="M528 404H672V430H528Z" fill="#CFC7B4" /><path d="M508 430H692V458H508Z" fill="#DDD6C6" /><path d="M488 458H712V486H488Z" fill="#CFC7B4" /><path d="M468 486H732V516H468Z" fill="#DDD6C6" /></>,
  },
  {
    char: '訓', mark: [672, 336],
    art: <>{man(672, 408, 0.86, '#8CC4DA', '#F6EEDC', SHORT, [-40, -70], [54, -124])}<g transform="translate(672 408) scale(.86)"><path d="M-18-150L-14-174H14L18-150Z" fill="#4C5F6B" /><path d="M-38-150Q0-162 38-150Q0-138-38-150Z" fill="#4C5F6B" /><path className="d" d="M-12-118Q0-88 12-118Q0-112-12-118Z" fill="#F4F1E8" /><path d="M54-126L84-176" stroke="#8A5A34" strokeWidth="6" /></g></>,
  },
  {
    char: '習', mark: [300, 510],
    art: <><path d="M210 512H370V526H210ZM224 526V548M356 526V548" fill="#B9793F" /><path d="M236 496H330L338 512H226Z" fill="#FFFDF4" /><path className="d" d="M250 503H318" stroke={INK} strokeWidth="4" /><path d="M96 520L150 510L156 534L102 544ZM150 540L200 534L204 552L152 556Z" fill="#FFFDF4" /><path className="d" d="M112 528L142 522M162 548L194 544" stroke={INK} strokeWidth="4" />{man(390, 552, 0.86, '#E4822E', '#2F6F8F', TOPKNOT, [-50, -74], [36, -62])}<path d="M334 502L350 466" stroke="#8A5A34" strokeWidth="6" /></>,
  },
  {
    char: '意', mark: [960, 476],
    art: <>{man(910, 552, 0.86, '#D98BA0', '#4E8A3A', SHORT, [-30, -66], [20, -106])}<circle cx="954" cy="416" r="7" fill="#FFFDF4" /><circle cx="976" cy="402" r="10" fill="#FFFDF4" /><path d="M1010 396Q982 388 990 362Q988 334 1018 334Q1036 312 1064 324Q1094 310 1108 334Q1138 336 1134 364Q1140 392 1110 396Z" fill="#FFFDF4" /><path className="d" d="M1062 386Q1034 368 1042 352Q1052 340 1062 354Q1072 340 1082 352Q1090 368 1062 386Z" fill="#D8432B" /></>,
  },
];
