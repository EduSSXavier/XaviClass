// Página inicial e página principal da aula: modelos que leem data.js
const C = window.CURSO, app = document.getElementById('app'), page = document.body.dataset.page;
document.title = C.titulo;

if (page === 'index') {
  app.innerHTML = `<div class="wrap"><span class="tag">${esc(C.instituicao)} · ${esc(C.semestre)}</span>
    <h1>${fmt(C.titulo)}</h1><p class="lead">${fmt(C.subtitulo)}</p>
    <div class="grid">${C.aulas.map(a => `<a class="card" href="aula.html?aula=${a.id}">
      <span class="num">AULA ${a.id}</span><h3>${fmt(a.titulo)}</h3><p>${fmt(a.resumo)}</p>
      <small>${(a.slides || []).length} conjunto(s) de slides</small></a>`).join('')}</div></div>`;
} else {
  const i = C.aulas.findIndex(a => a.id === new URLSearchParams(location.search).get('aula')), a = C.aulas[i];
  if (!a) app.innerHTML = '<div class="wrap"><h1>Aula não encontrada</h1><a href="index.html">← Voltar ao menu</a></div>';
  else {
    document.title = `Aula ${a.id} · ${a.titulo}`;

    const at = id => (a.atividades || []).find(t => t.id === id);
    const ext = t => `href="${esc(t?.url || '#')}" target="_blank" rel="noopener"`;
    const step = s => s.tipo === 'exposicao'
      ? `<a class="step" href="slides.html?deck=${s.deck}"><span>▶ Exposição</span><b>${fmt(s.titulo)}</b></a>`
      : `<a class="step pratica" ${ext(at(s.atividade))}><span>✎ Prática</span><b>${fmt(s.titulo)}</b><small>↗</small></a>`;
    const nav = (b, rot) => b ? `<a class="btn" href="aula.html?aula=${b.id}">${rot}</a>` : '<span></span>';

    /*
    --- Código originaç com roteiro e conteúdo -----
    app.innerHTML = `<div class="wrap"><a href="index.html">← Menu de aulas</a><br><br>
      <span class="tag">Aula ${a.id}</span><h1>${fmt(a.titulo)}</h1><p class="lead">${fmt(a.resumo)}</p>
      ${(a.slides || []).length ? `<a class="btn" href="slides.html?aula=${a.id}">▶ Apresentar aula completa</a>` : ''}
      <h2>Objetivos</h2><ul class="obj">${(a.objetivos || []).map(o => `<li>${fmt(o)}</li>`).join('')}</ul>
      <h2>Roteiro</h2><div class="tl">${(a.cronograma || []).map(step).join('')}</div>
      ${(a.conteudo || []).length ? `<h2>Conteúdo da aula</h2><div class="txt">${a.conteudo.map(s => `<h3>${fmt(s.titulo)}</h3>${par(s.texto)}`).join('')}</div>` : ''} 
      ${(a.atividades || []).length ? `<h2>Atividades</h2><div class="tl">${a.atividades.map(t => `<div class="step pratica" id="${t.id}"><span>✎ Atividade</span><b>${fmt(t.titulo)}${t.descricao ? `<br><em class="desc">${fmt(t.descricao)}</em>` : ''}</b><div class="acts"><a class="lnk" ${ext(t)}>${esc(t.rotulo || 'Abrir')} ↗</a>${t.resposta ? `<a class="lnk resp" href="${esc(t.resposta)}" target="_blank" rel="noopener">${esc(t.rotuloResposta || 'Resposta')} ↗</a>` : ''}</div></div>`).join('')}</div>` : ''}
      ${(a.referencias || []).length ? `<h2>Referências</h2><ul class="obj">${a.referencias.map(r => `<li>${fmt(r)}</li>`).join('')}</ul>` : ''}
      <div class="nav2">${nav(C.aulas[i - 1], '← Aula anterior')}${nav(C.aulas[i + 1], 'Próxima aula →')}</div></div>`;
    */
  
    app.innerHTML = `<div class="wrap"><a href="index.html">← Menu de aulas</a><br><br>
      <span class="tag">Aula ${a.id}</span><h1>${fmt(a.titulo)}</h1><p class="lead">${fmt(a.resumo)}</p>
      ${(a.slides || []).length ? `<a class="btn" href="slides.html?aula=${a.id}">▶ Apresentar aula completa</a>` : ''}
      <h2>Objetivos</h2><ul class="obj">${(a.objetivos || []).map(o => `<li>${fmt(o)}</li>`).join('')}</ul>
      ${(a.atividades || []).length ? `<h2>Atividades</h2><div class="tl">${a.atividades.map(t => `<div class="step pratica" id="${t.id}"><span>✎ Atividade</span><b>${fmt(t.titulo)}${t.descricao ? `<br><em class="desc">${fmt(t.descricao)}</em>` : ''}</b><div class="acts"><a class="lnk" ${ext(t)}>${esc(t.rotulo || 'Abrir')} ↗</a>${t.resposta ? `<a class="lnk resp" href="${esc(t.resposta)}" target="_blank" rel="noopener">${esc(t.rotuloResposta || 'Resposta')} ↗</a>` : ''}</div></div>`).join('')}</div>` : ''}
      ${(a.referencias || []).length ? `<h2>Referências</h2><ul class="obj">${a.referencias.map(r => `<li>${fmt(r)}</li>`).join('')}</ul>` : ''}
      <div class="nav2">${nav(C.aulas[i - 1], '← Aula anterior')}${nav(C.aulas[i + 1], 'Próxima aula →')}</div></div>`;
  }
}
