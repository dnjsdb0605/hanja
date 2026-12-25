// 2폭 그림. 초가집 마당에 식구들이 하나씩 돌아와요. 집과 마당은 바탕이라 첫 도장을 찍으면 색이 살아나요.
import type { Piece } from './piece.ts';

const SKIN = '#F2C9A2';
const INK = '#22252A';

/** 두 점을 잇는 도톰한 막대 (팔, 자루). 흐린 선일 때도 모양이 보여요. */
const limb = (x1: number, y1: number, x2: number, y2: number, w: number, fill: string) => {
  const len = Math.hypot(x2 - x1, y2 - y1) + w;
  return <rect x={-w / 2} y={-w / 2} width={len} height={w} rx={w / 2} fill={fill} transform={`translate(${x1} ${y1}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})`} />;
};
const hand = (x: number, y: number) => <circle className="d" cx={x} cy={y} r="8" fill={SKIN} />;

/** 머리. 발밑이 (0, 0)이고 고개는 (x, y)에 있어요. */
const head = (x: number, y: number, hair: string) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="22" fill={SKIN} />
    <path className="d" d={hair} fill={INK} />
    <path className="d" d="M-8 0v3M8 0v3M-6 10q6 5 12 0" fill="none" strokeWidth="3.500" />
  </g>
);
const SHORT = 'M-22-1Q-23-23 0-23T22-1Q12-13 0-14T-22-1Z';
const PARTED = 'M-22 0Q-24-24 0-24T22 0Q12-6 0-17Q-12-6-22 0Z';
const TOPKNOT = 'M-22-1Q-23-23-6-23Q-8-34 0-34T6-23Q23-23 22-1Q0-16-22-1Z';

const Man = ({ coat, pants }: { coat: string; pants: string }) => (
  <>
    <path d="M-24-62L-29-6H-5L0-38L5-6H29L24-62Z" fill={pants} />
    <path d="M-25-106Q0-116 25-106L31-54H-31Z" fill={coat} />
    <path className="d" d="M-9-109L3-92L11-109M3-92L-4-70" fill="none" stroke="#F6EEDC" strokeWidth="5" />
    <path className="d" d="M-34-3h26M8-3h26" stroke={INK} strokeWidth="9" />
  </>
);
const Woman = ({ coat, skirt }: { coat: string; skirt: string }) => (
  <>
    <path d="M-22-82C-30-52-44-24-47-5Q0 5 47-5C44-24 30-52 22-82Z" fill={skirt} />
    <path className="d" d="M-12-74Q-17-36-22-6M12-74Q17-36 22-6" fill="none" strokeWidth="2" />
    <path d="M-23-106Q0-116 23-106L27-74H-27Z" fill={coat} />
    <path className="d" d="M-9-109L2-94L10-109M2-94L8-66" fill="none" stroke="#F6EEDC" strokeWidth="5" />
  </>
);

const bamboo = (x: number, top: number, lean: number) => (
  <g key={x}>
    <path d={`M${x - 8} 440L${x - 7 + lean} ${top}Q${x + lean} ${top - 8} ${x + 7 + lean} ${top}L${x + 8} 440Z`} fill="#6FB37F" />
    <g className="d">
      {[0.16, 0.34, 0.52, 0.7, 0.88].map((t) => {
        const y = top + (440 - top) * t;
        const at = x + lean * (1 - t);
        return <path key={t} d={`M${at - 10} ${y}h20`} stroke="#2E6B54" strokeWidth="5" />;
      })}
      {[0.1, 0.28, 0.46].map((t, i) => {
        const y = top + (440 - top) * t;
        const at = x + lean * (1 - t);
        const s = i % 2 ? -1 : 1;
        return <path key={t} d={`M${at} ${y}q${s * 22}-16 ${s * 48}-4q${s * -22} 14 ${s * -48} 4zM${at} ${y}q${s * 14} 10 ${s * 30} 30q${s * -26}-4 ${s * -30}-30z`} fill="#4E9A7B" strokeWidth="2" />;
      })}
    </g>
  </g>
);

