import { useEffect, useState } from "react";

export const Header = () => {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);
  }, []);
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-logo">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="13" r="8" />
            <path d="M12 9v4l2.5 2.5" />
            <path d="M9 2h6" />
          </svg>
        </div>
        <div>
          <h1 className="brand-title">ChronoPulse</h1>
          <p className="brand-subtitle">
            Smart Multi-Functional Countdown Timer
          </p>
        </div>
      </div>

      <div className="topbar-meta">
        <div className="live-clock-pill">
          <span className="pulse-dot" />
          <span>Joriy vaqt:</span>
          <strong>{time}</strong>
        </div>
      </div>
    </header>
  );
};
