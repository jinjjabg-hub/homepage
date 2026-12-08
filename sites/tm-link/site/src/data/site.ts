// ─────────────────────────────────────────────────────────────
// T.M LINK 사이트 정보 — 여기만 고치면 전체 페이지에 반영됩니다.
// 빈 문자열('')인 항목은 화면과 구조화 데이터(JSON-LD)에서 자동으로 빠집니다.
// 상호·주소·전화는 네이버 스마트플레이스와 글자 하나까지 같게 맞춰 주세요.
// ─────────────────────────────────────────────────────────────

/**
 * 사이트가 올라가는 주소 (canonical·sitemap·og·모든 링크에 쓰임).
 * - 지금: GitHub Pages  https://jinjjabg-hub.github.io/homepage/tmlink/
 * - 고객 도메인으로 옮기면: SITE_URL = 'https://도메인', BASE_PATH = '/'
 */
export const SITE_URL = 'https://jinjjabg-hub.github.io';
export const BASE_PATH = '/homepage/tmlink/';

/** 사이트 안 주소에 BASE_PATH를 붙인다. u('/contact/') → '/homepage/tmlink/contact/' */
export const u = (path: string) => BASE_PATH.replace(/\/$/, '') + path;

export const site = {
  name: 'TM LINK',
  alternateNames: ['T.M Link', '티엠링크'],
  tagline: '사람과 사람을 잇는 앱을 만듭니다.',
  ceo: '송승훈',
  ceoTitle: 'TM LINK 대표',
  affiliation: 'BNI 파이오니어 챕터(부산)',
  phone: '010-5334-2544',
  phoneIntl: '+82-10-5334-2544',
  region: '부산',
  serviceArea: '부산 · 전국 원격 제작',
  responseTime: '신청 후 1영업일 안에 연락',

  // ── 아직 받지 못한 정보 (받으면 채우기) ──
  address: '', // 예: '부산광역시 ○○구 ○○로 00, 0층 000호'
  postalCode: '',
  naverMapUrl: '', // 네이버 지도 공유 링크
  hours: '', // 예: '평일 09:00~18:00 · 주말·공휴일 휴무'
  visitNote: '', // 예: '방문 상담은 예약제로 운영합니다.'
  bizNumber: '', // 사업자등록번호
  email: '',
  kakaoChannelUrl: '',
  manduContactUrl: '', // 대표와 바로 대화하는 만두 링크
  formEndpoint: '', // 상담 신청 접수 주소 (예: Google Apps Script 웹앱 URL)

  bniUrl: 'https://jinjjabg-hub.github.io/BNI-PIONEER/',
  legacySite: 'https://tmlink.bizmy.net/',
};

export const telHref = `tel:${site.phone.replace(/-/g, '')}`;

export type App = {
  id: string;
  name: string;
  en: string;
  category: string;
  desc: string;
  price: string;
  url: string;
  infoUrl: string;
  cta: string;
  icon: string;
};

/** 직접 만들어 운영 중인 서비스 (출처: tmlink.bizmy.net) */
export const apps: App[] = [
  {
    id: 'bizhome',
    name: '비즈홈',
    en: 'BizHome',
    category: '개인 브랜드 홈페이지',
    desc: '명함보다 깊고, 홈페이지보다 가벼운 개인 브랜드 홈페이지. 대표 한 사람을 위해 1:1로 기획·디자인합니다.',
    price: '15만원 · 25만원 (VAT 별도)',
    url: 'https://tmlink.bizmy.net/bizhome/',
    infoUrl: 'https://jinjjabg-hub.github.io/BizHome-gallery/',
    cta: '비즈홈 자세히 보기',
    icon: 'home',
  },
  {
    id: 'autocard',
    name: '오토명함',
    en: 'AutoCard',
    category: '디지털 명함',
    desc: '명함 사진 한 장, 5분이면 완성되는 디지털 명함. 템플릿 6종, 최대 4개 언어.',
    price: '무료 · 5,900원부터',
    url: 'https://jinjjabg-hub.github.io/autocard/',
    infoUrl: 'https://tmlink.bizmy.net/apps/autocard/',
    cta: '오토명함 열기',
    icon: 'bolt',
  },
  {
    id: 'cardbook',
    name: '카드북',
    en: 'CardBook',
    category: '명함 관리',
    desc: '받은 명함을 한곳에 모으고, 기억나는 조각만으로 바로 찾는 명함첩.',
    price: '무료 · 스캔 충전 1,000원부터',
    url: 'https://jinjjabg-hub.github.io/cardbook/',
    infoUrl: 'https://tmlink.bizmy.net/apps/cardbook/',
    cta: '카드북 열기',
    icon: 'book',
  },
  {
    id: 'mandu',
    name: '만두',
    en: 'MANDU',
    category: '통번역 메신저',
    desc: '언어가 달라도 대화는 하나로. 14개 언어를 대화방 안에서 실시간 자동 번역하는 메신저.',
    price: '현재 무료',
    url: 'https://jinjjabg-hub.github.io/MANDU/',
    infoUrl: 'https://tmlink.bizmy.net/apps/mandu/',
    cta: '만두 열기',
    icon: 'chat',
  },
  {
    id: 'jujudosa',
    name: '주주도사',
    en: 'JUJUDOSA',
    category: 'AI 사주 상담',
    desc: '기본 사주를 읽고, 지금 궁금한 것을 대화로 묻고 답하는 AI 사주 상담. 대표·직원 상성도 봅니다.',
    price: '무료 · 1,200원부터',
    url: 'https://jinjjabg-hub.github.io/JUJUDOSA/',
    infoUrl: 'https://tmlink.bizmy.net/apps/jujudosa/',
    cta: '주주도사 열기',
    icon: 'star',
  },
];
