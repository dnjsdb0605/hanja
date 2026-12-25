// 4폭 그림. 만 년 동안 닫혀 있던 성문이에요. 글자를 쓰면 네 방향이 살아나고 문이 열려요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, Woman, hand, head, limb } from './people.tsx';

/** 가운데 선을 따라 폭이 바뀌는 띠 (용의 몸) */
const ribbon = (n: number, at: (t: number) => [number, number, number]) => {
  const up: string[] = [], down: string[] = [];
  for (let i = 0; i <= n; i++) {
    const [x, y, w] = at(i / n), [a, b] = at(Math.max(0, i - 0.5) / n), [c, d] = at(Math.min(n, i + 0.5) / n);
    const len = Math.hypot(c - a, d - b), nx = (-(d - b) / len) * w, ny = ((c - a) / len) * w;
    up.push(`${(x + nx).toFixed(1)} ${(y + ny).toFixed(1)}`);
    down.unshift(`${(x - nx).toFixed(1)} ${(y - ny).toFixed(1)}`);
  }
  return `M${[...up, ...down].join('L')}Z`;
};
const spine = (t: number): [number, number, number] => [1172 - 300 * t, 356 - 27 * Math.sin(t * 2.4 * Math.PI), 4 + 15 * Math.min(1, t * 1.8)];

const swallow = (
  <>
    <path d="M-30-2Q-14-12 0-8Q8-34 34-40Q22-18 14-4L40 0L18 6L38 18L6 8Q-12 12-30-2Z" fill="#34516B" />
    <path className="d" d="M-26 0Q-10 8 6 7Q-6 0-14-6Z" fill="#FFFDF3" stroke="none" /><path className="d" d="M-28-2l-9 2l9 3" fill="#E9B43C" />
    <circle className="d" cx="-19" cy="-4" r="2.500" fill="#fff" stroke="none" />
  </>
);
const bird = (
  <>
    <path d="M-20 0Q-16 14 2 14T22-4L32-14L16-12Q10-18 2-8Q-6-22-18-14L-28-8Z" fill="#5FA3BF" />
    <circle className="d" cx="-14" cy="-6" r="2.500" fill={INK} /><path className="d" d="M0 0Q8 8 16-2" fill="none" />
  </>
);
const sheaf = (
  <>
    <path d="M-10 0L-18 40H18L10 0Q30-8 26-28Q12-26 4-10Q6-32 0-40Q-6-32-4-10Q-12-26-26-28Q-30-8-10 0Z" fill="#F0C24B" />
    <path className="d" d="M-12 2H12" stroke="#A9653A" strokeWidth="6" /><path className="d" d="M-6 12L-9 36M6 12L9 36M0 12V36" stroke="#B98A25" />
  </>
);

/** 성벽 돌 줄눈 */
const joints = (x1: number, x2: number) => {
  let d = '';
  for (let row = 0; row < 3; row++) {
    const y = 330 + row * 34;
    d += `M${x1} ${y + 34}H${x2}`;
    for (let x = x1 + (row % 2 ? 62 : 30); x < x2; x += 64) d += `M${x} ${y}V${y + 34}`;
  }
  return d;
};

