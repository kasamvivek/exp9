import React, { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    sessionStorage.setItem("user", username);
    sessionStorage.setItem("role", username.includes("admin") ? "ADMIN" : "USER");

    if (username.includes("admin")) {
      window.location.href = "/admin";
    } else {
      window.location.href = "/user";
    }
  };

  return (
    <div style={bgStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center" }}>🔐 Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          style={inputStyle}
        />

        <button onClick={handleLogin} style={buttonStyle}>
          Login
        </button>
      </div>
    </div>
  );
}

const bgStyle = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg, #667eea, #764ba2)"
};

const cardStyle = {
  background: "rgba(255,255,255,0.2)",
  padding: "30px",
  borderRadius: "15px",
  backdropFilter: "blur(10px)",
  width: "300px",
  textAlign: "center"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "none"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#fff",
  color: "#333",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default Login;