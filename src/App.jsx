import { useEffect, useState } from "react";
import "./App.css";
import { Header } from "./components/countdown/Header";
import { Button } from "./components/ui/Button";
import { modeToSecond } from "./utils/mode-helper";
import { timeEnd, timeFormat } from "./utils/timer.format";

const TIME_STEPS = [
  { label: "-5 daq", seconds: -300 },
  { label: "-1 daq", seconds: -60 },
  { label: "-15 son", seconds: -15 },
  { label: "+15 son", seconds: 15 },
  { label: "+1 daq", seconds: 60 },
  { label: "+5 daq", seconds: 300 },
];

function App() {
  const [mode, setMode] = useState("pomodoro");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [started, setStarted] = useState(false);
  const [time, setTime] = useState(modeToSecond(mode));
  const { hour, minute, second } = timeFormat(time);
  const [intervalId, setIntervalId] = useState(null);
  const currentModeTime = modeToSecond(mode) / 60;
  const finishTime = timeEnd(currentModeTime, currentTime);
  const endTimePercentage = parseInt((time / 60 / currentModeTime) * 100);
  const stopTime = () => {
    clearInterval(intervalId);
    setIntervalId(null);
  };
  const startTime = () => {
    const id = setInterval(() => {
      setTime((prevTime) => Math.max(0, prevTime - 1));
    }, 1000);
    setIntervalId(id);
    setStarted(true);
  };
  const changeTime = (deltaSeconds) => {
    setTime((prevTime) => Math.max(0, prevTime + deltaSeconds));
  };
  const resetTime = () => {
    stopTime();
    setTime(modeToSecond(mode));
    setStarted(false);
  };
  return (
    <div className="timer-page">
      <Header />
      <main className="dashboard-grid">
        <section className="card hero-timer-card">
          <div className="mode-tabs">
            <Button className="mode-tab active">Pomodoro (25m)</Button>
            <Button className="mode-tab">Qisqa tanaffus (5m)</Button>
            <Button className="mode-tab">Uzun tanaffus (15m)</Button>
            <Button className="mode-tab">Maxsus rejim</Button>
          </div>

          <div className="task-banner">
            <span className="task-badge">Fokus</span>
            <input
              type="text"
              className="task-input"
              placeholder="Hozir qaysi vazifa ustida ishlayapsiz? (masalan: React useEffect darsi)"
              defaultValue="React useEffect & Timer amaliyoti"
            />
          </div>

          <div className="ring-wrapper">
            <svg className="progress-ring" viewBox="0 0 300 300">
              <defs>
                <linearGradient
                  id="timerGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <circle className="ring-track" cx="150" cy="150" r="135" />
              <circle className="ring-progress" cx="150" cy="150" r="135" />
            </svg>

            <div className="ring-center">
              <span className="status-chip running">● Faol ishlamoqda</span>

              <div className="time-readout">
                <div className="time-segment">
                  <span className="time-digits">{hour}</span>
                  <span className="time-unit">Soat</span>
                </div>
                <span className="time-colon">:</span>
                <div className="time-segment">
                  <span className="time-digits">{minute}</span>
                  <span className="time-unit">Daqiqa</span>
                </div>
                <span className="time-colon">:</span>
                <div className="time-segment">
                  <span className="time-digits">{second}</span>
                  <span className="time-unit">Soniya</span>
                </div>
              </div>

              <p className="finish-estimate">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                Tugash vaqti: <strong>{finishTime}</strong> ({endTimePercentage}
                % qoldi)
              </p>
            </div>
          </div>

          <div className="step-adjust-row">
            {TIME_STEPS.map(({ label, seconds }) => (
              <Button
                key={label}
                className="step-btn"
                onClick={() => changeTime(seconds)}
              >
                {label}
              </Button>
            ))}
          </div>

          <div className="primary-controls">
            <Button
              className="btn-icon-secondary"
              title="Qayta tiklash (Reset)"
              onClick={resetTime}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </Button>

            {intervalId ? (
              <Button onClick={stopTime} className="btn-main-action">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
                To&apos;xtatib turish
              </Button>
            ) : (
              <Button onClick={startTime} className="btn-resume-action">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                {started ? "Davom etish" : "Boshlash"}
              </Button>
            )}

            <Button
              className="btn-icon-secondary"
              title="Oraliq vaqtni saqlash (Checkpoint)"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                <line x1="4" y1="22" x2="4" y2="15" />
              </svg>
            </Button>
          </div>

          <div className="stats-strip">
            <div className="stat-box">
              <span className="stat-value">4 ta</span>
              <p className="stat-label">Bajarilgan sessiya</p>
            </div>
            <div className="stat-box">
              <span className="stat-value">01:40</span>
              <p className="stat-label">Umumiy fokus vaqti</p>
            </div>
            <div className="stat-box">
              <span className="stat-value">3 ta</span>
              <p className="stat-label">Saqlangan nuqtalar</p>
            </div>
          </div>
        </section>
        <aside className="side-panels">
          <div className="card">
            <div className="panel-header">
              <h2 className="panel-title">Maxsus vaqt o&apos;rnatish</h2>
              <span className="panel-hint">HH : MM : SS</span>
            </div>

            <div className="custom-time-grid">
              <div className="time-field">
                <label htmlFor="hoursInput">Soat</label>
                <input
                  id="hoursInput"
                  type="number"
                  min="0"
                  max="99"
                  defaultValue="0"
                />
              </div>
              <div className="time-field">
                <label htmlFor="minutesInput">Daqiqa</label>
                <input
                  id="minutesInput"
                  type="number"
                  min="0"
                  max="59"
                  defaultValue="25"
                />
              </div>
              <div className="time-field">
                <label htmlFor="secondsInput">Soniya</label>
                <input
                  id="secondsInput"
                  type="number"
                  min="0"
                  max="59"
                  defaultValue="0"
                />
              </div>
            </div>

            <Button className="btn-apply-time">Vaqtni taymerga yuklash</Button>
          </div>

          <div className="card">
            <div className="panel-header">
              <h2 className="panel-title">Tezkor shablonlar</h2>
              <span className="panel-hint">1 bosishda tanlash</span>
            </div>

            <div className="presets-grid">
              <Button className="preset-chip">
                <span>01:00</span>
                <small>Pitch / Sprint</small>
              </Button>
              <Button className="preset-chip">
                <span>05:00</span>
                <small>Tanaffus</small>
              </Button>
              <Button className="preset-chip">
                <span>10:00</span>
                <small>Standup</small>
              </Button>
              <Button className="preset-chip active">
                <span>25:00</span>
                <small>Pomodoro</small>
              </Button>
              <Button className="preset-chip">
                <span>45:00</span>
                <small>Dars / Fokus</small>
              </Button>
              <Button className="preset-chip">
                <span>60:00</span>
                <small>Imtihon bloki</small>
              </Button>
            </div>
          </div>

          <div className="card">
            <div className="panel-header">
              <h2 className="panel-title">Taymer sozlamalari</h2>
              <span className="panel-hint">Avtomatika</span>
            </div>

            <div className="settings-list">
              <div className="setting-row">
                <div className="setting-info">
                  <strong>Ovozli ogohlantirish</strong>
                  <span>Vaqt tugaganda signal chalish</span>
                </div>
                <Button
                  className="toggle-switch on"
                  aria-label="Ovozli ogohlantirish"
                >
                  <span className="toggle-knob" />
                </Button>
              </div>

              <div className="setting-row">
                <div className="setting-info">
                  <strong>Avto-qayta boshlash</strong>
                  <span>Tugashi bilan keyingi bosqichga o&apos;tish</span>
                </div>
                <Button
                  className="toggle-switch"
                  aria-label="Avto-qayta boshlash"
                >
                  <span className="toggle-knob" />
                </Button>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="panel-header">
              <h2 className="panel-title">Saqlangan vaqtlar &amp; Tarix</h2>
              <Button className="btn-text-clear">Tozalash</Button>
            </div>

            <div className="history-list">
              <div className="history-item">
                <div className="history-left">
                  <span className="history-index">#3</span>
                  <div>
                    <span className="history-title">Checkpoint saqlandi</span>
                    <small className="history-sub">Pomodoro • 14:23 da</small>
                  </div>
                </div>
                <span className="history-time">18:45</span>
              </div>

              <div className="history-item">
                <div className="history-left">
                  <span className="history-index">#2</span>
                  <div>
                    <span className="history-title">
                      Qisqa tanaffus yakunlandi
                    </span>
                    <small className="history-sub">Tanaffus • 14:15 da</small>
                  </div>
                </div>
                <span className="history-time">05:00</span>
              </div>

              <div className="history-item">
                <div className="history-left">
                  <span className="history-index">#1</span>
                  <div>
                    <span className="history-title">
                      React useEffect amaliyoti
                    </span>
                    <small className="history-sub">Pomodoro • 14:10 da</small>
                  </div>
                </div>
                <span className="history-time">25:00</span>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
