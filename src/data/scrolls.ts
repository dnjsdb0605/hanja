// 두루마리 폭과 글자. 새 폭은 여기에 글자를, strokes/에 획을, components/pictures.tsx에 그림을 더해요.

export type Pt = [number, number];

export interface Word {
  ko: string;
  /** 한자를 모두 적을 수 있는 낱말만 적어요. 배우는 글자가 꼭 들어 있어요. */
  hanja: string;
  /** 쉬운 뜻 */
  means: string;
}

export interface Hanja {
  char: string;
  /** 뜻 (날) */
  hun: string;
  /** 소리 (일) */
  eum: string;
  /** 자전에서 확인한 유래는 'origin', 외우기 쉽게 지은 이야기는 'memo' */
  kind: 'origin' | 'memo';
  story: string;
  /** 그림이 살아날 때 하는 말 */
  alive: string;
  words: [Word, Word];
  /** 그림 위의 선. 획과 수와 순서가 같아서 그림이 글자로 천천히 바뀌어요. (칸 너비 100) */
  lines: Pt[][];
}

export interface Scroll {
  id: number;
  title: string;
  chars: string[];
  ready: boolean;
}

export const SCROLLS: Scroll[] = [
  { id: 1, title: '하늘과 땅이 열려요', chars: [...'日月火水木金土山大小'], ready: true },
  { id: 2, title: '사라진 식구를 불러요', chars: [...'父母兄弟女人外寸長生'], ready: false },
  { id: 3, title: '징검다리를 세며 건너요', chars: [...'一二三四五六七八九十'], ready: false },
  { id: 4, title: '만 년 된 성문을 열어요', chars: [...'東西南北中門靑白年萬'], ready: false },
  { id: 5, title: '나라와 배움터를 세워요', chars: [...'學校敎室先王民國軍韓'], ready: false },
];

