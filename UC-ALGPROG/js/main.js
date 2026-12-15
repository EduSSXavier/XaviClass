(function () {
  // ==================== RENDERIZAÇÃO DA LISTA DE AULAS ====================
  function renderAulas() {
    const container = document.getElementById('aulas-container');
    if (!container) return;

    const aulas = window.AULAS_DATA || [];
    let html = '';

    aulas.forEach(aula => {
      html += `
        <a href="${aula.arquivo}" class="aula-card glass-card">
          <div class="card-header">
            <span class="aula-numero">AULA ${aula.numero}</span>
            <i class="fas fa-microchip" style="color: #0ff; font-size: 1.5rem; text-shadow: 0 0 15px #0ff;"></i>
          </div>
          <div class="aula-titulo">${aula.titulo}</div>
          <div class="aula-meta">
            <i class="fas fa-arrow-right"></i> Acessar conteúdo completo
          </div>
        </a>
      `;
    });

    container.innerHTML = html;
  }

  // ==================== RENDERIZAÇÃO DA LISTA DE AVALIAÇÕES ====================
  function renderAvaliacoes() {
    const container = document.getElementById('avaliacoes-container');
    if (!container) return;

    const avaliacoes = window.AVALIACOES_DATA || [];
    let html = '';

    avaliacoes.forEach(av => {
      html += `
        <a href="${av.arquivo}" class="avaliacao-card glass-card">
          <div class="avaliacao-header">
            <span class="avaliacao-tipo"><i class="fas fa-exclamation-triangle" style="margin-right: 8px;"></i>${av.tipo}</span>
            <span class="avaliacao-data">${av.data}</span>
          </div>
          <div class="avaliacao-titulo">${av.titulo}</div>
          <div class="avaliacao-peso"><i class="fas fa-weight-hanging"></i> ${av.peso}</div>
          <div class="avaliacao-desc">${av.descricao}</div>
          <span class="avaliacao-link"><i class="fas fa-external-link-alt"></i> Acessar detalhes</span>
        </a>
      `;
    });

    container.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAulas();
    renderAvaliacoes();
  });
})();