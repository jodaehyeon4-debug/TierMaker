"""이상형 월드컵 E2E — 가짜 Firebase로 교사 1 + 학생 4 (실행: python3 worldcup/tests/e2e.py, TierMaker 폴더에서)"""
import os, sys, subprocess, time, socket, csv, io
from playwright.sync_api import sync_playwright, expect

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SHOTS = os.path.join(ROOT, "worldcup", "tests", "shots")
os.makedirs(SHOTS, exist_ok=True)

def free_port():
    s = socket.socket(); s.bind(("127.0.0.1", 0)); p = s.getsockname()[1]; s.close(); return p

PORT = free_port()
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(0.8)
BASE = f"http://127.0.0.1:{PORT}/worldcup/"
errors = []
ok = lambda m: print("  ✓", m)

def shot(page, name):
    page.screenshot(path=os.path.join(SHOTS, name + ".png"), full_page=False)

try:
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = br.new_context(viewport={"width": 1440, "height": 900}, accept_downloads=True)
        ctx.route("**/cdn.jsdelivr.net/**", lambda r: r.abort())  # 바깥 연결 없이
        def watch(pg, who):
            pg.on("pageerror", lambda e: errors.append(f"{who}: {e}"))
            pg.on("console", lambda m: m.type == "error" and "net::" not in m.text and errors.append(f"{who} console: {m.text}"))
        T = ctx.new_page(); watch(T, "교사")
        T.goto(BASE + "teacher.html?fake=1")
        T.evaluate("localStorage.removeItem('wcfake')")
        T.reload()
        T.click("button.set[data-set=BANCHAN]")
        expect(T.locator("#sizeHint")).to_contain_text("후보 32개")
        T.select_option("#size", "8")
        shot(T, "01_teacher_start")
        T.click("#go")
        T.wait_for_url("**code=*")
        code = T.url.split("code=")[1][:6]
        expect(T.locator(".join .code")).to_have_text(code)
        ok(f"방 열기 → 코드 {code}")

        S = []
        for i, name in enumerate(["김하나", "이두리", "박세찬", "최네모"]):
            pg = ctx.new_page(); watch(pg, name)
            pg.set_viewport_size({"width": 820, "height": 1100} if i else {"width": 390, "height": 844})
            T.evaluate("localStorage.removeItem('wc.v1.me')")  # 한 브라우저에서 여러 학생을 흉내 내므로 이전 학생 기억 지우기
            pg.goto(BASE + f"index.html?code={code}&fake=1")
            pg.fill("#name", name); pg.click("form button")
            expect(pg.locator(".stage.pick")).to_be_visible()
            S.append(pg)
        expect(T.locator("#counts")).to_contain_text("0 / 4명")
        ok("학생 4명 입장, 교사 화면 0/4")

        def vote(pg, side, why):
            pg.click(f".vcard[data-pick={side}]")
            pg.fill("#why", why)
            pg.click("#send")

        # 이유가 짧으면 못 냄
        S[0].click(".vcard[data-pick=a]")
        S[0].fill("#why", "좋아")
        expect(S[0].locator("#send")).to_be_disabled()
        expect(S[0].locator("#cnt")).to_contain_text("3글자 더")
        shot(S[0], "02_student_short_reason")
        ok("이유 5글자 미만이면 내기 버튼 잠김")
        S[0].fill("#why", "<b>매콤해서</b> 밥이랑 잘 어울려요")
        S[0].click("#send")
        expect(S[0].locator(".note")).to_contain_text("고칠 수 있어요")
        vote(S[1], "b", "부드럽고 달콤해서 좋아요")
        expect(T.locator("#counts")).to_contain_text("2 / 4명")
        expect(T.locator(".vcard.a .bar")).to_contain_text("가려")
        expect(T.locator(".rcard").first).to_be_visible()
        assert "<b>" not in T.locator(".r-list").inner_html().replace("&lt;b&gt;", ""), "이유의 HTML이 그대로 들어감"
        T.click("#wbtn"); expect(T.locator(".chips")).to_contain_text("박세찬")
        shot(T, "03_teacher_voting")
        ok("실시간 반영: 2/4, 표 가림, 이유 카드, 안 낸 친구, HTML 막힘")

        # 고치기
        S[1].click("#edit"); expect(S[1].locator("#why")).to_have_value("부드럽고 달콤해서 좋아요")
        S[1].fill("#why", "부드럽고 달콤해서 제일 좋아요"); S[1].click("#send")
        expect(T.locator(".r-list")).to_contain_text("제일 좋아요")
        ok("마감 전 고치기")

        # 숨기기
        T.locator(".rcard.b [data-hide]").click()
        expect(T.locator(".rcard.hidden")).to_have_count(1)
        ok("이유 숨기기")

        # 마감 후 늦은 투표 거절
        S[3].click(".vcard[data-pick=a]"); S[3].fill("#why", "늦었지만 내 볼래요")
        T.click("[data-act=close]")
        expect(T.locator("#status")).to_contain_text("마감")
        expect(S[0].locator(".note")).to_contain_text("투표가 끝났어요")
        # S3은 쓰던 화면에서 바로 냄 → 거절되어야 함 (화면은 마감 상태로 바뀌므로 직접 호출)
        rejected = S[3].evaluate("""async () => { try { await WCRoom.vote(new URLSearchParams(location.search).get('code'), '0_0_0', {pick:'a', why:'늦었지만 내 볼래요', name:'최네모'}); return false } catch(e) { return true } }""")
        assert rejected, "마감 후 투표가 받아짐"
        expect(T.locator("#counts")).to_contain_text("2 / 4명")
        ok("마감 뒤 투표 거절")

        # 공개 → 동점 → 다시 투표
        T.click("[data-act=reveal]")
        expect(T.locator("#status")).to_contain_text("표가 같아요")
        expect(S[2].locator(".note.strong")).to_contain_text("선생님이 정해요")
        shot(T, "04_teacher_tie")
        T.click("[data-act=revote]")
        expect(S[0].locator(".stage.pick")).to_be_visible()
        expect(T.locator("#counts")).to_contain_text("0 / 4명")
        ok("동점 → 다시 투표(이전 표 비움)")
        for pg, sd in zip(S, "aaba"):
            vote(pg, sd, "다시 생각해 보니 이게 더 좋아요")
        expect(T.locator("#counts")).to_contain_text("4 / 4명")
        T.click("[data-act=live]"); expect(T.locator(".vcard.a .bar")).to_contain_text("3표")
        T.click("[data-act=close]"); T.click("[data-act=reveal]")
        expect(T.locator("#status")).to_contain_text("올라가요 · 3 : 1")
        expect(S[0].locator(".note.strong")).to_contain_text("올라가요")
        shot(T, "05_teacher_reveal"); shot(S[1], "06_student_reveal")
        ok("3:1 결과 공개, 학생 화면도 결과")
        T.click("[data-act=next]")
        expect(T.locator(".round")).to_contain_text("8강 2/4")

        # 나머지 6경기
        for n in range(6):
            for pg, sd in zip(S, "abba" if n % 2 else "aabb"):
                vote(pg, sd, f"{n}번째 대결에서는 이쪽이 좋아요")
            expect(T.locator("#counts")).to_contain_text("4 / 4명")
            T.click("[data-act=close]"); T.click("[data-act=reveal]")
            if T.locator("[data-act=win-a]").count():
                T.click("[data-act=win-a]")
            if n == 4: shot(T, "07_teacher_final")
            T.click("[data-act=next]")
        expect(T.locator(".champ h2")).to_be_visible()
        expect(S[0].locator(".champ h2")).to_be_visible()
        champ = T.locator(".champ h2").inner_text()
        assert champ == S[2].locator(".champ h2").inner_text()
        shot(T, "08_teacher_done"); shot(S[0], "09_student_done")
        ok(f"결승까지 → 우승 '{champ}'")

        with T.expect_download() as dl:
            T.click("#csv")
        path = dl.value.path()
        text = open(path, encoding="utf-8-sig").read()
        rows = list(csv.reader(io.StringIO(text)))
        assert rows[0][:5] == ["라운드", "대결", "이름", "고른 것", "이유"], rows[0]
        assert len(rows) == 1 + 4 * 7, len(rows)
        assert any(r[5] == "숨김" for r in rows) is False  # 숨긴 이유는 다시 투표로 지워진 판이라 없음
        ok(f"CSV {len(rows) - 1}줄 (7경기 × 4명)")

        # 새로고침해도 이름 다시 안 물음
        S[1].evaluate(f"localStorage.setItem('wc.v1.me', JSON.stringify({{code:'{code}', name:'이두리'}}))")
        S[1].reload(); expect(S[1].locator(".champ h2")).to_be_visible()
        ok("학생 새로고침 → 자동 재입장")
        br.close()
finally:
    srv.terminate()

if errors:
    print("오류:"); [print("  ", e) for e in errors]; sys.exit(1)
print("모두 통과")
