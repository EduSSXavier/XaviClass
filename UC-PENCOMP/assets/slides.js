// Visualizador de slides: carrega assets/<id>.js (cada um chama registrarSlides) e renderiza por tipo.
const C = window.CURSO, root = document.getElementById('deck'), REG = (window.SLIDES = {});
window.registrarSlides = d => { REG[d.id] = d; };
const loadDeck = id => REG[id] ? Promise.resolve(REG[id]) : new Promise((ok, no) => {
  const s = document.createElement('script'); s.src = `assets/${id}.js`;
  s.onload = () => REG[id] ? ok(REG[id]) : no(new Error(`assets/${id}.js não chamou registrarSlides com id "${id}"`));
  s.onerror = () => no(new Error(`Arquivo assets/${id}.js não encontrado`));
  document.head.appendChild(s);
});

const lista = it => `<ul>${it.map(i => typeof i === 'string' ? `<li>${fmt(i)}</li>` : `<li>${fmt(i.texto)}${i.itens ? lista(i.itens) : ''}</li>`).join('')}</ul>`;
const cod = c => `<pre><code>${hl(c)}</code></pre>`;
const img = (src, alt) => `<img class="fig" src="${esc(src)}" alt="${esc(alt || '')}">`;
const saida = s => s ? `<div class="out"><span>Saída</span><pre>${esc(s)}</pre></div>` : '';
const bloco = b => typeof b === 'string' ? `<p>${fmt(b)}</p>`
  : `${b.titulo ? `<h3>${fmt(b.titulo)}</h3>` : ''}${b.texto ? `<p>${fmt(b.texto)}</p>` : ''}${b.itens ? lista(b.itens) : ''}${b.codigo ? cod(b.codigo) : ''}${b.imagem ? img(b.imagem, b.alt) : ''}${saida(b.saida)}`;

// Um renderizador por "tipo" de slide. Para criar um novo layout, basta acrescentar uma entrada aqui.
const R = {
  capa: s => `<div class="cover">${s.rotulo ? `<span class="tag">${fmt(s.rotulo)}</span>` : ''}<h1>${fmt(s.titulo)}</h1>${s.subtitulo ? `<p class="sub">${fmt(s.subtitulo)}</p>` : ''}</div>`,
  topicos: s => lista(s.itens),
  resumo: s => lista(s.itens),
  destaque: s => `<div class="call">${s.rotulo ? `<span class="tag">${fmt(s.rotulo)}</span><br>` : ''}${fmt(s.texto)}</div>`,
  passos: s => `<ol class="steps">${s.passos.map(p => `<li>${p.titulo ? `<strong>${fmt(p.titulo)}</strong> — ` : ''}${fmt(p.texto)}</li>`).join('')}</ol>`,
  codigo: s => `${cod(s.codigo)}${saida(s.saida)}${s.legenda ? `<p class="cap">${fmt(s.legenda)}</p>` : ''}`,
  imagem: s => `<figure>${img(s.src, s.alt)}${s.legenda ? `<figcaption class="cap">${fmt(s.legenda)}</figcaption>` : ''}</figure>`,
  tabela: s => `<table><tr>${s.colunas.map(c => `<th>${fmt(c)}</th>`).join('')}</tr>${s.linhas.map(l => `<tr>${l.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</table>`,
  'duas-colunas': s => `<div class="cols"><div>${bloco(s.esquerda)}</div><div>${bloco(s.direita)}</div></div>`,
  pergunta: s => `<p class="call">${fmt(s.pergunta)}</p><p><button class="rev">Mostrar resposta</button></p><div class="ans" hidden>${bloco(s.resposta)}</div>`,
};

(async () => {
  const q = new URLSearchParams(location.search), $ = id => document.getElementById(id);
  let ids = (q.get('deck') || '').split(',').filter(Boolean);
  const aula = q.get('aula') ? C.aulas.find(a => a.id === q.get('aula')) : C.aulas.find(a => (a.slides || []).includes(ids[0]));
  if (q.get('aula') && aula) ids = aula.slides;
  $('back').href = aula ? `aula.html?aula=${aula.id}` : 'index.html';
  let decks;
  try { decks = await Promise.all(ids.map(loadDeck)); }
  catch (e) { root.innerHTML = `<section class="slide on"><h2>Não foi possível carregar</h2><p>${esc(e.message || 'Informe ?deck=aulaXX-slideYY ou ?aula=XX')}</p></section>`; return; }
  const all = decks.flatMap(d => d.slides.map(s => ({ ...s, _d: d.titulo })));
  root.innerHTML = all.map(s => `<section class="slide" data-t="${s.tipo}">${s.tipo !== 'capa' && s.titulo ? `<h2>${fmt(s.titulo)}</h2>` : ''}${(R[s.tipo] || (() => `<p>Tipo de slide desconhecido: <code>${esc(s.tipo)}</code></p>`))(s)}</section>`).join('');
  const secs = [...root.children]; let i = 0;
  const go = n => {
    i = Math.max(0, Math.min(n, all.length - 1));
    secs.forEach((e, k) => e.classList.toggle('on', k === i));
    $('cnt').textContent = `${i + 1} / ${all.length}`; $('dn').textContent = all[i]._d;
    $('bar').style.width = `${(i + 1) / all.length * 100}%`; try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { /* file:// */ }
  };
  go((parseInt(location.hash.slice(1)) || 1) - 1);
  root.addEventListener('click', e => { const b = e.target.closest('.rev'); if (b) { b.parentElement.nextElementSibling.hidden = false; b.hidden = true; } });
  $('prev').onclick = () => go(i - 1); $('next').onclick = () => go(i + 1);
  $('fs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  addEventListener('keydown', e => {
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(i + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) go(i - 1);
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(all.length - 1);
    else if (e.key === 'f' || e.key === 'F') $('fs').onclick();
  });
  let x0; addEventListener('touchstart', e => x0 = e.touches[0].clientX);
  addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 60) go(i + (d < 0 ? 1 : -1)); });
})();
