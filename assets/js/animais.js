// =============================================
// Apoio à Proteção Animal - Guariba
// animais.js — dados dos animais para adoção
// usado por adocao.html e animal.html
// =============================================

const ANIMAIS = [
  {
    id: 'brancao',
    nome: 'Brancão',
    sexo: 'macho',
    porte: 'grande',
    idade: 'adulto',
    dupla: false,
    urgente: true,
    fotos: ['assets/img/brancao.jpeg', 'assets/img/brancao2.jpeg'],
    infos: ['Macho', 'Porte Grande', '2 anos', 'Castrado', 'Dócil'],
    descricao: 'O Brancão é um cão de porte grande, com cerca de 2 anos, já castrado e muito dócil. É um dos casos de adoção urgente da ONG — está esperando há um bom tempo por uma família que tenha espaço e carinho de sobra para ele.',
  },
  {
    id: 'pretona',
    nome: 'Pretona',
    sexo: 'femea',
    porte: 'medio',
    idade: 'adulto',
    dupla: false,
    urgente: false,
    fotos: ['assets/img/pretona.jpeg'],
    infos: ['Fêmea', 'Porte Médio', 'Adulta', 'Não castrada'],
    descricao: 'A Pretona é uma cachorra de porte médio, já adulta, que ainda não foi castrada. Está no abrigo aguardando um lar responsável que possa cuidar dela com todo o carinho que merece.',
  },
  {
    id: 'irmaozinhos',
    nome: 'Irmãozinhos',
    sexo: 'macho',
    porte: 'pequeno',
    idade: 'filhote',
    dupla: true,
    urgente: false,
    fotos: ['assets/img/irmaozinhos.jpeg'],
    infos: ['Dupla', 'Filhotes', 'Porte Pequeno', 'Pretos'],
    descricao: 'Esses dois irmãozinhos filhotes, de porte pequeno e pelagem preta, foram resgatados juntos e a ONG busca uma família disposta a adotar a dupla, para que eles não precisem se separar.',
  },
  {
    id: 'femea',
    nome: 'Cachorra',
    sexo: 'femea',
    porte: 'medio',
    idade: 'adulto',
    dupla: false,
    urgente: false,
    fotos: ['assets/img/femea.jpeg'],
    infos: ['Fêmea', 'Porte Médio', 'Adulta', 'Dócil'],
    descricao: 'Cachorra de porte médio, adulta e muito dócil, à espera de uma família que possa lhe dar um lar definitivo e cheio de amor.',
  },
  {
    id: 'tigrado',
    nome: 'Tigrado',
    sexo: 'macho',
    porte: 'grande',
    idade: 'adulto',
    dupla: false,
    urgente: false,
    fotos: ['assets/img/tigrado.jpeg'],
    infos: ['Macho', 'Porte Grande', 'Adulto', 'Não castrado'],
    descricao: 'O Tigrado é um cão de porte grande, adulto, ainda não castrado, com uma pelagem que lembra a de um tigre. Está no abrigo esperando a chance de um novo lar.',
  },
  {
    id: 'caramelos',
    nome: 'Caramelos',
    sexo: 'macho',
    porte: 'pequeno',
    idade: 'filhote',
    dupla: true,
    urgente: false,
    fotos: ['assets/img/Caramelo.jpeg', 'assets/img/Caramelo2.jpeg', 'assets/img/Caramelo3.jpeg'],
    infos: ['Dupla', 'Filhotes', 'Porte Pequeno', 'Caramelo'],
    descricao: 'Os Caramelos são uma dupla de filhotes de porte pequeno, resgatados juntos. A ONG busca uma família que possa adotar os dois e acompanhar seu crescimento lado a lado.',
  },
  {
    id: 'nenenzinhos',
    nome: 'Nenenzinhos',
    sexo: 'macho',
    porte: 'pequeno',
    idade: 'filhote',
    dupla: true,
    urgente: false,
    fotos: [
      'assets/img/nenem1.jpeg',
      'assets/img/nenem2.jpeg',
      'assets/img/nenem3.jpeg',
      'assets/img/nenem4.jpeg',
      'assets/img/nenem5.jpeg',
    ],
    infos: ['Ninhada', 'Filhotes', 'Bebês', 'Caramelo'],
    descricao: 'Os Nenenzinhos são uma ninhada de filhotes bebês resgatados pela ONG. Ainda muito pequenos, precisam de famílias pacientes e dedicadas para acompanhar essa fase inicial da vida deles.',
  },
  {
    id: 'neguinho',
    nome: 'Neguinho',
    sexo: 'macho',
    porte: 'pequeno',
    idade: 'filhote',
    dupla: false,
    urgente: false,
    fotos: ['assets/img/Neguinho.png'],
    infos: ['Macho', 'Filhote', 'Porte Pequeno', 'Preto'],
    descricao: 'O Neguinho é um filhote de porte pequeno, cheio de energia e curiosidade. Está no abrigo esperando uma família disposta a acompanhar seu crescimento com muito carinho.',
  },
  {
    id: 'cadelinha',
    nome: 'Cadelinha',
    sexo: 'femea',
    porte: 'pequeno',
    idade: 'filhote',
    dupla: false,
    urgente: false,
    fotos: ['assets/img/Cadelinha.png'],
    infos: ['Fêmea', 'Filhote', 'Porte Pequeno', 'Preta'],
    descricao: 'A Cadelinha é uma filhote de porte pequeno, dócil e brincalhona. Aguarda no abrigo por uma família que possa lhe dar um lar definitivo e cheio de amor.',
  },
  {
    id: 'gatinho',
    nome: 'Gatinho',
    sexo: 'macho',
    porte: 'pequeno',
    idade: 'filhote',
    dupla: false,
    urgente: false,
    fotos: ['assets/img/Gatinho.png'],
    infos: ['Macho', 'Filhote', 'Preto'],
    descricao: 'O Gatinho é um felino filhote, ainda pequeno e cheio de vida. Está sob os cuidados da ONG e espera por um lar responsável que lhe dê atenção e carinho.',
  },
];

