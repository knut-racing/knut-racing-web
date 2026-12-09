# KNUT RACING 공식 홈페이지 (GitHub Pages)

국립한국교통대학교 **E-Formula** 자작자동차 팀 **KNUT RACING**의 팀 소개 및 스폰서십 문의 웹사이트입니다.
영어(EN)와 한국어(KO)를 상단 버튼으로 바꿔 볼 수 있습니다.

---

## 1. 파일 구조

```text
knut-racing-web/
├── index.html                   # 메인 홈페이지 (카본 배경 + 버건디 테마, 영문 원문)
├── css/
│   └── styles.css               # 스타일시트
├── js/
│   └── app.js                   # 갤러리 화살표, 스크롤 모션, EN/KO 언어 전환
├── data/
│   └── team-data.js             # ⭐ 한국어 번역표 (영어 문장 → 한국어)
└── assets/
    └── images/                  # 팀 사진, 증명사진, CAD·CFD·설계 이미지
```

---

## 2. 내용 수정 방법

### 글 고치기
- 영어 문장은 `index.html`에서 바로 고칩니다.
- 한국어 화면의 문장은 `data/team-data.js`의 번역표에 있습니다. 왼쪽(키)은 `index.html`의 영어 문장, 오른쪽(값)은 한국어입니다.
- **영어 문장을 고치면 `data/team-data.js`의 키도 똑같이 고쳐야** 한국어 화면에 반영됩니다. 키가 다르면 그 부분만 영어로 남습니다.

### 사진 바꾸기
- 새 사진을 `assets/images/`에 올리고, `index.html`에서 `./assets/images/파일이름.jpg` 경로를 바꿉니다.
- 사진은 긴 변 1600px 이하 JPG를 권장합니다 (페이지 속도).
- 팀원 증명사진은 3:4 비율(예: 480×639)로 맞추면 다른 사진과 크기가 같아집니다.

### 언어 설정
- 처음 들어왔을 때 언어: 주소 끝 `?lang=ko` 또는 `?lang=en` → 방문자가 마지막으로 고른 언어 → 브라우저 언어가 한국어면 한국어, 아니면 영어.
- 예: 한국어로 바로 열리는 링크 `https://knut-racing.github.io/knut-racing-web/?lang=ko`

---

## 3. GitHub Pages 배포 방법

1. `knut-racing/knut-racing-web` 저장소에 이 폴더의 파일(`index.html`, `README.md`, `css/`, `js/`, `data/`, `assets/`)을 업로드/커밋합니다.
   - 기존 홈페이지를 이 버전으로 **교체**하는 경우, 이 폴더에 없는 기존 파일(예: 예전 `assets/images/` 로고·SVG)은 지워도 됩니다. 새 페이지는 그 파일들을 쓰지 않습니다.
2. `Settings → Pages`에서 Branch가 `main` / `/ (root)`인지 확인합니다.
3. `https://knut-racing.github.io/knut-racing-web/` 에서 약 30초~1분 뒤 반영됩니다.

---

## 4. 참고

- 별도 빌드 과정이나 서버가 필요 없는 정적 사이트입니다. 글꼴은 Google Fonts(Chakra Petch, Noto Sans KR)에서 불러옵니다.
- 스폰서가 확정되면 `index.html`의 Sponsors 섹션 빈 점선 로고 칸(`logo empty`)에 로고 이미지와 링크를 넣습니다.
