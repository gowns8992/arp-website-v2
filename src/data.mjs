// ARP 리디자인 콘텐츠 데이터
// 주의: stats / testimonials 는 클라이언트 제공용 시안을 위한 샘플(더미) 데이터입니다.
//       실제 수치·후기로 교체하기 전까지 외부 공개용으로 사용하지 마세요.

export const site = {
  name: '올라운드플랜',
  brand: 'ARP',
  brandFull: 'ALLROUND PLAN',
  tagline: 'We make events matter.',
  description:
    '올라운드플랜(ARP)은 기업행사, 축제, 체육대회, 공연, 전시, 기념식까지 행사의 기획부터 연출, 제작과 운영을 함께하는 행사대행 · 행사기획 전문 팀입니다.',
  url: '',
  phone: '02-000-0000',
  phoneHref: 'tel:0200000000',
  email: 'hello@allroundplan.kr',
  kakao: 'https://pf.kakao.com/_arpsample/chat',
  blog: 'https://blog.naver.com/allround_plan',
  instagram: 'https://www.instagram.com/allround_plan/',
  address: '인천광역시 검단구 검단로 836 103-204',
  addressShort: '인천 검단구 검단로 836',
  ceo: '이태윤',
  bizNo: '203-61-68629',
  map: 'https://map.naver.com/p/search/%EC%9D%B8%EC%B2%9C%EA%B4%91%EC%97%AD%EC%8B%9C%20%EA%B2%80%EB%8B%A8%EA%B5%AC%20%EA%B2%80%EB%8B%A8%EB%A1%9C%20836',
  hours: '평일 09:00 – 18:00',
  response: '문의를 남기면 1시간 이내에 담당자가 연락드립니다.',
};

export const nav = [
  { href: '/about/', label: '회사소개', en: 'About' },
  { href: '/business/', label: '사업분야', en: 'Services', children: true },
  { href: '/pricing/', label: '가격 안내', en: 'Pricing' },
  { href: '/portfolio/', label: '포트폴리오', en: 'Work' },
  { href: '/process/', label: '진행 과정', en: 'Process' },
];

