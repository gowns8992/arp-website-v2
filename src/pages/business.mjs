import { businesses } from '../data.mjs';
import {
  esc,
  icon,
  pageHero,
  pageWrap,
  ctaSection,
  sectionHead,
  pricingPreview,
  pricingTabbedBlock,
  singleItemsStrip,
} from '../components.mjs';

const bizIcon = (slug) =>
  slug === 'festival' ? 'festival' : slug === 'exhibition' ? 'exhibition' : slug === 'ceremony' ? 'ceremony' : slug === 'sports' ? 'sports' : slug === 'concert' ? 'concert' : 'briefcase';

const cardMedia = (b) =>
  b.image
    ? `<img src="${b.image}" alt="${esc(b.imageAlt)}" loading="lazy" decoding="async">`
    : `<span class="biz-empty-icon" aria-hidden="true">${icon(bizIcon(b.slug))}</span>`;

const mcCards = [
  {
    no: '01',
    title: '기업행사 · 레크리에이션',
    lead: '오프닝부터 분위기까지',
    desc: '기업행사와 송년회에 강한 밝고 안정적인 진행',
    tag: 'MC · 진행',
  },
  {
    no: '02',
    title: '체육대회 · 야외행사',
    lead: '현장을 움직이는 목소리',
    desc: '체육대회와 워크숍에 맞는 빠르고 명확한 진행',
    tag: 'MC · 현장 진행',
  },
  {
    no: '03',
    title: '시상식 · 공식행사',
    lead: '정확하게, 기억에 남게',
    desc: '기념식과 시상식에 어울리는 단정하고 품격 있는 진행',
    tag: '공식 사회자',
  },
];

