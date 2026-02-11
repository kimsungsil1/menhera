# 멘헤라 가이드 MVP (Next.js 14)

Naver + Google 검색 유입을 목표로 한 한국어 SEO 중심 감정관리 웹사이트 MVP입니다.

## 로컬 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000` 접속.

## Vercel 배포

1. Git 저장소를 Vercel에 연결
2. Framework: Next.js 자동 감지
3. 환경 변수 설정
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GA4_ID` (선택)
   - `NEXT_PUBLIC_NAVER_ANALYTICS_SRC` (선택)
4. Deploy

## 데이터 수정 방법

- 테스트 문항: `data/questions.json`
- 결과 타입: `data/results.json`
- 스타일 상품: `data/products.json`
- 리드 저장 파일(MVP): `data/leads.json`

## SEO 체크리스트 (Naver + Google)

- [x] 페이지별 메타 타이틀/디스크립션
- [x] canonical 설정
- [x] OpenGraph 기본 설정
- [x] JSON-LD (WebSite, Organization, FAQPage, Article)
- [x] `public/robots.txt`
- [x] `public/sitemap.xml`
- [x] 내부 링크 구조 (각 페이지 2~3개 이상)
- [x] 모바일 우선 UI + 접근성 기본 구성

## 주의

- 본 테스트/콘텐츠는 의료 진단이 아닙니다.
- 위기 상황은 `resources` 페이지의 즉시 도움 섹션을 우선 확인하세요.