const sprout = (x: number, y: number) => (
  <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
    <path d="M-2 0C-3-8-8-15-20-17C-19-6-12 0-2 0ZM2 0C3-8 8-15 20-17C19-6 12 0 2 0Z" fill="#4E9A7B" />
    <path className="d" d="M0 8V-2" stroke="#4E9A7B" strokeWidth="5" />
  </g>
);

export const HOUSE = (
  <>
    <path d="M0 436C300 424 900 424 1200 436V560H0Z" fill="#E6CFA0" />
    <path className="d" d="M250 560C300 510 420 474 560 452H700C560 480 470 520 440 560Z" fill="#F1E2C0" stroke="none" />
    <path className="d" d="M40 520h34M700 545h40M1120 540h40M470 470h22M1080 478h26" stroke="#B9955A" />
    <path d="M500 270H890V420H500Z" fill="#F3E3C3" />
    <path className="d" d="M556 276H724V400H556Z" fill="#6B452B" />
    <path className="d" d="M756 296H862V396H756Z" fill="#FFFDF3" /><path className="d" d="M809 296V396M782 296V396M836 296V396M756 321H862M756 346H862M756 371H862" stroke="#7A4A2A" />
    <path className="d" d="M508 274V414M548 274V414M734 274V414M882 274V414" stroke="#7A4A2A" strokeWidth="12" />
    <path d="M486 398H746V416H486Z" fill="#B9793F" />
    <path d="M478 416H904V442H478Z" fill="#A9A294" />
    <path className="d" d="M540 416V442M612 416V442M690 416V442M770 416V442M846 416V442" />
    <path d="M452 286C478 190 570 132 695 130S912 190 938 286Q910 300 884 286Q858 302 830 287Q803 303 775 288Q748 304 720 288Q695 304 668 288Q641 303 614 288Q586 303 560 287Q533 302 506 286Q480 300 452 286Z" fill="#E3BD6B" />
    <path className="d" d="M520 262Q544 200 600 168M600 266Q612 210 650 160M695 268V158M790 266Q778 210 742 160M870 262Q846 200 790 168" fill="none" stroke="#A97F35" />
    <path className="d" d="M560 172Q695 104 830 172" fill="none" stroke="#A97F35" strokeWidth="9" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWO: Piece[] = [
  { char: '寸', mark: [968, 330], art: <>{bamboo(930, 96, -14)}{bamboo(962, 40, 4)}{bamboo(998, 116, 20)}</> },
  {
    char: '外', mark: [238, 346],
    art: (
      <>
        <path d="M234 46C204 52 186 84 198 112S246 146 268 126C238 120 218 84 234 46Z" fill="#FFE08A" />
        <path d="M0 346H176V442H0Z" fill="#C9A066" />
        <path className="d" d="M14 336V442M36 342V442M58 334V442M80 342V442M102 336V442M124 342V442M146 335V442M166 342V442M0 366H176M0 412H176" stroke="#7A4A2A" strokeWidth="5" />
        <path d="M176 300H190V446H176ZM282 300H296V446H282Z" fill="#7A4A2A" />
        <path d="M160 306C176 276 210 262 236 262S296 276 312 306Q236 290 160 306Z" fill="#E3BD6B" />
        <path d="M190 328L226 340V440L190 446Z" fill="#B9793F" />
        <path className="d" d="M190 364L226 372M190 404L226 406" />
        <path d="M330 240H340V446H330Z" fill="#7A4A2A" />
        <path className="d" d="M335 254H372M368 254V266" strokeWidth="5" />
        <path d="M354 268H382Q394 288 382 308H354Q342 288 354 268Z" fill="#E4572E" />
        <path className="d" d="M361 270q-6 18 0 36M375 270q6 18 0 36" fill="none" stroke="#F5C93B" /><path className="d" d="M368 308v14" stroke="#F5C93B" strokeWidth="5" />
      </>
    ),
  },
  {
    char: '長', mark: [640, 356],
    art: (
      <g transform="translate(640 400)">
        <path d="M-30-66C-50-40-58-16-56 0H56C58-16 50-40 30-66Q0-80-30-66Z" fill="#8CC4DA" />
        <path className="d" d="M-56-6Q-20-20 0-6Q20-20 56-6" fill="none" />
        {limb(-28, -54, -50, -24, 15, '#8CC4DA')}{hand(-52, -20)}
        <path className="d" d="M-54-62V14" stroke="#7A4A2A" strokeWidth="6" />
        <circle cy="-86" r="22" fill={SKIN} />
        <path className="d" d="M-22-86Q-24-110 0-110T22-86Q12-100 0-101T-22-86Z" fill="#fff" />
        <path className="d" d="M-8-88v3M8-88v3" strokeWidth="3.500" />
        <path d="M-15-78Q0-70 15-78Q18-44 0-18Q-18-44-15-78Z" fill="#fff" />
        <path className="d" d="M-5-64Q-6-46-1-34M6-64Q7-48 2-36M-5-73q5 3 10 0" fill="none" stroke="#9AA5A8" />
      </g>
    ),
  },
  {
    char: '女', mark: [1080, 330],
    art: (
      <>
        <path d="M1146 446C1160 380 1140 300 1150 170H1178C1176 300 1184 380 1200 446Z" fill="#9A4B33" />
        <path d="M1160 150Q1090 118 1020 116V104Q1100 102 1172 128Z" fill="#9A4B33" />
        <path d="M1030 92C1012 60 1050 34 1080 46C1092 12 1150 10 1164 38C1184 28 1200 34 1200 44V166C1180 176 1152 172 1146 154C1122 166 1096 154 1096 132C1066 136 1040 118 1030 92Z" fill="#3E8567" />
        <path className="d" d="M1060 84q14-20 28-4M1112 62q14-20 28-4M1150 104q14-20 28-4M1106 118q12-16 24-4" fill="none" stroke="#8CC9A6" strokeWidth="5" />
        <g className="swing">
          <path className="d" d="M1042 112V404M1098 112V404" stroke="#C98A2B" strokeWidth="5" />
          <path d="M1026 402H1114V414H1026Z" fill="#7A4A2A" />
          <g transform="translate(1070 402)">
            <Woman coat="#E9B43C" skirt="#D8432B" />
            {limb(-22, -100, -28, -136, 14, '#E9B43C')}{limb(22, -100, 28, -136, 14, '#E9B43C')}{hand(-28, -142)}{hand(28, -142)}
            <path className="d" d="M16-122Q34-104 30-84" fill="none" strokeWidth="8" /><path className="d" d="M24-84h12l2 16l-8-5l-8 5z" fill="#2F6F8F" />
            {head(0, -130, PARTED)}
          </g>
        </g>
      </>
    ),
  },
  {
    char: '人', mark: [112, 474],
    art: (
      <g transform="translate(112 540)">
        <circle cx="-34" cy="-86" r="24" fill="#D8432B" />
        <path className="d" d="M-52-104l-8-10M-46-108l0-12" strokeWidth="5" />
        <Man coat="#FFFDF3" pants="#C9CFC8" />
        <path className="d" d="M-22-104L22-70" stroke="#D8432B" strokeWidth="6" />
        {limb(24, -98, 48, -72, 15, '#FFFDF3')}{hand(52, -68)}
        <path className="d" d="M54-104V-2" stroke="#7A4A2A" strokeWidth="6" />
        {head(0, -130, SHORT)}
        <path d="M-40-142Q0-154 40-142Q0-132-40-142Z" fill={INK} /><path d="M-15-146L-12-176H12L15-146Q0-150-15-146Z" fill={INK} />
      </g>
    ),
  },
  {
    char: '父', mark: [300, 452],
    art: (
      <g transform="translate(290 536)">
        <path d="M62-34H112V4H62Z" fill="#B9793F" /><path d="M74-66H100V-34H74Z" fill="#D9A066" />
        <path className="d" d="M80-58v18M90-60v20M70-24v20M84-26v22M100-24v20" stroke="#7A4A2A" />
        <Man coat="#2F6F8F" pants="#EFE3C8" />
        {limb(20, -152, 78, -168, 8, '#7A4A2A')}
        <path d="M70-186Q92-184 100-170Q96-150 78-144Z" fill="#9AA5A8" />
        {limb(-20, -98, 22, -148, 15, '#2F6F8F')}{limb(22, -98, 44, -152, 15, '#2F6F8F')}{hand(24, -153)}{hand(46, -160)}
        {head(-4, -130, TOPKNOT)}
        <path className="d" d="M-26-136Q-4-148 18-136" fill="none" stroke="#fff" strokeWidth="7" />
      </g>
    ),
  },
  {
    char: '兄', mark: [456, 474],
    art: (
      <>
        <path className="d" d="M446 138Q420 270 428 398" fill="none" strokeWidth="2" />
        <g transform="translate(440 90) rotate(-10)">
          <path className="d" d="M-20 52q-12 20 0 38t-6 34M20 52q12 20 0 38t6 34" fill="none" stroke="#D8432B" strokeWidth="5" />
          <path d="M-36-46H36V52H-36Z" fill="#FFFDF3" /><path className="d" d="M-36-46H36V-20H-36Z" fill="#2F6F8F" />
          <circle cy="8" r="14" fill="#E9B43C" /><path className="d" d="M-36-46L36 52M36-46L-36 52" strokeWidth="1.500" />
        </g>
        <g transform="translate(456 528) scale(.92)">
          <Man coat="#4E9A7B" pants="#EFE3C8" />
          {limb(-22, -98, -32, -132, 14, '#4E9A7B')}{hand(-32, -140)}{limb(22, -98, 40, -70, 14, '#4E9A7B')}{hand(42, -66)}
          {head(2, -130, SHORT)}
        </g>
      </>
    ),
  },
  {
    char: '母', mark: [806, 452],
    art: (
      <g transform="translate(806 522)">
        <Woman coat="#8CC9A6" skirt="#2F6F8F" />
        <ellipse cx="4" cy="-72" rx="36" ry="17" fill="#FFFDF3" transform="rotate(-8 4 -72)" />
        {limb(-23, -98, -44, -66, 14, '#8CC9A6')}{limb(-42, -60, -18, -54, 14, '#8CC9A6')}{limb(23, -98, 38, -66, 14, '#8CC9A6')}{limb(36, -60, 8, -56, 14, '#8CC9A6')}{hand(2, -55)}
        <circle cx="-25" cy="-78" r="13" fill={SKIN} /><path className="d" d="M-31-78q2 2 4 0M-23-78q2 2 4 0" fill="none" strokeWidth="2" />
        {head(0, -130, PARTED)}
      </g>
    ),
  },
  {
    char: '弟', mark: [596, 482],
    art: (
      <g transform="translate(596 540)">
        <g transform="scale(.74)">
          <Man coat="#E9B43C" pants="#8CC4DA" />
          {limb(-22, -98, -38, -68, 15, '#E9B43C')}{hand(-40, -64)}{limb(22, -98, 50, -92, 15, '#E9B43C')}{hand(56, -92)}
          {head(0, -130, SHORT)}
        </g>
        <path className="d" d="M42-68L72-90" stroke="#7A4A2A" strokeWidth="6" /><path className="d" d="M72-90Q104-70 88-34Q82-22 96-20" fill="none" stroke="#C98A2B" />
        <path d="M80-32H124L108-8L102 4L96-8Z" fill="#D8432B" /><path className="d" d="M86-23H118M93-13H111" stroke="#F5C93B" strokeWidth="4" />
        <path className="d" d="M70-2q-10-8-4-18M134-2q10-8 4-18" fill="none" stroke="#7A4A2A" />
      </g>
    ),
  },
  {
    char: '生', mark: [980, 506],
    art: (
      <>
        <path d="M880 476H1084L1112 548H856Z" fill="#9A6A3F" />
        <path className="d" d="M874 500H1093M866 524H1102" stroke="#6E4425" strokeWidth="5" />
        {[[910, 488], [956, 488], [1002, 488], [1048, 488], [900, 512], [950, 512], [1002, 512], [1056, 512], [892, 537], [946, 537], [1004, 537], [1064, 537]].map(([x, y]) => sprout(x, y))}
      </>
    ),
  },
];
