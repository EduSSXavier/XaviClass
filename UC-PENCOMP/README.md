# Site de aulas orientado a dados

Para criar uma aula nova você só edita **conteúdo**: uma entrada em `assets/data.js` + arquivos `aulaXX-slideYY.js`.
O visual e o comportamento ficam em `assets/` e nunca mudam.

```
index.html     menu (lê data.js)              slides.html?deck=aula01-slide01   um conjunto
aula.html      modelo da aula: ?aula=01       slides.html?aula=01               aula inteira em sequência
data.js        metadados de todas as aulas    aulaXX-slideYY.js           um conjunto de slides
tools/validar.mjs   node tools/validar.mjs    confere referências e campos obrigatórios
```

## Fluxo para uma aula nova
1. Copie uma entrada de `assets/data.js`, troque `id`, textos, `cronograma` e `atividades`.
2. Crie `assets/aulaXX-slideYY.js` (um por bloco de exposição) com `registrarSlides({ id, titulo, slides: [...] })`. O `id` deve ser igual ao nome do arquivo.
3. Liste os ids em `slides` da aula e rode `node tools/validar.mjs`.

## Tipos de slide
| tipo | campos |
|---|---|
| `capa` | `titulo`, `subtitulo?`, `rotulo?` |
| `topicos` / `resumo` | `titulo`, `itens` (string ou `{texto, itens}`) |
| `destaque` | `texto`, `rotulo?`, `titulo?` |
| `passos` | `titulo`, `passos: [{titulo?, texto}]` |
| `codigo` | `titulo`, `codigo`, `saida?`, `legenda?` |
| `tabela` | `titulo`, `colunas`, `linhas` |
| `duas-colunas` | `titulo`, `esquerda`, `direita` (bloco: `{titulo?, texto?, itens?, codigo?, saida?}`) |
| `imagem` | `titulo?`, `src` (ex.: `img/figura.png`), `alt`, `legenda?` — também aceito como `imagem` + `alt` dentro de um bloco de `duas-colunas` |
| `pergunta` | `titulo?`, `pergunta`, `resposta` (string ou bloco) |

Texto aceita `` `código` `` e `**negrito**`. Novo layout = uma função nova no objeto `R` de `assets/slides.js`.
Teclas: ← → espaço, Home/End, **F** tela cheia; no celular, deslize.

## Publicar
Funciona em GitHub Pages e também abrindo `index.html` direto do pendrive (sem servidor, sem `fetch`).

## Atividades
Cada atividade em `assets/data.js` é um link: `{ id, titulo, descricao?, url, rotulo? }`. `url` pode ser externa (`https://...`) ou um arquivo local. Os itens de prática do `cronograma` apontam para ela pelo campo `atividade`. O cronograma não tem mais minutos.
`resposta` (opcional) é o link do arquivo de resposta; `rotuloResposta?` muda o texto do botão (padrão "Resposta"). Sem `resposta`, o botão simplesmente não aparece.
