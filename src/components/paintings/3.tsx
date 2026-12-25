// 3폭 그림. 개울에 징검돌이 하나씩 놓여요. 돌마다 그 수만큼 동물이나 꽃이 나와서 세어 볼 수 있어요.
import type { Piece } from './piece.ts';
import { INK, PARTED, Woman, hand, head, limb } from './people.tsx';

/** n번째 징검돌의 자리 */
const at = (n: number): [number, number] => [200 + (n - 1) * 90, n % 2 ? 446 : 468];
const stone = (n: number) => {
  const [x, y] = at(n);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="d" d="M-46 16Q0 34 46 16" fill="none" stroke="#E6F4F8" strokeWidth="5" />
      <path d="M-40 4Q-42-14-20-17H18Q42-14 40 4Q38 20 18 21H-20Q-38 20-40 4Z" fill="#A9A294" />
      <path className="d" d="M-24-8H2M8 8H24" stroke="#DAD4C6" strokeWidth="5" />
    </g>
  );
};
const many = (spots: number[][], draw: (i: number) => React.ReactNode) =>
  spots.map(([x, y, turn = 0], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`}>{draw(i)}</g>);

const duck = (
  <>
    <path d="M-34-4Q-30 18 0 18T32-6Q20-2 12-8Q-8-16-20-4Z" fill="#FFFDF3" />
    <path className="d" d="M-14 0Q0 12 14 2" fill="none" />
    <circle cx="20" cy="-20" r="14" fill="#4E9A7B" />
    <path d="M32-22L48-16L32-12Z" fill="#E9B43C" /><circle className="d" cx="24" cy="-23" r="2.500" fill={INK} />
  </>
);
const fish = (fill: string) => (
  <>
    <path d="M-20 0Q0-20 26 0Q0 20-20 0ZM-16 0L-36-12V12Z" fill={fill} />
    <path className="d" d="M4-8Q-2 0 4 8" fill="none" /><circle className="d" cx="14" cy="-2" r="2.500" fill={INK} />
  </>
);
const butterfly = (fill: string) => (
  <>
    <path d="M0 0C-8-24-32-26-28-8C-26 2-12 2 0 0ZM0 0C8-24 32-26 28-8C26 2 12 2 0 0ZM0 0C-16 4-20 20-10 20C-4 20 0 10 0 0ZM0 0C16 4 20 20 10 20C4 20 0 10 0 0Z" fill={fill} />
    <path className="d" d="M0-6V14" strokeWidth="5" /><path className="d" d="M0-6L-6-18M0-6L6-18" strokeWidth="2" />
  </>
);
const lotus = (
  <>
    <ellipse cy="12" rx="38" ry="10" fill="#4E9A7B" />
    <path d="M0 12C-34 10-34-8-30-14C-14-10-4 0 0 12ZM0 12C34 10 34-8 30-14C14-10 4 0 0 12Z" fill="#F4B6C2" />
    <path d="M0 12C-20 0-18-20-12-26C-2-18 2-4 0 12ZM0 12C20 0 18-20 12-26C2-18-2-4 0 12Z" fill="#F9D3DA" />
    <path d="M0 12C-12-4-8-24 0-32C8-24 12-4 0 12Z" fill="#FDE8EC" />
  </>
);
const sparrow = (
  <>
    <path d="M-16-2L-30-10L-26 2Q-16 10-4 10Q14 10 16-6Q18-22 4-22Q-6-22-8-10Z" fill="#B9793F" />
    <path className="d" d="M-2 8Q12 6 14-6Q4-2-2 8Z" fill="#F6EEDC" stroke="none" />
    <path className="d" d="M16-14L25-11L16-8Z" fill="#E9B43C" /><circle className="d" cx="8" cy="-13" r="2.500" fill={INK} />
    <path className="d" d="M-14 0Q-4 4 0-6" fill="none" />
  </>
);
const tadpole = (
  <>
    <path d="M14 0Q14-10 2-10T-10 0T2 10T14 0Z" fill="#4A4F57" />
    <path className="d" d="M-10 0Q-20-9-27 0T-40 1" fill="none" strokeWidth="5" />
    <circle className="d" cx="6" cy="-3" r="2.500" fill="#fff" stroke="none" />
  </>
);
const goose = (
  <>
    <path d="M-20 2Q-6-7 10-4L26-5L12 3Q-4 11-20 2Z" fill="#8A7560" />
    <path d="M4-3Q-6-22-24-24Q-16-8-6 0ZM2 3Q-6 18-20 22Q-14 10-8 3Z" fill="#B8A48C" />
  </>
);
const flower = (fill: string) => (
  <>
    <path className="d" d="M0 6V26M0 20Q8 18 10 10" fill="none" stroke="#2E6B54" strokeWidth="4" />
    <path d="M0-15A7 7 0 0 1 9-10A7 7 0 0 1 13 4A7 7 0 0 1 3 12A7 7 0 0 1-9 9A7 7 0 0 1-13-4A7 7 0 0 1-6-13A7 7 0 0 1 0-15Z" fill={fill} />
    <circle className="d" r="5" fill={fill === '#E9B43C' ? '#7A4A2A' : '#F5C93B'} />
  </>
);

/** 무지개의 띠 하나 */
const band = (r: number, w: number) => `M${620 - r} 294A${r} ${r} 0 0 1 ${620 + r} 294H${620 + r - w}A${r - w} ${r - w} 0 0 0 ${620 - r + w} 294Z`;
const RAINBOW = ['#D8432B', '#E4822E', '#F5C93B', '#4E9A7B', '#5FA3BF', '#2F6F8F', '#7D62A3'];
const BLOOM = ['#D8432B', '#E9B43C', '#F4B6C2', '#FFFDF3'];

export const STREAM = (
  <>
    <path d="M0 262C90 190 190 180 300 246C380 196 470 210 560 244Q620 262 680 244C780 196 900 196 960 238C1040 176 1130 186 1200 236V320H0Z" fill="#8CC9A6" />
    <path className="d" d="M80 238q30-24 62-14M880 230q26-18 50-6M1080 222q30-22 60-10" fill="none" stroke="#4E9A7B" strokeWidth="5" />
    <path d="M0 292C200 276 400 296 620 288S1000 280 1200 292V340H0Z" fill="#4E9A7B" />
    <path d="M0 318C200 306 420 322 640 314S1020 308 1200 318V560H0Z" fill="#8CC4DA" />
    <path className="d" d="M190 350q24-10 48 0t48 0M690 356q24-10 48 0t48 0M860 398q24-10 48 0t48 0M420 414q18-8 36 0t36 0M940 536q20-9 40 0t40 0M170 522q20-9 40 0t40 0M640 412q18-8 36 0t36 0" fill="none" stroke="#E6F4F8" strokeWidth="5" />
    <path d="M0 392C70 388 150 420 160 470S150 540 172 560H0Z" fill="#C9D98A" />
    <path d="M1200 372C1120 376 1060 410 1056 466S1066 536 1044 560H1200Z" fill="#C9D98A" />
    <path className="d" d="M14 424l5-15l5 15M112 440l5-15l5 15M130 536l5-15l5 15M1170 400l5-15l5 15" fill="none" stroke="#4E9A7B" strokeWidth="4" />
    <g transform="translate(66 544) scale(.86)">
      <Woman coat="#F5C93B" skirt="#5FA3BF" />
      {limb(-22, -98, -40, -70, 14, '#F5C93B')}{hand(-42, -66)}{limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}
      <path className="d" d="M46-126L64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M59-168l9 4q6-12 2-28q-12 10-11 24z" fill={INK} />
      {head(0, -130, PARTED)}
    </g>
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const THREE: Piece[] = [
  { char: '七', mark: at(7), art: <>{RAINBOW.map((c, i) => <path key={c} d={band(232 - i * 17, 17)} fill={c} strokeWidth="2" />)}{stone(7)}</> },
  { char: '九', mark: at(9), art: <>{many([[414, 88], [360, 66], [306, 50], [252, 38], [198, 30], [360, 112], [306, 132], [252, 150], [198, 166]], () => goose)}{stone(9)}</> },
  {
    char: '六', mark: at(6),
    art: (
      <>
        <path d="M900 236H908V300H900ZM1108 236H1116V300H1108Z" fill="#7A4A2A" /><path d="M848 232H1156V242H848Z" fill="#B9793F" />
        {many([[884, 221], [932, 221], [980, 221], [1028, 221], [1076, 221], [1124, 221]], () => sparrow)}
        {stone(6)}
      </>
    ),
  },
  { char: '四', mark: at(4), art: <>{many([[556, 240, -14], [612, 200, 10], [680, 236, -8], [622, 268, 14]], (i) => butterfly(['#F5C93B', '#F4B6C2', '#FFFDF3', '#E4822E'][i]))}{stone(4)}</> },
  { char: '二', mark: at(2), art: <>{many([[290, 374], [384, 362]], () => duck)}{stone(2)}</> },
  { char: '五', mark: at(5), art: <>{many([[500, 366], [582, 350], [600, 404], [512, 524], [598, 536]], () => lotus)}{stone(5)}</> },
  { char: '三', mark: at(3), art: <>{many([[300, 524, 8], [368, 540, -6], [420, 510, -10]], (i) => fish(['#E4822E', '#FFFDF3', '#D8432B'][i]))}{stone(3)}</> },
  { char: '八', mark: at(8), art: <>{many([[706, 520, -8], [764, 508, 10], [822, 520, -6], [880, 508, 8], [736, 544, 6], [796, 546, -8], [856, 542, 10], [914, 536, -8]], () => tadpole)}{stone(8)}</> },
  {
    char: '一', mark: at(1),
    art: (
      <>
        {stone(1)}
        <g transform="translate(200 430)">
          <path d="M-30 2C-40-6-36-20-22-18Q-14-34 0-34T22-18C36-20 40-6 30 2Q0 10-30 2Z" fill="#6FB34F" />
          <circle cx="-13" cy="-36" r="9" fill="#6FB34F" /><circle cx="13" cy="-36" r="9" fill="#6FB34F" />
          <circle className="d" cx="-12" cy="-37" r="3.500" fill={INK} /><circle className="d" cx="12" cy="-37" r="3.500" fill={INK} />
          <path className="d" d="M-14-20Q0-8 14-20M-20 4v-12M20 4v-12" fill="none" />
        </g>
      </>
    ),
  },
  {
    char: '十', mark: at(10),
    art: <>{stone(10)}{many([[1100, 414], [1138, 396], [1170, 418], [1080, 456], [1120, 448], [1160, 462], [1084, 504], [1124, 494], [1166, 508], [1128, 536]], (i) => flower(BLOOM[i % 4]))}</>,
  },
];
