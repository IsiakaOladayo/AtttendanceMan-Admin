import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function Users() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    async function loadUsers() {

        try {

            const response = await api.get("/admin/users");

            setUsers(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    async function deleteUser(id) {

        if (!window.confirm("Delete this user?"))
            return;

        try {

            await api.delete(`/admin/users/${id}`);

            loadUsers();

            alert("User deleted successfully.");

        } catch (error) {

            alert(error.response?.data?.error || "Unable to delete user.");

        }

    }

    return (

        <div>

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2>User Management</h2>

                    <p className="text-muted">
                        Manage all registered users
                    </p>

                </div>

                <Link
                    to="/register"
                    className="btn btn-primary"
                >
                    + Add User
                </Link>

            </div>

            <div className="card shadow-sm">

                <div className="card-body">

                    <table className="table table-hover">

                        <thead className="table-primary">

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Role</th>

                                <th width="120">

                                    Action

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                users.length === 0 ?

                                    (

                                        <tr>

                                            <td
                                                colSpan="5"
                                                className="text-center"
                                            >

                                                No users found

                                            </td>

                                        </tr>

                                    )

                                    :

                                    users.map((user) => (

                                        <tr key={user.id}>

                                            <td>{user.id}</td>

                                            <td>{user.name}</td>

                                            <td>{user.email}</td>

                                            <td>

                                                <span className="badge bg-success">

                                                    {user.role_name}

                                                </span>

                                            </td>

                                            <td>

                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() =>
                                                        deleteUser(user.id)
                                                    }
                                                >

                                                    Delete

                                                </button>

                                            </td>

                                        </tr>

                                    ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}