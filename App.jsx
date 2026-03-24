import { useState } from "react";
import axios from "axios";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [courses, setCourses] = useState([]);
  const register = async () => {
  try {
    await axios.post("http://localhost:5000/api/auth/register", {
      name: "test",
      email,
      password,
      role: "student"
    });
    alert("Registered Successfully");
  } catch (err) {
    alert(err.response.data.message);
  }
};


  const login = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      alert("Login Successful");

      const res = await axios.get("http://localhost:5000/api/courses");
      setCourses(res.data);

    } catch {
      alert("Login Failed");
    }
  };

  return (
    <div style={{ fontFamily: "Arial", backgroundColor: "#f4f6f9", minHeight: "100vh", padding: "20px" }}>
      
      <h1 style={{ textAlign: "center", color: "#2c3e50" }}>
        🎓 Skill Learning Academy
      </h1>

      {/* Login Card */}
      <div style={{
        maxWidth: "400px",
        margin: "30px auto",
        padding: "20px",
        borderRadius: "10px",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center" }}>Login / Register</h2>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "10px", margin: "10px 0" }}
        />

        <button onClick={register} style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#27ae60",
          color: "white",
          border: "none",
          marginTop: "10px",
          cursor: "pointer"
        }}>
          Register
        </button>

        <button onClick={login} style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#2980b9",
          color: "white",
          border: "none",
          marginTop: "10px",
          cursor: "pointer"
        }}>
          Login
        </button>
      </div>

      {/* Courses Section */}
      <h2 style={{ textAlign: "center" }}>📚 Available Courses</h2>

      <div style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center"
      }}>
        {courses.map((course, index) => (
          <div key={index} style={{
            width: "250px",
            margin: "15px",
            padding: "15px",
            borderRadius: "10px",
            backgroundColor: "#ffffff",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
          }}>
            <h3 style={{ color: "#2c3e50" }}>{course.title}</h3>
            <p>{course.description}</p>
            <p style={{ fontWeight: "bold", color: "#27ae60" }}>
              ₹{course.price}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;