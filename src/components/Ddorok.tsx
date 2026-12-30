/** 먹방울 또록이 */
export function Ddorok({ mood = 'happy' }: { mood?: 'happy' | 'sad' | 'wow' }) {
  return (
    <svg className={`ddorok ${mood}`} viewBox="0 0 120 130" aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M92 84L108 40" stroke="#B9793F" strokeWidth="6" />
        <path d="M105 44l7 2c1-8 0-14-1-22c-5 6-9 12-6 20z" fill="#22252A" />
        <path d="M56 6C60 30 94 48 94 82A40 40 0 0 1 14 82C14 50 50 34 56 6Z" fill="#22252A" />
        <path d="M26 74q3-14 14-22" fill="none" stroke="#6E7780" strokeWidth="5" />
        <ellipse cx="41" cy="80" rx="9" ry="11" fill="#fff" /><ellipse cx="69" cy="80" rx="9" ry="11" fill="#fff" />
        <circle cx="43" cy={mood === 'sad' ? 85 : 81} r="5" fill="#22252A" /><circle cx="67" cy={mood === 'sad' ? 85 : 81} r="5" fill="#22252A" />
        <ellipse cx="29" cy="96" rx="6" ry="4" fill="#D8432B" /><ellipse cx="81" cy="96" rx="6" ry="4" fill="#D8432B" />
        {mood === 'wow'
          ? <ellipse cx="55" cy="101" rx="6" ry="7" fill="#F08A5D" />
          : <path d={mood === 'sad' ? 'M46 104q9-8 18 0' : 'M45 98q10 11 20 0'} fill="none" stroke="#fff" strokeWidth="4" />}
        <path d="M88 92q6 0 6-8" fill="none" stroke="#22252A" strokeWidth="8" />
      </g>
    </svg>
  );
}
