/**
 * utils.js — Funções utilitárias usadas em todas as páginas.
 */

// ─── Toast (Snackbar) ──────────────────────────────────────────
function showToast(msg, type = 'default') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type === 'green' ? 'toast--green' : type === 'red' ? 'toast--red' : ''}`;
  toast.textContent = msg;
  container.appendChild(toast);

  setTimeout(() => toast.remove(), 3100);
}

// ─── Badge do carrinho ─────────────────────────────────────────
async function atualizarBadgeCarrinho() {
  try {
    const data = await api.getCarrinho();
    const qtd = data?.data?.itens?.length ?? 0;
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = qtd;
      el.style.display = qtd > 0 ? 'flex' : 'none';
    });
  } catch (_) {}
}

// ─── Formatação de moeda ───────────────────────────────────────
function fmt(valor) {
  return `R$ ${Number(valor).toFixed(2).replace('.', ',')}`;
}

// ─── Formatar data ISO ─────────────────────────────────────────
function fmtData(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}

// ─── Imagem com fallback ───────────────────────────────────────
function imgEl(src, alt = '', emoji = '🍕') {
  const wrap = document.createElement('div');
  wrap.className = 'img-wrap';

  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.onerror = () => {
    wrap.innerHTML = `<span>${emoji}</span>`;
  };
  wrap.appendChild(img);
  return wrap;
}

// ─── URLSearchParams helper ────────────────────────────────────
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}
