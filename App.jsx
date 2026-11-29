
import React, { useState } from "react";

function StudentCard({ name, rollNo, course }) {

    const [status, setStatus] = useState("Absent");
    const [marks, setMarks] = useState(0);

    function toggleStatus() {
        setStatus(status === "Absent" ? "Present" : "Absent");
    }

    return (
        <div className="card">
            <h2>{name}</h2>

            <p>Roll Number: {rollNo}</p>
            <p>Course: {course}</p>

            <p>
                Attendance:
                <span style={{
                    color: status === "Present" ? "green" : "red",
                    fontWeight: "bold"
                }}>
                    {" " + status}
                </span>
            </p>

            <button onClick={toggleStatus}>
                Toggle Attendance
            </button>

            <h3>Marks: {marks}</h3>

            <button onClick={() => setMarks(marks + 1)}>
                +1
            </button>

            <button onClick={() => setMarks(Math.max(0, marks - 1))}>
                -1
            </button>
        </div>
    );
}

function App() {
    return (
        <div className="container">

            <h1>Student Attendance System</h1>

            <div className="cards">

                <StudentCard
                    name="Muskan"
                    rollNo="101"
                    course="MCA"
                />

                <StudentCard
                    name="Rahul"
                    rollNo="102"
                    course="BCA"
                />

                <StudentCard
                    name="Priya"
                    rollNo="103"
                    course="MCA"
                />

            </div>
        </div>
    );
}

const styles = `
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: Arial, sans-serif;
        background-color: #eef2f7;
    }

    .container {
        text-align: center;
        padding: 30px;
    }

    .container h1 {
        color: #263b80;
        margin-bottom: 30px;
    }

    .cards {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 20px;
    }

    .card {
        background-color: white;
        width: 280px;
        padding: 25px;
        border-radius: 12px;
        box-shadow: 0 4px 10px rgba(0,0,0,0.1);
    }

    .card h2 {
        color: #263b80;
        margin-bottom: 15px;
    }

    .card p {
        margin: 12px 0;
    }

    .card button {
        padding: 9px 14px;
        margin: 6px;
        border: none;
        border-radius: 5px;
        background-color: #263b80;
        color: white;
        cursor: pointer;
    }

    .card button:hover {
        background-color: #152454;
    }

    .card h3 {
        margin-top: 15px;
    }
`;

export default function Main() {
    return (
        <>
            <style>{styles}</style>
            <App />
        </>
    );
}
