import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            navigate("/dashboard");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login failed"
            );

        }

    }

    return (

        <div
            className="container-fluid vh-100 d-flex justify-content-center align-items-center"
            style={{
                background: "linear-gradient(135deg,#0d6efd,#4e73df)"
            }}
        >

            <div
                className="card shadow-lg border-0"
                style={{
                    width: "430px",
                    borderRadius: "18px"
                }}
            >

                <div className="card-body p-5">

                    <div className="text-center mb-4">

                        <h1
                            className="fw-bold text-primary"
                        >
                            MarkMe
                        </h1>

                        <p className="text-muted">

                            Fingerprint + Wi-Fi Attendance
                            Management System

                        </p>

                    </div>

                    <form onSubmit={handleLogin}>

                        <div className="mb-3">

                            <label className="form-label">

                                Email Address

                            </label>

                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e)=>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">

                                Password

                            </label>

                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e)=>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                        </div>

                        <button
                            className="btn btn-primary w-100"
                            type="submit"
                        >

                            Sign In

                        </button>

                    </form>

                    <hr />

                    <div
                        className="text-center text-muted"
                        style={{fontSize:"14px"}}
                    >

                        University Attendance Management System

                        <br />

                        Department of Information Technology

                    </div>

                </div>

            </div>

        </div>

    );

}