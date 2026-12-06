# 우리반 티어메이커

초등 5~6학년용 티어 순위표 웹앱 (웨일북·태블릿 터치 지원).

- 사용: https://jodaehyeon4-debug.github.io/TierMaker/
- 교사 6자리 코드 서버 설치: `교사용_코드서버_설치안내.md`, 서버 코드 `server/Code.gs`
- 서버 주소는 `config.js`의 `serverUrl`에 넣습니다.

## 이상형 월드컵 (worldcup/)
- 교사: https://jodaehyeon4-debug.github.io/TierMaker/worldcup/teacher.html · 학생: https://jodaehyeon4-debug.github.io/TierMaker/worldcup/
- 반 전체가 한 대결씩 함께 투표, 고를 때마다 이유 필수, 교사 화면 실시간. 안내: `worldcup/교사용_안내.md`
- 검사: `node --test worldcup/tests/core.test.js`, `python3 worldcup/tests/e2e.py`
