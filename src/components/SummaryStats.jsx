// Computes the three required summary statistics from the full fetched
// dataset (not the filtered view, so the stats stay stable as the user
// searches/filters).
export default function SummaryStats({ rows }) {
  if (rows.length === 0) return null;

  const temps = rows.map((r) => r.temperatureF);
  const avgTemp = (temps.reduce((sum, t) => sum + t, 0) / temps.length).toFixed(1);

  const hottest = rows.reduce((max, r) => (r.temperatureF > max.temperatureF ? r : max), rows[0]);

  const phaseCounts = rows.reduce((counts, r) => {
    counts[r.phaseName] = (counts[r.phaseName] || 0) + 1;
    return counts;
  }, {});
  const mostCommonPhase = Object.entries(phaseCounts).sort((a, b) => b[1] - a[1])[0];

  return (
    <section className="stats-row">
      <div className="stat-card">
        <div className="stat-label">Average High Temp</div>
        <div className="stat-value">{avgTemp}&deg;F</div>
        <div className="stat-detail">across {rows.length} days</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Hottest Day</div>
        <div className="stat-value">{hottest.temperatureF}&deg;F</div>
        <div className="stat-detail">{hottest.date}</div>
      </div>
      <div className="stat-card">
        <div className="stat-label">Most Common Moon Phase</div>
        <div className="stat-value stat-value-sm">{mostCommonPhase[0]}</div>
        <div className="stat-detail">{mostCommonPhase[1]} of {rows.length} days</div>
      </div>
    </section>
  );
}