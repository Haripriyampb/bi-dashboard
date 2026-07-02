import { useState } from 'react';
import Papa from 'papaparse';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';

const sampleData = [
  { month: 'Jan', revenue: 4000, expenses: 2400, profit: 1600 },
  { month: 'Feb', revenue: 3000, expenses: 1398, profit: 1602 },
  { month: 'Mar', revenue: 5000, expenses: 3800, profit: 1200 },
  { month: 'Apr', revenue: 4780, expenses: 2908, profit: 1872 },
  { month: 'May', revenue: 5890, expenses: 3800, profit: 2090 },
  { month: 'Jun', revenue: 6390, expenses: 3800, profit: 2590 },
];

const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'];

function App() {
  const [data, setData] = useState(sampleData);
  const [search, setSearch] = useState('');

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      complete: (result) => {
        setData(result.data.filter(row => row.month));
      }
    });
  };

  const filteredData = data.filter(row =>
    row.month?.toLowerCase().includes(search.toLowerCase())
  );

  const totalRevenue = data.reduce((sum, row) => sum + (row.revenue || 0), 0);
  const totalExpenses = data.reduce((sum, row) => sum + (row.expenses || 0), 0);
  const totalProfit = data.reduce((sum, row) => sum + (row.profit || 0), 0);
  const avgProfit = (totalProfit / (data.length || 1)).toFixed(0);

  return (
    <div className="dashboard">
      <header className="header">
        <h1>📊 Business Intelligence Dashboard</h1>
        <div className="controls">
          <input
            type="text"
            placeholder="Filter by month..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <label className="upload-btn">
            Upload CSV
            <input type="file" accept=".csv" onChange={handleFileUpload} hidden />
          </label>
        </div>
      </header>

      <div className="kpi-grid">
        <div className="kpi-card revenue">
          <span className="kpi-label">Total Revenue</span>
          <span className="kpi-value">${totalRevenue.toLocaleString()}</span>
        </div>
        <div className="kpi-card expenses">
          <span className="kpi-label">Total Expenses</span>
          <span className="kpi-value">${totalExpenses.toLocaleString()}</span>
        </div>
        <div className="kpi-card profit">
          <span className="kpi-label">Total Profit</span>
          <span className="kpi-value">${totalProfit.toLocaleString()}</span>
        </div>
        <div className="kpi-card avg">
          <span className="kpi-label">Avg Monthly Profit</span>
          <span className="kpi-value">${Number(avgProfit).toLocaleString()}</span>
        </div>
      </div>

      <div className="chart-grid">
        <div className="chart-card">
          <h3>Revenue vs Expenses</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} />
              <Line type="monotone" dataKey="expenses" stroke="#ec4899" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Monthly Profit</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={filteredData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="profit" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Revenue Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={filteredData}
                dataKey="revenue"
                nameKey="month"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label
              >
                {filteredData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card table-card">
          <h3>Data Table</h3>
          <table>
            <thead>
              <tr><th>Month</th><th>Revenue</th><th>Expenses</th><th>Profit</th></tr>
            </thead>
            <tbody>
              {filteredData.map((row, i) => (
                <tr key={i}>
                  <td>{row.month}</td>
                  <td>${row.revenue?.toLocaleString()}</td>
                  <td>${row.expenses?.toLocaleString()}</td>
                  <td>${row.profit?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;