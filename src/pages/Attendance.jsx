import { useState } from "react";
import { api } from "../api/api";

export default function Attendance() {
  const [data, setData] = useState({
    employee_id: "",
    date: "",
    status: "Present",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      setLoading(true);
      setError("");

      // ✅ FIX: employee_id must be NUMBER
      const payload = {
        employee_id: Number(data.employee_id),
        date: data.date, // yyyy-mm-dd (from input type="date")
        status: data.status, // Present / Absent
      };

      await api.post("/attendance/", payload);

      alert("Attendance marked successfully");

      // ✅ clear form after success
      setData({
        employee_id: "",
        date: "",
        status: "Present",
      });
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to mark attendance");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Mark Attendance</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="number"
        placeholder="Employee ID"
        value={data.employee_id}
        onChange={(e) => setData({ ...data, employee_id: e.target.value })}
      />

      <input
        type="date"
        value={data.date}
        onChange={(e) => setData({ ...data, date: e.target.value })}
      />

      <select
        value={data.status}
        onChange={(e) => setData({ ...data, status: e.target.value })}
      >
        <option value="Present">Present</option>
        <option value="Absent">Absent</option>
      </select>

      <button onClick={submit} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
    </div>
  );
}
