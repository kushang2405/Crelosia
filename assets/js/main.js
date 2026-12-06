/**
 * Crelosia — Clinic Platform Interactive Controller
 * Handles sticky header, scroll progress, mobile drawer, scroll-reveal & bar
 * animations, stat counters, tabs, accordions, role filters, and Book Demo email delivery.
 */
(function () {
  const DEMO_RECEIVER_EMAIL = 'kushang24.official@gmail.com';

  /* ---------- Toast Helper ---------- */
  function showToast(message) {
    let toast = document.getElementById('crelosia-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'crelosia-toast';
      toast.className = 'crelosia-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML =
      '<span class="inline-block w-2.5 h-2.5 rounded-full bg-coral shrink-0"></span>' +
      '<span>' + message + '</span>';
    toast.classList.add('is-shown');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('is-shown');
    }, 3600);
  }

  /* ---------- Header, Scroll Progress & Mobile Offcanvas ---------- */
  function initHeaderAndScroll() {
    const header = document.querySelector('.site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('offcanvas-backdrop');

    let progressBar = document.querySelector('.scroll-progress-bar');
    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.className = 'scroll-progress-bar';
      progressBar.setAttribute('aria-hidden', 'true');
      document.body.prepend(progressBar);
    }

    const onScroll = function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 14);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = pct.toFixed(1) + '%';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setOffcanvas(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      if (backdrop) backdrop.classList.toggle('is-open', open);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    }

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener('click', function () {
        setOffcanvas(!drawer.classList.contains('is-open'));
      });

      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          setOffcanvas(false);
        });
      }

      if (backdrop) {
        backdrop.addEventListener('click', function () {
          setOffcanvas(false);
        });
      }

      drawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          setOffcanvas(false);
        });
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          setOffcanvas(false);
        }
      });
    }
  }

  /* ---------- Scroll Reveal & Scroll-Animated Bars ---------- */
  function initScrollAnimations() {
    const items = document.querySelectorAll('[data-reveal], [data-scroll-bar]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay');
          if (delay) entry.target.style.transitionDelay = delay + 'ms';
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    items.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Animated Stat Counters ---------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    function animate(el) {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const target = parseFloat(el.getAttribute('data-counter') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      const decimals = (el.getAttribute('data-counter') || '').includes('.') ? 1 : 0;
      const duration = 1150;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        el.textContent = prefix + (decimals ? value.toFixed(1) : Math.round(value).toLocaleString()) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }

    const obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    counters.forEach(function (c) { obs.observe(c); });
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      const buttons = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      function activate(id) {
        buttons.forEach(function (b) {
          const active = b.getAttribute('data-tab-target') === id;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          const active = p.getAttribute('data-tab-panel') === id;
          p.classList.toggle('is-active', active);
          p.classList.toggle('hidden', !active);
          p.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
      }

      const initialBtn = group.querySelector('[data-tab-target].is-active') || buttons[0];
      if (initialBtn) activate(initialBtn.getAttribute('data-tab-target'));

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activate(btn.getAttribute('data-tab-target'));
        });
      });
    });
  }

  /* ---------- Accordions ---------- */
  function initAccordions() {
    document.querySelectorAll('[data-accordion]').forEach(function (wrap) {
      const items = wrap.querySelectorAll('.accordion-item');
      items.forEach(function (item) {
        const trigger = item.querySelector('.accordion-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', function () {
          const willOpen = !item.classList.contains('is-open');
          items.forEach(function (other) { other.classList.remove('is-open'); });
          if (willOpen) item.classList.add('is-open');
        });
      });
    });
  }

  /* ---------- Solutions Role Filter ---------- */
  function initRoleFilter() {
    const buttons = document.querySelectorAll('[data-role-filter]');
    const cards = document.querySelectorAll('[data-role-group]');
    if (!buttons.length || !cards.length) return;

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const scope = btn.getAttribute('data-role-filter');
        buttons.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        cards.forEach(function (card) {
          const match = scope === 'all' || card.getAttribute('data-role-group') === scope;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ---------- Book Demo Email Submission ---------- */
  function initBookDemo() {
    const form = document.getElementById('crelosia-demo-form');
    const submitBtn = document.getElementById('demo-submit-btn');
    const successBox = document.getElementById('demo-form-success');
    const mailtoFallback = document.getElementById('demo-mailto-fallback');

    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const formData = new FormData(form);
      const payload = {
        fullName: String(formData.get('fullName') || ''),
        clinicName: String(formData.get('clinicName') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        clinicType: String(formData.get('clinicType') || ''),
        branches: String(formData.get('branches') || ''),
        notes: String(formData.get('notes') || ''),
        _subject: 'New Crelosia Book Demo Request — ' + String(formData.get('clinicName') || 'Clinic Inquiry'),
        _template: 'table',
        _captcha: 'false',
      };

      const mailBody = [
        'Full Name: ' + payload.fullName,
        'Clinic Name: ' + payload.clinicName,
        'Work Email: ' + payload.email,
        'Phone / WhatsApp: ' + payload.phone,
        'Clinic Type: ' + payload.clinicType,
        'Branches: ' + payload.branches,
        'Notes: ' + (payload.notes || 'N/A'),
      ].join('\n');

      const mailtoHref =
        'mailto:' +
        DEMO_RECEIVER_EMAIL +
        '?subject=' +
        encodeURIComponent(payload._subject) +
        '&body=' +
        encodeURIComponent(mailBody);

      if (mailtoFallback) {
        mailtoFallback.setAttribute('href', mailtoHref);
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Query...';
      }

      let sentViaApi = false;
      if (window.location.protocol.startsWith('http')) {
        try {
          const res = await fetch('https://formsubmit.co/ajax/' + DEMO_RECEIVER_EMAIL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify(payload),
          });
          if (res.ok) {
            sentViaApi = true;
          }
        } catch (err) {
          sentViaApi = false;
        }
      }

      if (!sentViaApi) {
        window.location.href = mailtoHref;
      }

      if (successBox) {
        successBox.classList.remove('hidden');
      }

      showToast(
        sentViaApi
          ? 'Demo request sent to ' + DEMO_RECEIVER_EMAIL + '!'
          : 'Opening email client to send your query to ' + DEMO_RECEIVER_EMAIL
      );

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Demo Query';
      }
      form.reset();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initHeaderAndScroll();
    initScrollAnimations();
    initCounters();
    initTabs();
    initAccordions();
    initRoleFilter();
    initBookDemo();
  });
})();
