/* =========================================================
   ARP — ALLROUND PLAN
   Header / navigation / reveal / tabs / accordion / form
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };

  /* ---------- Header state & Back-to-top visibility ---------- */
  var header = $('#siteHeader');
  var topBtn = $('.quick-top');
  var ticking = false;

  function updateScrollUI() {
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (topBtn) topBtn.classList.toggle('is-shown', y > window.innerHeight * 0.55);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(updateScrollUI); ticking = true; }
  }, { passive: true });
  updateScrollUI();

  if (topBtn) {
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Desktop mega menu ---------- */
  var megaItem = $('.nav-item--mega');
  var megaToggle = $('.mega-toggle');

  function closeMega() {
    if (!megaItem) return;
    megaItem.classList.remove('is-open');
    if (megaToggle) megaToggle.setAttribute('aria-expanded', 'false');
  }
  if (megaToggle) {
    megaToggle.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var open = megaItem.classList.toggle('is-open');
      megaToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.addEventListener('click', function (e) {
    if (megaItem && !megaItem.contains(e.target)) closeMega();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMega(); closeMobile(); }
  });
  if (megaItem) {
    megaItem.addEventListener('mouseleave', closeMega);
    megaItem.addEventListener('focusout', function (e) {
      if (!megaItem.contains(e.relatedTarget)) closeMega();
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = $('.menu-toggle');
  var mobileMenu = $('#mobileMenu');
  var menuClose = $('.menu-close');
  var accordionToggle = $('.mobile-accordion-toggle');
  var accordionPanel = $('.mobile-accordion-panel');
  var scrollLock = 0;

  function openMobile() {
    if (!mobileMenu) return;
    scrollLock = window.scrollY;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.add('menu-open');
    document.body.style.top = -scrollLock + 'px';
    if (menuToggle) { menuToggle.setAttribute('aria-expanded', 'true'); menuToggle.setAttribute('aria-label', '메뉴 닫기'); }
    if (menuClose) menuClose.focus();
  }
  function closeMobile() {
    if (!mobileMenu || !mobileMenu.classList.contains('is-open')) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    document.body.style.top = '';
    window.scrollTo(0, scrollLock);
    if (menuToggle) { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', '메뉴 열기'); menuToggle.focus(); }
  }
  if (menuToggle) menuToggle.addEventListener('click', openMobile);
  if (menuClose) menuClose.addEventListener('click', closeMobile);
  if (accordionToggle) {
    accordionToggle.addEventListener('click', function () {
      var open = accordionPanel.classList.toggle('is-open');
      accordionToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024) closeMobile();
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var delay = el.style.getPropertyValue('--delay') || '0ms';
          el.style.transitionDelay = delay;
          el.classList.add('is-visible');
          io.unobserve(el);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Count up ---------- */
  function animateCount(el) {
    var target = parseFloat(el.dataset.count || '0');
    if (reduceMotion || !target) { el.textContent = target; return; }
    var start = performance.now();
    var dur = 1200;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = $$('.count');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  }

  /* ---------- Pricing tabs (supports multiple tabsets cleanly) ---------- */
  $$('[data-pricing-tabs]').forEach(function (root) {
    var tabs = $$('.price-tab', root);
    var panels = $$('.price-panel', root);
    var syncUrl = root.getAttribute('data-sync-url') === 'true';

    function activateTab(id, updateUrl) {
      var tab = tabs.filter(function (t) { return t.dataset.tabId === id; })[0];
      if (!tab) return;
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach(function (p) {
        var on = p.dataset.panelId === id;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
        if (on) {
          $$('.reveal', p).forEach(function (card) { card.classList.add('is-visible'); });
        }
      });
      if (syncUrl && updateUrl && history.replaceState) {
        var url = new URL(window.location.href);
        url.searchParams.set('tab', id);
        history.replaceState(null, '', url.pathname + '?' + url.searchParams.toString() + url.hash);
      }
    }

    if (!tabs.length) return;
    var initial = syncUrl ? new URLSearchParams(window.location.search).get('tab') : null;
    if (initial && tabs.some(function (t) { return t.dataset.tabId === initial; })) {
      activateTab(initial, false);
    } else {
      activateTab(tabs[0].dataset.tabId, false);
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        activateTab(tab.dataset.tabId, true);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') next = 0;
        if (e.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          tabs[next].focus();
          activateTab(tabs[next].dataset.tabId, true);
        }
      });
    });
    if (syncUrl && window.location.hash) {
      var hashTarget = document.querySelector(window.location.hash);
      if (hashTarget) {
        window.setTimeout(function () {
          hashTarget.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        }, 120);
      }
    }
  });

  /* ---------- Price card click selection ---------- */
  $$('.price-card').forEach(function (card) {
    card.setAttribute('tabindex', '0');
    var selectCard = function () {
      var grid = card.closest('.price-grid');
      var already = card.classList.contains('is-selected');
      if (grid) {
        $$('.price-card', grid).forEach(function (c) {
          c.classList.remove('is-selected');
          c.removeAttribute('aria-current');
        });
      }
      if (!already) {
        card.classList.add('is-selected');
        card.setAttribute('aria-current', 'true');
      }
    };
    card.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) return;
      selectCard();
    });
    card.addEventListener('keydown', function (e) {
      if (e.target === card && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        selectCard();
      }
    });
  });

  /* ---------- FAQ accordion ---------- */
  $$('.faq-q').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      var group = btn.closest('.faq-list');
      if (group) {
        $$('.faq-q', group).forEach(function (other) {
          if (other !== btn) {
            other.setAttribute('aria-expanded', 'false');
            var op = document.getElementById(other.getAttribute('aria-controls'));
            if (op) op.hidden = true;
          }
        });
      }
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.hidden = open;
    });
  });

  /* ---------- Business preview swap ---------- */
  var bizRows = $$('[data-biz]');
  var bizList = $('.biz-list');
  var previewFrame = $('.biz-preview-frame');
  if (bizRows.length && previewFrame) {
    var previewCaption = $('[data-preview-caption]');
    var previewCount = $('[data-preview-count]');
    var clearActiveRows = function () {
      bizRows.forEach(function (r) { r.classList.remove('is-active'); });
    };
    var activatePreview = function (slug, markRow) {
      if (markRow) {
        bizRows.forEach(function (r) {
          r.classList.toggle('is-active', r.getAttribute('data-biz') === slug);
        });
      }
      $$('[data-preview]', previewFrame).forEach(function (el) {
        var on = el.getAttribute('data-preview') === slug;
        el.classList.toggle('is-active', on);
      });
      var row = bizRows.filter(function (r) { return r.getAttribute('data-biz') === slug; })[0];
      if (row && previewCaption) {
        var title = $('.biz-row-title', row);
        var no = $('.biz-row-no', row);
        previewCaption.textContent = title ? title.textContent : '';
        if (previewCount && no) previewCount.textContent = 'FIELD ' + no.textContent + ' / 06';
      }
    };
    bizRows.forEach(function (row) {
      var slug = row.getAttribute('data-biz');
      row.addEventListener('mouseenter', function () { activatePreview(slug, true); });
      row.addEventListener('focus', function () { activatePreview(slug, true); });
      row.addEventListener('pointerdown', function () { activatePreview(slug, true); });
    });
    if (bizList) {
      bizList.addEventListener('mouseleave', clearActiveRows);
      bizList.addEventListener('focusout', function (e) {
        if (!bizList.contains(e.relatedTarget)) clearActiveRows();
      });
    }
  }

  /* ---------- Process progress line ---------- */
  var timeline = $('.process-timeline');
  if (timeline) {
    var steps = $$('.process-step', timeline);
    var updateProgress = function () {
      var dots = steps.map(function (s) { return $('.step-no', s); }).filter(Boolean);
      if (dots.length < 2) return;
      var firstRect = dots[0].getBoundingClientRect();
      var lastRect = dots[dots.length - 1].getBoundingClientRect();
      var lineStart = firstRect.top + firstRect.height / 2;
      var lineMax = Math.max(lastRect.top + lastRect.height / 2 - lineStart, 1);
      timeline.style.setProperty('--track-h', lineMax + 'px');
      var vh = window.innerHeight;
      var passed = Math.min(Math.max(vh * 0.58 - lineStart, 0), lineMax);
      timeline.style.setProperty('--progress', passed + 'px');
      steps.forEach(function (step, idx) {
        var dot = dots[idx];
        if (!dot) return;
        var dotCenter = dot.getBoundingClientRect().top + dot.offsetHeight / 2;
        step.classList.toggle('is-reached', dotCenter <= lineStart + passed + 4);
      });
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  /* ---------- Portfolio filter ---------- */
  var filterBtns = $$('.filter-btn');
  if (filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.dataset.filter;
        filterBtns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        $$('[data-work]').forEach(function (card) {
          var show = filter === 'all' || card.dataset.work === filter;
          card.hidden = !show;
          if (show) card.classList.add('is-visible');
        });
      });
    });
  }

  /* ---------- Custom styled dropdown for all <select> ---------- */
  var ddUid = 0;
  function enhanceSelect(select) {
    if (!select || select.dataset.ddReady) return;
    select.dataset.ddReady = '1';
    ddUid += 1;
    var uid = ddUid;
    var wrap = document.createElement('div');
    wrap.className = 'dd';
    wrap.innerHTML =
      '<button type="button" class="dd-btn" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="dd-list-' + uid + '">' +
        '<span class="dd-value"></span>' +
        '<svg class="dd-caret" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' +
      '</button>' +
      '<ul class="dd-list" id="dd-list-' + uid + '" role="listbox"></ul>';

    select.parentNode.insertBefore(wrap, select);
    select.classList.add('dd-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');

    var btn = $('.dd-btn', wrap);
    var list = $('.dd-list', wrap);
    var valueEl = $('.dd-value', btn);
    var labelText = select.getAttribute('aria-label') || (select.closest('label') ? select.closest('label').textContent.trim() : '선택');
    btn.setAttribute('aria-label', labelText);
    list.setAttribute('aria-label', labelText);
    select._ddBtn = btn;

    var opts = Array.prototype.slice.call(select.options).map(function (o, i) {
      var li = document.createElement('li');
      li.id = 'dd-' + uid + '-' + i;
      li.setAttribute('role', 'option');
      li.dataset.value = o.value;
      li.dataset.index = String(i);
      li.textContent = o.text;
      if (!o.value) li.classList.add('dd-placeholder');
      list.appendChild(li);
      return li;
    });
    var active = 0;

    function render() {
      var i = Math.max(select.selectedIndex, 0);
      valueEl.textContent = select.options[i] ? select.options[i].text : '';
      btn.classList.toggle('is-empty', !select.value);
      opts.forEach(function (li, k) {
        li.setAttribute('aria-selected', String(k === i && !!select.value));
      });
      if (select.getAttribute('aria-invalid') === 'true') btn.setAttribute('aria-invalid', 'true');
      else btn.removeAttribute('aria-invalid');
    }

    function setActive(i) {
      active = Math.max(0, Math.min(opts.length - 1, i));
      opts.forEach(function (li, k) { li.classList.toggle('is-active', k === active); });
      btn.setAttribute('aria-activedescendant', opts[active].id);
      var li = opts[active];
      if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop;
      else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) {
        list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight;
      }
    }

    function close(focusBtn) {
      if (!wrap.classList.contains('is-open')) return;
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
      if (focusBtn) btn.focus({ preventScroll: true });
    }
    wrap._close = function () { close(false); };

    function open() {
      $$('.dd.is-open').forEach(function (d) { if (d !== wrap && d._close) d._close(); });
      wrap.classList.add('is-open');
      var r = btn.getBoundingClientRect();
      wrap.classList.toggle('drop-up', window.innerHeight - r.bottom < 290 && r.top > 290);
      btn.setAttribute('aria-expanded', 'true');
      setActive(Math.max(select.selectedIndex, 0));
    }

    function choose(i) {
      select.selectedIndex = i;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      render();
      close(true);
    }

    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (wrap.classList.contains('is-open')) close(true);
      else open();
    });
    list.addEventListener('click', function (e) {
      var li = e.target.closest('[role="option"]');
      if (li) choose(Number(li.dataset.index));
    });
    list.addEventListener('mousemove', function (e) {
      var li = e.target.closest('[role="option"]');
      if (li && Number(li.dataset.index) !== active) setActive(Number(li.dataset.index));
    });

    var typed = '';
    var typedAt = 0;
    btn.addEventListener('keydown', function (e) {
      var isOpen = wrap.classList.contains('is-open');
      if (!isOpen) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
        return;
      }
      if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
      else if (e.key === 'Home') { e.preventDefault(); setActive(0); }
      else if (e.key === 'End') { e.preventDefault(); setActive(opts.length - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(active); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key.length === 1) {
        var now = Date.now();
        typed = (now - typedAt > 700 ? '' : typed) + e.key;
        typedAt = now;
        var hit = opts.findIndex(function (li) { return li.textContent.indexOf(typed) === 0; });
        if (hit >= 0) setActive(hit);
      }
    });

    document.addEventListener('click', function (e) {
      if (!wrap.contains(e.target)) close(false);
    });
    var holderLabel = select.closest('label');
    if (holderLabel) {
      holderLabel.addEventListener('click', function (e) {
        if (!wrap.contains(e.target) && e.target !== select) {
          e.preventDefault();
          open();
        }
      });
    }
    select.addEventListener('change', render);
    if ('MutationObserver' in window) {
      new MutationObserver(render).observe(select, { attributes: true, attributeFilter: ['aria-invalid'] });
    }
    render();
  }

  $$('.quick-quote select').forEach(enhanceSelect);

  /* ---------- Contact form & Quick quote prefill ---------- */
  var form = $('[data-quote-form]');
  if (form) {
    var params = new URLSearchParams(window.location.search);
    var field = function (name) { return form.elements[name]; };
    var status = $('.form-status', form);
    var done = $('.form-done');
    var doneId = $('.done-id', done);
    var submitBtn = $('[type="submit"]', form);
    var endpoint = form.dataset.endpoint || '';
    var email = form.dataset.email || 'hello@allroundplan.kr';

    // Set min date to local today
    var dateInput = field('date');
    if (dateInput) {
      var now = new Date();
      now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
      dateInput.min = now.toISOString().slice(0, 10);
    }

    // Prefill from URL query (?type=&guests=&group=&package=&price=)
    var typeVal = params.get('type');
    var typeField = field('type');
    if (typeVal && typeField) {
      var typeMatch = Array.prototype.slice.call(typeField.options).some(function (o) { return o.value === typeVal; });
      if (typeMatch) typeField.value = typeVal;
    }
    var guestsVal = params.get('guests');
    var guestsField = field('guests');
    if (guestsVal && guestsField) {
      var gMatch = Array.prototype.slice.call(guestsField.options).some(function (o) { return o.value === guestsVal; });
      if (gMatch) guestsField.value = guestsVal;
    }
    var group = params.get('group') || '';
    var pkg = params.get('package') || '';
    var price = params.get('price') || '';
    if (pkg) {
      var picked = $('.picked', form);
      var pickedValue = $('.picked-value', form);
      var summary = [group, pkg, price].filter(Boolean).join(' · ');
      if (picked && pickedValue) {
        pickedValue.textContent = summary;
        picked.hidden = false;
      }
      if (field('group')) field('group').value = group;
      if (field('package')) field('package').value = pkg;
      if (field('price')) field('price').value = price;
      var msgField = field('message');
      if (msgField && !msgField.value.trim()) {
        msgField.value = ([group, pkg].filter(Boolean).join(' ') + ' 구성으로 상담을 원합니다.\n');
      }
    }
    var clearBtn = $('.picked-clear', form);
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        var picked = $('.picked', form);
        if (picked) picked.hidden = true;
        ['group', 'package', 'price'].forEach(function (k) {
          if (field(k)) field(k).value = '';
        });
        var url = new URL(window.location.href);
        ['group', 'package', 'price'].forEach(function (k) { url.searchParams.delete(k); });
        var qs = url.searchParams.toString();
        history.replaceState(null, '', qs ? url.pathname + '?' + qs : url.pathname);
      });
    }

    // Date TBD checkbox handler
    var dateTbd = field('dateTbd');
    if (dateTbd && dateInput) {
      var syncDateTbd = function () {
        dateInput.disabled = dateTbd.checked;
        if (dateTbd.checked) {
          dateInput.value = '';
          setError(dateInput, '');
        }
      };
      dateTbd.addEventListener('change', syncDateTbd);
      syncDateTbd();
    }

    var MAX_FILE = 10 * 1024 * 1024;
    var ALLOWED_EXT = /\.(pdf|pptx?|docx?|hwpx?|xlsx?|jpe?g|png|zip)$/i;

    function errorContainer(el) {
      var holder = el.closest('.agree') || el.closest('label');
      return holder ? $('.field-error', holder) : null;
    }

    function setError(el, msg) {
      var err = errorContainer(el);
      if (err) err.textContent = msg || '';
      if (msg) el.setAttribute('aria-invalid', 'true');
      else el.removeAttribute('aria-invalid');
    }

    function checkField(el) {
      var msg = '';
      var v = (el.value || '').trim();
      if (el.name === 'agree') {
        msg = el.checked ? '' : '개인정보 수집 · 이용에 동의해 주세요.';
      } else if (el.required && !v) {
        msg = el.tagName === 'SELECT' ? '항목을 선택해 주세요.' : '필수 입력 항목입니다.';
      } else if (el.name === 'phone' && v) {
        var digits = v.replace(/[\s\-+()]/g, '').replace(/^82/, '0');
        if (!/^\d{9,12}$/.test(digits)) msg = '연락처를 숫자로 정확히 입력해 주세요.';
      } else if (el.name === 'email' && v) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = '이메일 형식을 확인해 주세요.';
      } else if (el.name === 'date' && v && !el.disabled && el.min && v < el.min) {
        msg = '오늘 이후 날짜를 선택해 주세요.';
      } else if (el.name === 'file' && el.files && el.files[0]) {
        var f = el.files[0];
        if (f.size > MAX_FILE) msg = '첨부파일은 10MB 이하만 가능합니다.';
        else if (!ALLOWED_EXT.test(f.name)) msg = '지원하지 않는 파일 형식입니다.';
      }
      setError(el, msg);
      return !msg;
    }

    var watched = $$('input:not([type=hidden]):not([name=website]):not([name=reply]):not([name=dateTbd]), select, textarea', form);
    watched.forEach(function (el) {
      el.addEventListener('blur', function () {
        if (el.value || el.type === 'checkbox') checkField(el);
      });
      el.addEventListener('change', function () {
        checkField(el);
        if (status && status.classList.contains('is-error')) {
          status.textContent = '';
          status.className = 'form-status';
        }
      });
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') === 'true') checkField(el);
        if (status && status.classList.contains('is-error')) {
          status.textContent = '';
          status.className = 'form-status';
        }
      });
    });

    function toBase64(file) {
      return new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onload = function () { resolve(String(reader.result).split(',')[1]); };
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) { status.textContent = ''; status.className = 'form-status'; }

      var bad = watched.filter(function (el) { return !checkField(el); });
      if (bad.length) {
        if (status) { status.textContent = '입력 내용을 다시 확인해 주세요.'; status.className = 'form-status is-error'; }
        bad[0]._ddBtn ? bad[0]._ddBtn.focus() : bad[0].focus();
        return;
      }

      var honey = field('website');
      if (honey && honey.value) return;

      var typeLabel = typeField && typeField.selectedOptions[0] ? typeField.selectedOptions[0].textContent.trim() : '';
      var replies = $$('input[name="reply"]:checked', form).map(function (el) { return el.value; }).join(', ');
      var data = {
        company: (field('company').value || '').trim(),
        name: (field('name').value || '').trim(),
        phone: (field('phone').value || '').trim(),
        email: (field('email').value || '').trim(),
        type: (typeField.value || '').trim(),
        typeLabel: typeLabel,
        group: (field('group') ? field('group').value : '').trim(),
        package: (field('package') ? field('package').value : '').trim(),
        price: (field('price') ? field('price').value : '').trim(),
        date: dateTbd && dateTbd.checked ? '미정' : (dateInput ? dateInput.value.trim() : ''),
        venue: (field('venue').value || '').trim(),
        guests: (field('guests').value || '').trim(),
        budget: (field('budget').value || '').trim(),
        reply: replies,
        message: (field('message').value || '').trim(),
        page: window.location.href,
      };

      if (!endpoint) {
        if (email) {
          var pkgLine = [data.group, data.package, data.price].filter(Boolean).join(' · ');
          var lines = [
            '회사명: ' + data.company,
            '담당자: ' + data.name,
            '연락처: ' + data.phone,
            '이메일: ' + data.email,
            '행사 유형: ' + data.typeLabel,
            pkgLine ? '선택 구성: ' + pkgLine : '',
            '희망일: ' + (data.date || '-'),
            '장소: ' + (data.venue || '-'),
            '인원: ' + (data.guests || '-'),
            '예산: ' + (data.budget || '-'),
            '답변 받을 방법: ' + (data.reply || '-'),
            '',
            data.message
          ].filter(function (l, idx, arr) { return l !== '' || idx === arr.length - 2; }).join('\n');
          var subject = '[ARP 프로젝트 문의] ' + (data.company || data.name) + ' · ' + data.typeLabel;
          if (status) {
            status.textContent = '메일 앱에서 문의 내용이 준비됩니다. 첨부파일은 메일에 직접 추가해 주세요.';
            status.className = 'form-status is-ok';
          }
          window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines);
        } else if (status) {
          status.textContent = '온라인 문의 접수를 준비하고 있습니다. 잠시 후 다시 시도해 주세요.';
          status.className = 'form-status is-error';
        }
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (status) { status.textContent = '문의를 보내는 중입니다…'; status.className = 'form-status'; }

      var fileInput = field('file');
      var file = fileInput && fileInput.files ? fileInput.files[0] : null;
      var prepare = file
        ? toBase64(file).then(function (b64) {
            data.file = { name: file.name, type: file.type || 'application/octet-stream', data: b64 };
          })
        : Promise.resolve();

      prepare
        .then(function () {
          // Google Apps Script 호환: CORS preflight 방지를 위해 커스텀 Content-Type 헤더 생략
          return fetch(endpoint, { method: 'POST', body: JSON.stringify(data) });
        })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (out) {
            if (!res.ok || out.ok === false) throw new Error(out.error || '전송 실패');
            return out;
          });
        })
        .then(function (out) {
          form.hidden = true;
          if (doneId && out.id) {
            doneId.textContent = '접수번호 ' + out.id;
            doneId.hidden = false;
          }
          if (done) {
            done.classList.add('is-visible');
            done.setAttribute('tabindex', '-1');
            done.focus();
            done.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
          }
        })
        .catch(function () {
          if (status) {
            status.textContent = '전송에 실패했습니다. 전화(' + (form.dataset.phone || '02-000-0000') + ') 또는 카카오톡으로 문의해 주세요.';
            status.className = 'form-status is-error';
          }
        })
        .finally(function () {
          if (submitBtn) submitBtn.disabled = false;
        });
    });
    // Enhance contact form selects after prefill so displayed text matches URL params
    $$('select', form).forEach(enhanceSelect);
  }

  /* ---------- Review slider (smooth auto-glide + mouse drag + buttons) ---------- */
  $$('[data-review-slider]').forEach(function (slider) {
    var track = $('.testimonial-track', slider);
    if (!track) return;
    var originals = Array.prototype.slice.call(track.children);
    if (!originals.length) return;

    // 무한 루프용 복제 카드 추가 (스크린리더/키보드 탐색 제외)
    originals.forEach(function (card) {
      var copy = card.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      copy.classList.add('is-visible');
      track.appendChild(copy);
    });

    var getLoopWidth = function () {
      var firstCopy = track.children[originals.length];
      return firstCopy ? firstCopy.offsetLeft - originals[0].offsetLeft : track.scrollWidth / 2;
    };

    var pos = 0;
    var paused = false;
    var resumeTimer = null;
    var drag = null;

    var wrapScroll = function () {
      var w = getLoopWidth();
      if (w <= 0) return;
      if (track.scrollLeft >= w) {
        track.scrollLeft -= w;
      } else if (track.scrollLeft <= 0 && drag) {
        track.scrollLeft += w;
        drag.left += w;
      }
      pos = track.scrollLeft;
    };

    var pause = function () {
      paused = true;
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    };
    var resumeLater = function (delay) {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(function () {
        pos = track.scrollLeft;
        paused = false;
      }, delay || 0);
    };

    track.addEventListener('dragstart', function (e) { e.preventDefault(); });
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      pause();
      var w = getLoopWidth();
      if (track.scrollLeft < 2 && w > 0) track.scrollLeft = w;
      drag = { x: e.clientX, left: track.scrollLeft, id: e.pointerId };
      track.classList.add('is-dragging');
      if (track.setPointerCapture) track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      track.scrollLeft = drag.left - dx;
      wrapScroll();
    });
    var endDrag = function () {
      if (!drag) return;
      if (track.releasePointerCapture) {
        try { track.releasePointerCapture(drag.id); } catch (_) {}
      }
      drag = null;
      track.classList.remove('is-dragging');
      resumeLater(1200);
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', function () { if (!drag) resumeLater(300); });
    track.addEventListener('focusin', pause);
    track.addEventListener('focusout', function () { resumeLater(500); });
    track.addEventListener('touchstart', pause, { passive: true });
    track.addEventListener('touchend', function () { resumeLater(2000); }, { passive: true });
    track.addEventListener('scroll', wrapScroll, { passive: true });

    var stepCard = function (dir) {
      pause();
      var w = getLoopWidth();
      var cardW = (originals[0].offsetWidth || 440) + 22;
      if (dir < 0 && track.scrollLeft < cardW && w > 0) {
        track.scrollLeft += w;
      }
      track.scrollBy({ left: dir * cardW, behavior: reduceMotion ? 'auto' : 'smooth' });
      resumeLater(2400);
    };
    var prevBtn = $('[data-slider-prev]', slider);
    var nextBtn = $('[data-slider-next]', slider);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepCard(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepCard(1); });

    if (!reduceMotion) {
      var last = 0;
      var tick = function (now) {
        if (!paused && !drag && last && document.visibilityState === 'visible') {
          var dt = Math.min(now - last, 50);
          pos += dt * 0.032; // 약 32px/sec 천천히 자연스럽게 슬라이드
          var w = getLoopWidth();
          if (w > 0 && pos >= w) pos -= w;
          track.scrollLeft = pos;
        }
        last = now;
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  });

  /* ---------- Year ---------- */
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
