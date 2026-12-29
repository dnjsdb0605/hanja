// 20폭 그림. 길가 주막에서 나그네들과 밥상을 나눠요.
import type { Piece } from './piece.ts';
import { INK, Man, PARTED, TOPKNOT, Woman, hand, head, limb } from './people.tsx';

const bowl = (x: number, y: number, fill = '#FFFDF4') => <path key={`${x}${y}`} d={`M${x - 15} ${y - 8}H${x + 15}Q${x + 13} ${y + 7} ${x} ${y + 7}T${x - 15} ${y - 8}Z`} fill={fill} />;

export const INN = (
  <>
    <path d="M0 240Q240 140 460 230Q760 130 1200 220V380H0Z" fill="#BFD6C6" />
    <path d="M0 360H1200V560H0Z" fill="#E6D9B0" />
    <path className="d" d="M860 420Q1000 404 1200 412V500Q1000 508 860 500Z" fill="#F4E6C4" stroke="none" />
    <path d="M150 190H800V392H150Z" fill="#F3E3C3" /><path className="d" d="M150 190H166V392H150ZM360 190H376V392H360ZM580 190H596V392H580ZM784 190H800V392H784Z" fill="#7A4A2A" />
    <path className="d" d="M166 230H360V392H166Z" fill="#8A6A48" />
    <path d="M90 214Q130 76 474 66T860 214Q474 168 90 214Z" fill="#E3BD6B" /><path className="d" d="M210 176Q230 126 290 96M380 162Q388 112 410 78M560 162Q552 112 540 78M740 176Q718 126 660 96" fill="none" stroke="#A97F35" />
    <path d="M130 388H820V408H130Z" fill="#A9A294" />
  </>
);