export const businesses = [
  {
    slug: 'corporate',
    no: '01',
    en: 'CORPORATE',
    title: '기업행사',
    navTitle: '기업행사',
    desc: '창립기념식부터 시상식, 신제품 발표회까지 기업의 메시지가 정확하게 전달되는 행사를 만듭니다.',
    long: '브랜드의 메시지가 가장 직접적으로 전달되는 자리입니다. 행사의 목적과 참석자를 먼저 이해하고, 프로그램과 무대, 진행 흐름을 설계합니다.',
    events: ['창립기념식', '시상식', '워크숍', '신제품 발표회', '기업 프로모션', '송년회 · 시무식'],
    scope: [
      '행사 목적 정리 · 프로그램 기획',
      '사회자 · 출연진 섭외 · 큐시트 작성',
      '무대 · 음향 · 조명 · 영상 운영 조율',
      '리허설 · 현장 운영 · 철수',
    ],
    pricingGroups: ['yearend', 'corporate'],
    image: '/assets/img/photos/production-setup.jpg',
    imageAlt: '행사장에 설치된 음향·무대 장비 현장',
    imageNote: 'ARP 현장 기록',
    tone: 'photo',
    photoRequest: false,
  },
  {
    slug: 'festival',
    no: '02',
    en: 'FESTIVAL',
    title: '축제 · 문화행사',
    navTitle: '축제 · 문화행사',
    desc: '지역의 이야기와 시민의 참여가 어우러지는 축제와 문화행사를 기획하고 운영합니다.',
    long: '많은 사람이 한 공간에 모이는 행사입니다. 주제와 지역 특성을 살린 프로그램을 구성하고, 동선과 안전, 현장 운영까지 준비합니다.',
    events: ['지역축제', '문화예술행사', '시민참여행사', '야외 페스티벌', '지역 특화 행사'],
    scope: [
      '주제 · 콘셉트 · 프로그램 구성',
      '공간 배치와 관람객 동선 계획',
      '무대 · 부스 · 장비 · 협력업체 조율',
      '현장 인력 운영 · 사후 정리',
    ],
    pricingGroups: [],
    image: null,
    imageAlt: '축제 · 문화행사 현장 사진 준비 중',
    imageNote: '현장 사진 준비 중',
    tone: 'empty',
    photoRequest: true,
    photoRequestDesc: '지역축제 · 야외 페스티벌 · 시민참여행사 현장 전경 및 무대 사진',
  },
  {
    slug: 'sports',
    no: '03',
    en: 'SPORTS',
    title: '체육행사 · 레크리에이션',
    navTitle: '체육행사 · 레크리에이션',
    desc: '기업 체육대회와 운동회, 팀빌딩 프로그램까지 함께 움직이며 하나가 되는 시간을 만듭니다.',
    long: '참가자가 직접 움직이는 행사입니다. 인원과 장소에 맞는 종목을 구성하고, 진행 MC와 스태프, 안전까지 챙겨 모두가 즐길 수 있는 하루를 만듭니다.',
    events: ['기업 체육대회', '학교 운동회', '레크리에이션', '스포츠 이벤트', '팀빌딩 프로그램', '워크숍 프로그램'],
    scope: [
      '인원 · 장소에 맞는 종목 · 프로그램 구성',
      '전문 MC · 진행 스태프 운영',
      '음향 · 행사 도구 · 팀 물품 준비',
      '시상식 진행 · 현장 정리',
    ],
    pricingGroups: ['sports'],
    image: '/assets/img/photos/sports-field.jpg',
    imageAlt: '학교 운동장에서 진행된 체육대회 현장',
    imageNote: 'ARP 현장 기록',
    tone: 'photo',
    photoRequest: false,
    gallery: [
      { src: '/assets/img/photos/sports-field.jpg', alt: '운동장 체육대회 현장' },
      { src: '/assets/img/photos/sports-tug.jpg', alt: '줄다리기 프로그램 진행 현장' },
      { src: '/assets/img/photos/sports-award.jpg', alt: '체육대회 시상식 현장' },
    ],
  },
  {
    slug: 'concert',
    no: '04',
    en: 'CONCERT',
    title: '공연 · 콘서트',
    navTitle: '공연 · 콘서트',
    desc: '콘서트와 축하공연, 아티스트 섭외부터 무대 · 음향 · 조명 운영까지 공연의 완성도를 높입니다.',
    long: '무대 위 몇 분을 위해 수많은 준비가 맞물립니다. 행사에 맞는 공연을 구성하고 무대와 음향, 조명을 하나의 장면으로 연출합니다.',
    events: ['콘서트', '공연 · 무대 연출', '축하공연', '아티스트 섭외', '무대 · 음향 · 조명 운영'],
    scope: [
      '공연 구성 · 출연진 섭외 조율',
      '무대 디자인 · 연출 계획',
      '음향 · 조명 · 영상 시스템 운영',
      '리허설 · 공연 당일 무대 운영',
    ],
    pricingGroups: [],
    image: '/assets/img/photos/concert-crowd.jpg',
    imageAlt: '공연장 객석에서 관객들이 공연을 관람하는 현장',
    imageNote: 'ARP 현장 기록',
    tone: 'photo',
    photoRequest: false,
  },
  {
    slug: 'exhibition',
    no: '05',
    en: 'EXHIBITION',
    title: '전시 · 박람회',
    navTitle: '전시 · 박람회',
    desc: '전시회와 박람회, 기업 홍보관까지 브랜드를 직접 보고 느끼는 전시를 만듭니다.',
    long: '공간 자체가 메시지가 됩니다. 관람 순서와 동선을 설계하고, 부스와 공간 연출, 현장 운영까지 브랜드의 이야기를 이어갑니다.',
    events: ['전시회', '박람회', '기업 홍보관', '전시 부스', '공간 연출'],
    scope: [
      '전시 콘셉트 · 관람 동선 기획',
      '부스 · 공간 디자인 · 제작 조율',
      '설치 · 운영 인력 관리',
      '전시 종료 후 철수 · 정리',
    ],
    pricingGroups: [],
    image: null,
    imageAlt: '전시 · 박람회 현장 사진 준비 중',
    imageNote: '현장 사진 준비 중',
    tone: 'empty',
    photoRequest: true,
    photoRequestDesc: '전시 부스 · 기업 홍보관 · 박람회 전경 및 관람 동선 사진',
  },
  {
    slug: 'ceremony',
    no: '06',
    en: 'CEREMONY',
    title: '기념식 · 공식행사',
    navTitle: '기념식 · 공식행사',
    desc: '개막식과 준공식, 발대식 등 격식과 의전이 중요한 공식행사를 정확하고 품위 있게 진행합니다.',
    long: '정해진 순서와 의전이 무엇보다 중요합니다. 행사의 격에 맞는 식순과 의전 동선을 준비하고, 내빈 응대부터 현장 진행까지 맡습니다.',
    events: ['개막식 · 폐막식', '준공식', '기공식', '발대식', '공식 의전행사'],
    scope: [
      '식순 · 시나리오 · 의전 계획',
      '공식 사회자 · 진행 인력 운영',
      '무대 · 음향 · 현장 설치 조율',
      '내빈 동선 관리 · 현장 진행',
    ],
    pricingGroups: ['corporate'],
    image: null,
    imageAlt: '기념식 · 공식행사 현장 사진 준비 중',
    imageNote: '현장 사진 준비 중',
    tone: 'empty',
    photoRequest: true,
    photoRequestDesc: '개막식 · 준공식 · 발대식 무대 및 내빈 의전 동선 사진',
  },
];

