import React, { useState } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./ChangePassword.css";

function ChangePassword() {
    const [form, setForm] = useState({
        oldPassword: "",
        newPassword: "",
    });

    const navigate = useNavigate();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await apiRequest(
                "/employe/change-password",
                "PUT",
                form
            );

            alert(res.message);
            navigate("/employee/profile");

        }
        catch (err) {
            console.log("FULL ERROR:", err);
        }
    }

return (
    <div className="password-container">
        <div className="password-card">
            <h2>Change Password</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="password"
                    name="oldPassword"
                    placeholder="Old Password"
                    value={form.oldPassword}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="newPassword"
                    placeholder="New Password"
                    value={form.newPassword}
                    onChange={handleChange}
                />

                <button type="submit">Update Password</button>
            </form>
        </div>
    </div>
);
};

export default ChangePassword;