import { Link, Outlet, useNavigate } from "react-router-dom";

export default function Layout() {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/");

    }

    return (

        <div className="d-flex">

            {/* Sidebar */}

            <div
                className="bg-dark text-white p-4"
                style={{
                    width: "250px",
                    minHeight: "100vh"
                }}
            >

                <h2 className="fw-bold text-info">
                    <i className="bi bi-fingerprint me-2"></i>
                    MarkMe
                </h2>

                <p className="small text-secondary">
                    Attendance Management System
                </p>

                <hr />

                <div className="d-grid gap-2">

                    <Link
                        className="nav-link text-white mb-2 p-2 rounded"
                        style={{
                            backgroundColor: "rgba(255,255,255,0.08)"
                        }}
                        to="/dashboard"
                    >
                        <i className="bi bi-speedometer2 me-2"></i>
                        Dashboard
                    </Link>

                    <Link
                        className="nav-link text-white mb-2 p-2 rounded"
                        style={{
                            backgroundColor: "rgba(255,255,255,0.08)"
                        }}
                        to="/users"
                    >
                        <i className="bi bi-speedometer2 me-2"></i>
                        Users
                    </Link>

                    <Link
                        className="nav-link text-white mb-2 p-2 rounded"
                        style={{
                            backgroundColor: "rgba(255,255,255,0.08)"
                        }}
                        to="/attendance"
                    >
                        <i className="bi bi-speedometer2 me-2"></i>
                        Attendance
                    </Link>

                    <Link
                        className="nav-link text-white mb-2 p-2 rounded"
                        style={{
                            backgroundColor: "rgba(255,255,255,0.08)"
                        }}
                        to="/register"
                    >
                        <i className="bi bi-speedometer2 me-2"></i>
                        Register User
                    </Link>

                    <button
                        className="btn btn-danger text-start"
                        onClick={logout}
                    >
                        <i className="bi bi-box-arrow-right me-2"></i>
                        Logout
                    </button>

                </div>

            </div>

            {/* Main */}

            <div
                className="container-fluid p-4 bg-light"
            >

                <div className="bg-white shadow-sm rounded p-3 mb-4 d-flex justify-content-between">

                    <h4 className="mb-0">

                        MarkMe Administration Panel

                    </h4>

                    <span className="text-muted">

                        Welcome Administrator

                    </span>

                </div>

                <Outlet />

                <hr />

                <div className="text-center text-muted">

                    © 2026 MarkMe Attendance Management System

                    <br />

                    Developed by Isiaka Ismail

                </div>

            </div>

        </div>

    );

}