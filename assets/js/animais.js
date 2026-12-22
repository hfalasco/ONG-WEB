// =============================================
// Apoio à Proteção Animal - Guariba
// animais.js: dados dos animais para adoção
// usado por index.html, adocao.html e animal.html
//
// fotos: nome do arquivo em assets/img/web, sem o tamanho
// (cada foto existe em -480.webp e -1000.webp)
// foco: parte da foto que nunca pode ser cortada (opcional)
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
    fotos: ['brancao', 'brancao2'],
    foco: '50% 0%',
    infos: ['Macho', 'Porte Grande', '2 anos', 'Castrado', 'Dócil'],
    descricao: 'O Brancão é um cão de porte grande, com cerca de 2 anos, já castrado e muito dócil. É um dos casos de adoção urgente da ONG: está esperando há um bom tempo por uma família que tenha espaço e carinho de sobra para ele.',
  },
  {
    id: 'pretona',
    nome: 'Pretona',
    sexo: 'femea',
    porte: 'medio',
    idade: 'adulto',
    dupla: false,
    urgente: false,
    fotos: ['pretona'],
    foco: '50% 32%',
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
    fotos: ['irmaozinhos'],
    foco: '50% 40%',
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
    fotos: ['femea'],
    foco: '50% 12%',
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
    fotos: ['tigrado'],
    foco: '50% 45%',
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
    fotos: ['caramelo', 'caramelo2', 'caramelo3'],
    foco: '50% 70%',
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
      'nenem1',
      'nenem2',
      'nenem3',
      'nenem4',
      'nenem5',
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
    fotos: ['neguinho'],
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
    fotos: ['cadelinha'],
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
    fotos: ['gatinho'],
    foco: '50% 12%',
    infos: ['Macho', 'Filhote', 'Preto'],
    descricao: 'O Gatinho é um felino filhote, ainda pequeno e cheio de vida. Está sob os cuidados da ONG e espera por um lar responsável que lhe dê atenção e carinho.',
  },
];

// "o Brancão", "a Pretona", "os Caramelos"
function nomeComArtigo(a) {
  return `${a.dupla ? 'os' : (a.sexo === 'femea' ? 'a' : 'o')} ${a.nome}`;
}

function whatsappAdotar(animal) {
  const texto = encodeURIComponent(`Olá! Tenho interesse em adotar ${nomeComArtigo(animal)}.`);
  return `https://wa.me/5516992274689?text=${texto}`;
}

function imagem(animal, i, sizes, prioridade = false) {
  const base = `assets/img/web/${animal.fotos[i]}`;
  const alt = animal.fotos.length > 1 ? `${animal.nome}, foto ${i + 1}` : animal.nome;
  return `<img sizes="${sizes}" srcset="${base}-480.webp 480w, ${base}-1000.webp 1000w" src="${base}-480.webp" alt="${alt}"
    ${animal.foco && i === 0 ? `style="object-position:${animal.foco}"` : ''} ${prioridade ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

function renderCardAnimal(animal, sizes) {
  return `
    <li class="card-animal">
      <a href="animal.html?id=${animal.id}">
        <div class="card-foto">${imagem(animal, 0, sizes)}</div>
        <h3>${animal.nome}</h3>
        <p>${animal.infos.slice(0, 3).join(', ')}</p>
        ${animal.urgente ? '<p class="urgente">Adoção urgente</p>' : ''}
      </a>
    </li>`;
}
