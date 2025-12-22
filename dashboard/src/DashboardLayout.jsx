import { Link, Outlet } from "react-router-dom";

export default function DashboardLayout ({ user, onLogout }){
    return (
        <div style={{ border: "2px solid #4caf50", padding: 16 }}>
            <h2>Microfrontend Dashboard</h2>
            <p>Este componente vem de outro app 🚀</p>

            <p>Usuário logado: <strong>{user?.name}</strong></p>
            <nav style={{display: "flex", justifyContent: "space-between"}}>
                <Link to="" relative="route">Home</Link>
                <Link to="reports" relative="route">Reports</Link>
                <Link to="settings" relative="route">Settings</Link>
            </nav>
            <hr />

            <Outlet />

            <hr />

            <button onClick={onLogout}>Logout (evento enviado ao host)</button>
        </div>
    );
}