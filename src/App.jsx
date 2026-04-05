import React, { useState, useMemo, useCallback, useEffect, createContext, useContext } from 'react';
import './App.css';

const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);

// ============================================================
// DEFAULT USERS (admin + two sample viewers)
// ============================================================
const DEFAULT_USERS = {
  admin: {
    id: 'admin', name: 'Arjun Desai', initials: 'AD', role: 'admin',
    color: '#7B68EE', balance: 1250000, income: 450000, expenses: 187500,
    upi: 'admin@icici', username: 'admin', password: 'admin123',
    email: 'admin@finvault.com', avatar: '👨‍💼', joinDate: '2023-01-15', tier: 'Platinum'
  },
  viewer1: {
    id: 'viewer1', name: 'Priya Sharma', initials: 'PS', role: 'viewer',
    color: '#43e97b', balance: 342000, income: 125000, expenses: 58000,
    upi: 'priya@paytm', username: 'priya', password: 'priya123',
    email: 'priya@finvault.com', avatar: '👩‍💻', joinDate: '2023-06-20', tier: 'Gold'
  },
  viewer2: {
    id: 'viewer2', name: 'Karan Mehta', initials: 'KM', role: 'viewer',
    color: '#4facfe', balance: 512000, income: 185000, expenses: 92000,
    upi: 'karan@okaxis', username: 'karan', password: 'karan123',
    email: 'karan@finvault.com', avatar: '👨‍💻', joinDate: '2023-09-10', tier: 'Platinum'
  }
};

// Default goals for existing users
const DEFAULT_GOALS = {
  admin: [
    { id: 1, title: 'Save for Emergency Fund', target: 500000, current: 350000, deadline: '2025-12-31', category: 'Savings', icon: '🏦' },
    { id: 2, title: 'Invest in Mutual Funds', target: 200000, current: 120000, deadline: '2025-08-15', category: 'Investment', icon: '📈' },
    { id: 3, title: 'Family Vacation', target: 150000, current: 75000, deadline: '2025-06-30', category: 'Travel', icon: '✈️' },
  ],
  viewer1: [
    { id: 1, title: 'New Laptop', target: 80000, current: 45000, deadline: '2025-07-31', category: 'Shopping', icon: '💻' },
    { id: 2, title: 'Emergency Fund', target: 100000, current: 60000, deadline: '2025-12-31', category: 'Savings', icon: '🏦' },
  ],
  viewer2: [
    { id: 1, title: 'Home Down Payment', target: 500000, current: 200000, deadline: '2026-03-31', category: 'Real Estate', icon: '🏠' },
    { id: 2, title: 'Stock Investment', target: 150000, current: 85000, deadline: '2025-09-30', category: 'Investment', icon: '📊' },
  ]
};

// Initial transactions (mock data)
const INITIAL_TRANSACTIONS = [
  { id: 1, user: 'admin', merchant: 'Salary Credit', ref: 'TXN00000001', cat: 'Income', catKey: 'income', date: '2025-04-01', amount: 450000, type: 'income', status: 'completed', method: 'Bank Transfer', icon: '💰' },
  { id: 2, user: 'admin', merchant: 'Amazon Shopping', ref: 'TXN00000002', cat: 'Shopping', catKey: 'shopping', date: '2025-04-02', amount: -15000, type: 'expense', status: 'completed', method: 'Credit Card', icon: '🛍️' },
  { id: 3, user: 'admin', merchant: 'Swiggy', ref: 'TXN00000003', cat: 'Food', catKey: 'food', date: '2025-04-03', amount: -850, type: 'expense', status: 'completed', method: 'UPI', icon: '🍕' },
  { id: 4, user: 'admin', merchant: 'Netflix', ref: 'TXN00000004', cat: 'Entertainment', catKey: 'entertainment', date: '2025-04-04', amount: -649, type: 'expense', status: 'completed', method: 'Credit Card', icon: '🎬' },
  { id: 5, user: 'admin', merchant: 'Uber', ref: 'TXN00000005', cat: 'Transport', catKey: 'travel', date: '2025-04-05', amount: -420, type: 'expense', status: 'completed', method: 'UPI', icon: '🚗' },
  { id: 6, user: 'viewer1', merchant: 'Salary Credit', ref: 'TXN00000006', cat: 'Income', catKey: 'income', date: '2025-04-01', amount: 125000, type: 'income', status: 'completed', method: 'Bank Transfer', icon: '💰' },
  { id: 7, user: 'viewer1', merchant: 'Myntra', ref: 'TXN00000007', cat: 'Shopping', catKey: 'shopping', date: '2025-04-02', amount: -5000, type: 'expense', status: 'completed', method: 'Credit Card', icon: '🛍️' },
  { id: 8, user: 'viewer2', merchant: 'Salary Credit', ref: 'TXN00000008', cat: 'Income', catKey: 'income', date: '2025-04-01', amount: 185000, type: 'income', status: 'completed', method: 'Bank Transfer', icon: '💰' },
  { id: 9, user: 'viewer2', merchant: 'Flipkart', ref: 'TXN00000009', cat: 'Shopping', catKey: 'shopping', date: '2025-04-03', amount: -8000, type: 'expense', status: 'completed', method: 'Credit Card', icon: '🛍️' },
  { id: 10, user: 'admin', merchant: 'Starbucks', ref: 'TXN00000010', cat: 'Food', catKey: 'food', date: '2025-04-06', amount: -450, type: 'expense', status: 'completed', method: 'UPI', icon: '☕' },
];

const CAT_COLORS = {
  food: '#FF6B6B', shopping: '#4ECDC4', utilities: '#45B7D1',
  entertainment: '#96CEB4', travel: '#FFEAA7', health: '#DDA0DD',
  income: '#43e97b', transfer: '#7B68EE'
};

// Base contacts – will be filtered to exclude the current user
const BASE_CONTACTS = [
  { name: 'Priya Sharma', upi: 'priya@paytm', color: '#43e97b', init: 'PS', userId: 'viewer1' },
  { name: 'Karan Mehta', upi: 'karan@okaxis', color: '#4facfe', init: 'KM', userId: 'viewer2' },
  { name: 'Ritu Patel', upi: 'ritu@ybl', color: '#f093fb', init: 'RP', userId: null },
];

// ============================================================
// UTILITIES
// ============================================================
const loadUsers = () => {
  const saved = localStorage.getItem('finvault_users');
  if (saved) return JSON.parse(saved);
  localStorage.setItem('finvault_users', JSON.stringify(DEFAULT_USERS));
  return DEFAULT_USERS;
};

const saveUsers = (users) => {
  localStorage.setItem('finvault_users', JSON.stringify(users));
};

