const test = require("node:test");
const assert = require("node:assert");
const C = require("../wc-core.js");

function seeded(seed) { return () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
const ids = n => Array.from({ length: n }, (_, i) => "c" + String(i + 1).padStart(2, "0"));

test("sizesFor: 후보 수 이하만", () => {
  assert.deepStrictEqual(C.sizesFor(31), [4, 8, 16]);
  assert.deepStrictEqual(C.sizesFor(32), [4, 8, 16, 32]);
  assert.deepStrictEqual(C.sizesFor(3), []);
});

test("buildBracket: 16강 8경기, 중복 없음", () => {
  const b = C.buildBracket(ids(67), 16, seeded(7));
  assert.strictEqual(b.size, 16);
  assert.strictEqual(b.rounds.length, 4);
  assert.strictEqual(b.rounds[0].length, 8);
  const all = b.rounds[0].flatMap(m => [m.a, m.b]);
  assert.strictEqual(new Set(all).size, 16);
  assert.strictEqual(b.rounds[3].length, 1);
  assert.strictEqual(b.rounds[1][0].a, null);
});

test("advance: 끝까지 가면 우승 1명, next null", () => {
  let b = C.buildBracket(ids(16), 16, seeded(3));
  let cur = { r: 0, m: 0 }, n = 0;
  while (cur) {
    const res = C.advance(b, cur.r, cur.m, "a");
    b = res.bracket; cur = res.next; n++;
  }
  assert.strictEqual(n, 15);
  assert.ok(C.champion(b));
  assert.strictEqual(C.champion(b), b.rounds[0][0].a);
});

test("advance: 원본을 바꾸지 않음", () => {
  const b = C.buildBracket(ids(4), 4, seeded(1));
  const before = JSON.stringify(b);
  C.advance(b, 0, 0, "b");
  assert.strictEqual(JSON.stringify(b), before);
});

test("labels", () => {
  assert.strictEqual(C.roundLabel(16, 0), "16강");
  assert.strictEqual(C.roundLabel(16, 2), "4강");
  assert.strictEqual(C.roundLabel(16, 3), "결승");
  const b = C.buildBracket(ids(16), 16, seeded(2));
  assert.strictEqual(C.matchLabel(b, 0, 2), "16강 3/8");
  assert.strictEqual(C.matchLabel(b, 3, 0), "결승");
});

test("tally/decide: 숨김은 집계 포함, 동점 null", () => {
  const v = { u1: { pick: "a", why: "맛있어서 좋아요", name: "가" }, u2: { pick: "b", why: "건강에 좋아서요", name: "나" } };
  const t = C.tally(v, { u2: true });
  assert.strictEqual(t.a, 1); assert.strictEqual(t.b, 1); assert.strictEqual(t.total, 2);
  assert.strictEqual(t.reasons.find(r => r.uid === "u2").hidden, true);
  assert.strictEqual(C.decide(t), null);
  assert.strictEqual(C.decide(C.tally({}, {})), null);
  assert.strictEqual(C.decide(C.tally({ u1: v.u1 }, null)), "a");
});

test("validWhy", () => {
  assert.strictEqual(C.validWhy("좋아").ok, false);
  assert.match(C.validWhy("좋아").msg, /5/);
  assert.strictEqual(C.validWhy("   좋아요   ").ok, false);
  assert.strictEqual(C.validWhy("정말 맛있어서").ok, true);
  assert.strictEqual(C.validWhy("가".repeat(201)).ok, false);
});

test("esc / toCSV", () => {
  assert.strictEqual(C.esc('<b>"x"</b>'), "&lt;b&gt;&quot;x&quot;&lt;/b&gt;");
  const csv = C.toCSV([["이름", "이유"], ["가", 'a,"b"']]);
  assert.ok(csv.startsWith("﻿"));
  assert.ok(csv.includes('"a,""b"""'));
});

test("voteKey", () => { assert.strictEqual(C.voteKey(1, 2, 0), "1_2_0"); });
