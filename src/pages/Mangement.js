import React, { useState, useEffect } from "react";
import { apiRequest } from "../services/api";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Mangement.css";

function Management() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await apiRequest(`/admin/all?page=${page}&limit=10`);

        setData(res.data || []);
        setTotalPages(res.totalPages || 1);

        toast.success("Data loaded successfully ");
      } catch (err) {
        console.error(err);
        toast.error("Failed to load data ");
        setData([]);
      }
    };

    fetchData();
  }, [page]);

  //  DELETE WITH CONFIRM
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (!confirmDelete) return;

    try {
      await apiRequest(`/admin/delete/${id}`, "DELETE");

      setData(data.filter((emp) => emp._id !== id));

      toast.success("Employee deleted successfully 🗑️");
    } catch (err) {
      console.error(err);
      toast.error("Delete failed ❌");
    }
  };

  const handleEdit = (id) => {
    toast.info("Redirecting to edit page ");
    navigate(`/edit/${id}`);
  };

  const filteredData = Array.isArray(data)
    ? data.filter(
        (emp) =>
          emp.name.toLowerCase().includes(search.toLowerCase()) ||
          emp.email.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="management">
      <h1>Management</h1>

      {/*  ONLY ONE TOAST CONTAINER */}
      <ToastContainer position="top-right" autoClose={2000} />

      <input
        type="text"
        placeholder="Search by name, email..."
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          toast.info("Searching... 🔍");
        }}
        className="search-input"
      />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Delete</th>
            <th>Edit</th>
            <th>Details</th>
          </tr>
        </thead>

        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((employee) => (
              <tr key={employee._id}>
                <td>{employee.name}</td>
                <td>{employee.email}</td>
                <td>{employee.status}</td>

                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(employee._id)}
                  >
                    Delete
                  </button>
                </td>

                <td>
                  <button
                    className="edit-btn"
                    onClick={() => handleEdit(employee._id)}
                  >
                    Edit
                  </button>
                </td>

                <td>
                  <button
                    className="details-btn"
                    onClick={() => {
                      toast.info("Opening details 📄");
                      navigate(`/details/${employee._id}`, {
                        state: employee,
                      });
                    }}
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Management;