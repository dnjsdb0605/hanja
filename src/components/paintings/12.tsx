// 12폭 그림. 조용하던 서당에 훈장님과 아이들의 목소리가 돌아와요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, SKIN, hand, head, limb } from './people.tsx';

/** 앉은 사람. 바닥 가운데가 (0, 0) */
const sit = (coat: string, hair: string) => (
  <>
    <path d="M-46 0Q-50-22-24-34V-62Q0-74 24-62V-34Q50-22 46 0Q0 12-46 0Z" fill={coat} /><path className="d" d="M-30-8Q0-20 30-8" fill="none" strokeWidth="3" />
    {head(0, -86, hair)}
  </>
);
const desk = (w: number, fill: string) => <path d={`M${-w} -40H${w}V-28H${-w}ZM${-w + 8} -28H${-w + 20}V0H${-w + 8}ZM${w - 20} -28H${w - 8}V0H${w - 20}Z`} fill={fill} />;

export const ROOM = (
  <>
    <path d="M0 0H1200V390H0Z" fill="#F3E8CF" stroke="none" /><path d="M0 390H1200V560H0Z" fill="#E0BE86" />
    <path className="d" d="M0 430H1200M0 484H1200M200 390L150 560M480 390L460 560M760 390L780 560M1010 390L1070 560" stroke="#C9A468" />
    <path d="M0 0H1200V20H0ZM168 20H190V390H168ZM716 20H738V390H716Z" fill="#8A5A34" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWELVE: Piece[] = [
  {
    char: '色', mark: [1130, 176],
    art: (
      <>
        {['#D8432B', '#F5C93B', '#6FB34F', '#5FA3BF'].map((c, i) => (
          <g key={c} transform={`translate(${768 + i * 104} ${i % 2 ? 84 : 74})`}>
            <path d="M0 0H104V300H0Z" fill={c} /><path className="d" d="M11 14H93V270H11Z" fill="#FFFDF3" />
            <path className="d" d={`M52 250Q${i % 2 ? 30 : 74} 180 52 116`} fill="none" stroke="#7A4A2A" strokeWidth="6" /><path className="d" d="M52 200Q80 196 82 172Q56 170 52 200ZM50 170Q24 168 20 144Q46 142 50 170Z" fill="#6FB34F" />
            <circle className="d" cx="52" cy="92" r="26" fill={c} /><circle className="d" cx="52" cy="92" r="9" fill="#F5E6A8" />
          </g>
        ))}
      </>
    ),
  },
  {
    char: '文', mark: [580, 150],
    art: (
      <>
        <path d="M510 60H650V262H510Z" fill="#FFFDF3" /><path d="M496 48H664V64H496ZM496 258H664V274H496Z" fill="#7A4A2A" /><path className="d" d="M580 48L560 28M580 48L600 28" />
        <path className="d" d="M536 88h28M536 104h20M536 120h28M536 140h24M536 160h28M536 180h18M596 88h28M596 108h28M596 128h20M596 148h28M596 168h24M596 188h28" stroke={INK} strokeWidth="6" /><path className="d" d="M604 214h22v22h-22z" fill="#D8432B" />
      </>
    ),
  },
  {
    char: '歌', mark: [270, 180],
    art: (
      <>
        <path d="M212 76H448V288H212Z" fill="#CFE6EE" /><path className="d" d="M212 250Q300 200 448 246V288H212Z" fill="#BFD6C6" /><path className="d" d="M330 76V288M212 182H330" stroke="#B9793F" strokeWidth="7" /><path d="M202 64H458V80H202ZM202 282H458V298H202Z" fill="#B9793F" />
        <path d="M356 282Q330 248 356 222Q364 196 390 202Q412 210 406 238Q400 276 356 282Z" fill="#F5C93B" /><path d="M362 278L330 292L342 262Z" fill="#E4822E" /><path className="d" d="M366 240Q384 262 398 240" fill="none" /><path className="d" d="M404 212L430 206L408 222L426 232L402 230Z" fill="#E4822E" /><circle className="d" cx="390" cy="216" r="4" fill={INK} />
        <path className="d" d="M352 166V130L376 124V158M422 176V146" fill="none" strokeWidth="5" /><path className="d" d="M345 166h8M369 158h8M415 176h8" strokeWidth="11" />
      </>
    ),
  },
  {
    char: '答', mark: [656, 420],
    art: <g transform="translate(656 484)"><Man coat="#8CC9A6" pants="#7A4A2A" />{limb(-24, -98, -36, -72, 14, '#8CC9A6')}{hand(-38, -66)}{limb(24, -98, 34, -72, 14, '#8CC9A6')}{hand(36, -66)}{head(0, -130, SHORT)}<path className="d" d="M36-146h14M34-128l14 5M34-162l12-7" stroke="#E4822E" strokeWidth="5" /></g>,
  },
  {
    char: '語', mark: [968, 342],
    art: (
      <g transform="translate(968 440)">
        <path d="M-74 0Q-82-40-36-62V-104Q0-122 36-104V-62Q82-40 74 0Q0 16-74 0Z" fill="#F6EEDC" /><path className="d" d="M-12-112L4-88L14-112M4-88L-6-50" fill="none" stroke="#2F6F8F" strokeWidth="5" />
        {limb(34, -92, 76, -108, 18, '#F6EEDC')}{hand(84, -112)}<path className="d" d="M80-104L108-186" stroke="#B9793F" strokeWidth="6" />{limb(-34, -92, -52, -58, 18, '#F6EEDC')}
        <circle cy="-140" r="28" fill={SKIN} /><path className="d" d="M-16-126Q0-136 16-126Q12-86 0-80Q-12-86-16-126Z" fill="#fff" /><ellipse className="d" cy="-120" rx="7" ry="5" fill="#8E2B22" /><path className="d" d="M-11-144v4M11-144v4" />
        <path d="M-24-158L-19-196H19L24-158Z" fill="#4C5F6B" /><path d="M-58-154Q0-176 58-154Q0-138-58-154Z" fill="#4C5F6B" />
      </g>
    ),
  },
  {
    char: '記', mark: [968, 446],
    art: <><g transform="translate(968 494) scale(1.200)">{desk(92, '#B9793F')}</g><path d="M968 444Q930 420 890 434V398Q932 388 968 408Q1004 388 1046 398V434Q1006 420 968 444Z" fill="#FFFDF3" /><path className="d" d="M968 408V440M906 408l44 0M906 420l40 2M988 412l42-6M990 424l40-6" /><path className="d" d="M1062 442L1078 396" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M1056 444l3-18 12 4z" fill={INK} /></>,
  },
  { char: '話', mark: [206, 498], art: <><g transform="translate(120 540) scale(.95)">{sit('#D98BA0', PARTED)}{limb(24, -54, 48, -80, 13, '#D98BA0')}{hand(52, -86)}</g><g transform="translate(262 540) scale(.95)">{sit('#8CC4DA', SHORT)}{limb(-24, -54, -44, -34, 13, '#8CC4DA')}{hand(-48, -30)}</g><path className="d" d="M170 402Q170 384 192 384T214 402Q214 416 194 417L182 428L184 416Q170 414 170 402Z" fill="#FFFFFF" /><path className="d" d="M182 402h.1M192 402h.1M202 402h.1" strokeWidth="6" /></> },
  {
    char: '字', mark: [424, 496],
    art: (
      <>
        <g transform="translate(424 546)">{sit('#F5C93B', PARTED)}{limb(24, -54, 52, -58, 13, '#F5C93B')}{hand(58, -58)}</g>
        <g transform="translate(448 556)">{desk(86, '#C98F55')}</g><path d="M400 516L412 502H496L508 516Z" fill="#FFFDF3" /><path className="d" d="M428 510h20M458 508h14" strokeWidth="5" /><path className="d" d="M486 480L476 506" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M470 512l4-14 9 3z" fill={INK} />
      </>
    ),
  },
  { char: '問', mark: [760, 520], art: <g transform="translate(760 546)">{sit('#E4822E', SHORT)}{limb(24, -54, 40, -124, 14, '#E4822E')}{hand(42, -134)}{limb(-24, -54, -40, -32, 13, '#E4822E')}{hand(-42, -26)}<path className="d" d="M-46-126Q-46-142-32-142T-20-128Q-22-116-32-114V-106M-32-96h.1" fill="none" stroke="#D8432B" strokeWidth="7" /></g> },
  { char: '紙', mark: [1112, 520], art: <><path d="M1030 556L1046 536H1184L1170 556Z" fill="#DCD3BC" /><path d="M1034 544L1050 524H1188L1174 544Z" fill="#F6EEDC" /><path d="M1036 532L1052 490H1186L1174 532Z" fill="#FFFDF3" /><path className="d" d="M1060 502h36M1056 514h30" stroke="#A9A294" /><path className="d" d="M1130 470Q1150 452 1180 462L1172 484Q1146 472 1122 490Z" fill="#FFFDF3" /></> },
];
