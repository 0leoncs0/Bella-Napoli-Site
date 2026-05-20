/**
 * checkout.js — Espelho do checkout.dart.
 */

let pagamentoSelecionado = 'Dinheiro';

document.addEventListener('DOMContentLoaded', async () => {
  await renderResumo();
  initPagamento();
});

async function renderResumo() {
  const { data } = await api.getCarrinho();
  const itens = data?.itens || [];
  const total = data?.total ?? 0;

  if (itens.length === 0) {
    window.location.href = '/carrinho.html';
    return;
  }

  const resumoItens = document.getElementById('resumo-itens');
  resumoItens.innerHTML = '';
  itens.forEach(item => {
    const row = document.createElement('div');
    row.className = 'resumo-item';
    row.innerHTML = `
      <span>${item.quantidade}x ${item.pizza?.nome}</span>
      <span>${fmt(item.precoTotal)}</span>
    `;
    resumoItens.appendChild(row);
  });

  document.getElementById('resumo-total').textContent = fmt(total);
}

function initPagamento() {
  document.querySelectorAll('.pag-option').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pag-option').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      pagamentoSelecionado = btn.dataset.pag;
    });
  });

  // Seleciona "Dinheiro" por padrão
  document.querySelector('[data-pag="Dinheiro"]')?.classList.add('selected');
}

document.getElementById('btn-confirmar')?.addEventListener('click', async () => {
  const endereco = document.getElementById('input-endereco').value.trim();

  if (!endereco) {
    document.getElementById('input-endereco').classList.add('error');
    showToast('Informe o endereço de entrega!', 'red');
    return;
  }
  document.getElementById('input-endereco').classList.remove('error');

  const res = await api.criarPedido({ endereco, pagamento: pagamentoSelecionado });

  if (res.success) {
    // Mostra dialog de confirmação
    document.getElementById('modal-overlay').classList.add('open');
  } else {
    showToast(res.message || 'Erro ao confirmar pedido', 'red');
  }
});

document.getElementById('btn-modal-ok')?.addEventListener('click', () => {
  window.location.href = '/meus-pedidos.html';
});
