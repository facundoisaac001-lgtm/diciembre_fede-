export function Header({ usuario, onLogout }) {
  return (
    <header className="header">
      <h2>Catálogo de Juegos 🎮</h2>
      <div className="user-section">
        <span>Hola, {usuario}</span>
        <button onClick={onLogout}>Salir</button>
      </div>
    </header>
  );
}