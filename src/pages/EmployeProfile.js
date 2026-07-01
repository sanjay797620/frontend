import React, { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./EmployeProfile.css";

function EmployeProfile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await apiRequest("/employe/me", "GET");
        setUser(res);
      } catch (err) {
        console.log(err);
        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  if (!user) return <h2 className="loading">Loading...</h2>;

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>👋 Welcome, {user.name}</h2>

        <div className="info">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Department:</strong> {user.department}</p>
          <p>
            <strong>Status:</strong>
            <span className={`status ${user.status.toLowerCase()}`}>
              {user.status}
            </span>
          </p>
          <p><strong>Phone:</strong>{user.phone}</p>
          <p><strong>Bio:</strong> {user.bio || "No bio added"}</p>
          <p><strong>Address:</strong>{user.address}</p>
          <p><strong>Skills:</strong>{user.skills}</p>
        </div>

        <div className="btn-group">
          <button className="edit-btn" onClick={() => navigate("/employee/update")}>
            Edit Profile
          </button>

          <button className="change-password" onClick={() => navigate("/employee/change-password")}>
            Change Password
          </button>
        </div>

      </div>
    </div>
  );
}

export default EmployeProfile;