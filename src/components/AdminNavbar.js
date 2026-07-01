import { Link, useNavigate } from "react-router-dom";
import "./AdminNavbar.css";

function AdminNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <Link to="/dashboard">Dashboard</Link> |{" "}
        <Link to="/management">Employees</Link> |{" "}
        <Link to="/add">Add</Link>
      </div>

      <div className="nav-right">
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default AdminNavbar;