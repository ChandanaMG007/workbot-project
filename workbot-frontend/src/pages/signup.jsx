import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // temporary signup simulation
    navigate("/");
  };

  return (
    <div style={styles.container}>
      {/* Left panel */}
      <div style={styles.left}>
        <h1 style={styles.heading}>Create Your Account</h1>
        <p style={styles.subText}>
          Join the Enterprise Assistant platform
        </p>
      </div>

      {/* Right panel */}
      <div style={styles.right}>
        <form style={styles.form} onSubmit={handleSignup}>
          <h2 style={styles.formTitle}>Sign Up</h2>

          <label style={styles.label}>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <label style={styles.label}>Confirm Password</label>
          <input
            type="password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.signupBtn}>
            Create Account
          </button>

          <p style={styles.loginText}>
            Already have an account?{" "}
            <span style={styles.loginLink} onClick={() => navigate("/")}>
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
  },
  left: {
    flex: 1,
    backgroundColor: "#0b3c5d",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
  },
  heading: {
    fontSize: "34px",
    marginBottom: "15px",
  },
  subText: {
    fontSize: "16px",
    opacity: 0.9,
  },
  right: {
    flex: 1,
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  form: {
    width: "380px",
    display: "flex",
    flexDirection: "column",
  },
  formTitle: {
    marginBottom: "25px",
    fontSize: "24px",
    color: "#0b3c5d",
  },
  label: {
    fontSize: "14px",
    marginBottom: "6px",
  },
  input: {
    padding: "12px",
    marginBottom: "16px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  signupBtn: {
    padding: "12px",
    backgroundColor: "#0b3c5d",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "10px",
  },
  loginText: {
    fontSize: "14px",
    textAlign: "center",
    marginTop: "15px",
  },
  loginLink: {
    color: "#0b3c5d",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default Signup;
