import React, { useMemo } from 'react';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import StatCard from '../components/StatCard';
import TransactionRow from '../components/TransactionRow';
import { QUICK_CONTACTS } from '../data/constants';
import { USERS } from '../data/users';
import { balanceChartOptions, barChartOptions, donutOptions } from '../utils/chartConfigs';
import { CAT_COLORS } from '../data/constants';

const Dashboard = ({ currentUser, transactions, onOpenModal, onNavigate }) => {
  const user = USERS[currentUser];
  const isAdmin = user.role === 'admin';

  // Dashboard stats
  const { income, expense, balance, savings } = useMemo(() => {
    const txs = isAdmin ? transactions : transactions.filter(t => t.user === currentUser);
    const inc = txs.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
    const exp = Math.abs(txs.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0));
    const bal = isAdmin ? Object.values(USERS).reduce((a, u) => a + u.balance, 0) : user.balance;
    const save = inc > 0 ? ((inc - exp) / inc * 100).toFixed(1) : '0';
    return { income: inc, expense: exp, balance: bal, savings: save };
  }, [currentUser, transactions, isAdmin, user.balance]);

  // Spending by category for donut
  const categorySpending = useMemo(() => {
    const txs = (isAdmin ? transactions : transactions.filter(t => t.user === currentUser)).filter(t => t.type === 'expense');
    const byCat = {};
    txs.forEach(t => { byCat[t.catKey] = (byCat[t.catKey] || 0) + Math.abs(t.amount); });
    return byCat;
  }, [currentUser, transactions, isAdmin]);

  const balanceData = {
    labels: ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [{
      label: 'Balance',
      data: isAdmin ? [420000, 490000, 580000, 640000, 680000, 712450] : [120000, 155000, 175000, 195000, 210000, 284350],
      borderColor: '#4f8ef7',
      backgroundColor: 'rgba(79,142,247,0.08)',
      borderWidth: 2,
      pointRadius: 3,
      pointBackgroundColor: '#4f8ef7',
      fill: true,
      tension: 0.4
    }]
  };

  const donutData = {
    labels: Object.keys(categorySpending),
    datasets: [{
      data: Object.values(categorySpending),
      backgroundColor: Object.keys(categorySpending).map(k => CAT_COLORS[k] || '#666'),
      borderWidth: 0,
      hoverOffset: 4
    }]
  };

  const barData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      { label: 'Income', data: [85000, 95000, 110000, 120000], backgroundColor: 'rgba(34,197,94,0.7)', borderRadius: 4 },
      { label: 'Expenses', data: [32000, 35000, 38000, 42680], backgroundColor: 'rgba(239,68,68,0.7)', borderRadius: 4 }
    ]
  };

  const recentTransactions = (isAdmin ? transactions : transactions.filter(t => t.user === currentUser)).slice(0, 5);

  return (
    <div className="page active">
      {isAdmin && (
        <div className="admin-bar visible">
          <span className="admin-bar-icon">⬡</span>
          <div className="admin-bar-text"><strong>Admin Mode Active</strong> — You have full data access and edit permissions across all user accounts.</div>
          <button className="btn btn-primary" onClick={onOpenModal}>+ Add Transaction</button>
        </div>
      )}
      {!isAdmin && (
        <div className="viewer-notice show">
          <span>👁</span>
          <div>You're in <strong>Viewer mode</strong>. You can view your own financial data only. Contact your admin to make changes.</div>
        </div>
      )}

      <div className="page-header">
        <div className="page-h">Good morning, {user.name.split(' ')[0]} 👋</div>
        <div className="page-sub">{isAdmin ? 'Admin overview — all users combined' : 'Your personal financial overview · April 2025'}</div>
      </div>

      <div className="grid-4">
        <StatCard label="Total Balance" value={`₹${balance.toLocaleString('en-IN')}`} change="▲ 8.4%" subtext="vs last month" icon="💰" iconBg="rgba(79,142,247,0.12)" />
        <StatCard label="Monthly Income" value={`₹${income.toLocaleString('en-IN')}`} change="▲ 12.1%" subtext="salary + freelance" icon="↑" iconBg="rgba(34,197,94,0.12)" valueColor="var(--green)" />
        <StatCard label="Monthly Expenses" value={`₹${expense.toLocaleString('en-IN')}`} change="▲ 5.2%" subtext="vs last month" icon="↓" iconBg="rgba(239,68,68,0.12)" valueColor="var(--red)" />
        <StatCard label="Savings Rate" value={`${savings}%`} change="▲ 3.1%" subtext="this month" icon="◎" iconBg="rgba(167,139,250,0.12)" valueColor="var(--purple)" />
      </div>

      <div className="grid-3-1">
        <div className="card">
          <div className="card-header"><div><div className="card-title">Balance Trend</div><div className="card-sub">Last 6 months · All accounts</div></div></div>
          <div className="chart-wrap" style={{ height: '220px' }}><Line data={balanceData} options={balanceChartOptions} /></div>
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Quick Pay</div><div className="card-sub">UPI / PhonePe</div></div><span className="upi-badge">UPI</span></div>
          {QUICK_CONTACTS.map(contact => (
            <div key={contact.name} className="mini-card" style={{ cursor: 'pointer' }} onClick={() => alert(`💸 Initiating UPI transfer to ${contact.name}…`)}>
              <div className="avatar" style={{ background: contact.color, width: '30px', height: '30px', fontSize: '11px' }}>{contact.init}</div>
              <div style={{ flex: 1 }}><div style={{ fontSize: '13px', fontWeight: 500 }}>{contact.name}</div><div style={{ fontSize: '11px', color: 'var(--text3)' }}>{contact.upi}</div></div>
              <button className="btn btn-outline" style={{ fontSize: '11px', padding: '4px 10px' }}>Send ₹</button>
            </div>
          ))}
          <div className="divider"></div>
          <div style={{ fontSize: '12px', color: 'var(--text3)', textAlign: 'center' }}>🔐 Secured via UPI PIN</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div><div className="card-title">Spending by Category</div><div className="card-sub">This month</div></div></div>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <div className="chart-wrap" style={{ height: '180px', width: '180px', flexShrink: 0 }}><Doughnut data={donutData} options={donutOptions} /></div>
            <div style={{ flex: 1 }}>
              {Object.entries(categorySpending).map(([cat, amount]) => (
                <div key={cat} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: CAT_COLORS[cat] || '#666', display: 'inline-block' }}></span>
                    <span style={{ color: 'var(--text2)', textTransform: 'capitalize' }}>{cat}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--mono)', fontWeight: 500 }}>₹{amount.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-header"><div><div className="card-title">Income vs Expenses</div><div className="card-sub">Monthly comparison</div></div></div>
          <div className="chart-wrap" style={{ height: '180px' }}><Bar data={barData} options={barChartOptions} /></div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div><div className="card-title">Recent Transactions</div><div className="card-sub">{isAdmin ? 'Across all users' : 'Your last 5 transactions'}</div></div>
          <span className="card-action" onClick={() => onNavigate('transactions')}>View all →</span>
        </div>
        <table className="tx-table"><tbody>{recentTransactions.map(tx => <TransactionRow key={tx.id} transaction={tx} showActions={false} />)}</tbody></table>
      </div>
    </div>
  );
};

export default Dashboard;