export const pricingGroups = [
  {
    id: 'yearend',
    kicker: '연말 · 신년 행사',
    title: '송년회 · 시무식',
    en: 'YEAR-END',
    desc: '전문 MC와 음향을 중심으로, 행사의 분위기를 가장 빠르게 끌어올리는 구성입니다.',
    note: '행사의 규모와 구성에 따라 맞춤 제안합니다.',
    packages: [
      {
        no: '01',
        name: '베이직',
        price: '140만원',
        meta: '50명 이하 · 90분',
        features: ['전문 MC 1명', '소형 음향 (기사 포함)', '레크리에이션 프로그램'],
        badge: null,
      },
      {
        no: '02',
        name: '스탠다드',
        price: '200만원',
        meta: '50~100명 · 2시간',
        features: ['전문 MC', '음향감독 · 중형 음향 (기사 포함)', '경품 추첨 진행', '행사 큐시트 제공'],
        badge: '가장 많이 선택',
      },
      {
        no: '03',
        name: '프리미엄',
        price: '380만원',
        meta: '100~200명',
        features: ['전문 MC · 음향감독', '음향 · 조명', '포토존 또는 스케치 촬영', '사전 미팅 · 리허설'],
        badge: null,
      },
    ],
  },
  {
    id: 'sports',
    kicker: '단체 · 야외 행사',
    title: '체육대회 · 워크숍',
    en: 'SPORTS DAY',
    desc: '인원과 장소에 맞춰 종목과 진행 인력을 구성하고, 안전한 현장 운영까지 함께합니다.',
    note: '우천 시 실내 대체 프로그램을 함께 준비합니다.',
    packages: [
      {
        no: '01',
        name: '베이직',
        price: '160만원',
        meta: '100명 이하 · 3시간',
        features: ['체육대회 전문 MC', '음향 (기사 포함)', '진행 스태프 1명', '행사 도구'],
        badge: null,
      },
      {
        no: '02',
        name: '스탠다드',
        price: '280만원',
        meta: '100~200명 · 반일',
        features: ['MC · 음향감독', '진행 스태프 3명', '팀조끼 · 행사 도구', '시상식 진행'],
        badge: '추천',
      },
      {
        no: '03',
        name: '프리미엄',
        price: '600만원~',
        meta: '300명 이상 · 종일',
        features: ['무대 · 음향 확대 구성', '안전요원 배치', '스포츠안전공제 가입 안내', '전담 현장 운영'],
        badge: null,
      },
    ],
  },
  {
    id: 'corporate',
    kicker: '기업 · 공식 행사',
    title: '기업행사 · 시상식',
    en: 'CORPORATE',
    desc: '기념식과 시상식, 콘퍼런스까지 행사의 격에 맞는 식순과 연출을 설계합니다.',
    note: '공식 의전과 내빈 동선까지 함께 준비합니다.',
    packages: [
      {
        no: '01',
        name: '베이직',
        price: '250만원',
        meta: '기념식 · 시상식',
        features: ['공식 사회자', '음향 (기사 포함)', '진행 큐시트'],
        badge: null,
      },
      {
        no: '02',
        name: '스탠다드',
        price: '500만원~',
        meta: '콘퍼런스 · 창립기념',
        features: ['기본 구성에 조명 추가', '영상 송출', '현장 스태프', '사전 리허설'],
        badge: null,
      },
      {
        no: '03',
        name: '프리미엄',
        price: '1,000만원~',
        meta: '종합 연출',
        features: ['무대 · LED', '촬영 · 스케치 영상', '전담 현장 총괄', '통합 운영'],
        badge: '무대 연출 포함',
      },
    ],
  },
];

