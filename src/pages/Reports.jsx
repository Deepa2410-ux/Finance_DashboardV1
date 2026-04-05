import React from 'react';

const Reports = ({ exportData, showToast }) => {
  return (
    <div className="page active">
      <div className="page-header"><div className="page-h">Reports</div><div className="page-sub">Export and generate financial reports</div></div>
      <div className="grid-3">
        <div className="card" style={{ textAlign: 'center', padding: '28px' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>📊</div>
          <div style={{ fontWeight: 500, marginBottom: '6px' }}>Full Report</div>
          <div style={{ fontSize: '12px', color: 'var(--text2)', marginBottom: '16px' }}>All users · All time</div>
          <button className="btn btn-primary" onClick={exportData}>Export CSV</button>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '28px' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>📈</div>
          <div style={{ fontWeight: 500, marginBottom: '6px' }}>Monthly Summary</div>
          <div style={{ fontSize: '12px', color: 'var(--text2)', marginBottom: '16px' }}>April 2025</div>
          <button className="btn btn-outline" onClick={() => showToast('📄 Generating PDF…')}>Export PDF</button>
        </div>
        <div className="card" style={{ textAlign: 'center', padding: '28px' }}>
          <div style={{ fontSize: '32px', marginBottom: '10px' }}>🔍</div>
          <div style={{ fontWeight: 500, marginBottom: '6px' }}>Audit Log</div>
          <div style={{ fontSize: '12px', color: 'var(--text2)', marginBottom: '16px' }}>All admin actions</div>
          <button className="btn btn-outline" onClick={() => showToast('🔒 Audit log downloaded')}>Download</button>
        </div>
      </div>
    </div>
  );
};

export default Reports;