import React, { useState } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    department: "",
    phone:""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/auth/employee/register", "POST", form);
      toast.success("Registered Successfully");
      navigate("/");
    } catch (err) {
       toast.error(err.message ,"Registration failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h1>Register</h1>

        <form onSubmit={submit}>
          <input name="name" placeholder="Name" onChange={handleChange} />
          <input name="number" placeholder="Phone No:" onChange={handleChange}/>
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="password" type="password" placeholder="Password" onChange={handleChange} />
          <input name="department" placeholder="Department" onChange={handleChange} />
          <button type="submit">Register</button>
          <ToastContainer/>
        </form>
      </div>
    </div>
  );
}

export default Register;