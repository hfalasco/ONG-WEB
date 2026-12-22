// =============================================
// animal.js: página de detalhe (animal.html?id=...)
// =============================================

(() => {
  const id = new URLSearchParams(location.search).get('id');
  const animal = ANIMAIS.find(a => a.id === id);
  if (!animal) { location.replace('adocao.html'); return; }

  const el = nome => document.getElementById(`detalhe-${nome}`);
  const chamada = `Adote ${animal.chamada}`;

  document.title = `${chamada} | Apoio à Proteção Animal - Guariba`;
  el('titulo').textContent = chamada;
  el('urgente').hidden = !animal.urgente;
  el('tags').innerHTML = animal.infos.map(t => `<li>${t}</li>`).join('');
  el('descricao').textContent = animal.descricao;
  el('data').textContent = dataPost(animal);
  el('post').href = linkPost(animal);
  el('whatsapp').href = whatsappAdotar(animal);

  // --- Galeria ---
  const total = animal.fotos.length;
  el('galeria').innerHTML = `
    <div class="galeria-principal">${imagem(animal, 0, '(max-width: 860px) 100vw, 55vw', true)}</div>
    ${total > 1 ? `<div class="galeria-minis">${animal.fotos.map((_, i) => `
      <button type="button" aria-label="Ver foto ${i + 1} de ${total}" aria-pressed="${i === 0}">${imagem(animal, i, '90px')}</button>`).join('')}</div>` : ''}`;

  const principal = el('galeria').firstElementChild;
  const minis = [...el('galeria').querySelectorAll('button')];
  minis.forEach((b, i) => b.addEventListener('click', () => {
    principal.innerHTML = imagem(animal, i, '(max-width: 860px) 100vw, 55vw', true);
    minis.forEach((m, j) => m.setAttribute('aria-pressed', i === j));
  }));

  // --- Veja também: os próximos da lista, para variar entre as páginas ---
  const pos = ANIMAIS.indexOf(animal);
  const outros = [...ANIMAIS.slice(pos + 1), ...ANIMAIS.slice(0, pos)].slice(0, 4);
  document.getElementById('outros').hidden = !outros.length;
  document.getElementById('veja-tambem').innerHTML = outros
    .map(a => renderCardAnimal(a, '(max-width: 860px) 45vw, 280px')).join('');
})();
