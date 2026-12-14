// ============================================================
// NAVEGAÇÃO COMPARTILHADA DE SLIDES · NEON CLASS
// Usado por todos os arquivos /aulas/*-slides.html
// Requer no HTML:
//   - elementos .slide (um por slide)
//   - #indicador, #progressBar, #btnAnterior, #btnProximo
// ============================================================
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const slides = document.querySelectorAll('.slide');
    if (!slides.length) return; // não é uma página de slides

    const total = slides.length;
    const indicador = document.getElementById('indicador');
    const progressBar = document.getElementById('progressBar');
    const btnAnterior = document.getElementById('btnAnterior');
    const btnProximo = document.getElementById('btnProximo');

    let slideAtual = 0;

    function atualizar() {
      slides.forEach((s, i) => s.classList.toggle('ativo', i === slideAtual));

      // NOVO: resetar o scroll de todos os slides ao trocar
      document.querySelectorAll('.slide-scroll').forEach(el => { el.scrollTop = 0; });

      if (indicador) indicador.textContent = `${slideAtual + 1} / ${total}`;
      if (progressBar) progressBar.style.width = `${((slideAtual + 1) / total) * 100}%`;
      if (btnAnterior) btnAnterior.disabled = slideAtual === 0;
      if (btnProximo) btnProximo.disabled = slideAtual === total - 1;
    }

    function mudarSlide(delta) {
      const novo = slideAtual + delta;
      if (novo < 0 || novo >= total) return;
      slideAtual = novo;
      atualizar();
    }

    // Expor globalmente para os botões com onclick="mudarSlide(...)"
    window.mudarSlide = mudarSlide;

    // Teclado: ← → PageUp PageDown Home End
    document.addEventListener('keydown', (e) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          mudarSlide(1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          mudarSlide(-1);
          break;
        case 'Home':
          e.preventDefault();
          slideAtual = 0;
          atualizar();
          break;
        case 'End':
          e.preventDefault();
          slideAtual = total - 1;
          atualizar();
          break;
      }
    });

    // Swipe em dispositivos móveis
    let touchStartX = 0;
    document.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) > 60) {
        mudarSlide(deltaX < 0 ? 1 : -1);
      }
    }, { passive: true });

    // Inicialização
    atualizar();
  });
})();