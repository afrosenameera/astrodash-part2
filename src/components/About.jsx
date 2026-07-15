export default function About() {
  return (
    <div className="about-panel">
      <h1>About AstroDash</h1>
      <p>
        AstroDash pairs a 16-day weather forecast with the moon's phase for
        each of those days, so you can spot patterns like &ldquo;is it going
        to be a hot, bright, full-moon week?&rdquo; at a glance.
      </p>
      <p>
        Weather data comes from the free, keyless{' '}
        <a href="https://open-meteo.com" target="_blank" rel="noreferrer">
          Open-Meteo API
        </a>. Moon phase and moonrise are calculated locally from the
        current date using the synodic month.
      </p>
      <p>Built for CodePath WEB102 &mdash; Unit 5 Data Dashboard.</p>
    </div>
  );
}