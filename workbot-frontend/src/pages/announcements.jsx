import React from "react";

function Announcements() {
  const announcements = [
    {
      title: "🎉 Pongal Celebration",
      date: "15 Jan 2026",
      description:
        "Join us for the Pongal celebration at the office campus with traditional decorations, cultural performances, and festive lunch.",
      type: "Festival",
    },
    {
      title: "📢 New HR Policy Update",
      date: "10 Jan 2026",
      description:
        "The updated HR policies regarding work-from-home and leave structure have been published. Please review them carefully.",
      type: "HR",
    },
    {
      title: "🚀 Project Milestone Achieved",
      date: "05 Jan 2026",
      description:
        "Congratulations to the development team for successfully completing Phase 1 of the WorkBot project ahead of schedule.",
      type: "Achievement",
    },
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Company Announcements</h1>

      {announcements.map((item, index) => (
        <div key={index} style={styles.card}>
          <div style={styles.topRow}>
            <h3 style={styles.title}>{item.title}</h3>
            <span style={styles.date}>{item.date}</span>
          </div>

          <p style={styles.description}>{item.description}</p>

          <span style={styles.badge}>{item.type}</span>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "28px",
    fontFamily: "'Inter', sans-serif",
    backgroundColor: "#f5f7fb",
    minHeight: "100vh",
  },

  heading: {
    marginBottom: "26px",
    fontSize: "26px",
    fontWeight: "700",
    letterSpacing: "-0.6px",
    color: "#111827",
  },

  card: {
    background: "#ffffff",
    borderRadius: "14px",
    padding: "22px",
    marginBottom: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
    transition: "transform 0.2s ease",
  },

  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
  },

  title: {
    fontWeight: "600",
    fontSize: "17.5px",
    letterSpacing: "-0.3px",
    color: "#1f2937",
  },

  date: {
    fontSize: "13px",
    color: "#6b7280",
    fontWeight: "500",
  },

  description: {
    fontSize: "14.5px",
    lineHeight: "1.65",
    color: "#374151",
    marginBottom: "14px",
  },

  badge: {
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: "999px",
    backgroundColor: "#eef2ff",
    color: "#4338ca",
    fontSize: "12px",
    fontWeight: "600",
    letterSpacing: "0.4px",
  },
};

export default Announcements;
