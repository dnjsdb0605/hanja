import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { byChar, nameOf } from '../../data/scrolls.ts';
import type { Scope, SumScope } from '../../utils/games.ts';
import { Glyph } from '../Glyph.tsx';
import { Ddorok } from '../pictures.tsx';

export interface GameProps {
  best?: number;
  /** 한 판을 마치면 한 번 불러요 */
  onFinish: (score: number, solved: number) => void;
}

/** 놀이 화면의 틀: 위에는 돌아가기와 진행, 아래에는 놀이 */
export const Frame = ({ top, children, className = '' }: { top?: ReactNode; children: ReactNode; className?: string }) => (
  <div className="play">
    <div className="play-top"><a className="button" href="#/games">← 놀이마당</a>{top}</div>
    <div className={`step one ${className}`}>{children}</div>
  </div>
);

/** 화면이 바뀌면 제목으로 초점을 옮겨요 */
export function Title({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);
  return <h1 ref={ref} tabIndex={-1} className={className}>{children}</h1>;
}

const SCOPES: [Scope, string][] = [['8', '8급 글자로'], ['7', '7급 글자로'], ['6', '6급 글자로'], ['all', '모두 섞어서']];
const SUMS: [SumScope, string][] = [['7', '8급·7급 글자로'], ['6', '6급 글자로'], ['all', '모두 섞어서']];
/** 어떤 글자로 놀지 고르면 바로 시작해요 */
const Buttons = <T extends string>({ list, onStart }: { list: [T, string][]; onStart: (s: T) => void }) => (
  <div className="actions">
    {list.map(([id, name], i) => <button key={id} type="button" className={i ? 'button' : 'main-button'} onClick={() => onStart(id)}>{name}</button>)}
  </div>
);
export const Scopes = ({ onStart }: { onStart: (s: Scope) => void }) => <Buttons list={SCOPES} onStart={onStart} />;
export const SumScopes = ({ onStart }: { onStart: (s: SumScope) => void }) => <Buttons list={SUMS} onStart={onStart} />;

/** 한 판이 끝난 화면 */
export const Result = ({ title, best, missed = [], perfect, children }: { title: string; best?: string; missed?: string[]; perfect: boolean; children: ReactNode }) => (
  <>
    <Ddorok mood={perfect ? 'wow' : 'happy'} />
    <Title>{title}</Title>
    {best && <p>{best}</p>}
    {missed.length > 0 && (
      <>
        <p>헷갈린 글자예요. 눌러서 다시 써 봐요.</p>
        <ul className="tiles few">{missed.map((c) => <li key={c}><a className="tile" href={`#/learn/${c}`}><Glyph char={c} /><span>{nameOf(byChar(c))}</span></a></li>)}</ul>
      </>
    )}
    {children}
  </>
);
