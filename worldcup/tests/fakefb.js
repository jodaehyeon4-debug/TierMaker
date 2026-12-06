/* 테스트용 가짜 Firebase — 주소에 ?fake=1 이 있을 때만. 같은 브라우저의 탭끼리 localStorage로 데이터를 나눠 가짐.
   규칙 흉내: 투표는 cur.state가 open이고 키가 현재 대결일 때만 받음(진짜 서버 규칙과 같은 조건). */
(() => {
  if (!/[?&]fake=1/.test(location.search)) return;
  const KEY = "wcfake";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } };
  const save = d => { localStorage.setItem(KEY, JSON.stringify(d)); fire(); };
  const parts = p => String(p || "").split("/").filter(Boolean);
  const getAt = (d, p) => parts(p).reduce((o, k) => (o == null ? null : o[k] ?? null), d);
  function setAt(d, p, v) {
    const ks = parts(p); if (!ks.length) return v;
    let o = d; for (let i = 0; i < ks.length - 1; i++) { if (typeof o[ks[i]] !== "object" || o[ks[i]] === null) o[ks[i]] = {}; o = o[ks[i]]; }
    if (v === null || v === undefined) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = JSON.parse(JSON.stringify(v));
    return d;
  }
  function allowed(d, p, v) {
    const m = parts(p);
    if (m[0] === "wc" && m[2] === "votes" && m.length >= 5 && v !== null) {
      const cur = getAt(d, `wc/${m[1]}/cur`) || {};
      if (cur.state !== "open" || m[3] !== cur.key) return false;
      const w = String((v && v.why) || "").trim();
      if (w.length < 5 || w.length > 200) return false;
    }
    return true;
  }
  const listeners = new Set();
  let lastSnap = new Map();
  function fire() {
    const d = load();
    for (const l of listeners) {
      const s = JSON.stringify(getAt(d, l.p));
      if (lastSnap.get(l) !== s) { lastSnap.set(l, s); try { l.cb({ val: () => JSON.parse(s) }); } catch (e) { console.error(e); } }
    }
  }
  window.addEventListener("storage", e => { if (e.key === KEY) fire(); });
  const denied = () => Promise.reject(Object.assign(new Error("PERMISSION_DENIED"), { code: "PERMISSION_DENIED" }));
  const ref = p => ({
    get: async () => { const v = getAt(load(), p); return { val: () => v }; },
    set: async v => { const d = load(); if (!allowed(d, p, v)) return denied(); save(setAt(d, p, v)); },
    remove: async () => { save(setAt(load(), p, null)); },
    update: async obj => { let d = load(); for (const k in obj) { const full = [p, k].filter(Boolean).join("/"); if (!allowed(d, full, obj[k])) return denied(); d = setAt(d, full, obj[k]); } save(d); },
    on: (_ev, cb) => { const l = { p, cb }; listeners.add(l); lastSnap.delete(l); const v = getAt(load(), p); lastSnap.set(l, JSON.stringify(v)); cb({ val: () => v }); },
    off: (_ev, cb) => { for (const l of listeners) if (l.p === p && l.cb === cb) listeners.delete(l); },
    onDisconnect: () => ({ remove: () => {} }),
  });
  let uid = sessionStorage.getItem("wcfake.uid");
  if (!uid) { uid = "u" + Math.random().toString(36).slice(2, 9); sessionStorage.setItem("wcfake.uid", uid); }
  window.__FAKE_FB = {
    auth: () => ({ signInAnonymously: async () => ({ user: { uid } }) }),
    database: () => ({ ref }),
  };
})();
