import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Add.css";
import { apiRequest } from "../services/api";

function Add() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        gender: "",
        status: ""
    });

    const navigate = useNavigate();

    const submit = async (e) => {
        e.preventDefault();
        try {
            
            await apiRequest("/admin/create", "POST", form);
            navigate("/management"); 

        } catch (error) {
            console.error("Error adding employee:", error);
        }
    };

    return (
        <div className="add">
            <h1>Add User</h1>
            <form onSubmit={submit}>
                
                <input type="text" placeholder="Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />

                <input type="email" placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />

                <input type="text" placeholder="Phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />

                <input type="text" placeholder="Department"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                />
               <div className= "gender">
                <span>Gender:</span>
                <label>
                    <input type="radio" name="gender" value="Male"
                        onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    />
                    Male
                </label>

                <label>
                    <input type="radio" name="gender" value="Female"
                        onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    />
                    Female
                </label>
                </div>

                <div className="status">
                <span>Status:</span>
                <label>
                    
                    <input type="radio" name="status" value="Active"
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                    />
                    Active
                </label>

                <label>
                    <input type="radio" name="status" value="Inactive"
                        onChange={(e) => setForm({ ...form, status: e.target.value })}
                    />
                    Inactive
                </label>
                </div>

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default Add;