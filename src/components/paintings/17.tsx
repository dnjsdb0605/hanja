// 17폭 그림. 산길이 두 갈래로 갈라져요. 길은 왼쪽에서 들어와 오른쪽으로 나가요.
import type { Piece } from './piece.ts';
import { Man, SHORT, hand, head, limb } from './people.tsx';

const pine = (x: number, y: number, s = 1) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-5-20H5V0H-5Z" fill="#8A5A34" /><path d="M0-78L28-18H-28Z" fill="#4E9A7B" /></g>;

export const FORK = (
  <>
    <path d="M0 250Q120 130 260 236Q360 170 470 250L640 96Q700 60 760 100L900 240Q1040 150 1200 226V420H0Z" fill="#BFD6C6" />
    <path d="M0 350Q260 306 560 340T1200 326V560H0Z" fill="#C9D98A" />
    {pine(330, 330)}{pine(376, 336, 0.8)}{pine(1150, 330)}{pine(1104, 320, 0.8)}{pine(500, 316, 0.7)}
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const SEVENTEEN: Piece[] = [
  {
    char: '高', mark: [700, 96],
    art: (
      <>
        <path className="d" d="M536 338Q560 280 640 236Q726 180 704 126" fill="none" stroke="#EBD9AE" strokeWidth="12" />
        <path d="M660 74H672V122H660ZM728 74H740V122H728Z" fill="#A9412F" /><path d="M648 116H752V128H648Z" fill="#CFC7B4" /><path d="M632 82Q660 66 676 40H724Q740 66 768 82Q700 62 632 82Z" fill="#4C5F6B" /><path className="d" d="M690 48L682 68M710 48L718 68M660 104H740" stroke="#8CA3AE" />
      </>
    ),
  },
  {
    char: '遠', mark: [960, 226],
    art: (
      <>
        <path d="M896 226H924V246H896ZM940 214H972V238H940ZM988 224H1016V244H988Z" fill="#FFF3CF" /><path d="M888 228Q898 208 910 206T932 228ZM930 216Q942 194 956 192T982 216ZM980 226Q990 208 1002 206T1024 226Z" fill="#E3BD6B" /><path className="d" d="M906 246V234M956 238V226M1002 244V232" stroke="#E4822E" strokeWidth="6" />
        <path className="d" d="M960 178q-8-10 2-18t0-18" fill="none" stroke="#8F9A9E" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '急', mark: [120, 260],
    art: (
      <>
        <path d="M92 196Q120 184 148 196Q136 250 160 300Q210 350 176 400Q120 440 20 452H0V400Q70 396 106 368Q128 340 104 300Q82 250 92 196Z" fill="#8CC4DA" />
        <path className="d" d="M112 208Q106 250 122 290M134 206Q126 250 140 286M146 320Q160 350 140 376M120 392Q70 420 16 426" fill="none" stroke="#fff" strokeWidth="6" /><path className="d" d="M92 306q10-12 18 0q10-12 20 0q10-12 20 0M40 436q10-10 18 0" fill="none" stroke="#fff" strokeWidth="6" />
      </>
    ),
  },
  {
    char: '別', mark: [640, 380],
    art: <><path d="M560 470Q610 420 700 396Q820 366 836 318Q846 280 900 254L926 260Q884 292 880 330Q868 388 740 420Q660 442 640 480Z" fill="#F4E6C4" /><path className="d" d="M640 440Q690 412 764 396M846 352Q856 320 880 284" fill="none" stroke="#C4A96A" strokeWidth="4" strokeDasharray="12 14" /></>,
  },
  {
    char: '通', mark: [1010, 356],
    art: (
      <>
        <path d="M900 430Q892 330 950 296Q1010 262 1070 296Q1130 330 1122 430Z" fill="#A9A294" /><path d="M956 430V376Q960 326 1010 324T1066 376V430Z" fill="#FFF3CF" /><path className="d" d="M974 430L996 380H1026L1050 430Z" fill="#EBD9AE" stroke="none" />
        <path className="d" d="M924 350L946 360M950 306L968 330M1010 282V316M1072 306L1052 330M1098 350L1076 360M906 396H944M1078 396H1116" stroke="#6F6A5C" strokeWidth="4" /><path className="d" d="M998 324q12 16 24 0" fill="#6FB34F" />
      </>
    ),
  },
  {
    char: '路', mark: [330, 500],
    art: <><path d="M0 470Q200 440 420 462T760 474Q900 480 966 426H1062Q1050 470 1200 466V534Q1000 556 800 536T380 530Q180 520 0 540Z" fill="#EBD9AE" /><path className="d" d="M30 504Q220 480 440 498T820 506Q960 508 1010 448M1050 492Q1100 506 1180 500" fill="none" stroke="#C4A96A" strokeWidth="5" strokeDasharray="16 18" /></>,
  },
  {
    char: '石', mark: [236, 408],
    art: <><path d="M196 458Q190 432 232 430T280 458Z" fill="#A9A294" /><path d="M204 432Q202 410 236 410T270 432Q236 440 204 432Z" fill="#CFC7B4" /><path d="M212 410Q212 390 238 390T262 410Q236 418 212 410Z" fill="#B8B2A2" /><path d="M222 390Q222 374 238 374T254 390Q238 396 222 390Z" fill="#CFC7B4" /><path d="M228 374Q230 362 238 362T248 374Q238 378 228 374Z" fill="#A9A294" /></>,
  },
  {
    char: '向', mark: [520, 372],
    art: <><path d="M512 316H528V470H512Z" fill="#8A5A34" /><path d="M470 330H578L604 350L578 370H470Z" fill="#E3BF6A" /><path d="M568 382H470L444 400L470 418H568Z" fill="#F6EEDC" /><path className="d" d="M492 350H572M558 338L574 350L558 362M546 400H470M484 390L468 400L484 410" fill="none" stroke="#7A4A2A" strokeWidth="6" /></>,
  },
  {
    char: '近', mark: [776, 440],
    art: (
      <g transform="translate(772 474)">
        <path d="M-50-58H50V0H-50Z" fill="#F3E3C3" /><path className="d" d="M-14 0V-42H16V0Z" fill="#7A4A2A" /><path className="d" d="M26-42H42V-22H26ZM-42-42H-26V-22H-42Z" fill="#FFE59A" /><path d="M-74-50Q-62-102 0-106T74-50Q0-38-74-50Z" fill="#E3BD6B" /><path className="d" d="M-42-64Q-34-84-18-92M0-64V-96M42-64Q34-84 18-92" stroke="#A97F35" fill="none" />
        <path d="M56-10H100V0H56Z" fill="#B9793F" />
      </g>
    ),
  },
  {
    char: '速', mark: [366, 460],
    art: (
      <g transform="translate(372 536) rotate(8) scale(.88)">
        <path className="d" d="M-120-110H-56M-134-76H-64M-116-40H-60" stroke="#5FA3BF" strokeWidth="6" /><Man coat="#5FA3BF" pants="#F6EEDC" />{limb(-22, -98, -48, -82, 14, '#5FA3BF')}{hand(-54, -86)}{limb(24, -98, 52, -108, 14, '#5FA3BF')}{hand(58, -112)}{head(4, -130, SHORT)}<path d="M-36-138Q4-178 44-138Q4-128-36-138Z" fill="#E3BF6A" />
      </g>
    ),
  },
];
