// 8폭 그림. 가을 논에 선 큰 허수아비가 얼굴부터 발까지 하나씩 깨어나요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, Woman, hand, head, limb } from './people.tsx';

const sparrow = (
  <>
    <path d="M-22-14Q-14-34 6-30Q20-28 22-16L38-24L32-8Q18 4-2 2Q-20 0-22-14Z" fill="#B9793F" />
    <path className="d" d="M-14-4Q0 4 16-6Q4-12-14-4Z" fill="#F3E3C3" stroke="none" /><path className="d" d="M2-20Q14-22 20-12Q8-6 2-20Z" fill="#7A4A2A" />
    <path className="d" d="M-22-18L-32-14L-21-11Z" fill="#F5C93B" /><circle className="d" cx="-12" cy="-20" r="2.500" fill={INK} /><path className="d" d="M-2 2v8M6 2v8" />
  </>
);
const chick = (
  <>
    <circle r="15" fill="#F5C93B" /><path className="d" d="M-6 2L0 12L6 2Z" fill="#E4822E" /><path className="d" d="M-7-4v2M7-4v2" />
  </>
);
const ear = <path className="d" d="M0 0Q4-34-2-58Q-10-74-22-66M-2-58Q-6-42-16-40M1-40Q8-54 16-50" fill="none" stroke="#A97F35" strokeWidth="5" />;

