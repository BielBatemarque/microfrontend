import React, { Suspense } from "react";

const DashboardApp = React.lazy(() => import("dashboard/App"));

export default function App() {
  return (
    <div>
      <h1>HOST</h1>

      <Suspense fallback={<p>Carregando dashboard...</p>}>
        <DashboardApp />
      </Suspense>
    </div>
  );
}