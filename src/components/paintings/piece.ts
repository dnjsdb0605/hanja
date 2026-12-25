import type { ReactNode } from 'react';

export interface Piece {
  char: string;
  /** 아직 배우지 않았을 때 글자가 놓이는 자리 */
  mark: [number, number];
  /** 그림. `d`를 붙인 것은 색이 살아난 뒤에만 보여요. 붙이지 않은 것은 속이 빈 흐린 선으로 보여요. */
  art: ReactNode;
}
