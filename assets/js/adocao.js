// =============================================
// adocao.js: grade e filtros da página de adoção
// OU dentro do mesmo grupo, E entre grupos diferentes
// =============================================

(() => {
  const form = document.getElementById('form-filtros');
  const grade = document.getElementById('grid-animais');
  const vazio = document.getElementById('vazio');
  const contagem = document.getElementById('contagem');
  const limpar = form.querySelector('[type="reset"]');
  const painel = document.getElementById('filtros');

  // No celular o filtro começa fechado; no desktop fica sempre aberto.
  const desktop = matchMedia('(min-width: 861px)');
  const ajustarPainel = () => { painel.open = desktop.matches; };
  ajustarPainel();
  desktop.addEventListener('change', ajustarPainel);

  function aplicar() {
    const marcados = {};
    form.querySelectorAll('input:checked').forEach(c => {
      (marcados[c.dataset.grupo] ??= []).push(c.value);
    });

    const lista = ANIMAIS.filter(a => Object.entries(marcados).every(([grupo, valores]) =>
      {
      if (grupo === 'situacao') return valores.some(v => a[v]);
      return a[grupo] === null || [].concat(a[grupo]).some(v => valores.includes(v));
    }));

    grade.innerHTML = lista.map(a => renderCardAnimal(a, '(max-width: 1100px) 45vw, 300px')).join('');
    grade.hidden = !lista.length;
    vazio.hidden = lista.length > 0;
    limpar.hidden = !Object.keys(marcados).length;
    contagem.textContent = `Mostrando ${lista.length} de ${ANIMAIS.length}`;
  }

  form.addEventListener('change', aplicar);
  form.addEventListener('reset', () => setTimeout(aplicar));
  document.getElementById('vazio-limpar').addEventListener('click', () => {
    form.reset();
    painel.querySelector('summary').focus();
  });
  // Todos os anúncios venceram: em vez de filtros, aponta para o Instagram.
  if (!ANIMAIS.length) {
    painel.hidden = true;
    contagem.hidden = true;
    document.getElementById('sem-anuncios').hidden = false;
    return;
  }
  aplicar();
})();
