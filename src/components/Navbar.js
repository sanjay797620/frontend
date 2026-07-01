import AdminNavbar from "./AdminNavbar";
import EmployeeNavbar from "./EmployeeNavbar";

function Navbar() {
  const role = localStorage.getItem("role"); 

  if (!role) return null;

  if (role === "admin") {
    return <AdminNavbar />;
  }

  if (role === "employee") {
    return <EmployeeNavbar />;
  }

  return null;
}

export default Navbar;