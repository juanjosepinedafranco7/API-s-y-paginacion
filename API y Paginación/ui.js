import {
  getCurrentPage, getTotalPages, getTotalItems,
  isFirstPage, isLastPage
} from './state.js';

const $ = id => document.getElementById(id);

const els = {
  grid: $('products-grid'),
  loading: $('loading-overlay'),
  error: $('error-message'),
  errorDetail: $('error-detail'),
  currentPage: $('current-page'),
  totalPages: $('total-pages'),
  totalItems: $('total-items-label'),
  pagePills: $('page-pills'),
  btnFirst: $('btn-first'),
  btnPrev: $('btn-prev'),
  btnNext: $('btn-next'),
  btnLast: $('btn-last'),
  btnJumpM5: $('btn-jump-minus5'),
  btnJumpM2: $('btn-jump-minus2'),
  btnJumpP2: $('btn-jump-plus2'),
  btnJumpP5: $('btn-jump-plus5'),
};

const escapeHtml = str => String(str).replace(/[&<>" ]/g, m => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
}[m] || m));

export const showLoading = () => {
  els.loading.hidden = false;
  els.grid.style.opacity = '0.4';
};

export const hideLoading = () => {
  els.loading.hidden = true;
  els.grid.style.opacity = '1';
};

export const showError = (msg = 'Error de conexión') => {
  els.errorDetail.textContent = msg;
  els.error.hidden = false;
};

export const hideError = () => els.error.hidden = true;

export function renderProducts(products) {
  els.grid.innerHTML = '';

  if (!products?.length) {
    els.grid.innerHTML = '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:3rem">No se encontraron productos.</p>';
    return;
  }

  const fragment = document.createDocumentFragment();
  products.forEach((p, i) => fragment.appendChild(buildProductCard(p, i)));
  els.grid.appendChild(fragment);
}

function buildProductCard(p, i) {
  const article = document.createElement('article');
  article.className = 'product-card';
  article.style.animationDelay = `${i * 0.04}s`;
  article.innerHTML = `
    <div class="card-image-wrap">
      <img src="${p.thumbnail || ''}" alt="${escapeHtml(p.title)}" loading="lazy" 
           onerror="this.src='https://via.placeholder.com/400x250/1a1d27/cc0000?text=Sin+imagen'"/>
      <span class="card-badge">${escapeHtml(p.category || 'producto')}</span>
    </div>
    <div class="card-body">
      ${p.brand ? `<span class="card-brand">${escapeHtml(p.brand)}</span>` : ''}
      <h2 class="card-title">${escapeHtml(p.title)}</h2>
      <p class="card-description">${escapeHtml(p.description || '')}</p>
      <div class="card-footer">
        <span class="card-price">$${Number(p.price).toFixed(2)}</span>
        <div>
          <div class="card-rating">★ <span>${Number(p.rating).toFixed(1)}</span></div>
          <div class="card-stock">${p.stock} en stock</div>
        </div>
      </div>
    </div>`;
  return article;
}

export function updatePaginationUI() {
  const current = getCurrentPage(), total = getTotalPages(), items = getTotalItems();

  els.currentPage.textContent = current;
  els.totalPages.textContent = total;
  els.totalItems.textContent = `(${items} productos)`;

  const atStart = isFirstPage(), atEnd = isLastPage();
  [els.btnFirst, els.btnPrev].forEach(b => b.disabled = atStart);
  [els.btnNext, els.btnLast].forEach(b => b.disabled = atEnd);

  els.btnJumpM5.disabled = els.btnJumpM2.disabled = current <= 1;
  els.btnJumpP5.disabled = els.btnJumpP2.disabled = current >= total;

  renderPagePills(current, total);
}

function renderPagePills(current, total) {
  els.pagePills.innerHTML = '';
  if (total <= 1) return;

  const range = (curr, tot) => {
    const s = new Set([1, tot]);
    for (let i = Math.max(1, curr - 2); i <= Math.min(tot, curr + 2); i++) s.add(i);
    const sorted = [...s].sort((a, b) => a - b);
    const res = [];
    sorted.forEach((p, i) => {
      if (i > 0 && p - sorted[i - 1] > 1) res.push('…');
      res.push(p);
    });
    return res;
  };

  const frag = document.createDocumentFragment();
  range(current, total).forEach(p => {
    const btn = document.createElement('button');
    btn.className = p === '…' ? 'pill ellipsis' : `pill${p === current ? ' active' : ''}`;
    btn.textContent = p;
    if (p !== '…' && p !== current) btn.dataset.page = p;
    frag.appendChild(btn);
  });
  els.pagePills.appendChild(frag);
}