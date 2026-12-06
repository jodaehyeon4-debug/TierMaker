/* 이상형 월드컵 실시간 방 — Firebase Realtime Database (학생 화면에는 로그인 없음: 보이지 않는 익명 접속) */
window.WCRoom = (() => {
  "use strict";
  const SDK = "https://www.gstatic.com/firebasejs/10.12.2/";
  const ALPHA = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let fb = null, db = null, uid = null, ready = null;

  const cfg = () => (window.TIER_CONFIG && window.TIER_CONFIG.firebase) || null;
  const available = () => !!(window.__FAKE_FB || (cfg() && cfg().databaseURL));
  function loadScript(src) {
    return new Promise((res, rej) => {
      if ([...document.scripts].some(s => s.src === src)) return res();
      const s = document.createElement("script"); s.src = src; s.onload = res;
      s.onerror = () => rej(new Error("서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요."));
      document.head.appendChild(s);
    });
  }
  function init() {
    if (!available()) return Promise.reject(new Error("월드컵 서버가 아직 설정되지 않았어요."));
    if (ready) return ready;
    ready = (async () => {
      if (window.__FAKE_FB) fb = window.__FAKE_FB;
      else {
        await loadScript(SDK + "firebase-app-compat.js");
        await loadScript(SDK + "firebase-auth-compat.js");
        await loadScript(SDK + "firebase-database-compat.js");
        fb = window.firebase;
        if (!fb.apps.length) fb.initializeApp(cfg());
      }
      const cred = await fb.auth().signInAnonymously();
      uid = cred.user.uid;
      db = fb.database();
    })();
    ready.catch(() => { ready = null; });
    return ready;
  }
  const ref = p => db.ref(p);
  const val = async p => (await ref(p).get()).val();
  const base = code => `wc/${code}`;
  const makeCode = () => Array.from({ length: 6 }, () => ALPHA[Math.floor(Math.random() * ALPHA.length)]).join("");
  const cleanCode = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

  async function create({ title, cands, bracket }) {
    await init();
    let code;
    for (let i = 0; i < 10; i++) { code = makeCode(); if (!(await val(`${base(code)}/meta`))) break; }
    await ref(`${base(code)}/meta`).set({ owner: uid, title, created: Date.now(), size: bracket.size });
    await ref(`${base(code)}/cands`).set(cands);
    await ref(`${base(code)}/bracket`).set(bracket);
    await ref(`${base(code)}/cur`).set({ r: 0, m: 0, rev: 0, key: "0_0_0", state: "open", showLive: false });
    return code;
  }
  async function get(code) { await init(); return await val(`${base(cleanCode(code))}/meta`); }
  async function watch(code, cb) {
    await init();
    const r = ref(base(code)); const h = s => cb(s.val());
    r.on("value", h);
    return () => r.off("value", h);
  }
  async function watchPart(code, part, cb) {
    await init();
    const r = ref(`${base(code)}/${part}`); const h = s => cb(s.val());
    r.on("value", h);
    return () => r.off("value", h);
  }
  async function read(code, part) { await init(); return await val(`${base(code)}/${part}`); }
  async function setCur(code, cur) { await init(); await ref(`${base(code)}/cur`).set(cur); }
  async function setBracket(code, b) { await init(); await ref(`${base(code)}/bracket`).set(b); }
  async function update(code, paths) { await init(); const up = {}; for (const k in paths) up[`${base(code)}/${k}`] = paths[k]; await ref("").update(up); }
  async function hide(code, key, who, on) { await init(); await ref(`${base(code)}/hide/${key}/${who}`).set(on ? true : null); }
  async function join(code, name) {
    await init();
    const me = ref(`${base(code)}/members/${uid}`);
    await me.set({ name, at: Date.now() });
    me.onDisconnect().remove();
    return { uid };
  }
  async function myVote(code, key) { await init(); return await val(`${base(code)}/votes/${key}/${uid}`); }
  async function vote(code, key, { pick, why, name }) {
    await init();
    await ref(`${base(code)}/votes/${key}/${uid}`).set({ pick, why: String(why).trim(), name, at: Date.now() });
  }
  async function close(code) { await init(); await ref(base(code)).remove(); }

  return { available, init, cleanCode, create, get, read, watch, watchPart, setCur, setBracket, update, hide, join, myVote, vote, close, get uid() { return uid; } };
})();
