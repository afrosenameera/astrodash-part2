const PHASE_OPTIONS = [
  'All Phases',
  'New Moon',
  'Waxing Crescent',
  'First Quarter',
  'Waxing Gibbous',
  'Full Moon',
  'Waning Gibbous',
  'Last Quarter',
  'Waning Crescent',
];

export default function FilterBar({
  searchQuery,
  onSearchChange,
  maxIllumination,
  onMaxIlluminationChange,
  phaseFilter,
  onPhaseFilterChange,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-field">
        <label htmlFor="date-search">Search by Date</label>
        <input
          id="date-search"
          type="text"
          placeholder="e.g. 2026-07-20"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-field filter-field-slider">
        <label htmlFor="illumination-slider">
          Max Illumination: {maxIllumination}%
        </label>
        <input
          id="illumination-slider"
          type="range"
          min="0"
          max="100"
          value={maxIllumination}
          onChange={(e) => onMaxIlluminationChange(Number(e.target.value))}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="phase-select">Moon Phase</label>
        <select
          id="phase-select"
          value={phaseFilter}
          onChange={(e) => onPhaseFilterChange(e.target.value)}
        >
          {PHASE_OPTIONS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>
    </div>
  );
}