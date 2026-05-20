/**
 * meus-pedidos.js — Espelho do meus_pedidos.dart.
 */

document.addEventListener('DOMContentLoaded', async () => {
  atualizarBadgeCarrinho();
  await renderPedidos();
});

async function renderPedidos() {
  const root = document.getElementById('pedidos-root');
  root.innerHTML = '<div class="spinner"></div>';

  const { data: pedidos } = await api.getPedidos();

  if (!pedidos || pedidos.length === 0) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">📋</div>
        <div class="empty-state__title">Nenhum pedido realizado</div>
        <div class="empty-state__sub">Faça seu primeiro pedido!</div>
        <a href="/" class="btn btn--primary" style="margin-top:16px">Ir para Início</a>
      </div>`;
    return;
  }

  root.innerHTML = '';
  const lista = document.createElement('div');
  lista.className = 'pedidos-list';

  pedidos.forEach((pedido, i) => {
    const card = document.createElement('div');
    card.className = 'pedido-card';
    card.style.animationDelay = `${i * 0.07}s`;

    const itensHtml = pedido.itens.map(item => {
      const adic = item.adicionais?.length ? ` • ${item.adicionais.join(', ')}` : '';
      return `<div class="pedido-item-linha">${item.quantidade}x ${item.pizza?.nome}${adic}</div>`;
    }).join('');

    card.innerHTML = `
      <div class="pedido-card__header">
        <span class="pedido-num">Pedido #${pedido.numero}</span>
        <span class="status-badge status-badge--preparo">🍕 ${pedido.status}</span>
      </div>
      <div class="pedido-card__body">
        <div class="pedido-itens-label">Itens do pedido</div>
        ${itensHtml}
        <div class="pedido-data">${fmtData(pedido.criadoEm)}</div>
      </div>
      <div class="pedido-card__footer">
        <span class="pedido-total-label">Total</span>
        <span class="pedido-total-val">${fmt(pedido.total)}</span>
      </div>
    `;
    lista.appendChild(card);
  });

  root.appendChild(lista);
}
