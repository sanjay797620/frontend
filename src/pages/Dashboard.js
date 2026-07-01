import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();
    const [data, setData] = useState({})

    useEffect(() => {
        const fetchData = async () => {
            try {

                const res = await apiRequest("/admin/dashboard");

                setData(res.data || res);

            } catch (err) {
                console.error(err);
                navigate("/login");
            }
        };

        fetchData();
    }, [navigate]);
     
    return (
        <div className="dashboard">
  <h1>Dashboard</h1>

  <div className="cards">
    <div className="card">
      <h3>Total Employees</h3>
      <p>{data.totalEmployees || 0}</p>
    </div>

    <div className="card">
      <h3>Active Employees</h3>
      <p>{data.activeEmployees || 0}</p>
    </div>

    <div className="card">
      <h3>Inactive Employees</h3>
      <p>{data.inactiveEmployees || 0}</p>
    </div>

    <div className="card">
      <h3>Departments</h3>
      <p>{data.totalDepartments || 0}</p>
    </div>

    <div className="card">
      <h3>New This Month</h3>
      <p>{data.newEmployeesThisMonth || 0}</p>
    </div>
  </div>
  
</div>
    );
}

export default Dashboard;