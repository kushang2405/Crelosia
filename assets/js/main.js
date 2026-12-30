/**
 * Crelosia | Apple-Crafted Fluid Interface Controller (main.js)
 * Implements interruptible spring physics (response + dampingRatio),
 * 1:1 pointer tracking with velocity handoff & momentum projection,
 * rubber-banding, instant pointer-down feedback, segmented spring pills,
 * scroll choreography, counters, tabs, accordions, role filters & Book Demo.
 */
(function () {
  const DEMO_RECEIVER_EMAIL = 'kushang24.official@gmail.com';
  const DEMO_WHATSAPP_NUMBER = '919023918382';
  // Web3Forms access key for fast (<2s) delivery to kushang24.official@gmail.com
  const WEB3FORMS_ACCESS_KEY = '4a2ea231-ff57-4353-8462-266b59a9a5ea';
  const CUSTOM_DEMO_API_URL = '';
  const DEMO_TIMEOUT_MS = 8500;
  const reducedMotionQuery = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  /* ---------- Apple Physics Helpers (Designing Fluid Interfaces) ---------- */
  function project(initialVelocity, decelerationRate) {
    const d = decelerationRate === undefined ? 0.996 : decelerationRate;
    return ((initialVelocity / 1000) * d) / (1 - d);
  }

  function rubberband(overshoot, dimension, constant) {
    const c = constant === undefined ? 0.55 : constant;
    const dim = Math.max(1, dimension);
    return (overshoot * dim * c) / (dim + c * Math.abs(overshoot));
  }

  /**
   * Creates an interruptible 1D/multi-channel spring using Apple's (response, dampingRatio) model.
   * Re-targeting mid-flight preserves live value and velocity without any "brick wall" cut.
   */
  function createSpring(initialState, options) {
    const opts = options || {};
    const response = opts.response || 0.34;
    const dampingRatio = opts.dampingRatio === undefined ? 0.9 : opts.dampingRatio;
    const onUpdate = opts.onUpdate || function () {};
    const onComplete = opts.onComplete || function () {};

    const keys = Object.keys(initialState);
    const state = {};
    keys.forEach(function (k) {
      state[k] = { value: initialState[k], target: initialState[k], velocity: 0 };
    });

    let rafId = null;
    let lastTime = 0;

    function omega() {
      return (2 * Math.PI) / Math.max(0.08, response);
    }

    function step(now) {
      if (!lastTime) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.032);
      lastTime = now;

      const w = omega();
      const c = 2 * dampingRatio * w;
      const k = w * w;
      let settled = true;

      keys.forEach(function (key) {
        const s = state[key];
        const disp = s.value - s.target;
        const accel = -k * disp - c * s.velocity;
        s.velocity += accel * dt;
        s.value += s.velocity * dt;

        if (Math.abs(s.value - s.target) > 0.15 || Math.abs(s.velocity) > 0.5) {
          settled = false;
        }
      });

      const snapshot = {};
      keys.forEach(function (key) {
        snapshot[key] = settled ? state[key].target : state[key].value;
      });
      onUpdate(snapshot);

      if (settled) {
        keys.forEach(function (key) {
          state[key].value = state[key].target;
          state[key].velocity = 0;
        });
        rafId = null;
        lastTime = 0;
        onComplete(snapshot);
        return;
      }

      rafId = requestAnimationFrame(step);
    }

    return {
      setTarget: function (targets, velocities) {
        if (prefersReducedMotion()) {
          if (rafId) cancelAnimationFrame(rafId);
          rafId = null;
          lastTime = 0;
          const snap = {};
          keys.forEach(function (key) {
            if (targets[key] !== undefined) state[key].target = targets[key];
            state[key].value = state[key].target;
            state[key].velocity = 0;
            snap[key] = state[key].value;
          });
          onUpdate(snap);
          onComplete(snap);
          return;
        }

        keys.forEach(function (key) {
          if (targets[key] !== undefined) state[key].target = targets[key];
          if (velocities && velocities[key] !== undefined) {
            state[key].velocity = velocities[key];
          }
        });

        if (!rafId) {
          lastTime = 0;
          rafId = requestAnimationFrame(step);
        }
      },
      setImmediate: function (values) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
        const snap = {};
        keys.forEach(function (key) {
          if (values[key] !== undefined) {
            state[key].value = values[key];
            state[key].target = values[key];
            state[key].velocity = 0;
          }
          snap[key] = state[key].value;
        });
        onUpdate(snap);
      },
      get: function (key) {
        return state[key] ? state[key].value : 0;
      },
      stop: function () {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
      },
    };
  }

  /* ---------- Instant Pointer-Down Tactile Feedback (§1 Kill Latency) ---------- */
  function initTactileFeedback() {
    const selector =
      '.btn-primary, .btn-secondary, .nav-link, .home-tab-btn, .feature-pill-tab, .role-filter-btn, .module-jump-pill, .social-pill, .mobile-toggle-btn, .offcanvas-close-btn';

    function clearAll() {
      document.querySelectorAll('.is-pressed').forEach(function (el) {
        el.classList.remove('is-pressed');
      });
    }

    document.addEventListener('pointerdown', function (e) {
      const target = e.target && e.target.closest ? e.target.closest(selector) : null;
      if (!target) return;
      target.classList.add('is-pressed');
    });

    ['pointerup', 'pointercancel'].forEach(function (evt) {
      document.addEventListener(evt, clearAll);
    });
  }

  /* ---------- Swipeable Frosted Capsule Toast ---------- */
  function showToast(message) {
    let toast = document.getElementById('crelosia-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'crelosia-toast';
      toast.className = 'crelosia-toast';
      document.body.appendChild(toast);

      // 1:1 vertical drag-to-dismiss on toast
      let startY = 0;
      let currentY = 0;
      let dragging = false;
      let samples = [];

      toast.addEventListener('pointerdown', function (e) {
        dragging = true;
        startY = e.clientY;
        currentY = 0;
        samples = [{ y: e.clientY, t: performance.now() }];
        toast.setPointerCapture(e.pointerId);
        toast.style.transition = 'none';
        clearTimeout(toast._timer);
      });

      toast.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        const rawDy = e.clientY - startY;
        currentY = rawDy < 0 ? rubberband(rawDy, 80, 0.35) : rawDy;
        samples.push({ y: e.clientY, t: performance.now() });
        if (samples.length > 5) samples.shift();
        const isMobile = window.innerWidth <= 680;
        const baseX = isMobile ? '0px' : '-50%';
        toast.style.transform = 'translate3d(' + baseX + ', ' + currentY.toFixed(1) + 'px, 0)';
      });

      function endToastDrag() {
        if (!dragging) return;
        dragging = false;
        toast.style.transition = '';
        toast.style.transform = '';
        let vy = 0;
        if (samples.length >= 2) {
          const first = samples[0];
          const last = samples[samples.length - 1];
          const dt = Math.max(0.01, (last.t - first.t) / 1000);
          vy = (last.y - first.y) / dt;
        }
        const projected = currentY + project(vy, 0.992);
        if (projected > 36) {
          toast.classList.remove('is-shown');
        } else {
          toast._timer = setTimeout(function () {
            toast.classList.remove('is-shown');
          }, 3200);
        }
      }

      toast.addEventListener('pointerup', endToastDrag);
      toast.addEventListener('pointercancel', endToastDrag);
    }

    toast.innerHTML =
      '<span class="inline-block w-2 h-2 rounded-full bg-coral shrink-0"></span>' +
      '<span>' +
      message +
      '</span>';
    toast.classList.add('is-shown');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('is-shown');
    }, 3600);
  }

  /* ---------- Waymark Floating Pill Scroll Header & 1:1 Draggable Mobile Sheet Drawer ---------- */
  function initHeaderAndScroll() {
    const header = document.querySelector('.wx-header, .site-header');
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('offcanvas-backdrop');

    const onScroll = function () {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (!drawer) return;

    function getClosedX() {
      return -(drawer.offsetWidth + 32 || 368);
    }

    let isOpen = false;
    const drawerSpring = createSpring(
      { x: getClosedX() },
      {
        response: 0.34,
        dampingRatio: 0.92,
        onUpdate: function (s) {
          const closedX = getClosedX();
          drawer.style.transform = 'translate3d(' + s.x.toFixed(2) + 'px, 0, 0)';
          if (backdrop) {
            const progress = Math.max(0, Math.min(1, 1 - s.x / closedX));
            backdrop.style.opacity = progress.toFixed(3);
            backdrop.style.pointerEvents = progress > 0.05 ? 'auto' : 'none';
          }
        },
        onComplete: function () {
          if (!isOpen) {
            drawer.classList.remove('is-open');
            if (backdrop) backdrop.classList.remove('is-open');
            document.body.style.overflow = '';
          }
        },
      }
    );

    drawerSpring.setImmediate({ x: getClosedX() });

    function setOffcanvas(open, initialVelocityX) {
      isOpen = Boolean(open);
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (isOpen) {
        drawer.classList.add('is-open');
        if (backdrop) backdrop.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
      drawerSpring.setTarget(
        { x: isOpen ? 0 : getClosedX() },
        initialVelocityX !== undefined ? { x: initialVelocityX } : undefined
      );
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        setOffcanvas(!isOpen);
      });
    }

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
      if (e.key === 'Escape' && isOpen) {
        setOffcanvas(false);
      }
    });

    // 1:1 pointer drag & velocity flick-to-close on mobile drawer
    let dragging = false;
    let lockedAxis = false;
    let startX = 0;
    let startY = 0;
    let grabOffsetX = 0;
    let samples = [];

    drawer.addEventListener('pointerdown', function (e) {
      if (!isOpen || e.button > 0) return;
      if (e.target && e.target.closest('button, a')) return;
      dragging = true;
      lockedAxis = false;
      startX = e.clientX;
      startY = e.clientY;
      grabOffsetX = drawerSpring.get('x');
      samples = [{ x: e.clientX, t: performance.now() }];
    });

    drawer.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      if (!lockedAxis) {
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          dragging = false;
          return;
        }
        lockedAxis = true;
        drawerSpring.stop();
        try {
          drawer.setPointerCapture(e.pointerId);
        } catch (_) {}
      }

      const rawX = grabOffsetX + dx;
      const width = drawer.offsetWidth || 320;
      const clampedX = rawX > 0 ? rubberband(rawX, width, 0.35) : Math.max(getClosedX(), rawX);
      drawerSpring.setImmediate({ x: clampedX });

      samples.push({ x: e.clientX, t: performance.now() });
      if (samples.length > 5) samples.shift();
    });

    function releaseDrawer() {
      if (!dragging) return;
      const wasLocked = lockedAxis;
      dragging = false;
      lockedAxis = false;
      if (!wasLocked) return;

      let vx = 0;
      if (samples.length >= 2) {
        const first = samples[0];
        const last = samples[samples.length - 1];
        const dt = Math.max(0.012, (last.t - first.t) / 1000);
        vx = (last.x - first.x) / dt;
      }
      const currentX = drawerSpring.get('x');
      const closedX = getClosedX();
      const projected = currentX + project(vx, 0.995);
      const shouldClose = projected < closedX * 0.38;
      setOffcanvas(!shouldClose, vx);
    }

    drawer.addEventListener('pointerup', releaseDrawer);
    drawer.addEventListener('pointercancel', releaseDrawer);
  }

  /* ---------- Sliding Spring Pill for Segmented Controls ---------- */
  function attachSegmentedSpring(container, itemSelector) {
    if (!container || container._springAttached) return;
    container._springAttached = true;
    container.setAttribute('data-segmented', '');
    container.classList.add('has-spring-pill');

    const pill = document.createElement('span');
    pill.className = 'segmented-spring-indicator';
    pill.setAttribute('aria-hidden', 'true');
    container.insertBefore(pill, container.firstChild);

    let spring = null;

    function getMetrics(activeBtn) {
      return {
        x: activeBtn.offsetLeft,
        y: activeBtn.offsetTop,
        w: activeBtn.offsetWidth,
        h: activeBtn.offsetHeight,
      };
    }

    function moveTo(activeBtn, immediate) {
      if (!activeBtn) return;
      const m = getMetrics(activeBtn);
      if (m.w <= 0) return;
      if (!spring) {
        spring = createSpring(m, {
          response: 0.32,
          dampingRatio: 0.92,
          onUpdate: function (s) {
            pill.style.top = '0';
            pill.style.bottom = 'auto';
            pill.style.transform =
              'translate3d(' + s.x.toFixed(2) + 'px, ' + s.y.toFixed(2) + 'px, 0)';
            pill.style.width = Math.max(24, s.w).toFixed(2) + 'px';
            pill.style.height = Math.max(24, s.h).toFixed(2) + 'px';
          },
        });
      }
      if (immediate) {
        spring.setImmediate(m);
      } else {
        spring.setTarget(m);
      }
    }

    const syncActive = function (immediate) {
      const active = container.querySelector(itemSelector + '.is-active') || container.querySelector(itemSelector);
      moveTo(active, immediate);
    };

    requestAnimationFrame(function () {
      syncActive(true);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        syncActive(true);
      });
    }

    window.addEventListener('resize', function () {
      syncActive(true);
    });

    container._syncSpring = syncActive;
  }

  /* ---------- Scroll Reveal & Scroll-Animated Bars ---------- */
  function initScrollAnimations() {
    const items = document.querySelectorAll('[data-reveal], [data-scroll-bar]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay');
            if (delay) entry.target.style.transitionDelay = delay + 'ms';
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px 60px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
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

      if (prefersReducedMotion()) {
        el.textContent = prefix + (decimals ? target.toFixed(1) : Math.round(target).toLocaleString()) + suffix;
        return;
      }

      const duration = 950;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3.2);
        const value = target * eased;
        el.textContent =
          prefix + (decimals ? value.toFixed(1) : Math.round(value).toLocaleString()) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }

    const obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animate(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach(function (c) {
      obs.observe(c);
    });
  }

  /* ---------- Tabs with Spring Segmented Control ---------- */
  function initTabs() {
    document.querySelectorAll('[data-tabs]').forEach(function (group) {
      const buttons = group.querySelectorAll('[data-tab-target]');
      const panels = group.querySelectorAll('[data-tab-panel]');
      const tablist = group.querySelector('[role="tablist"]');

      if (tablist) {
        attachSegmentedSpring(tablist, '[data-tab-target]');
      }

      function activate(id, immediate) {
        let activeBtn = null;
        buttons.forEach(function (b) {
          const active = b.getAttribute('data-tab-target') === id;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          if (active) activeBtn = b;
        });
        panels.forEach(function (p) {
          const active = p.getAttribute('data-tab-panel') === id;
          p.classList.toggle('is-active', active);
          p.classList.toggle('hidden', !active);
          p.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        if (tablist && tablist._syncSpring) {
          tablist._syncSpring(Boolean(immediate));
        }
        if (!immediate && activeBtn && tablist && tablist.scrollWidth > tablist.clientWidth) {
          activeBtn.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            inline: 'center',
            block: 'nearest',
          });
        }
      }

      const initialBtn = group.querySelector('[data-tab-target].is-active') || buttons[0];
      if (initialBtn) activate(initialBtn.getAttribute('data-tab-target'), true);

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          activate(btn.getAttribute('data-tab-target'), false);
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
          items.forEach(function (other) {
            other.classList.remove('is-open');
          });
          if (willOpen) item.classList.add('is-open');
        });
      });
    });
  }

  /* ---------- Solutions Role Filter with Spring Segmented Pill ---------- */
  function initRoleFilter() {
    const buttons = document.querySelectorAll('[data-role-filter]');
    const cards = document.querySelectorAll('[data-role-group]');
    if (!buttons.length || !cards.length) return;

    const container = buttons[0].parentElement;
    if (container) {
      container.classList.add('role-filter-group');
      attachSegmentedSpring(container, '[data-role-filter]');
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const scope = btn.getAttribute('data-role-filter');
        buttons.forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        if (container && container._syncSpring) {
          container._syncSpring(false);
        }
        cards.forEach(function (card) {
          const match = scope === 'all' || card.getAttribute('data-role-group') === scope;
          card.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ---------- Book Demo Email Submission (Strict <=8.5s Timeout + Reliable Fallback) ---------- */
  async function postJsonWithTimeout(url, body, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller
      ? setTimeout(function () {
          controller.abort();
        }, timeoutMs)
      : null;

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(body),
        signal: controller ? controller.signal : undefined,
      });
      if (!res.ok) return false;
      const data = await res.json().catch(function () {
        return null;
      });
      if (data && (data.success === false || data.success === 'false')) return false;
      return true;
    } catch (_) {
      return false;
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function initBookDemo() {
    const form = document.getElementById('crelosia-demo-form');
    const submitBtn = document.getElementById('demo-submit-btn');
    const successBox = document.getElementById('demo-form-success');
    const errorBox = document.getElementById('demo-form-error');
    const mailtoFallback = document.getElementById('demo-mailto-fallback');
    const errorMailto = document.getElementById('demo-error-mailto');
    const errorWhatsapp = document.getElementById('demo-error-whatsapp');

    if (!form) return;

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (form.dataset.submitting === '1') return;
      form.dataset.submitting = '1';

      const formData = new FormData(form);
      const payload = {
        fullName: String(formData.get('fullName') || ''),
        clinicName: String(formData.get('clinicName') || ''),
        email: String(formData.get('email') || ''),
        phone: String(formData.get('phone') || ''),
        clinicType: String(formData.get('clinicType') || ''),
        branches: String(formData.get('branches') || ''),
        notes: String(formData.get('notes') || ''),
        _subject:
          'New Crelosia Book Demo Request - ' + String(formData.get('clinicName') || 'Clinic Inquiry'),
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

      const whatsappHref =
        'https://wa.me/' +
        DEMO_WHATSAPP_NUMBER +
        '?text=' +
        encodeURIComponent(payload._subject + '\n\n' + mailBody);

      if (mailtoFallback) mailtoFallback.setAttribute('href', mailtoHref);
      if (errorMailto) errorMailto.setAttribute('href', mailtoHref);
      if (errorWhatsapp) errorWhatsapp.setAttribute('href', whatsappHref);

      if (successBox) successBox.classList.add('hidden');
      if (errorBox) errorBox.classList.add('hidden');

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Query...';
      }

      let sentViaApi = false;
      if (window.location.protocol.startsWith('http')) {
        if (CUSTOM_DEMO_API_URL) {
          sentViaApi = await postJsonWithTimeout(CUSTOM_DEMO_API_URL, payload, DEMO_TIMEOUT_MS);
        } else if (WEB3FORMS_ACCESS_KEY) {
          sentViaApi = await postJsonWithTimeout(
            'https://api.web3forms.com/submit',
            {
              access_key: WEB3FORMS_ACCESS_KEY,
              subject: payload._subject,
              from_name: 'Crelosia Book Demo',
              name: payload.fullName,
              email: payload.email,
              replyto: payload.email,
              clinic_name: payload.clinicName,
              phone: payload.phone,
              clinic_type: payload.clinicType,
              branches: payload.branches,
              notes: payload.notes || 'N/A',
            },
            DEMO_TIMEOUT_MS
          );
        } else {
          sentViaApi = await postJsonWithTimeout(
            'https://formsubmit.co/ajax/' + DEMO_RECEIVER_EMAIL,
            payload,
            DEMO_TIMEOUT_MS
          );
        }
      }

      if (sentViaApi) {
        if (successBox) successBox.classList.remove('hidden');
        showToast('Demo request sent to ' + DEMO_RECEIVER_EMAIL + '!');
        form.reset();
      } else {
        if (errorBox) errorBox.classList.remove('hidden');
        showToast('Email relay timed out. Send instantly via Email App or WhatsApp.');
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Demo Query';
      }
      delete form.dataset.submitting;
    });
  }

  /* ---------- Interactive App Preview Controls (Slots, Switches, Views, Toasts) ---------- */
  function initAppPreviews() {
    // 1. Portal Time Slot Picker
    document.querySelectorAll('[data-slot-picker]').forEach(function (picker) {
      const output = picker.parentElement ? picker.parentElement.querySelector('[data-slot-output]') : null;
      picker.querySelectorAll('.app-slot-pill:not(.is-booked)').forEach(function (pill) {
        pill.addEventListener('click', function () {
          picker.querySelectorAll('.app-slot-pill').forEach(function (p) {
            p.classList.remove('is-selected');
          });
          pill.classList.add('is-selected');
          const slotLabel = pill.textContent.trim();
          if (output) output.textContent = slotLabel + ' • Available';
          showToast('Portal slot selected: ' + slotLabel);
        });
      });
    });

    // 2. Interactive iOS Switches (Super Admin Demo)
    document.querySelectorAll('.ios-switch[data-interactive]').forEach(function (sw) {
      sw.style.cursor = 'pointer';
      sw.addEventListener('click', function () {
        const next = sw.getAttribute('data-state') === 'off' ? 'on' : 'off';
        sw.setAttribute('data-state', next);
        const label = sw.getAttribute('data-label') || 'Setting';
        showToast(label + ': ' + (next === 'on' ? 'Enabled' : 'Disabled'));
      });
    });

    // 3. Inline App Toast Actions (e.g. Ready for Pickup / Export Full PDF)
    document.querySelectorAll('[data-app-toast]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showToast(btn.getAttribute('data-app-toast'));
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTactileFeedback();
    initHeaderAndScroll();
    initScrollAnimations();
    initCounters();
    initTabs();
    initAccordions();
    initRoleFilter();
    initAppPreviews();
    initBookDemo();
  });
})();
