import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import "./Edit.css";

function EditEmploye() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        gender: "",
        status: "",
    });

    useEffect(() => {
        const fetchEmployee = async () => {
            try {
                const res = await apiRequest(`/admin/${id}`);
                setForm(res.data || res);
            } catch (err) {
                console.error(err);
            }
        };

        fetchEmployee();
    }, [id]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await apiRequest(`/admin/update/${id}`, "PUT", form);
            alert("Employee Updated");
            navigate("/management");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="edit">
            <h2>Edit Employee</h2>

            <form onSubmit={handleSubmit}>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
                <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
                <input name="department" value={form.department} onChange={handleChange} placeholder="Department" />
                <div className="radio-group">
                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="Male"
                        checked={form.gender === "Male"}
                        onChange={handleChange}
                    />
                    Male
                </label>

                <label>
                    <input
                        type="radio"
                        name="gender"
                        value="Female"
                        checked={form.gender === "Female"}
                        onChange={handleChange}
                    />
                    Female
                </label>
                </div>

                 <div className="radio-group">
                <label>
                    <input
                        type="radio"
                        name="status"
                        value="Active"
                        checked={form.status === "Active"}
                        onChange={handleChange}
                    />
                    Active
                </label>

                <label>
                    <input
                        type="radio"
                        name="status"
                        value="Inactive"
                        checked={form.status === "Inactive"}
                        onChange={handleChange}
                    />
                    Inactive
                </label>
                </div>
                <button type="submit">Update</button>
            </form>
        </div>
    );
}

export default EditEmploye