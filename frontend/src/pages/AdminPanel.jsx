import { useState, useEffect } from "react";
import axios from "axios";
import "../styles/AdminPanel.css";

function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({});
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState("");

  useEffect(() => {
    fetchStats();
    fetchUsers();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error("Error fetching stats:", err);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const handleChangeRole = async (userId, role) => {
    try {
      await axios.put("http://localhost:5000/admin/users/role", {
        userId,
        role
      });
      setNewRole("");
      setSelectedUser(null);
      fetchUsers();
      alert("User role updated successfully");
    } catch (err) {
      console.error("Error changing role:", err);
      alert("Failed to change user role");
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/admin/users/${userId}`);
        fetchUsers();
        alert("User deleted successfully");
      } catch (err) {
        console.error("Error deleting user:", err);
        alert("Failed to delete user");
      }
    }
  };

  return (
    <div className="admin-panel">
      <h1>Admin Dashboard</h1>

      <div className="admin-nav">
        <button 
          className={activeTab === "dashboard" ? "active" : ""} 
          onClick={() => setActiveTab("dashboard")}
        >
          Dashboard
        </button>
        <button 
          className={activeTab === "users" ? "active" : ""} 
          onClick={() => setActiveTab("users")}
        >
          Manage Users
        </button>
        <button 
          className={activeTab === "logout" ? "active" : ""} 
          onClick={() => {
            localStorage.removeItem("user");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>

      {activeTab === "dashboard" && (
        <div className="dashboard-stats">
          <h2>Dashboard Statistics</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">{stats.totalUsers}</p>
            </div>
            <div className="stat-card">
              <h3>Teachers</h3>
              <p className="stat-number">{stats.teachers}</p>
            </div>
            <div className="stat-card">
              <h3>Students</h3>
              <p className="stat-number">{stats.students}</p>
            </div>
            <div className="stat-card">
              <h3>Total Quizzes</h3>
              <p className="stat-number">{stats.totalTests}</p>
            </div>
            <div className="stat-card">
              <h3>Total Submissions</h3>
              <p className="stat-number">{stats.totalResults}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "users" && (
        <div className="users-section">
          <h2>Manage Users</h2>
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Current Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user._id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <span className={`role-badge ${user.role}`}>
                        {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <select 
                          value="" 
                          onChange={(e) => {
                            if (e.target.value) {
                              handleChangeRole(user._id, e.target.value);
                            }
                          }}
                        >
                          <option value="">Change Role</option>
                          <option value="student">Student</option>
                          <option value="teacher">Teacher</option>
                          <option value="admin">Admin</option>
                        </select>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDeleteUser(user._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
