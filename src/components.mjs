import {
  site,
  nav,
  businesses,
  pricingGroups,
  singleItems,
  faq,
  posts,
  testimonials,
  stats,
  processSteps,
  heroPanels,
} from './data.mjs';

export const esc = (s = '') =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

export const isActive = (path, href) => {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(href);
};

const iconPaths = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
  arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  arrowLeft: '<path d="M19 12H5M11 18l-6-6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8 9.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  kakao: '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3 9.7 9.7 0 0 1-3.9-.8L3 21l1.8-4.7A8 8 0 0 1 4 11.5 8.4 8.4 0 0 1 12.5 3 8.4 8.4 0 0 1 21 11.5Z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none"/>',
  blog: '<path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/>',
  map: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/>',
  quote: '<path d="M10 11H5a1 1 0 0 1-1-1V7a3 3 0 0 1 3-3h1M20 11h-5a1 1 0 0 1-1-1V7a3 3 0 0 1 3-3h1"/><path d="M4 11v4a5 5 0 0 0 5 5M14 11v4a5 5 0 0 0 5 5"/>',
  spark: '<path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/>',
  external: '<path d="M14 3h7v7M21 3l-9 9"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>',
  festival: '<path d="m12 3 2.4 5 5.6.7-4.1 3.9 1 5.5-4.9-2.7-4.9 2.7 1-5.5L4 8.7 9.6 8 12 3Z"/><path d="M5 20h14"/>',
  sports: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8M3 12h18"/>',
  concert: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  exhibition: '<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-7h6v7"/>',
  ceremony: '<path d="M4 21h16M6 21V10h12v11M9 10V7a3 3 0 0 1 6 0v3M12 3v2"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  play: '<path d="m9 7 8 5-8 5V7Z"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
};

export const icon = (name, cls = '') => {
  const path = iconPaths[name] || iconPaths.arrow;
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
};

export const logoMark = (cls = '') => `
<svg class="logo-mark ${cls}" viewBox="0 0 120 120" role="img" aria-label="ARP 로고 마크" fill="currentColor">
  <rect x="17" y="28" width="53" height="35" rx="1.5" transform="rotate(-24 43.5 45.5)"/>
  <path d="M71 15a31 31 0 0 1 31 31H71V15Z"/>
  <circle cx="78" cy="80" r="28"/>
</svg>`;

export const brand = (cls = '') => `
<a class="brand ${cls}" href="/" aria-label="ARP 올라운드플랜 홈">
  ${logoMark('brand-mark')}
  <span class="brand-type"><strong>ARP</strong><span>ALLROUND PLAN</span></span>
</a>`;