export const singleItems = [
  { name: '레크리에이션 MC', price: '70만원' },
  { name: '공식 사회자', price: '90만원' },
  { name: '음악감독', price: '40만원' },
  { name: '음향', price: '45만원부터' },
];

export const processSteps = [
  {
    no: '01',
    title: '문의',
    en: 'INQUIRY',
    lead: '견적 문의',
    desc: '행사 유형과 날짜, 장소, 예상 인원만 알려주시면 됩니다. 홈페이지, 전화, 카카오톡 중 편한 방법으로 문의할 수 있습니다.',
    chips: ['홈페이지 문의', '전화 · 카카오톡 문의'],
  },
  {
    no: '02',
    title: '상담',
    en: 'CONSULTING',
    lead: '1시간 이내 빠른 상담',
    desc: '문의를 확인하면 1시간 이내에 담당자가 연락드려 행사 목적과 필요한 구성을 함께 정리합니다.',
    chips: ['1시간 이내 연락', '행사 목적 · 구성 정리'],
  },
  {
    no: '03',
    title: '견적',
    en: 'QUOTATION',
    lead: '당일 견적서 발송',
    desc: '상담 내용을 바탕으로 당일 견적서를 보내드립니다. 구성과 금액을 확인하시고 필요한 부분은 함께 조정합니다.',
    chips: ['당일 견적서', '구성 · 금액 조정'],
  },
  {
    no: '04',
    title: '계약',
    en: 'CONTRACT',
    lead: '계약금 30%로 확정 · 7일 전 큐시트 확정',
    desc: '계약금 30% 입금 시 행사 날짜가 확정됩니다. 행사 7일 전까지 큐시트를 확정해 진행 순서와 세부 내용을 맞춥니다.',
    chips: ['계약금 30%', '행사 7일 전 큐시트 확정'],
  },
  {
    no: '05',
    title: '진행 · 사후 관리',
    en: 'DELIVERY',
    lead: '행사 진행 · 현장 사진 공유 · 만족도 확인',
    desc: '행사 당일에는 운영팀이 현장을 이끌고, 행사가 끝난 뒤에는 현장 사진을 공유하고 만족도를 확인합니다.',
    chips: ['현장 진행', '현장 사진 공유', '만족도 확인'],
  },
];

export const capabilities = [
  {
    no: '01',
    title: '기획',
    en: 'PLAN',
    desc: '행사의 목적과 참석자를 먼저 이해하고, 콘셉트와 프로그램, 일정과 예산을 하나의 계획으로 정리합니다.',
  },
  {
    no: '02',
    title: '연출',
    en: 'DIRECT',
    desc: '공간과 무대, 음향과 조명, 진행 흐름을 조율해 행사의 메시지가 장면으로 전달되도록 연출합니다.',
  },
  {
    no: '03',
    title: '제작',
    en: 'PRODUCE',
    desc: '무대와 제작물, 장비를 준비하고 협력업체와 일정을 조율해 계획을 현실로 만듭니다.',
  },
  {
    no: '04',
    title: '운영',
    en: 'OPERATE',
    desc: '설치와 리허설, 현장 진행과 인력 운영까지 행사 당일의 모든 순간을 관리합니다.',
  },
  {
    no: '05',
    title: '통합 진행',
    en: 'TOGETHER',
    desc: '기획부터 철수와 사후 관리까지 한 팀이 끝까지 맡습니다. 여러 업체를 따로 챙길 필요가 없습니다.',
  },
];

