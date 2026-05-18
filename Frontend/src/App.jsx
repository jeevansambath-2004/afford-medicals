import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, NavLink, useLocation } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  color: isActive ? "tomato" : "black",
  textDecoration: "none",
  fontWeight: isActive ? 600 : 400,
});

const NotificationList = ({ title, items, loading, error }) => (
  <div>
    <h2>{title}</h2>
    {loading && <p>Loading notifications...</p>}
    {error && <p style={{ color: "red" }}>{error}</p>}
    {!loading && !error && items.length === 0 && <p>No notifications available.</p>}
    <ul>
      {items.map((item) => (
        <li key={item.id} style={{ marginBottom: 12 }}>
          {item.company && <strong>{item.company}</strong>}
          {item.title && <strong>{item.title}</strong>}
          <div>{item.role || item.title || item.exam}</div>
          <div style={{ fontSize: 13, color: "#4f12f8" }}>
            {item.deadline && `Deadline: ${item.deadline}`}
            {item.location && ` • ${item.location}`}
            {item.date && `Date: ${item.date}`}
            {item.venue && ` • ${item.venue}`}
            {item.releasedOn && `Released: ${item.releasedOn}`}
            {item.status && ` • ${item.status}`}
          </div>
        </li>
      ))}
    </ul>
  </div>
);
const Home = () => (
  <div>
    <h2>Campus Notification Platform</h2>
    <p>
      This platform delivers real-time updates for Placements, Events, and Results.
      Browse the sections to see the latest notifications and stay informed.
    </p>
  </div>
);

function TitleUpdater() {
  const location = useLocation();
  useEffect(() => {
    const titles = {
      "/": "Campus Notification Platform",
      "/placements": "Placements - Campus Notifications",
      "/events": "Events - Campus Notifications",
      "/results": "Results - Campus Notifications",
    };

    const title = titles[location.pathname] || "Campus Notifications";
    document.title = title;
  }, [location]);

  return null;
}

export default function App() {
  const [placements, setPlacements] = useState([]);
  const [events, setEvents] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      setError(null);

      try {
        const [placementsRes, eventsRes, resultsRes] = await Promise.all([
          fetch("/api/placements"),
          fetch("/api/events"),
          fetch("/api/results"),
        ]);

        if (!placementsRes.ok || !eventsRes.ok || !resultsRes.ok) {
          throw new Error("Failed to load notifications");
        }

        setPlacements(await placementsRes.json());
        setEvents(await eventsRes.json());
        setResults(await resultsRes.json());
      } catch (err) {
        setError("Unable to reach the notification server. Start the backend and refresh.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <BrowserRouter>
      <TitleUpdater />
      <nav style={{ display: "flex", alignItems: "center", gap: 16, padding: 12, flexWrap: "wrap" }}>
        <span style={{ fontWeight: 700, fontSize: "1.1rem", color: "#08e4b4" }}>Campus Notifier</span>
        <NavLink to="/" end style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/placements" style={linkStyle}>
          Placements
        </NavLink>
        <NavLink to="/events" style={linkStyle}>
          Events
        </NavLink>
        <NavLink to="/results" style={linkStyle}>
          Results
        </NavLink>
      </nav>

      <main style={{ padding: 12 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/placements"
            element={<NotificationList title="Placement Updates" items={placements} loading={loading} error={error} />}
          />
          <Route
            path="/events"
            element={<NotificationList title="Upcoming Events" items={events} loading={loading} error={error} />}
          />
          <Route
            path="/results"
            element={<NotificationList title="Result Announcements" items={results} loading={loading} error={error} />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
