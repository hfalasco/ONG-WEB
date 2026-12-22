// =============================================
// reel.js: fila de animais da página inicial
// Desktop: a seção fica fixa e a rolagem move a fila para o lado.
// Celular e "reduzir movimento": rolagem lateral nativa.
// =============================================

(() => {
  const janela = document.getElementById('reel-janela');
  const trilho = document.getElementById('reel-trilho');

  if (!ANIMAIS.length) { document.getElementById('esperando').hidden = true; return; }

  trilho.innerHTML = ANIMAIS.map(a => renderCardAnimal(a, '(max-width: 860px) 70vw, 340px')).join('')
    + '<li class="reel-fim"><a href="adocao.html" class="btn btn-primario">Ver todos</a></li>';

  let gatilho = null;
  const passo = () => trilho.children[1].offsetLeft - trilho.children[0].offsetLeft;
  const distancia = () => trilho.scrollWidth - janela.clientWidth;

  document.querySelectorAll('[data-reel]').forEach(b => b.addEventListener('click', () => {
    const dx = passo() * Number(b.dataset.reel);
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (gatilho) window.scrollTo({ top: Math.min(gatilho.end, Math.max(gatilho.start, window.scrollY + dx)), behavior });
    else janela.scrollBy({ left: dx, behavior });
  }));

  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(min-width: 861px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
    // Poucos animais: não há fila suficiente para prender a rolagem.
    if (distancia() < janela.clientWidth * 0.6) return;

    const palco = document.querySelector('.reel-palco');
    janela.scrollLeft = 0;
    palco.classList.add('fixo');

    const anim = gsap.to(trilho, {
      x: () => -distancia(),
      ease: 'none',
      scrollTrigger: {
        trigger: palco, start: 'top top', end: () => `+=${distancia()}`,
        pin: true, scrub: 0.4, invalidateOnRefresh: true,
      },
    });
    gatilho = anim.scrollTrigger;

    // Teclado: ao focar um animal fora da tela, leva a rolagem até ele.
    const aoFocar = e => {
      if (!e.target.matches(':focus-visible')) return;
      janela.scrollLeft = 0;
      const li = e.target.closest('li');
      const x = li.offsetLeft - trilho.firstElementChild.offsetLeft;
      window.scrollTo({ top: gatilho.start + Math.min(distancia(), x) });
    };
    trilho.addEventListener('focusin', aoFocar);

    return () => {
      trilho.removeEventListener('focusin', aoFocar);
      palco.classList.remove('fixo');
      gatilho = null;
    };
  });
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
