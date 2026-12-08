// ─────────────────────────────────────────────────────────────
// 이화춘뷰티랩 사이트 정보 — 여기만 고치면 전체 페이지에 반영됩니다.
// 빈 문자열('')인 항목은 화면과 구조화 데이터(JSON-LD)에서 자동으로 빠집니다.
// 출처: 고객 비즈홈 https://bnich.bizmy.net/이화춘/ (2026-12-08)
// ─────────────────────────────────────────────────────────────

/**
 * 사이트가 올라가는 주소.
 * - 지금: GitHub Pages  https://jinjjabg-hub.github.io/homepage/beautylab/
 * - 고객 도메인으로 옮기면: SITE_URL = 'https://도메인', BASE_PATH = '/'
 */
export const SITE_URL = 'https://jinjjabg-hub.github.io';
export const BASE_PATH = '/homepage/beautylab/';

/** 사이트 안 주소에 BASE_PATH를 붙인다. u('/contact/') → '/homepage/beautylab/contact/' */
export const u = (path: string) => BASE_PATH.replace(/\/$/, '') + path;

export const site = {
  name: '이화춘뷰티랩',
  legalName: '(주)이화춘뷰티랩',
  nameEn: 'LHC Beauty Lab',
  ceo: '이화춘',
  ceoEn: 'Lee Hwa Chun',
  headline: '20년차 반영구·속눈썹 전문가',
  vision: 'Value Up Beauty, Design Your Life',
  promise: '20년의 경험으로, 한 사람만을 위한 아름다움을 디자인합니다.',
  phone: '010-3858-1534',
  phoneIntl: '+82-10-3858-1534',
  email: 'snpooy486@naver.com',

  manduUrl: 'https://mandu.bizmy.net/?u=snpooy486&dm=1',
  kakaoUrl: 'https://pf.kakao.com/_xhxhxixbxj',
  instagramUrl: 'https://www.instagram.com/chunbeautylab/',
  youtubeUrl: 'https://www.youtube.com/@%EC%B6%98%ED%8B%B0%EB%B9%84',
  blogUrl: 'https://blog.naver.com/snpooy486',
  academyCafeUrl: 'https://cafe.naver.com/leehwachunacademy',
  storeUrl: 'https://smartstore.naver.com/pinkeyelashes',
  bizhomeUrl: 'https://bnich.bizmy.net/%EC%9D%B4%ED%99%94%EC%B6%98/',

  // ── 아직 받지 못한 정보 (받으면 채우기) ──
  hours: '', // 예: '매일 10:00~20:00 · 예약제'
  bizNumber: '', // 사업자등록번호
  formEndpoint: '', // 상담 신청서 접수 주소. 비어 있으면 신청서 대신 만두·카톡·전화 안내만 보입니다.
};

export const telHref = `tel:${site.phone.replace(/-/g, '')}`;

/** 지점 — 비즈홈에 적힌 순서. 본점·지점 구분은 받으면 label에 적습니다. */
export const locations = [
  {
    label: '', // 예: '본점'
    region: '부산 수영구',
    address: '부산광역시 수영구 장대골로 7번길 50',
    locality: '부산광역시', district: '수영구',
    map: 'https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EC%88%98%EC%98%81%EA%B5%AC%20%EC%9E%A5%EB%8C%80%EA%B3%A8%EB%A1%9C%207%EB%B2%88%EA%B8%B8%2050',
  },
  {
    label: '',
    region: '부산 부산진구',
    address: '부산광역시 부산진구 가야대로 450 상가동 112호',
    locality: '부산광역시', district: '부산진구',
    map: 'https://map.naver.com/p/search/%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EB%B6%80%EC%82%B0%EC%A7%84%EA%B5%AC%20%EA%B0%80%EC%95%BC%EB%8C%80%EB%A1%9C%20450',
  },
  {
    label: '',
    region: '경남 양산',
    address: '양산시 물금읍 증산역로 146',
    locality: '경상남도 양산시', district: '물금읍',
    map: 'https://map.naver.com/p/search/%EC%96%91%EC%82%B0%EC%8B%9C%20%EB%AC%BC%EA%B8%88%EC%9D%8D%20%EC%A6%9D%EC%82%B0%EC%97%AD%EB%A1%9C%20146',
  },
];

