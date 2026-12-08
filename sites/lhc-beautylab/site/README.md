# 이화춘뷰티랩 홈페이지 (Astro)

게시 주소: https://jinjjabg-hub.github.io/homepage/beautylab/

## 실행
```bash
npm install
npm run dev
npm run build    # dist/ → main 브랜치 beautylab/ 폴더로 복사
```

## 빈 정보 채우기 — `src/data/site.ts`
| 항목 | 넣으면 바뀌는 곳 |
| --- | --- |
| `locations[].label` (예: '본점') | 지점 카드에 표시, JSON-LD 지점 이름 |
| `hours` | 오시는 길 운영 시간 |
| `bizNumber` | 바닥글 |
| `formEndpoint` | 상담 신청 페이지에 신청서가 나타남 (없으면 만두·전화·카톡·인스타 안내만) |
| `SITE_URL`, `BASE_PATH` | 고객 도메인으로 옮기면 `'https://도메인'`, `'/'` + `public/robots.txt` 수정 |

시술 가격은 지금 넣지 않았습니다. 받으면 `src/pages/services.astro`에 표로 추가합니다.

## 사진
모두 고객 비즈홈(bnich.bizmy.net)에서 받은 사진을 WebP로 줄여 `public/img/`에 넣었습니다.
새 사진은 같은 이름 규칙(`<id>-480.webp`, `<id>-960.webp`)으로 넣고 `site.ts`의 `photos`·`results`에 추가합니다.

## 검색 등록
- 네이버 서치어드바이저 / 구글 서치콘솔: 사이트맵 `https://jinjjabg-hub.github.io/homepage/beautylab/sitemap-index.xml`
- github.io 하위 폴더는 소유 확인이 까다로워, 고객 도메인을 연결한 뒤 등록하는 것을 권합니다.
- 네이버 스마트플레이스의 상호·주소·전화를 `site.ts`와 똑같이 맞춥니다.