export const header = (path = '/') => {
  const businessActive = path.startsWith('/business');
  const megaItems = businesses
    .map(
      (b) => `
      <a class="mega-item" href="/business/${b.slug}/">
        <span class="mega-dot" aria-hidden="true"></span>
        <span class="mega-name">${esc(b.title)}</span>
        <span class="mega-desc">${esc(b.desc)}</span>
        <span class="mega-arrow">${icon('arrowUpRight')}</span>
      </a>`
    )
    .join('');
  const navItems = nav
    .map((n) => {
      if (n.children) {
        return `
        <div class="nav-item nav-item--mega ${businessActive ? 'is-active' : ''}">
          <a class="nav-link" href="${n.href}" ${businessActive ? 'aria-current="page"' : ''}>${n.label}</a>
          <button class="mega-toggle" type="button" aria-expanded="false" aria-controls="megaMenu" aria-label="사업분야 하위 메뉴 열기">${icon('chevron')}</button>
          <div class="mega" id="megaMenu">
            <div class="mega-inner">
              <div class="mega-intro">
                <span class="section-rule" aria-hidden="true"></span>
                <p>다양한 행사 분야를<br>하나의 팀으로 준비합니다.</p>
                <a class="text-link" href="/business/">사업분야 전체 보기 ${icon('arrowUpRight')}</a>
              </div>
              <div class="mega-grid">${megaItems}</div>
            </div>
          </div>
        </div>`;
      }
      const active = isActive(path, n.href);
      return `<div class="nav-item"><a class="nav-link" href="${n.href}" ${active ? 'aria-current="page"' : ''}>${n.label}</a></div>`;
    })
    .join('');
  const mobileBusinessLinks = businesses
    .map((b) => `<a href="/business/${b.slug}/"><i class="mobile-biz-dot" aria-hidden="true"></i>${esc(b.title)}${icon('arrowUpRight')}</a>`)
    .join('');
  return `
<header class="site-header" id="siteHeader">
  <div class="header-inner">
    ${brand()}
    <nav class="main-nav" aria-label="주요 메뉴">${navItems}</nav>
    <div class="header-actions">
      <a class="header-phone" href="${site.phoneHref}" aria-label="전화 문의 ${site.phone}">${icon('phone')}<span>${site.phone}</span></a>
      <a class="btn btn-lime header-cta" href="/contact/">견적 문의 ${icon('arrowUpRight')}</a>
      <button class="menu-toggle" type="button" aria-label="메뉴 열기" aria-expanded="false" aria-controls="mobileMenu">
        <span></span><span></span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobileMenu" aria-hidden="true">
  <div class="mobile-menu-inner">
    <div class="mobile-menu-head">
      ${brand()}
      <button class="menu-close" type="button" aria-label="메뉴 닫기">${icon('close')}</button>
    </div>
    <nav class="mobile-nav" aria-label="모바일 메뉴">
      ${nav
        .filter((n) => !n.children)
        .slice(0, 1)
        .map((n) => `<a class="mobile-nav-link" href="${n.href}"><span>${n.label}</span>${icon('arrowUpRight')}</a>`)
        .join('')}
      <div class="mobile-accordion">
        <button type="button" class="mobile-nav-link mobile-accordion-toggle" aria-expanded="false">사업분야 ${icon('chevron')}</button>
        <div class="mobile-accordion-panel">${mobileBusinessLinks}</div>
      </div>
      ${nav
        .filter((n) => !n.children && n.href !== '/about/')
        .map((n) => `<a class="mobile-nav-link" href="${n.href}"><span>${n.label}</span>${icon('arrowUpRight')}</a>`)
        .join('')}
    </nav>
    <div class="mobile-menu-foot">
      <a class="btn btn-lime" href="/contact/">견적 문의 ${icon('arrow')}</a>
      <div class="mobile-contact-links">
        <a href="${site.phoneHref}">${icon('phone')} ${site.phone}</a>
        <a href="${site.kakao}" target="_blank" rel="noopener">${icon('kakao')} 카카오톡</a>
      </div>
    </div>
  </div>
</div>`;
};

