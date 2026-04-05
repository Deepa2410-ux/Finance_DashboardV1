import { useState, useMemo } from 'react';
import { INITIAL_TRANSACTIONS } from '../data/transactions';

export const useTransactions = (currentUser, searchQuery, categoryFilter, sortBy) => {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);

  const getVisibleTransactions = useMemo(() => {
    const isAdmin = currentUser === 'admin'; // simplified, but you can use USERS role
    let filtered = isAdmin ? transactions : transactions.filter(t => t.user === currentUser);
    
    if (categoryFilter !== 'all') {
      filtered = filtered.filter(t => t.type === categoryFilter || t.catKey === categoryFilter);
    }
    
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.merchant.toLowerCase().includes(q) ||
        t.cat.toLowerCase().includes(q) ||
        t.ref.toLowerCase().includes(q)
      );
    }
    
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (sortBy === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (sortBy === 'amount-desc') return Math.abs(b.amount) - Math.abs(a.amount);
      if (sortBy === 'amount-asc') return Math.abs(a.amount) - Math.abs(b.amount);
      return 0;
    });
    
    return filtered;
  }, [transactions, currentUser, searchQuery, categoryFilter, sortBy]);

  const addTransaction = (tx) => {
    const newId = Math.max(...transactions.map(t => t.id), 0) + 1;
    setTransactions([...transactions, { ...tx, id: newId, status: 'success', ref: `UPI/MANUAL${newId}` }]);
  };

  const updateTransaction = (id, updatedTx) => {
    setTransactions(transactions.map(t => t.id === id ? { ...t, ...updatedTx } : t));
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return {
    transactions,
    visibleTransactions: getVisibleTransactions,
    addTransaction,
    updateTransaction,
    deleteTransaction
  };
};