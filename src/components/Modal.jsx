import React from 'react';

const Modal = ({ isOpen, onClose, title, formData, setFormData, onSave }) => {
  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="modal-overlay open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-title">{title}</div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Type</label>
            <select className="form-select" name="type" value={formData.type} onChange={handleChange}>
              <option>Expense</option>
              <option>Income</option>
              <option>Transfer</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Amount (₹)</label>
            <input className="form-input" type="number" name="amount" value={formData.amount} onChange={handleChange} placeholder="0.00" />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Merchant / Description</label>
          <input className="form-input" type="text" name="merchant" value={formData.merchant} onChange={handleChange} placeholder="e.g. Swiggy, Salary…" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Category</label>
            <select className="form-select" name="category" value={formData.category} onChange={handleChange}>
              <option>Food & Dining</option><option>Shopping</option><option>Utilities</option>
              <option>Entertainment</option><option>Travel</option><option>Health</option>
              <option>Transfer</option><option>Income</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input className="form-input" type="date" name="date" value={formData.date} onChange={handleChange} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Payment Method</label>
          <select className="form-select" name="method" value={formData.method} onChange={handleChange}>
            <option>PhonePe UPI</option><option>HDFC Debit Card</option>
            <option>SBI Credit Card</option><option>Net Banking</option><option>Cash</option>
          </select>
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={onSave}>Save Transaction</button>
        </div>
      </div>
    </div>
  );
};

export default Modal;