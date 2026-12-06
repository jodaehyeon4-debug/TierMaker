/* 이상형 월드컵 — 교사 화면 (방 열기 + 실시간 진행) */
(() => {
"use strict";
const C = window.WCCore, R = window.WCRoom;
const { esc } = C;
const $ = s => document.querySelector(s);
const app = $("#app");
const params = new URLSearchParams(location.search);
const code = R.cleanCode(params.get("code"));
const FAKE = params.get("fake") === "1" ? "&fake=1" : "";
const RECENT = "wc.v1.myrooms";

let toastTimer = 0;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600); }
const recent = () => { try { return JSON.parse(localStorage.getItem(RECENT) || "[]"); } catch { return []; } };
function remember(r) { try { localStorage.setItem(RECENT, JSON.stringify([r, ...recent().filter(x => x.code !== r.code)].slice(0, 10))); } catch {} }
const studentUrl = c => new URL(`index.html?code=${c}${FAKE}`, location.href).href;
const shortUrl = c => studentUrl(c).replace(/^https?:\/\//, "").replace(/&fake=1$/, "");
function josa(w, pair) { const ch = String(w).trim().slice(-1).charCodeAt(0); if (ch < 0xac00 || ch > 0xd7a3) return w + pair[1]; return w + ((ch - 0xac00) % 28 ? pair[0] : pair[1]); }

if (!R.available()) { app.innerHTML = `<div class="panel narrow"><h1>서버 설정이 없어요</h1><p>config.js의 Firebase 설정을 확인해 주세요.</p></div>`; return; }
if (code) livePage(code); else startPage();

/* ───────── 방 열기 ───────── */
function startPage() {
  let cands = {}, title = "", chosen = "";
  app.innerHTML = `<div class="panel wide start">
    <h1>이상형 월드컵 열기</h1>
    <p class="sub">주제를 고르고 방을 열면 학생용 코드가 나와요. 학생들은 한 대결씩 함께 투표하고, 고를 때마다 이유를 써요.</p>
    <section><h2>1. 주제 고르기</h2>
      <div class="sets" id="sets">${WC_SETS.map(s => `<button class="set" data-set="${s.code}"><b>${esc(s.short)}</b><span>후보 ${s.count}개</span></button>`).join("")}
        <button class="set" data-set="__own"><b>직접 만들기</b><span>글자나 사진으로</span></button></div>
      <div id="own" hidden>
        <label class="field">월드컵 제목<input id="ownTitle" maxlength="60" placeholder="예: 우리 반 최고의 체험학습 장소는?"></label>
        <div class="own-add">
          <label class="field grow">후보 이름(한 줄에 하나씩)<textarea id="ownLines" rows="4" placeholder="놀이공원&#10;과학관&#10;바닷가"></textarea></label>
          <div class="own-btns"><button class="btn" id="addLines">글자 후보 넣기</button>
            <label class="btn">사진으로 넣기<input type="file" id="addPics" accept="image/*" multiple hidden></label>
            <p class="hint">사진 파일 이름이 후보 이름이 돼요. 넣은 뒤 고칠 수 있어요.</p></div>
        </div>
        <div class="own-list" id="ownList"></div>
      </div>
    </section>
    <section><h2>2. 몇 강으로 할까요?</h2>
      <div class="row"><select id="size"></select><span class="hint" id="sizeHint">주제를 먼저 골라 주세요.</span></div>
    </section>
    <div class="row end"><p class="err" id="err"></p><button class="btn primary big" id="go" disabled>방 열기</button></div>
    ${recent().length ? `<section><h2>최근에 연 방</h2><div class="recent">${recent().map(r => `<a class="btn" href="?code=${esc(r.code)}${FAKE}"><b>${esc(r.code)}</b> ${esc(r.title)}</a>`).join("")}</div></section>` : ""}
  </div>`;

  const own = $("#own"), sizeSel = $("#size"), go = $("#go"), err = $("#err");
  function refresh() {
    const n = Object.keys(cands).length, sizes = C.sizesFor(n), prev = +sizeSel.value || 16;
    sizeSel.innerHTML = sizes.map(s => `<option value="${s}">${C.roundLabel(s, 0)}</option>`).join("");
    if (sizes.length) sizeSel.value = String(sizes.includes(prev) ? prev : sizes.includes(16) ? 16 : sizes[sizes.length - 1]);
    $("#sizeHint").textContent = !chosen ? "주제를 먼저 골라 주세요." : n < 4 ? `후보가 ${n}개예요. 4개 이상 있어야 해요.` : `후보 ${n}개 중에서 무작위로 뽑아 대결해요.`;
    go.disabled = !sizes.length;
    if (chosen === "__own") renderOwn();
  }
  function renderOwn() {
    $("#ownList").innerHTML = Object.entries(cands).map(([id, c]) => `<div class="own-item" data-id="${id}">
      ${c.img ? `<img src="${esc(c.img)}" alt="">` : `<div class="noimg">${esc(c.name.slice(0, 2))}</div>`}
      <input value="${esc(c.name)}" maxlength="40" aria-label="후보 이름"><button class="icon-btn" data-del title="빼기">×</button></div>`).join("");
  }
  $("#sets").addEventListener("click", async e => {
    const b = e.target.closest(".set"); if (!b) return;
    document.querySelectorAll(".set").forEach(x => x.classList.toggle("on", x === b));
    chosen = b.dataset.set; err.textContent = "";
    if (chosen === "__own") { own.hidden = false; cands = {}; title = ""; refresh(); return; }
    own.hidden = true;
    const s = WC_SETS.find(x => x.code === chosen);
    try {
      const r = await fetch(s.src, { cache: "no-cache" });
      if (!r.ok) throw 0;
      cands = WCSetToCands(await r.json()); title = s.title;
    } catch { err.textContent = "수업 세트를 불러오지 못했어요."; cands = {}; }
    refresh();
  });
  let seq = 0;
  const newId = () => "o" + Date.now().toString(36) + (seq++);
  $("#addLines").addEventListener("click", () => {
    const lines = $("#ownLines").value.split("\n").map(s => s.trim()).filter(Boolean);
    lines.forEach(n => { cands[newId()] = { name: n.slice(0, 40), img: "", desc: "" }; });
    $("#ownLines").value = ""; refresh();
  });
  $("#addPics").addEventListener("change", async e => {
    const files = [...e.target.files]; e.target.value = "";
    for (const f of files) {
      try { cands[newId()] = { name: f.name.replace(/\.[^.]+$/, "").slice(0, 40), img: await shrink(f), desc: "" }; }
      catch { toast(`'${f.name}' 사진을 읽지 못했어요.`); }
    }
    refresh();
  });
  $("#ownList").addEventListener("input", e => { const it = e.target.closest(".own-item"); if (it && cands[it.dataset.id]) cands[it.dataset.id].name = e.target.value.slice(0, 40); });
  $("#ownList").addEventListener("click", e => { const it = e.target.closest("[data-del]") && e.target.closest(".own-item"); if (it) { delete cands[it.dataset.id]; refresh(); } });

  go.addEventListener("click", async () => {
    err.textContent = "";
    const t = chosen === "__own" ? ($("#ownTitle").value.trim() || "우리 반 이상형 월드컵") : title;
    for (const id in cands) if (!cands[id].name.trim()) { err.textContent = "이름이 빈 후보가 있어요."; return; }
    const size = +sizeSel.value;
    const bracket = C.buildBracket(Object.keys(cands), size);
    const used = {}; bracket.rounds[0].forEach(m => { used[m.a] = cands[m.a]; used[m.b] = cands[m.b]; });
    go.disabled = true; go.textContent = "여는 중…";
    try {
      const c = await R.create({ title: t, cands: used, bracket });
      remember({ code: c, title: t });
      location.href = `?code=${c}${FAKE}`;
    } catch (e2) { err.textContent = /permission/i.test(String(e2 && (e2.code || e2.message))) ? "서버 규칙이 아직 바뀌지 않았어요. 교사용 안내의 'Firebase 보안 규칙 바꾸기'를 해 주세요." : (e2.message || "방을 열지 못했어요."); go.disabled = false; go.textContent = "방 열기"; }
  });
  refresh();
}

function shrink(file, max = 360) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement("canvas"); cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
      let d = cv.toDataURL("image/webp", 0.72); if (!d.startsWith("data:image/webp")) d = cv.toDataURL("image/jpeg", 0.75);
      res(d);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error("img")); };
    img.src = url;
  });
}

