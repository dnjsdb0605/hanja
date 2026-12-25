// 9폭 그림. 뒤집혀 사라진 탑이 위, 안, 아래부터 차례로 돌아와요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, Woman, hand, head, limb } from './people.tsx';

/** 기와지붕. 처마 가운데가 (0, 0) */
const roof = (w: number, h: number, fill: string) => (
  <>
    <path d={`M${-w * 0.62} ${-h}H${w * 0.62}Q${w * 0.76} ${-h * 0.4} ${w + 14} ${-6}L${w} 10Q0 -6 ${-w} 10L${-w - 14} -6Q${-w * 0.76} ${-h * 0.4} ${-w * 0.62} ${-h}Z`} fill={fill} />
    <path className="d" d={[-0.4, -0.2, 0, 0.2, 0.4].map((k) => `M${w * k} ${-h + 4}L${w * k * 1.5} -6`).join('')} stroke="#8CA3AE" strokeWidth="2.500" />
  </>
);
/** 돌등. 발밑이 (0, 0) */
const lantern = (
  <>
    <path d="M-34 0H34L26-16H-26ZM-9-16H9V-74H-9ZM-28-74H28L22-90H-22Z" fill="#A9A294" /><path d="M-22-90H22V-132H-22Z" fill="#CFC7B4" />
    <path className="d" d="M-12-124H12V-98H-12Z" fill="#F5C93B" /><path className="d" d="M0-120Q9-110 0-101Q-9-110 0-120Z" fill="#E4572E" stroke="none" />
    <path d="M-40-130Q-22-136-16-152H16Q22-136 40-130Z" fill="#8F8875" /><circle cy="-158" r="8" fill="#A9A294" />
  </>
);
const bamboo = (h: number) => (
  <>
    <path d={`M-7 0V${-h}H7V0Z`} fill="#6FB34F" /><path className="d" d={[0.2, 0.4, 0.6, 0.8].map((k) => `M-8 ${-h * k}H8`).join('')} stroke="#2E6B54" />
    <path d={`M5 ${-h * 0.86}Q30 ${-h * 0.98} 44 ${-h * 0.84}Q26 ${-h * 0.78} 5 ${-h * 0.86}ZM-5 ${-h * 0.62}Q-32 ${-h * 0.74}-44 ${-h * 0.58}Q-24 ${-h * 0.54}-5 ${-h * 0.62}ZM0 ${-h}Q-26 ${-h - 22}-34 ${-h - 4}Q-20 ${-h + 8} 0 ${-h}Z`} fill="#4E9A7B" />
  </>
);

