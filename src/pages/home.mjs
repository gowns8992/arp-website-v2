import {
  site,
  businesses,
  capabilities,
  strengths,
  posts,
  testimonials,
  processSteps,
  portfolio,
} from '../data.mjs';
import {
  esc,
  icon,
  hero,
  statsBar,
  sectionHead,
  bizRow,
  pricingPreview,
  singleItemsStrip,
  testimonialCard,
  postCard,
  ctaSection,
  pageWrap,
} from '../components.mjs';

const businessPreview = () => {
  const withPhoto = businesses.filter((b) => b.image);
  const withoutPhoto = businesses.filter((b) => !b.image);
  return `
  <div class="biz-preview reveal" aria-hidden="true">
    <div class="biz-preview-frame">
      ${withPhoto
        .map(
          (b, i) => `<img data-preview="${b.slug}" src="${b.image}" alt="" loading="lazy" decoding="async" class="${i === 0 ? 'is-active' : ''}">`
        )
        .join('')}
      ${withoutPhoto
        .map(
          (b) => `<div class="biz-preview-empty" data-preview="${b.slug}">
            ${icon(b.slug === 'festival' ? 'festival' : b.slug === 'exhibition' ? 'exhibition' : 'ceremony')}
          </div>`
        )
        .join('')}
    </div>
    <div class="biz-preview-caption"><span data-preview-caption>${esc(businesses[0].title)}</span><b data-preview-count>FIELD 01 / 06</b></div>
  </div>`;
};

const manifesto = () => `
<section class="manifesto" id="brand">
  <span class="manifesto-watermark" aria-hidden="true">ALLROUND</span>
  <div class="manifesto-inner">
    <div class="manifesto-left reveal">
      <span class="section-rule" aria-hidden="true"></span>
      <h2 class="display manifesto-title">All round,<br><em>all moments.</em></h2>
      <p class="manifesto-lead">행사는 하루로 끝나지 않습니다.<br>준비의 과정, 현장의 순간, 끝난 뒤에 남는 <em>이야기</em>까지.</p>
      <p class="manifesto-copy">기획부터 연출, 제작과 운영까지 한 팀으로 목적에 맞는 행사를 끝까지 책임집니다.</p>
      <a class="text-link" href="/about/">회사소개 보기 ${icon('arrowUpRight')}</a>
    </div>
    <div class="manifesto-right">
      <figure class="manifesto-image reveal">
        <img src="/assets/img/photos/production-setup.jpg" alt="행사장에 설치된 음향과 무대 장비" loading="lazy" decoding="async">
        <figcaption>ARP 현장 기록 · 행사 음향 · 무대 설치</figcaption>
      </figure>
      <div class="manifesto-tags reveal">
        ${capabilities.map((c) => `<span><b>${c.no}</b>${esc(c.title)}</span>`).join('')}
      </div>
    </div>
  </div>
</section>`;

const businessSection = () => `
<section class="business-section" id="services">
  <div class="business-layout">
    <div class="business-intro reveal">
      <span class="section-rule" aria-hidden="true"></span>
      <h2 class="display">다양한 행사 분야</h2>
      <p>기업행사부터 공식행사까지. 분야마다 다른 목적과 현장 조건에 맞는 구성만 준비합니다.</p>
      <a class="text-link" href="/business/">사업분야 전체 보기 ${icon('arrowUpRight')}</a>
    </div>
    <div class="biz-list">${businesses.map(bizRow).join('')}</div>
    ${businessPreview()}
  </div>
</section>`;

const aboutSection = () => `
<section class="about-section" id="about">
  <div class="about-layout">
    <div class="about-left reveal">
      <span class="section-rule section-rule--light" aria-hidden="true"></span>
      <h2 class="display">한 팀으로 끝까지</h2>
      <p>기획 · 연출 · 제작 · 운영을 하나의 흐름으로 관리합니다. 여러 업체를 따로 챙길 필요 없이, 한 사람과 대화하면 행사 전체가 움직입니다.</p>
      <figure class="about-image">
        <img src="/assets/img/photos/sports-award.jpg" alt="체육대회 시상식에서 단체 사진을 촬영하는 현장" loading="lazy" decoding="async">
        <figcaption class="about-badge">ONE TEAM<span>PLAN · DIRECT · OPERATE</span></figcaption>
      </figure>
    </div>
    <div class="about-right">
      <div class="strength-list">
        ${strengths
          .map(
            (s) => `
          <div class="strength-item reveal">
            <span class="strength-no">${s.no}</span>
            <div><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p></div>
          </div>`
          )
          .join('')}
      </div>
      <div class="about-foot reveal">
        <a class="text-link" href="/process/">ARP의 진행 과정 ${icon('arrowUpRight')}</a>
        <span>PLAN · DIRECT · PRODUCE · OPERATE</span>
      </div>
    </div>
  </div>
</section>`;

