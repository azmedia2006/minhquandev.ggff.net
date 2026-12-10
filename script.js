(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const searchInput = document.getElementById('searchInput');
  const clearSearch = document.getElementById('clearSearch');
  const filterBtns = document.querySelectorAll('[data-filter]');
  const sections = document.querySelectorAll('[data-section]');
  const visibleCountEl = document.getElementById('visibleCount');
  const emptyState = document.getElementById('emptyState');
  const resetBtn = document.getElementById('resetBtn');
  const menuBtn = document.getElementById('menuBtn');
  const closeMenuBtn = document.getElementById('closeMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');
  const themeBtn = document.getElementById('themeBtn');
  const themeColorMeta = document.getElementById('themeColorMeta');
  const iconSun = document.getElementById('iconSun');
  const iconMoon = document.getElementById('iconMoon');
  const topFab = document.getElementById('topFab');
  const installBtn = document.getElementById('installBtn');
  const iosModal = document.getElementById('iosModal');
  const closeIosModal = document.getElementById('closeIosModal');
  const doneIosModal = document.getElementById('doneIosModal');
  const toast = document.getElementById('toast');

  let activeFilter = 'all';
  let deferredPrompt = null;
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function normalizeText(value) {
    return (value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function applyTheme(mode) {
    if (mode === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
      themeColorMeta?.setAttribute('content', '#151721');
      if (iconSun) iconSun.style.display = 'block';
      if (iconMoon) iconMoon.style.display = 'none';
    } else {
      document.documentElement.removeAttribute('data-theme');
      themeColorMeta?.setAttribute('content', '#f3f5f9');
      if (iconSun) iconSun.style.display = 'none';
      if (iconMoon) iconMoon.style.display = 'block';
    }
    try {
      localStorage.setItem('agy_prism_theme', mode);
    } catch {
      // Ignore storage access errors in restricted contexts.
    }
  }

  try {
    const saved = localStorage.getItem('agy_prism_theme');
    if (saved) applyTheme(saved);
  } catch {
    // Ignore storage access errors.
  }

  themeBtn?.addEventListener('click', () => {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(dark ? 'light' : 'dark');
  });

  function closeAllOverlays() {
    sidebar?.classList.remove('open');
    iosModal?.classList.remove('show');
    iosModal?.setAttribute('aria-hidden', 'true');
    backdrop?.classList.remove('show');
    document.body.style.overflow = '';
  }

  function openMenu() {
    iosModal?.classList.remove('show');
    iosModal?.setAttribute('aria-hidden', 'true');
    sidebar?.classList.add('open');
    backdrop?.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function openIosGuide() {
    sidebar?.classList.remove('open');
    iosModal?.classList.add('show');
    iosModal?.setAttribute('aria-hidden', 'false');
    backdrop?.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  menuBtn?.addEventListener('click', () => {
    if (sidebar?.classList.contains('open')) closeAllOverlays();
    else openMenu();
  });

  closeMenuBtn?.addEventListener('click', closeAllOverlays);
  closeIosModal?.addEventListener('click', closeAllOverlays);
  doneIosModal?.addEventListener('click', closeAllOverlays);
  backdrop?.addEventListener('click', closeAllOverlays);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeAllOverlays();
  });

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);

  if (!isStandalone && isIos) {
    installBtn?.classList.remove('hidden');
  }

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (!isStandalone) {
      installBtn?.classList.remove('hidden');
    }
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installBtn?.classList.add('hidden');
    showToast('Đã cài đặt Antigravity thành công');
  });

  installBtn?.addEventListener('click', async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const res = await deferredPrompt.userChoice;
      if (res.outcome === 'accepted') {
        installBtn.classList.add('hidden');
      }
      deferredPrompt = null;
    } else {
      openIosGuide();
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js?v=12').then((reg) => {
        reg.update();
        reg.addEventListener('updatefound', () => {
          const nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', () => {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              showToast('Đã cập nhật phiên bản & logo mới');
            }
          });
        });
      }).catch(() => {});
    });
  }

  function renderList() {
    const raw = (searchInput?.value || '').trim().toLowerCase();
    const qNorm = normalizeText(raw);
    clearSearch?.classList.toggle('show', raw.length > 0);
    let total = 0;

    sections.forEach((sec) => {
      const secKey = sec.dataset.section;
      const cards = sec.querySelectorAll('.cmd-card, .guide-card, .post-card');
      let count = 0;

      cards.forEach((card) => {
        const okGroup = activeFilter === 'all' || secKey === activeFilter;
        const hay = card.dataset.search || '';
        const hayNorm = card.dataset.searchNorm || (card.dataset.searchNorm = normalizeText(hay));
        const okText = !raw || hay.includes(raw) || hayNorm.includes(qNorm);

        if (okGroup && okText) {
          card.style.display = 'flex';
          count++;
          total++;
        } else {
          card.style.display = 'none';
        }
      });

      sec.style.display = count > 0 ? 'block' : 'none';
    });

    if (visibleCountEl) visibleCountEl.textContent = String(total);
    if (emptyState) emptyState.style.display = total === 0 ? 'block' : 'none';
  }

  function setFilter(val) {
    activeFilter = val;
    filterBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.filter === val));
    renderList();
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter || 'all');
      closeAllOverlays();
    });
  });

  document.querySelectorAll('.side-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (activeFilter !== 'all' || (searchInput && searchInput.value.trim() !== '')) {
        if (searchInput) searchInput.value = '';
        setFilter('all');
      }
      closeAllOverlays();
    });
  });

  searchInput?.addEventListener('input', renderList);

  clearSearch?.addEventListener('click', () => {
    if (searchInput) {
      searchInput.value = '';
      renderList();
      searchInput.focus();
    }
  });

  resetBtn?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    setFilter('all');
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        const ok = document.execCommand('copy');
        if (ok) resolve();
        else reject(new Error('copy_failed'));
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.copy;
      if (!value) return;
      copyText(value)
        .then(() => {
          const label = btn.querySelector('span') || btn;
          const oldText = label.textContent;
          label.textContent = 'Đã chép';
          btn.classList.add('copied');
          setTimeout(() => {
            label.textContent = oldText;
            btn.classList.remove('copied');
          }, 1200);
        })
        .catch(() => {
          showToast('Không thể tự động sao chép, vui lòng copy thủ công');
        });
    });
  });

  window.addEventListener(
    'scroll',
    () => {
      topFab?.classList.toggle('show', window.scrollY > 360);
    },
    { passive: true }
  );

  topFab?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
