
  // Mostra a rota tentada no painel de diagnóstico
  (function () {
    const el = document.getElementById('rotaAtual');
    if (!el) return;
    let rota = window.location.pathname + window.location.search + window.location.hash;
    // Limita o tamanho para não quebrar o layout
    if (rota.length > 48) rota = '…' + rota.slice(-45);
    el.textContent = rota || '/';
  })();