const portfolioSection = () => `
<section class="portfolio-section" id="work">
  ${sectionHead({
    index: '04',
    eyebrow: 'SELECTED WORK',
    title: '포트폴리오',
    desc: 'ARP가 직접 진행한 행사의 현장 기록입니다.',
    link: '/portfolio/',
    linkLabel: '포트폴리오 전체 보기',
  })}
  <div class="portfolio-mosaic">
    ${portfolio
      .slice(0, 5)
      .map(
        (p) => `
      <a class="work-item reveal" href="/business/${p.category}/" aria-label="${esc(p.title)} — ${esc(p.categoryLabel)} 상세 페이지">
        <img src="${p.image}" alt="${esc(p.alt)}" loading="lazy" decoding="async">
        <span class="work-cat">${esc(p.categoryLabel)}</span>
        <span class="work-arrow">${icon('arrowUpRight')}</span>
        <span class="work-copy"><strong>${esc(p.title)}</strong><span>VIEW FIELD</span></span>
      </a>`
      )
      .join('')}
  </div>
  <div class="portfolio-note">
    <span>실제 ARP 네이버 블로그 현장 기록 기반 · 초상권 보호를 위해 일부 인물은 블러 처리되어 있습니다.</span>
    <span>PHOTO ARCHIVE 2026</span>
  </div>
</section>`;

const pricingSection = () => `
<section class="pricing-section" id="pricing">
  <div class="pricing-inner">
    ${sectionHead({
      index: '05',
      eyebrow: 'PRICING',
      title: '견적 안내',
      desc: '규모와 구성에 따라 달라지는 비용을 패키지로 정리했습니다.<br>상담 전에도 예산을 가늠할 수 있도록 모든 가격을 공개합니다.',
      link: '/pricing/',
      linkLabel: '가격 안내 전체 보기',
    })}
    ${pricingPreview()}
    ${singleItemsStrip()}
    <div class="pricing-note">
      <span>2026년 12월 기준 · VAT 별도 · 출장비 실비</span>
      <span>모든 패키지는 행사 목적과 현장 조건에 맞춰 조정할 수 있습니다.</span>
    </div>
  </div>
</section>`;

const processSection = () => `
<section class="process-section" id="process">
  <div class="process-inner">
    <div class="process-layout">
      <div class="process-left reveal">
        <span class="section-rule" aria-hidden="true"></span>
        <h2 class="display">상담부터<br>사후 관리까지<br><em>다섯 단계</em></h2>
        <p>복잡한 행사 준비를 다섯 단계로 정리했습니다. 지금 어디까지 준비되었든, 남은 과정은 ARP가 함께합니다.</p>
        <a class="text-link" href="/process/">진행 과정 자세히 보기 ${icon('arrowUpRight')}</a>
      </div>
      <div class="process-timeline">
        ${processSteps
          .map(
            (s) => `
          <div class="process-step reveal">
            <span class="step-no">${s.no}</span>
            <div class="step-content">
              <span class="step-en">${s.en}</span>
              <h3>${esc(s.title)}</h3>
              <span class="step-lead">${esc(s.lead)}</span>
              <p>${esc(s.desc)}</p>
              <div class="step-chips">${s.chips.map((c) => `<span>${esc(c)}</span>`).join('')}</div>
            </div>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </div>
</section>`;

const voicesSection = () => `
<section class="voices-section" id="voices">
  <div class="voices-inner">
    ${sectionHead({
      index: '07',
      eyebrow: 'CLIENT VOICES',
      title: '고객의 목소리',
      desc: '준비 과정의 소통, 현장의 대응, 행사 뒤의 마무리까지.<br>ARP가 현장에서 가장 자주 듣는 이야기입니다.',
      light: true,
    })}
    <div class="testimonial-slider" data-review-slider>
      <div class="testimonial-track" tabindex="0" aria-label="고객 후기 슬라이드 (마우스로 드래그하여 넘길 수 있습니다)">
        ${testimonials.map(testimonialCard).join('')}
      </div>
      <div class="voices-foot">
        <p class="voices-note">SAMPLE DATA — 실제 고객 후기가 아닌 클라이언트 확인용 시안 예시입니다. (드래그하여 넘겨보세요)</p>
        <div class="voices-nav">
          <button type="button" class="voices-btn" data-slider-prev aria-label="이전 후기 보기">${icon('arrowLeft')}</button>
          <button type="button" class="voices-btn" data-slider-next aria-label="다음 후기 보기">${icon('arrow')}</button>
        </div>
      </div>
    </div>
  </div>
</section>`;

const journalSection = () => `
<section class="journal-section" id="journal">
  <div class="journal-inner">
    ${sectionHead({
      index: '08',
      eyebrow: 'ARP JOURNAL',
      title: 'ARP의 현장',
      desc: '행사 준비 팁과 현장 이야기를 네이버 블로그에 기록합니다.',
      link: site.blog,
      linkLabel: '네이버 블로그',
    })}
    <div class="journal-grid">${posts.map(postCard).join('')}</div>
  </div>
</section>`;

export const homePage = () =>
  pageWrap({
    title: '올라운드플랜 ARP | 행사기획 · 행사대행 전문 팀',
    description: site.description,
    path: '/',
    pageClass: 'home',
    body: `<h1 class="sr-only">올라운드플랜 ARP — 행사기획 · 행사대행</h1>
${hero()}
${statsBar()}
${manifesto()}
${businessSection()}
${aboutSection()}
${portfolioSection()}
${pricingSection()}
${processSection()}
${voicesSection()}
${journalSection()}
${ctaSection()}`,
  });
