import React from "react";

function Profile() {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* TOP SECTION */}
        <div style={styles.header}>
          <div style={styles.avatar}>👩‍💼</div>
          <h2 style={styles.name}>Ninitha</h2>
          <p style={styles.role}>Employee</p>
        </div>

        {/* DETAILS */}
        <div style={styles.details}>
          <Detail label="Email" value="ninitha@email.com" />
          <Detail label="Department" value="Engineering" />
          <Detail label="Location" value="Chennai" />
          <Detail label="Status" value="Active" />
        </div>

        {/* ACTIONS */}
        <div style={styles.actions}>
          <button style={styles.primaryBtn}>Edit Profile</button>
          <button style={styles.secondaryBtn}>Change Password</button>
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div style={styles.detailRow}>
      <span style={styles.label}>{label}</span>
      <span style={styles.value}>{value}</span>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f4f6fb",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, sans-serif",
  },

  card: {
    backgroundColor: "white",
    width: "420px",
    padding: "30px",
    borderRadius: "14px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  },

  header: {
    textAlign: "center",
    marginBottom: "25px",
  },

  avatar: {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    backgroundColor: "#0a1f44",
    color: "white",
    fontSize: "36px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 12px",
  },

  name: {
    margin: "0",
    fontSize: "22px",
    fontWeight: "600",
  },

  role: {
    color: "#64748b",
    fontSize: "14px",
  },

  details: {
    marginBottom: "25px",
  },

  detailRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 0",
    borderBottom: "1px solid #e5e7eb",
  },

  label: {
    color: "#475569",
    fontWeight: "500",
  },

  value: {
    color: "#0f172a",
    fontWeight: "600",
  },

  actions: {
    display: "flex",
    gap: "12px",
    justifyContent: "center",
  },

  primaryBtn: {
    backgroundColor: "#0a1f44",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },

  secondaryBtn: {
    backgroundColor: "#e5e7eb",
    color: "#0a1f44",
    border: "none",
    padding: "10px 18px",
    borderRadius: "8px",
    cursor: "pointer",
  },
};

export default Profile;
