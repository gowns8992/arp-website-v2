import { site, faq } from '../data.mjs';
import { esc, icon, pageHero, pageWrap, faqList } from '../components.mjs';

export const contactPage = () =>
  pageWrap({
    title: '견적 문의 | 행사 상담 · 견적서 당일 발송 | ARP',
    description: '행사 종류와 날짜, 장소, 예상 인원을 알려주시면 1시간 이내에 담당자가 연락드립니다. 홈페이지, 전화, 카카오톡으로 문의하세요.',
    path: '/contact/',
    pageClass: 'contact',
    body: `${pageHero({
      breadcrumb: [{ label: '문의' }],
      en: 'CONTACT',
      title: '맞춤 행사 계획을 제안합니다',
      desc: '행사 유형과 일정, 규모만 알려주시면 확인 후 담당자가 연락드립니다.',
      image: '/assets/img/photos/sports-field.jpg',
      imageAlt: '운동장에서 진행된 학교 체육대회 전경',
      cta: false,
      note: site.response,
    })}

<section class="contact-page-section">
  <div class="contact-layout">
    <aside class="contact-side reveal">
      <span class="section-rule" aria-hidden="true"></span>
      <h2 class="display">어떤 행사를 준비하시나요?</h2>
      <p>전화, 이메일, 카카오톡 중 편한 방법으로 문의해 주세요.<br>남겨주신 내용은 상담 목적으로만 사용합니다.</p>
      <div class="contact-info-list">
        <div class="contact-info-item">${icon('phone')}<div><span>PHONE</span><a href="${site.phoneHref}">${site.phone}</a></div></div>
        <div class="contact-info-item">${icon('mail')}<div><span>EMAIL</span><a href="mailto:${site.email}">${site.email}</a></div></div>
        <div class="contact-info-item">${icon('map')}<div><span>ADDRESS</span><a href="${site.map}" target="_blank" rel="noopener">${site.address}</a></div></div>
        <div class="contact-info-item">${icon('clock')}<div><span>HOURS</span><strong>${site.hours}</strong></div></div>
      </div>
      <div class="contact-social-list">
        <a href="${site.kakao}" target="_blank" rel="noopener"><span>${icon('kakao')} 카카오톡</span><span>바로 상담 ${icon('arrowUpRight')}</span></a>
        <a href="${site.blog}" target="_blank" rel="noopener"><span>${icon('blog')} 네이버 블로그</span><span>현장 이야기 ${icon('arrowUpRight')}</span></a>
        <a href="${site.instagram}" target="_blank" rel="noopener"><span>${icon('instagram')} 인스타그램</span><span>현장 사진 ${icon('arrowUpRight')}</span></a>
      </div>
    </aside>

    <div class="contact-form-card reveal">
      <div class="form-head">
        <div>
          <span class="section-rule" aria-hidden="true"></span>
          <h3 style="margin-top:12px">견적 문의</h3>
        </div>
        <p><em style="color:var(--orange)">*</em> 표시는 필수 항목입니다.<br>상담 후 당일 견적서를 보내드립니다.</p>
      </div>

      <form class="quote-form" data-quote-form data-endpoint="" data-email="${site.email}" data-phone="${site.phone}" novalidate>
        <div class="picked" hidden>
          <span class="picked-label">선택한 구성</span>
          <span class="picked-value"></span>
          <button class="picked-clear" type="button" aria-label="선택한 구성 지우기">${icon('close')}</button>
        </div>
        <input type="hidden" name="group" value="">
        <input type="hidden" name="package" value="">
        <input type="hidden" name="price" value="">

        <div class="form-grid">
          <label><span class="label-text">회사명 / 단체명 <em>*</em></span>
            <input type="text" name="company" required autocomplete="organization" placeholder="예: 올라운드플랜">
            <span class="field-error"></span>
          </label>
          <label><span class="label-text">담당자명 <em>*</em></span>
            <input type="text" name="name" required autocomplete="name" placeholder="예: 홍길동">
            <span class="field-error"></span>
          </label>
          <label><span class="label-text">연락처 <em>*</em></span>
            <input type="tel" name="phone" required autocomplete="tel" placeholder="010-0000-0000">
            <span class="field-error"></span>
          </label>
          <label><span class="label-text">이메일 <em>*</em></span>
            <input type="email" name="email" required autocomplete="email" placeholder="name@company.com">
            <span class="field-error"></span>
          </label>
          <label><span class="label-text">행사 유형 <em>*</em></span>
            <select name="type" required>
              <option value="">선택해 주세요</option>
              <option value="corporate">기업행사</option>
              <option value="festival">축제 · 문화행사</option>
              <option value="sports">체육행사 · 레크리에이션</option>
              <option value="concert">공연 · 콘서트</option>
              <option value="exhibition">전시 · 박람회</option>
              <option value="ceremony">기념식 · 공식행사</option>
              <option value="yearend">송년회 · 시무식</option>
              <option value="workshop">체육대회 · 워크숍</option>
              <option value="etc">기타 행사</option>
            </select>
            <span class="field-error"></span>
          </label>
          <div class="date-cell">
            <label>희망 행사일
              <input type="date" name="date">
              <span class="field-error"></span>
            </label>
            <label class="check"><input type="checkbox" name="dateTbd" value="날짜 미정"> 날짜 미정</label>
          </div>
          <label>행사 장소
            <input type="text" name="venue" placeholder="예: 인천 송도 컨벤시아">
            <span class="field-error"></span>
          </label>
          <label>예상 참여 인원
            <select name="guests">
              <option value="">선택해 주세요</option>
              <option value="50명 이하">50명 이하</option>
              <option value="50~100명">50~100명</option>
              <option value="100~200명">100~200명</option>
              <option value="200~300명">200~300명</option>
              <option value="300명 이상">300명 이상</option>
              <option value="미정">미정</option>
            </select>
            <span class="field-error"></span>
          </label>
          <label>예상 예산
            <select name="budget">
              <option value="">선택해 주세요</option>
              <option value="300만원 미만">300만원 미만</option>
              <option value="300~500만원">300~500만원</option>
              <option value="500~1,000만원">500~1,000만원</option>
              <option value="1,000~3,000만원">1,000~3,000만원</option>
              <option value="3,000만원 이상">3,000만원 이상</option>
              <option value="미정 / 상담 후 결정">미정 / 상담 후 결정</option>
            </select>
            <span class="field-error"></span>
          </label>
          <label class="file-field"><span class="label-text">첨부파일 <small>(선택 · 10MB 이하 · PDF, PPT, DOC, HWP, XLS, 이미지, ZIP)</small></span>
            <input type="file" name="file" accept=".pdf,.ppt,.pptx,.doc,.docx,.hwp,.hwpx,.xls,.xlsx,.jpg,.jpeg,.png,.zip">
            <span class="field-error"></span>
          </label>
          <label class="wide"><span class="label-text">문의 내용 <em>*</em></span>
            <textarea name="message" required placeholder="행사 목적, 참석 대상, 원하시는 분위기 등 알려주시면 더 정확한 제안이 가능합니다."></textarea>
            <span class="field-error"></span>
          </label>
          <fieldset class="reply wide">
            <legend>답변 받을 방법 <small>(선택 · 여러 개 선택 가능)</small></legend>
            <label><input type="checkbox" name="reply" value="전화" checked> 전화</label>
            <label><input type="checkbox" name="reply" value="이메일"> 이메일</label>
            <label><input type="checkbox" name="reply" value="카카오톡"> 카카오톡</label>
          </fieldset>
          <div class="consent wide">
            <details>
              <summary>개인정보 수집 · 이용 안내 (필수)</summary>
              <dl>
                <dt>목적</dt><dd>행사 문의 접수 및 상담</dd>
                <dt>필수 항목</dt><dd>회사명, 담당자명, 연락처, 이메일, 행사 유형, 문의 내용</dd>
                <dt>선택 항목</dt><dd>행사 정보(희망일, 장소, 인원, 예산, 답변 받을 방법), 첨부파일</dd>
                <dt>보유 기간</dt><dd>문의 처리 완료 후 1년</dd>
              </dl>
              <p style="margin-top:8px">동의를 거부할 수 있으나, 거부하면 문의 접수가 제한됩니다. <a href="/privacy/" style="text-decoration:underline">전문 보기</a></p>
            </details>
            <label class="agree"><input type="checkbox" name="agree" required> <span>개인정보 수집 · 이용에 동의합니다. <em style="color:var(--orange)">*</em></span><span class="field-error"></span></label>
          </div>
          <div class="form-trap" aria-hidden="true">
            <label>웹사이트<input type="text" name="website" tabindex="-1" autocomplete="off"></label>
          </div>
          <div class="wide">
            <p class="form-status" role="status" aria-live="polite"></p>
            <button class="btn btn-dark submit" type="submit">문의 접수하기 ${icon('arrowUpRight')}</button>
          </div>
        </div>
      </form>

      <div class="form-done" role="status">
        <div class="done-icon">${icon('check')}</div>
        <p class="done-id" hidden></p>
        <h3>문의가 접수되었습니다.</h3>
        <p>남겨주신 내용을 확인한 뒤 담당자가 연락드립니다.<br>급한 문의는 ${site.phone} 또는 카카오톡으로 연락해 주세요.</p>
        <div class="done-actions">
          <a class="btn btn-dark" href="/">홈으로</a>
          <a class="btn btn-line" href="/portfolio/">포트폴리오 보기</a>
        </div>
      </div>
    </div>
  </div>

  <div class="page-inner">
    <div class="faq-section">
      <div class="faq-title">
        <span class="section-rule" aria-hidden="true"></span>
        <h2 class="display">자주 묻는 질문</h2>
        <p>상담 전에 가장 많이 받는 질문을 모았습니다.<br>더 궁금한 점은 카카오톡으로 문의해 주세요.</p>
      </div>
      ${faqList()}
    </div>
  </div>
</section>`,
  });
