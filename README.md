# 🔐 Experiment 9: Frontend Integration with RBAC

### React + Session-Based Role Control

---

## 📌 Overview

This project demonstrates the implementation of **Role-Based Access Control (RBAC)** in a React frontend integrated with a Spring Boot backend.

The application allows users to log in and access features based on their assigned roles (**USER / ADMIN**), ensuring secure and restricted access to resources.

---

## 🎯 Objectives

* Build a React frontend for RBAC APIs
* Implement session-based authentication
* Control UI rendering based on user roles
* Restrict access to protected routes
* Integrate frontend with backend APIs

---

## 🛠️ Tech Stack

* **Frontend:** React.js
* **UI:** Bootstrap, Material UI
* **HTTP Client:** Axios
* **Backend:** Spring Boot (RBAC APIs)
* **Storage:** sessionStorage

---

## ⚙️ Project Setup

### 🔹 Installation

```bash
npx create-react-app frontend
cd frontend
npm install axios bootstrap @mui/material @emotion/react @emotion/styled
```

### 🔹 Run Application

```bash
npm start
```

Backend should be running at:

```bash
http://localhost:8080
```

---

## 🔑 Features Implemented

### 🔐 1. Login System

* Accepts username & password
* Authenticates user via backend
* Stores user role in `sessionStorage`
* Redirects based on role

| Role  | Redirect |
| ----- | -------- |
| USER  | /user    |
| ADMIN | /admin   |

---

### 👤 2. User Dashboard

* Access to:

```
/api/user/profile
```

* Displays user-specific data
* Restricted from admin APIs

---

### 🛡️ 3. Admin Dashboard

* Access to:

```
/api/admin/dashboard
```

* Full system access
* Restricted to ADMIN role only

---

### 🚫 4. Role-Based Access Control

* USER → cannot access admin routes
* ADMIN → can access all routes
* Unauthorized access → blocked

---

### 🔄 5. Session Management

* Stores:

```
user
role
```

* Maintains session-based authentication
* Clears data on logout

---

### 🚪 6. Logout

```javascript
sessionStorage.clear();
```

* Redirects to login page

---

## 🔒 Security Implementation

* Route protection using role checks
* Unauthorized users redirected to login
* Access denied for invalid roles
* API access controlled from frontend

---

## 📸 Screenshots Included

## 📸 Screenshots

### 🔐 Login UI

![Login UI](./screenshots/login-ui.png)

---

### 👤 USER Dashboard

![User Dashboard](./screenshots/user-dashboard.png)

---

### 👤 USER accessing user endpoint

![User API Response](./screenshots/user-api-response.png)

---

### 🚫 USER denied access to admin endpoint

![Access Denied](./screenshots/access-denied.png)

---

### 🛡️ ADMIN Dashboard

![Admin Dashboard](./screenshots/admin-dashboard.png)

---

### 🛡️ ADMIN accessing admin endpoint

![Admin API Response](./screenshots/admin-api-response.png)

---

### 💾 Session Storage (USER)

![Session Storage User](./screenshots/session-storage.png)

---

### 💾 Session Storage (ADMIN)

![Session Storage Admin](./screenshots/session-storage-admin.png)

---

## 📂 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Login.js
│   │   ├── UserDashboard.js
│   │   └── AdminDashboard.js
```

---

## ⚡ Key Logic Example

```javascript
const role = sessionStorage.getItem("role");

if (role !== "ADMIN") {
  alert("Access Denied");
  window.location.href = "/";
}
```

---

## ✅ Results

* Successfully implemented RBAC in frontend
* Role-based UI and routing achieved
* Secure access control verified
* Integration with backend APIs completed

---

## 📘 Conclusion

This experiment demonstrates how **Role-Based Access Control (RBAC)** can be effectively implemented in a React frontend using session-based authentication. It ensures that users can only access resources permitted by their roles, improving both security and user experience.

---

## 🚀 Future Enhancements

* JWT-based authentication
* Token expiration handling
* Role management from database
* UI improvements with animations

---

## 👨‍💻 Author

Frontend developed as part of academic experiment on RBAC integration.

---
