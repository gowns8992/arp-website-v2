import { portfolio, businesses } from '../data.mjs';
import { esc, icon, pageHero, pageWrap, ctaSection, sectionHead } from '../components.mjs';

const filters = [
  { id: 'all', label: '전체' },
  { id: 'sports', label: '체육행사' },
  { id: 'concert', label: '공연 · 콘서트' },
  { id: 'corporate', label: '기업행사' },
  { id: 'festival', label: '축제 · 문화행사' },
  { id: 'exhibition', label: '전시 · 박람회' },
  { id: 'ceremony', label: '기념식 · 공식행사' },
];

const emptyFields = businesses.filter((b) => !b.image);

export const portfolioPage = () =>
  pageWrap({
    title: '포트폴리오 | ARP 실제 행사 현장 기록',
    description: 'ARP가 직접 진행한 행사의 현장 기록입니다.',
    path: '/portfolio/',
    pageClass: 'portfolio',
    body: `${pageHero({
      breadcrumb: [{ label: '포트폴리오' }],
      en: 'SELECTED WORK',
      title: '포트폴리오',
      desc: 'ARP가 직접 진행한 행사의 현장 기록입니다.',
      image: '/assets/img/photos/sports-field.jpg',
      imageAlt: '운동장에서 진행된 학교 체육대회 전경',
      note: 'ARP 현장 기록 · 일부 인물 블러 처리',
    })}

<section class="portfolio-page-section">
  <div class="page-inner">
    ${sectionHead({
      index: '01',
      eyebrow: 'ARCHIVE',
      title: '실제 현장 사진 기록',
      desc: '네이버 블로그에 공개된 실제 행사 기록입니다. 사진을 클릭하면 해당 분야 상세 페이지로 이동합니다.',
    })}
    <div class="portfolio-filters" role="group" aria-label="포트폴리오 분야 필터">
      ${filters
        .map(
          (f, i) => `<button class="filter-btn ${i === 0 ? 'is-active' : ''}" type="button" data-filter="${f.id}" aria-pressed="${i === 0}">${f.label}</button>`
        )
        .join('')}
    </div>
    <div class="portfolio-page-grid">
      ${portfolio
        .map(
          (p) => `
        <a class="portfolio-card reveal ${p.size === 'wide' ? 'is-wide' : ''}" href="/business/${p.category}/" data-work="${p.category}" aria-label="${esc(p.title)} — ${esc(p.categoryLabel)} 상세 페이지">
          <img src="${p.image}" alt="${esc(p.alt)}" loading="lazy" decoding="async">
          <span class="portfolio-card-body"><span>${esc(p.categoryLabel)} · ${esc(p.note)}</span><h3>${esc(p.title)}</h3></span>
        </a>`
        )
        .join('')}
      ${emptyFields
        .map(
          (b) => `
        <div class="portfolio-empty-card reveal" data-work="${b.slug}">
          ${icon(b.slug === 'festival' ? 'festival' : b.slug === 'exhibition' ? 'exhibition' : 'ceremony')}
          <strong>${esc(b.title)} 현장 사진 준비 중</strong>
          <span>${esc(b.photoRequestDesc)}<br>사진 제공 시 동일한 비율로 교체됩니다.</span>
        </div>`
        )
        .join('')}
    </div>
    <div class="portfolio-notice reveal">
      ${icon('spark')}
      <span><b>필요한 실제 행사 사진</b> — 축제·문화행사(지역축제, 야외 페스티벌, 시민참여행사), 전시·박람회(부스, 기업 홍보관, 박람회 전경), 기념식·공식행사(개막식, 준공식, 발대식 무대 및 의전 동선). 촬영 원본 또는 고해상도 파일을 제공해 주시면 현재 이미지 영역에 맞춰 교체하겠습니다.</span>
    </div>
  </div>
</section>

${ctaSection()}`,
  });
