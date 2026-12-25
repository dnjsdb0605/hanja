// 6폭 그림. 왼쪽부터 봄, 여름, 가을, 겨울이 이어지고, 시내와 강과 바다가 흘러요.
import type { Piece } from './piece.ts';
import { INK, PARTED, Woman, hand, head, limb } from './people.tsx';

const cloud = <path d="M-70 18Q-92 14-84-6Q-76-24-52-18Q-42-42-10-36Q14-50 34-28Q62-34 68-10Q92-4 80 14Q76 20 64 18Z" fill="#FFFFFF" />;
const pine = (fill: string) => <path d="M0-62L22-30H12L30 0H6V12H-6V0H-30L-12-30H-22Z" fill={fill} />;
const blossom = (
  <>
    <path d="M0 0C-8-4-8-13 0-13C8-13 8-4 0 0ZM0 0C2-8 11-11 13-4C14 3 5 6 0 0ZM0 0C8 2 9 11 2 13C-4 13-5 5 0 0ZM0 0C-5 7-13 6-13-1C-12-8-4-8 0 0Z" fill="#FDE8EC" strokeWidth="2" />
    <circle className="d" r="3.500" fill="#E9B43C" stroke="none" />
  </>
);
const sunflower = (h: number) => (
  <>
    <path d={`M-4 0V${-h}H4V0Z`} fill="#4E9A7B" /><path d={`M-4 ${-h * 0.3}Q-32 ${-h * 0.36}-36 ${-h * 0.58}Q-8 ${-h * 0.58}-4 ${-h * 0.36}ZM4 ${-h * 0.42}Q30 ${-h * 0.46} 34 ${-h * 0.68}Q8 ${-h * 0.68} 4 ${-h * 0.5}Z`} fill="#6FB34F" />
    <g transform={`translate(0 ${-h})`}>
      {Array.from({ length: 10 }, (_, i) => <path key={i} d="M-8-18Q0-42 8-18Z" fill="#F5C93B" transform={`rotate(${i * 36})`} />)}
      <circle r="20" fill="#8A5A2B" /><path className="d" d="M-7-3v3M7-3v3M-7 7q7 6 14 0" fill="none" />
    </g>
  </>
);
const leaf = (fill: string) => <path d="M0-14L4-5L13-8L8 1L14 8L4 7L0 15L-4 7L-14 8L-8 1L-13-8L-4-5Z" fill={fill} strokeWidth="2" />;

