(function () {
  // ==================== RENDERIZAÇÃO DA LISTA DE MATERIAIS ====================
  function renderMateriais() {
    const container = document.getElementById('aulas-container');
    if (!container) return;

    const materiais = window.MATERIAIS_DATA || [];
    let html = '';

    materiais.forEach(material => {
      html += `
        <a href="${material.arquivo}" class="aula-card glass-card">
          <div class="card-header">
            <span class="aula-numero">MATERIAL ${material.numero}</span>
            <i class="fas fa-microchip" style="color: #0ff; font-size: 1.5rem; text-shadow: 0 0 15px #0ff;"></i>
          </div>
          <div class="aula-titulo">${material.titulo}</div>
          <div class="aula-meta">
            <i class="fas fa-arrow-right"></i> Acessar conteúdo completo
          </div>
        </a>
      `;
    });

    container.innerHTML = html;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderMateriais();
  });
})();