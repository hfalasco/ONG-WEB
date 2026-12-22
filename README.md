# Apoio à Proteção Animal - Guariba

<div align="center">
  <img src="assets/img/logo.webp" width="100" alt="Logo ONG Pets">

  <h1>🐾 Apoio à Proteção Animal - Guariba</h1>

  <p align="center">
    <img src="https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow?style=for-the-badge" alt="Status">
    <img src="https://img.shields.io/badge/Disciplina-Frontend-blue?style=for-the-badge" alt="Disciplina">
    <img src="https://img.shields.io/badge/Curso-Engenharia%20de%20Software-green?style=for-the-badge" alt="Curso">
  </p>

  <p>
    <i>"Transformando linhas de código em lares felizes para os animais de Guariba."</i>
  </p>
</div>

<hr>

## 📌 Sobre o Projeto

Este projeto foi desenvolvido como atividade prática da disciplina de **Frontend**, integrante do curso de **Engenharia de Software**. O sistema tem como objetivo estabelecer uma ponte digital entre a ONG **Apoio à Proteção Animal de Guariba** e potenciais adotantes da região, promovendo o bem-estar animal por meio de uma interface web acessível, responsiva e intuitiva.

A proposta central é facilitar o processo de adoção responsável, oferecendo ao usuário uma experiência clara e humanizada no contato com os animais disponíveis para adoção.

---

## 🎯 Objetivos

- Aumentar a visibilidade da ONG na cidade de Guariba e região;
- Facilitar o acesso de potenciais adotantes às informações dos animais disponíveis;
- Simplificar o processo de contato entre a ONG e a comunidade;
- Aplicar na prática os conceitos de desenvolvimento web aprendidos em sala de aula.

---

## 🚀 Tecnologias Utilizadas

O projeto foi desenvolvido com as tecnologias fundamentais da web, priorizando o domínio dos fundamentos:

| Tecnologia | Finalidade |
|---|---|
| **HTML5** | Estruturação semântica do conteúdo |
| **CSS3** | Estilização, layout (Flexbox/Grid) e responsividade |
| **JavaScript** | Lógica de interatividade e manipulação do DOM |

## 📁 Estrutura do Projeto

```
ONG-WEB/
│
├── index.html          # Página principal
├── sobre.html          # História, equipe e missão
├── adocao.html         # Lista de animais com filtros
├── animal.html         # Detalhe de um animal (?id=...)
├── artigos.html        # Publicações educativas
├── licenca.html        # Direitos e licença
├── DESIGN.md           # Decisões visuais (cores, fontes, movimento)
└── assets/
    ├── css/            # Estilos
    ├── fonts/          # Fontes hospedadas no próprio site
    ├── js/             # Interatividade e dados dos animais (animais.js)
    └── img/            # Fotos originais; img/web tem as versões usadas no site
```

## 🐶 Como adicionar um animal

1. Salve a foto em `assets/img/web/` em dois tamanhos WebP: `nome-480.webp` (480px de largura) e `nome-1000.webp` (até 1000px).
2. Copie um bloco de `ANIMAIS_PUBLICADOS` em `assets/js/animais.js`, troque os dados e use `fotos: ['nome']`.

O animal aparece sozinho na página inicial, na lista de adoção e na página de detalhe.

Cada anúncio tem a data (`publicadoEm`) e o código (`post`) do post no Instagram da ONG, e sai do site sozinho após 60 dias (`VALIDADE_DIAS`). Se todos vencerem, o site aponta para o Instagram.

## 📄 Licença

Este projeto é de caráter acadêmico e foi desenvolvido sem fins lucrativos, com o propósito de apoiar causas de proteção animal na cidade de Guariba - SP.

---

<div align="center">
  <p>Desenvolvido com ❤️ para os animais de Guariba - SP.</p>
  <a href="https://github.com/hfalasco">
    <img src="https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
  </a>
</div>
