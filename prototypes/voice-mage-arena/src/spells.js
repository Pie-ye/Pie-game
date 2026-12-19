// 法術資料與語音模糊比對（純函式，可在 Node 測試）
// 新增法術：在 SPELLS 加一筆，再到 main.js 的 CASTERS 補上同 id 的施法函式。

export const SPELLS = [
  {
    id: 'fireball', key: '1', name: '火球', en: 'Fireball', cost: 20, cooldown: 1.4, color: '#ff7a2a',
    aliases: ['火球', '火求', '火秋', '或球', '火毬', '伙球', '活球', '火丘', 'fireball', 'fire ball', 'fireballs', 'fire bowl', 'fire bull'],
  },
  {
    id: 'ice', key: '2', name: '冰錐', en: 'Ice Spike', cost: 12, cooldown: 0.9, color: '#6fd6ff',
    aliases: ['冰錐', '冰锥', '冰椎', '冰追', '冰堆', '冰垂', '冰隹', '冰雕', 'icespike', 'ice spike', 'ice pike', 'ice spikes', 'ice spy'],
  },
  {
    id: 'lightning', key: '3', name: '閃電', en: 'Lightning', cost: 30, cooldown: 2.8, color: '#d9d4ff',
    aliases: ['閃電', '闪电', '陝電', '閃店', '山電', '山店', '陕电', '閃點', 'lightning', 'lightening', 'lighting', 'light ning', 'thunder'],
  },
  {
    id: 'shield', key: '4', name: '護盾', en: 'Shield', cost: 25, cooldown: 6, color: '#7affc8',
    aliases: ['護盾', '护盾', '互盾', '戶盾', '胡盾', '護頓', '護順', '護楯', 'shield', 'sheild', 'she old', 'shields'],
  },
  {
    id: 'blink', key: '5', name: '傳送', en: 'Blink', cost: 15, cooldown: 2, color: '#c58bff',
    aliases: ['傳送', '传送', '船送', '穿送', '傳宋', '專送', '轉送', 'blink', 'blank', 'blinks'],
  },
];

export function normalize(s) {
  return String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
}

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

const isAscii = (s) => /^[\x00-\x7f]+$/.test(s);

// 回傳 { spell, score, alias } 或 null。score 1 = 完全包含別名。
export function matchSpell(text) {
  const t = normalize(text);
  if (!t) return null;
  let best = null;
  for (const spell of SPELLS) {
    for (const raw of spell.aliases) {
      const a = normalize(raw);
      let score = 0;
      if (t.includes(a)) score = 1;
      else if (isAscii(a) && a.length >= 5) {
        // 英文：滑動視窗的編輯距離
        for (let w = a.length - 1; w <= a.length + 1; w++) {
          for (let i = 0; i + w <= t.length; i++) {
            const sim = 1 - lev(a, t.slice(i, i + w)) / a.length;
            if (sim > score) score = sim;
          }
        }
        const need = a.length >= 8 ? 0.72 : 0.79;
        if (score < need) score = 0;
      }
      if (score > 0 && (!best || score > best.score)) best = { spell, score, alias: raw };
    }
  }
  return best;
}
