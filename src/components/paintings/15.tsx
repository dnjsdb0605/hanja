// 15폭 그림. 큰비가 그치고 두루마리의 온 마을이 되살아나요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, Woman, hand, head, limb } from './people.tsx';

const goose = (x: number, y: number) => <path key={x} d={`M${x} ${y}Q${x - 18} ${y - 20} ${x - 38} ${y - 12}Q${x - 18} ${y - 6} ${x - 4} ${y + 10}H${x + 8}Q${x + 20} ${y - 6} ${x + 38} ${y - 14}Q${x + 16} ${y - 20} ${x} ${y}Z`} fill="#4C5F6B" />;
const needles = (x: number, y: number, w: number) => <path key={y} d={`M${x - w} ${y}Q${x - w} ${y - 34} ${x - w * 0.4} ${y - 30}Q${x} ${y - 58} ${x + w * 0.4} ${y - 30}Q${x + w} ${y - 34} ${x + w} ${y}Q${x} ${y + 14} ${x - w} ${y}Z`} fill="#4E9A7B" />;

export const VILLAGE = (
  <>
    <path d="M0 304Q140 200 300 280Q460 196 620 276Q800 180 960 264Q1090 216 1200 250V400H0Z" fill="#BFD6C6" />
    <path d="M0 384Q300 360 600 368T1200 356V560H0Z" fill="#C9D98A" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const FIFTEEN: Piece[] = [
  {
    char: '不', mark: [700, 104],
    art: (
      <>
        {[['#D8432B', 250], ['#F5C93B', 224], ['#6FB34F', 198], ['#5FA3BF', 172]].map(([c, r]) => <path key={c} d={`M${700 - +r} 330A${r} ${r} 0 0 1 ${700 + +r} 330Z`} fill={c as string} />)}
        <path d="M554 330A146 146 0 0 1 846 330Z" fill="#F6EEDC" /><path className="d" d="M556 322Q620 250 700 258Q790 222 838 290L845 329H555Z" fill="#BFD6C6" stroke="none" />
      </>
    ),
  },
  {
    char: '空', mark: [300, 82],
    art: <><path d="M216 112Q196 76 238 68Q250 34 292 48Q328 26 346 60Q388 60 382 92Q382 114 352 112Z" fill="#FFFFFF" />{goose(180, 190)}{goose(240, 166)}{goose(300, 144)}{goose(362, 168)}</>,
  },
  {
    char: '電', mark: [1078, 92],
    art: <><path d="M1072 128L1038 184H1062L1048 232L1106 164H1080L1098 128Z" fill="#F5C93B" /><path d="M984 134Q956 98 1000 82Q1004 40 1052 52Q1086 20 1118 56Q1168 52 1168 94Q1186 134 1144 138H1004Z" fill="#7F8B92" /><path className="d" d="M1022 98q16-12 32 0M1096 94q16-12 32 0" fill="none" stroke="#DCE3EC" strokeWidth="4" /></>,
  },
  {
    char: '直', mark: [446, 246],
    art: <><path d="M436 250H456L464 426H428Z" fill="#9A4B33" /><path className="d" d="M440 340h10M446 370h10M438 400h12" stroke="#7A4A2A" strokeWidth="4" />{needles(446, 336, 70)}{needles(446, 290, 58)}{needles(446, 246, 44)}{needles(446, 206, 28)}</>,
  },
  {
    char: '安', mark: [196, 262],
    art: (
      <>
        <path d="M98 292H296V412H98Z" fill="#F3E3C3" /><path d="M62 300Q94 226 132 210H262Q302 226 332 300Q196 272 62 300Z" fill="#C9A24C" /><path className="d" d="M150 216L126 280M196 212V272M244 216L268 280" stroke="#97742E" />
        <path className="d" d="M122 316H176V412H122Z" fill="#7A4A2A" /><path className="d" d="M206 320H272V366H206Z" fill="#FFE59A" /><path className="d" d="M239 320V366M206 343H272" stroke="#7A4A2A" /><path d="M76 408H318V426H76Z" fill="#B9793F" />
        <path d="M206 408Q200 380 230 378Q272 376 276 408Z" fill="#E4822E" /><circle cx="212" cy="394" r="14" fill="#E4822E" /><path className="d" d="M202 386L200 372L211 380M214 380L224 372L223 387" fill="#E4822E" /><path className="d" d="M204 395q3 3 6 0M213 395q3 3 6 0M238 384v10M250 384v10" fill="none" strokeWidth="3" /><path className="d" d="M272 404Q292 404 288 388" fill="none" stroke="#E4822E" strokeWidth="8" />
      </>
    ),
  },
  {
    char: '全', mark: [652, 374],
    art: (
      <>
        <path className="d" d="M556 428V396H886V428Z" fill="#8CC4DA" stroke="none" /><path d="M530 416Q560 340 720 334T910 416L890 430H848Q836 382 798 382T750 430H698Q686 382 648 382T598 430H550Z" fill="#CFC7B4" /><path className="d" d="M606 364L616 386M668 344L664 380M724 336V378M782 342L786 380M838 362L826 390M560 394L590 400M880 394L852 400" stroke="#8F8875" />
        <path d="M546 372Q600 316 720 312T896 372L892 384Q820 328 720 328T550 384Z" fill="#A9A294" />
      </>
    ),
  },
  {
    char: '漢', mark: [724, 494],
    art: (
      <>
        <path d="M556 426H886Q980 490 1010 560H500Q496 480 556 426Z" fill="#8CC4DA" /><path className="d" d="M580 462q16-10 32 0t32 0M850 462q16-10 32 0t32 0M536 520q16-10 32 0t32 0M880 520q16-10 32 0t32 0M640 544q16-10 32 0" fill="none" stroke="#FFFFFF" strokeWidth="5" />
        <g transform="translate(716 508) scale(.8)"><Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(-22, -98, -44, -76, 14, '#F5C93B')}{hand(-48, -70)}{limb(22, -98, 46, -128, 14, '#F5C93B')}{hand(50, -134)}<path className="d" d="M48-130L66-170" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M60-168l12 3q6-14 0-28q-12 10-12 25z" fill={INK} />{head(0, -130, PARTED)}</g>
        <g transform="translate(796 482)"><path d="M0-62Q26-30 26-8Q24 14 0 14T-26-8Q-26-30 0-62Z" fill={INK} /><circle className="d" cx="-9" cy="-10" r="6" fill="#fff" stroke="none" /><circle className="d" cx="9" cy="-10" r="6" fill="#fff" stroke="none" /><circle className="d" cx="-8" cy="-9" r="2.500" fill={INK} /><circle className="d" cx="10" cy="-9" r="2.500" fill={INK} /><path className="d" d="M-6 2q6 6 12 0" fill="none" stroke="#fff" strokeWidth="3" /></g>
        <path d="M640 492H872Q856 540 820 540H692Q656 540 640 492Z" fill="#B9793F" /><path className="d" d="M650 508H862" stroke="#7A4A2A" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '重', mark: [980, 318],
    art: (
      <>
        <path d="M906 226H920V420H906ZM1040 226H1054V420H1040Z" fill="#A9412F" /><path d="M876 232Q904 220 922 184H1038Q1056 220 1084 232L1076 244Q980 222 884 244Z" fill="#4C5F6B" /><path className="d" d="M950 190L934 226M980 188V222M1010 190L1026 226" stroke="#8CA3AE" />
        <path d="M972 240H988V258H972Z" fill="#7A4A2A" /><path d="M944 270Q944 254 980 254T1016 270L1026 372Q980 386 934 372Z" fill="#E9B43C" /><path className="d" d="M942 292Q980 302 1018 292M938 352Q980 364 1022 352" fill="none" stroke="#8A5A34" strokeWidth="5" /><circle className="d" cx="980" cy="324" r="11" fill="#F5E6A8" /><path className="d" d="M1062 300q12 16 0 34M898 300q-12 16 0 34" fill="none" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '事', mark: [1112, 460],
    art: (
      <>
        <path d="M1010 556Q1030 500 1200 494V560H1010Z" fill="#B98552" /><path className="d" d="M1040 540Q1110 516 1200 516M1070 556Q1130 540 1200 540" fill="none" stroke="#7A4A2A" strokeWidth="4" /><path className="d" d="M1060 532q-10-4-10-16q12 2 10 16q0-14 12-16q0 14-12 16M1170 530q-10-4-10-16q12 2 10 16q0-14 12-16q0 14-12 16" fill="#6FB34F" />
        <g transform="translate(1112 530)"><Man coat="#F6EEDC" pants="#8F9AA0" />{limb(-24, -98, 18, -76, 14, '#F6EEDC')}{limb(24, -98, 46, -84, 14, '#F6EEDC')}{hand(50, -82)}{hand(22, -74)}<path d="M66-104L-36-26L-40-32L62-110Z" fill="#7A4A2A" /><path d="M-44-44L-28-22L-52-6Z" fill="#7F8B92" />{head(0, -130, SHORT)}<path className="d" d="M-22-136Q0-146 22-136" fill="none" stroke="#D8432B" strokeWidth="7" /></g>
      </>
    ),
  },
  {
    char: '正', mark: [184, 494],
    art: (
      <>
        <g transform="translate(184 552) scale(.88)"><Man coat="#8CC4DA" pants="#7A4A2A" />{limb(-24, -98, -30, -66, 14, '#8CC4DA')}{limb(24, -98, 30, -66, 14, '#8CC4DA')}{hand(-31, -58)}{hand(31, -58)}{head(0, -130, SHORT)}</g>
        <g transform="translate(306 552) scale(.88)"><Woman coat="#D98BA0" skirt="#D8432B" />{limb(-22, -98, 0, -78, 14, '#D98BA0')}{limb(22, -98, 0, -78, 14, '#D98BA0')}{hand(0, -76)}{head(0, -130, PARTED)}</g>
      </>
    ),
  },
];
