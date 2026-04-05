import React from 'react';
import { formatDate, getCategoryClass, getStatusClass, getStatusDotColor } from '../utils/helpers';

const TransactionRow = ({ transaction, showActions, onEdit, onDelete }) => {
  const amtColor = transaction.type === 'income' ? 'var(--green)' : transaction.type === 'transfer' ? 'var(--accent2)' : 'var(--red)';
  const amtSign = transaction.type === 'income' ? '+' : '';
  const catClass = getCategoryClass(transaction.catKey);
  const statusClass = getStatusClass(transaction.status);
  const dotColor = getStatusDotColor(transaction.status);
  const upiTag = transaction.method === 'PhonePe UPI' ? <span className="upi-badge" style={{ marginLeft: '4px' }}>UPI</span> : null;

  return (
    <tr>
      <td>
        <div className="tx-merchant">
          <div className="tx-logo" style={{ background: 'rgba(255,255,255,0.05)' }}>{transaction.icon}</div>
          <div>
            <div className="tx-name">{transaction.merchant} {upiTag}</div>
            <div className="tx-ref">{transaction.ref} · {transaction.method}</div>
          </div>
        </div>
      </td>
      <td style={{ color: 'var(--text2)', fontSize: '12px', whiteSpace: 'nowrap' }}>{formatDate(transaction.date)}</td>
      <td><span className={`tx-category ${catClass}`}>{transaction.cat}</span></td>
      <td><span className={`tx-status ${statusClass}`}><span className="status-dot" style={{ background: dotColor }}></span>{transaction.status}</span></td>
      <td style={{ textAlign: 'right' }}><span className="tx-amount" style={{ color: amtColor }}>{amtSign}₹{Math.abs(transaction.amount).toLocaleString('en-IN')}</span></td>
      {showActions && (
        <td>
          <button className="btn btn-outline" style={{ fontSize: '11px', padding: '4px 8px', marginRight: '4px' }} onClick={() => onEdit(transaction.id)}>Edit</button>
          <button className="btn btn-danger" style={{ fontSize: '11px', padding: '4px 8px' }} onClick={() => onDelete(transaction.id)}>Del</button>
        </td>
      )}
    </tr>
  );
};

export default TransactionRow;