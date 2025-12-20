export default function App({ user, onLogout }) {
  return (
    <div style={{ border: "2px solid #4caf50", padding: 16 }}>
      <h2>Microfrontend Dashboard</h2>
      <p>Este componente vem de outro app 🚀</p>

      <p>Usuário logado: <strong>{user?.name}</strong></p>

      <button onClick={onLogout}>Logout (evento enviado ao host)</button>
    </div>
  );
}

