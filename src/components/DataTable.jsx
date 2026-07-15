import MoonIcon from './MoonIcon';

export default function DataTable({ rows }) {
  if (rows.length === 0) {
    return <div className="empty-state">No days match your search and filters.</div>;
  }

  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Temperature</th>
          <th>Moonrise</th>
          <th>Illumination</th>
          <th>Phase</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.date}>
            <td>{row.date}</td>
            <td>{row.temperatureF}&deg;F</td>
            <td>{row.riseTime}</td>
            <td>{row.illumination}%</td>
            <td className="phase-cell">
              <MoonIcon phaseValue={row.phaseValue} illumination={row.illumination} size={22} />
              <span>{row.phaseName}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}