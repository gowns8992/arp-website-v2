import { processSteps, capabilities, site } from '../data.mjs';
import { esc, icon, pageHero, pageWrap, ctaSection, sectionHead } from '../components.mjs';

export const processPage = () =>
  pageWrap({
    title: '진행 과정 | 상담부터 사후 관리까지 | ARP',
    description: '문의, 상담, 견적, 계약, 진행과 사후 관리까지. ARP가 행사를 진행하는 다섯 단계를 안내합니다.',
    path: '/process/',
    pageClass: 'process',
    body: `${pageHero({
      breadcrumb: [{ label: '진행 과정' }],
      en: 'HOW WE WORK',
      title: '상담부터 사후 관리까지<br>다섯 단계',
      desc: '복잡한 행사 준비를 다섯 단계로 정리했습니다. 지금 어디까지 준비되었든, 남은 과정은 ARP가 함께합니다.',
      image: '/assets/img/photos/sports-tug.jpg',
      imageAlt: '운동장에서 줄다리기 프로그램을 진행하는 현장',
      note: 'ARP 현장 기록',
    })}

<section class="process-page-section">
  <div class="page-inner process-page-layout">
    <div class="process-page-left reveal">
      <span class="eyebrow"><i>01</i>PROCESS</span>
      <h2 class="display" style="margin-top:14px">한 단계씩, 함께</h2>
      <p>행사 준비는 혼자 감당하기 어렵습니다. 문의부터 사후 관리까지, 각 단계에서 필요한 일을 함께 확인합니다.</p>
      <div class="process-summary-card">
        <span class="process-summary-title">ARP 진행 핵심 기준</span>
        <dl class="process-summary-list">
          <div><dt>상담 응답</dt><dd>1시간 이내 담당자 연락</dd></div>
          <div><dt>견적 발송</dt><dd>상담 당일 견적서 발송</dd></div>
          <div><dt>일정 확정</dt><dd>계약금 30% 입금 시 확정</dd></div>
          <div><dt>사전 준비</dt><dd>행사 7일 전 큐시트 확정</dd></div>
          <div><dt>사후 관리</dt><dd>현장 사진 공유 · 만족도 확인</dd></div>
        </dl>
        <div class="process-side-actions">
          <a class="btn btn-dark" href="/contact/">1단계 문의하기 ${icon('arrow')}</a>
          <a class="btn btn-line" href="${site.kakao}" target="_blank" rel="noopener">${icon('kakao')} 카카오톡 문의</a>
        </div>
      </div>
      <figure class="process-side-photo">
        <img src="/assets/img/photos/production-setup.jpg" alt="행사 사전 음향 및 무대 설치 현장" loading="lazy" decoding="async">
        <figcaption>사전 미팅 · 큐시트 기반 현장 운영</figcaption>
      </figure>
    </div>
    <div class="process-page-steps">
      ${processSteps
        .map(
          (s) => `
        <div class="process-page-step reveal">
          <span class="step-big">${s.no}</span>
          <div>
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
</section>

<section class="page-section page-section--paper">
  <div class="page-inner">
    ${sectionHead({
      index: '02',
      eyebrow: 'ONE TEAM',
      title: '한 팀으로 끝까지',
      desc: '기획 · 연출 · 제작 · 운영을 하나의 흐름으로 관리합니다. 여러 업체를 따로 챙길 필요가 없습니다.',
    })}
    <div class="cap-grid">
      ${capabilities
        .map(
          (c) => `
        <div class="cap-card reveal">
          <span>${c.no}</span>
          <h3>${esc(c.title)}</h3>
          <p>${esc(c.desc)}</p>
        </div>`
        )
        .join('')}
    </div>
    <div class="portfolio-notice reveal" style="margin-top:26px">
      ${icon('spark')}
      <span><b>행사 7일 전 큐시트 확정</b> — 진행 순서와 세부 내용을 사전에 맞춘 뒤 현장에 들어갑니다. 계약금 30% 입금 시 행사 날짜가 확정되며, 취소·환불 규정은 가격 안내 페이지의 FAQ에서 확인할 수 있습니다.</span>
    </div>
  </div>
</section>

${ctaSection()}`,
  });
