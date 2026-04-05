import React from 'react';

const StatCard = ({ label, value, change, subtext, icon, iconBg, valueColor }) => {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <div className="stat-label">{label}</div>
        <div className="stat-icon" style={{ background: iconBg }}>{icon}</div>
      </div>
      <div className="stat-value" style={{ color: valueColor }}>{value}</div>
      <div className="stat-change">{change} <span className="stat-sub">{subtext}</span></div>
    </div>
  );
};

export default StatCard;