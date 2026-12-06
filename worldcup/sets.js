/* 바로 쓸 수 있는 수업 세트 — 티어메이커 수업 세트의 그림을 그대로 씀 */
window.WC_SETS = [
  { code: "BANCHAN", count: 32, title: "급식 반찬 월드컵 — 최고의 반찬은?", short: "급식 반찬", src: "../templates/BANCHAN.json" },
  { code: "FUNCLASS", count: 32, title: "수업 월드컵 — 가장 재미있었던 수업은?", short: "재미있던 수업", src: "../templates/FUNCLASS.json" },
  { code: "MEMORY", count: 31, title: "1년 교육활동 월드컵 — 최고의 추억은?", short: "1년 교육활동", src: "../templates/MEMORY.json" },
  { code: "SEJONG", count: 67, title: "세종대왕 업적 월드컵 — 가장 중요한 업적은?", short: "세종대왕 업적", src: "../templates/SEJONG.json" },
];

/* 수업 세트 JSON(티어메이커 형식) → 월드컵 후보 { id: {name, img, desc} } */
window.WCSetToCands = function (tpl) {
  const out = {};
  const items = (tpl && tpl.items) || {};
  for (const id in items) {
    const it = items[id];
    const name = it.title || it.text || it.cap || id;
    const img = it.type === "img" && it.src ? (/^(data:|https?:)/.test(it.src) ? it.src : "../" + it.src) : "";
    out[id] = { name: String(name).slice(0, 40), img, desc: String(it.desc || "").slice(0, 120) };
  }
  return out;
};
