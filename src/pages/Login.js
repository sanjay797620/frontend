import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import "./Login.css";

function Login() {

  const navigate = useNavigate(); 

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "employee"
  });

  const submit = async (e) => {
    e.preventDefault();

    try {
      const url =
        form.role === "admin"
          ? "http://localhost:5000/api/auth/admin/login"
          : "http://localhost:5000/api/auth/employee/login";

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: form.email,
          password: form.password
        })
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", form.role);

        if (form.role === "admin") {
          navigate("/dashboard");
        } else {
          navigate("/employee/profile");
        }
      } else {
          toast.error(data.message || "Login failed");  
      }
    } catch (error) {
      console.log("Login Error:", error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Login</h1>

        <form onSubmit={submit}>

          <select
            className="emselect"
            value={form.role}
            onChange={(e) =>
              setForm({ ...form, role: e.target.value })
            }
          >
            <option value="employee">Employee</option>
            <option value="admin">Admin</option>
          </select>

          <input
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <button type="submit">Login</button>
                <ToastContainer />
          <p>
            Don't have account? <a href="/register">Register</a>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;