const loadGoals = (userId) => {
  const saved = localStorage.getItem(`finvault_goals_${userId}`);
  if (saved) return JSON.parse(saved);
  const defaultGoals = DEFAULT_GOALS[userId] || [];
  localStorage.setItem(`finvault_goals_${userId}`, JSON.stringify(defaultGoals));
  return defaultGoals;
};

const saveGoals = (userId, goals) => {
  localStorage.setItem(`finvault_goals_${userId}`, JSON.stringify(goals));
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.abs(amount));
};

const formatDate = (dateStr) => {
  const dt = new Date(dateStr);
  return dt.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

// ============================================================
// REUSABLE COMPONENTS
// ============================================================
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button className="sidebar-theme-toggle" onClick={toggleTheme}>
      {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
    </button>
  );
};

const LogoutButton = ({ onLogout }) => (
  <button className="sidebar-logout-btn" onClick={onLogout}>🚪 Logout</button>
);

// ============================================================
// PAYMENT MODAL (with cross‑user transaction recording)
// ============================================================
const PaymentModal = ({ isOpen, onClose, contact, onPaymentComplete }) => {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('phonepe');
  const [step, setStep] = useState('method');
  const [upiPin, setUpiPin] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const paymentMethods = [
    { id: 'phonepe', name: 'PhonePe', icon: '📱', color: '#7B68EE', upiId: contact?.upi || 'user@phonepe' },
    { id: 'googlepay', name: 'Google Pay', icon: '🟢', color: '#4285F4', upiId: contact?.upi || 'user@okhdfcbank' },
    { id: 'paytm', name: 'Paytm', icon: '💙', color: '#00BAF2', upiId: contact?.upi || 'user@paytm' },
    { id: 'bank', name: 'Bank Transfer', icon: '🏦', color: '#43e97b', upiId: 'XXXX-XXXX-XXXX' }
  ];

  const methodNames = { phonepe: 'PhonePe', googlepay: 'Google Pay', paytm: 'Paytm', bank: 'Bank Transfer' };

  const handleMethodSelect = (methodId) => {
    setSelectedMethod(methodId);
    setStep('amount');
    setError('');
  };

  const handleAmountSubmit = (e) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!amount || numAmount <= 0) {
      setError('Please enter a valid amount');
      return;
    }
    if (numAmount > 100000) {
      setError('Maximum transaction limit is ₹1,00,000');
      return;
    }
    setError('');
    setStep('pin');
  };

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (selectedMethod !== 'bank') {
      if (!upiPin || upiPin.length < 4) {
        setError('Please enter a valid UPI PIN (4-6 digits)');
        return;
      }
    }
    setError('');
    setIsProcessing(true);
    
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
      const transaction = {
        merchant: `Payment to ${contact.name}`,
        amount: -parseFloat(amount),
        type: 'expense',
        cat: 'Transfer',
        catKey: 'transfer',
        date: new Date().toISOString().split('T')[0],
        method: methodNames[selectedMethod],
        icon: '💸',
        status: 'completed',
        ref: `${selectedMethod === 'bank' ? 'TRF' : 'UPI'}${Math.random().toString(36).substring(2, 10).toUpperCase()}`
      };
      onPaymentComplete(transaction, contact.name, amount, selectedMethod, contact.userId);
      setTimeout(() => {
        onClose();
        setStep('method');
        setAmount('');
        setUpiPin('');
        setSelectedMethod('phonepe');
      }, 2500);
    }, 1500);
  };

  const handleClose = () => {
    onClose();
    setStep('method');
    setAmount('');
    setUpiPin('');
    setError('');
    setSelectedMethod('phonepe');
  };

  const getMethodDetails = () => paymentMethods.find(m => m.id === selectedMethod);
  const currentMethod = getMethodDetails();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}>
      <div className="payment-modal">
        {step === 'method' && (
          <>
            <div className="payment-header">
              <div className="payment-icon">💳</div>
              <h3>Select Payment Method</h3>
              <p>Choose how you want to pay</p>
            </div>
            <div className="payment-methods-grid">
              {paymentMethods.map(method => (
                <div key={method.id} className={`payment-method-card ${selectedMethod === method.id ? 'selected' : ''}`} onClick={() => handleMethodSelect(method.id)}>
                  <div className="payment-method-icon" style={{ background: `${method.color}20`, color: method.color }}>{method.icon}</div>
                  <div className="payment-method-info">
                    <div className="payment-method-name">{method.name}</div>
                    <div className="payment-method-upi">{method.upiId}</div>
                  </div>
                  {selectedMethod === method.id && <div className="payment-method-check">✓</div>}
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-outline" onClick={handleClose}>Cancel</button>
            </div>
          </>
        )}

        {step === 'amount' && (
          <>
            <div className="payment-header">
              <div className="payment-icon">{currentMethod?.icon}</div>
              <h3>Pay with {currentMethod?.name}</h3>
              <p>To: {contact.name}</p>
              <div className="payment-upi">{currentMethod?.upiId}</div>
            </div>
            <form onSubmit={handleAmountSubmit}>
              <div className="form-group">
                <label className="form-label">Enter Amount (₹)</label>
                <input className="form-input payment-amount-input" type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} autoFocus required />
              </div>
              <div className="payment-quick-amounts">
                <button type="button" className="quick-amount" onClick={() => setAmount('100')}>₹100</button>
                <button type="button" className="quick-amount" onClick={() => setAmount('500')}>₹500</button>
                <button type="button" className="quick-amount" onClick={() => setAmount('1000')}>₹1,000</button>
                <button type="button" className="quick-amount" onClick={() => setAmount('5000')}>₹5,000</button>
              </div>
              {error && <div className="auth-error">{error}</div>}
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setStep('method')}>Back</button>
                <button type="submit" className="btn btn-primary">Proceed →</button>
              </div>
            </form>
          </>
        )}

        {step === 'pin' && (
          <>
            <div className="payment-header">
              <div className="payment-icon">{currentMethod?.icon}</div>
              <h3>{selectedMethod === 'bank' ? 'Confirm Transfer' : 'Enter UPI PIN'}</h3>
              <p>Amount: ₹{parseFloat(amount).toLocaleString('en-IN')}</p>
              <div className="payment-upi">To: {currentMethod?.upiId}</div>
            </div>
            <form onSubmit={handlePinSubmit}>
              {selectedMethod !== 'bank' ? (
                <div className="form-group">
                  <label className="form-label">UPI PIN</label>
                  <input className="form-input payment-pin-input" type="password" maxLength="6" placeholder="••••" value={upiPin} onChange={(e) => setUpiPin(e.target.value)} autoFocus required />
                  <div className="pin-hint">Enter any 4-6 digit PIN for demo</div>
                </div>
              ) : (
                <div className="bank-transfer-info">
                  <div className="bank-details">
                    <p><strong>Bank Name:</strong> HDFC Bank</p>
                    <p><strong>Account Number:</strong> XXXX-XXXX-1234</p>
                    <p><strong>IFSC Code:</strong> HDFC0001234</p>
                    <p><strong>Account Holder:</strong> {contact.name}</p>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Reference / UTR Number</label>
                    <input className="form-input" type="text" placeholder="Enter reference number" value={upiPin} onChange={(e) => setUpiPin(e.target.value)} required />
                  </div>
                </div>
              )}
              {error && <div className="auth-error">{error}</div>}
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setStep('amount')}>Back</button>
                <button type="submit" className="btn btn-primary" disabled={isProcessing}>
                  {isProcessing ? 'Processing...' : (selectedMethod === 'bank' ? 'Confirm Transfer' : 'Pay Now')}
                </button>
              </div>
            </form>
          </>
        )}

        {step === 'success' && (
          <div className="payment-success">
            <div className="success-icon">✓</div>
            <h3>Payment Successful!</h3>
            <p>₹{parseFloat(amount).toLocaleString('en-IN')} has been sent to {contact.name}</p>
            <div className="success-details">
              <div className="success-detail"><span>Method:</span><span>{currentMethod?.name}</span></div>
              <div className="success-detail"><span>Transaction ID:</span><span>{selectedMethod === 'bank' ? 'TRF' : 'UPI'}{Math.random().toString(36).substring(2, 10).toUpperCase()}</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// TRANSACTION ROW
// ============================================================
const TransactionRow = ({ tx, showActions, onEdit, onDelete }) => {
  const amtColor = tx.type === 'income' ? '#43e97b' : '#ff6b6b';
  const amtSign = tx.type === 'income' ? '+' : '-';
  const catClass = `cat-${tx.catKey}`;
  const statusClass = `status-${tx.status}`;
  return (
    <tr key={tx.id}>
      <td>
        <div className="tx-merchant">
          <div className="tx-logo">{tx.icon}</div>
          <div>
            <div className="tx-name">{tx.merchant}</div>
            <div className="tx-ref">{tx.ref}</div>
          </div>
        </div>
      </td>
      <td className="tx-date">{formatDate(tx.date)}</td>
      <td><span className={`tx-category ${catClass}`}>{tx.cat}</span></td>
      <td><span className={`tx-status ${statusClass}`}><span className={`status-dot dot-${tx.status}`}></span>{tx.status}</span></td>
      <td className="tx-amount" style={{ color: amtColor }}>{amtSign} ₹{Math.abs(tx.amount).toLocaleString('en-IN')}</td>
      {showActions && (
        <td>
          <button className="action-btn edit" onClick={() => onEdit(tx.id)}>✎</button>
          <button className="action-btn delete" onClick={() => onDelete(tx.id)}>🗑</button>
        </td>
      )}
    </tr>
  );
};

// ============================================================
// STAT CARD
// ============================================================
const StatCard = ({ title, value, change, icon, color }) => (
  <div className="stat-card" style={{ borderTopColor: color }}>
    <div className="stat-top"><span className="stat-label">{title}</span><span className="stat-icon">{icon}</span></div>
    <div className="stat-value" style={{ color }}>{value}</div>
    {change && <div className={`stat-change ${change > 0 ? 'change-up' : 'change-down'}`}>{change > 0 ? '▲' : '▼'} {Math.abs(change)}% vs last month</div>}
  </div>
);

// ============================================================
// GOAL CARD
// ============================================================
const GoalCard = ({ goal, onUpdate, onDelete }) => {
  const progress = (goal.current / goal.target * 100).toFixed(1);
  const daysLeft = Math.ceil((new Date(goal.deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const isUrgent = daysLeft <= 30 && daysLeft > 0;
  const isOverdue = daysLeft < 0;
  return (
    <div className="goal-card">
      <div className="goal-card-header">
        <div className="goal-icon">{goal.icon}</div>
        <div className="goal-info"><h4 className="goal-title">{goal.title}</h4><span className="goal-category">{goal.category}</span></div>
        <div className="goal-actions"><button className="action-btn edit" onClick={() => onUpdate(goal)}>✎</button><button className="action-btn delete" onClick={() => onDelete(goal.id)}>🗑</button></div>
      </div>
      <div className="goal-progress-section">
        <div className="goal-stats">
          <div className="goal-stat"><span className="stat-label">Target</span><span className="stat-value">{formatCurrency(goal.target)}</span></div>
          <div className="goal-stat"><span className="stat-label">Saved</span><span className="stat-value" style={{ color: '#43e97b' }}>{formatCurrency(goal.current)}</span></div>
          <div className="goal-stat"><span className="stat-label">Remaining</span><span className="stat-value" style={{ color: '#ff6b6b' }}>{formatCurrency(goal.target - goal.current)}</span></div>
        </div>
        <div className="prog-label"><span>Progress</span><span>{progress}%</span></div>
        <div className="prog-track"><div className="prog-fill" style={{ width: `${Math.min(progress, 100)}%`, background: 'linear-gradient(90deg, #43e97b, #7B68EE)' }}></div></div>
        <div className="goal-deadline"><span className={`deadline-badge ${isOverdue ? 'overdue' : isUrgent ? 'urgent' : ''}`}>{isOverdue ? '⏰ Overdue' : isUrgent ? '⚠️ Urgent' : `📅 ${daysLeft} days left`}</span></div>
      </div>
    </div>
  );
};

// ============================================================
// ADD / EDIT GOAL MODALS
// ============================================================
const AddGoalModal = ({ onClose, onAddGoal }) => {
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [category, setCategory] = useState('Savings');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !target || !deadline) { setError('Please fill all required fields'); return; }
    const icons = { 'Savings': '🏦', 'Investment': '📈', 'Travel': '✈️', 'Shopping': '🛍️', 'Real Estate': '🏠', 'Education': '📚', 'Health': '💊', 'Other': '🎯' };
    onAddGoal({ id: Date.now(), title, target: parseFloat(target), current: 0, deadline, category, icon: icons[category] || '🎯' });
    onClose();
  };

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth: '500px' }}>
        <div className="modal-title">Set New Financial Goal</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Goal Title</label><input className="form-input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required /></div>
          <div className="form-row">
            <div className="form-group"><label className="form-label">Target Amount (₹)</label><input className="form-input" type="number" value={target} onChange={(e) => setTarget(e.target.value)} required /></div>
            <div className="form-group"><label className="form-label">Category</label><select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}><option>Savings</option><option>Investment</option><option>Travel</option><option>Shopping</option><option>Real Estate</option><option>Education</option><option>Health</option><option>Other</option></select></div>
          </div>
          <div className="form-group"><label className="form-label">Target Date</label><input className="form-input" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required /></div>
          {error && <div className="auth-error">{error}</div>}
          <div className="modal-footer"><button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">Create Goal</button></div>
        </form>
      </div>
    </div>
  );
};