export const footer = () => `
<footer class="site-footer" id="footer">
  <div class="footer-glow" aria-hidden="true"></div>
  <div class="footer-top">
    <div class="footer-brand">
      ${brand('brand--footer')}
      <p class="footer-tagline">기획부터 연출, 제작과 운영까지.<br><em>행사의 모든 순간</em>을 함께합니다.</p>
      <div class="footer-contact">
        <a href="${site.phoneHref}">${site.phone}</a>
        <a href="mailto:${site.email}">${site.email}</a>
      </div>
      <div class="footer-social">
        <a href="${site.kakao}" target="_blank" rel="noopener" aria-label="카카오톡 문의">${icon('kakao')}</a>
        <a href="${site.blog}" target="_blank" rel="noopener" aria-label="네이버 블로그">${icon('blog')}</a>
        <a href="${site.instagram}" target="_blank" rel="noopener" aria-label="인스타그램">${icon('instagram')}</a>
      </div>
    </div>
    <nav class="footer-nav" aria-label="푸터 메뉴">
      <div>
        <span class="footer-label">회사</span>
        <a href="/about/">회사소개</a>
        <a href="/process/">진행 과정</a>
        <a href="/portfolio/">포트폴리오</a>
      </div>
      <div>
        <span class="footer-label">사업분야</span>
        ${businesses.map((b) => `<a href="/business/${b.slug}/">${esc(b.title)}</a>`).join('')}
      </div>
      <div>
        <span class="footer-label">문의</span>
        <a href="/contact/">견적 문의</a>
        <a href="/pricing/">가격 안내</a>
        <a href="/privacy/">개인정보 처리방침</a>
      </div>
    </nav>
  </div>
  <div class="footer-wordmark" aria-hidden="true">ALLROUND<span>PLAN</span></div>
  <div class="footer-bottom">
    <div class="footer-meta">
      <span>상호 <b>올라운드플랜 (ARP)</b></span>
      <span>대표 <b>${site.ceo}</b></span>
      <span>사업자등록번호 <b>${site.bizNo}</b></span>
      <span>주소 <b>${site.address}</b></span>
    </div>
    <div class="footer-copy">
      <span>© <span data-year>2026</span> ALLROUND PLAN</span>
      <a href="/privacy/">개인정보 처리방침</a>
    </div>
  </div>
</footer>
<aside class="quick-rail" aria-label="빠른 문의">
  <a class="quick-item quick-kakao" href="${site.kakao}" target="_blank" rel="noopener" aria-label="카카오톡 문의">${icon('kakao')}<span>카카오</span></a>
  <a class="quick-item" href="${site.phoneHref}" aria-label="전화 문의">${icon('phone')}<span>전화</span></a>
  <a class="quick-item" href="/contact/" aria-label="견적 문의">${icon('mail')}<span>견적</span></a>
  <button class="quick-item quick-top" type="button" aria-label="맨 위로">${icon('arrowDown')}<span>TOP</span></button>
</aside>
<div class="mobile-quickbar" aria-label="모바일 빠른 문의">
  <a href="${site.phoneHref}">${icon('phone')}<span>전화</span></a>
  <a href="${site.kakao}" target="_blank" rel="noopener">${icon('kakao')}<span>카카오톡</span></a>
  <a class="mobile-quick-cta" href="/contact/">${icon('mail')}<span>견적 문의</span></a>
</div>`;

export const sectionHead = ({ title = '', desc = '', link = '', linkLabel = '', light = false }) => `
<div class="section-head ${light ? 'is-light' : ''} reveal">
  <div class="section-head-main">
    <span class="section-rule ${light ? 'section-rule--light' : ''}" aria-hidden="true"></span>
    <h2 class="display">${title}</h2>
  </div>
  <div class="section-head-side">
    ${desc ? `<p>${desc}</p>` : ''}
    ${link ? `<a class="text-link" href="${link}">${linkLabel || '전체 보기'} ${icon('arrowUpRight')}</a>` : ''}
  </div>
</div>`;

export const heroPanel = (p) => {
  const media =
    p.tone === 'photo'
      ? `<img class="panel-img" src="${p.image}" alt="${esc(p.alt)}" loading="eager" decoding="async">`
      : `<div class="panel-empty" aria-hidden="true">
           <span class="empty-grid"></span>
           <span class="empty-icon">${icon(p.slug === 'festival' ? 'festival' : p.slug === 'exhibition' ? 'exhibition' : 'ceremony')}</span>
         </div>`;
  return `
<a class="collage-panel panel--${p.slug} ${p.tone === 'empty' ? 'is-empty' : ''}" href="/business/${p.slug}/" aria-label="${esc(p.title)} 상세 페이지로 이동">
  <div class="panel-media">${media}</div>
  <div class="panel-shade" aria-hidden="true"></div>
  <div class="panel-top">
    <span class="panel-no">${p.no}</span>
    <span class="panel-en">${p.en}</span>
  </div>
  <div class="panel-copy">
    <span class="panel-ko">${esc(p.title)}</span>
    <p class="panel-desc">${esc(p.desc)}</p>
    <span class="panel-more">VIEW MORE ${icon('arrowUpRight')}</span>
  </div>
</a>`;
};

