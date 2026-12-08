# TM LINK 홈페이지 (Astro)

## 실행
```bash
npm install
npm run dev      # 미리보기 http://localhost:4321
npm run build    # dist/ 에 완성본 생성
```

## 빈 정보 채우기 — `src/data/site.ts` 한 곳만 고치면 됩니다
| 항목 | 넣으면 바뀌는 곳 |
| --- | --- |
| `SITE_URL`, `BASE_PATH` | 사이트 주소. 지금은 GitHub Pages(`https://jinjjabg-hub.github.io` + `/homepage/tmlink/`). 고객 도메인이나 Cloudflare로 옮기면 `SITE_URL='https://도메인'`, `BASE_PATH='/'`로 바꾸고 `public/robots.txt`의 Sitemap 주소도 같이 바꾸기 |
| `address`, `postalCode` | 오시는 길, 바닥글, JSON-LD |
| `naverMapUrl` | 오시는 길 "네이버 지도로 길찾기" 버튼이 나타남 |
| `hours`, `visitNote` | 오시는 길 운영 시간·방문 안내 |
| `bizNumber`, `email` | 바닥글, JSON-LD |
| `kakaoChannelUrl`, `manduContactUrl` | 상담 신청 페이지 옆 연락 버튼이 나타남 |
| `formEndpoint` | 상담 신청서 접수 주소. 비어 있으면 "전화로 연락해 달라"는 안내가 뜸 |

상담 신청서는 `type, name, phone, company, budget, time, message, agree, source` 항목을 POST(form-urlencoded)로 보냅니다.

## 필요한 사진
1. 대표 사진 (세로 4:5, 1000px 이상) → `public/images/ceo.webp`로 넣고 `src/pages/about.astro`의 자리 표시를 바꿉니다
2. (선택) 사무실 외관·내부 사진 → 오시는 길
3. (선택) 자체 서비스 앱 화면 캡처 5장 → 홈 서비스 카드

## 배포 (Cloudflare Pages)
- 저장소 연결 → Root directory: `sites/tm-link/site`, Build command: `npm run build`, Output: `dist`
- 도메인은 고객 명의로 등록한 뒤 Pages의 Custom domains에서 연결합니다.

## 배포 후 검색 등록
- 네이버 서치어드바이저(searchadvisor.naver.com): 사이트 등록 → HTML 태그 소유 확인 → 요청 > 사이트맵 제출 `https://도메인/sitemap-index.xml`
- 구글 서치 콘솔(search.google.com/search-console): 도메인 속성 추가 → DNS 확인 → Sitemaps에 같은 주소 제출
- 네이버 스마트플레이스의 상호·주소·전화를 `site.ts`와 글자 하나까지 같게 맞춥니다.
