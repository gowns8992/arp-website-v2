import { site, strengths, capabilities } from '../data.mjs';
import { esc, icon, logoMark, pageHero, pageWrap, ctaSection, sectionHead } from '../components.mjs';

export const aboutPage = () =>
  pageWrap({
    title: '회사소개 | 올라운드플랜 ARP 행사기획 · 행사대행',
    description: 'ARP(ALLROUND PLAN)는 행사의 기획부터 연출, 제작과 운영까지 한 팀으로 함께하는 행사대행 · 행사기획 전문 팀입니다.',
    path: '/about/',
    pageClass: 'about',
    body: `${pageHero({
      breadcrumb: [{ label: '회사소개' }],
      en: 'ABOUT ARP',
      title: '기획부터 연출,<br>제작과 운영까지',
      desc: '행사의 모든 순간을 함께하는 팀, ARP입니다. 행사의 목적을 먼저 이해하고 현장의 마지막 순간까지 책임집니다.',
      image: '/assets/img/photos/production-setup.jpg',
      imageAlt: '행사장에 설치된 음향과 무대 장비',
      note: 'ARP 현장 기록',
    })}

<section class="page-section page-section--white">
  <div class="page-inner split-intro split-intro--about">
    <div class="about-identity reveal">
      <span class="section-rule" aria-hidden="true"></span>
      <h2 class="split-title" style="margin-top:14px">ALLROUND PLAN</h2>
      <div class="about-brand-panel">
        <span class="empty-grid" aria-hidden="true"></span>
        <div class="about-brand-head">
          ${logoMark('about-brand-mark')}
          <div>
            <strong>ARP</strong>
            <span>올라운드플랜</span>
          </div>
        </div>
        <div class="about-brand-foot">
          <span>기획</span><i></i><span>연출</span><i></i><span>제작</span><i></i><span>운영</span>
        </div>
      </div>
    </div>
    <div>
      <div class="split-copy reveal">
        <p><strong>ARP(ALLROUND PLAN)</strong>는 기획부터 연출, 제작과 운영까지 한 팀으로 함께하는 행사대행 전문 팀입니다.</p>
        <p>기업행사부터 축제, 체육행사, 공연, 전시, 공식행사까지. 행사의 목적에 맞는 방법을 찾고 현장의 마지막 순간까지 책임집니다.</p>
        <p>여러 업체를 따로 챙기지 않도록 <em>기획 · 연출 · 제작 · 운영</em>을 하나의 흐름으로 관리합니다.</p>
      </div>
      <div class="value-grid reveal">
        <div class="value-item"><span>COMPANY</span><h3>상호</h3><p>올라운드플랜 (ALLROUND PLAN · ARP)</p></div>
        <div class="value-item"><span>CEO</span><h3>대표</h3><p>${site.ceo}</p></div>
        <div class="value-item"><span>BUSINESS</span><h3>사업분야</h3><p>행사 기획 · 연출 · 제작 · 운영</p></div>
        <div class="value-item"><span>BIZ NO.</span><h3>사업자등록번호</h3><p>${site.bizNo}</p></div>
        <div class="value-item"><span>ADDRESS</span><h3>주소</h3><p>${site.address}</p></div>
        <div class="value-item"><span>CONTACT</span><h3>연락처</h3><p><a href="${site.phoneHref}">${site.phone}</a> · <a href="mailto:${site.email}">${site.email}</a></p></div>
      </div>
    </div>
  </div>
</section>

<section class="page-section page-section--deep">
  <div class="page-inner about-layout">
    <div class="about-left reveal">
      <span class="section-rule section-rule--light" aria-hidden="true"></span>
      <h2 class="display" style="margin-top:18px">기억에 남는<br>경험을 만듭니다</h2>
      <p>좋은 행사는 끝난 뒤에도 이야기가 남습니다. ARP는 행사를 치르는 데서 그치지 않고, 사람과 브랜드가 오래 기억할 경험을 만듭니다.</p>
      <figure class="about-image">
        <img src="/assets/img/photos/sports-field.jpg" alt="운동장에서 진행된 학교 체육대회 전경" loading="lazy" decoding="async">
      </figure>
    </div>
    <div class="about-right">
      <div class="split-copy reveal" style="color:var(--muted-light)">
        <p><strong style="color:var(--paper)">ARP라는 이름에는 행사의 처음부터 끝까지, 모든 방향을 빈틈없이 계획한다는 뜻을 담았습니다.</strong></p>
        <p>행사는 수많은 준비가 맞물려 완성되는 시간입니다. 프로그램, 공간, 무대와 음향을 행사의 목적에서부터 다시 정리합니다.</p>
        <p>정해진 패키지보다 현장에 맞는 구성을 우선합니다. 행사 후에는 현장 사진을 공유하고 결과를 돌아보며 다음 행사를 위한 기록을 남깁니다.</p>
      </div>
      <div class="strength-list" style="margin-top:12px">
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
    </div>
  </div>
</section>

<section class="page-section page-section--white">
  <div class="page-inner">
    ${sectionHead({
      index: '03',
      eyebrow: 'HOW WE THINK',
      title: '한 팀으로, 하나의 흐름으로',
      desc: '기획 · 연출 · 제작 · 운영. 다섯 가지 역할을 하나의 흐름으로 묶습니다.',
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
  </div>
</section>

<section class="page-section page-section--paper">
  <div class="page-inner">
    <div class="custom-quote reveal">
      <div>
        <span class="section-rule section-rule--light" aria-hidden="true"></span>
        <h2 style="margin-top:14px">오시는 길</h2>
        <p>방문 상담은 사전 예약 후 이용해 주세요. 현장이나 온라인 미팅으로도 상담할 수 있습니다.</p>
        <div class="action-bar" style="margin-top:26px">
          <a class="action-primary" href="${site.map}" target="_blank" rel="noopener">네이버 지도에서 보기 ${icon('arrowUpRight')}</a>
          <span class="action-sep" aria-hidden="true"></span>
          <a class="action-secondary" href="${site.kakao}" target="_blank" rel="noopener">${icon('kakao')} 카카오톡 문의</a>
        </div>
      </div>
      <div class="custom-steps">
        <div><span>ADDRESS</span>${site.address}</div>
        <div><span>PHONE</span><a href="${site.phoneHref}">${site.phone}</a></div>
        <div><span>EMAIL</span><a href="mailto:${site.email}">${site.email}</a></div>
        <div><span>HOURS</span>${site.hours}</div>
      </div>
    </div>
  </div>
</section>

${ctaSection()}`,
  });