export const hero = () => `
<section class="hero" id="hero" aria-label="ARP 행사 분야">
  <div class="collage">
    ${heroPanels.map(heroPanel).join('')}
    <div class="hero-emblem" aria-hidden="true">
      <div class="emblem-shape">
        ${logoMark('emblem-mark')}
        <span class="emblem-brand">ARP</span>
        <span class="emblem-sub">ALLROUND PLAN</span>
      </div>
      <span class="emblem-tag">We make events matter.</span>
    </div>
  </div>
  <div class="hero-strip">
    <div class="hero-strip-inner">
      <div class="hero-strip-copy">
        <span class="hero-strip-kicker">EVENT AGENCY · ALL ROUND</span>
        <p>기획부터 연출, 제작과 운영까지 행사의 모든 순간을 완성합니다.</p>
      </div>
      <div class="hero-strip-actions">
        <a class="btn btn-lime" href="/contact/">견적 문의 ${icon('arrowUpRight')}</a>
        <a class="btn btn-ghost-light" href="/pricing/">가격 안내 보기 ${icon('arrow')}</a>
      </div>
    </div>
  </div>
  <div class="hero-marquee" aria-label="ARP 서비스 분야">
    <div class="marquee-track">
      ${Array(2)
        .fill(
          ['기업행사', '축제 · 문화행사', '체육행사', '공연 · 콘서트', '전시 · 박람회', '기념식 · 공식행사', '송년회 · 시무식', '체육대회 · 워크숍']
            .map((t) => `<span class="marquee-item"><i></i>${t}</span>`)
            .join('')
        )
        .join('')}
    </div>
  </div>
</section>`;

export const statsBar = () => `
<section class="stats" aria-label="ARP 주요 지표">
  <div class="stats-inner">
    ${stats
      .map(
        (s, i) => `
      <div class="stat reveal" style="--delay:${i * 80}ms">
        <span class="stat-value"><b class="count" data-count="${s.value}">${s.value}</b>${s.suffix}</span>
        <span class="stat-unit">${s.unit}</span>
        <span class="stat-label">${s.label}</span>
      </div>`
      )
      .join('')}
    <p class="stats-note">SAMPLE DATA · 시안용 예시 수치</p>
  </div>
</section>`;

export const bizRow = (b) => `
<a class="biz-row reveal" href="/business/${b.slug}/" data-biz="${b.slug}">
  <span class="biz-row-no">${b.no}</span>
  <span class="biz-row-thumb">${
    b.image
      ? `<img src="${b.image}" alt="${esc(b.imageAlt)}" loading="lazy" decoding="async">`
      : `<span class="thumb-empty">${icon(b.slug === 'festival' ? 'festival' : b.slug === 'exhibition' ? 'exhibition' : 'ceremony')}</span>`
  }</span>
  <span class="biz-row-main">
    <span class="biz-row-en">${b.en}</span>
    <strong class="biz-row-title">${esc(b.title)}</strong>
    <span class="biz-row-desc">${esc(b.desc)}</span>
    <span class="biz-row-tags">${b.events.slice(0, 3).map((e) => `<i>${esc(e)}</i>`).join('')}</span>
  </span>
  <span class="biz-row-arrow">${icon('arrowUpRight')}</span>
</a>`;

