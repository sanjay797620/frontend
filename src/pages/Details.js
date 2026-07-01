import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Details.css";

function Details() {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state;

  if (!employee) {
    return (
      <div className="no-data">
        <h2>No Employee Data Found</h2>
        <button onClick={() => navigate("/management")}>Go Back</button>
      </div>
    );
  }
  return (
    <div className="details-container">
      <div className="card1">
        
        <div className="card-header">
          <h2>Employee Details</h2>
        </div>

        <div className="card-body">
          <div className="row">
            <span>Name:</span>
            <p>{employee.name}</p>
          </div>

          <div className="row">
            <span>Email:</span>
            <p>{employee.email}</p>
          </div>

          <div className="row">
            <span>Phone:</span>
            <p>{employee.phone}</p>
          </div>

          <div className="row">
            <span>Department:</span>
            <p>{employee.department}</p>
          </div>

          <div className="row">
            <span>Gender:</span>
            <p>{employee.gender}</p>
          </div>

          <div className="row">
            <span>Status:</span>
            <p className={employee.status === "Active" ? "active" : "inactive"}>
              {employee.status}
            </p>
          </div>
        </div>

        <div className="card-footer">
          <button className="back-btn" onClick={() => navigate("/management")}>
            ⬅ Back
          </button>

          <button
            className="edit-btn"
            onClick={() => navigate(`/edit/${employee._id}`)}
          >
            ✏ Edit
          </button>
        </div>

      </div>
    </div>
  );
}

export default Details;