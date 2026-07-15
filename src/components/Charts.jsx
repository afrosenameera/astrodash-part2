import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';

// Shorten "2026-07-20" to "07-20" for compact x-axis labels.
function shortDate(dateStr) {
  return dateStr.slice(5);
}

export default function Charts({ rows }) {
  if (rows.length === 0) return null;

  const chartData = rows.map((r) => ({
    date: shortDate(r.date),
    temperature: r.temperatureF,
    illumination: r.illumination,
  }));

  return (
    <section className="charts-row">
      <div className="chart-card">
        <h3 className="chart-title">Temperature Trend</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="date" stroke="#a7a1c9" fontSize={12} />
            <YAxis stroke="#a7a1c9" fontSize={12} unit="°F" />
            <Tooltip
              contentStyle={{ background: '#241a4a', border: '1px solid #4a4680', borderRadius: 8 }}
              labelStyle={{ color: '#f4f2fb' }}
            />
            <Line type="monotone" dataKey="temperature" stroke="#f2c14e" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3 className="chart-title">Moon Illumination</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
            <XAxis dataKey="date" stroke="#a7a1c9" fontSize={12} />
            <YAxis stroke="#a7a1c9" fontSize={12} unit="%" />
            <Tooltip
              contentStyle={{ background: '#241a4a', border: '1px solid #4a4680', borderRadius: 8 }}
              labelStyle={{ color: '#f4f2fb' }}
            />
            <Bar dataKey="illumination" fill="#8b8fd8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}