export const pricingCard = (pkg, group, options = {}) => {
  const { featured = false, detailed = false, idPrefix = 'package' } = options;
  return `
<article class="price-card ${featured ? 'is-featured' : ''} ${detailed ? 'is-detailed' : ''} reveal" id="${idPrefix}-${group.id}-${pkg.no}">
  <div class="price-card-top">
    <span class="price-no">PACKAGE ${pkg.no}</span>
    ${pkg.badge ? `<span class="price-badge">${pkg.badge}</span>` : ''}
  </div>
  <div class="price-head">
    <span class="price-group">${esc(group.title)}</span>
    <h3 class="price-name">${esc(pkg.name)}</h3>
    <div class="price-value">${esc(pkg.price)}</div>
    <span class="price-meta">${esc(pkg.meta)}</span>
  </div>
  <ul class="price-features">
    ${pkg.features.map((f) => `<li>${icon('check')}${esc(f)}</li>`).join('')}
  </ul>
  <div class="price-actions">
    <a class="price-link" href="/pricing/?tab=${group.id}#package-${group.id}-${pkg.no}">구성 보기 ${icon('arrowUpRight')}</a>
    <a class="price-cta" href="/contact/?type=${group.id}&group=${encodeURIComponent(group.title)}&package=${encodeURIComponent('패키지 ' + pkg.no + ' ' + pkg.name)}&price=${encodeURIComponent(pkg.price)}">견적 문의 ${icon('arrow')}</a>
  </div>
</article>`;
};

export const pricingPreview = (groupIds = pricingGroups.map((g) => g.id)) => {
  const groups = pricingGroups.filter((g) => groupIds.includes(g.id));
  return groups
    .map(
      (g) => `
    <div class="price-group-block reveal">
      <div class="price-group-head">
        <div><span class="price-group-kicker">${esc(g.kicker)}</span><h3>${esc(g.title)}</h3></div>
        <span class="price-group-note">${esc(g.note)}</span>
      </div>
      <div class="price-grid">
        ${g.packages.map((p) => pricingCard(p, g, { featured: p.badge === '가장 많이 선택' || p.badge === '추천' })).join('')}
      </div>
    </div>`
    )
    .join('');
};

export const pricingTabbedBlock = ({ syncUrl = false, detailed = false, prefix = 'price' } = {}) => `
<div class="pricing-tabset" data-pricing-tabs data-sync-url="${syncUrl ? 'true' : 'false'}">
  <div class="price-tabs reveal" role="tablist" aria-label="가격 패키지 분류">
    ${pricingGroups
      .map(
        (g, i) => `
      <button class="price-tab ${i === 0 ? 'is-active' : ''}" type="button" role="tab" id="${prefix}-tab-${g.id}" data-tab-id="${g.id}" aria-selected="${i === 0}" aria-controls="${prefix}-panel-${g.id}" tabindex="${i === 0 ? '0' : '-1'}">
        <span>${esc(g.kicker)}</span><strong>${esc(g.title)}</strong>${icon('arrowUpRight')}
      </button>`
      )
      .join('')}
  </div>
  <div class="price-panels">
    ${pricingGroups
      .map(
        (g, i) => `
      <div class="price-panel ${i === 0 ? 'is-active' : ''}" role="tabpanel" id="${prefix}-panel-${g.id}" data-panel-id="${g.id}" aria-labelledby="${prefix}-tab-${g.id}" ${i === 0 ? '' : 'hidden'}>
        <div class="price-panel-intro">
          <p>${esc(g.desc)}</p>
          <span>${esc(g.note)}</span>
        </div>
        <div class="price-grid ${detailed ? 'price-grid--detailed' : ''}">
          ${g.packages.map((p) => pricingCard(p, g, { featured: p.badge === '가장 많이 선택' || p.badge === '추천', detailed, idPrefix: syncUrl ? 'package' : prefix })).join('')}
        </div>
      </div>`
      )
      .join('')}
  </div>
</div>`;

export const singleItemsStrip = () => `
<div class="single-items reveal">
  <div class="single-head">
    <span class="section-rule" aria-hidden="true"></span>
    <h3>단품 섭외 가능</h3>
  </div>
  <div class="single-grid">
    ${singleItems.map((s) => `<a href="/contact/?package=${encodeURIComponent('단품 ' + s.name)}" class="single-item"><span>${esc(s.name)}</span><strong>${esc(s.price)}</strong></a>`).join('')}
  </div>
  <a class="text-link" href="/contact/?package=단품%20섭외">단품 문의 ${icon('arrowUpRight')}</a>
</div>`;

