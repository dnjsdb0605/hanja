import { useEffect, useRef, useState } from 'react';
import { byChar, nameOf } from '../data/scrolls.ts';
import type { Scroll } from '../data/scrolls.ts';
import { faded, fadesIn } from '../utils/progress.ts';
import type { Progress } from '../utils/progress.ts';
import { hush, speak } from '../utils/speech.ts';
import { Seal } from './Glyph.tsx';
import { Ddorok, Picture } from './pictures.tsx';
import { Drops } from './Quiz.tsx';
import { Title } from './games/Frame.tsx';
import { WriteStep } from './WriteStep.tsx';

/** 한 번에 쓰는 글자 수. 많이 흐려졌어도 조금씩 해요. */
const ONCE = 5;

interface Props {
  /** 있으면 이 폭의 글자만 써요 */
  scroll?: Scroll;
  progress: Progress;
  onRewrite: (char: string, alone: boolean) => void;
}

/** 흐려진 글자 다시 쓰기: 그림과 뜻·소리만 보고 떠올려 써요 */
export function Review({ scroll, progress, onRewrite }: Props) {
  const pale = faded(progress).filter((c) => !scroll || scroll.chars.includes(c));
  // 쓰는 동안 차례가 바뀌지 않게 시작할 때 정해 둬요
  const [list, setList] = useState<string[]>([]);
  const [at, setAt] = useState(0);
  const [marks, setMarks] = useState<Record<string, boolean>>({});
  const [silent, setSilent] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const char = list[at] as string | undefined;

  useEffect(() => hush, []);
  useEffect(() => {
    if (char) title.current?.focus({ preventScroll: true });
  }, [char]);

  const say = (text: string) => speak(text, (ok) => setSilent(!ok));
  const start = () => {
    setList(pale.slice(0, ONCE));
    setAt(0);
    setMarks({});
    window.scrollTo(0, 0);
  };
  const next = () => {
    hush();
    setAt(at + 1);
    window.scrollTo(0, 0);
  };

  const back = <a className="button" href={scroll ? `#/scroll/${scroll.id}` : '#/'}>{scroll ? '← 두루마리' : '← 처음 화면'}</a>;

  if (char)
    return (
      <div className="play">
        <div className="play-top">{back}<Drops marks={list.slice(0, at).map((c) => c in marks)} total={list.length} /><p className="count"><b>{at + 1}</b> / {list.length}</p></div>
        <WriteStep
          key={char}
          h={byChar(char)}
          say={say}
          title={title}
          onRewrite={(alone) => {
            setMarks({ ...marks, [char]: alone });
            onRewrite(char, alone);
          }}
          onNext={next}
          nextName={at + 1 < list.length ? '다음 글자' : '다 썼어요'}
        />
        {silent && <p className="no-sound" role="alert">소리가 나지 않았어요. 기기의 소리를 확인해 주세요. 글자는 그대로 쓸 수 있어요.</p>}
      </div>
    );

  const wrote = list.filter((c) => c in marks);
  const more = pale.length > 0 && <button type="button" className={wrote.length ? 'button' : 'main-button'} onClick={start}>{list.length ? `남은 글자 ${pale.length}개 이어 쓰기` : '다시 쓰러 가기'}</button>;
  const home = <a className={wrote.length || !pale.length ? 'main-button' : 'button'} href={scroll ? `#/scroll/${scroll.id}` : '#/'}>{scroll ? '두루마리 보기' : '처음 화면으로'}</a>;

  // 한 판을 마쳤어요
  if (list.length)
    return (
      <div className="play">
        <div className="play-top">{back}</div>
        <div className="step one">
          <Ddorok mood={wrote.length ? 'wow' : 'happy'} />
          <Title>{wrote.length ? `글자 ${wrote.length}개가 다시 진해졌어요` : '나중에 다시 써 봐요'}</Title>
          <ul className="review-tiles">{wrote.map((c) => <li key={c}><Seal char={c} />{nameOf(byChar(c))}</li>)}</ul>
          {wrote.some((c) => !marks[c]) && <p>도움을 받아 쓴 글자는 이틀 뒤에 한 번 더 만나요.</p>}
          <div className="actions">{home}{more}</div>
        </div>
      </div>
    );

  const learned = Object.keys(progress.seals).filter((c) => !scroll || scroll.chars.includes(c));
  const soon = Math.min(...learned.map((c) => fadesIn(progress, c)));
  return (
    <div className="play">
      <div className="play-top">{back}</div>
      <div className="step one">
        <Ddorok mood={pale.length ? 'sad' : 'wow'} />
        <Title>{pale.length ? `글자 ${pale.length}개의 먹이 흐려졌어요` : learned.length ? '모든 글자가 아직 진해요' : '아직 배운 글자가 없어요'}</Title>
        {/* 떠올려 쓰기 전이라 한자는 보여 주지 않아요 */}
        {pale.length > 0 && <ul className="review-tiles">{pale.slice(0, ONCE).map((c) => <li key={c}><Picture char={c} />{nameOf(byChar(c))}</li>)}</ul>}
        <p>
          {pale.length > 0 ? `그림을 보고 글자를 떠올려서 빈칸에 써요. 다시 쓰면 진해져요.${pale.length > ONCE ? ` 먼저 이 ${ONCE}개부터 해요.` : ''}`
            : learned.length ? `가장 먼저 흐려지는 글자는 ${soon}일 뒤에 만나요.`
            : '글자를 배우고 도장을 받으면, 며칠 뒤 여기에서 다시 만나요.'}
        </p>
        <div className="actions">{more}{home}</div>
      </div>
    </div>
  );
}
