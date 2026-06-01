# 강의 일정 대시보드 — 설정 가이드

## 1. Google Sheets 준비

스프레드시트를 아래 형식으로 만드세요. **첫 번째 행은 헤더**(건너뜀), 2행부터 데이터 입력.

| A (날짜)    | B (차수) | C (강의명)       | D (강사명) | E (시작시간) | F (종료시간) | G (장소)   | H (중식제공) |
|------------|---------|-----------------|-----------|------------|------------|----------|------------|
| 2026-06-03 | 1차시    | Python 기초      | 홍길동     | 09:00      | 12:00      | 301호     | O          |
| 2026-06-05 | 2차시    | 데이터 분석 실습   | 김철수     | 13:00      | 17:00      | 실습실 A  | X          |

- **날짜 형식**: `YYYY-MM-DD` 또는 `YYYY/MM/DD`
- **중식 제공**: `O`, `Y`, `제공`, `true` → 제공 표시 / 그 외 → 미제공
- **시트 이름**: 기본값 `강의일정` (변경 가능)

---

## 2. Google Cloud 서비스 계정 발급

1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 새 프로젝트 생성 (또는 기존 프로젝트 선택)
3. **API 및 서비스 → 라이브러리** → `Google Sheets API` 검색 → **사용 설정**
4. **API 및 서비스 → 사용자 인증 정보** → **사용자 인증 정보 만들기 → 서비스 계정**
5. 서비스 계정 생성 후 → **키 탭 → 키 추가 → JSON** 다운로드

JSON 파일 안에 아래 값이 있습니다:
```json
{
  "client_email": "xxx@xxx.iam.gserviceaccount.com",
  "private_key": "-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
}
```

---

## 3. Google Sheets 공유 설정

스프레드시트를 열고 → **공유** → 서비스 계정 이메일(`client_email`)을 **뷰어**로 추가

---

## 4. .env.local 파일 수정

`schedule-dashboard/.env.local` 파일을 열어 아래처럼 입력:

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=xxx@xxx.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIEv...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms
GOOGLE_SHEET_NAME=강의일정
```

- `GOOGLE_SHEET_ID`: 스프레드시트 URL에서 `/d/` 뒤의 긴 문자열
- `GOOGLE_PRIVATE_KEY`: JSON 파일의 `private_key` 값 (따옴표 포함, `\n` 그대로 유지)

---

## 5. 개발 서버 실행

```bash
cd schedule-dashboard
npm run dev
```

브라우저에서 http://localhost:3001 접속

---

## 6. 배포 (Vercel 권장)

```bash
npx vercel --cwd schedule-dashboard
```

Vercel 환경 변수에 `.env.local`의 4개 항목을 동일하게 입력.