export const postCard = (p, i) => `
<a class="post-card reveal" href="${p.url}" target="_blank" rel="noopener" style="--delay:${i * 60}ms">
  <span class="post-thumb"><img src="${p.image}" alt="" loading="lazy" decoding="async"><span class="post-arrow">${icon('arrowUpRight')}</span></span>
  <span class="post-meta"><span>${p.date}</span><span>NAVER BLOG</span></span>
  <strong class="post-title">${esc(p.title)}</strong>
</a>`;

export const testimonialCard = (t, i) => `
<article class="testimonial reveal" style="--delay:${i * 90}ms">
  <div class="testimonial-top">
    <span class="quote-mark">${icon('quote')}</span>
    <span class="testimonial-stars" aria-label="5점 만점">${Array(5).fill(icon('star')).join('')}</span>
  </div>
  <blockquote>${esc(t.quote)}</blockquote>
  <div class="testimonial-person">
    <span class="person-avatar">${t.initials}</span>
    <span class="person-info"><strong>${esc(t.name)}</strong><span>${esc(t.role)}</span></span>
    <span class="person-field">${esc(t.field)}</span>
  </div>
</article>`;

export const processMini = () => `
<div class="process-mini">
  ${processSteps
    .map(
      (s) => `
    <div class="process-mini-item reveal">
      <span class="mini-no">${s.no}</span>
      <span class="mini-line" aria-hidden="true"></span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.lead)}</p>
    </div>`
    )
    .join('')}
</div>`;

export const faqList = () => `
<div class="faq-list">
  ${faq
    .map(
      (f, i) => `
    <div class="faq-item reveal">
      <h3>
        <button class="faq-q" type="button" aria-expanded="false" aria-controls="faq-a-${i}" id="faq-q-${i}">
          <span class="faq-no">${String(i + 1).padStart(2, '0')}</span>
          <span>${esc(f.q)}</span>
          <span class="faq-icon">${icon('plus')}</span>
        </button>
      </h3>
      <div class="faq-a" id="faq-a-${i}" role="region" aria-labelledby="faq-q-${i}" hidden>
        <p>${esc(f.a)}</p>
      </div>
    </div>`
    )
    .join('')}
</div>`;

export const quickQuote = (cls = '') => `
<form class="quick-quote ${cls}" action="/contact/" method="get" data-quick-quote>
  <div class="quick-quote-head">
    <span class="section-rule" aria-hidden="true"></span>
    <strong>1분이면 충분합니다</strong>
  </div>
  <label class="quick-field">
    <span>행사 종류</span>
    <select name="type" aria-label="행사 종류">
      <option value="corporate">기업행사</option>
      <option value="festival">축제 · 문화행사</option>
      <option value="sports">체육행사 · 레크리에이션</option>
      <option value="concert">공연 · 콘서트</option>
      <option value="exhibition">전시 · 박람회</option>
      <option value="ceremony">기념식 · 공식행사</option>
      <option value="yearend">송년회 · 시무식</option>
      <option value="workshop">체육대회 · 워크숍</option>
    </select>
  </label>
  <label class="quick-field">
    <span>예상 인원</span>
    <select name="guests" aria-label="예상 인원">
      <option value="50명 이하">50명 이하</option>
      <option value="50~100명">50~100명</option>
      <option value="100~200명">100~200명</option>
      <option value="200~300명">200~300명</option>
      <option value="300명 이상">300명 이상</option>
    </select>
  </label>
  <button class="btn btn-dark quick-submit" type="submit">견적 문의하기 ${icon('arrow')}</button>
  <p class="quick-note">${site.response}</p>
</form>`;

