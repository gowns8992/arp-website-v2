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
      <div style="margin-top:26px;display:grid;gap:10px">
        <a class="btn btn-dark" href="/contact/" style="justify-self:start">1단계 문의하기 ${icon('arrow')}</a>
        <a class="text-link" href="${site.kakao}" target="_blank" rel="noopener" style="font-size:12px">카카오톡으로 바로 상담 ${icon('arrowUpRight')}</a>
      </div>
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
