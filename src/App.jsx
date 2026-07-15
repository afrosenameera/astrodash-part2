import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopCards from './components/TopCards';
import SummaryStats from './components/SummaryStats';
import FilterBar from './components/FilterBar';
import DataTable from './components/DataTable';
import About from './components/About';
import { fetchForecast } from './utils/weatherApi';
import { getMoonDataForDate } from './utils/moon';
import './App.css';

export default function App() {
  const [view, setView] = useState('dashboard');
  const [city, setCity] = useState('New York, USA');

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [maxIllumination, setMaxIllumination] = useState(100);
  const [phaseFilter, setPhaseFilter] = useState('All Phases');

  useEffect(() => {
    let isCancelled = false;

    async function loadForecast() {
      setLoading(true);
      setError(null);
      try {
        const weatherDays = await fetchForecast(city);

        const merged = weatherDays.map((day) => {
          const dateObj = new Date(`${day.date}T12:00:00`);
          const moon = getMoonDataForDate(dateObj);
          return {
            date: day.date,
            temperatureF: day.temperatureF,
            ...moon,
          };
        });

        if (!isCancelled) setRows(merged);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    loadForecast();
    return () => { isCancelled = true; };
  }, [city]);

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const matchesSearch = row.date.includes(searchQuery.trim());
      const matchesIllumination = row.illumination <= maxIllumination;
      const matchesPhase = phaseFilter === 'All Phases' || row.phaseName === phaseFilter;
      return matchesSearch && matchesIllumination && matchesPhase;
    });
  }, [rows, searchQuery, maxIllumination, phaseFilter]);

  function handleNavigate(key) {
    setView(key === 'search' ? 'dashboard' : key);
  }

  return (
    <div className="app-shell">
      <Sidebar active={view} onNavigate={handleNavigate} />

      <main className="main-content">
        {view === 'about' ? (
          <About />
        ) : (
          <>
            <TopCards city={city} onCityChange={setCity} />

            {loading && <div className="status-banner">Loading forecast for {city}&hellip;</div>}
            {error && (
              <div className="status-banner status-error">
                Couldn&rsquo;t load weather data: {error}
              </div>
            )}

            {!loading && !error && (
              <>
                <SummaryStats rows={rows} />

                <div className="dashboard-panel">
                  <FilterBar
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    maxIllumination={maxIllumination}
                    onMaxIlluminationChange={setMaxIllumination}
                    phaseFilter={phaseFilter}
                    onPhaseFilterChange={setPhaseFilter}
                  />
                  <DataTable rows={filteredRows} />
                </div>
              </>
            )}
          </>
        )}
      </main>
    </div>
  );
}