/* ───────── 진행 화면 ───────── */
async function livePage(code) {
  const S = { meta: null, cands: {}, bracket: null, cur: null, votes: {}, hide: {}, members: {}, showNames: true, showWaiting: false, owner: false, allVotes: null, allHide: null };
  let offKey = [], keyNow = "";
  try { S.meta = await R.get(code); } catch (e) { app.innerHTML = `<div class="panel narrow"><h1>연결하지 못했어요</h1><p>${esc(e.message)}</p></div>`; return; }
  if (!S.meta) { app.innerHTML = `<div class="panel narrow"><h1>없는 방이에요</h1><p>코드 <b>${esc(code)}</b>인 방을 찾지 못했어요. 이미 닫았을 수 있어요.</p><a class="btn" href="teacher.html${FAKE ? "?fake=1" : ""}">새로 열기</a></div>`; return; }
  S.owner = S.meta.owner === R.uid;
  remember({ code, title: S.meta.title });
  S.cands = (await R.read(code, "cands")) || {};

  R.watchPart(code, "bracket", v => { S.bracket = C.normBracket(v); render(); });
  R.watchPart(code, "members", v => { S.members = v || {}; renderCounts(); renderWaiting(); });
  R.watchPart(code, "cur", v => {
    S.cur = v; if (!v) return;
    if (v.key !== keyNow) {
      keyNow = v.key; offKey.forEach(f => f && f.then && f.then(off => off())); S.votes = {}; S.hide = {};
      offKey = [R.watchPart(code, `votes/${v.key}`, x => { S.votes = x || {}; renderVotes(); }),
                R.watchPart(code, `hide/${v.key}`, x => { S.hide = x || {}; renderVotes(); })];
    }
    if (v.state === "done" && !S.allVotes) loadAll().then(render); else render();
  });

  async function loadAll() { S.allVotes = (await R.read(code, "votes")) || {}; S.allHide = (await R.read(code, "hide")) || {}; }
  const cand = id => S.cands[id] || { name: "?", img: "" };
  const match = () => S.bracket && S.cur && S.bracket.rounds[S.cur.r] && S.bracket.rounds[S.cur.r][S.cur.m];

  function cardHTML(side, id, t, opts) {
    const c = cand(id), pct = t.total ? Math.round((t[side] / t.total) * 100) : 0;
    const showNums = opts.reveal || S.cur.showLive;
    const win = opts.reveal && S.cur.win;
    return `<div class="vcard ${side} ${win ? (S.cur.win === side ? "won" : "lost") : ""}">
      <div class="pic">${c.img ? `<img src="${esc(c.img)}" alt="">` : `<div class="noimg">${esc(c.name)}</div>`}</div>
      <div class="name">${esc(c.name)}</div>
      <div class="bar ${showNums ? "" : "masked"}"><i style="width:${showNums ? pct : 0}%"></i><span>${showNums ? `${t[side]}표 · ${pct}%` : "투표 중에는 가려 둬요"}</span></div>
    </div>`;
  }

  function render() {
    if (!S.bracket || !S.cur) return;
    if (S.cur.state === "done") return renderDone();
    const mt = match(); if (!mt) return;
    const t = C.tally(S.votes, S.hide);
    const st = S.cur.state, reveal = st === "shown";
    app.innerHTML = `<div class="live">
      <header class="live-top">
        <div class="ttl"><span class="round">${esc(C.matchLabel(S.bracket, S.cur.r, S.cur.m))}</span><h1>${esc(S.meta.title)}</h1></div>
        <div class="join"><div class="qr" id="qr"></div><div><span>참여 코드</span><b class="code">${esc(code)}</b><small>${esc(shortUrl(code))}</small></div></div>
      </header>
      <section class="stage-wrap">
        <div class="stage ${reveal ? "reveal" : ""}">
          ${cardHTML("a", mt.a, t, { reveal })}
          <div class="vs">VS</div>
          ${cardHTML("b", mt.b, t, { reveal })}
        </div>
        <div class="status" id="status"></div>
        <div class="controls" id="controls"></div>
      </section>
      <aside class="reasons">
        <div class="r-head"><h2>이유</h2><span id="counts"></span>
          <label class="tog"><input type="checkbox" id="names" ${S.showNames ? "checked" : ""}> 이름 보이기</label></div>
        <div class="waiting" id="waiting"></div>
        <div class="r-list" id="rlist"></div>
      </aside>
    </div>`;
    drawQR();
    renderControls(t); renderVotes(); renderCounts(); renderWaiting();
    $("#names").addEventListener("change", e => { S.showNames = e.target.checked; renderVotes(); });
  }

  function drawQR() {
    const box = $("#qr"); if (!box) return;
    const draw = () => { if (!window.qrcode) return false; const q = qrcode(0, "M"); q.addData(studentUrl(code)); q.make(); box.innerHTML = q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); return true; };
    if (!draw()) window.addEventListener("load", draw, { once: true });
  }

  function renderCounts() {
    const el = $("#counts"); if (!el) return;
    const n = Object.keys(S.members).length, v = Object.keys(S.votes).length;
    el.innerHTML = `<b>${v}</b> / ${n}명 냄`;
  }
  function renderWaiting() {
    const el = $("#waiting"); if (!el) return;
    const left = Object.entries(S.members).filter(([u]) => !S.votes[u]).map(([, m]) => m.name);
    el.innerHTML = left.length && S.cur && S.cur.state === "open"
      ? `<button class="link" id="wbtn">아직 안 낸 친구 ${left.length}명 ${S.showWaiting ? "접기" : "보기"}</button>${S.showWaiting ? `<div class="chips">${left.map(n => `<span>${esc(n)}</span>`).join("")}</div>` : ""}` : "";
    const b = $("#wbtn"); if (b) b.onclick = () => { S.showWaiting = !S.showWaiting; renderWaiting(); };
  }

  function renderVotes() {
    const list = $("#rlist"); if (!list || !S.cur) return;
    const mt = match(); if (!mt) return;
    const t = C.tally(S.votes, S.hide);
    list.innerHTML = t.reasons.length ? t.reasons.map(r => r.hidden
      ? `<div class="rcard hidden"><span>숨긴 이유</span><button class="link" data-show="${esc(r.uid)}">다시 보이기</button></div>`
      : `<div class="rcard ${r.pick}"><div class="who">${S.showNames ? esc(r.name) : "친구"} <em>${esc(cand(mt[r.pick]).name)}</em></div>
          <p>${esc(r.why)}</p><button class="link" data-hide="${esc(r.uid)}">숨기기</button></div>`).join("")
      : `<p class="empty">학생이 고르고 이유를 내면 여기에 바로 보여요.</p>`;
    renderCounts(); renderWaiting();
    const bars = document.querySelectorAll(".vcard .bar");
    if (bars.length === 2 && (S.cur.showLive || S.cur.state === "shown")) {
      ["a", "b"].forEach((sd, i) => { const pct = t.total ? Math.round(t[sd] / t.total * 100) : 0; bars[i].querySelector("i").style.width = pct + "%"; bars[i].querySelector("span").textContent = `${t[sd]}표 · ${pct}%`; });
    }
    if (S.cur.state === "closed" || S.cur.state === "open") renderControls(t);
  }

  list_events();
  function list_events() {
    app.addEventListener("click", async e => {
      const h = e.target.closest("[data-hide]"), s = e.target.closest("[data-show]");
      if (!h && !s) return;
      if (!S.owner) return toast("이 방을 연 기기에서만 바꿀 수 있어요.");
      try { await R.hide(code, S.cur.key, (h || s).dataset[h ? "hide" : "show"], !!h); } catch { toast("바꾸지 못했어요."); }
    });
  }

  function renderControls(t) {
    const box = $("#controls"), status = $("#status"); if (!box) return;
    const st = S.cur.state, mt = match();
    const dis = S.owner ? "" : "disabled";
    let html = "", msg = "";
    if (st === "open") {
      msg = `투표 중 · ${t.total}명이 냈어요`;
      html = `<button class="btn" data-act="live" ${dis}>${S.cur.showLive ? "표 가리기" : "표 보기"}</button>
              <button class="btn primary big" data-act="close" ${dis}>투표 마감</button>`;
    } else if (st === "closed") {
      msg = `투표를 마감했어요 · ${t.total}명`;
      html = `<button class="btn" data-act="reopen" ${dis}>다시 열기</button>
              <button class="btn primary big" data-act="reveal" ${dis}>결과 공개</button>`;
    } else if (st === "shown") {
      if (S.cur.win) {
        msg = `${esc(josa(cand(mt[S.cur.win]).name, ["이", "가"]))} 올라가요 · ${S.cur.va ?? t.a} : ${S.cur.vb ?? t.b}`;
        const last = S.cur.r === S.bracket.rounds.length - 1;
        html = `<button class="btn" data-act="revote" ${dis}>다시 투표</button>
                <button class="btn primary big" data-act="next" ${dis}>${last ? "우승 보기" : "다음 대결"}</button>`;
      } else {
        msg = `표가 같아요 (${S.cur.va ?? t.a} : ${S.cur.vb ?? t.b}). 어떻게 할까요?`;
        html = `<button class="btn" data-act="win-a" ${dis}>${esc(cand(mt.a).name)} 올리기</button>
                <button class="btn" data-act="revote" ${dis}>다시 투표</button>
                <button class="btn" data-act="win-b" ${dis}>${esc(cand(mt.b).name)} 올리기</button>`;
      }
    }
    if (!S.owner) msg += " · 다른 기기에서 연 방이라 보기만 할 수 있어요";
    status.innerHTML = msg;
    box.innerHTML = html;
  }

  app.addEventListener("click", async e => {
    const b = e.target.closest("[data-act]"); if (!b || !S.owner) return;
    const act = b.dataset.act, cur = S.cur, t = C.tally(S.votes, S.hide);
    b.disabled = true;
    try {
      if (act === "live") await R.setCur(code, { ...cur, showLive: !cur.showLive });
      else if (act === "close") await R.setCur(code, { ...cur, state: "closed" });
      else if (act === "reopen") await R.setCur(code, { ...cur, state: "open" });
      else if (act === "reveal") await R.setCur(code, { ...cur, state: "shown", win: C.decide(t), va: t.a, vb: t.b });
      else if (act === "win-a" || act === "win-b") await R.setCur(code, { ...cur, win: act.slice(-1) });
      else if (act === "revote") { const rev = (cur.rev || 0) + 1; await R.setCur(code, { r: cur.r, m: cur.m, rev, key: C.voteKey(cur.r, cur.m, rev), state: "open", showLive: false, win: null }); }
      else if (act === "next") {
        const res = C.advance(S.bracket, cur.r, cur.m, cur.win);
        Object.assign(res.bracket.rounds[cur.r][cur.m], { key: cur.key, va: cur.va ?? t.a, vb: cur.vb ?? t.b });
        const nc = res.next ? { r: res.next.r, m: res.next.m, rev: 0, key: C.voteKey(res.next.r, res.next.m, 0), state: "open", showLive: false, win: null } : { ...cur, state: "done" };
        await R.update(code, { bracket: res.bracket, cur: nc });
      }
    } catch (err) { toast("바꾸지 못했어요. 인터넷 연결을 확인해 주세요."); b.disabled = false; }
  });

  function renderDone() {
    const champ = C.champion(S.bracket), c = cand(champ);
    const votes = S.allVotes || {}, hide = S.allHide || {};
    const got = {};
    S.bracket.rounds.forEach(row => row.forEach(m => { if (!m.key) return; got[m.a] = (got[m.a] || 0) + (m.va || 0); got[m.b] = (got[m.b] || 0) + (m.vb || 0); }));
    const ranking = Object.entries(got).sort((x, y) => y[1] - x[1]);
    app.innerHTML = `<div class="done">
      <header class="live-top"><div class="ttl"><span class="round">우승</span><h1>${esc(S.meta.title)}</h1></div>
        <div class="join"><div><span>참여 코드</span><b class="code">${esc(code)}</b></div></div></header>
      <section class="champ"><div class="pic">${c.img ? `<img src="${esc(c.img)}" alt="">` : `<div class="noimg">${esc(c.name)}</div>`}</div>
        <div><p>우리 반이 고른 우승</p><h2>${esc(c.name)}</h2>${c.desc ? `<small>${esc(c.desc)}</small>` : ""}</div></section>
      <section><h3>대진표</h3><div class="bracket">${S.bracket.rounds.map((row, r) => `<div class="col"><h4>${esc(C.roundLabel(S.bracket.size, r))}</h4>${row.map(m => `<div class="bm">
        <div class="${m.win === "a" ? "w" : ""}">${esc(cand(m.a).name)}<span>${m.key ? m.va : ""}</span></div>
        <div class="${m.win === "b" ? "w" : ""}">${esc(cand(m.b).name)}<span>${m.key ? m.vb : ""}</span></div></div>`).join("")}</div>`).join("")}</div></section>
      <section><h3>후보별로 받은 표</h3><div class="rank">${ranking.map(([id, n], i) => `<div><span>${i + 1}</span>${esc(cand(id).name)}<b>${n}표</b></div>`).join("")}</div></section>
      <div class="row end"><a class="btn" href="teacher.html${FAKE ? "?fake=1" : ""}">새 월드컵 열기</a><button class="btn primary big" id="csv">이유 전체 내려받기 (엑셀)</button></div>
    </div>`;
    $("#csv").addEventListener("click", () => {
      const rows = [["라운드", "대결", "이름", "고른 것", "이유", "선생님이 숨김", "시각"]];
      S.bracket.rounds.forEach((row, r) => row.forEach((m, i) => {
        if (!m.key) return;
        const vs = votes[m.key] || {}, hd = hide[m.key] || {};
        Object.entries(vs).sort((x, y) => (x[1].at || 0) - (y[1].at || 0)).forEach(([u, v]) => rows.push([
          C.matchLabel(S.bracket, r, i), `${cand(m.a).name} vs ${cand(m.b).name}`, v.name, cand(m[v.pick]).name, v.why, hd[u] ? "숨김" : "", new Date(v.at || 0).toLocaleString("ko-KR")]));
      }));
      const blob = new Blob([C.toCSV(rows)], { type: "text/csv;charset=utf-8" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `이상형월드컵_${code}_이유.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    });
  }
}

})();