export const strengths = [
  {
    no: '01',
    title: '행사 목적에 맞는 맞춤형 기획',
    desc: '정해진 틀을 그대로 쓰지 않고, 행사의 목적과 참석자에 맞춰 구성과 진행 방식을 설계합니다.',
  },
  {
    no: '02',
    title: '기획부터 현장 운영까지 통합 진행',
    desc: '기획, 연출, 제작, 운영을 한 팀이 맡아 소통 창구를 하나로 줄이고 흐름이 끊기지 않게 합니다.',
  },
  {
    no: '03',
    title: '빠른 현장 대응',
    desc: '행사 당일의 변수에 빠르게 대응할 수 있도록 현장 운영 계획과 역할 분담을 미리 준비합니다.',
  },
  {
    no: '04',
    title: '체계적인 사전 준비와 일정 관리',
    desc: '큐시트와 일정표, 사전 미팅과 리허설로 준비 과정을 투명하게 공유합니다.',
  },
  {
    no: '05',
    title: '행사 종료 후 결과 관리',
    desc: '철수와 정리로 끝내지 않고, 행사 결과를 함께 돌아보며 다음 행사를 위한 내용을 남깁니다.',
  },
];

// SAMPLE DATA — 클라이언트 확인 전 시안용 더미 수치
export const stats = [
  { value: 12, suffix: '+', unit: 'YEARS', label: '행사 기획 경험' },
  { value: 350, suffix: '+', unit: 'EVENTS', label: '누적 진행 행사' },
  { value: 98, suffix: '%', unit: 'SATISFACTION', label: '고객 만족도' },
  { value: 6, suffix: '', unit: 'FIELDS', label: '전문 행사 분야' },
];

// SAMPLE DATA — 실제 고객 후기가 아닌 시안용 가상 후기 (10건)
export const testimonials = [
  {
    quote:
      '상담부터 행사 당일까지 담당자가 한 명이라 소통이 빨랐습니다. 현장 변수에도 바로 대응해 주셔서 준비한 프로그램을 차질 없이 진행할 수 있었어요.',
    name: '김○진',
    role: '○○기업 인사팀',
    field: '기업행사',
    initials: 'KJ',
  },
  {
    quote:
      '인원과 장소에 맞춰 종목을 다시 제안해 주셨고, 안전과 진행 동선까지 미리 확인해 주셔서 담당자 입장에서 부담이 줄었습니다. 내년 행사도 함께하고 싶습니다.',
    name: '이○수',
    role: '○○고등학교 행사 담당',
    field: '체육행사',
    initials: 'LS',
  },
  {
    quote:
      '예산 범위 안에서 무엇을 우선해야 할지 명확하게 정리해 주셨습니다. 견적서가 빠르고 투명했고, 행사 후 현장 사진을 공유해 주셔서 보고에도 도움이 됐습니다.',
    name: '박○영',
    role: '○○공공기관 총무팀',
    field: '공식행사',
    initials: 'PY',
  },
  {
    quote:
      '전사 송년회 MC 진행과 음향 세팅이 깔끔해서 초반부터 분위기가 확 살아났습니다. 경품 추첨까지 시간 오차 없이 정확하게 마무리해 주셨습니다.',
    name: '정○훈',
    role: '○○테크 경영지원팀',
    field: '송년회 · 시무식',
    initials: 'JH',
  },
  {
    quote:
      '우천 예보가 있어 걱정이 많았는데 미리 준비해 주신 실내 대체 프로그램으로 자연스럽게 전환해 주셨습니다. 참가자 만족도가 오히려 더 높았습니다.',
    name: '최○아',
    role: '○○제약 조직문화팀',
    field: '체육대회 · 워크숍',
    initials: 'CA',
  },
  {
    quote:
      '창립기념식 식순과 내빈 의전 동선을 큐시트로 꼼꼼히 정리해 주셔서 임원진 만족도가 매우 높았습니다. 리허설부터 철수까지 든든했습니다.',
    name: '한○석',
    role: '○○그룹 홍보실',
    field: '기념식 · 공식행사',
    initials: 'HS',
  },
  {
    quote:
      '지역 축제 야외 무대와 음향, 관객 동선 운영을 한 팀에서 맡아 주니 소통이 훨씬 수월했습니다. 돌발 상황에서도 침착하게 현장을 이끌어 주셨습니다.',
    name: '오○미',
    role: '○○문화재단 축제팀',
    field: '축제 · 문화행사',
    initials: 'OM',
  },
  {
    quote:
      '축하공연 아티스트 음향 체크와 조명 연출이 기대 이상이었습니다. 관객 시야와 사운드 밸런스까지 세심하게 챙겨 주셔서 완성도가 달랐습니다.',
    name: '강○우',
    role: '○○대학교 학생처',
    field: '공연 · 콘서트',
    initials: 'KW',
  },
  {
    quote:
      '박람회 기업 홍보관 부스 연출과 현장 운영 스태프 교육까지 한 번에 진행했습니다. 관람객 동선이 매끄러워 상담 건수도 크게 늘었습니다.',
    name: '윤○서',
    role: '○○바이오 마케팅팀',
    field: '전시 · 박람회',
    initials: 'YS',
  },
  {
    quote:
      '문의 남긴 지 1시간도 안 돼서 바로 연락이 왔고 당일에 상세 견적서를 받았습니다. 일정이 촉박한 행사였는데도 빈틈없이 준비해 주셔서 감사했습니다.',
    name: '서○민',
    role: '○○물류 운영지원팀',
    field: '기업행사',
    initials: 'SM',
  },
];

