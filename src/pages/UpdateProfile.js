import React, { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import "./Update.css";

function UpdateProfile() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    phone:"",
    skills: "",
    bio:"",
    address:""
  });

  const navigate = useNavigate();

  // Fetch current data
  useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await apiRequest("/employe/me", "GET");

      console.log("FINAL DATA:", res);

      setForm({
        name: res?.name || "",
        email: res?.email || "",
        department: res?.department || "",
        skills: Array.isArray(res?.skills)
          ? res.skills.join(", ")
          : res?.skills || "",
        bio: res?.bio || "",
        phone: res?.phone || "",
        address: res?.address || ""
      });

    } catch (err) {
      console.log(err);
    }
  };

  fetchData();
}, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await apiRequest(
        "/employe/update",
        "PUT",
        form
      );

      toast(res.message);
      navigate("/employee/profile");
    } catch (err) {
      console.log(err);
      toast("Update failed ");
    }
  };

  return (
    <div className="update-container">
      <form className="update-card" onSubmit={handleSubmit}>
        <h2>✏️ Edit Profile</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
        />

        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
        />

        <input
          name="skills"
          value={form.skills}
          onChange={handleChange}
          placeholder="Skills (comma separated)"
        />

        <textarea
          name="bio"
          value={form.bio}
          onChange={handleChange}
          placeholder="Bio"
        />

        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
        />

        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
        />

        <button type="submit">Update</button>
        <ToastContainer/>
      </form>
    </div>
  );
}

export default UpdateProfile;