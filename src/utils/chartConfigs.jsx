export const balanceChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { color: '#8b90a0', font: { size: 11 } } },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: '#8b90a0', font: { size: 11 }, callback: v => '₹' + (v / 1000).toFixed(0) + 'k' }
    }
  }
};

export const barChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#8b90a0', font: { size: 11 } } },
    y: {
      grid: { color: 'rgba(255,255,255,0.04)' },
      ticks: { color: '#8b90a0', font: { size: 11 }, callback: v => '₹' + v / 1000 + 'k' }
    }
  }
};

export const donutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%',
  plugins: { legend: { display: false } }
};