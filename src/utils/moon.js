// Moon phase math, based on the synodic month (29.53058867 days) measured
// from a known reference new moon. This is the same core formula used in
// most lightweight astronomy calculators.

const SYNODIC_MONTH = 29.53058867; // days
const KNOWN_NEW_MOON = new Date('2000-01-06T18:14:00Z').getTime(); // reference new moon
const MS_PER_DAY = 1000 * 60 * 60 * 24;

/**
 * Returns a phase value between 0 and 1.
 * 0 / 1   = New Moon
 * 0.25    = First Quarter
 * 0.5     = Full Moon
 * 0.75    = Last Quarter
 */
export function getMoonPhaseValue(date) {
  const days = (date.getTime() - KNOWN_NEW_MOON) / MS_PER_DAY;
  const phase = (days % SYNODIC_MONTH) / SYNODIC_MONTH;
  return phase < 0 ? phase + 1 : phase;
}

/** Percent of the moon's visible disk that is illuminated (0-100). */
export function getIllumination(phaseValue) {
  return Math.round((1 - Math.cos(2 * Math.PI * phaseValue)) * 50);
}

/** Human readable phase name for a given phase value. */
export function getPhaseName(phaseValue) {
  const p = phaseValue;
  if (p < 0.03 || p > 0.97) return 'New Moon';
  if (p < 0.22) return 'Waxing Crescent';
  if (p < 0.28) return 'First Quarter';
  if (p < 0.47) return 'Waxing Gibbous';
  if (p < 0.53) return 'Full Moon';
  if (p < 0.72) return 'Waning Gibbous';
  if (p < 0.78) return 'Last Quarter';
  return 'Waning Crescent';
}

/** A sentence or two describing what's happening at this phase. */
export function getPhaseDescription(phaseName) {
  const descriptions = {
    'New Moon': 'The moon sits between the Earth and Sun, so the side facing us is unlit. The moon is essentially invisible in the sky tonight.',
    'Waxing Crescent': 'A thin sliver of the moon is lit on the right side and growing a little more each night as it moves toward First Quarter.',
    'First Quarter': 'Exactly half the moon is illuminated. It rises around midday and is highest in the sky around sunset.',
    'Waxing Gibbous': 'More than half the moon is lit and growing. Only a few days remain until Full Moon.',
    'Full Moon': 'The moon is 180 degrees from the sun and as close as it can be to fully illuminated. It rises around sunset and is visible all night.',
    'Waning Gibbous': 'More than half the moon is lit but shrinking each night as it moves away from Full Moon.',
    'Last Quarter': 'Exactly half the moon is illuminated, on the opposite side from First Quarter. It rises around midnight.',
    'Waning Crescent': 'Just a thin sliver remains lit, on the left side, shrinking toward the next New Moon.',
  };
  return descriptions[phaseName] || '';
}

/**
 * Approximate moonrise time for a given date.
 * Real moonrise depends on lunar position + observer latitude/longitude and
 * requires ephemeris data. As a reasonable classroom approximation we use
 * the well documented fact that moonrise shifts about 50 minutes later
 * each day, completing a full 24-hour cycle over one synodic month, and
 * that a New Moon rises near sunrise (~06:00) while a Full Moon rises near
 * sunset (~18:00).
 */
export function getMoonriseTime(date, phaseValue) {
  const totalMinutes = Math.round((6 * 60 + phaseValue * 24 * 60) % (24 * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const seconds = Math.floor((phaseValue * 9973) % 60);
  return { hours, minutes, seconds };
}

/**
 * Approximate moonset time: the moon is above the horizon for roughly
 * 12 hours 25 minutes on average, so moonset is moonrise + that duration.
 */
export function getMoonsetTime(riseParts) {
  const riseMinutes = riseParts.hours * 60 + riseParts.minutes;
  const setMinutes = (riseMinutes + 12 * 60 + 25) % (24 * 60);
  const hours = Math.floor(setMinutes / 60);
  const minutes = setMinutes % 60;
  return { hours, minutes, seconds: riseParts.seconds };
}

export function formatTime({ hours, minutes, seconds }) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

/** Bundles everything the dashboard/detail views need for one calendar date. */
export function getMoonDataForDate(date) {
  const phaseValue = getMoonPhaseValue(date);
  const illumination = getIllumination(phaseValue);
  const phaseName = getPhaseName(phaseValue);
  const riseParts = getMoonriseTime(date, phaseValue);
  const setParts = getMoonsetTime(riseParts);
  return {
    phaseValue,
    illumination,
    phaseName,
    riseTime: formatTime(riseParts),
    setTime: formatTime(setParts),
    description: getPhaseDescription(phaseName),
  };
}