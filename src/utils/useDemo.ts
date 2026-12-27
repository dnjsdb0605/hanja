import { useEffect, useRef, useState } from 'react';
import type { Pt } from '../data/scrolls.ts';

/** 쓰는 법을 한 획씩 움직여 보여 줘요. stroke번째 획의 at번째 점까지 썼어요. */
export function useDemo(paths: Pt[][]) {
  const [demo, setDemo] = useState<{ stroke: number; at: number } | null>(null);
  const frame = useRef(0);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const stop = () => {
    cancelAnimationFrame(frame.current);
    setDemo(null);
  };
  const play = () => {
    stop();
    let t0 = 0;
    const lengths = paths.map((s) => s.length + 14); // 획 사이에 조금 쉬어요
    const tick = (time: number) => {
      t0 ||= time;
      let n = Math.floor((time - t0) / 20);
      let stroke = 0;
      while (stroke < lengths.length && n >= lengths[stroke]) n -= lengths[stroke++];
      if (stroke === lengths.length) return setDemo(null);
      setDemo({ stroke, at: Math.min(n, paths[stroke].length - 1) });
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };
  return { demo, play, stop };
}
