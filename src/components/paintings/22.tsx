// 22폭 그림. 하얗게 바랜 비단 가게에 빛깔이 돌아와요.
import type { Piece } from './piece.ts';
import { TOPKNOT, man, woman } from './people.tsx';

export const SILK = (
  <>
    <path d="M0 250Q200 170 420 240T860 236T1200 230V400H0Z" fill="#BFD6C6" /><path d="M0 390H1200V560H0Z" fill="#EBD9AE" />
    <path d="M180 84H1020V400H180Z" fill="#F3E3C3" /><path className="d" d="M180 120H198V400H180ZM460 120H476V400H460ZM730 120H746V400H730ZM1002 120H1020V400H1002Z" fill="#7A4A2A" />
    <path d="M110 132Q170 40 230 26H970Q1030 40 1090 132Q600 84 110 132Z" fill="#4C5F6B" /><path className="d" d="M300 34L270 104M420 34L404 92M540 34L534 88M660 34L666 88M780 34L796 92M900 34L930 104" stroke="#8CA3AE" />
    <path d="M160 394H1040V414H160Z" fill="#A9A294" />
  </>
);

const spool = (x: number, y: number, fill: string) => <g key={x}><path d={`M${x} ${y}h30v7h-30ZM${x} ${y + 37}h30v7h-30Z`} fill="#B9793F" /><path d={`M${x + 4} ${y + 7}h22v30h-22Z`} fill={fill} /><path className="d" d={`M${x + 4} ${y + 17}l22-4M${x + 4} ${y + 27}l22-4`} strokeWidth="2" /></g>;

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTYTWO: Piece[] = [
  {
    char: '黃', mark: [330, 220],
    art: <><path d="M210 146H450V158H210Z" fill="#7A4A2A" /><path d="M226 152H434V340Q408 366 382 340T330 340T278 340T226 340Z" fill="#F5C93B" /><path className="d" d="M268 160V336M312 160V338M356 160V338M398 160V336" stroke="#D9A21E" strokeWidth="5" /></>,
  },
  {
    char: '形', mark: [600, 176],
    art: <><path d="M500 140H706V146H500Z" fill="#7A4A2A" /><path d="M536 156L502 198L514 208L530 190V212H566V190L582 208L594 198L560 156L548 168Z" fill="#FFFDF4" /><path d="M622 156H664L684 224H602Z" fill="#8CC4DA" /><circle cx="694" cy="172" r="14" fill="#6FB34F" /><path className="d" d="M548 146V166M643 146V156M694 146V158" /></>,
  },
  {
    char: '銀', mark: [870, 186],
    art: (
      <>
        <path d="M770 150H978V226H770Z" fill="#8E4A8B" /><path d="M790 176L884 166L886 174L792 186Z" fill="#E4EAEC" /><circle cx="790" cy="181" r="11" fill="#E4EAEC" /><circle cx="924" cy="186" r="19" fill="#E4EAEC" /><circle cx="924" cy="186" r="10" fill="#8E4A8B" /><circle cx="952" cy="198" r="17" fill="#E4EAEC" /><circle cx="952" cy="198" r="9" fill="#8E4A8B" /><path className="d" d="M824 202v14M817 209h14M900 208v10M895 213h10" stroke="#fff" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '線', mark: [600, 340],
    art: <><path d="M492 372H714V384H492Z" fill="#B9793F" />{[['#D8432B', 506], ['#F5C93B', 548], ['#6FB34F', 590], ['#5FA3BF', 632], ['#8E4A8B', 674]].map(([f, x]) => spool(+x, 328, f as string))}<path d="M534 356Q560 400 620 392T700 430" fill="none" stroke="#D8432B" strokeWidth="4" /></>,
  },
  {
    char: '服', mark: [874, 320],
    art: <><path d="M868 366H880V412H868ZM846 406H902V416H846Z" fill="#7A4A2A" /><path d="M850 250L806 298L824 314L844 288V298H904V288L924 314L942 298L898 250L874 268Z" fill="#6FB34F" /><path d="M846 296H902L930 380H818Z" fill="#D8432B" /><path className="d" d="M850 250L874 278L898 250" fill="none" stroke="#FFFDF4" strokeWidth="6" /><path className="d" d="M860 300L850 378M874 300V379M888 300L898 378M874 276Q864 296 868 322" fill="none" /></>,
  },
  {
    char: '衣', mark: [90, 320],
    art: <><path d="M20 238H28V470H20ZM156 238H164V470H156Z" fill="#8A5A34" /><path d="M22 246Q92 266 160 246" fill="none" /><path d="M72 258L34 304L50 320L66 300V324H118V300L134 320L150 304L112 258L92 276Z" fill="#D98BA0" /><path className="d" d="M72 258L92 294L112 258" fill="none" stroke="#FFFDF4" strokeWidth="7" /><path className="d" d="M92 294Q80 316 88 350M92 294Q104 312 98 342" fill="none" stroke="#D8432B" strokeWidth="5" /></>,
  },
  {
    char: '表', mark: [1110, 440],
    art: <><path d="M1050 482H1176V498H1050ZM1064 498V524M1162 498V524" fill="#B9793F" /><path d="M1066 482V446Q1112 430 1162 446V482Z" fill="#D8432B" /><path d="M1066 446Q1112 430 1162 446L1140 462L1108 452Z" fill="#FFFDF4" /><path d="M1110 446Q1088 430 1096 418T1112 440Q1122 412 1132 422T1110 446Z" fill="#F5C93B" /></>,
  },
  {
    char: '用', mark: [390, 500],
    art: (
      <>
        <path d="M300 494H480V510H300ZM314 510V538M466 510V538" fill="#B9793F" /><path d="M316 478H410V490H316Z" fill="#E3BF6A" /><path className="d" d="M332 478v6M350 478v6M368 478v6M386 478v6" />
        <path d="M424 488L470 448L474 456L434 492Z" fill="#D5DDE0" /><path d="M424 466L476 484L472 492L420 478Z" fill="#D5DDE0" /><circle cx="420" cy="488" r="8" fill="none" stroke="#D8432B" strokeWidth="6" /><circle cx="414" cy="468" r="8" fill="none" stroke="#D8432B" strokeWidth="6" />
      </>
    ),
  },
  {
    char: '作', mark: [620, 480],
    art: <>{man(600, 548, 0.95, '#8CC4DA', '#F6EEDC', TOPKNOT, [-30, -76], [50, -84])}<path d="M562 466H668L676 512H556Z" fill="#F5C93B" /><path className="d" d="M574 480H656" stroke="#D8432B" strokeWidth="4" strokeDasharray="8 6" /><path className="d" d="M650 466L670 430" strokeWidth="4" /></>,
  },
  {
    char: '美', mark: [980, 470],
    art: <>{woman(960, 548, 1, '#D98BA0', '#8E4A8B', [-46, -74], [42, -116])}{[[978, 398], [990, 406], [976, 412]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="7" fill="#D8432B" />)}<circle className="d" cx="982" cy="405" r="4" fill="#F5C93B" /></>,
  },
];
