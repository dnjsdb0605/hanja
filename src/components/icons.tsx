export const Speaker = () => (
  <svg className="speaker" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" /><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a7.500 7.500 0 0 1 0 11" />
  </svg>
);
export const Star = ({ on }: { on: boolean }) => (
  <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300 6.100 20.500l1.200-6.500L2.500 9.400l6.600-.9z" fill={on ? '#E9B43C' : 'none'} stroke={on ? '#A87710' : 'currentColor'} strokeWidth="1.600" strokeLinejoin="round" />
  </svg>
);
export const Stars = ({ n }: { n: number }) => (
  <span className="stars" role="img" aria-label={`별 3개 가운데 ${n}개`}>{[1, 2, 3].map((i) => <Star key={i} on={i <= n} />)}</span>
);
