// =============================================
// Apoio à Proteção Animal - Guariba
// script.js: menu, revelação ao rolar e nav interna
// =============================================

(() => {
  // --- Menu mobile ---
  const toggle = document.getElementById('menu-toggle');
  const menu = document.getElementById('nav-menu');

  function abrirMenu(aberto) {
    toggle.setAttribute('aria-expanded', aberto);
    toggle.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    menu.classList.toggle('aberto', aberto);
    document.body.classList.toggle('menu-aberto', aberto);
  }

  toggle.addEventListener('click', () => abrirMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) abrirMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('aberto')) { abrirMenu(false); toggle.focus(); }
  });
  matchMedia('(min-width: 861px)').addEventListener('change', () => abrirMenu(false));

  // --- Revelação ao rolar (sem JS, tudo já nasce visível) ---
  const revelar = new IntersectionObserver(entradas => {
    entradas.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('visivel');
      revelar.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-revela]').forEach(el => revelar.observe(el));

  // --- Nav interna da página Sobre ---
  const links = [...document.querySelectorAll('.nav-ancora a')];
  if (links.length) {
    const secoes = new IntersectionObserver(entradas => {
      entradas.forEach(e => {
        const link = links.find(l => l.hash === `#${e.target.id}`);
        if (e.isIntersecting) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    links.forEach(l => secoes.observe(document.querySelector(l.hash)));
  }
})();
