import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "🎉 Pongal celebration on Jan 15",
    "📅 Team meeting today at 3:00 PM",
    "📝 Submit weekly status report",
  ];

  return (
    <div style={styles.container}>
      {/* sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.logo}>workbot</h2>

        <div style={styles.menu}>
          <p style={styles.active} onClick={() => navigate("/dashboard")}>
            dashboard
          </p>
          <p style={styles.menuitem} onClick={() => navigate("/meetings")}>
            meetings
          </p>
          <p style={styles.menuitem} onClick={() => navigate("/tasks")}>
            tasks
          </p>
          <p style={styles.menuitem} onClick={() => navigate("/announcements")}>
            announcements
          </p>
        </div>

        <div style={styles.bottommenu}>
          <p style={styles.menuitem} onClick={() => navigate("/profile")}>
            profile
          </p>
          <p style={styles.menuitem} onClick={() => navigate("/")}>
            logout
          </p>
        </div>
      </div>

      {/* main content */}
      <div style={styles.main}>
        {/* top bar */}
        <div style={styles.topbar}>
          <div
            style={styles.notification}
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔
            <span style={styles.badge}>{notifications.length}</span>
          </div>

          {showNotifications && (
            <div style={styles.notificationBox}>
              <h4 style={{ marginBottom: "10px" }}>Notifications</h4>
              {notifications.map((note, i) => (
                <p key={i} style={styles.notificationItem}>
                  {note}
                </p>
              ))}
            </div>
          )}
        </div>

        <h1 style={styles.heading}>dashboard</h1>

        <div style={styles.cards}>
          <Card title="your role" value="employee" />
          <Card title="upcoming meetings" value="team sync · today 3:00 pm" />
          <Card title="pending tasks" value="1" />
          <Card title="wellness status" value="❤️ great!" />
        </div>

        {/* chatbot button */}
        <div style={styles.chatbot} onClick={() => navigate("/chatbot")}>
          💬
        </div>
      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div style={styles.card}>
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI, sans-serif",
  },

  sidebar: {
    width: "230px",
    background: "linear-gradient(180deg, #0a1f44, #0b2c63)",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    padding: "20px",
  },

  logo: { fontSize: "22px", fontWeight: "bold" },

  menu: { display: "flex", flexDirection: "column", gap: "15px" },
  bottommenu: { display: "flex", flexDirection: "column", gap: "15px" },

  menuitem: {
    cursor: "pointer",
    opacity: 0.8,
    transition: "0.2s",
  },

  active: {
    backgroundColor: "#1e3a8a",
    padding: "10px",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer",
  },

  main: {
    flex: 1,
    backgroundColor: "#f9fafb",
    padding: "30px",
    position: "relative",
  },

  topbar: {
    display: "flex",
    justifyContent: "flex-end",
    position: "relative",
  },

  notification: {
    fontSize: "22px",
    cursor: "pointer",
    position: "relative",
  },

  badge: {
    position: "absolute",
    top: "-6px",
    right: "-10px",
    backgroundColor: "red",
    color: "white",
    borderRadius: "50%",
    padding: "2px 6px",
    fontSize: "12px",
  },

  notificationBox: {
    position: "absolute",
    top: "35px",
    right: "0",
    width: "280px",
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
    zIndex: 10,
  },

  notificationItem: {
    fontSize: "14px",
    padding: "6px 0",
    borderBottom: "1px solid #eee",
  },

  heading: { marginBottom: "25px" },

  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    maxWidth: "800px",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  },

  chatbot: {
    position: "absolute",
    bottom: "30px",
    right: "30px",
    backgroundColor: "#0a1f44",
    color: "white",
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    fontSize: "24px",
  },
};

export default Dashboard;
