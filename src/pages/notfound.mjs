import { icon, pageWrap } from '../components.mjs';

export const notFoundPage = () =>
  pageWrap({
    title: '페이지를 찾을 수 없습니다 | 올라운드플랜 ARP',
    description: '요청하신 페이지를 찾을 수 없습니다.',
    path: '/404',
    pageClass: 'notfound',
    noindex: true,
    body: `
<section class="page-hero page-hero--empty page-hero--compact notfound-hero">
  <div class="page-hero-media">
    <div class="hero-placeholder" aria-hidden="true">
      <span class="empty-grid"></span>
      <span class="empty-icon">${icon('spark')}</span>
    </div>
  </div>
  <div class="page-hero-shade"></div>
  <div class="page-hero-inner">
    <span class="section-rule section-rule--light" aria-hidden="true"></span>
    <h1 class="display">요청하신 페이지를<br>찾을 수 없습니다</h1>
    <p class="page-hero-desc">주소가 변경되었거나 삭제된 페이지입니다.<br>아래 메뉴에서 원하시는 페이지로 이동해 주세요.</p>
    <div class="page-hero-actions">
      <a class="btn btn-lime" href="/">홈으로 돌아가기 ${icon('arrowUpRight')}</a>
      <a class="btn btn-ghost-light" href="/contact/">견적 문의하기 ${icon('arrow')}</a>
    </div>
  </div>
</section>`,
  });