const EditGoalModal = ({ onClose, onUpdateGoal, goal }) => {
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState('');
  useEffect(() => { if (goal) setCurrent(goal.current); }, [goal]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (current < 0) { setError('Amount cannot be negative'); return; }
    if (current > goal.target) { setError('Progress cannot exceed target amount'); return; }
    onUpdateGoal(goal.id, { ...goal, current });
    onClose();
  };
  const progress = (current / goal.target * 100).toFixed(1);
  if (!goal) return null;
  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" style={{ maxWidth: '500px' }}>
        <div className="modal-title">Update Goal Progress</div>
        <div className="goal-modal-info"><span className="goal-modal-icon">{goal.icon}</span><div><h4>{goal.title}</h4><p>Target: {formatCurrency(goal.target)}</p></div></div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Current Progress (₹)</label><input className="form-input" type="number" value={current} onChange={(e) => setCurrent(parseFloat(e.target.value) || 0)} /></div>
          <div className="progress-preview"><div className="progress-preview-label"><span>Progress</span><span>{progress}%</span></div><div className="prog-track"><div className="prog-fill" style={{ width: `${Math.min(progress, 100)}%`, background: '#43e97b' }}></div></div></div>
          {error && <div className="auth-error">{error}</div>}
          <div className="modal-footer"><button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button><button type="submit" className="btn btn-primary">Update Progress</button></div>
        </form>
      </div>
    </div>
  );
};

