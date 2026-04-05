export const formatDate = (dateStr) => {
  const dt = new Date(dateStr);
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

export const getCategoryClass = (catKey) => {
  const map = {
    food: 'cat-food',
    shopping: 'cat-shopping',
    utilities: 'cat-utilities',
    entertainment: 'cat-entertainment',
    travel: 'cat-travel',
    health: 'cat-health',
    income: 'cat-income',
    transfer: 'cat-transfer'
  };
  return map[catKey] || 'cat-food';
};

export const getStatusClass = (status) => {
  const map = {
    success: 'st-success',
    pending: 'st-pending',
    failed: 'st-failed'
  };
  return map[status] || 'st-pending';
};

export const getStatusDotColor = (status) => {
  const map = {
    success: 'var(--green)',
    pending: 'var(--amber)',
    failed: 'var(--red)'
  };
  return map[status] || 'var(--amber)';
};