import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf, quoted } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { shuffle } from '../utils/deck.ts';
import { hush, speak } from '../utils/speech.ts';
import { Glyph } from './Glyph.tsx';
import { Picture } from './pictures.tsx';

const PAIRS = 6;
interface Card { char: string; side: 'picture' | 'glyph' }
const deal = (s: Scroll): Card[] =>
  shuffle(shuffle(s.chars).slice(0, PAIRS).flatMap((char): Card[] => [{ char, side: 'picture' }, { char, side: 'glyph' }]));

interface Props {
  scroll: Scroll;
  best?: number;
  onFinish: (tries: number, pairs: number) => void;
}

/** 짝 맞추기: 그림 카드와 글자 카드를 뒤집어 짝을 찾아요 */
export function Match({ scroll, best, onFinish }: Props) {
  const [cards, setCards] = useState(() => deal(scroll));
  const [open, setOpen] = useState<number[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [tries, setTries] = useState(0);
  const timer = useRef(0);
  const title = useRef<HTMLHeadingElement>(null);
  const over = found.length === PAIRS;

  useEffect(() => () => {
    clearTimeout(timer.current);
    hush();
  }, []);
  useEffect(() => {
    if (over) title.current?.focus({ preventScroll: true });
  }, [over]);

  const flip = (i: number) => {
    // 짝이 아닌 두 장이 펼쳐져 있으면 덮고 새로 뒤집어요
    clearTimeout(timer.current);
    const before = open.length === 2 ? [] : open;
    if (before.includes(i) || found.includes(cards[i].char)) return;
    const now = [...before, i];
    setOpen(now);
    if (now.length < 2) return;
    const count = tries + 1;
    setTries(count);
    const { char } = cards[i];
    if (cards[now[0]].char === char) {
      const all = [...found, char];
      setFound(all);
      setOpen([]);
      speak(nameOf(byChar(char)), () => {});
      if (all.length === PAIRS) onFinish(count, PAIRS);
    } else timer.current = window.setTimeout(() => setOpen([]), 1400);
  };
  const again = () => {
    clearTimeout(timer.current);
    setCards(deal(scroll));
    setOpen([]);
    setFound([]);
    setTries(0);
  };

  return (
    <div className="play">
      <div className="play-top"><a className="button" href={`#/scroll/${scroll.id}`}>← 두루마리</a><p className="count">뒤집은 횟수 <b>{tries}</b></p></div>
      <div className="step one">
        <h1 ref={title} tabIndex={-1}>{over ? '짝을 모두 찾았어요!' : '그림과 글자의 짝을 찾아요'}</h1>
        <p role="status">
          {over ? `${tries}번 만에 찾았어요.${best ? ` 가장 잘한 기록은 ${best}번이에요.` : ''}`
            : found.length ? `${quoted(byChar(found.at(-1)!), '을', '를')} 찾았어요. ${PAIRS - found.length}짝 남았어요.`
            : '카드를 두 장씩 뒤집어 봐요.'}
        </p>
        <ul className="cards">
          {cards.map((c, i) => {
            const got = found.includes(c.char);
            const up = got || open.includes(i);
            return (
              <li key={i}>
                <button type="button" className={`card ${up ? 'up' : ''} ${got ? 'got' : ''}`} disabled={got} onClick={() => flip(i)} aria-label={up ? (c.side === 'glyph' ? `글자 ${c.char}` : `${nameOf(byChar(c.char))} 그림`) : `${i + 1}번 카드`}>
                  {up && (c.side === 'glyph' ? <Glyph char={c.char} /> : <Picture char={c.char} />)}
                  {got && <span>{nameOf(byChar(c.char))}</span>}
                </button>
              </li>
            );
          })}
        </ul>
        {over && <div className="actions"><button type="button" className="main-button" onClick={again}>한 번 더</button><a className="button" href={`#/scroll/${scroll.id}`}>두루마리 보기</a></div>}
      </div>
    </div>
  );
}
