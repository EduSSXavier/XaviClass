// Página inicial e página principal da aula: modelos que leem data.js
const C = window.CURSOS, app = document.getElementById('app'), page = document.body.dataset.page;
document.title = C.titulo;

app.innerHTML = `
    <div class="wrap">
        <span class="tag">${esc(C.instituicao)} · ${esc(C.semestre)}</span>
        <h1>${fmt(C.titulo)}</h1>
        <div class="grid">
          ${C.ucs.map(uc => 
              `<a class="card" href="${uc.link}">
              <span class="num">UC ${uc.id}</span>
              <h3>${fmt(uc.titulo)}</h3>
              <small>${uc.horario} </small></a>`).join('')}
        </div>
    </div>`;

// <p class="lead">${fmt(C.subtitulo)}</p>
// <p>${fmt(uc.resumo)}</p>