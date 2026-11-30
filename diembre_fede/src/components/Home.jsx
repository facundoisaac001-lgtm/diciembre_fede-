import { useState } from "react";
import { useJuegos } from "../hooks/useJuegos.js";
import "./Home.css";

export function Home({ usuario, onLogout }) {
  const { juegos, cargando, error } = useJuegos();
  const [busqueda, setBusqueda] = useState("");

  // Filtramos los juegos según lo que escribas en el buscador
  const juegosFiltrados = juegos.filter((juego) =>
    juego.titulo?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="home-contenedor">
      <header className="home-header">
        <h1>Catálogo de Juegos 🎮</h1>
        <div className="home-usuario">
          <span>Hola, <strong>{usuario}</strong></span>
          <button type="button" onClick={onLogout} className="btn-salir">
            Salir
          </button>
        </div>
      </header>

      <div className="home-buscador">
        <input
          type="text"
          placeholder="Buscar juego por título..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {cargando && <p className="estado-mensaje">Cargando catálogo...</p>}
      {error && <p className="estado-error">Error: {error}</p>}

      {!cargando && !error && (
        <div className="juegos-grilla">
          {juegosFiltrados.map((juego) => (
            <div key={juego.id} className="juego-card">
              <div className="juego-icono-container">
                <span className="juego-icono">{juego.icono}</span>
              </div>
              <div className="juego-info">
                <h3>{juego.titulo}</h3>
                {juego.genero && <span className="badge">🕹️ {juego.genero}</span>}
                {juego.anio && <p>📅 Año: {juego.anio}</p>}
                {juego.puntaje !== undefined && (
                  <p className="precio">⭐ Puntaje: {juego.puntaje}</p>
                )}
                
                {/* Etiqueta de stock condicional */}
                <p className={`badge-stock ${juego.disponible ? "disponible" : "sin-stock"}`}>
                  {juego.disponible ? "✅ En Stock" : "❌ Sin stock"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;