const PORTE_LABEL = { pequeno: 'P (até 10kg)', medio: 'M (até 25kg)', grande: 'G (mais de 25kg)' };
const IDADE_LABEL = { filhote: 'Filhote', adulto: 'Adulto' };
const SEXO_LABEL  = { macho: 'Macho', femea: 'Fêmea' };

function whatsappAdotar(animal) {
  const texto = encodeURIComponent(`Olá! Tenho interesse em adotar o(a) ${animal.nome}.`);
  return `https://wa.me/5516992274689?text=${texto}`;
}

function renderCarrossel(animal) {
  const slides = animal.fotos
    .map((src, i) => `<div class="carr-slide"><img src="${src}" alt="${animal.nome}${animal.fotos.length > 1 ? ' ' + (i + 1) : ''}" loading="lazy"></div>`)
    .join('');
  const multi = animal.fotos.length > 1;
  const dots = multi
    ? `<div class="carr-dots">${animal.fotos.map((_, i) => `<button class="carr-dot${i === 0 ? ' ativo' : ''}" data-index="${i}"></button>`).join('')}</div>`
    : '';
  return `
    <div class="foto">
      <div class="carr-track">${slides}</div>
      <button class="carr-btn prev${multi ? '' : ' oculto'}" aria-label="Anterior">&#8249;</button>
      <button class="carr-btn next${multi ? '' : ' oculto'}" aria-label="Próximo">&#8250;</button>
      ${dots}
      ${animal.urgente ? '<span class="badge-urgente">Adoção urgente</span>' : ''}
    </div>`;
}

function renderCardAnimal(animal) {
  return `
    <article class="card-animal efeito-relevo" data-id="${animal.id}" data-sexo="${animal.sexo}" data-porte="${animal.porte}" data-idade="${animal.idade}" data-dupla="${animal.dupla}" data-urgente="${animal.urgente}">
      <a href="animal.html?id=${animal.id}" class="card-animal-link">
        <div class="foto">
          <img src="${animal.fotos[0]}" alt="${animal.nome}" loading="lazy">
          ${animal.urgente ? '<span class="badge-urgente">Adoção urgente</span>' : ''}
        </div>
        <div class="info">
          <h3>Adote ${animal.dupla ? 'os' : (animal.sexo === 'femea' ? 'a' : 'o')} ${animal.nome}</h3>
          <div class="linhas-info">
            ${animal.infos.map(t => `<p class="linha-info">${t}</p>`).join('')}
          </div>
        </div>
      </a>
      <div class="info info-btn">
        <a href="animal.html?id=${animal.id}" class="btn-card">Conheça minha história</a>
      </div>
    </article>`;
}

function ativarCarrosseis(container) {
  container.querySelectorAll('.card-animal .foto, .detalhe-galeria .foto, .sobre-split-galeria .foto').forEach(foto => {
    const track = foto.querySelector('.carr-track');
    if (!track) return;
    const slides = track.querySelectorAll('.carr-slide');
    const total = slides.length;
    if (total <= 1) return;

    const btnPrev = foto.querySelector('.carr-btn.prev');
    const btnNext = foto.querySelector('.carr-btn.next');
    const dots = foto.querySelectorAll('.carr-dot');
    let atual = 0;

    function ir(n) {
      atual = (n + total) % total;
      track.style.transform = `translateX(-${atual * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('ativo', i === atual));
    }

    btnPrev.addEventListener('click', e => { e.preventDefault(); ir(atual - 1); });
    btnNext.addEventListener('click', e => { e.preventDefault(); ir(atual + 1); });
    dots.forEach(dot => dot.addEventListener('click', e => { e.preventDefault(); ir(parseInt(dot.dataset.index)); }));

    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) ir(diff > 0 ? atual + 1 : atual - 1);
    });
  });
}

function ativarEfeitoRelevo(container) {
  container.querySelectorAll('.efeito-relevo').forEach(el => {
    if (el.dataset.relevoAtivo) return;
    el.dataset.relevoAtivo = '1';

    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      const rotX = (0.5 - (e.clientY - r.top) / r.height) * 8;
      const rotY = ((e.clientX - r.left) / r.width - 0.5) * 8;
      el.style.setProperty('--mx', `${px}%`);
      el.style.setProperty('--my', `${py}%`);
      el.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.removeProperty('--mx');
      el.style.removeProperty('--my');
    });
  });
}

function renderVejaTambem(excludeId, quantidade) {
  const outros = ANIMAIS.filter(a => a.id !== excludeId).slice(0, quantidade);
  return outros.map(a => `
    <article class="card-veja-tambem efeito-relevo">
      <a href="animal.html?id=${a.id}">
        <div class="foto"><img src="${a.fotos[0]}" alt="${a.nome}" loading="lazy"></div>
        <div class="info">
          <h4>Adote ${a.dupla ? 'os' : (a.sexo === 'femea' ? 'a' : 'o')} ${a.nome}</h4>
          <p>${SEXO_LABEL[a.sexo]} · ${IDADE_LABEL[a.idade]}</p>
        </div>
      </a>
    </article>`).join('');
}
