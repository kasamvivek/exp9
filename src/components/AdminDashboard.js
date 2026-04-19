import React from "react";

function AdminDashboard() {
  const role = sessionStorage.getItem("role");

  if (role !== "ADMIN") {
    alert("Access Denied");
    window.location.href = "/";
  }

  const fetchAdmin = () => {
    alert("Welcome, admin");
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2>🛡️ Admin Dashboard</h2>
        <p>Admin Controls Panel</p>

        <button style={blueBtn} onClick={fetchAdmin}>
          Get Admin Data
        </button>

        <button style={grayBtn} onClick={() => {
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
  background: "#e9ecef"
};

const cardStyle = {
  background: "#fff",
  padding: "30px",
  borderRadius: "15px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  textAlign: "center"
};

const blueBtn = {
  margin: "10px",
  padding: "10px 20px",
  background: "#007bff",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

const grayBtn = {
  margin: "10px",
  padding: "10px 20px",
  background: "#6c757d",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};

export default AdminDashboard;