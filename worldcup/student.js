/* 이상형 월드컵 — 학생 화면 */
(() => {
"use strict";
const C = window.WCCore, R = window.WCRoom;
const { esc } = C;
const $ = s => document.querySelector(s);
const app = $("#app");
const params = new URLSearchParams(location.search);
const ME = "wc.v1.me";
let toastTimer = 0;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600); }
function josa(w, pair) { const ch = String(w).trim().slice(-1).charCodeAt(0); if (ch < 0xac00 || ch > 0xd7a3) return w + pair[1]; return w + ((ch - 0xac00) % 28 ? pair[0] : pair[1]); }
const saved = () => { try { return JSON.parse(localStorage.getItem(ME) || "{}"); } catch { return {}; } };

if (!R.available()) { app.innerHTML = `<div class="panel narrow"><h1>아직 준비 중이에요</h1><p>선생님께 알려 주세요.</p></div>`; return; }

const urlCode = R.cleanCode(params.get("code"));
const me = saved();
if (urlCode && me.code === urlCode && me.name) enter(urlCode, me.name, true);
else entryPage(urlCode || "", me.name || "");

function entryPage(code, name, msg = "") {
  app.innerHTML = `<form class="panel narrow entry" id="f" autocomplete="off">
    <h1>이상형 월드컵</h1>
    <p class="sub">선생님이 알려 준 코드와 내 이름을 넣어요.</p>
    <label class="field">참여 코드<input id="code" value="${esc(code)}" maxlength="6" placeholder="영어·숫자 6자리" autocapitalize="characters" spellcheck="false" inputmode="text"></label>
    <label class="field">이름<input id="name" value="${esc(name)}" maxlength="20" placeholder="예: 김덕과"></label>
    <p class="err" id="err">${esc(msg)}</p>
    <button class="btn primary big">들어가기</button>
  </form>`;
  $(code ? "#name" : "#code").focus();
  $("#f").addEventListener("submit", e => {
    e.preventDefault();
    const c = R.cleanCode($("#code").value), n = $("#name").value.trim().slice(0, 20);
    if (c.length !== 6) return void ($("#err").textContent = "코드는 영어·숫자 6자리예요.");
    if (!n) return void ($("#err").textContent = "이름을 써 주세요.");
    enter(c, n, false);
  });
}

async function enter(code, name, auto) {
  app.innerHTML = `<p class="loading">들어가는 중…</p>`;
  let meta;
  try { meta = await R.get(code); } catch (e) { return entryPage(code, name, e.message); }
  if (!meta) return entryPage(code, name, auto ? "" : "없는 코드예요. 선생님께 다시 확인해 주세요.");
  try { await R.join(code, name); } catch { return entryPage(code, name, "들어가지 못했어요. 다시 해 볼까요?"); }
  try { localStorage.setItem(ME, JSON.stringify({ code, name })); } catch {}
  if (urlCodeMismatch(code)) history.replaceState(null, "", `?code=${code}${params.get("fake") === "1" ? "&fake=1" : ""}`);
  play(code, name, meta);
}
const urlCodeMismatch = c => R.cleanCode(params.get("code")) !== c;

