import { Routes, Route } from "react-router-dom";
import ProtectedRoutes from "./ProtectedRoutes";

import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import Management from "../pages/Mangement";
import Add from "../pages/Add";
import Details from "../pages/Details";
import EditEmploye from "../pages/EditEmploye";
import EmployeProfile from "../pages/EmployeProfile";
import UpdateProfile from "../pages/UpdateProfile";
import ChangePassword from "../pages/ChangePassword";

function AppRoutes() {
    return (
        <Routes>

            {/* PUBLIC */}
            <Route path="/" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ADMIN */}
            <Route element={<ProtectedRoutes role="admin" />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/management" element={<Management />} />
                <Route path="/add" element={<Add />} />
                <Route path="/details/:id" element={<Details />} />
                <Route path="/edit/:id" element={<EditEmploye />} />
            </Route>

            {/* EMPLOYEE */}
            <Route path="/employee" element={<ProtectedRoutes role="employee" />}>
                <Route path="profile" element={<EmployeProfile />} />
                <Route path="/employee/update" element={<UpdateProfile />} />
                <Route path="/employee/change-password" element={<ChangePassword />} />
            </Route>

        </Routes>
    );
}

export default AppRoutes;