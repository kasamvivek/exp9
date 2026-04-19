import React from "react";

function UserDashboard() {
  const role = sessionStorage.getItem("role");

  if (!role) window.location.href = "/";

  const fetchData = () => {
    alert("Welcome, authenticated user");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2>👤 User Dashboard</h2>
        <p>Welcome, User</p>

        <button style={greenBtn} onClick={fetchData}>
          Get Profile
        </button>

        <button style={redBtn} onClick={() => {
          sessionStorage.clear();
          window.location.href = "/";
        }}>
          Logout
        </button>
      </div>
    </div>
  );
}

const pageStyle = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f0f2f5"
};

const cardStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  textAlign: "center"
};

const greenBtn = {
  margin: "10px",
  padding: "10px 20px",
  background: "#28a745",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const redBtn = {
  margin: "10px",
  padding: "10px 20px",
  background: "#dc3545",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default UserDashboard;