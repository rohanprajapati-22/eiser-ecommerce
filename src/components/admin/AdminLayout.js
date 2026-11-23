
import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./AdminLayout.css";

const AdminLayout = () => {
    const { customer, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="admin-layout">

            {/* Sidebar */}
            <aside className="admin-sidebar">
                <h3 className="admin-logo">EISER ADMIN</h3>

                <nav className="admin-nav">
                    <NavLink to="/admin-dashboard">
                        Dashboard
                    </NavLink>

                    <NavLink to="/admin-products">
                        Products
                    </NavLink>

                    <NavLink to="/admin-categories">
                        Categories
                    </NavLink>

                    <NavLink to="/admin-orders">
                        Orders
                    </NavLink>

                    {/* <NavLink to="/admin-customers">
                        Customers
                    </NavLink> */}
                </nav>
            </aside>

            {/* Main Section */}
            <div className="admin-main">

                {/* Header */}
                <header className="admin-header">
                    <h4>Admin Panel</h4>

                    <div className="admin-user">
                        <span>
                            Welcome, {customer?.fullName}
                        </span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="admin-content">
                    <Outlet />
                </main>

            </div>
        </div>
    );
};

export default AdminLayout;
