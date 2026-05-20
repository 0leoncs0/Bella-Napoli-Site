/**
 * cardapio.js — Espelho do cardapio.dart + integração com API.
 */

let todasPizzas = [];
let categoriaAtual = getParam('categoria') || 'Todos';

document.addEventListener('DOMContentLoaded', async () => {
  atualizarBadgeCarrinho();
  await carregarCategorias();
  await carregarPizzas(categoriaAtual);
  atualizarTitulo();
});

async function carregarCategorias() {
  const filterBar = document.getElementById('filter-bar');
  const { data: cats } = await api.getCategorias();

  cats.forEach(cat => {
    const chip = document.createElement('button');
    chip.className = `chip ${cat === categoriaAtual ? 'chip--active' : 'chip--inactive'}`;
    chip.textContent = cat === 'Todos' ? '🍽 Todos' : cat;
    chip.dataset.cat = cat;
    chip.addEventListener('click', () => selecionarCategoria(cat));
    filterBar.appendChild(chip);
  });
}

function selecionarCategoria(cat) {
  categoriaAtual = cat;
  document.querySelectorAll('.chip').forEach(c => {
    c.classList.toggle('chip--active', c.dataset.cat === cat);
    c.classList.toggle('chip--inactive', c.dataset.cat !== cat);
  });
  atualizarTitulo();
  carregarPizzas(cat);
}

function atualizarTitulo() {
  const titulo = document.getElementById('page-title');
  if (titulo) titulo.textContent = categoriaAtual === 'Todos' ? 'Nosso Cardápio' : `Categoria: ${categoriaAtual}`;
}

async function carregarPizzas(categoria) {
  const lista = document.getElementById('pizza-list');
  lista.innerHTML = '<div class="spinner"></div>';

  const { data } = await api.getPizzas(categoria);
  todasPizzas = data;

  if (!data || data.length === 0) {
    lista.innerHTML = `
      <div class="empty-state">
        <div class="empty-state__icon">🍕</div>
        <div class="empty-state__title">Nenhum item encontrado</div>
        <div class="empty-state__sub">Tente outra categoria</div>
      </div>`;
    return;
  }

  lista.innerHTML = '';
  data.forEach((pizza, i) => {
    const card = document.createElement('a');
    card.className = 'pizza-card fade-up';
    card.style.animationDelay = `${i * 0.05}s`;
    card.href = `/pizza-detail.html?id=${pizza.id}`;

    const emojiMap = { Salgadas: '🍕', Doces: '🍫', Bebidas: '🥤', Combo: '🎁' };
    const emoji = emojiMap[pizza.categoria] || '🍕';

    card.innerHTML = `
      <div class="pizza-card__img">
        <img src="${pizza.imagem}" alt="${pizza.nome}" onerror="this.parentElement.innerHTML='<span style=font-size:32px>${emoji}</span>'">
      </div>
      <div class="pizza-card__info">
        <div class="pizza-card__nome">${pizza.nome}</div>
        <div class="pizza-card__desc">${pizza.descricao}</div>
      </div>
      <div class="pizza-card__preco">${fmt(pizza.preco)}</div>
    `;
    lista.appendChild(card);
  });
}