export const HANJA: Hanja[] = [
  {
    char: '日', hun: '날', eum: '일', kind: 'origin',
    story: '둥근 해와 그 가운데 점을 본뜬 글자예요. 해가 뜨면 새날이 와서 ‘날’이라는 뜻도 돼요.',
    alive: '붉은 해가 떠올랐어요!',
    words: [{ ko: '생일', hanja: '生日', means: '세상에 태어난 날' }, { ko: '내일', hanja: '來日', means: '오늘의 바로 다음 날' }],
    lines: [
      [[29, 29], [22, 38], [20, 50], [22, 62], [29, 71]],
      [[29, 29], [50, 20], [71, 29], [80, 50], [71, 71]],
      [[43, 50], [57, 50]],
      [[29, 71], [50, 80], [71, 71]],
    ],
  },
  {
    char: '月', hun: '달', eum: '월', kind: 'origin',
    story: '이지러진 초승달을 본뜬 글자예요. 달이 한 바퀴 도는 동안을 ‘한 달’이라고 해요.',
    alive: '하얀 달이 걸렸어요!',
    words: [{ ko: '정월', hanja: '正月', means: '음력으로 한 해의 첫째 달' }, { ko: '세월', hanja: '歲月', means: '흘러가는 시간' }],
    lines: [
      [[60, 14], [38, 22], [25, 42], [27, 66], [44, 84], [64, 86]],
      [[60, 14], [48, 32], [48, 54], [60, 70], [78, 76], [64, 86]],
      [[32, 44], [43, 44]],
      [[34, 60], [46, 60]],
    ],
  },
  {
    char: '火', hun: '불', eum: '화', kind: 'origin',
    story: '활활 타오르는 불꽃을 본뜬 글자예요. 양쪽 점은 튀어 오르는 불똥처럼 보여요.',
    alive: '모닥불이 타올라요!',
    words: [{ ko: '화산', hanja: '火山', means: '땅속의 뜨거운 것이 솟아 나오는 산' }, { ko: '화력', hanja: '火力', means: '불이 타는 힘' }],
    lines: [
      [[20, 42], [24, 50], [23, 56]],
      [[82, 36], [76, 46], [77, 52]],
      [[52, 10], [44, 30], [30, 50], [27, 70], [38, 86]],
      [[52, 10], [58, 30], [70, 50], [73, 70], [62, 86]],
    ],
  },
  {
    char: '水', hun: '물', eum: '수', kind: 'origin',
    story: '굽이굽이 흐르는 물줄기를 본뜬 글자예요.',
    alive: '폭포가 쏟아지고 물결이 쳐요!',
    words: [{ ko: '생수', hanja: '生水', means: '샘에서 나온 맑은 물' }, { ko: '수중', hanja: '水中', means: '물속' }],
    lines: [
      [[50, 10], [42, 28], [57, 48], [43, 68], [52, 90]],
      [[24, 20], [32, 38], [20, 56], [28, 80]],
      [[78, 14], [71, 26], [77, 40]],
      [[77, 48], [70, 62], [80, 82]],
    ],
  },
  {
    char: '木', hun: '나무', eum: '목', kind: 'origin',
    story: '위로 뻗은 가지와 아래로 뻗은 뿌리, 나무 한 그루를 본뜬 글자예요.',
    alive: '소나무가 쑥쑥 자랐어요!',
    words: [{ ko: '목수', hanja: '木手', means: '나무로 집이나 물건을 만드는 사람' }, { ko: '초목', hanja: '草木', means: '풀과 나무' }],
    lines: [
      [[16, 26], [30, 42], [50, 48], [70, 42], [84, 26]],
      [[50, 12], [50, 50], [50, 88]],
      [[50, 62], [38, 76], [22, 88]],
      [[50, 62], [62, 76], [78, 88]],
    ],
  },
  {
    char: '金', hun: '쇠', eum: '금', kind: 'memo',
    story: '지붕 아래에 쇠로 만든 종이 달려 있다고 생각하면 외우기 쉬워요. 사람의 성으로 쓰면 ‘김’이라고 읽어요.',
    alive: '댕! 쇠종이 울려요!',
    words: [{ ko: '황금', hanja: '黃金', means: '누런빛이 나는 금' }, { ko: '입금', hanja: '入金', means: '은행 같은 곳에 돈을 넣는 일' }],
    lines: [
      [[50, 8], [32, 24], [8, 36]],
      [[50, 8], [68, 24], [92, 36]],
      [[26, 40], [74, 40]],
      [[33, 66], [67, 66]],
      [[50, 40], [50, 56], [50, 76]],
      [[42, 46], [34, 56], [28, 76]],
      [[58, 46], [66, 56], [72, 76]],
      [[12, 90], [88, 90]],
    ],
  },
  {
    char: '土', hun: '흙', eum: '토', kind: 'origin',
    story: '땅 위에 쌓인 흙덩이를 본뜬 글자예요.',
    alive: '푹신한 흙 언덕이 생겼어요!',
    words: [{ ko: '국토', hanja: '國土', means: '나라의 땅' }, { ko: '토지', hanja: '土地', means: '사람이 쓰는 땅' }],
    lines: [
      [[24, 78], [32, 50], [50, 32], [68, 50], [76, 78]],
      [[50, 32], [50, 56], [50, 80]],
      [[8, 82], [50, 82], [92, 82]],
    ],
  },
  {
    char: '山', hun: '메', eum: '산', kind: 'origin',
    story: '나란히 솟은 세 봉우리를 본뜬 글자예요. ‘메’는 산을 부르던 옛말이에요.',
    alive: '다섯 봉우리가 우뚝 솟았어요!',
    words: [{ ko: '등산', hanja: '登山', means: '산에 오르는 일' }, { ko: '강산', hanja: '江山', means: '강과 산, 우리 자연' }],
    lines: [
      [[34, 58], [50, 14], [66, 58]],
      [[25, 40], [9, 84], [50, 84], [91, 84]],
      [[75, 40], [84, 64], [91, 84]],
    ],
  },
  {
    char: '大', hun: '큰', eum: '대', kind: 'origin',
    story: '앞을 보고 당당하게 선 사람을 본뜬 글자예요. 팔다리를 활짝 벌리면 아주 커 보여요.',
    alive: '커다란 거인이 기지개를 켜요!',
    words: [{ ko: '대문', hanja: '大門', means: '집에서 가장 큰 문' }, { ko: '대회', hanja: '大會', means: '많은 사람이 모여 겨루는 큰 모임' }],
    lines: [
      [[8, 36], [30, 42], [50, 42], [70, 42], [92, 36]],
      [[50, 14], [48, 56], [38, 74], [30, 92]],
      [[50, 56], [62, 74], [70, 92]],
    ],
  },
  {
    char: '小', hun: '작을', eum: '소', kind: 'origin',
    story: '모래알처럼 작은 점 세 개에서 나온 글자예요.',
    alive: '작은 병아리 셋이 삐악삐악!',
    words: [{ ko: '소인', hanja: '小人', means: '나이가 어리거나 키가 작은 사람' }, { ko: '대소', hanja: '大小', means: '크고 작음' }],
    lines: [
      [[50, 26], [50, 34]],
      [[27, 60], [27, 68]],
      [[73, 60], [73, 68]],
    ],
  },
];

export const byChar = (c: string): Hanja => HANJA.find((h) => h.char === c)!;
/** 날 일 */
export const nameOf = (h: Hanja): string => `${h.hun} ${h.eum}`;
/** 받침에 맞는 말을 붙여요. josa('큰 대', '이', '가') → '큰 대가' */
export const josa = (word: string, closed: string, open: string): string =>
  word + ((word.charCodeAt(word.length - 1) - 0xac00) % 28 ? closed : open);
/** ‘날 일’이, ‘큰 대’가 */
export const quoted = (h: Hanja, closed: string, open: string): string => `‘${nameOf(h)}’${josa(nameOf(h), closed, open).slice(nameOf(h).length)}`;
