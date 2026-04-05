import React from 'react';

const Topbar = ({ currentUser, activePage, switchRole, searchQuery, setSearchQuery, exportData, toggleSidebar }) => {
  const pageNames = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Insights',
    users: 'All Users',
    reports: 'Reports',
    settings: 'Settings'
  };

  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={toggleSidebar}>☰</button>
      <div className="topbar-title">
        <span>{pageNames[activePage]}</span>
        <span className="security-chip" style={{ marginLeft: '10px' }}>🔒 Encrypted</span>
      </div>
      <div className="role-switcher">
        <label>Role:</label>
        <select className="role-select" value={currentUser} onChange={(e) => switchRole(e.target.value)}>
          <option value="admin">Admin — Arjun Desai</option>
          <option value="viewer1">Viewer — Priya Sharma</option>
          <option value="viewer2">Viewer — Karan Mehta</option>
        </select>
      </div>
      <div className="search-bar">
        <span style={{ color: 'var(--text3)', fontSize: '13px' }}>🔍</span>
        <input type="text" placeholder="Search transactions…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>
      <button className="icon-btn" title="Notifications">🔔</button>
      <button className="icon-btn" title="Export" onClick={exportData}>↓</button>
    </header>
  );
};

export default Topbar;