import { site } from '../data.mjs';
import { pageWrap } from '../components.mjs';

export const privacyPage = () =>
  pageWrap({
    title: '개인정보 처리방침 | 올라운드플랜 ARP',
    description: '올라운드플랜(ARP)의 개인정보 수집 항목, 이용 목적, 보유 기간 및 이용자 권리를 안내합니다.',
    path: '/privacy/',
    pageClass: 'privacy',
    body: `
<section class="page-hero page-hero--empty page-hero--compact">
  <div class="page-hero-media"><div class="hero-placeholder" aria-hidden="true"><span class="empty-grid"></span><span class="empty-icon">${'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>'}</span></div></div>
  <div class="page-hero-shade"></div>
  <div class="page-hero-inner">
    <nav class="breadcrumb" aria-label="현재 위치"><a href="/">홈</a><span aria-hidden="true">/</span><span>문의</span><span aria-hidden="true">/</span><span>개인정보 처리방침</span></nav>
    <span class="section-rule section-rule--light" aria-hidden="true"></span>
    <h1 class="display" style="font-size:clamp(40px,5.4vw,80px)">개인정보 처리방침</h1>
    <p class="page-hero-desc">올라운드플랜(이하 "회사")은 이용자의 개인정보를 중요하게 생각하며, 관련 법령을 준수합니다.</p>
  </div>
</section>

<section class="privacy-section">
  <div class="privacy-content">
    <div class="privacy-intro">
      <p>본 방침은 올라운드플랜(ARP)이 행사 문의 접수 및 상담 과정에서 수집하는 개인정보의 처리 방법을 안내합니다. 시행일과 일부 담당자 정보는 클라이언트 확인 후 확정됩니다.</p>
    </div>

    <h2>1. 수집하는 개인정보 항목</h2>
    <p>올라운드플랜(이하 "회사")은 행사 문의 접수를 위해 아래 정보를 수집합니다.</p>
    <ul>
      <li><strong>필수:</strong> 회사명(단체명), 담당자명, 연락처, 이메일, 행사 유형, 문의 내용</li>
      <li><strong>선택:</strong> 희망 행사일, 행사 장소, 예상 참여 인원, 예상 예산, 답변 받을 방법, 첨부파일</li>
    </ul>

    <h2>2. 개인정보의 수집 및 이용 목적</h2>
    <p>행사 문의 내용 확인, 상담 및 견적 안내, 문의에 대한 회신을 위해 이용합니다. 수집한 정보는 위 목적 외의 용도로 이용하지 않습니다.</p>

    <h2>3. 개인정보의 보유 및 이용 기간</h2>
    <p>문의 처리 완료 후 1년이 지나면 지체 없이 파기합니다. 다만 관계 법령에 따라 보존할 필요가 있는 경우 해당 기간 동안 보관합니다.</p>

    <h2>4. 개인정보의 파기 절차 및 방법</h2>
    <p>보유 기간이 지난 개인정보는 지체 없이 파기합니다. 전자적 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하거나 소각합니다.</p>

    <h2>5. 개인정보의 제3자 제공</h2>
    <p>회사는 이용자의 동의 없이 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 특별한 규정이 있는 경우는 예외로 합니다.</p>

    <h2>6. 개인정보 처리의 위탁</h2>
    <p>회사는 문의 내용의 저장 및 알림을 위해 Google LLC의 Google Workspace(스프레드시트 · 드라이브 · 메일) 서비스를 이용합니다.</p>

    <h2>7. 이용자의 권리와 행사 방법</h2>
    <p>이용자는 언제든지 자신의 개인정보에 대한 열람, 정정, 삭제, 처리 정지를 요청할 수 있으며, 아래 개인정보 보호책임자에게 연락하시면 지체 없이 조치합니다.</p>

    <h2>8. 개인정보 보호책임자</h2>
    <ul>
      <li>책임자: (담당자 지정 후 기재)</li>
      <li>연락처: <a href="mailto:${site.email}" style="text-decoration:underline">${site.email}</a> / <a href="${site.phoneHref}" style="text-decoration:underline">${site.phone}</a></li>
    </ul>

    <h2>9. 개인정보 처리방침의 변경</h2>
    <p>이 개인정보 처리방침은 (시행일 기재 예정)부터 적용됩니다. 내용이 바뀌면 홈페이지에 공지합니다.</p>

    <p class="privacy-note">클라이언트 확인 필요: 개인정보 보호책임자 성명·직책, 시행일, 실제 개인정보 저장·처리 위탁 서비스(현재 Google Workspace로 기재되어 있으나 실제 사용 여부 확인 필요), 문의 접수 서버·이메일 수신 방식.</p>
    <p class="privacy-meta">공고일: 2026.12.07 · 버전: 시안 v1.0 · 문의: <a href="mailto:${site.email}">${site.email}</a></p>
  </div>
</section>`,
  });
