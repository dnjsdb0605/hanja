// 놀이마당에서 쓰는 자료. 여기 나오는 글자는 모두 scrolls.ts에 있는 글자예요.

export interface Recipe {
  char: string;
  /** 모양을 이루는 글자들. 유래가 아니라 눈에 보이는 모양이에요. */
  parts: string[];
  /** 합치면서 모양이 바뀌는 글자 이야기 */
  note?: string;
}

const PERSON = '人은 글자 왼쪽에 서면 亻 모양이 돼요.';
const WATER = '水는 글자 왼쪽에 서면 氵 모양이 돼요.';

/** 글자 더하기 */
export const RECIPES: Recipe[] = [
  { char: '三', parts: ['一', '二'] },
  { char: '王', parts: ['一', '土'] },
  { char: '東', parts: ['木', '日'] },
  { char: '天', parts: ['一', '大'] },
  { char: '百', parts: ['一', '白'] },
  { char: '林', parts: ['木', '木'] },
  { char: '村', parts: ['木', '寸'] },
  { char: '植', parts: ['木', '直'] },
  { char: '問', parts: ['門', '口'] },
  { char: '間', parts: ['門', '日'] },
  { char: '名', parts: ['夕', '口'] },
  { char: '姓', parts: ['女', '生'] },
  { char: '動', parts: ['重', '力'] },
  { char: '全', parts: ['入', '王'] },
  { char: '孝', parts: ['老', '子'], note: '老는 아랫부분을 子에게 내주고 윗부분만 남아요.' },
  { char: '休', parts: ['人', '木'], note: PERSON },
  { char: '住', parts: ['人', '主'], note: PERSON },
  { char: '江', parts: ['水', '工'], note: WATER },
  { char: '洞', parts: ['水', '同'], note: WATER },
  { char: '海', parts: ['水', '每'], note: WATER },
  { char: '活', parts: ['水', '千', '口'], note: WATER },
  { char: '時', parts: ['日', '土', '寸'] },
  { char: '來', parts: ['木', '人', '人'] },
];

/** 닮은 글자 탐정: 모양이 닮아서 헷갈리는 짝 */
export const LOOKALIKES: [string, string][] = [
  ...['人入', '人八', '大夫', '大天', '天夫', '小少', '日白', '白百', '木水', '土工', '王主', '七九', '四西', '東車', '車軍',
    '左右', '門問', '門間', '問間', '學字', '老孝', '每海', '主住', '木林', '林村', '名右', '同洞', '語話', '記語', '重車',
    '金全', '東來', '五正', '江洞', '千午', '上土', '六立', '室空', '母每', '先生', '寸村', '父文', '里重', '校植', '內同',
    '手午', '夕名', '男里', '年午', '韓漢', '二三', '兄先', '安室'].map((p) => [...p] as [string, string]),
];

/** 자전으로 획순을 다시 확인하기로 한 글자. 획순을 겨루는 놀이에는 내지 않아요. */
export const UNSURE_ORDER = [...'母長海每右北靑萬學王出有登道'];
