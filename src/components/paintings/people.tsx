// 두루마리 그림에 나오는 사람. 발밑이 (0, 0)이고 어른 키는 150쯤이에요.

export const SKIN = '#F2C9A2';
export const INK = '#22252A';

/** 두 점을 잇는 도톰한 막대 (팔, 자루). 흐린 선일 때도 모양이 보여요. */
export const limb = (x1: number, y1: number, x2: number, y2: number, w: number, fill: string) => {
  const len = Math.hypot(x2 - x1, y2 - y1) + w;
  return <rect x={-w / 2} y={-w / 2} width={len} height={w} rx={w / 2} fill={fill} transform={`translate(${x1} ${y1}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})`} />;
};
export const hand = (x: number, y: number) => <circle className="d" cx={x} cy={y} r="8" fill={SKIN} />;

/** 머리. 발밑이 (0, 0)이고 고개는 (x, y)에 있어요. */
export const head = (x: number, y: number, hair: string) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r="22" fill={SKIN} />
    <path className="d" d={hair} fill={INK} />
    <path className="d" d="M-8 0v3M8 0v3M-6 10q6 5 12 0" fill="none" strokeWidth="3.500" />
  </g>
);
export const SHORT = 'M-22-1Q-23-23 0-23T22-1Q12-13 0-14T-22-1Z';
export const PARTED = 'M-22 0Q-24-24 0-24T22 0Q12-6 0-17Q-12-6-22 0Z';
export const TOPKNOT = 'M-22-1Q-23-23-6-23Q-8-34 0-34T6-23Q23-23 22-1Q0-16-22-1Z';

export const Man = ({ coat, pants }: { coat: string; pants: string }) => (
  <>
    <path d="M-24-62L-29-6H-5L0-38L5-6H29L24-62Z" fill={pants} />
    <path d="M-25-106Q0-116 25-106L31-54H-31Z" fill={coat} />
    <path className="d" d="M-9-109L3-92L11-109M3-92L-4-70" fill="none" stroke="#F6EEDC" strokeWidth="5" />
    <path className="d" d="M-34-3h26M8-3h26" stroke={INK} strokeWidth="9" />
  </>
);
export const Woman = ({ coat, skirt }: { coat: string; skirt: string }) => (
  <>
    <path d="M-22-82C-30-52-44-24-47-5Q0 5 47-5C44-24 30-52 22-82Z" fill={skirt} />
    <path className="d" d="M-12-74Q-17-36-22-6M12-74Q17-36 22-6" fill="none" strokeWidth="2" />
    <path d="M-23-106Q0-116 23-106L27-74H-27Z" fill={coat} />
    <path className="d" d="M-9-109L2-94L10-109M2-94L8-66" fill="none" stroke="#F6EEDC" strokeWidth="5" />
  </>
);

/** 팔까지 그린 사람. (x, y)는 발밑, left와 right는 손의 자리예요. */
type Hand = [number, number];
const arms = (coat: string, left: Hand, right: Hand) => <>{limb(-22, -98, ...left, 14, coat)}{hand(...left)}{limb(22, -98, ...right, 14, coat)}{hand(...right)}</>;
export const man = (x: number, y: number, s: number, coat: string, pants: string, hair: string, left: Hand = [-36, -62], right: Hand = [36, -62]) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Man coat={coat} pants={pants} />{arms(coat, left, right)}{head(0, -130, hair)}</g>
);
export const woman = (x: number, y: number, s: number, coat: string, skirt: string, left: Hand = [-36, -66], right: Hand = [36, -66]) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Woman coat={coat} skirt={skirt} />{arms(coat, left, right)}{head(0, -130, PARTED)}</g>
);