export const posts = [
  {
    date: '2026.04.03',
    title: '2026 기업 체육대회 추천! ｜뻔한 워크샵 피하는 체크포인트',
    image: '/assets/img/blog/224238282245.webp',
    url: 'https://blog.naver.com/allround_plan/224238282245',
  },
  {
    date: '2026.04.01',
    title: '전국 체육대회 대행업체 추천! 지방 행사도 OK! 최상의 퀄리티로 진행하는 완벽한 방법!',
    image: '/assets/img/blog/224235681432.webp',
    url: 'https://blog.naver.com/allround_plan/224235681432',
  },
  {
    date: '2026.03.30',
    title: '인천/서울/경기 지역 학교 체육대회 업체 찾는다면｜진행업체 선택 전 체크포인트',
    image: '/assets/img/blog/224234440821.webp',
    url: 'https://blog.naver.com/allround_plan/224234440821',
  },
  {
    date: '2026.03.27',
    title: '비 오는 날 체육대회 취소? NO! 실내 강당에서 200% 텐션 터지는 명랑운동회 대안',
    image: '/assets/img/blog/224229425776.webp',
    url: 'https://blog.naver.com/allround_plan/224229425776',
  },
  {
    date: '2026.03.26',
    title: '학교 체육대회 업체 비용, 무조건 싼 곳 찾다가 후회하는 이유 (견적 전 필수 체크 5가지)',
    image: '/assets/img/blog/224229409920.webp',
    url: 'https://blog.naver.com/allround_plan/224229409920',
  },
  {
    date: '2026.03.24',
    title: '학교 체육대회 프로그램 추천｜저학년·고학년 반응 좋은 종목 구성법',
    image: '/assets/img/blog/224227148509.webp',
    url: 'https://blog.naver.com/allround_plan/224227148509',
  },
];

export const faq = [
  {
    q: '행사 규모가 작아도 상담이 가능한가요?',
    a: '가능합니다. 규모보다 중요한 것은 행사의 목적입니다. 소규모 모임부터 전사 행사까지 목적에 맞는 현실적인 견적을 제안합니다.',
  },
  {
    q: '얼마나 전에 문의해야 하나요?',
    a: '4~8주 전 문의를 권장합니다. 일정이 촉박한 행사도 가능한 범위에서 빠르게 대응합니다.',
  },
  {
    q: '견적은 어떻게 받나요?',
    a: '문의를 남겨주시면 1시간 이내에 상담 연락을 드리고, 행사 목적 · 날짜 · 장소 · 인원을 확인한 뒤 당일 견적서를 보내드립니다.',
  },
  {
    q: '계약금과 취소 규정은 어떻게 되나요?',
    a: '계약금 30% 입금 시 날짜가 확정됩니다. 행사 15일 전까지는 전액 환불, 14~8일 전은 계약금 공제, 7~3일 전은 50% 공제, 2일 전부터는 환불이 어렵습니다.',
  },
  {
    q: '세금계산서와 후불 정산이 되나요?',
    a: '세금계산서 발행과 카드 결제 모두 가능합니다. 기업 · 기관은 행사 후 7일 이내 잔금 정산도 가능합니다.',
  },
  {
    q: '비가 오면 체육대회는 어떻게 하나요?',
    a: '계약 시 실내 대체 프로그램을 함께 준비합니다. 장소가 없으면 일정 변경을 협의합니다.',
  },
  {
    q: '지방 행사도 가능한가요?',
    a: '전국 진행이 가능합니다. 수도권 외 지역은 교통 · 숙박비를 실비로 추가합니다.',
  },
];

