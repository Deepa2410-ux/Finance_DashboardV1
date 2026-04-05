import React from 'react';

const MiniCard = ({ icon, iconBg, label, value, onClick }) => {
  return (
    <div className="mini-card" style={{ cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
      <div className="mini-icon" style={{ background: iconBg }}>{icon}</div>
      <div className="mini-label">{label}</div>
      <span style={{ color: 'var(--green)', fontSize: '12px', fontWeight: 600 }}>{value}</span>
    </div>
  );
};

export default MiniCard;