export const SEASONS = (
  <>
    <path d="M0 300Q80 200 170 262Q300 120 420 236Q520 130 620 218Q730 110 850 232Q960 130 1070 240Q1140 200 1200 226V400H0Z" fill="#A9C7B6" />
    <path d="M0 440H1200V560H0Z" fill="#DCE8E4" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const SIX: Piece[] = [
  { char: '天', mark: [640, 78], art: <><g transform="translate(330 96)">{cloud}</g><g transform="translate(640 80) scale(1.200)">{cloud}</g><g transform="translate(980 92)">{cloud}</g></> },
  {
    char: '林', mark: [610, 290],
    art: <>{[[262, 1], [306, 1.2], [352, 1], [546, 1.1], [588, 1.3], [634, 1.3], [678, 1.1], [868, 1], [912, 1.2], [958, 1]].map(([x, k], i) => <g key={x} transform={`translate(${x} 330) scale(${k})`}>{pine(i % 2 ? '#4E9A7B' : '#2E6B54')}</g>)}</>,
  },
  {
    char: '地', mark: [306, 402],
    art: (
      <>
        <path d="M0 340Q150 316 300 336Q286 390 310 452H0Z" fill="#B9D66B" /><path d="M300 336Q450 318 600 334Q590 390 606 452H310Q286 390 300 336Z" fill="#6FB34F" />
        <path d="M600 334Q750 318 900 336Q888 390 906 452H606Q590 390 600 334Z" fill="#E9B43C" /><path d="M900 336Q1050 316 1200 338V452H906Q888 390 900 336Z" fill="#FFFFFF" />
        <path className="d" d="M36 420l5-14l5 14M246 372l5-14l5 14M356 430l5-14l5 14M544 380l5-14l5 14" stroke="#4E9A7B" fill="none" /><path className="d" d="M676 424h22M846 388h18M822 432h20" stroke="#A9753F" /><path className="d" d="M948 420q12-8 24 0M1140 400q12-8 24 0" stroke="#A9C7D6" fill="none" />
      </>
    ),
  },
  { char: '川', mark: [596, 404], art: <><path d="M578 332Q620 350 582 384Q548 418 560 456H650Q628 420 640 392Q660 354 612 331Z" fill="#8CC4DA" /><path className="d" d="M600 344Q626 360 602 386Q576 414 584 448M612 392Q600 420 616 448" fill="none" stroke="#fff" strokeWidth="4" /></> },
  {
    char: '春', mark: [150, 252],
    art: (
      <>
        <path d="M136 426Q146 380 134 330L104 300L112 292L142 312L148 270H160L160 316L190 288L198 296L166 334Q158 382 172 426Z" fill="#8A6A4A" />
        <path d="M52 298Q22 280 44 250Q38 210 82 204Q100 164 146 178Q190 158 214 196Q260 200 254 244Q276 280 244 300Q224 324 192 306Q152 326 118 306Q82 324 52 298Z" fill="#F4B6C2" />
        {[[80, 244], [116, 212], [172, 208], [216, 238], [196, 282], [108, 284]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}>{blossom}</g>)}
        <path className="d" d="M46 372h.1M212 356h.1M232 414h.1M84 398h.1M190 434h.1" stroke="#F4B6C2" strokeWidth="11" />
      </>
    ),
  },
  { char: '夏', mark: [452, 262], art: <><g transform="translate(382 424)">{sunflower(112)}</g><g transform="translate(508 426)">{sunflower(100)}</g><g transform="translate(446 440)">{sunflower(152)}</g></> },
  {
    char: '秋', mark: [752, 252],
    art: (
      <>
        <path d="M740 428Q750 380 740 330L712 304L720 296L748 314L752 270H764L764 316L790 292L798 300L770 334Q764 382 778 428Z" fill="#7A4A2A" />
        <path d="M660 300Q632 280 652 250Q648 212 690 206Q708 168 752 180Q796 160 818 198Q862 204 856 246Q876 282 844 302Q824 322 796 306Q756 326 722 306Q688 324 660 300Z" fill="#E4572E" />
        {[[694, 248], [724, 212], [784, 214], [818, 250], [790, 288], [712, 288]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}>{leaf(i % 2 ? '#F5C93B' : '#E4822E')}</g>)}
        <g transform="translate(676 396) rotate(20)">{leaf('#E4572E')}</g><g transform="translate(836 410) rotate(-30)">{leaf('#E4822E')}</g>
      </>
    ),
  },
  {
    char: '冬', mark: [1060, 396],
    art: (
      <>
        <g transform="translate(1144 418) scale(1.500)">{pine('#4E9A7B')}<path d="M0-62L12-45Q6-40 0-46Q-6-40-12-45ZM-20-18Q-12-26-4-18Q4-26 12-18L18-20L12-30H-12Z" fill="#FFFFFF" /></g>
        <circle cx="1060" cy="392" r="42" fill="#FFFFFF" /><circle cx="1060" cy="326" r="30" fill="#FFFFFF" />
        <path d="M1034 308L1038 280H1082L1086 308Z" fill="#2F6F8F" /><path d="M1024 304H1096V313H1024Z" fill="#2F6F8F" />
        {limb(1022, 380, 992, 354, 6, '#7A4A2A')}{limb(1098, 380, 1120, 358, 6, '#7A4A2A')}
        <path d="M1034 346Q1060 362 1086 346L1090 358L1078 364L1086 394L1070 398L1064 368Q1044 368 1030 358Z" fill="#D8432B" />
        <circle className="d" cx="1050" cy="324" r="3.500" fill={INK} /><circle className="d" cx="1070" cy="324" r="3.500" fill={INK} /><path className="d" d="M1060 328L1078 333L1060 336Z" fill="#E4822E" />
        <path className="d" d="M938 280h.1M980 250h.1M1022 236h.1M1100 246h.1M1130 278h.1M1176 256h.1M966 316h.1M1180 300h.1" stroke="#FFFFFF" strokeWidth="11" />
      </>
    ),
  },
  {
    char: '江', mark: [150, 506],
    art: (
      <>
        <path d="M0 460Q120 442 260 462T560 456Q700 446 840 470Q800 510 850 560H0Z" fill="#5FA3BF" />
        <path className="d" d="M60 490q20-10 40 0t40 0M200 540q20-10 40 0t40 0M480 484q20-10 40 0t40 0M620 530q20-10 40 0t40 0M40 540q14-8 28 0" fill="none" stroke="#E6F4F8" strokeWidth="5" />
        <g transform="translate(400 536) scale(.62)">
          <Woman coat="#F5C93B" skirt="#D98BA0" />
          {limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}<path className="d" d="M46-126L64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M59-168l9 4q6-12 2-28q-12 10-11 24z" fill={INK} />
          {limb(-22, -98, -44, -74, 14, '#F5C93B')}{hand(-48, -70)}{head(0, -130, PARTED)}
        </g>
        <path d="M312 508Q400 526 490 504Q478 546 446 548H356Q324 546 312 508Z" fill="#B9793F" /><path className="d" d="M326 526Q400 540 478 522" stroke="#7A4A2A" fill="none" />
      </>
    ),
  },
  {
    char: '海', mark: [1130, 520],
    art: (
      <>
        <path d="M840 470Q1000 446 1200 466V560H850Q800 510 840 470Z" fill="#2F6F8F" />
        <path className="d" d="M1080 488q16-10 32 0t32 0M880 546q16-10 32 0t32 0M1110 550q16-10 32 0t32 0" fill="none" stroke="#8CC4DA" strokeWidth="5" />
        <path d="M974 446H982V520H974Z" fill="#7A4A2A" /><path d="M986 450Q1040 474 1036 510H986ZM970 456Q936 478 930 510H970Z" fill="#FFFDF3" />
        <path d="M912 516H1052Q1042 546 1020 546H944Q922 546 912 516Z" fill="#D8432B" /><path className="d" d="M920 526H1044" stroke="#F5C93B" strokeWidth="5" />
      </>
    ),
  },
];
