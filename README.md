# KNUT RACING 공식 홈페이지 (GitHub Pages)

국립한국교통대학교 **E-Formula** 자작자동차 팀 **KNUT RACING**의 기업 스폰서십 문의 및 팀 소개 웹사이트입니다.
별도의 빌드 도구(`npm`, Node.js 등) 없이 **GitHub Pages에 그대로 업로드하면 즉시 동작**합니다.

---

## 1. 파일 구조

```text
knut-racing-web/
├── index.html                   # 메인 홈페이지 (화이트 배경 + 교색 버건디 테마)
├── css/
│   └── styles.css               # 화이트 배경 + KNUT 버건디(#701E20) 스타일시트
├── js/
│   └── app.js                   # 다국어(KR/EN), 차량/로고 노출 맵, 스폰서 문의 폼 로직
├── data/
│   └── team-data.js             # ⭐ 팀 정보, 2027 참가 대회, 파트 구성, 파트너, 연락처 수정 파일
└── assets/
    └── images/                  # 팀 로고 및 실제 차량 사진 보관 폴더
```

---

## 2. 팀 정보·사진 수정 방법

1. **`data/team-data.js` 열기**
   - 현재 포스터 기준 정보(PM 손준혁, `010-9684-0429`, `knut.formula0429@gmail.com`, `@knut_racing_`, E-Formula, 2027 참가 대회 4개, 6개 파트)가 반영되어 있습니다.
   - 추가 파트너사, 차량 사진, 기수 교체 시 담당자 연락처 변경이 필요할 때 이 파일만 수정하면 됩니다.
2. **실제 차량·활동 사진 교체하기**
   - `assets/images/` 폴더에는 현재 CATIA 프레임(`catia-frame.jpg`), 2026 AI·S/W 모빌리티(`sw-mobility-2026.jpg`), 2026 스마트 e-모빌리티 참가·수상(`smart-emobility-team.jpg`, `smart-emobility-awards.jpg`) 사진이 포함되어 있습니다.
   - 국민대학교 교류 현장 사진이나 2027 실차 사진을 넣으려면 `assets/images/` 폴더에 파일을 추가한 뒤 `data/team-data.js`의 이미지 경로만 수정하면 됩니다.

---

## 3. GitHub Pages 무료 배포 방법 (3분 완성)

1. 팀 공용 **GitHub Organization** 또는 팀 계정에서 새 Repository(`knut-racing.github.io` 등, **Public**)를 생성합니다.
2. 이 폴더 안의 모든 파일을 저장소에 업로드(`git push` 또는 웹에서 `Upload files`)합니다.
3. 저장소 상단 **`Settings` → 왼쪽 `Pages`**로 이동합니다.
4. `Source`를 **Deploy from a branch**로 두고 Branch를 **`main`** / **`/ (root)`** 로 선택 후 **Save**를 누릅니다.
5. 약 30초~1분 뒤 상단에 생성된 `https://<계정명>.github.io/...` 주소로 접속할 수 있습니다.

---

## 4. 스폰서 문의 폼(Formspree) 바로 받기 (선택)

기본 상태에서는 기업 담당자가 문의를 제출하면 **메일 앱(`mailto:knut.formula0429@gmail.com`)**으로 연결됩니다.
메일 앱 실행 없이 웹페이지에서 바로 접수 알림을 받으려면 [Formspree](https://formspree.io/)에서 무료 폼 엔드포인트 URL을 발급받아 `data/team-data.js`의 `meta.formEndpoint`에 붙여넣으면 됩니다.
