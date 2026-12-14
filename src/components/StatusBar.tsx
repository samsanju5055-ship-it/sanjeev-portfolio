import { useEffect, useState } from "react";

const now = () =>
  new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M/i, "");

export default function StatusBar() {
  const [time, setTime] = useState(now);

  useEffect(() => {
    const id = setInterval(() => setTime(now()), 20000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="status" aria-hidden="true">
      <span>{time}</span>
      <u />
      <svg viewBox="0 0 48 12" fill="currentColor">
        <path d="M0 9h3v3H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3z" />
        <rect x="24" y="1.5" width="19" height="9" rx="2.5" fill="none" stroke="currentColor" />
        <rect x="26" y="3.5" width="13" height="5" rx="1" />
        <rect x="44.5" y="4" width="2" height="4" rx="1" />
      </svg>
    </div>
  );
}
