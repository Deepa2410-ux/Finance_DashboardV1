import React, { useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import InsightCard from '../components/InsightCard';
import { CAT_COLORS } from '../data/constants';
import { barChartOptions } from '../utils/chartConfigs';

const Insights = ({ currentUser, transactions }) => {
  const txs = currentUser === 'admin' ? transactions : transactions.filter(t => t.user === currentUser);
  
  const { topCategory, totalIncome, totalExpense, avgTxSize, categorySpending } = useMemo(() => {
    const expTx = txs.filter(t => t.type === 'expense');
    const byCat = {};
    expTx.forEach(t => { byCat[t.catKey] = (byCat[t.catKey] || 0) + Math.abs(t.amount); });
    const sorted = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
    const top = sorted[0];
    const inc = txs.filter(t => t.type === 'income').reduce((a, t) => a + t.amount, 0);
    const exp = expTx.reduce((a, t) => a + Math.abs(t.amount), 0);
    const avg = expTx.length ? (exp / expTx.length).toFixed(0) : 0;
    return { topCategory: top, totalIncome: inc, totalExpense: exp, avgTxSize: avg, categorySpending: byCat };
  }, [txs]);

  const monthlyBarData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr'],
    datasets: [
      { label: 'Spending', data: [28000, 33000, 38000, 42680], backgroundColor: 'rgba(167,139,250,0.7)', borderRadius: 4 },
      { label: 'Income', data: [85000, 95000, 110000, 120000], backgroundColor: 'rgba(79,142,247,0.7)', borderRadius: 4 }
    ]
  };

  const total = Object.values(categorySpending).reduce((a, b) => a + b, 0) || 1;

  return (
    <div className="page active">
      <div className="page-header"><div className="page-h">Insights</div><div className="page-sub">AI-powered spending analysis</div></div>
      <div className="grid-3">
        <InsightCard color="var(--amber)" icon="🏆" title="Top Spending Category" value={topCategory ? topCategory[0].replace('-', ' ') : '—'} desc={topCategory ? `₹${topCategory[1].toLocaleString('en-IN')} spent · ${((topCategory[1] / totalExpense) * 100).toFixed(0)}% of total expenses` : 'No data'} />
        <InsightCard color="var(--green)" icon="💹" title="Savings This Month" value={totalIncome > 0 ? '₹' + (totalIncome - totalExpense).toLocaleString('en-IN') : '₹0'} desc={totalIncome > 0 ? `${((totalIncome - totalExpense) / totalIncome * 100).toFixed(1)}% savings rate · On track!` : 'No income recorded'} />
        <InsightCard color="var(--accent)" icon="📊" title="Avg Transaction Size" value={`₹${parseInt(avgTxSize).toLocaleString('en-IN')}`} desc={`${txs.filter(t => t.type === 'expense').length} expense transactions this month`} />
      </div>
      <div className="grid-2">
        <div className="card">
          <div className="card-header"><div className="card-title">Category Breakdown</div></div>
          {Object.entries(categorySpending).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([cat, amount]) => (
            <div key={cat} className="prog-row">
              <div className="prog-label"><span style={{ color: 'var(--text2)', textTransform: 'capitalize' }}>{cat}</span><span style={{ fontFamily: 'var(--mono)', fontSize: '12px' }}>₹{amount.toLocaleString('en-IN')}</span></div>
              <div className="prog-track"><div className="prog-fill" style={{ width: `${(amount / total * 100).toFixed(1)}%`, background: CAT_COLORS[cat] || '#4f8ef7' }}></div></div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-header"><div className="card-title">Monthly Comparison</div></div>
          <div className="chart-wrap" style={{ height: '200px' }}><Bar data={monthlyBarData} options={barChartOptions} /></div>
        </div>
      </div>
    </div>
  );
};

export default Insights;