export type Photo = { id: string; alt: string; caption: string; widths: number[]; w: number; h: number };
const sq = (id: string, alt: string, caption: string): Photo => ({ id, alt, caption, widths: [480, 960], w: 960, h: 960 });

/** 고객 비즈홈에서 받은 사진 (public/img/<id>-<폭>.webp) */
export const photos = {
  hero: { id: 'hero', alt: '검은 재킷을 입은 이화춘 대표의 프로필 사진', caption: '', widths: [480, 800, 1200], w: 1200, h: 1800 } as Photo,
  profile: { id: 'profile', alt: '이화춘 대표 프로필 사진', caption: '', widths: [600], w: 600, h: 600 } as Photo,
  exterior: sq('p1', "'LHC BEAUTY LAB' 간판이 걸린 이화춘뷰티랩 건물 외관", '이화춘뷰티랩 외관'),
  garden: sq('p2', '나무와 화분이 놓인 매장 입구 정원', '매장 입구 정원'),
  path: sq('p3', '매장으로 이어지는 자갈 정원 길', '매장으로 들어오는 길'),
  lounge: sq('p4', '창가에 소파가 놓인 매장 라운지', '라운지'),
  contest: sq('p5', '제11회 국제뷰티마스터 콘테스트 무대 현장', '국제뷰티마스터 콘테스트'),
  chart: sq('p11', '원장이 상담 차트를 작성하는 모습', '상담 차트 작성'),
  practice: sq('p17', '교육생이 모델에게 실습하는 장면', '실전 모델 실습'),
  lecture: sq('p18', '강의실에서 진행되는 이론 교육', '이론 교육'),
  academy: sq('p19', '여러 교육생이 함께 실습하는 아카데미 현장', '아카데미 단체 실습'),
};

/** 시술 결과 사진 — 갤러리 */
export const results: (Photo & { tag: string })[] = [
  { ...sq('p6', '여성 수정눈썹 시술 전과 후를 나란히 비교한 사진', '여성 수정눈썹 전후'), tag: '눈썹' },
  { ...sq('p7', '남자눈썹 시술 전, 디자인, 시술 후를 정면에서 비교한 사진', '남자눈썹 전 · 디자인 · 후'), tag: '남자눈썹' },
  { ...sq('p9', '입술 반영구 시술 후 선명한 입술 근접 사진', '입술 반영구'), tag: '입술' },
  { ...sq('p13', 'LED 장비를 사용해 속눈썹 연장 시술을 하는 장면', 'LED 속눈썹 연장 시술'), tag: '속눈썹' },
  { ...sq('p8', '남자눈썹 시술 전, 디자인, 시술 후를 옆모습으로 비교한 사진', '남자눈썹 옆모습 전후'), tag: '남자눈썹' },
  { ...sq('p12', '여성 눈썹 시술 전과 후 비교 사진, 얼굴은 모자이크 처리', '여성 눈썹 전후'), tag: '눈썹' },
  { ...sq('p15', '속눈썹 시술 전과 후의 눈매를 위아래로 비교한 근접 사진', '속눈썹 전후'), tag: '속눈썹' },
  { ...sq('p10', '남자눈썹 시술 전과 후 비교 사진, 얼굴은 모자이크 처리', '남자눈썹 전후'), tag: '남자눈썹' },
  { ...sq('p14', '속눈썹 시술 후 양쪽 눈매 근접 사진', '속눈썹 결과'), tag: '속눈썹' },
  { ...sq('p16', '자연스럽게 올라간 속눈썹 근접 사진', '속눈썹 결과'), tag: '속눈썹' },
];

export const img = (p: Photo) => ({
  src: u(`/img/${p.id}-${p.widths[p.widths.length > 1 ? 1 : 0]}.webp`),
  srcset: p.widths.map((w) => `${u(`/img/${p.id}-${w}.webp`)} ${w}w`).join(', '),
});
