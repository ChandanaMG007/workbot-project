import { useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>WorkBot</h2>

      <div style={styles.menu}>
        <p style={styles.item} onClick={() => navigate("/dashboard")}>
          Dashboard
        </p>
        <p style={styles.item} onClick={() => navigate("/meetings")}>
          Meetings
        </p>
        <p style={styles.menuitem} onClick={() => navigate("/announcements")}>
          announcements
        </p>

        <p style={styles.item} onClick={() => navigate("/tasks")}>
          Tasks
        </p>
        <p style={styles.item}>Documents</p>
      </div>

      <div style={styles.bottom}>
        <p style={styles.item} onClick={() => navigate("/profile")}>
          Profile
        </p>
        <p style={styles.item} onClick={() => navigate("/")}>
          Logout
        </p>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "230px",
    background: "linear-gradient(180deg, #0a1f44, #0b2c63)",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    height: "100vh",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "30px",
  },
  menu: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  bottom: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  item: {
    cursor: "pointer",
  },
};

export default Sidebar;
