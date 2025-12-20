import React, { Suspense } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/home";

const DashboardApp = React.lazy(() => import("dashboard/App"));

export default function App() {
  const user = {
    name: "Gabriel"
  };

  function handleLogout() {
    alert("Logout recebido no HOST");
  }

  return (
    <div style={{fontFamily: "sans-serif"}}>
      <nav style={{ display: "flex", gap: 16 }}>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <hr />

      <h1>HOST</h1>
      <Suspense fallback={<p>Carregando dashboard...</p>}>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/dashboard/*" element={<DashboardApp user={user} onLogout={handleLogout} />} />
      </Routes>
      </Suspense>
    </div>
  );
}