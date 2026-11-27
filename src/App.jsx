import { useState, useEffect } from 'react'
import './App.css'
import logo from './assets/logo.png'

// 18 December 2026, 18:00 Sofia time (EET, UTC+2 in winter)
const TARGET_DATE = new Date('2026-12-18T18:00:00+02:00')

function getTimeLeft() {
  const diff = TARGET_DATE - Date.now()

  if (diff <= 0) {
    return { weeks: 0, days: 0, hours: 0, minutes: 0, seconds: 0, total: 0 }
  }

  const totalSeconds = Math.floor(diff / 1000)
  const totalMinutes = Math.floor(totalSeconds / 60)
  const totalHours = Math.floor(totalMinutes / 60)
  const totalDays = Math.floor(totalHours / 24)

  return {
    weeks: Math.floor(totalDays / 7),
    days: totalDays % 7,
    hours: totalHours % 24,
    minutes: totalMinutes % 60,
    seconds: totalSeconds % 60,
    total: diff,
  }
}

function Countdown({ time, variant }) {
  const units = [
    ['weeks', 'Weeks'],
    ['days', 'Days'],
    ['hours', 'Hours'],
    ['minutes', 'Minutes'],
    ['seconds', 'Seconds'],
  ]
  return (
    <div className={`countdown countdown--${variant}`} aria-hidden={variant === 'dune'}>
      {units.map(([key, label], i) => (
        <div className="countdown-unit" key={key}>
          {i > 0 && <span className="sep">:</span>}
          <div className="digit-block">
            <div className="digit-value">{String(time[key]).padStart(2, '0')}</div>
            <div className="digit-label">{label}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

function Finale({ variant }) {
  return (
    <div className={`finale finale--${variant}`} aria-hidden={variant === 'dune'}>
      <p className="finale-title">
        <span className="finale-title-left">The Hour</span>
        <span className="finale-title-right">Has Come</span>
      </p>
      <p className="finale-call">Witness It</p>
      <p className="finale-sub">Two legends · One night · Remember it forever</p>
    </div>
  )
}

function BackgroundVideo({ name }) {
  return (
    <video
      className="bg-video"
      src={`/videos/${name}.mp4`}
      poster={`/videos/${name}-poster.jpg`}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  )
}

export default function App() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const isDoomsday = time.total <= 0

  return (
    <div className="app">
      {/* ─── Split background ─── */}
      <div className="half half--doom">
        <BackgroundVideo name="doomsday" />
        <div className="tint tint--doom" />
      </div>
      <div className="half half--dune">
        <BackgroundVideo name="dune" />
        <div className="tint tint--dune" />
        <div className="sand-drift" />
      </div>
      <div className="seam" />
      <div className="noise" />

      <main className="container">
        <div className="logo-wrap">
          <img src={logo} alt="Bridgeburners logo" className="logo-img" />
        </div>

        <p className="kicker">The Bridgeburners Book Club</p>

        {/* ─── Split headlines ─── */}
        <div className="split split--titles">
          <div className="side side--doom">
            <p className="eyebrow eyebrow--doom">Avengers</p>
            <h1 className="title title--doom">Doomsday</h1>
            <p className="tagline tagline--doom">Kneel before Doom</p>
          </div>
          <div className="side side--dune">
            <p className="eyebrow eyebrow--dune">Dune</p>
            <h1 className="title title--dune">Part Three</h1>
            <p className="tagline tagline--dune">Walk without rhythm</p>
          </div>
        </div>

        {/* ─── Countdown, split down the middle ─── */}
        <div className="countdown-stack" role="timer" aria-live="off">
          {isDoomsday ? (
            <>
              <Finale variant="doom" />
              <Finale variant="dune" />
            </>
          ) : (
            <>
              <Countdown time={time} variant="doom" />
              <Countdown time={time} variant="dune" />
            </>
          )}
        </div>

        {/* ─── Split date stamp ─── */}
        <div className="split split--date">
          <p className="side side--doom date date--doom">18 · XII · MMXXVI</p>
          <p className="side side--dune date date--dune">18:00 · Sofia</p>
        </div>
      </main>
    </div>
  )
}
