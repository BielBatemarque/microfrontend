import { Link, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import Reports from "./pages/reports";
import Setting from "./pages/settings";
import DashboardLayout from "./DashboardLayout";

export default function App(props) {
  return (
      <Routes>
        <Route path="/" element={<DashboardLayout {...props} />}>
          <Route index element={<Home />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Setting />} />
        </Route>
      </Routes>
  );
}

