//se inicia dando click derecho en el index, y seleccionando live server para que aparezca el trabajo de la API y paginación
import { fetchProducts } from './api.js';
import {
  getCurrentPage, getItemsPerPage,
  setItemsPerPage, setTotals, setLoading,
  changePage, goToPage, goToFirst, goToLast,
} from './state.js';
import {
  showLoading, hideLoading,
  showError, hideError,
  renderProducts,
  updatePaginationUI,
} from './ui.js';

async function loadPage() {
  setLoading(true);
  hideError();
  showLoading();

  try {
    const page  = getCurrentPage();
    const limit = getItemsPerPage();
    const data  = await fetchProducts(page, limit);

    setTotals(data.total);
    renderProducts(data.products);
    updatePaginationUI();

  } catch (err) {
    console.error('[API Error]', err);
    showError(err.message || 'Error desconocido al cargar los datos.');
    renderProducts([]);
  } finally {
    setLoading(false);
    hideLoading();
  }
}

function handleNavigation(delta) {
  if (changePage(delta)) loadPage();
}

function handleGoToPage(page) {
  if (goToPage(page)) loadPage();
}

document.getElementById('btn-first').addEventListener('click', () => {
  if (goToFirst()) loadPage();
});

document.getElementById('btn-last').addEventListener('click', () => {
  if (goToLast()) loadPage();
});

document.getElementById('btn-prev').addEventListener('click', () => {
  handleNavigation(-1);
});

document.getElementById('btn-next').addEventListener('click', () => {
  handleNavigation(1);
});

document.querySelectorAll('.btn-jump').forEach(btn => {
  btn.addEventListener('click', () => {
    const delta = parseInt(btn.dataset.jump, 10);
    if (!isNaN(delta)) handleNavigation(delta);
  });
});

document.getElementById('page-pills').addEventListener('click', e => {
  const btn = e.target.closest('.pill:not(.active):not(.ellipsis)');
  if (btn?.dataset.page) handleGoToPage(parseInt(btn.dataset.page, 10));
});

document.getElementById('items-per-page').addEventListener('change', e => {
  setItemsPerPage(e.target.value);
  loadPage();
});

document.getElementById('retry-btn').addEventListener('click', () => {
  loadPage();
});

loadPage();