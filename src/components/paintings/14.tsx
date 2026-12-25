// 14폭 그림. 멈췄던 들판의 운동회가 다시 시작돼요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, SHORT, TOPKNOT, Woman, hand, head, limb } from './people.tsx';

const wheel = (x: number, y: number) => <g transform={`translate(${x} ${y})`}><circle r="30" fill="#FFFDF3" /><circle className="d" r="22" fill="none" stroke="#A9A294" strokeWidth="3" /><path className="d" d="M-22 0H22M0-22V22M-15-15L15 15M15-15L-15 15" stroke="#A9A294" strokeWidth="2" /><circle r="5" fill={INK} /></g>;

export const FIELD = (
  <>
    <path d="M380 310Q520 220 660 286Q820 206 980 282Q1100 230 1200 270V400H380Z" fill="#BFD6C6" />
    <path d="M0 372Q300 350 600 354T1200 350V560H0Z" fill="#C9D98A" />
    <path className="d" d="M0 452Q600 420 1200 446M0 512Q600 484 1200 504" fill="none" stroke="#F6EEDC" strokeWidth="6" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const FOURTEEN: Piece[] = [
  {
    char: '登', mark: [216, 268],
    art: (
      <>
        <path d="M0 372L96 224L150 256L236 124H262L330 236L372 214L462 364Q230 350 0 372Z" fill="#8CC9A6" /><path className="d" d="M236 124H262L284 160L262 176L246 160L226 178L212 160Z" fill="#fff" /><path className="d" d="M96 224L112 270M330 236L322 280" fill="none" stroke="#4E9A7B" strokeWidth="4" />
        <path d="M284 124V44H291V124Z" fill="#7A4A2A" /><path d="M291 48L342 64L291 82Z" fill="#D8432B" />
        <g transform="translate(250 128) scale(.5)"><Man coat="#E4822E" pants="#2F6F8F" />{limb(-24, -98, -48, -140, 16, '#E4822E')}{hand(-52, -148)}{limb(24, -98, 60, -96, 16, '#E4822E')}{hand(68, -96)}{head(0, -130, SHORT)}</g>
      </>
    ),
  },
  {
    char: '休', mark: [1080, 142],
    art: (
      <>
        <path d="M1062 236H1098L1108 412H1050Z" fill="#9A4B33" /><path d="M1080 48Q1136 44 1146 92Q1192 104 1186 154Q1190 206 1138 214Q1120 246 1080 236Q1040 246 1022 214Q970 206 974 154Q968 104 1014 92Q1024 44 1080 48Z" fill="#6FB34F" /><path className="d" d="M1030 106q18 14 36 0M1100 96q18 14 36 0M1010 170q18 14 36 0M1112 172q18 14 36 0" fill="none" stroke="#2E6B54" strokeWidth="4" />
        <g transform="translate(1024 418) scale(.92)"><path d="M-28 0Q-34-18-22-34V-62Q0-74 22-62V-30L66-14V0Z" fill="#F5C93B" /><path d="M20-26L78-14V2H-6Q-10-20 20-26Z" fill="#2F6F8F" /><path className="d" d="M74-14h10v18h-10z" fill={INK} />{limb(18, -52, 34, -26, 13, '#F5C93B')}{hand(38, -22)}<g transform="translate(4 -88)"><circle r="22" fill="#F2C9A2" /><path className="d" d={SHORT} fill={INK} /><path className="d" d="M-11 1q3 4 6 0M5 1q3 4 6 0M-4 10q4 3 8 0" fill="none" strokeWidth="3" /></g></g>
        <path className="d" d="M1054 292h14l-14 16h14M1078 262h18l-18 20h18" fill="none" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '入', mark: [880, 264],
    art: (
      <>
        <path d="M880 194L978 404H782Z" fill="#E4822E" /><path className="d" d="M880 194L842 404H812ZM880 194L918 404H948Z" fill="#FFF1C4" /><path d="M880 194V162" strokeWidth="5" /><path d="M880 160L922 172L880 186Z" fill="#6FB34F" /><path d="M880 296L916 404H844Z" fill="#7A4A2A" />
        <g transform="translate(884 414) scale(.6)"><path d="M-24-62L-29-6H-5L0-38L5-6H29L24-62Z" fill="#7A4A2A" /><path d="M-25-106Q0-116 25-106L31-54H-31Z" fill="#8CC4DA" /><path className="d" d="M-34-3h26M8-3h26" stroke={INK} strokeWidth="9" />{limb(-24, -98, -42, -74, 14, '#8CC4DA')}{limb(24, -98, 42, -74, 14, '#8CC4DA')}<circle cy="-130" r="22" fill={INK} /></g>
      </>
    ),
  },
  {
    char: '出', mark: [620, 236],
    art: (
      <>
        <path d="M540 214H556V404H540ZM684 214H700V404H684Z" fill="#B9793F" /><path d="M524 204H716V262H524Z" fill="#5FA3BF" /><path className="d" d="M536 214H704V252H536Z" fill="none" stroke="#FFF1C4" strokeWidth="4" /><path d="M556 262H684V404H556Z" fill="#7A4A2A" />
        <g transform="translate(622 420) scale(.94)"><path d="M-24-62L-44-20L-62-22L-60-6L-34-2L0-40L28-24L22 0H44L50-34L24-62Z" fill="#4C5F6B" /><path d="M-25-106Q0-116 25-106L29-56H-29Z" fill="#6FB34F" /><path className="d" d="M-9-109L3-92L11-109M3-92L-4-70" fill="none" stroke="#F6EEDC" strokeWidth="5" />{limb(-24, -98, -50, -114, 14, '#6FB34F')}{hand(-54, -120)}{limb(24, -98, 50, -86, 14, '#6FB34F')}{hand(56, -84)}{head(4, -130, SHORT)}</g>
      </>
    ),
  },
  { char: '立', mark: [452, 330], art: <g transform="translate(452 408) scale(.96)"><path d="M-40-8H40V14H-40Z" fill="#C98F55" /><path d="M-24-62L-14-10H6L4-40L30-30L10-16L16-6L52-32L24-62Z" fill="#2F6F8F" /><path d="M-25-106Q0-116 25-106L29-56H-29Z" fill="#D8432B" /><path className="d" d="M-27-78H27" stroke="#F5C93B" strokeWidth="6" />{limb(-24, -98, -64, -110, 14, '#D8432B')}{hand(-70, -112)}{limb(24, -98, 64, -110, 14, '#D8432B')}{hand(70, -112)}{head(0, -130, SHORT)}</g> },
  {
    char: '動', mark: [230, 440],
    art: (
      <>
        <g transform="translate(116 514) scale(.95)"><Man coat="#8CC9A6" pants="#7A4A2A" />{limb(24, -98, 58, -92, 14, '#8CC9A6')}{hand(64, -92)}{limb(-24, -98, 52, -70, 14, '#8CC9A6')}{head(4, -130, TOPKNOT)}</g>
        <circle cx="240" cy="444" r="66" fill="#D8432B" /><path className="d" d="M240 378Q206 444 240 510Q274 444 240 378ZM182 412Q206 444 182 476M298 412Q274 444 298 476" fill="#F5C93B" /><path className="d" d="M320 410q14 10 14 28M326 470q-2 16-14 26" fill="none" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '同', mark: [430, 512],
    art: <>{[384, 476].map((x, i) => <g key={x} transform={`translate(${x} 552) scale(.86)`}><Man coat="#5FA3BF" pants="#F6EEDC" /><path className="d" d="M-28-76H28" stroke="#F5C93B" strokeWidth="7" />{limb(i ? 24 : -24, -98, i ? 50 : -50, -116, 14, '#5FA3BF')}{hand(i ? 54 : -54, -122)}{limb(i ? -24 : 24, -98, i ? -50 : 50, -82, 14, '#5FA3BF')}{head(0, -130, SHORT)}</g>)}</>,
  },
  {
    char: '自', mark: [692, 515],
    art: (
      <g transform="translate(92 66) scale(.88)">
        {wheel(626, 520)}{wheel(738, 520)}<path className="d" d="M626 520L654 470H714L678 520ZM654 470L678 520M738 520L712 454M646 460H666M702 452H724" fill="none" stroke="#D8432B" strokeWidth="7" />
        <g transform="translate(662 528) scale(.86)"><path d="M-22-74L-10-20H8L6-50L28-40L22-8H40L50-54L22-80Z" fill="#4C5F6B" /><path d="M-22-122Q4-130 26-118L24-70H-24Z" fill="#E4822E" />{limb(20, -108, 58, -92, 14, '#E4822E')}{hand(64, -90)}{head(8, -146, SHORT)}</g>
      </g>
    ),
  },
  {
    char: '育', mark: [908, 512],
    art: (
      <>
        <path d="M916 494H980L970 552H926Z" fill="#C98F55" /><path d="M908 480H988V496H908Z" fill="#B9793F" /><path className="d" d="M948 480V424M948 462Q970 460 976 440M948 468Q926 464 920 446" fill="none" stroke="#4E9A7B" strokeWidth="6" />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx="948" cy="394" r="13" fill="#D98BA0" transform={`rotate(${a} 948 410)`} />)}<circle cx="948" cy="410" r="10" fill="#F5C93B" />
        <g transform="translate(850 550) scale(.9)"><Woman coat="#F5C93B" skirt="#5FA3BF" />{limb(22, -98, 50, -100, 14, '#F5C93B')}{hand(56, -100)}{limb(-22, -98, -42, -76, 14, '#F5C93B')}<path className="d" d="M56-100L92-112" stroke="#B9793F" strokeWidth="6" /><path className="d" d="M86-116l4 12q14 2 24-12q-14-8-28 0z" fill={INK} />{head(0, -130, PARTED)}</g>
      </>
    ),
  },
  {
    char: '有', mark: [1108, 526],
    art: (
      <>
        <path d="M1018 556L1040 518H1168L1190 556Z" fill="#D8432B" /><path className="d" d="M1030 538H1180M1080 518L1072 556M1130 518L1138 556" stroke="#FFF1C4" strokeWidth="4" />
        <path d="M1062 484Q1104 414 1146 484" fill="none" strokeWidth="12" /><path className="d" d="M1062 484Q1104 414 1146 484" fill="none" stroke="#B9793F" strokeWidth="7" />
        <circle cx="1078" cy="482" r="13" fill="#D8432B" /><circle cx="1132" cy="482" r="13" fill="#E4822E" /><path d="M1090 488L1104 462L1120 488Z" fill="#FFFDF3" /><path className="d" d="M1099 478h11v10h-11z" fill={INK} /><path d="M1054 488H1156L1146 536H1064Z" fill="#E9B43C" /><path className="d" d="M1058 504H1152M1062 520H1148" stroke="#B9793F" strokeWidth="4" />
      </>
    ),
  },
];