export const FORT = (
  <>
    <path d="M0 432H1200V560H0Z" fill="#C9D98A" />
    <path className="d" d="M540 432H660L770 560H440Z" fill="#F1E2C0" stroke="none" />
    <path d="M0 314H444V436H0ZM756 314H1200V436H756Z" fill="#CFC7B4" />
    <path className="d" d={joints(0, 444) + joints(756, 1200)} stroke="#A9A294" fill="none" />
    <path d="M0 300H444V318H0ZM756 300H1200V318H756Z" fill="#4C5F6B" />
    <path d="M430 270H770V440H664V372A64 64 0 0 0 536 372V440H430Z" fill="#B9B09C" />
    <path className="d" d="M430 312H770M430 354H532M668 354H770M430 396H536M664 396H770M480 312V354M560 270V306M640 270V306M720 312V354M500 354V396M700 354V396M470 396V440M730 396V440M500 270V312M700 270V312" stroke="#8F8875" fill="none" />
    <path d="M462 190H738V272H462Z" fill="#F3E3C3" />
    <path className="d" d="M472 196V270M540 196V270M660 196V270M728 196V270" stroke="#A9412F" strokeWidth="13" />
    <path d="M450 262H750V276H450Z" fill="#4E9A7B" />
    <path d="M500 118H700V152H500Z" fill="#4E9A7B" />
    <path className="d" d="M530 122V150M565 122V150M600 122V150M635 122V150M670 122V150" stroke="#A9412F" strokeWidth="8" />
    <path d="M506 146H694Q726 172 782 176Q770 200 742 200H458Q430 200 418 176Q474 172 506 146Z" fill="#4C5F6B" />
    <path d="M526 62H674Q700 100 752 106Q742 126 716 126H484Q458 126 448 106Q500 100 526 62Z" fill="#4C5F6B" />
    <path className="d" d="M540 70L506 120M580 70L566 120M620 70L634 120M660 70L694 120M520 154L486 194M566 154L550 194M634 154L650 194M680 154L714 194" stroke="#7F929C" />
    <path className="d" d="M520 60H680" strokeWidth="11" />
    <path d="M84 440Q110 380 98 320Q74 290 40 268L48 258Q84 272 104 292Q108 250 132 214L144 220Q128 258 130 296Q160 266 208 260L212 272Q164 284 138 330Q136 390 168 440Q126 428 84 440Z" fill="#8A6A4A" />
    <path className="d" d="M112 420Q124 380 116 336" fill="none" stroke="#5E452D" />
    <g transform="translate(712 556) scale(.64)">
      <Woman coat="#F5C93B" skirt="#5FA3BF" />
      {limb(22, -98, 40, -70, 14, '#F5C93B')}{hand(42, -66)}{limb(-22, -98, -46, -128, 14, '#F5C93B')}{hand(-50, -134)}
      <path className="d" d="M-46-126L-64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M-59-168l-9 4q-6-12-2-28q12 10 11 24z" fill={INK} />
      {head(0, -130, PARTED)}
    </g>
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const FOUR: Piece[] = [
  {
    char: '北', mark: [345, 236],
    art: (
      <>
        <path d="M226 300Q262 232 296 176Q318 132 340 112Q366 136 388 180Q412 236 430 268V300Z" fill="#7FA3B5" />
        <path d="M274 212Q300 152 340 112Q376 146 396 196L380 186L362 206L342 184L322 208L302 190Z" fill="#FFFFFF" />
        <path className="d" d="M300 250l12 20M372 236l12 24M334 256l8 18" stroke="#5B7F92" />
      </>
    ),
  },
  {
    char: '東', mark: [1050, 266],
    art: (
      <g transform="translate(-20 0)">
        <path d="M1002 300A68 68 0 0 1 1138 300Z" fill="#E4572E" />
        <path d="M984 262L948 246L952 238L990 252ZM1014 220L992 188L1000 184L1024 214ZM1064 204V166H1076V204ZM1126 220L1148 188L1140 184L1116 214ZM1156 262L1192 246L1188 238L1150 252Z" fill="#F5C93B" />
      </g>
    ),
  },
  { char: '南', mark: [908, 96], art: <><g transform="translate(850 150)">{swallow}</g><g transform="translate(920 92) scale(1.150)">{swallow}</g><g transform="translate(1016 66)">{swallow}</g></> },
  {
    char: '中', mark: [600, 232],
    art: (
      <>
        <path d="M566 262L578 246H622L634 262Z" fill="#7A4A2A" />
        <circle cx="600" cy="228" r="33" fill="#D8432B" /><circle cx="600" cy="228" r="25" fill="#FFFDF3" />
        <path className="d" d="M600 214a7 7 0 0 1 0 14a7 7 0 0 0 0 14a14 14 0 0 1 0-28z" fill="#2F6F8F" /><path className="d" d="M600 214a7 7 0 0 1 0 14a7 7 0 0 0 0 14a14 14 0 0 0 0-28z" fill="#E4572E" />
      </>
    ),
  },
  {
    char: '門', mark: [600, 392],
    art: (
      <>
        <path d="M538 440V372A62 62 0 0 1 662 372V440Z" fill="#FFF1C4" />
        <path className="d" d="M540 410Q570 384 600 402T660 398V438H540Z" fill="#8CC9A6" stroke="none" /><path className="d" d="M582 438Q596 414 602 402Q612 418 624 438Z" fill="#F1E2C0" stroke="none" />
        <path d="M538 440V372Q540 346 554 330L566 342V452ZM662 440V372Q660 346 646 330L634 342V452Z" fill="#A9412F" />
        <path className="d" d="M546 368h.1M556 372h.1M546 396h.1M556 402h.1M546 424h.1M556 430h.1M654 368h.1M644 372h.1M654 396h.1M644 402h.1M654 424h.1M644 430h.1" stroke="#F5C93B" strokeWidth="7" />
      </>
    ),
  },
  {
    char: '靑', mark: [1010, 350],
    art: (
      <g transform="translate(-14 0)">
        <path d="M960 384L948 422L966 416L978 426L984 384ZM1088 338L1076 372L1094 366L1106 376L1110 334Z" fill="#2F7F9F" />
        <path d={ribbon(48, spine)} fill="#4FA8B8" />
        <path className="d" d={Array.from({ length: 13 }, (_, i) => { const [x, y] = spine(0.2 + i * 0.056); return `M${x.toFixed(1)} ${(y - 9).toFixed(1)}q-8 9 0 18`; }).join('')} fill="none" stroke="#1F5570" />
        <path d="M1160 350L1192 330L1184 352L1196 370L1164 366Z" fill="#F5C93B" />
        <path d="M884 306Q904 296 912 276Q922 300 914 318Q930 320 938 312Q934 336 912 346Q904 360 890 362Z" fill="#F5C93B" />
        <path d="M876 300L886 268L896 272L894 304ZM856 298L854 268L864 266L872 300Z" fill="#E9B43C" />
        <path d="M900 324Q900 296 868 294Q850 296 846 312Q814 310 810 326Q808 346 834 350Q872 362 892 348Q900 340 900 324Z" fill="#4FA8B8" />
        <path className="d" d="M818 340Q842 346 862 336M822 322h.1" fill="none" /><path className="d" d="M818 330Q800 340 794 326M822 346Q808 364 796 354" fill="none" stroke="#1F5570" />
        <circle className="d" cx="864" cy="314" r="8" fill="#fff" /><circle className="d" cx="862" cy="315" r="3" fill={INK} />
      </g>
    ),
  },
  { char: '萬', mark: [86, 236], art: <path d="M20 292Q-6 268 16 242Q8 206 46 200Q60 168 96 178Q128 158 152 184Q190 176 204 206Q246 210 242 244Q262 276 226 292Q208 312 176 298Q150 318 124 300Q96 318 70 300Q42 314 20 292Z" fill="#6FB34F" /> },
  {
    char: '西', mark: [196, 250],
    art: (
      <>
        <g transform="translate(192 214) scale(-1 1)">{bird}</g><g transform="translate(292 72) rotate(10)">{bird}</g>
        <path d="M150 226Q192 218 236 226Q232 254 212 264Q190 270 172 264Q154 252 150 226Z" fill="#B9793F" />
        <path className="d" d="M160 236L186 242M182 232L212 240M176 254L204 252M206 250L226 238" stroke="#E3BD6B" />
      </>
    ),
  },
  {
    char: '白', mark: [318, 490],
    art: (
      <>
        <path d="M386 478Q432 482 426 444Q424 424 440 420Q452 440 444 468Q434 502 388 500Z" fill="#FFFFFF" />
        <path d="M262 470Q320 446 384 464Q408 478 402 544H372L368 516H300L296 544H266L258 510Z" fill="#FFFFFF" />
        <path d="M206 432Q204 408 222 412L234 420Q250 414 266 420L278 412Q296 408 294 432Q304 456 292 476Q276 496 250 496T208 476Q196 456 206 432Z" fill="#FFFFFF" />
        <path className="d" d="M250 418V434M238 420V430M262 420V430M202 458l14 4M204 474l13-2M298 458l-14 4M296 474l-13-2M322 458l-4 26M346 456l-2 28M370 462v24M430 446l14 2M428 468l15 4M268 532h22M374 532h24" stroke={INK} strokeWidth="5" />
        <circle className="d" cx="234" cy="450" r="4" fill={INK} /><circle className="d" cx="266" cy="450" r="4" fill={INK} />
        <path className="d" d="M243 461H257L250 469Z" fill="#D98BA0" /><path className="d" d="M250 469v5M238 474q6 7 12 0q6 7 12 0" fill="none" />
      </>
    ),
  },
  {
    char: '年', mark: [880, 500],
    art: (
      <>
        <g transform="translate(1000 510)">{sheaf}</g><g transform="translate(1066 494)">{sheaf}</g><g transform="translate(1132 512)">{sheaf}</g>
        <g transform="translate(880 552) scale(.8)">
          <g transform="translate(26 -128) rotate(24) scale(1.250)">{sheaf}</g>
          <Man coat="#8CC9A6" pants="#8A7560" />
          {limb(-24, -98, -34, -68, 14, '#8CC9A6')}{hand(-35, -62)}{limb(24, -98, 34, -78, 14, '#8CC9A6')}{hand(30, -72)}
          {head(0, -130, SHORT)}
        </g>
      </>
    ),
  },
];
