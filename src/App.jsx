import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";

export default function App() {
  return (
    <>
      <div className="header">HRMS Lite</div>

      <div className="container">
        <div className="grid">
          <Employees />
          <Attendance />
        </div>
      </div>
    </>
  );
}
