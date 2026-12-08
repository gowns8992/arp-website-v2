import { site } from '../data.mjs';
import {
  icon,
  pageWrap,
  ctaSection,
  pricingTabbedBlock,
  singleItemsStrip,
  faqList,
} from '../components.mjs';

export const pricingPage = () =>
  pageWrap({
    title: '가격 안내 | 송년회 · 체육대회 · 기업행사 패키지 | ARP',
    description: '송년회·시무식, 체육대회·워크숍, 기업행사·시상식 패키지 가격을 공개합니다. 2026년 12월 기준 · VAT 별도.',
    path: '/pricing/',
    pageClass: 'pricing',
    body: `
<section class="pricing-hero">
  <div class="pricing-hero-inner">
    <nav class="breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span aria-hidden="true">/</span><span>가격 안내</span></nav>
    <span class="section-rule section-rule--light" aria-hidden="true"></span>
    <h1 class="display">가격 안내</h1>
    <p>행사 규모와 구성에 따라 달라지는 비용을 패키지로 정리했습니다.<br>상담 전에도 예산을 가늠할 수 있도록 모든 가격을 공개합니다.</p>
  </div>
  <div class="pricing-float" aria-hidden="true">
    <span>9 PACKAGES</span>
    <span>VAT 별도 · 2026.12</span>
    <span>전국 진행 가능</span>
  </div>
</section>

<section class="pricing-page-section">
  <div class="page-inner">
    ${pricingTabbedBlock({ syncUrl: true, detailed: true, prefix: 'pricing' })}
    <div class="pricing-note">
      <span>2026년 12월 기준 · VAT 별도 · 출장비 실비</span>
      <span>표시된 금액은 대표 구성이며, 행사 조건에 따라 조정될 수 있습니다.</span>
    </div>
    ${singleItemsStrip()}

    <div class="custom-quote reveal">
      <div>
        <span class="section-rule section-rule--light" aria-hidden="true"></span>
        <h2 style="margin-top:14px">어떤 구성이 맞을지<br>고민된다면</h2>
        <p>행사 일정과 규모, 예산만 알려주셔도 충분합니다.<br>목적에 맞는 구성을 함께 정리해 드립니다.</p>
        <div class="action-bar" style="margin-top:26px">
          <a class="action-primary" href="/contact/">맞춤 견적 문의 ${icon('arrowUpRight')}</a>
          <span class="action-sep" aria-hidden="true"></span>
          <a class="action-secondary" href="${site.kakao}" target="_blank" rel="noopener">${icon('kakao')} 카카오톡 문의</a>
        </div>
      </div>
      <div class="custom-steps">
        <div><span>01</span>행사 종류와 날짜</div>
        <div><span>02</span>장소와 예상 인원</div>
        <div><span>03</span>대략적인 예산 범위</div>
        <div><span>04</span>당일 견적서 발송</div>
      </div>
    </div>
  </div>
</section>

<section class="page-section page-section--paper">
  <div class="page-inner">
    <div class="faq-section" style="margin-top:0">
      <div class="faq-title">
        <span class="section-rule" aria-hidden="true"></span>
        <h2 class="display">자주 묻는 질문</h2>
        <p>가격과 진행 방식에 대해<br>가장 많이 받는 질문을 모았습니다.</p>
      </div>
      ${faqList()}
    </div>
  </div>
</section>

${ctaSection()}`,
  });
