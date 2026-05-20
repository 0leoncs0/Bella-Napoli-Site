/**
 * combo.js — Espelho do tela_combo_familia.dart.
 */

const PRECO_COMBO = 99.90;
let pizza1 = null;
let pizza2 = null;
let bebida = null;

let allPizzas  = [];
let allBebidas = [];

// Qual slot está sendo editado agora
let slotAtual = null;

document.addEventListener('DOMContentLoaded', async () => {
  atualizarBadgeCarrinho();

  const [resPizzas, resBebidas] = await Promise.all([
    api.getPizzas('Salgadas'),
    api.getPizzas('Bebidas'),
  ]);

  // Inclui doces nas pizzas do combo
  const { data: doces } = await api.getPizzas('Doces');
  allPizzas  = [...(resPizzas.data || []), ...(doces || [])];
  allBebidas = resBebidas.data || [];

  renderSlots();
  initBottomSheet();
  atualizarBotao();
});

// ─── Render dos 3 slots ───────────────────────────────────────
function renderSlots() {
  renderSlot('slot-pizza1', pizza1, 'Pizza 1', allPizzas);
  renderSlot('slot-pizza2', pizza2, 'Pizza 2', allPizzas);
  renderSlot('slot-bebida', bebida, 'Bebida',  allBebidas);
  atualizarEconomia();
}

function renderSlot(slotId, item, label, opcoes) {
  const wrap = document.getElementById(slotId);
  if (!wrap) return;

  if (!item) {
    wrap.innerHTML = `
      <button class="select-btn" data-slot="${slotId}" data-label="${label}">
        <span>＋</span> Escolher ${label}
      </button>`;
  } else {
    const emoji = item.categoria === 'Bebidas' ? '🥤' : item.categoria === 'Doces' ? '🍫' : '🍕';
    wrap.innerHTML = `
      <div class="selected-item">
        <div class="selected-item__img">
          <img src="${item.imagem}" alt="${item.nome}" onerror="this.outerHTML='<span style=font-size:24px>${emoji}</span>'">
        </div>
        <div class="selected-item__info">
          <div class="selected-item__nome">${item.nome}</div>
          <div class="selected-item__preco">${fmt(item.preco)}</div>
        </div>
        <button class="selected-item__change" data-slot="${slotId}" data-label="${label}">Trocar</button>
      </div>`;
  }

  // Re-bind de cliques
  wrap.querySelectorAll('[data-slot]').forEach(btn => {
    btn.addEventListener('click', () => abrirBottomSheet(slotId, label, opcoes));
  });
}

// ─── Bottom Sheet ─────────────────────────────────────────────
function initBottomSheet() {
  const overlay = document.getElementById('sheet-overlay');
  const closeBtn = document.getElementById('sheet-close');

  overlay.addEventListener('click', e => { if (e.target === overlay) fecharBottomSheet(); });
  closeBtn.addEventListener('click', fecharBottomSheet);
}

function abrirBottomSheet(slotId, label, opcoes) {
  slotAtual = slotId;
  document.getElementById('sheet-title').textContent = `Escolher ${label}`;

  const list = document.getElementById('sheet-list');
  list.innerHTML = '';

  opcoes.forEach(pizza => {
    const emoji = pizza.categoria === 'Bebidas' ? '🥤' : pizza.categoria === 'Doces' ? '🍫' : '🍕';
    const el = document.createElement('div');
    el.className = 'sheet-item';
    el.innerHTML = `
      <div class="sheet-item__img">
        <img src="${pizza.imagem}" alt="${pizza.nome}" onerror="this.outerHTML='<span style=font-size:22px>${emoji}</span>'">
      </div>
      <div class="sheet-item__info">
        <div class="sheet-item__nome">${pizza.nome}</div>
        <div class="sheet-item__desc">${pizza.descricao}</div>
      </div>
      <div class="sheet-item__preco">${fmt(pizza.preco)}</div>
    `;
    el.addEventListener('click', () => selecionarItem(pizza));
    list.appendChild(el);
  });

  document.getElementById('sheet-overlay').classList.add('open');
}

function fecharBottomSheet() {
  document.getElementById('sheet-overlay').classList.remove('open');
  slotAtual = null;
}

function selecionarItem(pizza) {
  if (slotAtual === 'slot-pizza1')  pizza1 = pizza;
  else if (slotAtual === 'slot-pizza2') pizza2 = pizza;
  else if (slotAtual === 'slot-bebida') bebida  = pizza;

  fecharBottomSheet();
  renderSlots();
  atualizarBotao();
}

// ─── Botão de adicionar combo ─────────────────────────────────
function atualizarEconomia() {
  const totalSemDesconto = (pizza1?.preco || 0) + (pizza2?.preco || 0) + (bebida?.preco || 0);
  const economia = totalSemDesconto - PRECO_COMBO;
  const ecEl = document.getElementById('combo-economia');
  if (economia > 0 && pizza1 && pizza2 && bebida) {
    ecEl.textContent = `Você economiza ${fmt(economia)}!`;
    ecEl.style.display = 'inline-block';
  } else {
    ecEl.style.display = 'none';
  }
}

function atualizarBotao() {
  const btn = document.getElementById('btn-add-combo');
  const comboCompleto = pizza1 && pizza2 && bebida;
  btn.disabled = !comboCompleto;
  btn.textContent = comboCompleto
    ? `Adicionar Combo — ${fmt(PRECO_COMBO)}`
    : 'Selecione os 3 itens para continuar';
}

document.getElementById('btn-add-combo')?.addEventListener('click', async () => {
  if (!pizza1 || !pizza2 || !bebida) return;

  const pizzaCombo = {
    id: 0,
    nome: `Combo Família (${pizza1.nome} + ${pizza2.nome} + ${bebida.nome})`,
    descricao: `2 pizzas + 1 bebida — ${pizza1.nome}, ${pizza2.nome}, ${bebida.nome}`,
    preco: PRECO_COMBO,
    imagem: pizza1.imagem,
    categoria: 'Combo',
  };

  const res = await api.adicionarAoCarrinho({
    pizza: pizzaCombo,
    quantidade: 1,
    adicionais: [],
    precoTotal: PRECO_COMBO,
  });

  if (res.success) {
    showToast('Combo Família adicionado ao carrinho! 🎉', 'green');
    atualizarBadgeCarrinho();
    // Reset
    pizza1 = pizza2 = bebida = null;
    renderSlots();
    atualizarBotao();
  }
});
