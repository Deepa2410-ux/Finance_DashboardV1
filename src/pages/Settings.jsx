import React from 'react';
import MiniCard from '../components/MiniCard';
import { USERS } from '../data/users';

const Settings = ({ currentUser }) => {
  const user = USERS[currentUser];
  return (
    <div className="page active">
      <div className="page-header"><div className="page-h">Settings</div><div className="page-sub">Manage your account and preferences</div></div>
      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: '16px' }}>Security</div>
          <MiniCard icon="🔒" iconBg="rgba(34,197,94,0.12)" label="Two-Factor Authentication" value="Enabled" />
          <MiniCard icon="🛡" iconBg="rgba(79,142,247,0.12)" label="Session Encryption" value="AES-256" />
          <MiniCard icon="📱" iconBg="rgba(245,158,11,0.12)" label="UPI PIN" value="Set" />
          <MiniCard icon="🔑" iconBg="rgba(239,68,68,0.12)" label="Login Alerts" value="Active" />
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom: '16px' }}>Linked Accounts</div>
          <MiniCard icon="📱" iconBg="rgba(99,91,255,0.12)" label={`PhonePe UPI<br/><span style="font-size:11px;color:var(--text3)">${user.upi}</span>`} value="Linked" />
          <MiniCard icon="🏦" iconBg="rgba(59,130,246,0.12)" label="HDFC Savings ••••3412" value="Active" />
          <MiniCard icon="💳" iconBg="rgba(34,197,94,0.12)" label="SBI Credit Card ••••8821" value="Active" />
        </div>
      </div>
    </div>
  );
};

export default Settings;