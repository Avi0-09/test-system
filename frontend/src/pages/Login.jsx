import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setError("");
      setLoading(true);

      if (!data.email || !data.password) {
        setError("Please enter email and password");
        setLoading(false);
        return;
      }

      const res = await axios.post("http://localhost:5000/login", data);
      
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        alert("Login successful!");
        
        // Redirect based on role
        const role = res.data.user.role;
        if (role === "admin") {
          navigate("/admin");
        } else if (role === "teacher") {
          navigate("/teacher");
        } else if (role === "student") {
          navigate("/student");
        } else {
          navigate("/student"); // Default fallback
        }
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Login failed";
      setError(errorMsg);
      console.error("Login error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.loginBox}>
        <h2>Login</h2>
        {error && <p style={styles.error}>{error}</p>}
        
        <input 
          placeholder="Email Address" 
          type="email"
          value={data.email}
          onChange={e => setData({...data, email: e.target.value})}
          onKeyPress={handleKeyPress}
          style={styles.input}
        />
        
        <input 
          placeholder="Password" 
          type="password"
          value={data.password}
          onChange={e => setData({...data, password: e.target.value})}
          onKeyPress={handleKeyPress}
          style={styles.input}
        />
        
        <button 
          onClick={handleLogin} 
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
        
        <p>
          Don't have an account? <a href="/register">Register here</a>
        </p>

        <div style={styles.testCredentials}>
          <p style={styles.testTitle}>Test Credentials:</p>
          <small>Admin: admin@test.com / admin123</small><br/>
          <small>Teacher: teacher@test.com / teacher123</small><br/>
          <small>Student: student@test.com / student123</small>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    fontFamily: "Arial, sans-serif"
  },
  loginBox: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "8px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px"
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "14px",
    boxSizing: "border-box",
    fontFamily: "Arial, sans-serif"
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
    transition: "background-color 0.3s ease"
  },
  error: {
    color: "#dc3545",
    marginBottom: "15px",
    padding: "10px",
    backgroundColor: "#f8d7da",
    borderRadius: "4px",
    fontSize: "14px"
  },
  testCredentials: {
    marginTop: "30px",
    paddingTop: "20px",
    borderTop: "1px solid #eee",
    backgroundColor: "#f9f9f9",
    padding: "15px",
    borderRadius: "4px",
    fontSize: "12px"
  },
  testTitle: {
    fontWeight: "bold",
    marginBottom: "8px",
    color: "#333"
  }
};

export default Login;
