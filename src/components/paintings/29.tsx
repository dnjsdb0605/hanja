// 29폭 그림. 달빛이 비치는 강가에서 소원을 담은 등불을 띄워요.
import type { Piece } from './piece.ts';
import { INK, SHORT, SKIN, TOPKNOT, head, limb, man, woman } from './people.tsx';

export const NIGHT = (
  <>
    <path d="M0 0H1200V330H0Z" fill="#A9B4D6" /><path d="M0 250Q160 170 340 236Q520 180 700 240Q900 170 1200 236V340H0Z" fill="#8398A8" />
    <path d="M0 310H1200V480H0Z" fill="#8FB3D0" /><path d="M0 440Q180 410 400 446T800 450T1200 430V560H0Z" fill="#B7C59A" />
  </>
);
const lantern = (x: number, y: number, s: number, f: string) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-20-26Q0-36 20-26L26 16H-26Z" fill={f} /><path className="d" d="M-10-4Q0-24 10-4Q8 10 0 10T-10-4Z" fill="#FFF6C9" /><path d="M-26 16H26V22H-26Z" fill="#E4822E" /></g>;

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYNINE: Piece[] = [
  {
    char: '太', mark: [610, 120],
    art: <><circle cx="610" cy="120" r="92" fill="#FBE9A0" /><g className="d" fill="#EBD27A" stroke="none"><circle cx="576" cy="94" r="16" /><circle cx="648" cy="150" r="20" /><circle cx="640" cy="78" r="9" /><circle cx="586" cy="160" r="9" /></g></>,
  },
  {
    char: '現', mark: [880, 90],
    art: <>{[[800, 60, 1], [880, 90, 1.3], [960, 56, 1], [1010, 116, 1.1]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0-18L5-6L18-5L8 4L11 17L0 10L-11 17L-8 4L-18-5L-5-6Z" fill="#F5C93B" />)}<path d="M1010 172Q992 170 996 154Q1000 142 1014 146Q1020 126 1042 132Q1056 118 1074 134Q1100 132 1098 152Q1112 158 1104 172Z" fill="#FFFDF4" /></>,
  },
  {
    char: '神', mark: [210, 120],
    art: <><g transform="translate(210 190) scale(1.05)"><path d="M-38 0Q-36-74 0-78T38 0Z" fill="#FFFDF4" /><path className="d" d="M-10-76L2-58L12-76M2-58V-20" fill="none" stroke="#5FA3BF" strokeWidth="4" />{head(0, -100, SHORT)}<path className="d" d="M-22-101Q-23-123 0-123T22-101Q12-113 0-114T-22-101Z" fill="#E8E8E2" /><path className="d" d="M-14-90Q0-98 14-90Q12-60 0-46Q-12-60-14-90Z" fill="#fff" />{limb(24, -58, 50, -50, 14, '#FFFDF4')}</g><path d="M268 200V88Q268 70 284 72Q298 78 288 92" fill="none" stroke="#8A5A34" strokeWidth="8" /><circle className="d" cx="266" cy="138" r="8" fill={SKIN} /><path d="M100 214Q84 190 114 182Q126 160 156 172Q190 158 214 174Q250 158 274 176Q312 172 318 196Q334 208 316 216Z" fill="#E4F1F5" /></>,
  },
  {
    char: '在', mark: [1080, 264],
    art: <><path d="M1016 244H1144V312H1016Z" fill="#FFF1D2" /><path d="M994 252Q1020 230 1032 200H1128Q1140 230 1166 252Z" fill="#4C5F6B" /><path d="M1050 258H1110V300H1050Z" fill="#F5C93B" /><path className="d" d="M1064 300Q1064 284 1080 284T1096 300Z" fill="#7A4A2A" stroke="none" /><circle className="d" cx="1080" cy="276" r="8" fill="#7A4A2A" stroke="none" /></>,
  },
  {
    char: '永', mark: [330, 340],
    art: <><path d="M0 352Q60 326 130 340T280 330T424 344Q452 356 420 362T340 366T180 374T0 384Z" fill="#5E8FC0" /><path className="d" d="M30 360Q90 346 140 356M230 352Q290 344 350 354M376 358Q392 354 408 354" fill="none" stroke="#fff" strokeWidth="4" /></>,
  },
  {
    char: '反', mark: [620, 370],
    art: <><path d="M534 336Q620 318 706 336Q700 352 620 354T534 336ZM544 362Q620 352 698 362Q690 378 620 380T544 362ZM562 390Q620 382 682 390Q670 404 620 406T562 390Z" fill="#FBE9A0" /></>,
  },
  {
    char: '發', mark: [860, 390],
    art: <><ellipse cx="860" cy="416" rx="76" ry="13" fill="#6FB34F" /><path d="M860 410Q810 412 794 376Q832 368 860 410ZM860 410Q910 412 926 376Q888 368 860 410Z" fill="#E9A9B9" /><path d="M860 410Q822 390 830 352Q856 366 860 410ZM860 410Q898 390 890 352Q864 366 860 410Z" fill="#D98BA0" /><path d="M860 412Q838 380 860 344Q882 380 860 412Z" fill="#F3C6D0" /></>,
  },
  {
    char: '放', mark: [470, 250],
    art: <>{lantern(400, 70, 0.8, '#E9A9B9')}{lantern(470, 250, 1.25, '#F5C93B')}{lantern(748, 220, 0.8, '#F0A35E')}{woman(470, 520, 1, '#D98BA0', '#8E4A8B', [-34, -158], [34, -158])}</>,
  },
  {
    char: '省', mark: [220, 480],
    art: <>{man(200, 540, 0.95, '#5FA3BF', '#F4EFDF', TOPKNOT, [-36, -62], [54, -78])}<path d="M251 466V484" strokeWidth="4" /><path d="M234 484H268L272 516H230Z" fill="#F5C93B" /><path className="d" d="M251 492V508" stroke="#D8432B" strokeWidth="7" /><path className="d" d="M284 498H300M280 520L294 530" stroke="#E4822E" strokeWidth="4" /></>,
  },
  {
    char: '理', mark: [1010, 440],
    art: <><path d="M850 456H1170M862 456V546M1158 456V546" stroke="#8A5A34" strokeWidth="9" />{['#D8432B', '#F5C93B', '#6FB34F', '#E9A9B9', '#F0A35E'].map((f, i) => <g key={f}><path d={`M${900 + i * 55} 456V476`} />{lantern(900 + i * 55, 508, 0.8, f)}</g>)}<path className="d" d="M856 548H868M1152 548H1164" stroke={INK} strokeWidth="6" /></>,
  },
];
