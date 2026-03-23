const state = {
  currentPage: 1,
  itemsPerPage: 10,
  totalItems: 0,
  totalPages: 0,
  isLoading: false,
};

export function getCurrentPage()   { return state.currentPage; }
export function getItemsPerPage()  { return state.itemsPerPage; }
export function getTotalItems()    { return state.totalItems; }
export function getTotalPages()    { return state.totalPages; }
export function getIsLoading()     { return state.isLoading; }

export function setItemsPerPage(value) {
  state.itemsPerPage = Math.max(1, parseInt(value, 10));
  state.currentPage  = 1;
}

export function setTotals(total) {
  state.totalItems = total;
  state.totalPages = Math.ceil(total / state.itemsPerPage);
}

export function setLoading(flag) { state.isLoading = flag; }

export function changePage(delta) {
  const next = state.currentPage + delta;
  return goToPage(next);
}

export function goToPage(page) {
  const clamped = Math.min(Math.max(1, page), state.totalPages || 1);
  if (clamped === state.currentPage) return false;
  state.currentPage = clamped;
  return true;
}

export function goToFirst() { return goToPage(1); }

export function goToLast()  { return goToPage(state.totalPages); }

export function isFirstPage() { return state.currentPage <= 1; }
export function isLastPage()  { return state.currentPage >= state.totalPages; }