// ============================================================
// AUTHENTICATION SCREENS (Role, Login, Forgot, Register)
// ============================================================
const RoleSelectionScreen = ({ onSelectRole }) => (
  <div className="login-container">
    <div className="login-card">
      <div className="login-logo"><div className="login-logo-icon">⚡</div><span className="login-logo-text">Fin<span>Vault</span></span></div>
      <div className="login-title">Welcome to FinVault</div>
      <div className="login-subtitle">Select your role to continue</div>
      <div className="role-buttons">
        <button className="role-btn admin-btn" onClick={() => onSelectRole('admin')}><span className="role-icon">👑</span><span className="role-text">Admin</span><span className="role-desc">Full access · Manage all users</span></button>
        <button className="role-btn viewer-btn" onClick={() => onSelectRole('viewer')}><span className="role-icon">👁</span><span className="role-text">Viewer</span><span className="role-desc">View only · Your personal data</span></button>
      </div>
    </div>
  </div>
);

const LoginScreen = ({ role, onLogin, onBack, onForgotPassword, onRegister }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      const users = loadUsers();
      let userKey = null;
      if (role === 'admin') {
        const adminEntry = Object.entries(users).find(([_, u]) => u.role === 'admin' && u.username === username && u.password === password);
        if (adminEntry) userKey = adminEntry[0];
      } else {
        const viewerEntry = Object.entries(users).find(([_, u]) => u.role === 'viewer' && u.username === username && u.password === password);
        if (viewerEntry) userKey = viewerEntry[0];
      }
      if (userKey) onLogin(userKey);
      else { setError('Invalid username or password'); setIsLoading(false); }
    }, 500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="login-logo"><div className="login-logo-icon">⚡</div><span className="login-logo-text">Fin<span>Vault</span></span></div>
        <div className="login-title">Login as {role === 'admin' ? 'Admin' : 'Viewer'}</div>
        <div className="login-subtitle">Enter your credentials</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Username</label><input className="form-input" type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="e.g., admin, priya, or your custom username" required /></div>
          <div className="form-group"><label className="form-label">Password</label><input className="form-input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          {error && <div className="auth-error">{error}</div>}
          <button type="submit" className="login-btn" disabled={isLoading}>{isLoading ? 'Logging in...' : 'Login →'}</button>
        </form>
        <div className="demo-credentials">
          <p>✨ Demo credentials (click to fill):</p>
          <div className="demo-buttons">
            <button type="button" onClick={() => { setUsername('admin'); setPassword('admin123'); }}>Admin</button>
            <button type="button" onClick={() => { setUsername('priya'); setPassword('priya123'); }}>Priya</button>
            <button type="button" onClick={() => { setUsername('karan'); setPassword('karan123'); }}>Karan</button>
          </div>
        </div>
        <div className="login-links">
          <button className="link-btn" onClick={onForgotPassword}>Forgot Password?</button>
          {role === 'viewer' && <button className="link-btn" onClick={onRegister}>Create New Account</button>}
        </div>
      </div>
    </div>
  );
};

const ForgotPasswordScreen = ({ onBack, onResetSent }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);
    setTimeout(() => {
      const users = loadUsers();
      const userEntry = Object.entries(users).find(([_, u]) => u.email === email);
      if (userEntry) {
        setSuccess(`Recovery instructions sent! Your password is: ${userEntry[1].password}`);
        setTimeout(() => onResetSent(), 2500);
      } else {
        setError('No account found with this email');
        setIsLoading(false);
      }
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="login-logo"><div className="login-logo-icon">⚡</div><span className="login-logo-text">Fin<span>Vault</span></span></div>
        <div className="login-title">Forgot Password</div>
        <div className="login-subtitle">Enter your email to recover account</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Email Address</label><input className="form-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
          {error && <div className="auth-error">{error}</div>}
          {success && <div className="auth-success">{success}</div>}
          <button type="submit" className="login-btn" disabled={isLoading}>{isLoading ? 'Sending...' : 'Send Reset Link →'}</button>
        </form>
      </div>
    </div>
  );
};