export const PADDY = (
  <>
    <circle cx="236" cy="96" r="44" fill="#F0A24B" />
    <path d="M0 300Q140 190 290 264Q430 180 560 262Q720 176 860 262Q1010 184 1200 268V360H0Z" fill="#A9C7B6" />
    <path d="M0 330Q300 308 600 322T1200 326V560H0Z" fill="#E9B43C" />
    <path className="d" d="M0 372Q300 350 600 364T1200 368M0 424Q300 402 600 416T1200 420" fill="none" stroke="#C99A3A" strokeWidth="4" />
    <g>{[40, 100, 430, 470, 730, 770, 900, 950, 1130, 1170].map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? 424 : 402})`}>{ear}</g>)}</g>
    <path d="M590 240H610V552H590Z" fill="#8A6A4A" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const EIGHT: Piece[] = [
  {
    char: '命', mark: [1046, 172],
    art: (
      <>
        <path d="M1200 176Q1120 206 986 222L980 208Q1100 188 1200 146Z" fill="#7A4A2A" /><path d="M1140 176Q1120 144 1146 122Q1172 144 1160 172ZM1100 210Q1112 240 1090 256Q1070 236 1082 214Z" fill="#6FB34F" />
        <g transform="translate(1014 150)">{chick}</g><g transform="translate(1078 150)">{chick}</g><g transform="translate(1046 140)">{chick}</g>
        <path d="M982 164Q1046 182 1112 164Q1106 216 1046 218Q988 216 982 164Z" fill="#B98552" /><path className="d" d="M992 180Q1046 200 1102 180M1000 196Q1046 214 1094 196" fill="none" stroke="#7A4A2A" />
      </>
    ),
  },
  {
    char: '力', mark: [704, 262],
    art: (
      <>
        <path d="M546 236H654L784 184L804 236L676 300L692 420H508L524 300L396 236L416 184Z" fill="#5FA3BF" />
        <path className="d" d="M560 240L604 296L644 240M604 296L596 342" fill="none" stroke="#F6EEDC" strokeWidth="9" /><path className="d" d="M424 208L440 244M776 208L760 244" stroke="#2F6F8F" strokeWidth="6" />
        <path className="d" d="M530 372H560V402H530Z" fill="#E4822E" /><path className="d" d="M526 378h8M526 394h8M556 378h8M556 394h8" />
      </>
    ),
  },
  {
    char: '手', mark: [368, 196],
    art: (
      <>
        <path d="M414 184L394 238Q360 244 344 222Q318 214 334 200Q312 186 334 180Q324 160 350 168Q358 148 376 166Q400 168 414 184Z" fill="#F0D9A0" /><path d="M786 184L806 238Q840 244 856 222Q882 214 866 200Q888 186 866 180Q876 160 850 168Q842 148 824 166Q800 168 786 184Z" fill="#F0D9A0" />
        <path className="d" d="M344 200h16M346 184l14 6M856 200h-16M854 184l-14 6" stroke="#A97F35" />
      </>
    ),
  },
  {
    char: '足', mark: [558, 504],
    art: (
      <>
        <path d="M514 414H686L676 500H616L600 440L584 500H524Z" fill="#8A6A4A" /><path d="M516 492H590V530H486Q488 508 516 506ZM610 492H684V506Q712 508 714 530H610Z" fill="#E3BD6B" />
        <path className="d" d="M500 518H586M614 518H700M530 496v32M556 496v32M644 496v32M670 496v32" stroke="#A97F35" /><path className="d" d="M540 440h22v22h-22z" fill="#4E9A7B" />
      </>
    ),
  },
  {
    char: '面', mark: [552, 146],
    art: (
      <>
        <circle cx="600" cy="156" r="82" fill="#F6EBD2" /><path d="M462 108Q520 88 540 86Q556 26 600 22Q644 26 660 86Q680 88 738 108Q600 136 462 108Z" fill="#E3BD6B" />
        <path className="d" d="M542 84Q600 100 658 84" fill="none" stroke="#D8432B" strokeWidth="10" /><circle className="d" cx="570" cy="150" r="7" fill={INK} /><circle className="d" cx="630" cy="150" r="7" fill={INK} />
        <circle className="d" cx="546" cy="178" r="10" fill="#E4822E" stroke="none" /><circle className="d" cx="654" cy="178" r="10" fill="#E4822E" stroke="none" />
      </>
    ),
  },
  { char: '口', mark: [612, 202], art: <><path d="M566 184Q600 196 634 184Q632 222 600 224Q568 222 566 184Z" fill="#A9412F" /><path className="d" d="M582 212Q600 200 618 212Q612 222 600 222Q588 222 582 212Z" fill="#F2A9A0" stroke="none" /></> },
  { char: '心', mark: [622, 346], art: <><path d="M622 390Q574 356 582 326Q594 302 622 324Q650 302 662 326Q670 356 622 390Z" fill="#E4572E" /><path className="d" d="M596 330Q600 320 610 322" fill="none" stroke="#fff" strokeWidth="5" /></> },
  {
    char: '氣', mark: [172, 330],
    art: (
      <>
        <path d="M130 424Q104 390 134 362Q112 330 146 306Q136 268 176 260Q220 252 218 292Q246 312 220 344Q240 384 206 424Z" fill="#FFFFFF" /><path className="d" d="M156 408Q144 388 162 368M190 412Q206 388 190 366" fill="none" stroke="#A9C7D6" strokeWidth="5" />
        <path d="M100 418H238Q250 476 208 498H130Q88 476 100 418Z" fill="#4C5F6B" /><path d="M88 410H250V424H88Z" fill="#6E7780" /><path d="M106 536L120 494H218L232 536Z" fill="#8F9AA0" />
        <path className="d" d="M148 536Q142 512 164 498Q170 510 178 502Q196 516 190 536Z" fill="#E4572E" /><path className="d" d="M160 536Q160 522 170 514Q180 524 178 536Z" fill="#F5C93B" stroke="none" />
        <g transform="translate(306 542) scale(.7)">
          <Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(-22, -98, -52, -92, 14, '#F5C93B')}{hand(-57, -91)}{limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}
          <path className="d" d="M46-126L64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M59-168l9 4q6-12 2-28q-12 10-11 24z" fill={INK} />{head(0, -130, PARTED)}
        </g>
      </>
    ),
  },
  { char: '少', mark: [820, 494], art: <><g transform="translate(790 482)">{sparrow}</g><g transform="translate(850 524)">{sparrow}</g><g transform="translate(898 468) scale(.9)">{sparrow}</g></> },
  {
    char: '老', mark: [1064, 448],
    art: (
      <g transform="translate(1064 544) scale(1.150)">
        <Man coat="#DCD3BC" pants="#A9A294" />{limb(-24, -98, -48, -76, 14, '#DCD3BC')}{limb(24, -98, 28, -68, 14, '#DCD3BC')}
        <path d="M-58-90H-51L-46 0H-53Z" fill="#7A4A2A" />{hand(-52, -74)}{hand(28, -62)}{head(0, -130, 'M-22-2Q-24-24 0-24T22-2Q14-14 0-14T-22-2Z')}
        <path className="d" d="M-23-128Q-26-152 0-155T23-128Q14-144 0-144T-23-128ZM-13-116Q0-124 13-116Q8-86 0-80Q-8-86-13-116Z" fill="#FFFFFF" /><path className="d" d="M-5-113q5 4 10 0" fill="none" />
      </g>
    ),
  },
];
