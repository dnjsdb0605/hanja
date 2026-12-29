// 25폭 그림. 모래판에서 씨름이 벌어지고 모두 함께 응원해요.
import type { Piece } from './piece.ts';
import { INK, SHORT, SKIN, TOPKNOT, head, limb, man } from './people.tsx';

export const RING = (
  <>
    <path d="M0 230Q200 130 420 216Q640 120 880 212Q1040 150 1200 206V360H0Z" fill="#BFD6C6" /><path d="M0 320H1200V560H0Z" fill="#C9D98A" />
    <path d="M260 440Q270 356 600 354T940 440Q930 526 600 528T260 440Z" fill="#B9793F" /><path d="M282 438Q292 370 600 368T918 438Q908 510 600 512T282 438Z" fill="#F1DFAE" />
    <path className="d" d="M380 420h22M470 480h26M760 410h24M820 460h22M560 396h18" stroke="#D3B877" strokeWidth="4" />
  </>
);

/** 씨름꾼. 오른쪽을 보고 몸을 숙였어요. */
const wrestler = (band: string) => (
  <><path d="M-50 0L-40-46L-8-62L14-34L10 0H-8L-8-26L-22-34L-30 0Z" fill={SKIN} /><path d="M-44-44L-6-66L12-40L-22-28Z" fill={band} /><path d="M-40-52Q-34-100 0-104Q28-96 16-62Q-8-48-40-52Z" fill={SKIN} />{head(28, -112, SHORT)}</>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYFIVE: Piece[] = [
  {
    char: '等', mark: [600, 290],
    art: <>{['#D8432B', '#F5C93B', '#5FA3BF', '#D98BA0', '#6FB34F', '#E4822E', '#8E4A8B', '#F5C93B', '#5FA3BF'].map((f, i) => <g key={i} transform={`translate(${360 + i * 60} ${i % 2 ? 340 : 350})`}><path d="M-28 6Q-28-32 0-32T28 6Z" fill={f} /><circle cy="-46" r="18" fill={SKIN} /><path className="d" d="M-18-46Q-19-65 0-65T18-46Q9-56 0-57T-18-46Z" fill={INK} /><path className="d" d="M-6-45v2M6-45v2" strokeWidth="3" /><ellipse className="d" cy="-36" rx="4" ry="3.500" fill="#D8432B" /></g>)}</>,
  },
  {
    char: '番', mark: [130, 240],
    art: <><path d="M60 296V380M196 296V380" stroke="#8A5A34" strokeWidth="10" /><path d="M36 170H220V306H36Z" fill="#B9793F" /><path d="M48 182H208V294H48Z" fill="#FFFDF4" />{[1, 2, 3].map((n) => <g key={n}><path className="d" d={`M110 ${166 + n * 34}h84`} stroke={INK} strokeWidth="5" strokeDasharray="22 9" />{Array.from({ length: n }, (_, i) => <circle className="d" key={i} cx={64 + i * 14} cy={166 + n * 34} r="5" fill="#D8432B" />)}</g>)}</>,
  },
  {
    char: '球', mark: [860, 130],
    art: <><circle cx="860" cy="130" r="36" fill="#FFFDF4" /><path className="d" d="M860 112L876 124L870 142H850L844 124Z" fill={INK} /><path className="d" d="M860 112V95M876 124L894 118M870 142L882 158M850 142L838 158M844 124L826 118" strokeWidth="4" /><path d="M816 176L786 210M838 190L818 222M802 150L770 170" stroke="#5FA3BF" strokeWidth="6" /></>,
  },
  {
    char: '強', mark: [1060, 270],
    art: <>{man(1060, 420, 1.1, '#D8432B', '#2F6F8F', TOPKNOT, [-46, -168], [46, -168])}<path d="M990 226Q986 176 1040 170T1128 196Q1140 232 1100 240H1012Q994 240 990 226Z" fill="#A9A294" /><path className="d" d="M1020 196Q1040 184 1060 190M1086 214L1106 208" fill="none" stroke="#6F6A5C" strokeWidth="4" /></>,
  },
  {
    char: '戰', mark: [600, 420],
    art: <><g transform="translate(560 490)">{wrestler('#5FA3BF')}</g><g transform="translate(650 490) scale(-1 1)">{wrestler('#D8432B')}</g>{limb(560, 410, 634, 436, 15, SKIN)}{limb(650, 412, 578, 438, 15, SKIN)}</>,
  },
  {
    char: '勇', mark: [380, 420],
    art: man(370, 492, 0.72, '#F5C93B', '#4E8A3A', TOPKNOT, [-36, -72], [48, -132]),
  },
  {
    char: '勝', mark: [830, 410],
    art: <>{man(830, 496, 0.88, '#5FA3BF', '#FFFDF4', SHORT, [-46, -152], [46, -152])}<path d="M796 398Q830 440 864 398" fill="none" stroke="#D8432B" strokeWidth="9" />{[[806, 410], [830, 420], [854, 410]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill="#F5C93B" />)}</>,
  },
  {
    char: '失', mark: [230, 520],
    art: <><path d="M190 534Q194 506 226 506T276 530Q236 546 190 534Z" fill="#E3BF6A" /><path d="M204 526Q212 512 230 514T252 526Q228 534 204 526Z" fill="#7A4A2A" /><path className="d" d="M256 516L270 530M262 514L274 526" stroke="#97742E" /><path className="d" d="M174 500L164 490M228 492V478M280 502L292 492" stroke="#E4822E" strokeWidth="4" /></>,
  },
  {
    char: '運', mark: [100, 470],
    art: <><path d="M50 432Q98 384 148 432Z" fill="#F1DFAE" /><path d="M34 432H162L150 476H46Z" fill="#B9793F" /><path d="M158 440L206 424" stroke="#7A4A2A" strokeWidth="9" /><circle cx="98" cy="488" r="32" fill="#E3BF6A" /><circle className="d" cx="98" cy="488" r="8" fill="#7A4A2A" /><path className="d" d="M98 458V518M68 488H128" strokeWidth="4" /></>,
  },
  {
    char: '功', mark: [1060, 490],
    art: <><path d="M980 508H1150V522H980ZM996 522V550M1134 522V550" fill="#B9793F" /><path d="M1030 452H1062L1056 490H1036ZM1026 490H1066V508H1026Z" fill="#F5C93B" /><path d="M1030 458Q1014 460 1020 474T1036 480M1062 458Q1078 460 1072 474T1056 480" fill="none" strokeWidth="4" /><path d="M1084 478H1134V508H1084Z" fill="#D8432B" /><path className="d" d="M1109 478V508M1084 492H1134" stroke="#F5C93B" strokeWidth="6" /></>,
  },
];
