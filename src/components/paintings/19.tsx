// 19폭 그림. 왼쪽의 눈 내린 밤에서 오른쪽의 볕 든 낮으로 이어져요.
import type { Piece } from './piece.ts';
import { INK, SHORT, head } from './people.tsx';

const fish = (x: number, y: number, fill: string) => <g key={x} transform={`translate(${x} ${y})`}><path d="M-22 0Q-4-18 16 0L30-10V10L16 0Q-4 18-22 0Z" fill={fill} /><path className="d" d="M-12-2v1" strokeWidth="4" /></g>;
const flake = (x: number, y: number) => <path key={x} d={`M${x} ${y - 9}V${y + 9}M${x - 8} ${y - 5}L${x + 8} ${y + 5}M${x + 8} ${y - 5}L${x - 8} ${y + 5}`} stroke="#5FA3BF" strokeWidth="4" />;

export const SNOWFIELD = (
  <>
    <path d="M0 270Q150 170 330 256Q500 170 660 250Q880 150 1200 236V400H0Z" fill="#C6D6DC" />
    <path d="M0 350Q300 306 620 332T1200 316V560H0Z" fill="#EEF3F2" />
    <path className="d" d="M0 484Q240 462 520 488T1200 478V540Q900 552 560 542T0 546Z" fill="#EBD9AE" stroke="none" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const NINETEEN: Piece[] = [
  {
    char: '夜', mark: [190, 96],
    art: <><path d="M0 0H330Q390 60 330 120T250 206Q140 250 0 214Z" fill="#22496B" /><path d="M214 40Q160 54 166 106T226 154Q248 150 256 138Q212 132 204 96T214 40Z" fill="#F5C93B" /><path className="d" d="M60 40v16M52 48h16M108 120v14M101 127h14M290 50v14M283 57h14M50 160v12M44 166h12" stroke="#FFF6D8" strokeWidth="4" /></>,
  },
  {
    char: '晝', mark: [560, 86],
    art: <><path d="M400 0H872Q850 90 800 150T560 214Q430 200 396 130Q420 60 400 0Z" fill="#BFE3F0" /><path d="M440 110Q424 74 464 70Q478 36 520 46Q556 16 592 46Q640 34 652 72Q692 74 684 104Q676 122 640 122H470Q446 122 440 110ZM700 50Q696 30 718 32Q734 14 752 28Q776 26 776 46Q774 60 756 60H716Q702 60 700 50Z" fill="#FFFFFF" /></>,
  },
  {
    char: '光', mark: [840, 214],
    art: <path d="M900 130L700 300L770 306L926 158ZM950 170L852 310L924 312L976 176ZM1010 178L1000 314H1070L1040 172Z" fill="#FFEBA8" />,
  },
  {
    char: '陽', mark: [990, 100],
    art: <><path d="M990 24V4M990 176V192M914 100H892M1066 100H1088M936 46L920 30M1044 46L1060 30M1044 154L1060 170" stroke="#E4822E" strokeWidth="8" /><circle cx="990" cy="100" r="62" fill="#F5A03B" /><path className="d" d="M970 92v5M1010 92v5M974 114q16 14 32 0" fill="none" strokeWidth="5" /></>,
  },
  {
    char: '雪', mark: [120, 372],
    art: (
      <>
        {[[60, 262], [150, 282], [250, 250], [320, 290]].map(([x, y]) => flake(x, y))}
        <path d="M0 440Q20 396 80 404Q110 370 170 392Q240 380 262 440Q130 462 0 440Z" fill="#FFFFFF" /><path className="d" d="M52 424q18-12 36 0M150 418q18-12 36 0" fill="none" stroke="#BFD3DC" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '消', mark: [360, 390],
    art: (
      <>
        <path d="M284 450Q300 430 360 430T440 450Q420 466 360 466T284 450Z" fill="#A9DCEC" /><path d="M318 444Q306 392 360 388T404 444Q360 456 318 444Z" fill="#FFFFFF" /><path d="M332 388Q328 350 362 348T394 384Q364 400 332 388Z" fill="#FFFFFF" />
        <path className="d" d="M352 368v4M374 366v4M352 382q10 6 20 0" fill="none" strokeWidth="4" /><path className="d" d="M362 374L384 380" stroke="#E4822E" strokeWidth="6" /><path d="M330 354L340 326L386 330L392 354Z" fill="#D8432B" /><path className="d" d="M412 402q6 8 0 12q-7-4 0-12M306 404q6 8 0 12q-7-4 0-12" fill="#5FA3BF" />
      </>
    ),
  },
  {
    char: '溫', mark: [620, 400],
    art: (
      <>
        <path d="M500 420Q520 380 620 378T742 418Q730 456 620 458T500 420Z" fill="#A9A294" /><path d="M524 418Q540 394 620 392T718 416Q708 440 620 442T524 418Z" fill="#8CC4DA" />
        <g className="d">{head(590, 386, SHORT)}<path d="M566 400H616L620 416H562Z" fill="#F2C9A2" stroke="none" /></g><path className="d" d="M540 420q14-8 28 0M640 424q14-8 28 0" fill="none" stroke="#fff" strokeWidth="4" /><path d="M560 362q-12-14 0-26t0-24M640 366q-12-14 0-26t0-24M684 380q-10-12 0-22t0-20" fill="none" stroke="#E4822E" strokeWidth="5" />
      </>
    ),
  },
  {
    char: '野', mark: [1000, 380],
    art: (
      <>
        <path d="M800 356Q980 324 1200 342V468Q980 484 790 452Q770 400 800 356Z" fill="#8DBA56" /><path className="d" d="M880 344L840 460M970 336L950 470M1060 334L1070 472M1140 336L1180 468" fill="none" stroke="#4E8A3A" strokeWidth="4" />
        {[[850, 400], [916, 440], [1010, 420], [1014, 372], [1110, 396], [1126, 448]].map(([x, y]) => <path key={`${x}${y}`} className="d" d={`M${x} ${y}q-14-8-12-24q14 6 12 24q0-18 14-22q2 16-14 22`} fill="#D9E8A4" />)}
      </>
    ),
  },
  {
    char: '淸', mark: [800, 514],
    art: <><path d="M560 560Q590 500 720 486Q800 474 800 440H846Q850 490 950 500T1090 560Z" fill="#8FD0E4" />{fish(760, 526, '#E4822E')}{fish(900, 538, '#D8432B')}<path className="d" d="M650 536q14-10 28 0t28 0M806 502q12-9 24 0M970 542q14-10 28 0" fill="none" stroke="#fff" strokeWidth="5" /></>,
  },
  {
    char: '昨', mark: [270, 514],
    art: <>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${60 + i * 76} ${i % 2 ? 498 : 524}) rotate(90)`}><path d="M-9 14Q-13-14 0-16T9 14Q0 20-9 14ZM-7 22H7V30Q0 36-7 30Z" fill="#A98F62" /></g>)}<path className="d" d="M490 506l14 8-14 8" fill="none" stroke={INK} strokeWidth="4" /></>,
  },
];
