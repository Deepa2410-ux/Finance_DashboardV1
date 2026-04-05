import React from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { USERS } from '../data/users';
import { barChartOptions } from '../utils/chartConfigs';

const Users = ({ transactions, switchRole, navigateTo }) => {
  const userList = Object.entries(USERS).map(([key, u]) => ({
    key,
    ...u,
    txCount: transactions.filter(t => t.user === key).length
  }));

  const spendingData = {
    labels: ['Arjun', 'Priya', 'Karan'],
    datasets: [{ label: 'Spending', data: [42680, 31200, 38800], backgroundColor: ['rgba(79,142,247,0.7)', 'rgba(34,197,94,0.7)', 'rgba(167,139,250,0.7)'], borderRadius: 4 }]
  };
  const balanceData = {
    labels: ['Arjun', 'Priya', 'Karan'],
    datasets: [{ data: [284350, 198200, 229900], backgroundColor: ['#4f8ef7', '#22c55e', '#a78bfa'], borderWidth: 0 }]
  };

  return (
    <div className="page active">
      <div className="page-header"><div className="page-h">All Users</div><div className="page-sub">Manage user accounts and view their financial data</div></div>
      <div className="grid-4" style={{ marginBottom: '20px' }}>
        <div className="stat-card"><div className="stat-label">Total Users</div><div className="stat-value" style={{ fontSize: '28px' }}>3</div><div className="stat-sub">1 admin · 2 viewers</div></div>
        <div className="stat-card"><div className="stat-label">Portfolio Total</div><div className="stat-value" style={{ fontSize: '22px' }}>₹7,12,450</div><div className="stat-change change-up">▲ 6.8% this month</div></div>
        <div className="stat-card"><div className="stat-label">Total Transactions</div><div className="stat-value" style={{ fontSize: '28px' }}>{transactions.length}</div><div className="stat-sub">Across all users</div></div>
        <div className="stat-card"><div className="stat-label">Avg. Savings Rate</div><div className="stat-value" style={{ fontSize: '28px', color: 'var(--green)' }}>58%</div><div className="stat-change change-up">▲ healthy</div></div>
      </div>
      <div className="card">
        <div className="card-header"><div className="card-title">User Accounts</div><span className="card-sub">Click a user to view their full financial data</span></div>
        {userList.map(u => (
          <div key={u.key} className="user-row" onClick={() => { switchRole(u.key); navigateTo('dashboard'); }}>
            <div className="avatar" style={{ background: u.color }}>{u.initials}</div>
            <div className="user-meta"><div className="user-name">{u.name}</div><div className="user-email">{u.upi} · <span className={u.role === 'admin' ? 'role-admin' : 'role-viewer'} style={{ fontSize: '11px', fontWeight: 600 }}>{u.role}</span></div></div>
            <div className="user-stats"><div className="user-stat-item"><div className="user-stat-val">₹{(u.balance / 1000).toFixed(0)}k</div><div className="user-stat-lbl">Balance</div></div><div className="user-stat-item"><div className="user-stat-val">{u.txCount}</div><div className="user-stat-lbl">Transactions</div></div></div>
            <span style={{ color: 'var(--text3)', fontSize: '12px' }}>→</span>
          </div>
        ))}
      </div>
      <div className="grid-2" style={{ marginTop: '20px' }}>
        <div className="card"><div className="card-header"><div className="card-title">Spending by User</div></div><div className="chart-wrap" style={{ height: '200px' }}><Bar data={spendingData} options={barChartOptions} /></div></div>
        <div className="card"><div className="card-header"><div className="card-title">User Balance Distribution</div></div><div className="chart-wrap" style={{ height: '200px' }}><Doughnut data={balanceData} options={{ responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } }} /></div></div>
      </div>
    </div>
  );
};

export default Users;