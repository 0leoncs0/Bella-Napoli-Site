/**
 * promocao.js — Espelho do tela_promocao_terca.dart.
 */

document.addEventListener('DOMContentLoaded', async () => {
  atualizarBadgeCarrinho();

  const hoje = new Date();
  const isTerca = hoje.getDay() === 2; // 0=dom, 1=seg, 2=ter

  // Atualiza badge de status
  const statusEl = document.getElementById('promo-status');
  if (isTerca) {
    statusEl.textContent = '✅ Promoção ativa hoje!';
    statusEl.className = 'promo-status promo-status--ativa';
  } else {
    statusEl.textContent = '⏰ Válido toda terça-feira';
    statusEl.className = 'promo-status promo-status--inativa';
  }

  await carregarSalgadas(isTerca);
});

async function carregarSalgadas(isTerca) {
  const lista = document.getElementById('promo-list');
  lista.innerHTML = '<div class="spinner"></div>';

  const { data } = await api.getPizzas('Salgadas');

  lista.innerHTML = '';
  data.forEach((pizza, i) => {
    const precoPromo = pizza.preco * 0.7;
    const card = document.createElement('div');
    card.className = 'promo-card';
    card.style.animationDelay = `${i * 0.05}s`;

    card.innerHTML = `
      <div class="promo-card__img">
        <img src="${pizza.imagem}" alt="${pizza.nome}" onerror="this.outerHTML='<span style=font-size:30px>🍕</span>'">
      </div>
      <div class="promo-card__info">
        <div class="promo-card__nome">${pizza.nome}</div>
        <div class="promo-card__desc">${pizza.descricao}</div>
        <div class="preco-row">
          <span class="preco-original">${fmt(pizza.preco)}</span>
          <span class="preco-promo">${fmt(precoPromo)}</span>
        </div>
      </div>
      ${isTerca ? `<button class="btn btn--primary btn-pedir" data-id="${pizza.id}" data-preco="${precoPromo}" data-nome="${pizza.nome}">Pedir</button>` : ''}
    `;
    lista.appendChild(card);
  });

  // Eventos dos botões
  if (isTerca) {
    lista.querySelectorAll('.btn-pedir').forEach(btn => {
      btn.addEventListener('click', async () => {
        const { data: pizzaOriginal } = await api.getPizza(btn.dataset.id);
        const precoPromo = parseFloat(btn.dataset.preco);

        const pizzaPromo = {
          ...pizzaOriginal,
          nome: `${pizzaOriginal.nome} (Promoção Terça)`,
          preco: precoPromo,
        };

        const res = await api.adicionarAoCarrinho({
          pizza: pizzaPromo,
          quantidade: 1,
          adicionais: [],
          precoTotal: precoPromo,
        });

        if (res.success) {
          showToast(`${pizzaOriginal.nome} adicionada com 30% OFF! 🎉`, 'green');
          atualizarBadgeCarrinho();
        }
      });
    });
  }
}
