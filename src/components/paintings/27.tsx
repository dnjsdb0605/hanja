// 27폭 그림. 커다란 지도를 펼쳐 놓고 산과 고을을 다시 그려요.
import type { Piece } from './piece.ts';
import { INK, SHORT, TOPKNOT, limb, man } from './people.tsx';

export const MAPTABLE = (
  <>
    <path d="M0 0H1200V560H0Z" fill="#D9B27C" /><path className="d" d="M0 120H1200M0 260H1200M0 400H1200" stroke="#C0935A" />
    <path d="M70 40Q340 20 600 36T1130 34Q1142 200 1130 420Q860 436 600 424T70 428Q56 240 70 40Z" fill="#FBF1D3" />
    <path className="d" d="M92 62Q340 44 600 58T1108 56Q1118 200 1108 398Q860 414 600 402T92 406Q80 240 92 62Z" fill="none" stroke="#D3B877" />
  </>
);

const house = (x: number, y: number, s: number, roof: string) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-24-30H24V0H-24Z" fill="#FFFDF4" /><path d="M-34-26Q-26-30-20-50H20Q26-30 34-26Z" fill={roof} /><path className="d" d="M-7-18H7V0H-7Z" fill="#7A4A2A" /></g>;

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYSEVEN: Piece[] = [
  {
    char: '圖', mark: [250, 160],
    art: <><path d="M400 62Q372 120 408 170T392 290T420 404" fill="none" stroke="#5FA3BF" strokeWidth="16" /><path d="M110 210L170 96L214 170L262 80L336 210Z" fill="#6FB34F" /><path className="d" d="M152 130L170 96L186 124L172 132ZM242 116L262 80L284 116L262 126Z" fill="#FFFDF4" /></>,
  },
  {
    char: '區', mark: [900, 130],
    art: <><path d="M760 74Q830 66 900 72L904 136L764 142Z" fill="#E9A9B9" /><path d="M900 72Q1000 62 1086 72L1090 134L904 136Z" fill="#F5C93B" /><path d="M764 142L904 136L908 206Q830 214 758 204Z" fill="#8CC4DA" /><path d="M904 136L1090 134Q1092 180 1088 206Q1000 212 908 206Z" fill="#A9CF86" /></>,
  },
  {
    char: '界', mark: [600, 90],
    art: <><path d="M700 66Q640 110 668 170T610 260T640 330T600 402" fill="none" stroke="#D8432B" strokeWidth="7" strokeDasharray="18 14" />{[[668, 170], [610, 262]].map(([x, y]) => <path key={x} d={`M${x - 13} ${y + 16}V${y - 14}Q${x} ${y - 30} ${x + 13} ${y - 14}V${y + 16}Z`} fill="#CFC7B4" />)}</>,
  },
  {
    char: '郡', mark: [520, 160],
    art: <>{house(478, 156, 0.9, '#B9793F')}{house(560, 166, 0.9, '#4C5F6B')}{house(520, 204, 1.05, '#B9793F')}<path d="M520 152V96" strokeWidth="4" /><path d="M520 97L554 107L520 118Z" fill="#D8432B" /></>,
  },
  {
    char: '角', mark: [230, 320],
    art: <><path d="M150 378V340M170 378V342M232 378V342M250 378V340" stroke="#8A5A34" strokeWidth="8" /><path d="M140 340Q136 304 174 304H232L252 270L276 276L262 304Q266 344 240 348H156Q142 350 140 340Z" fill="#D9A567" /><path d="M250 274Q254 246 276 246Q306 254 306 264T282 278Q262 284 250 274Z" fill="#D9A567" /><path d="M264 248Q250 226 258 202M256 226L240 218M278 246Q286 226 304 214M286 230L304 236" fill="none" stroke="#8A5A34" strokeWidth="6" /><path className="d" d="M280 260v2M302 262v1" strokeWidth="5" /><path className="d" d="M170 320v1M190 330v1M208 318v1" stroke="#FFFDF4" strokeWidth="6" /></>,
  },
  {
    char: '各', mark: [860, 310],
    art: <>{[['#D8432B', 790], ['#F5C93B', 880], ['#5FA3BF', 970]].map(([f, x]) => <g key={x}><path d={`M${+x + 24} 312V232`} strokeWidth="4" /><path d={+x === 790 ? 'M814 232H852V258H814Z' : +x === 880 ? 'M904 232L944 246L904 260Z' : 'M994 232H1032L1022 245L1032 258H994Z'} fill={`${f}`} />{man(+x, 388, 0.7, `${f}`, '#4C5F6B', +x === 880 ? TOPKNOT : SHORT, [-36, -62], [35, -106])}</g>)}</>,
  },
  {
    char: '部', mark: [510, 320],
    art: <><path d="M456 262H494Q486 240 508 240T524 262H566V300Q590 292 590 312T566 328V366H456Z" fill="#8CC4DA" /><path className="d" d="M476 344L502 304L518 326L532 310L550 344Z" fill="#6FB34F" /></>,
  },
  {
    char: '計', mark: [610, 494],
    art: <><path d="M500 446H720V544H500Z" fill="#7A4A2A" /><path d="M512 456H708V534H512Z" fill="#F6E3BE" /><path d="M512 482H708" strokeWidth="4" />{[534, 565, 596, 627, 658, 688].map((x, i) => <g key={x}><path d={`M${x} 456V534`} />{[468, i % 2 ? 494 : 506, i % 3 ? 522 : 494].filter((y, k, a) => a.indexOf(y) === k).map((y) => <ellipse key={y} cx={x} cy={y} rx="12" ry="7" fill={y === 468 ? '#D8432B' : '#F5C93B'} />)}</g>)}</>,
  },
  {
    char: '度', mark: [930, 470],
    art: <><path d="M800 500A90 90 0 0 1 980 500Z" fill="#BFE0EC" /><path className="d" d="M854 500A36 36 0 0 1 926 500Z" fill="#FBF1D3" /><path className="d" d="M890 410V424M826 436L836 446M954 436L944 446" strokeWidth="4" /><path d="M780 512H1130V544H780Z" fill="#F5C93B" /><path className="d" d={Array.from({ length: 17 }, (_, i) => `M${800 + i * 20} 512v${i % 5 ? 10 : 18}`).join('')} strokeWidth="3" /></>,
  },
  {
    char: '畫', mark: [330, 460],
    art: <>{man(300, 548, 1, '#8E4A8B', '#F4EFDF', TOPKNOT, [-40, -60], [56, -120])}{limb(346, 446, 398, 386, 9, '#B9793F')}<path d="M392 378L408 392Q414 372 420 362Q402 364 392 378Z" fill={INK} /><path d="M196 520H252L246 546H202Z" fill="#5FA3BF" /></>,
  },
];