export const businessPage = () =>
  pageWrap({
    title: '사업분야 | 기업행사 · 축제 · 체육대회 · 공연 · 전시 · 공식행사 | ARP',
    description: '기업행사, 축제, 체육행사, 공연, 전시, 공식행사까지. ARP가 행사의 목적에 맞는 방법을 찾습니다.',
    path: '/business/',
    pageClass: 'business',
    body: `${pageHero({
      breadcrumb: [{ label: '사업분야' }],
      en: 'WHAT WE DO',
      title: '다양한 행사 분야',
      desc: '기업행사, 축제, 체육행사, 공연, 전시, 공식행사까지.<br>분야마다 다른 목적과 현장 조건에 맞는 구성만 정확하게 준비합니다.',
      image: '/assets/img/photos/production-setup.jpg',
      imageAlt: '행사장에 설치된 음향과 무대 장비',
      note: 'ARP 현장 기록',
    })}

<section class="page-section page-section--white">
  <div class="page-inner">
    <div class="biz-index-grid">
      ${businesses
        .map(
          (b) => `
        <a class="biz-card reveal ${b.image ? '' : 'is-empty'}" href="/business/${b.slug}/">
          ${cardMedia(b)}
          <span class="biz-card-top"><span>${b.en}</span></span>
          <span class="biz-card-body">
            <h3>${esc(b.title)}</h3>
            <p>${esc(b.desc)}</p>
            <span class="text-link">자세히 보기 ${icon('arrowUpRight')}</span>
          </span>
        </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="page-section page-section--paper">
  <div class="page-inner">
    ${sectionHead({
      index: '02',
      eyebrow: 'MC & HOST',
      title: '현장을 아는 진행자',
      desc: '행사의 성격에 맞는 MC와 공식 사회자를 배치합니다.<br>오프닝부터 마지막 인사까지, 현장의 흐름을 알고 진행합니다.',
    })}
    <div class="mc-grid">
      ${mcCards
        .map(
          (m) => `
        <div class="mc-card reveal">
          <span class="mc-no">${m.no}</span>
          <h3>${esc(m.title)}</h3>
          <p style="font-weight:600;color:var(--green-3);margin-top:8px">${esc(m.lead)}</p>
          <p>${esc(m.desc)}</p>
          <span class="mc-tag">${esc(m.tag)}</span>
        </div>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="pricing-section">
  <div class="pricing-inner">
    ${sectionHead({
      index: '03',
      eyebrow: 'PRICING',
      title: '부담 없이 시작하세요',
      desc: '모든 패키지 가격을 공개합니다.<br>행사 규모와 구성에 맞춰 조정할 수 있습니다.',
      link: '/pricing/',
      linkLabel: '가격 안내 전체 보기',
    })}
    ${pricingTabbedBlock({ syncUrl: false, prefix: 'biz-price' })}
    ${singleItemsStrip()}
    <div class="pricing-note">
      <span>2026년 12월 기준 · VAT 별도 · 출장비 실비</span>
      <span>맞춤 구성이 필요하면 편하게 문의해 주세요.</span>
    </div>
  </div>
</section>

${ctaSection()}`,
  });

const detailPricing = (b) => {
  if (!b.pricingGroups.length) return '';
  return `
<section class="pricing-section">
  <div class="pricing-inner">
    ${sectionHead({
      index: '03',
      eyebrow: 'PRICING',
      title: '이 분야의 패키지',
      desc: '현장 조건과 인원에 따라 필요한 구성만 선택할 수 있습니다.<br>모든 금액은 VAT 별도입니다.',
      link: '/pricing/',
      linkLabel: '가격 안내 전체 보기',
    })}
    ${pricingPreview(b.pricingGroups)}
    <div class="pricing-note">
      <span>2026년 12월 기준 · VAT 별도 · 출장비 실비</span>
      <span>구성과 금액은 상담 후 조정될 수 있습니다.</span>
    </div>
  </div>
</section>`;
};

export const businessDetailPage = (b) => {
  const index = businesses.findIndex((x) => x.slug === b.slug);
  const prev = businesses[(index - 1 + businesses.length) % businesses.length];
  const next = businesses[(index + 1) % businesses.length];
  const heroImage = b.image;
  return pageWrap({
    title: `${b.title} (${b.en}) | ${b.title} 대행 | ARP`,
    description: b.desc,
    path: `/business/${b.slug}/`,
    pageClass: `business-detail business-${b.slug}`,
    body: `${pageHero({
      breadcrumb: [{ label: '사업분야', href: '/business/' }, { label: b.title }],
      en: b.en,
      title: esc(b.title),
      desc: esc(b.desc),
      image: heroImage,
      imageAlt: b.imageAlt,
      tone: b.tone,
      note: b.imageNote,
    })}

<section class="page-section page-section--white">
  <div class="page-inner split-intro">
    <div class="reveal">
      <span class="section-rule" aria-hidden="true"></span>
      <h2 class="split-title" style="margin-top:18px">${esc(b.title)}</h2>
      <p style="margin-top:18px;color:var(--muted);font-size:15px;line-height:1.7;max-width:480px">${esc(b.long).replace('. ', '.<br>')}</p>
    </div>
    <div>
      <figure class="split-image reveal ${b.image ? '' : 'is-empty'}">
        ${
          b.image
            ? `<img src="${b.image}" alt="${esc(b.imageAlt)}" loading="lazy" decoding="async">`
            : `<div class="hero-placeholder hero-placeholder--card" aria-hidden="true"><span class="empty-grid"></span><span class="empty-icon">${icon(bizIcon(b.slug))}</span><span class="empty-title">${esc(b.title)}</span></div>`
        }
        <figcaption>${esc(b.imageNote)}</figcaption>
      </figure>
      ${
        b.photoRequest
          ? `<div class="portfolio-notice reveal"><span>${icon('spark')}</span><span>이 분야의 실제 현장 사진은 아직 확보되지 않았습니다. 현재는 이미지 영역만 구성했으며, 클라이언트 제공 시 동일한 비율로 교체할 수 있습니다. <b>필요 사진:</b> ${esc(b.photoRequestDesc)}</span></div>`
          : ''
      }
    </div>
  </div>
</section>

<section class="page-section page-section--paper">
  <div class="page-inner">
    ${sectionHead({
      index: '02',
      eyebrow: 'SCOPE',
      title: '주요 행사와 운영 범위',
      desc: '운영 범위는 상담하면서 필요한 만큼 맞춰 드립니다.<br>아래 항목은 대표적인 진행 예시입니다.',
    })}
    <div class="detail-events">
      ${b.events.map((e, i) => `<div class="event-item reveal"><span>${String(i + 1).padStart(2, '0')}</span><strong>${esc(e)}</strong></div>`).join('')}
    </div>
    <div class="scope-grid" style="margin-top:36px">
      ${b.scope.map((s, i) => `<div class="scope-item reveal"><span>${String(i + 1).padStart(2, '0')}</span><p>${esc(s)}</p></div>`).join('')}
    </div>
    ${
      b.gallery
        ? `<div class="detail-gallery">${b.gallery
            .map(
              (g) => `<figure class="reveal"><img src="${g.src}" alt="${esc(g.alt)}" loading="lazy" decoding="async"></figure>`
            )
            .join('')}</div>
        <div class="portfolio-note"><span>실제 ARP 네이버 블로그 현장 기록 · 일부 인물 블러 처리</span><span>PHOTO ARCHIVE</span></div>`
        : ''
    }
  </div>
</section>

${detailPricing(b)}

<section class="page-section page-section--white">
  <div class="page-inner">
    <div class="detail-nav">
      <a href="/business/${prev.slug}/"><span>← PREV</span><strong>${esc(prev.title)}</strong></a>
      <a href="/business/${next.slug}/"><span>NEXT →</span><strong>${esc(next.title)}</strong></a>
    </div>
  </div>
</section>

${ctaSection()}`,
  });
};