async function play(code, name, meta) {
  const S = { cands: (await R.read(code, "cands")) || {}, bracket: null, cur: null, mine: null, pick: null, draft: "", editing: false, sending: false, lastKey: "", animKey: "" };
  const cand = id => S.cands[id] || { name: "?", img: "" };

  R.watchPart(code, "bracket", v => { S.bracket = C.normBracket(v); render(); });
  R.watchPart(code, "cur", async v => {
    if (!v) { app.innerHTML = `<div class="panel narrow"><h1>월드컵이 끝났어요</h1><p>선생님이 방을 닫았어요.</p></div>`; return; }
    const keyChanged = v.key !== S.lastKey;
    const sig = `${v.state}|${v.key}|${v.win || ""}|${v.va ?? ""}|${v.vb ?? ""}`;
    if (!keyChanged && sig === S.sig) { S.cur = v; return; }   // 표 보기 켜고 끄기처럼 학생 화면과 상관없는 변화는 다시 그리지 않음(쓰던 글 보호)
    S.sig = sig;
    S.cur = v;
    if (keyChanged) {
      S.lastKey = v.key; S.pick = null; S.draft = ""; S.editing = false;
      try { S.mine = await R.myVote(code, v.key); } catch { S.mine = null; }
    }
    render();
  });

  function pic(c) { return c.img ? `<img src="${esc(c.img)}" alt="">` : `<div class="noimg">${esc(c.name)}</div>`; }
  function head() {
    return `<header class="s-top"><span class="round">${S.cur.state === "done" ? "우승" : esc(C.matchLabel(S.bracket, S.cur.r, S.cur.m))}</span>
      <h1>${esc(meta.title)}</h1><span class="me">${esc(name)}</span></header>`;
  }

  function render() {
    if (!S.bracket || !S.cur) return;
    const st = S.cur.state;
    if (st === "done") return renderDone();
    const mt = S.bracket.rounds[S.cur.r] && S.bracket.rounds[S.cur.r][S.cur.m]; if (!mt) return;
    if (st === "open" && (!S.mine || S.editing)) return renderPick(mt);
    if (st === "shown") return renderShown(mt);
    renderWait(mt);
  }

  function renderPick(mt) {
    const sel = S.pick || (S.editing && S.mine ? S.mine.pick : null);
    if (S.editing && S.mine && !S.draft) S.draft = S.mine.why;
    S.pick = sel;
    const c = sel ? cand(mt[sel]) : null;
    app.innerHTML = `<div class="play">${head()}
      <div class="stage pick ${sel ? "has-sel" : ""}">
        ${["a", "b"].map((sd, i) => `${i ? `<div class="vs">VS</div>` : ""}<button class="vcard ${sd} ${sel === sd ? "sel" : ""}" data-pick="${sd}" aria-pressed="${sel === sd}">
          <div class="pic">${pic(cand(mt[sd]))}</div><div class="name">${esc(cand(mt[sd]).name)}</div></button>`).join("")}
      </div>
      <div class="why-box ${sel ? "" : "off"}">
        ${sel ? `<label for="why">왜 <b>${esc(josa(c.name, ["을", "를"]))}</b> 골랐나요?</label>
        <textarea id="why" maxlength="${C.WHY_MAX}" rows="3" placeholder="고른 까닭을 ${C.WHY_MIN}글자 이상 써 주세요.">${esc(S.draft)}</textarea>
        <div class="why-foot"><span id="cnt"></span><button class="btn primary big" id="send">이유와 함께 내기</button></div>`
        : `<p>둘 중에서 더 좋은 쪽을 눌러요. 고른 다음에 이유를 써요.</p>`}
      </div></div>`;
    app.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => {
      const ta = $("#why"); if (ta) S.draft = ta.value;
      S.pick = b.dataset.pick; renderPick(mt); const t = $("#why"); if (t) { t.focus(); t.setSelectionRange(t.value.length, t.value.length); }
    }));
    const ta = $("#why"); if (!ta) return;
    const upd = () => {
      S.draft = ta.value; const n = ta.value.trim().length, v = C.validWhy(ta.value);
      $("#cnt").textContent = n < C.WHY_MIN ? `${C.WHY_MIN - n}글자 더 써요` : `${n} / ${C.WHY_MAX}`;
      $("#cnt").className = v.ok ? "ok" : "";
      $("#send").disabled = !v.ok || S.sending;
    };
    ta.addEventListener("input", upd); upd();
    $("#send").addEventListener("click", async () => {
      const v = C.validWhy(ta.value); if (!v.ok) return toast(v.msg);
      S.sending = true; upd();
      const key = S.cur.key;
      try {
        await R.vote(code, key, { pick: S.pick, why: ta.value, name });
        S.mine = { pick: S.pick, why: ta.value.trim(), name }; S.editing = false; S.draft = "";
        render();
      } catch {
        toast(S.cur.state !== "open" || S.cur.key !== key ? "투표가 이미 끝났어요." : "내지 못했어요. 다시 눌러 볼까요?");
      } finally { S.sending = false; if ($("#send")) upd(); }
    });
  }

  function myLine(mt) {
    if (!S.mine) return `<p class="mine none">이번 대결에는 내지 못했어요.</p>`;
    return `<div class="mine ${S.mine.pick}"><span>내가 고른 것</span><b>${esc(cand(mt[S.mine.pick]).name)}</b><p>${esc(S.mine.why)}</p></div>`;
  }

  function renderWait(mt) {
    const open = S.cur.state === "open";
    app.innerHTML = `<div class="play">${head()}
      <div class="stage mini">${["a", "b"].map((sd, i) => `${i ? `<div class="vs">VS</div>` : ""}<div class="vcard ${sd} ${S.mine && S.mine.pick === sd ? "sel" : "dim"}"><div class="pic">${pic(cand(mt[sd]))}</div><div class="name">${esc(cand(mt[sd]).name)}</div></div>`).join("")}</div>
      <div class="note">${open ? "냈어요. 선생님이 마감하기 전까지는 고칠 수 있어요." : "투표가 끝났어요. 선생님이 결과를 보여 줄 때까지 기다려요."}</div>
      ${myLine(mt)}
      ${open ? `<div class="row center"><button class="btn" id="edit">고치기</button></div>` : ""}
    </div>`;
    const e = $("#edit"); if (e) e.addEventListener("click", () => { S.editing = true; S.pick = S.mine.pick; S.draft = S.mine.why; render(); });
  }

  function renderShown(mt) {
    const w = S.cur.win, va = S.cur.va ?? 0, vb = S.cur.vb ?? 0;
    const animate = S.animKey !== S.cur.key + (w || "");
    S.animKey = S.cur.key + (w || "");
    let msg;
    if (!w) msg = `표가 같아요 (${va} : ${vb}). 선생님이 정해요.`;
    else msg = `${esc(josa(cand(mt[w]).name, ["이", "가"]))} 올라가요 · ${va} : ${vb}`;
    app.innerHTML = `<div class="play">${head()}
      <div class="stage result ${w ? "has-win" : ""} ${animate ? "anim" : ""}">${["a", "b"].map((sd, i) => `${i ? `<div class="vs">VS</div>` : ""}<div class="vcard ${sd} ${w ? (w === sd ? "won" : "lost") : ""}"><div class="pic">${pic(cand(mt[sd]))}</div><div class="name">${esc(cand(mt[sd]).name)}</div><div class="votes">${sd === "a" ? va : vb}표</div></div>`).join("")}</div>
      <div class="note strong">${msg}</div>
      ${myLine(mt)}
    </div>`;
  }

  function renderDone() {
    const champ = C.champion(S.bracket), c = cand(champ);
    app.innerHTML = `<div class="play">${head()}
      <section class="champ"><div class="pic">${pic(c)}</div><div><p>우리 반이 고른 우승</p><h2>${esc(c.name)}</h2>${c.desc ? `<small>${esc(c.desc)}</small>` : ""}</div></section>
      <div class="note">함께해서 고마워요. 선생님 화면에서 친구들의 이유를 같이 살펴봐요.</div></div>`;
  }
}
})();
