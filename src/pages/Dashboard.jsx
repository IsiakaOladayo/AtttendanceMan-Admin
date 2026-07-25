import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {

    const [stats, setStats] = useState({
        totalStudents: 0,
        totalLecturers: 0,
        attendanceToday: 0
    });

    useEffect(() => {

        loadDashboard();

    }, []);

    async function loadDashboard() {

        try {

            const response = await api.get("/admin/dashboard");

            setStats(response.data);

        } catch (error) {

            console.log(error);

        }

    }

    return (

        <div>

            <h2 className="mb-1">

                Welcome, Administrator 👋

            </h2>

            <p className="text-muted">

                Student Attendance Management Dashboard

            </p>

            <div className="row mt-4">

                <div className="col-md-4">

                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h6 className="text-muted">

                                Total Students

                            </h6>

                            <h1 className="text-primary">

                                {stats.totalStudents}

                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h6 className="text-muted">

                                Total Lecturers

                            </h6>

                            <h1 className="text-success">

                                {stats.totalLecturers}

                            </h1>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm border-0">

                        <div className="card-body">

                            <h6 className="text-muted">

                                Attendance Today

                            </h6>

                            <h1 className="text-danger">

                                {stats.attendanceToday}

                            </h1>

                        </div>

                    </div>

                </div>

            </div>

            <div className="card mt-5 shadow-sm">

                <div className="card-body">

                    <h4>

                        About MarkMe

                    </h4>

                    <hr />

                    <p>

                        MarkMe is a secure attendance management
                        system that combines fingerprint biometric
                        authentication with Wi-Fi BSSID validation
                        to ensure that only authorized users who are
                        physically present within the approved
                        environment can successfully record attendance.

                    </p>

                </div>

            </div>

        </div>

    );

}