// 모바일 메뉴
const menu = document.getElementById('mobile-menu');
document.getElementById('menu-toggle').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.remove('open')));

// 다크모드
document.getElementById('theme-toggle').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
});

// 스크롤 등장 효과
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 현재 섹션 메뉴 강조
const links = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => sectionObserver.observe(s));

// 이메일 복사
const copyBtn = document.getElementById('copy-email');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('eunhye.lim@test.com');
    copyBtn.textContent = '복사됨 ✓';
  } catch (e) {
    copyBtn.textContent = '복사 실패';
  }
  setTimeout(() => (copyBtn.textContent = '이메일 복사'), 1800);
});
