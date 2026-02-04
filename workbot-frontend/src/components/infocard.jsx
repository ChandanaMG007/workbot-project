const InfoCard = ({ title, value }) => {
  return (
    <div style={styles.card}>
      <p style={styles.title}>{title}</p>
      <h3>{value}</h3>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    width: "220px",
  },
  title: {
    color: "#555",
    marginBottom: "10px",
  },
};

export default InfoCard;