// ============================================================
// REGISTER SCREEN (with auto-login after registration)
// ============================================================
const RegisterScreen = ({ onRegister, onBack }) => {
  const [formData, setFormData] = useState({ name: '', email: '', username: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const { name, email, username, password, confirmPassword } = formData;
    if (!name || !email || !username || !password) { setError('All fields are required'); return; }
    if (password !== confirmPassword) { setError('Passwords do not match'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters'); return; }
    const users = loadUsers();
    if (Object.values(users).some(u => u.username === username || u.email === email)) { setError('Username or email already exists'); return; }
    setIsLoading(true);
    setTimeout(() => {
      const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0,2);
      const newUser = {
        id: `viewer_${Date.now()}`,
        name, initials, role: 'viewer',
        color: '#a855f7',
        balance: 50000,
        income: 60000,
        expenses: 35000,
        upi: `${username.toLowerCase()}@finsafe`,
        email, username, password,
        avatar: '👤',
        joinDate: new Date().toISOString().split('T')[0],
        tier: 'Silver'
      };
      const updatedUsers = { ...users, [newUser.id]: newUser };
      saveUsers(updatedUsers);
      // Auto‑login after registration
      onRegister(newUser.id, username, password);
    }, 1000);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <button className="back-button" onClick={onBack}>← Back</button>
        <div className="login-logo"><div className="login-logo-icon">⚡</div><span className="login-logo-text">Fin<span>Vault</span></span></div>
        <div className="login-title">Create Account</div>
        <div className="login-subtitle">Join FinVault as a new viewer</div>
        <form onSubmit={handleSubmit}>
          <div className="form-group"><label className="form-label">Full Name</label><input className="form-input" type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">Email</label><input className="form-input" type="email" name="email" value={formData.email} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">Username</label><input className="form-input" type="text" name="username" value={formData.username} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">Password (min. 6 characters)</label><input className="form-input" type="password" name="password" value={formData.password} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">Confirm Password</label><input className="form-input" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required /></div>
          {error && <div className="auth-error">{error}</div>}
          <button type="submit" className="login-btn" disabled={isLoading}>{isLoading ? 'Creating...' : 'Register →'}</button>
        </form>
      </div>
    </div>
  );
};

const AdminAccountSelection = ({ users, onSelectAccount }) => {
  const viewerUsers = Object.entries(users).filter(([_, u]) => u.role === 'viewer');
  return (
    <div className="admin-select-container">
      <div className="admin-select-card">
        <div className="admin-select-header">
          <div className="admin-select-icon">👑</div>
          <h2>Admin Dashboard</h2>
          <p>Select a client account to view their financial data</p>
        </div>
        <div className="admin-select-grid">
          {viewerUsers.map(([id, user]) => (
            <div key={id} className="admin-select-user" onClick={() => onSelectAccount(id)}>
              <div className="admin-select-avatar" style={{ background: user.color }}>{user.avatar}</div>
              <div className="admin-select-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <div className="admin-select-stats">
                  <span>💰 {formatCurrency(user.balance)}</span>
                  <span>🏷️ {user.tier}</span>
                </div>
              </div>
              <div className="admin-select-arrow">→</div>
            </div>
          ))}
        </div>
        <button className="admin-select-logout" onClick={() => window.location.reload()}>Switch Account</button>
      </div>
    </div>
  );
};

// ============================================================
// MAIN APP
// ============================================================
function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('finvault_theme') || 'dark');
  const toggleTheme = useCallback(() => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('finvault_theme', newTheme);
    document.body.setAttribute('data-theme', newTheme);
  }, [theme]);

  useEffect(() => { document.body.setAttribute('data-theme', theme); }, [theme]);

  const [step, setStep] = useState('role');
  const [selectedRole, setSelectedRole] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [activePage, setActivePage] = useState('dashboard');
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [toastMessage, setToastMessage] = useState(null);
  const [isAddGoalModalOpen, setIsAddGoalModalOpen] = useState(false);
  const [isEditGoalModalOpen, setIsEditGoalModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [paymentContact, setPaymentContact] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [users, setUsers] = useState(() => loadUsers());
  const [viewingUserId, setViewingUserId] = useState(null);
  const [goals, setGoals] = useState([]);

  useEffect(() => { if (viewingUserId) setGoals(loadGoals(viewingUserId)); }, [viewingUserId]);

  const showToast = useCallback((msg, type = 'info') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const handleRoleSelect = (role) => { setSelectedRole(role); setStep('login'); };
  const handleLogin = (userKey) => {
    setCurrentUser(userKey);
    if (users[userKey]?.role === 'admin') setStep('admin_select');
    else { setViewingUserId(userKey); setStep('dashboard'); showToast(`Welcome back, ${users[userKey].name}!`, 'success'); }
  };
  const handleAdminSelectAccount = (userId) => { setViewingUserId(userId); setStep('dashboard'); showToast(`Viewing ${users[userId].name}'s account`, 'info'); };
  const handleLogout = () => { setCurrentUser(null); setViewingUserId(null); setStep('role'); showToast('Logged out successfully', 'info'); };
  const handleBackToRole = () => { setStep('role'); setSelectedRole(null); };
  const handleForgotPassword = () => setStep('forgot');
  const handleRegister = () => setStep('register');
  
  // UPDATED: Auto‑login after successful registration
  const handleRegisterSuccess = (userId, username, password) => {
    const users = loadUsers(); // ensure we have the latest users
    if (users[userId]) {
      setCurrentUser(userId);
      setViewingUserId(userId);
      setStep('dashboard');
      showToast(`Welcome, ${users[userId].name}! Your account has been created.`, 'success');
    } else {
      // fallback – shouldn't happen
      setStep('login');
      showToast('Account created! Please login.', 'success');
    }
  };
  
  const handleResetSent = () => { setStep('login'); showToast('Recovery instructions sent', 'info'); };

  const handleAddGoal = (newGoal) => {
    const updatedGoals = [...goals, newGoal];
    setGoals(updatedGoals);
    saveGoals(viewingUserId, updatedGoals);
    showToast(`Goal "${newGoal.title}" created!`, 'success');
  };
  const handleUpdateGoal = (id, updatedGoal) => {
    const updatedGoals = goals.map(g => g.id === id ? updatedGoal : g);
    setGoals(updatedGoals);
    saveGoals(viewingUserId, updatedGoals);
    showToast(`Goal progress updated!`, 'success');
  };
  const handleDeleteGoal = (id) => {
    if (window.confirm('Delete this goal?')) {
      const updatedGoals = goals.filter(g => g.id !== id);
      setGoals(updatedGoals);
      saveGoals(viewingUserId, updatedGoals);
      showToast('Goal deleted', 'info');
    }
  };

  const handlePaymentComplete = (transaction, recipientName, amount, method, recipientUserId) => {
    const methodNames = { phonepe: 'PhonePe', googlepay: 'Google Pay', paytm: 'Paytm', bank: 'Bank Transfer' };
    const currentUserId = viewingUserId;
    const numericAmount = parseFloat(amount);
    const commonRef = `${method === 'bank' ? 'TRF' : 'UPI'}${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const senderTxId = Math.max(...transactions.map(t => t.id), 0) + 1;
    const senderTransaction = {
      id: senderTxId, user: currentUserId, merchant: `Payment to ${recipientName}`, ref: commonRef,
      cat: 'Transfer', catKey: 'transfer', amount: -numericAmount, type: 'expense',
      status: 'completed', method: methodNames[method], icon: '💸', date: new Date().toISOString().split('T')[0]
    };
    let receiverTransaction = null;
    if (recipientUserId && users[recipientUserId]) {
      const receiverTxId = senderTxId + 1;
      receiverTransaction = {
        id: receiverTxId, user: recipientUserId, merchant: `Received from ${users[currentUserId]?.name || 'Someone'}`, ref: commonRef,
        cat: 'Transfer', catKey: 'transfer', amount: numericAmount, type: 'income',
        status: 'completed', method: methodNames[method], icon: '💰', date: new Date().toISOString().split('T')[0]
      };
    }
    if (receiverTransaction) {
      setTransactions(prev => [...prev, senderTransaction, receiverTransaction]);
      showToast(`✓ ₹${numericAmount.toLocaleString('en-IN')} sent to ${recipientName}. Transaction recorded for both parties.`, 'success');
    } else {
      setTransactions(prev => [...prev, senderTransaction]);
      showToast(`✓ Payment of ₹${numericAmount.toLocaleString('en-IN')} sent to ${recipientName}`, 'success');
    }
  };

  const getVisibleTransactions = useMemo(() => {
    if (!viewingUserId) return [];
    let txs = users[currentUser]?.role === 'admin' ? transactions : transactions.filter(t => t.user === viewingUserId);
    if (categoryFilter !== 'all') txs = txs.filter(t => t.type === categoryFilter || t.catKey === categoryFilter);
    if (searchQuery) txs = txs.filter(t => t.merchant.toLowerCase().includes(searchQuery.toLowerCase()) || t.cat.toLowerCase().includes(searchQuery.toLowerCase()));
    const sortMap = { latest: (a,b) => new Date(b.date) - new Date(a.date), oldest: (a,b) => new Date(a.date) - new Date(b.date), highest: (a,b) => Math.abs(b.amount) - Math.abs(a.amount), lowest: (a,b) => Math.abs(a.amount) - Math.abs(b.amount) };
    return [...txs].sort(sortMap[sortBy] || sortMap.latest);
  }, [transactions, viewingUserId, searchQuery, categoryFilter, sortBy, users, currentUser]);

  const dashboardStats = useMemo(() => {
    if (!viewingUserId || !users[viewingUserId]) return { income: 0, expense: 0, balance: 0, savings: 0 };
    const txs = users[currentUser]?.role === 'admin' ? transactions : transactions.filter(t => t.user === viewingUserId);
    const income = txs.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
    const expense = Math.abs(txs.filter(t => t.type === 'expense').reduce((a, t) => a + t.amount, 0));
    return { income, expense, balance: users[viewingUserId].balance, savings: income > 0 ? ((income - expense) / income * 100).toFixed(1) : '0' };
  }, [transactions, viewingUserId, users, currentUser]);

  const categorySpending = useMemo(() => {
    if (!viewingUserId) return {};
    const txs = (users[currentUser]?.role === 'admin' ? transactions : transactions.filter(t => t.user === viewingUserId)).filter(t => t.type === 'expense');
    return txs.reduce((byCat, t) => ({ ...byCat, [t.catKey]: (byCat[t.catKey] || 0) + Math.abs(t.amount) }), {});
  }, [transactions, viewingUserId, users, currentUser]);

  const navigateTo = (page) => setActivePage(page);

  if (step === 'role') return <RoleSelectionScreen onSelectRole={handleRoleSelect} />;
  if (step === 'login') return <LoginScreen role={selectedRole} onLogin={handleLogin} onBack={handleBackToRole} onForgotPassword={handleForgotPassword} onRegister={handleRegister} />;
  if (step === 'forgot') return <ForgotPasswordScreen onBack={() => setStep('login')} onResetSent={handleResetSent} />;
  if (step === 'register') return <RegisterScreen onRegister={handleRegisterSuccess} onBack={() => setStep('login')} />;
  if (step === 'admin_select') return <AdminAccountSelection users={users} onSelectAccount={handleAdminSelectAccount} />;
  if (!viewingUserId || !users[viewingUserId]) return <RoleSelectionScreen onSelectRole={handleRoleSelect} />;

  const user = users[viewingUserId];
  const isAdmin = users[currentUser]?.role === 'admin';
  const isViewingOwnAccount = viewingUserId === currentUser;
  const totalGoalProgress = goals.length > 0 ? (goals.reduce((sum, g) => sum + g.current, 0) / goals.reduce((sum, g) => sum + g.target, 0) * 100).toFixed(1) : 0;

  // Filter contacts to exclude the current user
  const availableContacts = BASE_CONTACTS.filter(contact => {
    if (contact.userId && contact.userId === viewingUserId) return false;
    return true;
  });

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="app">
        <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-toggle-wrapper">
            <button className="sidebar-hamburger" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <span className="hamburger-line"></span><span className="hamburger-line"></span><span className="hamburger-line"></span>
            </button>
          </div>
          <div className="sidebar-logo"><div className="logo-mark"><div className="logo-icon">⚡</div><span className="logo-text">Fin<span>Vault</span></span></div></div>
          <nav className="sidebar-nav">
            <div className="nav-section-label">Overview</div>
            <div className={`nav-item ${activePage === 'dashboard' ? 'active' : ''}`} onClick={() => navigateTo('dashboard')}><span className="nav-icon">📊</span> Dashboard</div>
            <div className={`nav-item ${activePage === 'transactions' ? 'active' : ''}`} onClick={() => navigateTo('transactions')}><span className="nav-icon">💳</span> Transactions <span className="nav-badge">{getVisibleTransactions.length}</span></div>
            <div className={`nav-item ${activePage === 'goals' ? 'active' : ''}`} onClick={() => navigateTo('goals')}><span className="nav-icon">🎯</span> Goals</div>
            <div className={`nav-item ${activePage === 'insights' ? 'active' : ''}`} onClick={() => navigateTo('insights')}><span className="nav-icon">📈</span> Insights</div>
            {isAdmin && (<><div className="nav-section-label">Admin</div><div className={`nav-item ${activePage === 'users' ? 'active' : ''}`} onClick={() => navigateTo('users')}><span className="nav-icon">👥</span> User Management</div><div className={`nav-item ${activePage === 'reports' ? 'active' : ''}`} onClick={() => navigateTo('reports')}><span className="nav-icon">📁</span> Reports</div></>)}
            <div className="nav-section-label">Account</div>
            <div className={`nav-item ${activePage === 'settings' ? 'active' : ''}`} onClick={() => navigateTo('settings')}><span className="nav-icon">⚙️</span> Settings</div>
          </nav>
          <div className="sidebar-footer">
            <ThemeToggle />
            <LogoutButton onLogout={handleLogout} />
            <div className="user-card">
              <div className="avatar" style={{ background: user.color }}>{user.initials}</div>
              <div className="user-info">
                <div className="user-name">{user.name}</div>
                <div className={`user-role ${user.role === 'admin' ? 'role-admin' : 'role-viewer'}`}>{user.role === 'admin' ? 'Admin' : 'Viewer'}</div>
                {isAdmin && !isViewingOwnAccount && <div className="viewing-badge">Viewing as {user.name.split(' ')[0]}</div>}
              </div>
            </div>
          </div>
        </aside>

        <div className="main">
          <header className="topbar">
            <div className="topbar-title"><span>{activePage === 'dashboard' ? 'Dashboard' : activePage === 'transactions' ? 'Transactions' : activePage === 'goals' ? 'Financial Goals' : activePage === 'insights' ? 'Insights' : activePage === 'users' ? 'User Management' : activePage === 'reports' ? 'Reports' : 'Settings'}</span><span className="security-chip">🔒 Encrypted</span></div>
            <div className="profile-badge"><div className="profile-badge-avatar" style={{ background: user.color }}>{user.initials}</div><span className="profile-badge-name">{user.name.split(' ')[0]}</span></div>
            <div className="search-bar"><span>🔍</span><input type="text" placeholder="Search transactions…" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} /></div>
            <button className="icon-btn" title="Export">↓</button>
          </header>

          {activePage === 'dashboard' && (
            <div className="page active">
              {isAdmin && !isViewingOwnAccount && (<div className="admin-bar visible"><span>👁️</span><div><strong>Viewing {user.name}'s Account</strong> — Admin view mode. Payments disabled.</div><button className="btn btn-primary" onClick={() => setStep('admin_select')}>Switch Account</button></div>)}
              {isAdmin && isViewingOwnAccount && (<div className="admin-bar visible"><span>⚡</span><div><strong>Admin Mode</strong> — Viewing your own account</div><button className="btn btn-primary" onClick={() => openModal()}>+ Add Transaction</button></div>)}
              {!isAdmin && (<div className="viewer-notice show"><span>👋</span><div>Welcome back, {user.name.split(' ')[0]}! Your {user.tier} portfolio is performing well.</div></div>)}
              <div className="page-header"><div className="page-h">Good morning, {user.name.split(' ')[0]} 👋</div><div className="page-sub">{isAdmin ? `Viewing ${user.name}'s portfolio` : 'Your personal financial overview'}</div></div>
              <div className="grid-4">
                <StatCard title="Total Balance" value={formatCurrency(dashboardStats.balance)} change={12.4} icon="🏦" color="#7B68EE" />
                <StatCard title="Monthly Income" value={formatCurrency(dashboardStats.income)} change={8.2} icon="📈" color="#43e97b" />
                <StatCard title="Monthly Expenses" value={formatCurrency(dashboardStats.expense)} change={-3.1} icon="💸" color="#ff6b6b" />
                <StatCard title="Savings Rate" value={`${dashboardStats.savings}%`} change={5.4} icon="🎯" color="#4facfe" />
              </div>
              <div className="dashboard-goals-section">
                <div className="section-header"><h3>🎯 Financial Goals</h3><button className="btn btn-outline" onClick={() => navigateTo('goals')}>View All Goals →</button></div>
                {goals.length === 0 ? (
                  <div className="empty-goals-card"><div className="empty-goals-icon">🎯</div><p>No goals set yet</p><button className="btn btn-primary" onClick={() => setIsAddGoalModalOpen(true)}>Set Your First Goal</button></div>
                ) : (
                  <div className="goals-preview-grid">{goals.slice(0,3).map(goal => {
                    const progress = (goal.current / goal.target * 100).toFixed(1);
                    return (<div key={goal.id} className="goal-preview-card" onClick={() => navigateTo('goals')}><div className="goal-preview-header"><span className="goal-preview-icon">{goal.icon}</span><div><h4>{goal.title}</h4><span className="goal-preview-category">{goal.category}</span></div></div><div className="goal-preview-stats"><span>{formatCurrency(goal.current)} / {formatCurrency(goal.target)}</span><span className="goal-preview-percent">{progress}%</span></div><div className="prog-track"><div className="prog-fill" style={{ width: `${Math.min(progress,100)}%`, background: 'linear-gradient(90deg, #43e97b, #7B68EE)' }}></div></div></div>);
                  })}</div>
                )}
              </div>
              <div className="grid-3-1">
                <div className="card">
                  <div className="card-header"><div><div className="card-title">Quick Pay</div><div className="card-sub">Multiple Payment Options</div></div><span className="upi-badge">Secure</span></div>
                  {isAdmin && !isViewingOwnAccount ? (
                    <div className="admin-disabled-message"><span>🔒</span><p>Admin view mode: Payments are disabled.</p><small>You cannot make payments on behalf of this user.</small></div>
                  ) : availableContacts.length === 0 ? (
                    <div className="admin-disabled-message"><span>👤</span><p>No other users available to pay.</p><small>You cannot pay yourself.</small></div>
                  ) : (
                    availableContacts.map(c => (
                      <div key={c.name} className="mini-card" onClick={() => { setPaymentContact(c); setIsPaymentModalOpen(true); }}>
                        <div className="avatar" style={{ background: c.color, width: '30px', height: '30px' }}>{c.init}</div>
                        <div><div className="tx-name">{c.name}</div><div className="tx-ref">{c.upi}</div></div>
                        <button className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 16px' }}>Pay Now</button>
                      </div>
                    ))
                  )}
                  <div className="divider"></div>
                  <div className="payment-options-badges"><span className="payment-badge">📱 PhonePe</span><span className="payment-badge">🟢 Google Pay</span><span className="payment-badge">💙 Paytm</span><span className="payment-badge">🏦 Bank Transfer</span></div>
                </div>
                <div className="card">
                  <div className="card-header"><div><div className="card-title">Recent Activity</div></div><span className="card-action" onClick={() => navigateTo('transactions')}>View all →</span></div>
                  <table className="tx-table">
                    <tbody>
                      {getVisibleTransactions.slice(0,5).map(tx => <TransactionRow key={tx.id} tx={tx} showActions={false} />)}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activePage === 'transactions' && (
            <div className="page active">
              <div className="page-header"><div className="page-h">Transactions</div><div className="page-sub">{isAdmin ? `Viewing ${user.name}'s transactions` : `${user.name} — your transactions`}</div></div>
              <div className="card">
                <div className="tx-filters">
                  <span className={`filter-chip ${categoryFilter === 'all' ? 'active' : ''}`} onClick={() => setCategoryFilter('all')}>All</span>
                  <span className={`filter-chip ${categoryFilter === 'income' ? 'active' : ''}`} onClick={() => setCategoryFilter('income')}>Income</span>
                  <span className={`filter-chip ${categoryFilter === 'expense' ? 'active' : ''}`} onClick={() => setCategoryFilter('expense')}>Expense</span>
                  <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="latest">Latest</option><option value="oldest">Oldest</option><option value="highest">Highest</option><option value="lowest">Lowest</option>
                  </select>
                  {isAdmin && isViewingOwnAccount && <button className="btn btn-primary" onClick={() => openModal()}>+ Add</button>}
                </div>
                <table className="tx-table">
                  <thead>
                    <tr>
                      <th>Description</th><th>Date</th><th>Category</th><th>Status</th><th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getVisibleTransactions.map(tx => <TransactionRow key={tx.id} tx={tx} showActions={false} />)}
                  </tbody>
                </table>
                {getVisibleTransactions.length === 0 && <div className="empty-state"><div className="empty-icon">📭</div><div className="empty-title">No transactions</div><div className="empty-desc">Adjust filters to see results</div></div>}
              </div>
            </div>
          )}

          {activePage === 'goals' && (
            <div className="page active">
              <div className="page-header"><div className="page-h">Financial Goals</div><div className="page-sub">Track your savings and investment targets</div></div>
              {goals.length > 0 && (<div className="goals-summary-card"><div className="goals-summary-stats"><div className="summary-stat"><span className="stat-label">Total Goals</span><span className="stat-value">{goals.length}</span></div><div className="summary-stat"><span className="stat-label">Total Target</span><span className="stat-value">{formatCurrency(goals.reduce((sum,g)=>sum+g.target,0))}</span></div><div className="summary-stat"><span className="stat-label">Total Progress</span><span className="stat-value">{formatCurrency(goals.reduce((sum,g)=>sum+g.current,0))}</span></div><div className="summary-stat"><span className="stat-label">Overall Completion</span><span className="stat-value" style={{color:'#43e97b'}}>{totalGoalProgress}%</span></div></div><div className="prog-track" style={{marginTop:'16px'}}><div className="prog-fill" style={{width:`${totalGoalProgress}%`, background:'linear-gradient(90deg, #43e97b, #7B68EE)', height:'8px'}}></div></div></div>)}
              <div className="goals-actions-bar"><h3>All Goals</h3><button className="btn btn-primary" onClick={() => setIsAddGoalModalOpen(true)}>+ Set New Goal</button></div>
              {goals.length === 0 ? (<div className="empty-goals-full"><div className="empty-icon">🎯</div><h3>No Financial Goals Yet</h3><p>Start by setting your first savings or investment goal</p><button className="btn btn-primary" onClick={() => setIsAddGoalModalOpen(true)}>Create Your First Goal</button></div>) : (<div className="goals-grid">{goals.map(goal => <GoalCard key={goal.id} goal={goal} onUpdate={(g)=>{setSelectedGoal(g); setIsEditGoalModalOpen(true);}} onDelete={handleDeleteGoal} />)}</div>)}
            </div>
          )}

          {activePage === 'insights' && (
            <div className="page active">
              <div className="page-header"><div className="page-h">Insights</div><div className="page-sub">AI-powered spending analysis</div></div>
              <div className="grid-3">
                <div className="insight-card"><div className="insight-header">🏆</div><div className="insight-title">Top Category</div><div className="insight-value">{Object.entries(categorySpending).sort((a,b)=>b[1]-a[1])[0]?.[0] || '—'}</div><div className="insight-desc">Highest spending this month</div></div>
                <div className="insight-card"><div className="insight-header">💰</div><div className="insight-title">Monthly Savings</div><div className="insight-value">₹{(dashboardStats.income - dashboardStats.expense).toLocaleString('en-IN')}</div><div className="insight-desc">{((dashboardStats.income - dashboardStats.expense) / dashboardStats.income * 100).toFixed(1)}% of income saved</div></div>
                <div className="insight-card"><div className="insight-header">📊</div><div className="insight-title">Avg Transaction</div><div className="insight-value">₹{(dashboardStats.expense / (getVisibleTransactions.filter(t=>t.type==='expense').length || 1)).toLocaleString('en-IN')}</div><div className="insight-desc">Per expense transaction</div></div>
              </div>
              <div className="card"><div className="card-header"><div className="card-title">Spending by Category</div></div>{Object.entries(categorySpending).sort((a,b)=>b[1]-a[1]).map(([cat,amt])=>{const total = Object.values(categorySpending).reduce((a,b)=>a+b,0)||1; return (<div key={cat}><div className="prog-label"><span>{cat}</span><span>₹{amt.toLocaleString('en-IN')}</span></div><div className="prog-track"><div className="prog-fill" style={{ width: `${(amt/total*100).toFixed(1)}%`, background: CAT_COLORS[cat] }}></div></div></div>);})}</div>
            </div>
          )}

          {activePage === 'users' && isAdmin && (
            <div className="page active">
              <div className="page-header"><div className="page-h">User Management</div><div className="page-sub">Add, edit or remove users</div></div>
              <div className="card"><div className="card-header"><div className="card-title">All Users</div></div>
              {Object.entries(users).map(([key, u]) => (<div key={key} className="user-row" onClick={() => handleAdminSelectAccount(key)}><div className="avatar" style={{ background: u.color }}>{u.initials}</div><div className="user-meta"><div className="user-name">{u.name}</div><div className="user-email">{u.email} · {u.role === 'admin' ? 'Administrator' : u.tier} Tier</div></div><div className="user-stats"><div><div className="user-stat-val">₹{(u.balance/1000).toFixed(0)}k</div><div className="user-stat-lbl">Balance</div></div><div><div className="user-stat-val">{u.username}</div><div className="user-stat-lbl">Username</div></div></div>{key !== 'admin' && <span className="badge">Viewer</span>}{key === 'admin' && <span className="badge success">Admin</span>}</div>))}</div>
            </div>
          )}

          {activePage === 'settings' && (
            <div className="page active">
              <div className="page-header"><div className="page-h">Settings</div><div className="page-sub">Account preferences</div></div>
              <div className="grid-2">
                <div className="card"><h3>Security</h3><div className="mini-card"><span>🔒</span><span>2-Factor Authentication</span><span className="badge success">Enabled</span></div><div className="mini-card"><span>🛡️</span><span>Encryption</span><span className="badge success">AES-256</span></div><div className="mini-card"><span>🔑</span><span>UPI PIN</span><span className="badge warning">Set</span></div></div>
                <div className="card"><h3>Linked Accounts</h3><div className="mini-card"><span>📱</span><span>PhonePe UPI</span><span className="badge success">{user.upi}</span></div><div className="mini-card"><span>🏦</span><span>HDFC Bank</span><span className="badge success">Active</span></div><div className="mini-card"><span>💳</span><span>SBI Credit Card</span><span className="badge success">Active</span></div></div>
              </div>
            </div>
          )}
        </div>

        <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} contact={paymentContact} onPaymentComplete={handlePaymentComplete} />
        {isAddGoalModalOpen && <AddGoalModal onClose={() => setIsAddGoalModalOpen(false)} onAddGoal={handleAddGoal} />}
        {isEditGoalModalOpen && selectedGoal && <EditGoalModal onClose={() => setIsEditGoalModalOpen(false)} onUpdateGoal={handleUpdateGoal} goal={selectedGoal} />}
        {toastMessage && (<div className={`toast show ${toastMessage.type}`}><span>{toastMessage.type === 'success' ? '✓' : toastMessage.type === 'error' ? '⚠' : 'ℹ'}</span>{toastMessage.msg}</div>)}
      </div>
    </ThemeContext.Provider>
  );
}

export default App;