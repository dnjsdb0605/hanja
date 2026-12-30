// 30폭 그림. 대궐 앞마당에서 잔치가 열려요. 길에서 만난 이들이 모두 와 있어요.
import type { Piece } from './piece.ts';
import { PARTED, SHORT, SKIN, TOPKNOT, head, limb, man, woman } from './people.tsx';

export const FEAST = (
  <>
    <path d="M0 220Q200 110 440 200Q640 120 860 196Q1040 130 1200 190V330H0Z" fill="#BFD6C6" />
    <path d="M0 256H1200V330H0Z" fill="#CFC7B4" /><path d="M0 246H1200V262H0Z" fill="#4C5F6B" /><path d="M0 326H1200V560H0Z" fill="#EADFBD" />
    <path className="d" d="M0 392H1200M0 470H1200M160 326L120 392M1040 326L1080 392M90 392L40 470M1110 392L1160 470" stroke="#D3C08D" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const THIRTY: Piece[] = [
  {
    char: '京', mark: [150, 200],
    art: <><path d="M30 246H270V342H30Z" fill="#CFC7B4" /><path d="M116 342V296Q116 270 150 270T184 296V342Z" fill="#7A4A2A" /><path className="d" d="M150 272V342M48 270H84M216 270H252M42 306H90M210 306H258" /><path d="M66 196H234V246H66Z" fill="#A6402F" /><path className="d" d="M108 196V246M150 196V246M192 196V246" stroke="#F5C93B" strokeWidth="4" /><path d="M20 204Q54 186 66 156H234Q246 186 280 204Q150 186 20 204Z" fill="#4C5F6B" /><path d="M94 124H206V156H94Z" fill="#A6402F" /><path d="M52 132Q84 116 94 86H206Q216 116 248 132Q150 116 52 132Z" fill="#4C5F6B" /></>,
  },
  {
    char: '堂', mark: [600, 150],
    art: <><path d="M370 306H830V336H370Z" fill="#CFC7B4" /><path d="M400 160H800V306H400Z" fill="#FFF1D2" /><path d="M400 160H418V306H400ZM526 160H544V306H526ZM656 160H674V306H656ZM782 160H800V306H782Z" fill="#A6402F" /><path className="d" d="M436 206H510V306M436 206V306M473 206V306M692 206H766V306M692 206V306M729 206V306M436 250H510M692 250H766" fill="none" stroke="#B9793F" strokeWidth="4" /><path d="M310 172Q390 136 420 46H780Q810 136 890 172Q600 138 310 172Z" fill="#4C5F6B" /><path className="d" d="M480 62L456 136M600 62V132M720 62L744 136" stroke="#8C9FA8" /><path d="M556 146H644V186H556Z" fill="#2F6F8F" /><path className="d" d="M572 166H628" stroke="#F5C93B" strokeWidth="7" strokeDasharray="14 10" /></>,
  },
  {
    char: '由', mark: [1000, 90],
    art: <><path d="M966 46L1036 60L1022 134L952 120Z" fill="#FFFDF4" /><path className="d" d="M962 66L1032 80L1036 60L966 46Z" fill="#D8432B" /><path className="d" d="M956 100L1026 114L1022 134L952 120Z" fill="#5FA3BF" /><circle cx="994" cy="90" r="13" fill="#F5C93B" /><path d="M986 128Q1010 180 1060 200T1112 268" fill="none" /><path d="M954 122Q930 140 938 160T916 190M1020 136Q1016 160 1030 172" fill="none" stroke="#D8432B" strokeWidth="5" /></>,
  },
  {
    char: '式', mark: [600, 370],
    art: <><path d="M552 336H648L690 560H510Z" fill="#D8432B" /><path className="d" d="M564 336L530 560M636 336L670 560" stroke="#F5C93B" strokeWidth="5" />{[[500, '#6FB34F'], [700, '#5FA3BF']].map(([x, f]) => <g key={x}><path d={`M${x} 404V206`} stroke="#8A5A34" strokeWidth="7" /><path d={`M${+x + 3} 212H${+x + (x === 500 ? -52 : 52)}V286L${+x + (x === 500 ? -26 : 26)} 270L${x} 286Z`} fill={`${f}`} /></g>)}</>,
  },
  {
    char: '號', mark: [330, 330],
    art: <>{man(340, 416, 0.85, '#F5C93B', '#4C5F6B', TOPKNOT, [-46, -118], [-30, -112])}<path d="M318 298L262 280V296L318 304Z" fill="#E9B43C" /><path d="M264 278L232 260V318L264 298Z" fill="#F5C93B" /><circle className="d" cx="302" cy="308" r="7" fill={SKIN} /><path className="d" d="M218 276Q208 290 218 304M204 266Q190 290 204 314" fill="none" stroke="#5FA3BF" strokeWidth="5" /></>,
  },
  {
    char: '對', mark: [850, 350],
    art: <>{man(812, 428, 0.78, '#8E4A8B', '#F4EFDF', SHORT, [-32, -62], [38, -84])}{woman(916, 428, 0.78, '#F5C93B', '#D8432B', [-38, -84], [32, -66])}<path d="M826 262H880V288H862L854 298L848 288H826Z" fill="#FFFDF4" /><path className="d" d="M836 275H870" stroke="#5FA3BF" strokeWidth="5" strokeDasharray="6 9" /></>,
  },
  {
    char: '英', mark: [1100, 370],
    art: <><path d="M1050 398H1156L1144 446H1062Z" fill="#5FA3BF" />{[[1066, 366, '#D98BA0'], [1104, 346, '#D8432B'], [1142, 366, '#F5C93B']].map(([x, y, f]) => <g key={x}><path d={`M${x} ${y}L1104 398`} stroke="#6FB34F" strokeWidth="5" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={+x + Math.sin((a * Math.PI) / 180) * 13} cy={+y - Math.cos((a * Math.PI) / 180) * 13} r="10" fill={`${f}`} />)}<circle className="d" cx={x} cy={y} r="8" fill="#FFFDF4" /></g>)}</>,
  },
  {
    char: '會', mark: [240, 480],
    art: <>{[[110, '#D8432B', TOPKNOT], [180, '#6FB34F', PARTED], [250, '#5FA3BF', SHORT], [320, '#D98BA0', PARTED], [390, '#E4822E', TOPKNOT]].map(([x, f, h]) => <g key={x} transform={`translate(${x} 510)`}><path d="M-30 0Q-30-50 0-52T30 0Z" fill={`${f}`} />{head(0, -70, `${h}`)}</g>)}<path d="M60 490H440L456 518H44ZM76 518V552M424 518V552" fill="#B9793F" />{[[120, '#D98BA0'], [190, '#F5C93B'], [250, '#6FB34F'], [310, '#D8432B'], [380, '#F5C93B']].map(([x, f]) => <g className="d" key={x}><circle cx={x} cy="490" r="11" fill={`${f}`} /><path d={`M${+x - 20} 494H${+x + 20}L${+x + 12} 506H${+x - 12}Z`} fill="#FFFDF4" /></g>)}</>,
  },
  {
    char: '班', mark: [770, 480],
    art: <>{woman(746, 550, 0.85, '#6FB34F', '#2F6F8F', [-34, -66], [52, -76])}<path d="M776 480H820L812 492H784Z" fill="#FFFDF4" /><circle cx="790" cy="473" r="8" fill="#D98BA0" /><circle cx="806" cy="473" r="8" fill="#F5C93B" />{man(858, 550, 0.6, '#E4822E', '#4C5F6B', SHORT, [-48, -104], [36, -62])}</>,
  },
  {
    char: '定', mark: [1050, 510],
    art: <>{[['#D8432B', 960], ['#F5C93B', 1050], ['#5FA3BF', 1140]].map(([f, x]) => <g key={x}><path d={`M${+x - 38} 520Q${x} 510 ${+x + 38} 520V540Q${x} 550 ${+x - 38} 540Z`} fill={`${f}`} /><path d={`M${+x - 16} 478H${+x + 16}V512H${+x - 16}Z`} fill="#FFFDF4" /><path className="d" d={`M${+x - 8} 495l6 7 11-14`} fill="none" stroke="#6FB34F" strokeWidth="5" /></g>)}{limb(916, 548, 1184, 548, 6, '#C0935A')}</>,
  },
];
