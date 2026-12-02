import { useState, useEffect } from "react";
import { useJuegos } from "../hooks/useJuegos.js";
import { Header } from "./Header";
import { GrillaJuegos } from "./GrillaJuegos";
import {
  buscarPorTitulo,
  filtrarPorGenero,
  buscarPorId,
  hayNoDisponibles,
  todosConPuntajeMinimo,
  obtenerGeneros,
  formatearJuego,
} from "../utils/juegos.js";
import "./Home.css";

export function Home({ usuario, onLogout }) {
  const { juegos, cargando, error } = useJuegos();
  const [busqueda, setBusqueda] = useState("");
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");

  // Cambiar el título de la pestaña con un useEffect (según contrato)
  useEffect(() => {
    document.title = "Catálogo de gamer";
  }, []);

  // 1. Filtrar usando las funciones del contrato
  const juegosPorBusqueda = buscarPorTitulo(juegos, busqueda);
  const juegosFiltrados = filtrarPorGenero(juegosPorBusqueda, generoSeleccionado);

  // 2. Obtener géneros para el select
  const generosUnicos = obtenerGeneros(juegos);

  // 3. Destacado (ejemplo con ID 3 o el primero disponible)
  const juegoDestacadoObj = buscarPorId(juegos, 3) || juegos[0];
  const textoDestacado = juegoDestacadoObj ? formatearJuego(juegoDestacadoObj) : "";

  // 4. Estadísticas sobre la lista filtrada
  const haySinStock = hayNoDisponibles(juegosFiltrados);
  const todosPuntajeAlto = juegosFiltrados.length > 0 && todosConPuntajeMinimo(juegosFiltrados, 8);

  return (
    <div className="home-contenedor">
      {/* Usamos el componente Header del contrato */}
      <Header usuario={usuario} onLogout={onLogout} />

      {/* Destacado */}
      {juegoDestacadoObj && (
        <div className="destacado-banner">
          <p>Destacado: {textoDestacado}</p>
        </div>
      )}

      {/* Filtros y Buscador */}
      <div className="filtros-container">
        <label>
          Buscar
          <input
            type="text"
            placeholder="Buscar juego por título..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </label>

        <label>
          Género
          <select
            value={generoSeleccionado}
            onChange={(e) => setGeneroSeleccionado(e.target.value)}
          >
            <option value="Todos">Todos</option>
            {generosUnicos.map((genero) => (
              <option key={genero} value={genero}>
                {genero}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Contador exacto del contrato */}
      <p className="mostrando-texto">
        Mostrando {juegosFiltrados.length} de {juegos.length}
      </p>

      {/* Avisos condicionales sobre la lista filtrada */}
      <div className="avisos-container">
        {haySinStock && <span className="aviso">Hay juegos sin stock</span>}
        {todosPuntajeAlto && <span className="aviso">Todos tienen 8 o más</span>}
      </div>

      {/* Estados de carga obligatorios del contrato */}
      {cargando && <p className="estado-mensaje">Cargando juegos...</p>}
      {error && <p className="estado-error">No se pudieron cargar los juegos</p>}

      {/* Usamos el componente GrillaJuegos exigido */}
      {!cargando && !error && <GrillaJuegos juegos={juegosFiltrados} />}
    </div>
  );
}

export default Home;