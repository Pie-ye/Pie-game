import { matchSpell } from '../src/spells.js';
const cases = [
  ['火球', 'fireball'], ['放火球!', 'fireball'], ['Fireball', 'fireball'], ['fire ball', 'fireball'], ['fire bowl', 'fireball'],
  ['冰錐', 'ice'], ['冰椎', 'ice'], ['ice spike', 'ice'], ['Ice Spikes!', 'ice'],
  ['閃電', 'lightning'], ['闪电', 'lightning'], ['lightning', 'lightning'], ['Lightening', 'lightning'],
  ['護盾', 'shield'], ['护盾', 'shield'], ['shield', 'shield'], ['sheild', 'shield'],
  ['傳送', 'blink'], ['传送', 'blink'], ['blink', 'blink'], ['blank', 'blink'],
  ['你好', null], ['今天天氣很好', null], ['hello world', null], ['children', null], ['', null],
];
let fail = 0;
for (const [text, want] of cases) {
  const m = matchSpell(text);
  const got = m ? m.spell.id : null;
  if (got !== want) { fail++; console.log('FAIL', JSON.stringify(text), 'want', want, 'got', got); }
}
console.log(fail ? fail + ' failed' : 'match: all ' + cases.length + ' passed');
process.exit(fail ? 1 : 0);
