import React from 'react';

const InsightCard = ({ color, icon, title, value, desc }) => {
  return (
    <div className="insight-card" style={{ borderLeftColor: color }}>
      <div className="insight-header">
        <span className="insight-icon">{icon}</span>
        <span className="insight-title" style={{ color: 'var(--text2)' }}>{title}</span>
      </div>
      <div className="insight-value" style={{ color }}>{value}</div>
      <div className="insight-desc">{desc}</div>
    </div>
  );
};

export default InsightCard;