import { useState } from "react";
import { api } from "../api/api";

export default function EmployeeForm({ refresh }) {
  const [form, setForm] = useState({
    employee_id: "",
    full_name: "",
    email: "",
    department: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async () => {
    try {
      setLoading(true);
      setError("");

      await api.post("/employees/", form);

      // ✅ clear form AFTER success
      setForm({
        employee_id: "",
        full_name: "",
        email: "",
        department: "",
      });

      refresh(); // reload employee list
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to save employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h3>Add Employee</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Employee ID"
        value={form.employee_id}
        onChange={(e) => setForm({ ...form, employee_id: e.target.value })}
      />

      <input
        placeholder="Full Name"
        value={form.full_name}
        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        placeholder="Department"
        value={form.department}
        onChange={(e) => setForm({ ...form, department: e.target.value })}
      />

      <button onClick={submit} disabled={loading}>
        {loading ? "Saving..." : "Save"}
      </button>
    </div>
  );
}
