import { api } from "../api/api";

export default function EmployeeTable({ employees, refresh }) {
  const del = async (id) => {
    await api.delete(`/employees/${id}`);
    refresh();
  };

  if (employees.length === 0) return <p>No employees found</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Dept</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((e) => (
          <tr key={e.id}>
            <td>{e.full_name}</td>
            <td>{e.email}</td>
            <td>{e.department}</td>
            <td>
              <button onClick={() => del(e.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
