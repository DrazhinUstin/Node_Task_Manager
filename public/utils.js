function debounce(fn, delay = 500) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

function generatePagination(currentPage, totalPages) {
  if (totalPages <= 1) {
    return null;
  }

  let pagination = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (currentPage > 1) {
    pagination = ['<', ...pagination];
  }

  if (currentPage < totalPages) {
    pagination = [...pagination, '>'];
  }

  return pagination;
}

export { debounce, generatePagination };