export const HILLS = (
  <>
    <path d="M0 330Q150 200 330 296Q480 210 600 280Q760 196 900 290Q1050 210 1200 300V430H0Z" fill="#BFD6C6" />
    <path d="M0 412Q300 394 600 402T1200 408V560H0Z" fill="#C9D98A" />
    <path className="d" d="M330 96q14-12 25 2q12-14 27-2M286 132q10-9 18 1q9-10 20-1" fill="none" strokeWidth="4" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const NINE: Piece[] = [
  {
    char: '後', mark: [176, 330],
    art: <>{[[44, 226], [92, 276], [140, 238], [212, 288], [262, 232], [936, 230], [990, 268], [1046, 224], [1100, 262], [1160, 226]].map(([x, h]) => <g key={x} transform={`translate(${x} 430)`}>{bamboo(h)}</g>)}</>,
  },
  {
    char: '平', mark: [160, 520],
    art: <><path d="M150 470H1050L1190 556H10Z" fill="#E6D3A8" /><path className="d" d="M110 498H1096M56 530H1150M330 470L262 556M510 470L482 556M690 470L718 556M870 470L938 556" stroke="#CBB27C" /></>,
  },
  {
    char: '下', mark: [600, 462],
    art: (
      <>
        <path d="M424 432H776V462H424ZM394 462H806V500H394Z" fill="#CFC7B4" /><path className="d" d="M480 432V462M720 432V462M460 462V500M740 462V500" stroke="#8F8875" />
        <path d="M548 432H652V452H660V474H668V500H532V474H540V452H548Z" fill="#A9A294" /><path className="d" d="M544 452H656M536 474H664" />
      </>
    ),
  },
  {
    char: '內', mark: [600, 374],
    art: (
      <>
        <path d="M478 318H722V432H478Z" fill="#F3E3C3" /><path d="M540 332H660V432H540Z" fill="#FFE59A" /><path className="d" d="M478 318H494V432H478ZM706 318H722V432H706ZM526 326H540V432H526ZM660 326H674V432H660Z" fill="#A9412F" />
        <path d="M600 332V350M582 350H618L626 392H574Z" fill="#E4572E" /><path className="d" d="M588 392v10M600 392v14M612 392v10M578 371H622" stroke="#F5C93B" strokeWidth="4" />
        <g transform="translate(600 322)">{roof(190, 40, '#4C5F6B')}</g>
      </>
    ),
  },
  {
    char: '間', mark: [600, 246],
    art: (
      <>
        <path d="M506 212H694V284H506Z" fill="#FFF1C4" /><path d="M506 212H522V284H506ZM562 212H576V284H562ZM624 212H638V284H624ZM678 212H694V284H678Z" fill="#A9412F" />
        <path className="d" d="M542 230v36M600 222v52M658 230v36" stroke="#F5C93B" strokeWidth="9" /><g transform="translate(600 216)">{roof(150, 38, '#4C5F6B')}</g>
      </>
    ),
  },
  {
    char: '上', mark: [600, 146],
    art: (
      <>
        <path d="M538 116H662V180H538Z" fill="#F3E3C3" /><path className="d" d="M538 116H552V180H538ZM648 116H662V180H648Z" fill="#A9412F" /><path className="d" d="M582 130H618V180H582Z" fill="#7A4A2A" />
        <g transform="translate(600 118)">{roof(110, 40, '#4C5F6B')}</g>
        <path d="M578 78H622L614 66H586ZM595 66V18H605V66Z" fill="#E9B43C" /><circle cx="600" cy="50" r="13" fill="#F5C93B" /><circle cx="600" cy="26" r="9" fill="#F5C93B" />
      </>
    ),
  },
  { char: '左', mark: [330, 440], art: <g transform="translate(330 502)">{lantern}</g> },
  { char: '右', mark: [870, 440], art: <g transform="translate(870 502)">{lantern}</g> },
  {
    char: '前', mark: [498, 520],
    art: (
      <g transform="translate(496 552) scale(.72)">
        <Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(-22, -98, -52, -116, 14, '#F5C93B')}{hand(-57, -120)}{limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}
        <path className="d" d="M46-126L64-172" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M59-168l9 4q6-12 2-28q-12 10-11 24z" fill={INK} />{head(0, -130, PARTED)}
      </g>
    ),
  },
  {
    char: '方', mark: [936, 118],
    art: (
      <>
        <path className="d" d="M936 172Q1010 300 1056 446" fill="none" strokeWidth="2" /><path d="M912 174L896 226L914 220L922 236L932 176ZM940 176L948 236L958 220L976 226L960 174Z" fill="#F5C93B" />
        <path d="M886 58H986V178H886Z" fill="#FFFDF3" /><path className="d" d="M886 58H986V84H886Z" fill="#D8432B" /><path className="d" d="M886 152H986V178H886Z" fill="#2F6F8F" /><circle className="d" cx="936" cy="118" r="18" fill="#F6EEDC" /><path className="d" d="M888 60L984 176M984 60L888 176" stroke="#B9793F" strokeWidth="2" />
        <g transform="translate(1086 546) scale(.78)"><Man coat="#8CC9A6" pants="#2F6F8F" />{limb(-24, -98, -36, -122, 14, '#8CC9A6')}{hand(-38, -128)}{limb(24, -98, 44, -76, 14, '#8CC9A6')}{hand(48, -72)}{head(0, -130, SHORT)}</g>
      </>
    ),
  },
];
