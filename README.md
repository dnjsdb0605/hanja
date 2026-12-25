# 1you 한자교실 · 먹빛 두루마리

한자를 쓰면 하얗게 된 두루마리 그림이 살아나는 무료 웹 앱이에요. 한글을 읽을 수 있는 초등학생이 써요.
사이트: https://dnjsdb0605.github.io/hanja/

지금 만든 글자는 여섯 폭 60글자(8급 50, 7급 10)예요. 1폭 日 月 火 水 木 金 土 山 大 小, 2폭 父 母 兄 弟 女 人 外 寸 長 生, 3폭 一 二 三 四 五 六 七 八 九 十, 4폭 東 西 南 北 中 門 靑 白 年 萬, 5폭 學 校 敎 室 先 王 民 國 軍 韓, 6폭 天 地 春 夏 秋 冬 江 海 川 林. 만든 사람 1you (https://www.1you.kr/)

## 파일
| 파일 | 내용 |
|---|---|
| `src/data/scrolls.ts` | 폭과 글자(뜻, 소리, 이야기, 낱말, 그림 선). `ready: true`인 폭만 열려요 |
| `src/data/strokes/<폭>.json` | 그 폭 글자의 획 모양과 획순 |
| `src/components/pictures.tsx` | 글자마다 그림 하나, 먹방울 또록이 |
| `src/components/HomeScreen.tsx` | 두루마리 화면. `#/`는 지금 배우는 폭, `#/scroll/2`는 둘째 폭이에요 |
| `src/components/Painting.tsx`, `paintings/<폭>.tsx` | 두루마리 그림. 글자마다 조각이 하나예요. 2폭의 집과 마당처럼 글자가 아닌 바탕은 `base`에 넣어요. 사람은 `paintings/people.tsx`의 도구로 그려요 |
| `src/components/Learn.tsx`, `WriteStep.tsx` | 글자 배우기: 만나기(와 듣기) → 쓰기 세 번 → 낱말 → 도장 |
| `src/components/Quiz.tsx`, `Match.tsx`, `Intro.tsx` | 마무리 퀴즈, 짝 맞추기, 첫 이야기 |
| `src/utils/trace.ts`, `shape.ts` | 획을 따라 긋는지 살피기, 그림 선을 글자로 바꾸기 |
| `src/utils/progress.ts` | 도장·별·연속 출석 저장 (localStorage `hanja_v1`) |

## 새 폭 더하기
1. 획 자료에서 새 글자를 뽑아 `strokes/<폭>.json`을 만들고 `strokes.ts`에 이어요. 획수와 모양을 우리나라 자전과 견줘요.
2. `scrolls.ts`에 글자를, `pictures.tsx`에 그림을 더해요. `lines`는 그림 위의 선이고, 획과 수와 순서가 같아야 해요.
3. `paintings/<폭>.tsx`에 두루마리 그림을 그리고 `Painting.tsx`의 `SCENES`에 이어요. 왼쪽 위(x 20~140)는 도장이 찍히는 자리라 비워 둬요.
4. `node ../hanja-plan/check.mjs`를 돌려요. 획수(`COUNT`)도 함께 적어요.

## 디자인 규칙
- 짙은 청록 벽에 한지 두루마리를 걸었어요. 색은 `index.css` 맨 위에 있어요. 1폭 그림은 우리 옛 그림 ‘일월오봉도’를 바탕으로, 2폭은 초가집 마당, 3폭은 개울의 징검다리, 4폭은 성문, 5폭은 배움터와 궁궐, 6폭은 네 계절을 새로 그렸어요. 3폭은 글자의 수만큼 동물이나 꽃이 나와서 세어 볼 수 있어요.
- **빨간색(`--seal`)은 도장, 붓이 갈 길, 오늘 배우는 글자에만 써요.** 해·불·기둥 같은 그림 속 색은 괜찮아요.
- 아직 배우지 않은 그림은 흐린 선으로만 보여요. 조각 안에서 `d`를 붙인 것은 색이 살아난 뒤에만 보여요.
- 제목은 Song Myung, 나머지는 Gothic A1, 낱말 속 한자는 Noto Serif KR이에요.

## 업그레이드 규칙
1. **채워 나가기.** 있는 글자·폭·도장·별은 지우거나 바꾸지 않고 더해요. 저장 키와 형식도 그대로 둬요.
2. 자료에서 확인한 유래만 `kind: 'origin'`, 지어낸 것은 `'memo'`(“이렇게 외워요”)로 적어요.
3. 안내는 쉬운 존댓말, 버튼은 48px 이상, 그림은 이모지 대신 SVG로 그려요.
4. 서버나 AI API를 쓰지 않아요. 다른 책의 이름, 등장인물, 문장을 쓰지 않아요.

## 획순 자료
`src/data/strokes/`의 획은 [Make Me a Hanzi](https://github.com/skishore/makemeahanzi)의 `graphics.txt`에서 필요한 글자만 뽑은 것이에요(2026-12-25). 획 모양은 고치지 않았고, 우리나라 획순과 다른 글자는 획의 순서만 바꿨어요: 母(가로획을 맨 뒤로), 長(세로획을 맨 앞으로), 海(꿰뚫는 가로획을 母처럼 맨 뒤로). 4폭에서 北(세로획 먼저)·靑(가로 둘, 세로, 가로)·萬(풀 머리 4획)은 일본 획순과 달라요. 원래 자료의 순서를 그대로 두었는데, 우리나라 자전으로 한 번 더 확인해야 해요. 5폭에서는 學(윗부분의 순서)·王(가로 둘, 세로, 가로)이 그래요.

**직접 만든 글자:** 敎는 자료에 없어서 2026-12-25에 希의 첫 두 획(줄이고 옮김)과 教의 3~11획(그대로)을 합쳐 만들었어요. Arphic Public License를 따르고, 조건은 `public/ARPHICPL.TXT`에 있어요.

## 브랜치
- `main`: 작업용이에요. 여기에 올려도 공개 사이트는 바뀌지 않아요.
- `live`: 공개용이에요. 검수를 통과한 커밋만 올리고, 올라가면 GitHub Actions가 Pages에 배포해요.

## 개발
```
npm install
npm run dev      # http://localhost:3000
npm run lint     # 타입 검사
npm run build    # dist/
```
