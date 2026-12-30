// 26폭 그림. 해 질 무렵 친척집에 닿았어요. 마루에는 가족이, 마당에는 반가운 사람들이 있어요.
import type { Piece } from './piece.ts';
import { INK, PARTED, SHORT, SKIN, TOPKNOT, head, limb, man, woman } from './people.tsx';

const WHITE = '#E8E8E2';
const BEARD = <path className="d" d="M-13 8Q0 2 13 8Q12 26 0 32Q-12 26-13 8Z" fill="#FFFDF4" />;

export const KINHOUSE = (
  <>
    <path d="M0 300Q160 200 360 270Q640 180 900 262Q1060 214 1200 270V400H0Z" fill="#BFD6C6" /><path d="M0 390H1200V560H0Z" fill="#E6D8B0" />
    <path d="M150 130H1050V350H150Z" fill="#FFF6DF" /><path d="M150 130H172V350H150ZM440 130H462V350H440ZM738 130H760V350H738ZM1028 130H1050V350H1028Z" fill="#8A5A34" />
    <path d="M70 150Q150 116 210 30H990Q1050 116 1130 150Q600 118 70 150Z" fill="#5E6B52" /><path className="d" d="M270 46L236 122M430 46L412 114M600 46V112M770 46L788 114M930 46L964 122" stroke="#97A58A" />
    <path d="M120 346H1080V376H120Z" fill="#B9793F" /><path d="M120 376H1080V404H120Z" fill="#A9A294" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYSIX: Piece[] = [
  {
    char: '代', mark: [310, 226],
    art: <><path d="M210 152H410V164H210ZM210 290H410V302H210Z" fill="#7A4A2A" /><path d="M220 164H400V290H220Z" fill="#FFFDF4" /><path className="d" d="M310 200V228M264 244V228H356V244" fill="none" stroke="#8A5A34" strokeWidth="5" /><g transform="translate(310 190) scale(.8)">{head(0, 0, SHORT)}</g><g transform="translate(264 260) scale(.8)">{head(0, 0, TOPKNOT)}</g><g transform="translate(356 260) scale(.8)">{head(0, 0, PARTED)}</g></>,
  },
  {
    char: '例', mark: [894, 204],
    art: <g transform="translate(107 20) scale(.88)"><path d="M794 156H1000V266H794Z" fill="#FFFDF4" /><path d="M794 156H1000V168H794Z" fill="#6FB34F" /><g className="d"><circle cx="826" cy="196" r="9" fill={SKIN} /><path d="M818 206H834L838 250H814Z" fill="#5FA3BF" /><path d="M852 226H872M864 218L873 226L864 234M922 226H942M934 218L943 226L934 234" fill="none" stroke="#E4822E" strokeWidth="4" /><circle cx="888" cy="214" r="9" fill={SKIN} /><path d="M890 224L914 222L910 250H884Z" fill="#5FA3BF" /><circle cx="958" cy="240" r="9" fill={SKIN} /><path d="M964 250Q964 226 984 228T992 250Z" fill="#5FA3BF" /></g></g>,
  },
  {
    char: '古', mark: [218, 326],
    art: <><path d="M196 292H238V302Q262 310 256 330Q252 346 240 346H194Q182 346 178 330Q172 310 196 302Z" fill="#C98A55" /><path d="M192 286H242V296H192Z" fill="#B9793F" /><path className="d" d="M180 320Q217 330 254 320" fill="none" stroke="#7A4A2A" strokeWidth="4" /><path className="d" d="M236 300L228 312L238 318L230 330" fill="none" /></>,
  },
  {
    char: '族', mark: [600, 280],
    art: <>{[[520, '#5FA3BF', TOPKNOT, 1], [600, '#F5C93B', SHORT, 0.72], [680, '#D98BA0', PARTED, 1]].map(([x, f, h, s]) => <g key={`${x}`} transform={`translate(${x} 346) scale(${s})`}><path d="M-46 0Q-44-20-26-24Q-28-66 0-68T26-24Q44-20 46 0Z" fill={`${f}`} /><path className="d" d="M-9-64L2-50L10-64M2-50L6-30" fill="none" stroke="#F6EEDC" strokeWidth="4" />{limb(-20, -48, -4, -22, 12, `${f}`)}{limb(20, -48, 6, -22, 12, `${f}`)}{head(0, -88, `${h}`)}</g>)}</>,
  },
  {
    char: '者', mark: [910, 320],
    art: <g transform="translate(910 346) scale(.84)"><path d="M-46 0Q-44-20-26-24Q-28-66 0-68T26-24Q44-20 46 0Z" fill="#8E4A8B" />{head(0, -84, SHORT)}<path d="M-34-46Q-16-52 0-42Q16-52 34-46V-16Q16-22 0-12Q-16-22-34-16Z" fill="#FFFDF4" /><path d="M0-42V-12" /></g>,
  },
  {
    char: '親', mark: [150, 450],
    art: <>{woman(140, 536, 0.95, '#D98BA0', '#8E4A8B', [-52, -128], [54, -128])}<path className="d" d="M206 398L214 388M218 412L230 408" stroke="#E4822E" strokeWidth="4" /></>,
  },
  {
    char: '禮', mark: [420, 498],
    art: <><path d="M320 514H530L544 540H306Z" fill="#D8432B" /><path className="d" d="M336 520H516M328 533H526" stroke="#F5C93B" strokeWidth="3" /><path d="M400 524Q396 462 440 458T500 524Z" fill="#6FB34F" /><path d="M462 524Q464 490 500 496T526 524Z" fill="#2F6F8F" />{limb(414, 492, 356, 518, 16, '#6FB34F')}<circle className="d" cx="350" cy="519" r="9" fill={SKIN} /><g transform="translate(392 486) rotate(-34)">{head(0, 0, TOPKNOT)}</g></>,
  },
  {
    char: '孫', mark: [650, 450],
    art: <><g transform="translate(650 536)">{limb(-22, -98, -40, -56, 14, '#8CC4DA')}<path d="M-24-62L-29-6H-5L0-38L5-6H29L24-62Z" fill="#F4EFDF" /><path d="M-25-106Q0-116 25-106L31-54H-31Z" fill="#8CC4DA" /><path className="d" d="M-34-3h26M8-3h26" stroke={INK} strokeWidth="9" />{limb(22, -98, 44, -58, 14, '#8CC4DA')}{head(0, -130, SHORT)}<g transform="translate(0 -130)">{BEARD}</g></g>{man(722, 536, 0.62, '#F5C93B', '#2F6F8F', SHORT, [-42, -92])}</>,
  },
  {
    char: '愛', mark: [840, 420],
    art: <>{woman(840, 536, 0.92, '#FFFDF4', '#6FB34F', [-10, -78], [12, -78])}<g transform="translate(840 416) scale(.92)"><path className="d" d="M-22 0Q-24-24 0-24T22 0Q12-6 0-17Q-12-6-22 0Z" fill={WHITE} /></g>{[[798, 392, 1], [886, 380, 1.3]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0 14Q-18 2-14-9Q-7-17 0-7Q7-17 14-9Q18 2 0 14Z" fill="#D8432B" />)}</>,
  },
  {
    char: '使', mark: [1060, 450],
    art: <>{man(1050, 536, 0.95, '#E4822E', '#2F6F8F', TOPKNOT, [-60, -74], [-52, -66])}<path d="M936 456H1012V466H936ZM946 466V484M1002 466V484" fill="#7A4A2A" /><path d="M944 456Q946 438 958 438T972 456Z" fill="#D98BA0" /><path d="M974 456Q976 438 988 438T1004 456Z" fill="#6FB34F" /></>,
  },
];
