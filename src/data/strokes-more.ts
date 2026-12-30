// 둘째 두루마리(16~30폭)의 획. 첫 화면을 빨리 열려고 따로 두었다가 Screens.tsx와 함께 받아요.
import { addStrokes } from './strokes.ts';
import type { Raw } from './strokes.ts';
import sixteen from './strokes/16.json' with { type: 'json' };
import seventeen from './strokes/17.json' with { type: 'json' };
import eighteen from './strokes/18.json' with { type: 'json' };
import nineteen from './strokes/19.json' with { type: 'json' };
import twenty from './strokes/20.json' with { type: 'json' };
import twentyone from './strokes/21.json' with { type: 'json' };
import twentytwo from './strokes/22.json' with { type: 'json' };
import twentythree from './strokes/23.json' with { type: 'json' };
import twentyfour from './strokes/24.json' with { type: 'json' };
import twentyfive from './strokes/25.json' with { type: 'json' };
import twentysix from './strokes/26.json' with { type: 'json' };
import twentyseven from './strokes/27.json' with { type: 'json' };
import twentyeight from './strokes/28.json' with { type: 'json' };
import twentynine from './strokes/29.json' with { type: 'json' };
import thirty from './strokes/30.json' with { type: 'json' };

addStrokes({ ...sixteen, ...seventeen, ...eighteen, ...nineteen, ...twenty, ...twentyone, ...twentytwo, ...twentythree, ...twentyfour, ...twentyfive, ...twentysix, ...twentyseven, ...twentyeight, ...twentynine, ...thirty } as Record<string, Raw>);
