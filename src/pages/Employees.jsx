import { useEffect, useState } from "react";
import { api } from "../api/api";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeTable from "../components/EmployeeTable";

export default function Employees() {
  const [employees, setEmployees] = useState([]);

  const load = async () => {
    const res = await api.get("/employees/");
    setEmployees(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <EmployeeForm refresh={load} />
      <EmployeeTable employees={employees} refresh={load} />
    </>
  );
}
