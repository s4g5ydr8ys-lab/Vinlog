# 🍷 VINLOG — 아이폰 홈 화면 앱 설치 가이드

## 파일 목록 확인
- `vinlog-v5b.html` — 메인 앱
- `manifest.json` — 앱 메타정보
- `sw.js` — 오프라인 캐시
- `icon.png` — 앱 아이콘 (192px)
- `icon512.png` — 앱 아이콘 (512px)

---

## GitHub Pages 배포 (무료, 5분)

### 1단계 — GitHub 계정 만들기
github.com 접속 → Sign up (이미 있으면 Skip)

### 2단계 — 새 저장소 만들기
1. github.com 로그인 후 우상단 **+** → **New repository**
2. Repository name: `vinlog` (소문자)
3. **Public** 선택
4. **Create repository** 클릭

### 3단계 — 파일 5개 업로드
1. 저장소 페이지에서 **uploading an existing file** 클릭
2. 아래 파일 5개를 모두 드래그해서 올리기:
   - `vinlog-v5b.html`
   - `manifest.json`
   - `sw.js`
   - `icon.png`
   - `icon512.png`
3. **Commit changes** 클릭

### 4단계 — GitHub Pages 활성화
1. 저장소 상단 **Settings** 탭
2. 왼쪽 메뉴 **Pages**
3. Source: **Deploy from a branch**
4. Branch: **main** / folder: **/ (root)**
5. **Save** 클릭
6. 1~2분 후 주소가 생성됨:
   `https://[내아이디].github.io/vinlog/vinlog-v5b.html`

---

## 아이폰 홈 화면에 추가

1. 위 주소를 **사파리**로 접속
2. 하단 **공유 버튼** (□↑) 탭
3. **"홈 화면에 추가"** 탭
4. 이름: `VINLOG` 확인 후 **추가**

홈 화면에 와인 앱 아이콘이 생깁니다! 🍷

---

## 앱 실행 후 AI 설정 (선택)
- 앱 우상단 ⚙️ → Gemini API 키 입력 (aistudio.google.com 무료 발급)
- 미입력 시 사파리에서 AI 기능 미동작 (오프라인 기능은 모두 사용 가능)
