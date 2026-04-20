import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      setError("");
      setLoading(true);
      
      if (!data.name || !data.email || !data.password) {
        setError("Please fill all fields");
        setLoading(false);
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/register",
        data
      );
      alert("Registration successful! Redirecting to login...");
      navigate("/");
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Registration failed";
      setError(errorMsg);
      console.error("Registration error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleRegister();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.registerBox}>
        <h2>Create Account</h2>
        {error && <p style={styles.error}>{error}</p>}

        <input 
          placeholder="Full Name"
          value={data.name}
          onChange={e => setData({...data, name: e.target.value})}
          onKeyPress={handleKeyPress}
          style={styles.input}
        />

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
          onClick={handleRegister} 
          style={styles.button}
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Register"}
        </button>
        
        <p>
          Already have an account? <a href="/">Login here</a>
        </p>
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
    backgroundColor: "#f5f5f5"
  },
  registerBox: {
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
    backgroundColor: "#28a745",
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
  }
};

export default Register;
