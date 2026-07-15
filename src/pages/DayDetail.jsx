import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import MoonIcon from '../components/MoonIcon';
import { fetchTemperatureForDate } from '../utils/weatherApi';
import { getMoonDataForDate } from '../utils/moon';

export default function DayDetail() {
  const { date } = useParams();
  const [searchParams] = useSearchParams();
  const city = searchParams.get('city') || 'New York, USA';

  const [temperatureF, setTemperatureF] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    async function loadDay() {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchTemperatureForDate(city, date);
        if (!isCancelled) setTemperatureF(result ? result.temperatureF : null);
      } catch (err) {
        if (!isCancelled) setError(err.message);
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }

    loadDay();
    return () => { isCancelled = true; };
  }, [city, date]);

  const dateObj = new Date(`${date}T12:00:00`);
  const moon = getMoonDataForDate(dateObj);

  return (
    <div className="detail-panel">
      <Link to="/" className="back-link">&larr; Back to Dashboard</Link>

      <div className="detail-header">
        <MoonIcon phaseValue={moon.phaseValue} illumination={moon.illumination} size={56} />
        <div>
          <h1>{date}</h1>
          <div className="card-sub">{city}</div>
        </div>
      </div>

      {loading && <div className="status-banner">Loading details&hellip;</div>}
      {error && (
        <div className="status-banner status-error">Couldn&rsquo;t load weather data: {error}</div>
      )}

      {!loading && !error && (
        <div className="detail-grid">
          <div className="detail-fact">
            <div className="stat-label">Temperature</div>
            <div className="stat-value">
              {temperatureF !== null ? `${temperatureF}°F` : 'No data for this date'}
            </div>
          </div>
          <div className="detail-fact">
            <div className="stat-label">Phase</div>
            <div className="stat-value stat-value-sm">{moon.phaseName}</div>
          </div>
          <div className="detail-fact">
            <div className="stat-label">Illumination</div>
            <div className="stat-value">{moon.illumination}%</div>
          </div>
          <div className="detail-fact">
            <div className="stat-label">Moonrise</div>
            <div className="stat-value stat-value-sm">{moon.riseTime}</div>
          </div>
          <div className="detail-fact">
            <div className="stat-label">Moonset</div>
            <div className="stat-value stat-value-sm">{moon.setTime}</div>
          </div>
        </div>
      )}

      <div className="detail-description">
        <h3>What's happening tonight</h3>
        <p>{moon.description}</p>
      </div>
    </div>
  );
}