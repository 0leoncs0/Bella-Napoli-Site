/**
 * carrinho.js — Espelho do carrinho.dart.
 */

document.addEventListener('DOMContentLoaded', async () => {
  atualizarBadgeCarrinho();
  await renderCarrinho();
});

async function renderCarrinho() {
  const root = document.getElementById('cart-root');
  root.innerHTML = '<div class="spinner"></div>';

  const { data } = await api.getCarrinho();
  const itens  = data?.itens  || [];
  const total  = data?.total  ?? 0;

  if (itens.length === 0) {
    root.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🛒</div>
        <div class="empty-state__title">Seu carrinho está vazio</div>
        <div class="empty-state__sub">Adicione pizzas deliciosas para começar!</div>
        <a href="/cardapio.html" class="btn btn--primary" style="margin-top:16px">Ver Cardápio</a>
      </div>`;
    document.getElementById('cart-footer').style.display = 'none';
    return;
  }

  document.getElementById('cart-footer').style.display = 'block';
  document.getElementById('cart-total-val').textContent = fmt(total);

  const lista = document.createElement('div');
  lista.className = 'cart-list cart-scroll-area';

  itens.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'cart-item';
    el.style.animationDelay = `${i * 0.05}s`;
    const emoji = item.pizza?.categoria === 'Bebidas' ? '🥤' : item.pizza?.categoria === 'Doces' ? '🍫' : '🍕';

    el.innerHTML = `
      <div class="cart-item__img">
        <img src="${item.pizza?.imagem || ''}" alt="${item.pizza?.nome || ''}"
          onerror="this.outerHTML='<span style=font-size:26px>${emoji}</span>'">
      </div>
      <div class="cart-item__info">
        <div class="cart-item__nome">${item.pizza?.nome || 'Item'}</div>
        <div class="cart-item__qtd">Qtd: ${item.quantidade}</div>
        ${item.adicionais?.length ? `<div class="cart-item__adicionais">+ ${item.adicionais.join(', ')}</div>` : ''}
      </div>
      <div class="cart-item__right">
        <div class="cart-item__preco">${fmt(item.precoTotal)}</div>
        <button class="cart-item__del" aria-label="Remover" data-index="${i}">🗑</button>
      </div>
    `;
    lista.appendChild(el);
  });

  root.innerHTML = '';
  root.appendChild(lista);

  root.querySelectorAll('.cart-item__del').forEach(btn => {
    btn.addEventListener('click', async () => {
      const res = await api.removerDoCarrinho(btn.dataset.index);
      if (res.success) {
        showToast('Item removido', 'red');
        atualizarBadgeCarrinho();
        await renderCarrinho();
      }
    });
  });
}

document.getElementById('btn-checkout')?.addEventListener('click', () => {
  window.location.href = '/checkout.html';
});
