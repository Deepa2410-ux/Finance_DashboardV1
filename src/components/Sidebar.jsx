import React from 'react';
import { USERS } from '../data/users';

const Sidebar = ({ currentUser, activePage, navigateTo, sidebarOpen }) => {
  const user = USERS[currentUser];
  const isAdmin = user.role === 'admin';

  return (
    <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-icon">F</div>
          <span className="logo-text">Fin<span>Vault</span></span>
        </div>
      </div>
      <nav className="sidebar-nav">
        <div className="nav-section-label">Overview</div>
        <div className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => navigateTo('dashboard')}>
          <span className="nav-icon">⬡</span> Dashboard
        </div>
        <div className={`nav-item ${activePage === 'transactions' ? 'active' : ''}`} onClick={() => navigateTo('transactions')}>
          <span className="nav-icon">⇅</span> Transactions
        </div>
        <div className={`nav-item ${activePage === 'insights' ? 'active' : ''}`} onClick={() => navigateTo('insights')}>
          <span className="nav-icon">◎</span> Insights
        </div>
        {isAdmin && (
          <>
            <div className="nav-section-label admin-only">Admin</div>
            <div className={`nav-item admin-only ${activePage === 'users' ? 'active' : ''}`} onClick={() => navigateTo('users')}>
              <span className="nav-icon">⊙</span> All Users
            </div>
            <div className={`nav-item admin-only ${activePage === 'reports' ? 'active' : ''}`} onClick={() => navigateTo('reports')}>
              <span className="nav-icon">◫</span> Reports
            </div>
          </>
        )}
        <div className="nav-section-label">Account</div>
        <div className={`nav-item ${activePage === 'settings' ? 'active' : ''}`} onClick={() => navigateTo('settings')}>
          <span className="nav-icon">◈</span> Settings
        </div>
      </nav>
      <div className="sidebar-footer">
        <div className="user-card">
          <div className="avatar" style={{ background: user.color }}>{user.initials}</div>
          <div className="user-info">
            <div className="user-name">{user.name}</div>
            <div className={`user-role ${isAdmin ? 'role-admin' : 'role-viewer'}`}>{isAdmin ? 'Admin' : 'Viewer'}</div>
          </div>
          <span style={{ color: 'var(--text3)', fontSize: '12px' }}>⋯</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;