export const ctaSection = () => `
<section class="cta-section" id="contact-cta">
  <div class="cta-bg" aria-hidden="true"><span>LET'S MAKE IT MATTER</span></div>
  <div class="cta-inner">
    <div class="cta-copy reveal">
      <span class="section-rule section-rule--light" aria-hidden="true"></span>
      <h2 class="display">완벽한 행사는<br><em>작은 대화</em>에서 시작됩니다</h2>
      <p>새로운 행사를 계획하고 계신가요?<br>ARP가 여러분의 기획이 되겠습니다.</p>
      <div class="cta-actions">
        <a class="btn btn-lime" href="/contact/">견적 문의 ${icon('arrowUpRight')}</a>
        <a class="btn btn-ghost-light" href="${site.kakao}" target="_blank" rel="noopener">${icon('kakao')} 카카오톡 문의</a>
        <a class="cta-phone" href="${site.phoneHref}">${site.phone}</a>
      </div>
    </div>
    ${quickQuote('reveal')}
  </div>
</section>`;

export const pageHero = ({ breadcrumb = [], en = '', title = '', desc = '', image = null, imageAlt = '', tone = 'photo', cta = true, note = '' }) => `
<section class="page-hero ${tone === 'empty' ? 'page-hero--empty' : ''}">
  <div class="page-hero-media">
    ${
      image
        ? `<img src="${image}" alt="${esc(imageAlt)}" loading="eager" decoding="async">`
        : `<div class="hero-placeholder" aria-hidden="true"><span class="empty-grid"></span><span class="empty-icon">${icon('spark')}</span></div>`
    }
  </div>
  <div class="page-hero-shade"></div>
  <div class="page-hero-inner">
    <nav class="breadcrumb" aria-label="현재 위치">
      <a href="/">홈</a>
      ${breadcrumb.map((b) => `<span aria-hidden="true">/</span>${b.href ? `<a href="${b.href}">${esc(b.label)}</a>` : `<span>${esc(b.label)}</span>`}`).join('')}
    </nav>
    <span class="section-rule section-rule--light" aria-hidden="true"></span>
    <h1 class="display">${title}</h1>
    <p class="page-hero-desc">${desc}</p>
    ${
      cta
        ? `<div class="page-hero-actions"><a class="btn btn-lime" href="/contact/">견적 문의 ${icon('arrowUpRight')}</a><a class="btn btn-ghost-light" href="/pricing/">가격 안내 보기 ${icon('arrow')}</a></div>`
        : ''
    }
    ${note ? `<span class="page-hero-note">${esc(note)}</span>` : ''}
  </div>
  <div class="page-hero-index" aria-hidden="true">${esc(en)}</div>
</section>`;

const orgJsonLd = () =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `${site.name} (${site.brand})`,
    legalName: site.name,
    founder: { '@type': 'Person', name: site.ceo },
    taxID: site.bizNo,
    alternateName: [site.brand, site.brandFull, site.name],
    sameAs: [site.blog, site.instagram, site.kakao].filter(Boolean),
    description: site.description,
    ...(site.url ? { url: site.url } : {}),
    email: site.email,
    telephone: site.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address,
      addressCountry: 'KR',
    },
  });

export const pageWrap = ({ title, description, path, body, pageClass = '', bodyAttrs = '', ogImage = '/assets/img/og.jpg', noindex = false }) => `<!doctype html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${esc(description)}" />
  ${noindex ? '<meta name="robots" content="noindex" />' : ''}
  <meta name="theme-color" content="#142D27" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="${ogImage}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml" />
  <link rel="preload" href="/assets/fonts/PretendardVariable.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="preload" href="/assets/fonts/ManropeVariable.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/assets/styles.css?v=17" />
  <script>document.documentElement.classList.add('js');</script>
  <script type="application/ld+json">${orgJsonLd()}</script>
</head>
<body data-page="${esc(pageClass)}" ${bodyAttrs}>
  <a class="skip-link" href="#main">본문 바로가기</a>
  ${header(path)}
  <main id="main">${body}</main>
  ${footer()}
  <script src="/assets/main.js?v=17" defer></script>
</body>
</html>`;
