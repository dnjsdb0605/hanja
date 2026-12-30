import { FIT, glyph, hasStrokes } from '../data/strokes.ts';

/** 붓글씨 모양 한자. 획 자료로 그려서 어느 기기에서나 똑같이 보여요. */
export function Glyph({ char, label }: { char: string; label?: string }) {
  return (
    <svg className="glyph" viewBox="0 0 100 100" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <GlyphPaths char={char} />
    </svg>
  );
}

/** 획을 아직 받지 못한 글자는 빈자리로 두고, 받으면 다시 그려요. */
export const GlyphPaths = ({ char }: { char: string }) => (
  <g transform={FIT}>{hasStrokes(char) && glyph(char).outlines.map((d, i) => <path key={i} d={d} />)}</g>
);

/** 빨간 도장. pale: 오래 쓰지 않아서 흐려졌어요 */
export function Seal({ char, pale }: { char: string; pale?: boolean }) {
  return (
    <svg className={pale ? 'seal pale' : 'seal'} viewBox="0 0 100 100" aria-hidden="true">
      <SealShape char={char} />
    </svg>
  );
}

export const SealShape = ({ char }: { char: string }) => (
  <>
    <path d="M8 12Q7 6 14 7L87 5Q95 5 94 13L95 86Q95 95 87 94L13 95Q5 95 6 87Z" fill="#C8321F" />
    <g fill="#FFF6E6" transform="translate(12 12) scale(.76)"><GlyphPaths char={char} /></g>
  </>
);
