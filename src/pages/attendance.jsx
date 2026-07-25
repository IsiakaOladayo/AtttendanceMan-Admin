import { useEffect, useState } from "react";
import api from "../services/api";

export default function Attendance() {
    const [records, setRecords] = useState([]);

    useEffect(() => {
        loadAttendance();
    }, []);

    async function loadAttendance() {
        try {
            const response = await api.get("/attendance");
            setRecords(response.data);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div style={{ padding: "30px" }}>
            <h1>MarkMe Admin - Attendance Records</h1>
            <hr />

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                    </tr>
                </thead>

                <tbody>
                    {records.length === 0 ? (
                        <tr>
                            <td colSpan="3">No attendance records found.</td>
                        </tr>
                    ) : (
                        records.map((record, index) => (
                            <tr key={index}>
                                <td>{record.name}</td>
                                <td>{new Date(record.check_in).toLocaleString()}</td>
                                <td>{record.check_out
                                    ? new Date(record.check_out).toLocaleString()
                                    : "-"
                                }</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}