import { useEffect, useState } from 'react';
import MoonIcon from './MoonIcon';
import { getMoonDataForDate } from '../utils/moon';
import { CITY_NAMES } from '../utils/weatherApi';

export default function TopCards({ city, onCityChange }) {
  const [now, setNow] = useState(new Date());

  // Live-updating clock. This is a second `useEffect`, separate from the
  // data-fetching one in App.jsx, since it manages an interval/timer
  // instead of an API call.
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const moon = getMoonDataForDate(now);
  const clockStr = now.toLocaleTimeString('en-US', { hour12: false });

  return (
    <section className="top-cards">
      <div className="card card-city">
        <label className="card-eyebrow" htmlFor="city-select">Location</label>
        <select
          id="city-select"
          className="city-select"
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
        >
          {CITY_NAMES.map((name) => (
            <option key={name} value={name}>{name.split(',')[0]}</option>
          ))}
        </select>
        <div className="card-sub">{city} &middot; {clockStr} local</div>
      </div>

      <div className="card card-time">
        <div className="card-value">{moon.riseTime}</div>
        <div className="card-sub">Moonrise Today</div>
      </div>

      <div className="card card-moon">
        <MoonIcon phaseValue={moon.phaseValue} illumination={moon.illumination} size={48} />
        <div className="card-sub">{moon.phaseName} &middot; {moon.illumination}% lit</div>
      </div>
    </section>
  );
}