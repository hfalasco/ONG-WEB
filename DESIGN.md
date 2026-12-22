# DESIGN.md

Contrato visual do site da Apoio à Proteção Animal de Guariba. Use como referência antes de mudar a aparência.

Leitura: site institucional de ONG, para famílias da região que querem adotar, doar ou ajudar. Acolhedor e direto, com as fotos reais dos animais no centro.
Intensidade (1 a 10): variação 6, movimento 5, densidade 3.

## Cores
| Token | Valor | Uso |
|---|---|---|
| `--fundo` | `#f6f4fa` | Fundo das páginas |
| `--superficie` | `#ffffff` | Seções alternadas |
| `--lilas` | `#e6def4` | Etiquetas, item ativo do menu |
| `--ameixa` | `#5b3f93` | Único destaque: botões, links, marcos |
| `--tinta` | `#261e36` | Texto, faixa de números, rodapé |
| `--urgente` | `#b3261e` | Só para "Adoção urgente" |

O roxo vem da versão anterior do site, escurecido para o texto branco ter contraste AA.

## Tipografia
Bricolage Grotesque nos títulos e Figtree no texto, hospedadas em `assets/fonts`. Títulos com espaçamento apertado, texto com até 65 caracteres por linha.

## Componentes
- Botões em pílula, com um primário por bloco. Fotos e painéis com raio de 20px.
- Animais: foto, nome e três dados, sem caixa nem sombra.
- Ícones: Phosphor Regular.

## Movimento
- Momento principal: na página inicial, quando há muitos animais, a rolagem move a fila para o lado (GSAP). Com poucos animais ou no celular, é rolagem lateral nativa.
- O resto é discreto: entrada suave das seções e zoom leve na foto ao passar o mouse.
- Só `transform` e `opacity`. Com "reduzir movimento" ativo, nada anima.

## Evitar
Gradientes, emojis como ícone, texto sobre foto, etiquetas pequenas acima de cada título, travessões longos, fotos de banco de imagens.