export const portfolio = [
  {
    id: 'p1',
    title: '2026 학교 체육대회 현장',
    category: 'sports',
    categoryLabel: '체육행사',
    image: '/assets/img/photos/sports-field.jpg',
    alt: '운동장에서 진행된 학교 체육대회 전경',
    size: 'wide',
    note: '현장 기록',
  },
  {
    id: 'p2',
    title: '명랑운동회 프로그램 진행',
    category: 'sports',
    categoryLabel: '체육행사',
    image: '/assets/img/photos/sports-tug.jpg',
    alt: '운동장에서 줄다리기 프로그램을 진행하는 현장',
    size: 'tall',
    note: '현장 기록',
  },
  {
    id: 'p3',
    title: '체육대회 시상식',
    category: 'sports',
    categoryLabel: '체육행사',
    image: '/assets/img/photos/sports-award.jpg',
    alt: '체육대회 시상식에서 단체 사진을 촬영하는 현장',
    size: 'small',
    note: '현장 기록',
  },
  {
    id: 'p4',
    title: '공연 · 행사 객석 현장',
    category: 'concert',
    categoryLabel: '공연 · 콘서트',
    image: '/assets/img/photos/concert-crowd.jpg',
    alt: '공연장 객석에서 관객들이 공연을 관람하는 현장',
    size: 'small',
    note: '현장 기록',
  },
  {
    id: 'p5',
    title: '행사 음향 · 무대 설치',
    category: 'corporate',
    categoryLabel: '기업행사',
    image: '/assets/img/photos/production-setup.jpg',
    alt: '체육관에 설치된 행사 음향과 무대 장비',
    size: 'wide',
    note: '현장 기록',
  },
];

export const heroPanels = [
  {
    slug: 'corporate',
    no: '01',
    en: 'CORPORATE',
    title: '기업행사',
    desc: '창립기념식 · 시상식 · 신제품 발표회',
    image: '/assets/img/photos/production-setup.jpg',
    alt: '행사장에 설치된 음향과 무대 장비',
    tone: 'photo',
  },
  {
    slug: 'festival',
    no: '02',
    en: 'FESTIVAL',
    title: '축제 · 문화행사',
    desc: '지역축제 · 야외 페스티벌 · 시민참여행사',
    image: null,
    alt: '',
    tone: 'empty',
    request: '축제 현장 사진',
  },
  {
    slug: 'sports',
    no: '03',
    en: 'SPORTS',
    title: '체육행사',
    desc: '체육대회 · 명랑운동회 · 팀빌딩',
    image: '/assets/img/photos/sports-field.jpg',
    alt: '운동장에서 진행된 체육대회 현장',
    tone: 'photo',
  },
  {
    slug: 'concert',
    no: '04',
    en: 'CONCERT',
    title: '공연 · 콘서트',
    desc: '콘서트 · 축하공연 · 무대 연출',
    image: '/assets/img/photos/concert-crowd.jpg',
    alt: '공연장 객석의 관객들',
    tone: 'photo',
  },
  {
    slug: 'exhibition',
    no: '05',
    en: 'EXHIBITION',
    title: '전시 · 박람회',
    desc: '전시회 · 박람회 · 기업 홍보관',
    image: null,
    alt: '',
    tone: 'empty',
    request: '전시 현장 사진',
  },
  {
    slug: 'ceremony',
    no: '06',
    en: 'CEREMONY',
    title: '기념식',
    desc: '개막식 · 준공식 · 발대식',
    image: null,
    alt: '',
    tone: 'empty',
    request: '공식행사 현장 사진',
  },
];
