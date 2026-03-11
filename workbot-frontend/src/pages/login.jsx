import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();

  const res = await fetch("http://127.0.0.1:5000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  const data = await res.json();

  if (data.status === "success") {
    localStorage.setItem("user", JSON.stringify(data.user));
    navigate("/dashboard");
  } else {
    alert(data.message);
  }
};



  return (
    <div style={styles.container}>
      {/* LEFT PANEL */}
      <div style={styles.left}>
        <h1 style={styles.heading}>Welcome to the Enterprise Assistant</h1>
        <p style={styles.subText}>
          Secure access to dashboards, tasks, meetings and documents
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div style={styles.right}>
        <form style={styles.form} onSubmit={handleLogin}>
          <div style={styles.logo}>🤖</div>
          <h2 style={styles.formTitle}>Login</h2>

          <label style={styles.label}>Email</label>
          <div style={styles.inputWrapper}>
            <span style={styles.icon}>👤</span>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <label style={styles.label}>Password</label>
          <div style={styles.inputWrapper}>
            <span style={styles.icon}>🔒</span>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
            <span
              style={styles.eye}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁"}
            </span>
          </div>

          <div style={styles.forgotRow}>
            <span style={styles.forgot}>Forgot password?</span>
          </div>

          <button type="submit" style={styles.loginBtn}>
            Login
          </button>

          <p style={styles.signupText}>
            Don’t have an account?{" "}
            <span style={styles.signup} onClick={() => navigate("/signup")}>
              Sign up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100vw",
    fontFamily: "Segoe UI, Roboto, Arial, sans-serif",
  },

  left: {
    width: "50vw",               // 🔥 FIXED: exact half screen
    backgroundColor: "#0b3c5d",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "60px",
  },

  heading: {
    fontSize: "36px",
    marginBottom: "15px",
  },

  subText: {
    fontSize: "16px",
    opacity: 0.9,
  },

  right: {
    width: "50vw",               // 🔥 FIXED: exact half screen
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

  logo: {
    fontSize: "36px",
    textAlign: "center",
    marginBottom: "8px",
  },

  formTitle: {
    marginBottom: "20px",
    fontSize: "22px",
    color: "#0b3c5d",
    textAlign: "center",
  },

  label: {
    fontSize: "14px",
    marginBottom: "6px",
    color: "#333",
  },

  inputWrapper: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: "4px",
    padding: "8px",
    marginBottom: "18px",
  },

  icon: {
    marginRight: "8px",
    fontSize: "16px",
  },

  input: {
    flex: 1,
    border: "none",
    outline: "none",
    fontSize: "14px",
  },

  eye: {
    cursor: "pointer",
    fontSize: "16px",
  },

  forgotRow: {
    textAlign: "right",
    marginBottom: "20px",
  },

  forgot: {
    fontSize: "13px",
    color: "#0b3c5d",
    cursor: "pointer",
  },

  loginBtn: {
    padding: "12px",
    backgroundColor: "#0b3c5d",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontSize: "15px",
    cursor: "pointer",
    marginBottom: "15px",
  },

  signupText: {
    fontSize: "14px",
    textAlign: "center",
  },

  signup: {
    color: "#0b3c5d",
    cursor: "pointer",
    fontWeight: "600",
  },
};

export default Login;
