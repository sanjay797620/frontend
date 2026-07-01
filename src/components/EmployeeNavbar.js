import { Link, useNavigate } from "react-router-dom";
import "./AdminNavbar.css";

function EmployeeNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="nav-left">
      <Link to="/employee/profile">Profile</Link>
      </div>

      <div className="nav-right">
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default EmployeeNavbar;