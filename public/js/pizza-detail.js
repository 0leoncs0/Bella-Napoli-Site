/**
 * pizza-detail.js — Espelho do pizza_detail_page.dart.
 */

let pizza = null;
let quantidade = 1;
let extraQueijo = false;
let bordaRecheada = false;

document.addEventListener('DOMContentLoaded', async () => {
  atualizarBadgeCarrinho();
  const id = getParam('id');
  if (!id) { window.location.href = '/cardapio.html'; return; }

  const { data } = await api.getPizza(id);
  pizza = data;
  renderDetalhe();
});

function calcPreco() {
  let p = pizza.preco;
  if (extraQueijo)  p += 5;
  if (bordaRecheada) p += 8;
  return p * quantidade;
}

function renderDetalhe() {
  document.title = `${pizza.nome} — Bella Napoli`;
  document.getElementById('page-title').textContent = pizza.nome;

  // Imagem
  const imgWrap = document.getElementById('detail-img');
  const emojiMap = { Salgadas: '🍕', Doces: '🍫', Bebidas: '🥤' };
  imgWrap.innerHTML = `<img src="${pizza.imagem}" alt="${pizza.nome}"
    onerror="this.outerHTML='<span class=detail-img-placeholder>${emojiMap[pizza.categoria] || '🍕'}</span>'">`;

  // Infos
  document.getElementById('detail-nome').textContent = pizza.nome;
  document.getElementById('detail-desc').textContent = pizza.descricao;

  // Adicionais (somente pizzas salgadas)
  const adicWrap = document.getElementById('adicionais-wrap');
  if (pizza.categoria === 'Salgadas') {
    adicWrap.style.display = 'block';
    document.getElementById('cb-queijo').addEventListener('change', e => {
      extraQueijo = e.target.checked;
      atualizarBotao();
    });
    document.getElementById('cb-borda').addEventListener('change', e => {
      bordaRecheada = e.target.checked;
      atualizarBotao();
    });
  } else {
    adicWrap.style.display = 'none';
  }

  // Controles de quantidade
  document.getElementById('btn-menos').addEventListener('click', () => {
    if (quantidade > 1) { quantidade--; atualizarQtd(); }
  });
  document.getElementById('btn-mais').addEventListener('click', () => {
    quantidade++;
    atualizarQtd();
  });

  // Botão adicionar
  document.getElementById('btn-add').addEventListener('click', adicionarAoCarrinho);

  atualizarBotao();
}

function atualizarQtd() {
  document.getElementById('qty-val').textContent = quantidade;
  document.getElementById('btn-menos').disabled = quantidade <= 1;
  atualizarBotao();
}

function atualizarBotao() {
  const total = calcPreco();
  document.getElementById('btn-add').textContent = `Adicionar • ${fmt(total)}`;
}

async function adicionarAoCarrinho() {
  const adicionais = [];
  if (extraQueijo)  adicionais.push('Extra queijo');
  if (bordaRecheada) adicionais.push('Borda recheada');

  const item = {
    pizza,
    quantidade,
    adicionais,
    precoTotal: calcPreco(),
  };

  const res = await api.adicionarAoCarrinho(item);
  if (res.success) {
    showToast(`${pizza.nome} adicionada ao carrinho 🍕`, 'green');
    atualizarBadgeCarrinho();
  } else {
    showToast(res.message || 'Erro ao adicionar', 'red');
  }
}
