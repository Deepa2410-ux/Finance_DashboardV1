import React from 'react';
import TransactionRow from '../components/TransactionRow';
import { USERS } from '../data/users';

const Transactions = ({ currentUser, visibleTransactions, categoryFilter, setCategoryFilter, sortBy, setSortBy, onOpenModal, onEdit, onDelete }) => {
  const isAdmin = USERS[currentUser].role === 'admin';

  return (
    <div className="page active">
      <div className="page-header">
        <div className="page-h">Transactions</div>
        <div className="page-sub">{isAdmin ? 'All users — full transaction history' : `${USERS[currentUser].name} — your transactions only`}</div>
      </div>
      <div className="card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', gap: '10px', flexWrap: 'wrap' }}>
          <div className="tx-filters">
            <span className={`filter-chip ${categoryFilter === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>All</span>
            <span className={`filter-chip ${categoryFilter === 'income' ? 'active' : ''}`} onClick={() => setCategoryFilter('income')}>Income</span>
            <span className={`filter-chip ${categoryFilter === 'expense' ? 'active' : ''}`} onClick={() => setCategoryFilter('expense')}>Expense</span>
            <span className={`filter-chip ${categoryFilter === 'transfer' ? 'active' : ''}`} onClick={() => setCategoryFilter('transfer')}>Transfer</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="date-desc">Newest first</option>
              <option value="date-asc">Oldest first</option>
              <option value="amount-desc">Highest amount</option>
              <option value="amount-asc">Lowest amount</option>
            </select>
            {isAdmin && <button className="btn btn-primary" onClick={onOpenModal}>+ Add</button>}
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="tx-table">
            <thead>
              <tr><th>Merchant / Description</th><th>Date</th><th>Category</th><th>Status</th><th style={{ textAlign: 'right' }}>Amount</th>{isAdmin && <th>Actions</th>}</tr>
            </thead>
            <tbody>
              {visibleTransactions.map(tx => <TransactionRow key={tx.id} transaction={tx} showActions={isAdmin} onEdit={onEdit} onDelete={onDelete} />)}
            </tbody>
          </table>
        </div>
        {visibleTransactions.length === 0 && (
          <div className="empty-state"><div className="empty-icon">◎</div><div className="empty-title">No transactions found</div><div className="empty-desc">Try adjusting your filters or search query</div></div>
        )}
      </div>
    </div>
  );
};

export default Transactions;