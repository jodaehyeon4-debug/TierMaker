/* 이상형 월드컵 — 화면과 상관없는 순수 계산 (교사·학생 화면 공용, node 테스트 가능) */
(function (root) {
  "use strict";
  const SIZES = [4, 8, 16, 32];
  const WHY_MIN = 5, WHY_MAX = 200;

  const sizesFor = n => SIZES.filter(s => s <= n);

  function shuffle(arr, rand) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function buildBracket(candIds, size, rand = Math.random) {
    const picked = shuffle(candIds, rand).slice(0, size);
    const rounds = [];
    for (let n = size / 2, r = 0; n >= 1; n /= 2, r++) {
      const ms = [];
      for (let m = 0; m < n; m++) ms.push(r === 0 ? { a: picked[2 * m], b: picked[2 * m + 1], win: null } : { a: null, b: null, win: null });
      rounds.push(ms);
    }
    return { size, rounds };
  }

  function roundLabel(size, r) {
    const n = size / Math.pow(2, r);
    if (n === 2) return "결승";
    if (n === 4) return "4강";
    return n + "강";
  }
  function matchLabel(b, r, m) {
    const lab = roundLabel(b.size, r), total = b.rounds[r].length;
    return total === 1 ? lab : `${lab} ${m + 1}/${total}`;
  }

  /* 파이어베이스는 빈 배열·null을 지우므로, 읽을 때 모양을 다시 맞춘다 */
  function normBracket(b) {
    if (!b) return null;
    const size = b.size, rounds = [];
    const src = Array.isArray(b.rounds) ? b.rounds : Object.values(b.rounds || {});
    for (let n = size / 2, r = 0; n >= 1; n /= 2, r++) {
      const row = src[r] ? (Array.isArray(src[r]) ? src[r] : Object.values(src[r])) : [];
      const ms = [];
      for (let m = 0; m < n; m++) { const x = row[m] || {}; const o = { a: x.a || null, b: x.b || null, win: x.win || null }; if (x.key) { o.key = x.key; o.va = x.va || 0; o.vb = x.vb || 0; } ms.push(o); }
      rounds.push(ms);
    }
    return { size, rounds };
  }

  function advance(bracket, r, m, win) {
    const b = JSON.parse(JSON.stringify(bracket));
    const match = b.rounds[r][m];
    match.win = win;
    const winner = match[win];
    if (r + 1 < b.rounds.length) {
      const nx = b.rounds[r + 1][Math.floor(m / 2)];
      nx[m % 2 === 0 ? "a" : "b"] = winner;
    }
    let next = null;
    if (m + 1 < b.rounds[r].length) next = { r, m: m + 1 };
    else if (r + 1 < b.rounds.length) next = { r: r + 1, m: 0 };
    return { bracket: b, next };
  }

  function champion(b) {
    if (!b) return null;
    const f = b.rounds[b.rounds.length - 1][0];
    return f && f.win ? f[f.win] : null;
  }

  function tally(votes, hide) {
    votes = votes || {}; hide = hide || {};
    let a = 0, bb = 0;
    const reasons = [];
    for (const uid in votes) {
      const v = votes[uid]; if (!v || (v.pick !== "a" && v.pick !== "b")) continue;
      if (v.pick === "a") a++; else bb++;
      reasons.push({ uid, pick: v.pick, why: v.why || "", name: v.name || "", at: v.at || 0, hidden: !!hide[uid] });
    }
    reasons.sort((x, y) => y.at - x.at);
    return { a, b: bb, total: a + bb, reasons };
  }
  const decide = t => (t.a > t.b ? "a" : t.b > t.a ? "b" : null);

  const voteKey = (r, m, rev) => `${r}_${m}_${rev || 0}`;

  function validWhy(s) {
    const t = String(s || "").trim();
    if (t.length < WHY_MIN) return { ok: false, msg: `이유를 ${WHY_MIN}글자 이상 써 주세요.` };
    if (t.length > WHY_MAX) return { ok: false, msg: `이유는 ${WHY_MAX}글자까지 쓸 수 있어요.` };
    return { ok: true, msg: "" };
  }

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function toCSV(rows) {
    const cell = v => { const s = String(v ?? ""); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    return "﻿" + rows.map(r => r.map(cell).join(",")).join("\r\n");
  }

  const api = { SIZES, WHY_MIN, WHY_MAX, sizesFor, buildBracket, normBracket, roundLabel, matchLabel, advance, champion, tally, decide, voteKey, validWhy, esc, toCSV };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.WCCore = api;
})(typeof window !== "undefined" ? window : globalThis);
