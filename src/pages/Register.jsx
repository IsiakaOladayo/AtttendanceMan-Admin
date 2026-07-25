import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role_id: 3
    });

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            await api.post("/admin/users", form);

            alert("User created successfully!");

            navigate("/users");

        } catch (error) {

            alert(
                error.response?.data?.error ||
                "Unable to create user."
            );

        }

    }

    return (

        <div className="row justify-content-center">

            <div className="col-md-7">

                <div className="card shadow">

                    <div className="card-header bg-primary text-white">

                        <h3 className="mb-0">

                            Register New User

                        </h3>

                    </div>

                    <div className="card-body">

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label">

                                    Full Name

                                </label>

                                <input
                                    className="form-control"
                                    type="text"
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            name: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">

                                    Email Address

                                </label>

                                <input
                                    className="form-control"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            email: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">

                                    Password

                                </label>

                                <input
                                    className="form-control"
                                    type="password"
                                    value={form.password}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            password: e.target.value
                                        })
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-4">

                                <label className="form-label">

                                    User Role

                                </label>

                                <select
                                    className="form-select"
                                    value={form.role_id}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            role_id: Number(e.target.value)
                                        })
                                    }
                                >

                                    <option value={1}>
                                        Admin
                                    </option>

                                    <option value={2}>
                                        Lecturer
                                    </option>

                                    <option value={3}>
                                        Student
                                    </option>

                                </select>

                            </div>

                            <div className="d-flex justify-content-between">

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => navigate("/users")}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="btn btn-primary"
                                    type="submit"
                                >
                                    Create User
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}