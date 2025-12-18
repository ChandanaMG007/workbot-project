import { useState } from "react";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgot, setShowForgot] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isLogin && password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    alert(
      `${isLogin ? "Login" : "Sign Up"} Submitted\nEmail: ${email}\nPassword: ${password}`
    );
  };

  return (
    <div style={styles.container}>
      {/* Left Half */}
      <div style={styles.left}>
        <h1 style={styles.leftText}>Welcome to Enterprise Assistant</h1>
      </div>

      {/* Right Half */}
      <div style={styles.right}>
        <div style={styles.card}>
          {!showForgot ? (
            <>
              <h2 style={styles.title}>{isLogin ? "Login" : "Sign Up"}</h2>
              <div style={styles.toggle}>
                <button
                  style={{
                    ...styles.toggleBtn,
                    backgroundColor: isLogin ? "#004080" : "#ffffff",
                    color: isLogin ? "#ffffff" : "#004080",
                  }}
                  onClick={() => {
                    setIsLogin(true);
                    setShowForgot(false);
                  }}
                >
                  Login
                </button>
                <button
                  style={{
                    ...styles.toggleBtn,
                    backgroundColor: !isLogin ? "#004080" : "#ffffff",
                    color: !isLogin ? "#ffffff" : "#004080",
                  }}
                  onClick={() => {
                    setIsLogin(false);
                    setShowForgot(false);
                  }}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} style={styles.form}>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={styles.input}
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={styles.input}
                />
                {!isLogin && (
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    style={styles.input}
                  />
                )}
                <button type="submit" style={styles.button}>
                  {isLogin ? "Login" : "Sign Up"}
                </button>
              </form>

              {isLogin && (
                <p
                  style={styles.forgot}
                  onClick={() => setShowForgot(true)}
                >
                  Forgot Password?
                </p>
              )}
            </>
          ) : (
            // Forgot Password Section
            <div style={styles.forgotSection}>
              <h3 style={{ color: "#004080" }}>Recover Password</h3>
              <p>Choose a recovery method:</p>
              <button style={styles.recoveryBtn}>Send Email</button>
              <button style={styles.recoveryBtn}>Send OTP</button>
              <button
                style={{ ...styles.recoveryBtn, backgroundColor: "#ccc", color: "#004080" }}
                onClick={() => setShowForgot(false)}
              >
                Back
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width: "100vw",
  },
  left: {
    flex: 1,
    backgroundColor: "#004080",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  leftText: {
    color: "#ffffff",
    fontSize: "36px",
    fontWeight: "bold",
    textAlign: "center",
    padding: "20px",
  },
  right: {
    flex: 1,
    backgroundColor: "#ffffff",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "80%",
    maxWidth: "400px",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  title: {
    color: "#004080",
    marginBottom: "20px",
    fontFamily: "Arial, sans-serif",
    fontWeight: "bold",
    fontSize: "24px",
    textAlign: "center",
  },
  toggle: {
    display: "flex",
    marginBottom: "25px",
    width: "100%",
    borderRadius: "6px",
    overflow: "hidden",
    boxShadow: "0 0 5px rgba(0,0,0,0.1)",
  },
  toggleBtn: {
    flex: 1,
    padding: "10px 0",
    border: "none",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "100%",
    alignItems: "center",
  },
  input: {
    marginBottom: "20px",
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #b3c6ff",
    width: "100%",
    boxSizing: "border-box",
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#004080",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "bold",
    width: "100%",
    marginBottom: "10px",
  },
  forgot: {
    marginTop: "15px",
    color: "#004080",
    fontSize: "14px",
    cursor: "pointer",
  },
  forgotSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  recoveryBtn: {
    padding: "10px",
    width: "80%",
    margin: "5px 0",
    border: "none",
    borderRadius: "6px",
    backgroundColor: "#004080",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: "bold",
  },
};

export default Login;