// 뒤에 있는 것부터 차례로 그려요.
export const TWENTY: Piece[] = [
  {
    char: '多', mark: [478, 270],
    art: (
      <>
        <path d="M386 256H570V266H386ZM386 316H570V326H386Z" fill="#B9793F" />
        {[408, 444, 480, 516, 550].map((x) => bowl(x, 248))}{[408, 444, 480, 516, 550].map((x, i) => bowl(x, 308, i % 2 ? '#5FA3BF' : '#C9D98A'))}{[426, 462, 498, 533].map((x) => bowl(x, 233))}
      </>
    ),
  },
  {
    char: '米', mark: [230, 330],
    art: (
      <>
        <path d="M180 326H282V388H180Z" fill="#B9793F" /><path d="M176 328Q230 274 286 328Z" fill="#FFFFFF" /><path className="d" d="M210 316h7M232 304h7M250 318h7M228 322h7" stroke="#B8B2A2" strokeWidth="4" /><path className="d" d="M190 350H272M190 370H272" stroke="#7A4A2A" />
      </>
    ),
  },
  {
    char: '半', mark: [690, 290],
    art: <><path className="d" d="M656 236V222M728 236V222" /><path d="M622 268A34 34 0 0 1 690 268V280H622ZM698 268A34 34 0 0 1 766 268V280H698Z" fill="#E3BF6A" /><path d="M622 280H690Q688 320 656 320T622 280ZM698 280H766Q764 320 732 320T698 280Z" fill="#F6E7B8" /></>,
  },
  {
    char: '油', mark: [70, 420],
    art: (
      <>
        <path d="M20 440H138V486H20Z" fill="#8F8875" /><path className="d" d="M56 486V460Q78 444 100 460V486Z" fill="#E4822E" /><path d="M8 424H150Q144 446 80 446T8 424Z" fill="#4C5F6B" /><ellipse cx="78" cy="424" rx="66" ry="12" fill="#6C7F8A" /><ellipse className="d" cx="54" cy="422" rx="20" ry="7" fill="#F5C93B" /><ellipse className="d" cx="102" cy="422" rx="20" ry="7" fill="#E9B43C" />
        <path className="d" d="M46 424h8M98 424h8" stroke="#6FB34F" strokeWidth="4" /><path d="M40 402q-8-10 0-18t0-18M78 400q-8-10 0-18t0-18M116 402q-8-10 0-18t0-18" fill="none" stroke="#8F9A9E" strokeWidth="4" />
      </>
    ),
  },
  {
    char: '席', mark: [330, 516],
    art: <><path d="M210 450H800L850 548H160Z" fill="#E3BF6A" /><path className="d" d="M306 450L272 548M404 450L386 548M505 450V548M606 450L624 548M704 450L738 548" stroke="#B08A3C" /><path className="d" d="M210 450H800L804 458H206ZM164 540H846L850 548H160Z" fill="#D8432B" /></>,
  },
  {
    char: '分', mark: [296, 430],
    art: (
      <g transform="translate(290 536)">
        <Woman coat="#F5C93B" skirt="#D8432B" />{limb(-22, -98, -44, -78, 14, '#F5C93B')}{hand(-48, -72)}{limb(22, -98, 58, -78, 14, '#F5C93B')}{hand(64, -76)}{head(0, -130, PARTED)}
        <path d="M52-66H118L110-54H60Z" fill="#B9793F" /><path d="M60-82H80V-66H60ZM90-82H110V-66H90Z" fill="#FFFDF4" /><path className="d" d="M66-74h8M96-74h8" stroke="#D98BA0" strokeWidth="5" />
      </g>
    ),
  },
  {
    char: '合', mark: [566, 482],
    art: (
      <>
        <path d="M452 482H564V494H452ZM568 482H680V494H568Z" fill="#8A5A34" /><path d="M464 494V518M552 494V518M580 494V518M668 494V518" strokeWidth="8" />
        <g className="d">{bowl(480, 473)}{bowl(650, 473)}{bowl(604, 473, '#5FA3BF')}<path d="M466 465Q480 448 494 465ZM636 465Q650 448 664 465Z" fill="#fff" /></g>
      </>
    ),
  },
  {
    char: '苦', mark: [532, 440],
    art: <><path d="M500 462H564Q560 480 532 480T500 462Z" fill="#C46A3F" /><path d="M504 462Q498 440 516 444Q520 422 534 440Q552 426 552 446Q568 446 560 462Z" fill="#4E8A3A" /><path className="d" d="M520 456L526 444M536 458L540 442" stroke="#8DBA56" /></>,
  },
  {
    char: '飮', mark: [760, 440],
    art: (
      <g transform="translate(756 536)">
        <Man coat="#8CC4DA" pants="#F6EEDC" />{limb(24, -98, 34, -70, 14, '#8CC4DA')}{hand(34, -62)}{head(0, -130, TOPKNOT)}{limb(-22, -98, -40, -112, 14, '#8CC4DA')}{hand(-42, -118)}<path d="M-58-136L-20-124Q-24-104-42-108T-58-136Z" fill="#C46A3F" />
      </g>
    ),
  },
  {
    char: '待', mark: [1010, 400],
    art: (
      <>
        <path d="M900 250H914V470H900Z" fill="#7A4A2A" /><path d="M914 262H962V340H914Z" fill="#D8432B" /><path className="d" d="M926 282H950M926 300H950M926 318H944" stroke="#FFF3CF" strokeWidth="5" />
        <path d="M960 436H1130V450H960Z" fill="#B9793F" /><path d="M976 450V476M1114 450V476" strokeWidth="8" />
        <g transform="translate(1040 420)"><path d="M0-62Q26-30 26-8Q24 14 0 14T-26-8Q-26-30 0-62Z" fill={INK} /><circle className="d" cx="-9" cy="-10" r="6" fill="#fff" stroke="none" /><circle className="d" cx="9" cy="-10" r="6" fill="#fff" stroke="none" /><circle className="d" cx="-7" cy="-9" r="2.500" fill={INK} /><circle className="d" cx="11" cy="-9" r="2.500" fill={INK} /><path className="d" d="M-6 2q6 6 12 0" fill="none" stroke="#fff" strokeWidth="3" /><path d="M-24-10L-36-2M24-30L40-48" strokeWidth="5" /></g>
      </>
    ),
  },
];
