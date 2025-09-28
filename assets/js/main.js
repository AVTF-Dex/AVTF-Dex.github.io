// 平滑滚动
addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href');
  if (!id || id === '#') return;
  const el = document.querySelector(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// 主题切换
(function theme() {
  const key = 'pref-theme';
  const root = document.body;
  const toggle = document.getElementById('themeToggle');
  const saved = localStorage.getItem(key);
  if (saved === 'light') root.classList.add('light');
  if (saved === 'dark') root.classList.remove('light');
  toggle?.addEventListener('click', () => {
    const isLight = root.classList.toggle('light');
    localStorage.setItem(key, isLight ? 'light' : 'dark');
  });
})();

// 复制 BibTeX
(function copyBib() {
  const btn = document.getElementById('copyBib');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const sel = btn.getAttribute('data-copy-target');
    const pre = document.querySelector(sel);
    if (!pre) return;
    const text = pre.textContent || '';
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = '已复制';
      setTimeout(() => (btn.textContent = '复制 BibTeX'), 1600);
    } catch (err) {
      console.error(err);
      btn.textContent = '复制失败';
      setTimeout(() => (btn.textContent = '复制 BibTeX'), 1600);
    }
  });
})();

// 入场 reveal
(function reveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section, .card, .img-card, .img-wide').forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });
})();
